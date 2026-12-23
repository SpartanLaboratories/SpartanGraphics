package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.graphics.build.VerifyBomCoverage
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
// 3.3 Third party
import org.gradle.api.GradleException
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertDoesNotThrow
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
//endregion

/**
 * Set: integration. Guards: the `VerifyBomCoverage` task, which reads the module build scripts from disk and fails when
 * they disagree with the BOM's two module lists, reporting every problem in one exception, or when a script cannot be
 * read.
 */
class VerifyBomCoverageTest {
    @TempDir
    lateinit var projectDir: File

    @TempDir
    lateinit var gradleUserHome: File

    @TempDir
    lateinit var tempDir: File

    //language=kotlin
    private val kmpScript = """plugins { id("spartangraphics.kmp-library") }"""
    //language=kotlin
    private val jvmScript = """plugins { id("spartangraphics.jvm-library") }"""
    //language=kotlin
    private val platformScript = """plugins { `java-platform`; id("spartangraphics.publishing") }"""

    private fun writeModule(module: String, script: String) {
        File(tempDir, "$module/build.gradle.kts").apply { parentFile.mkdirs() }.writeText(script)
    }

    private fun writeConsistentModules() {
        writeModule("graphics-core", kmpScript)
        writeModule("graphics-desktop", jvmScript)
        writeModule("graphics-bom", platformScript)
    }

    // [extraScripts] are added as they are, so a path with no file reaches the task.
    private fun verifyTask(kmp: Set<String>, jvm: Set<String>, vararg extraScripts: File): VerifyBomCoverage {
        val project = ProjectBuilder.builder().withProjectDir(projectDir).withGradleUserHomeDir(gradleUserHome).build()
        return project.tasks.register("verifyBomCoverage", VerifyBomCoverage::class.java) {
            moduleScripts.from(project.fileTree(tempDir) { include("*/build.gradle.kts") }, extraScripts)
            kotlinMultiplatformModules.set(kmp)
            kotlinJvmModules.set(jvm)
        }.get()
    }

    @Test
    fun `consistent modules pass`() {
        writeConsistentModules()

        assertDoesNotThrow { verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop")).verify() }
    }

    @Test
    fun `a library directory missing from its list fails naming it`() {
        writeConsistentModules()
        writeModule("graphics-extra", jvmScript)

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop")).verify()
        }

        assertTrue("graphics-extra" in failure.message.orEmpty(), failure.message)
    }

    @Test
    fun `a listed module of another kind fails`() {
        writeConsistentModules()

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = emptySet(), jvm = setOf("graphics-core", "graphics-desktop")).verify()
        }

        assertTrue("graphics-core" in failure.message.orEmpty(), failure.message)
    }

    @Test
    fun `several problems arrive in one exception one per line`() {
        writeConsistentModules()
        writeModule("graphics-extra", jvmScript) // first problem: a library directory missing from its list

        // Second problem: graphics-ghost is listed but has no directory.
        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core", "graphics-ghost"), jvm = setOf("graphics-desktop")).verify()
        }

        val lines = failure.message.orEmpty().lines()
        assertEquals(2, lines.size, failure.message)
        assertEquals(1, lines.count { "graphics-extra" in it && "graphics-ghost" !in it }, failure.message)
        assertEquals(1, lines.count { "graphics-ghost" in it && "graphics-extra" !in it }, failure.message)
    }

    @Test
    fun `an unreadable module script fails naming it and keeps the cause`() {
        writeConsistentModules()
        val missing = File(tempDir, "graphics-gone/build.gradle.kts")

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop"), missing).verify()
        }

        assertTrue(missing.path in failure.message.orEmpty(), failure.message)
        assertNotNull(failure.cause, failure.message)
    }
}
