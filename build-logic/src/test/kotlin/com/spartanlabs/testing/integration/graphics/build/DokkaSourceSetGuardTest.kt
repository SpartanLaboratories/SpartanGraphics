package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: the Dokka guard `verifyDokkaSourceSets` (it passes and logs the documented source sets of
 * each library module, and runs ahead of the javadoc jar and the aggregate, which documents every library module and
 * never the BOM), the `javadocJars` task, the Dokka task the javadoc jars are built from, and two negative controls of
 * the root hoist.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class DokkaSourceSetGuardTest {
    private val workspace get() = RealBuildWorkspace.shared

    private val guard by lazy {
        runCatching {
            workspace.build(":graphics-core:verifyDokkaSourceSets", ":graphics-desktop:verifyDokkaSourceSets", "--info")
        }
    }
    private val dryRun by lazy {
        runCatching {
            workspace.build(":graphics-core:jvmDokkaJavadocJar", ":dokkaGeneratePublicationHtml", "--dry-run")
        }
    }
    // A run of its own: in dryRun, the desktop javadoc jar would bring in the desktop guard by a second path.
    private val javadocJarsDryRun by lazy { runCatching { workspace.build("javadocJars", "--dry-run") } }
    private val withoutKotlinAliases by lazy {
        runCatching {
            workspace.mutating {
                removeRootLines(KOTLIN_ALIASES, expected = 2)
                buildAndFail(":graphics-core:verifyDokkaSourceSets")
            }
        }
    }
    private val withoutKotlinAndPublishAliases by lazy {
        runCatching {
            workspace.mutating {
                removeRootLines(KOTLIN_AND_PUBLISH_ALIASES, expected = 3)
                buildAndFail(
                    ":graphics-core:verifyDokkaSourceSets",
                    ":graphics-desktop:verifyDokkaSourceSets",
                    "--continue",
                )
            }
        }
    }

    // Removes the root script's lines matching [pattern]; a control whose count of lines differs from [expected] does
    // not remove what it means to.
    private fun RealBuildWorkspace.removeRootLines(pattern: Regex, expected: Int) {
        edit("build.gradle.kts") { text ->
            val lines = text.split("\n")
            // "." matches no "\r", which a script with CRLF line ends leaves at the end of each line.
            val kept = lines.filterNot { pattern.matches(it.removeSuffix("\r")) }
            check(lines.size - kept.size == expected) {
                "the control removed ${lines.size - kept.size} lines of the root script, expected $expected"
            }
            kept.joinToString("\n")
        }
    }

    @Test
    fun `the guard passes in both library modules without the classloader warning`() {
        val output = guard.getOrThrow().output

        assertFalse(DOKKA_WARNING in output, output)
    }

    @Test
    fun `the guard logs the documented source sets of each module`() {
        val documented = DOCUMENTED.findAll(guard.getOrThrow().output).associate { match ->
            match.groupValues[2] to match.groupValues[1].split(",").map(String::trim).toSet()
        }

        // webMain is the shared web source set of the default hierarchy.
        assertEquals(setOf("commonMain", "jsMain", "jvmMain", "webMain"), documented[":graphics-core"], "$documented")
        assertEquals(setOf("main"), documented[":graphics-desktop"], "$documented")
    }

    @Test
    fun `the javadoc jar and the aggregate run the guard first`() {
        val output = dryRun.getOrThrow().output
        val guardIndex = output.indexOf(":graphics-core:verifyDokkaSourceSets")

        assertTrue(guardIndex >= 0, output)
        listOf(
            ":graphics-core:dokkaGeneratePublicationHtml",
            ":graphics-core:dokkaGenerateModuleHtml",
        ).forEach { task ->
            assertTrue(guardIndex < output.indexOf(task), "$task must come after the guard: $output")
        }
        // The desktop module enters this run only through the aggregate, so its guard comes from the aggregate's
        // dependency alone.
        val desktopGuardIndex = output.indexOf(":graphics-desktop:verifyDokkaSourceSets")
        assertTrue(desktopGuardIndex >= 0, output)
        assertTrue(
            desktopGuardIndex < output.indexOf(":graphics-desktop:dokkaGenerateModuleHtml"),
            ":graphics-desktop:dokkaGenerateModuleHtml must come after the guard: $output",
        )
    }

    @Test
    fun `javadocJars builds the javadoc jar of the desktop module`() {
        val output = javadocJarsDryRun.getOrThrow().output

        assertTrue(":graphics-desktop:dokkaJavadocJar" in output, output)
    }

    @Test
    fun `the javadoc jars are built from the html publication, not the dokkaGenerate lifecycle task`() {
        listOf(":graphics-core" to dryRun, ":graphics-desktop" to javadocJarsDryRun).forEach { (module, run) ->
            val output = run.getOrThrow().output
            val lines = output.lines().map(String::trim)

            // The publication's line is the positive control: it proves the format the second assertion relies on.
            assertTrue("$module:dokkaGeneratePublicationHtml SKIPPED" in lines, output)
            assertFalse("$module:dokkaGenerate SKIPPED" in lines, output)
        }
    }

    @Test
    fun `the aggregate documents every library module and never the bom`() {
        val lines = dryRun.getOrThrow().output.lines()
        // A library module is a directory whose build script names one of the two library conventions.
        val libraryModules = workspace.dir.listFiles().orEmpty().filter { dir ->
            File(dir, "build.gradle.kts").takeIf(File::isFile)?.readText()?.let { KMP_ID in it || JVM_ID in it } == true
        }.map { it.name }

        libraryModules.forEach { module ->
            assertTrue(
                lines.any { ":$module:dokkaGenerateModuleHtml" in it },
                "the aggregate does not document $module",
            )
        }
        // "okka" is in every Dokka task's name, dokkaGenerate and jvmDokkaJavadocJar alike.
        assertFalse(lines.any { ":graphics-bom:" in it && "okka" in it }, "the BOM must have no Dokka task")
    }

    @Test
    fun `removing the hoisted kotlin plugins fails configuration where the publish plugin applies`() {
        val result = withoutKotlinAliases.getOrThrow()

        assertNull(result.task(":graphics-core:verifyDokkaSourceSets"), "no task of the module may run")
        listOf(
            "graphics-core",
            "spartangraphics.kmp-library",
            "MavenPublishBasePlugin",
            PUBLISH_PLUGIN_MESSAGE,
        ).forEach { fragment ->
            assertTrue(fragment in result.output, "missing '$fragment': ${result.output}")
        }
        assertFalse(DOKKA_WARNING in result.output, result.output)
    }

    @Test
    fun `removing the hoisted kotlin and publish plugins leaves dokka nothing to document and the guard fails`() {
        val result = withoutKotlinAndPublishAliases.getOrThrow()

        listOf(":graphics-core", ":graphics-desktop").forEach { module ->
            assertEquals(TaskOutcome.FAILED, result.task("$module:verifyDokkaSourceSets")?.outcome, module)
            assertTrue("$DOKKA_WARNING '$module'" in result.output, "no Dokka warning for $module: ${result.output}")
            assertTrue(
                "Dokka has no source set to document in $module" in result.output,
                "no guard failure for $module: ${result.output}",
            )
        }
    }

    private companion object {
        // Dokka's warning, by its prefix: the guard's own message quotes the bare phrase "Dokka could not load
        // KotlinBasePlugin".
        const val DOKKA_WARNING = "warning: Dokka could not load KotlinBasePlugin in project"
        // vanniktech's own wording; a plugin bump may reword it.
        const val PUBLISH_PLUGIN_MESSAGE = "not able to access Kotlin plugin classes"
        const val KMP_ID = "\"spartangraphics.kmp-library\""
        const val JVM_ID = "\"spartangraphics.jvm-library\""

        // The line verifyDokkaSourceSets logs at --info: group 1 is the list of source sets, group 2 the module's path.
        //language=RegExp
        val DOCUMENTED = Regex("""Dokka documents \[([^\]]*)] in (:\S+)""")
        // The root script's `alias(...) apply false` lines: the two Kotlin plugins, then those and the publish plugin.
        //language=RegExp
        val KOTLIN_ALIASES = Regex("""^\s*alias\(libs\.plugins\.kotlin\.(multiplatform|jvm)\)\s+apply\s+false.*$""")
        val KOTLIN_AND_PUBLISH_ALIASES = Regex(
            //language=RegExp
            """^\s*alias\(libs\.plugins\.(kotlin\.(multiplatform|jvm)|vanniktech\.publish)\)\s+apply\s+false.*$""",
        )
    }
}
