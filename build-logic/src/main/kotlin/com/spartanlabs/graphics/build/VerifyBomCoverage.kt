package com.spartanlabs.graphics.build

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
import org.gradle.work.DisableCachingByDefault
//endregion

private const val KMP_LIBRARY_ID = "spartangraphics.kmp-library"
private const val JVM_LIBRARY_ID = "spartangraphics.jvm-library"
private const val BOM_SCRIPT = "graphics-bom/build.gradle.kts"

// A whole token: starts at "spartangraphics." and runs over every id character, so `spartangraphics.kmp-library-x`
// is one token and is not `spartangraphics.kmp-library`.
//language=RegExp
private val PLUGIN_ID_TOKEN = Regex("""(?<![A-Za-z0-9_.\-])spartangraphics\.[A-Za-z0-9_.\-]+""")
// The id of a library convention, known here or not: one segment that ends in "-library".
//language=RegExp
private val LIBRARY_ID_SHAPE = Regex("""^spartangraphics\.[A-Za-z0-9_\-]+-library$""")
// One left-to-right pass over both comment forms, so the comment that opens first wins: a "/*" inside a line comment
// and a "//" inside a block comment are comment text. A line comment needs a line start or whitespace before it, so
// "https://" in a string survives; the replacement keeps that whitespace.
//language=RegExp
private val COMMENT = Regex("""(?m)(^|\s)//.*$|/\*[\s\S]*?\*/""")

/** Which library convention ids a module script applies. */
private data class LibraryIds(val kmp: Boolean, val jvm: Boolean, val unknown: List<String>)

private fun classify(script: String): LibraryIds {
    val code = script.replace(COMMENT, "$1")
    val tokens = PLUGIN_ID_TOKEN.findAll(code).map { it.value }.toSet()
    return LibraryIds(
        kmp = KMP_LIBRARY_ID in tokens,
        jvm = JVM_LIBRARY_ID in tokens,
        unknown = tokens
            .filter { LIBRARY_ID_SHAPE.matches(it) && it != KMP_LIBRARY_ID && it != JVM_LIBRARY_ID }
            .sorted(),
    )
}

/**
 * Pure. The disagreements between the module directories and the BOM's two module lists; empty means consistent.
 *
 * Scripts are classified by the library convention id they apply (matched as whole tokens, ignoring comments); a
 * script applying neither id (the BOM itself, `build-logic`) is ignored. Exactly one problem is reported per cause,
 * each naming the module and the repair:
 * - a module applying a library convention but listed in neither list;
 * - a listed module with no directory, one that applies the other kind's convention, or one that applies no library
 *   convention;
 * - a module applying an unknown `spartangraphics.*-library` id ("teach VerifyBomCoverage the new module kind");
 * - a module applying both known library ids.
 *
 * Directory-side problems come first, by module name; list-side problems follow, `kmpModules` before `jvmModules`, each
 * by module name.
 *
 * @param scripts module directory name to the text of its `build.gradle.kts`.
 * @param kmp the BOM's `kmpModules`.
 * @param jvm the BOM's `jvmModules`.
 * @return the problems, one human-readable sentence each; never throws.
 */
