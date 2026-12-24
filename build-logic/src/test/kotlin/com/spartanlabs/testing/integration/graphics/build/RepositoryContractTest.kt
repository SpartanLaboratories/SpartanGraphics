package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.Properties
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Set: integration. Guards: the repository contract the build relies on but no task checks: committed ABI dumps for
 * every library module and none for the BOM, `include(...)` entries that match the module directories with no renames,
 * the group and version in `gradle.properties`, the line-ending rules in `.gitattributes`, the exceptions in
 * `.gitignore` that keep the wrapper jar and the package directories named `build`, the theme files `SpartanBuild`
 * names, which the root script names too, and the absence of a `testing.gating` package anywhere.
 */
class RepositoryContractTest {
    @TempDir
    lateinit var tempDir: File

    private val root: File by lazy { RealBuildWorkspace.repoRoot().getOrThrow() }

    // Module scripts are the build.gradle.kts files directly under the root; build-logic is the plugin build, not a
    // project.
    private val moduleScripts: Map<String, String> by lazy {
        root.listFiles().orEmpty()
            .filter { it.isDirectory && it.name != "build-logic" && File(it, "build.gradle.kts").isFile }
            .associate { it.name to File(it, "build.gradle.kts").readText() }
    }
    private val kmpModules: List<String> by lazy { moduleScripts.filterValues { KMP_ID in it }.keys.sorted() }
    private val jvmModules: List<String> by lazy { moduleScripts.filterValues { JVM_ID in it }.keys.sorted() }

    private val settings: String by lazy { File(root, "settings.gradle.kts").readText() }
    private val includeNames: List<String> by lazy {
        val calls = INCLUDE_CALL.findAll(settings).toList()
        check(calls.isNotEmpty()) { "no include(...) call found in settings.gradle.kts" }
        calls.flatMap { call ->
            STRING_LITERAL.findAll(call.groupValues[1]).map { it.groupValues[1].removePrefix(":").replace(':', '/') }
        }
    }
    private val gitattributes: List<String> by lazy { File(root, ".gitattributes").readLines().map(String::trim) }
    private val gitignore: List<String> by lazy { File(root, ".gitignore").readLines().map(String::trim) }

    @Test
    fun `every kmp-library module commits its jvm and klib dumps`() {
        kmpModules.forEach { module ->
            assertTrue(File(root, "$module/api/$module.api").isFile, "$module/api/$module.api must be committed")
            assertTrue(
                File(root, "$module/api/$module.klib.api").isFile,
                "$module/api/$module.klib.api must be committed",
            )
        }
    }

    @Test
    fun `every jvm-library module commits its jvm dump`() {
        jvmModules.forEach { module ->
            assertTrue(File(root, "$module/api/$module.api").isFile, "$module/api/$module.api must be committed")
        }
    }

    @Test
    fun `the bom has no api directory`() {
        moduleScripts.keys.filterNot { it in kmpModules || it in jvmModules }.forEach { module ->
            assertFalse(
                File(root, "$module/api").exists(),
                "$module applies no library convention and must have no api directory",
            )
        }
    }

    @Test
    fun `at least one kmp-library and one jvm-library module exist`() {
        assertTrue(kmpModules.isNotEmpty(), "no module applies $KMP_ID")
        assertTrue(jvmModules.isNotEmpty(), "no module applies $JVM_ID")
    }

    @Test
    fun `every include in settings names an existing directory`() {
        includeNames.forEach { name ->
            assertTrue(File(root, name).isDirectory, "include(\"$name\") in settings.gradle.kts names no directory")
        }
    }

    @Test
    fun `every directory with a build script is included`() {
        // Folder name = project name = artifactId.
        moduleScripts.keys.forEach { module ->
            assertTrue(
                module in includeNames,
                "$module has a build script but settings.gradle.kts does not include it: $includeNames",
            )
        }
    }

    @Test
    fun `settings renames no project`() {
        assertFalse(
            PROJECT_RENAME.containsMatchIn(settings),
            "settings.gradle.kts must not set the name or projectDir of project(...) or findProject(...)",
        )
    }

    @Test
    fun `the rename check detects every form of a project rename`() {
        // Negative control of the pattern.
        listOf(
            """project(":a").name = "b"""",
            """project(":a").projectDir = file("b")""",
            """findProject(":a")?.name = "b"""",
            """findProject(":a")!!.projectDir = file("b")""",
        ).forEach { line -> assertTrue(PROJECT_RENAME.containsMatchIn(line), "not detected: $line") }
        listOf(
            """include("a")""",
            """rootProject.name = "a"""",
        ).forEach { line -> assertFalse(PROJECT_RENAME.containsMatchIn(line), "wrongly detected: $line") }
    }