internal fun bomCoverageProblems(scripts: Map<String, String>, kmp: Set<String>, jvm: Set<String>): List<String> {
    val modules = scripts.toSortedMap().mapValues { (_, text) -> classify(text) }

    val directorySide = modules.flatMap { (name, ids) ->
        buildList {
            ids.unknown.forEach {
                add(
                    "Module '$name' applies '$it', which VerifyBomCoverage does not know: teach VerifyBomCoverage " +
                        "the new module kind and add its publications to the BOM.",
                )
            }
            if (ids.kmp && ids.jvm) add(
                "Module '$name' applies both $KMP_LIBRARY_ID and $JVM_LIBRARY_ID; a module has exactly one library " +
                    "convention.",
            )
            if (ids.kmp && !ids.jvm && name !in kmp && name !in jvm) add(
                "Module '$name' applies $KMP_LIBRARY_ID but is not in kmpModules in $BOM_SCRIPT; add it there.",
            )
            if (ids.jvm && !ids.kmp && name !in kmp && name !in jvm) add(
                "Module '$name' applies $JVM_LIBRARY_ID but is not in jvmModules in $BOM_SCRIPT; add it there.",
            )
        }
    }

    fun listSide(
        listName: String,
        listed: Set<String>,
        ownId: String,
        otherId: String,
        ownApplied: (LibraryIds) -> Boolean,
        otherApplied: (LibraryIds) -> Boolean,
    ) =
        listed.sorted().mapNotNull { name ->
            val ids = modules[name]
            when {
                ids == null ->
                    "'$name' is listed in $listName in $BOM_SCRIPT but has no directory with a build.gradle.kts; " +
                        "remove it or create the module."
                ownApplied(ids) -> null
                otherApplied(ids) ->
                    "'$name' is listed in $listName but applies $otherId; move it to the other list in $BOM_SCRIPT."
                ids.unknown.isNotEmpty() -> null // already reported on the directory side
                else ->
                    "'$name' is listed in $listName but its build script applies no library convention; remove it " +
                        "or apply $ownId."
            }
        }

    return directorySide +
        listSide("kmpModules", kmp, KMP_LIBRARY_ID, JVM_LIBRARY_ID, { it.kmp }, { it.jvm }) +
        listSide("jvmModules", jvm, JVM_LIBRARY_ID, KMP_LIBRARY_ID, { it.jvm }, { it.kmp })
}

/**
 * Reads each module build script as UTF-8, one after the other, on the calling thread.
 *
 * @param files the scripts, each directly in its module's directory.
 * @return success with each module directory name mapped to its script's text, or failure with the exception the first
 *   unreadable file raised; never a partial map.
 */
internal fun readModuleScripts(files: Collection<File>): Result<Map<String, String>> =
    runCatching { files.associate { it.parentFile.name to it.readText() } }

/**
 * Fails `check` when the library modules on disk and the BOM's two module lists disagree: a forgotten BOM entry, a
 * stale one, or a module of a kind the BOM does not know. Registered by `graphics-bom/build.gradle.kts` and wired into
 * its `check`. Reads files only, never another project, so it is configuration-cache and Isolated-Projects safe.
 */
@DisableCachingByDefault(because = "Reads build scripts and declares no output; there is nothing to cache.")
public abstract class VerifyBomCoverage : DefaultTask() {
    /**
     * The `build.gradle.kts` of every module directory, one level below the repository root (relative-path sensitive
     * inputs; the module name is the file's parent directory name).
     */
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    public abstract val moduleScripts: ConfigurableFileCollection

    /** The BOM's `kmpModules` (directory names). */
    @get:Input
    public abstract val kotlinMultiplatformModules: SetProperty<String>

    /** The BOM's `jvmModules` (directory names). */
    @get:Input
    public abstract val kotlinJvmModules: SetProperty<String>

    /**
     * Succeeds when [bomCoverageProblems] is empty.
     *
     * @throws GradleException containing every problem, one per line, or reporting that a module script could not be
     *   read (cause attached).
     */
    @TaskAction
    public fun verify() {
        val scripts = readModuleScripts(moduleScripts.files).getOrElse { cause ->
            throw GradleException(
                "verifyBomCoverage could not read the module build scripts: ${cause.message}",
                cause,
            )
        }
        val problems = bomCoverageProblems(scripts, kotlinMultiplatformModules.get(), kotlinJvmModules.get())
        if (problems.isNotEmpty()) throw GradleException(problems.joinToString("\n"))
        logger.info(
            "BOM coverage verified over {} modules: kmp={}, jvm={}",
            scripts.size,
            kotlinMultiplatformModules.get(),
            kotlinJvmModules.get(),
        )
    }
}