    @Test
    fun `gradle properties hold the group and a version`() {
        val properties = Properties().apply { File(root, "gradle.properties").inputStream().use(::load) }
        assertEquals("io.github.spartanlaboratories", properties.getProperty("group"))
        assertFalse(properties.getProperty("version").isNullOrBlank(), "gradle.properties must set a version")
    }

    @Test
    fun `gitattributes holds the anchored api rule`() {
        assertTrue(
            "**/api/*.api text eol=lf" in gitattributes,
            ".gitattributes lacks the line '**/api/*.api text eol=lf'",
        )
    }

    @Test
    fun `gitattributes keeps the wrapper script and the yarn lock LF`() {
        assertTrue("gradlew text eol=lf" in gitattributes, ".gitattributes lacks the line 'gradlew text eol=lf'")
        assertTrue(
            "kotlin-js-store/**/yarn.lock text eol=lf" in gitattributes,
            ".gitattributes lacks the line 'kotlin-js-store/**/yarn.lock text eol=lf'",
        )
    }

    @Test
    fun `gitignore keeps the wrapper jar and the package directories named build`() {
        // The last matching line decides, so a negation has an effect only below the rule it negates.
        listOf(
            "*.jar" to "!gradle/wrapper/gradle-wrapper.jar",
            "build/" to "!**/src/main/**/build/",
            "build/" to "!**/src/test/**/build/",
        ).forEach { (rule, negation) ->
            assertTrue(rule in gitignore, ".gitignore lacks the line '$rule'")
            assertTrue(negation in gitignore, ".gitignore lacks the line '$negation'")
            assertTrue(
                gitignore.lastIndexOf(negation) > gitignore.lastIndexOf(rule),
                ".gitignore must hold the line '$negation' below the line '$rule'",
            )
        }
    }

    @Test
    fun `the theme files exist and the root script names the same two paths`() {
        val rootScript = File(root, "build.gradle.kts").readText()
        listOf(SpartanBuild.DOKKA_STYLESHEET_PATH, SpartanBuild.BRAND_LOGO_PATH).forEach { path ->
            assertTrue(File(root, path).isFile, "$path must be committed")
            assertTrue("file(\"$path\")" in rootScript, "build.gradle.kts must load $path")
        }
    }

    @Test
    fun `no source set holds a testing gating package`() {
        val found = gatingPackages(root)
        assertTrue(found.isEmpty(), "the gating set is a process and has no package; remove: $found")
    }

    @Test
    fun `the gating scan detects a gating package in a temporary tree`() {
        // Negative control of the scan.
        File(tempDir, "build-logic/src/test/kotlin/com/spartanlabs/testing/gating").mkdirs()

        assertEquals(listOf("build-logic/src/test/kotlin/com/spartanlabs/testing/gating"), gatingPackages(tempDir))
    }

    @Test
    fun `the gating scan ignores build output but not package directories named build`() {
        // The output rule is positional: graphics-core/build is output, .../graphics/build/ deep in a source set is a
        // package.
        File(tempDir, "graphics-core/build/tmp/testing/gating").mkdirs()
        File(tempDir, "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/testing/gating").mkdirs()

        assertEquals(
            listOf("build-logic/src/main/kotlin/com/spartanlabs/graphics/build/testing/gating"),
            gatingPackages(tempDir),
        )
    }

    // Directories named `gating` whose parent is named `testing`, skipping .git, .idea and build output.
    private fun gatingPackages(scanRoot: File): List<String> = scanRoot.walkTopDown()
        .onEnter { dir ->
            val relativePath = dir.relativeTo(scanRoot).invariantSeparatorsPath
            dir == scanRoot ||
                (dir.name != ".git" && dir.name != ".idea" && !RealBuildWorkspace.isBuildOutput(relativePath))
        }
        .filter { it.isDirectory && it.name == "gating" && it.parentFile.name == "testing" }
        .map { it.relativeTo(scanRoot).invariantSeparatorsPath }
        .sorted()
        .toList()

    private companion object {
        const val KMP_ID = "\"spartangraphics.kmp-library\""
        const val JVM_ID = "\"spartangraphics.jvm-library\""
        // An include(...) call, never includeBuild(...); group 1 is its arguments.
        //language=RegExp
        val INCLUDE_CALL = Regex("""\binclude\(([^)]*)\)""")
        // A string literal among those arguments; group 1 is its text.
        //language=RegExp
        val STRING_LITERAL = Regex(""""([^"]+)"""")
        // The name or projectDir of project(...) or findProject(...), also after "?." or "!!.".
        val PROJECT_RENAME =
            //language=RegExp
            Regex("""\b(?:findProject|project)\([^)]*\)\s*(?:\?|!!)?\s*\.\s*(name|projectDir)\b""")
    }
}
