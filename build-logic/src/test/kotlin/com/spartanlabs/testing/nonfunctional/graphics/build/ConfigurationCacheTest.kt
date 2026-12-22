package com.spartanlabs.testing.nonfunctional.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertFalse
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: nonfunctional. Guards: configuration-cache compatibility of the guards and the publication metadata (a first
 * run stores an entry without problems, a second reuses it and still executes the guards), the Dokka guard as the
 * only signal on a reused entry, where Dokka no longer warns, and `-PtestSet` as an input of the stored entry.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ConfigurationCacheTest {
    private val workspace get() = RealBuildWorkspace.shared

    private val guardRuns by lazy {
        runCatching {
            // Entries of an earlier run of this class survive in the copy's build output and would be reused at once.
            workspace.deleteOutput(CONFIGURATION_CACHE)
            val stored = workspace.build(*GUARD_ARGUMENTS)
            stored to workspace.build(*GUARD_ARGUMENTS)
        }
    }

    // A stored entry for a known set, then an unknown one: the property is read at configuration time.
    private val testSetRuns by lazy {
        runCatching {
            workspace.deleteOutput(CONFIGURATION_CACHE)
            val stored = workspace.build(TEST_SET_TASK, "-PtestSet=component", "--configuration-cache")
            stored to workspace.buildAndFail(TEST_SET_TASK, "-PtestSet=bogus", "--configuration-cache")
        }
    }

    // The Kotlin and publish aliases removed, as in the Dokka guard test's second control.
    private val failingGuardRuns by lazy {
        runCatching {
            workspace.mutating {
                edit("build.gradle.kts") { text ->
                    val lines = text.split("\n")
                    // "." matches no "\r", which a script with CRLF line ends leaves at the end of each line.
                    val kept = lines.filterNot { KOTLIN_AND_PUBLISH_ALIASES.matches(it.removeSuffix("\r")) }
                    // The two Kotlin lines and the publish line.
                    check(lines.size - kept.size == 3) {
                        "the control removed ${lines.size - kept.size} lines of the root script, expected 3"
                    }
                    kept.joinToString("\n")
                }
                deleteOutput(CONFIGURATION_CACHE)
                val stored = buildAndFail(":graphics-core:verifyDokkaSourceSets", "--configuration-cache")
                stored to buildAndFail(":graphics-core:verifyDokkaSourceSets", "--configuration-cache")
            }
        }
    }

    @Test
    fun `the first run stores a configuration cache entry without problems`() {
        val output = guardRuns.getOrThrow().first.output

        assertTrue(ENTRY_STORED in output, output)
        PROBLEM_TEXTS.forEach { problem -> assertFalse(problem in output, output) }
    }

    @Test
    fun `the second run reuses the entry`() {
        val output = guardRuns.getOrThrow().second.output

        assertTrue(REUSING in output, output)
        PROBLEM_TEXTS.forEach { problem -> assertFalse(problem in output, output) }
    }

    @Test
    fun `the guard tasks still execute on the reused entry`() {
        val result = guardRuns.getOrThrow().second

        listOf(
            ":graphics-bom:verifyBomCoverage",
            ":graphics-core:verifyDokkaSourceSets",
            ":graphics-desktop:verifyDokkaSourceSets",
        ).forEach { path ->
            assertEquals(TaskOutcome.SUCCESS, result.task(path)?.outcome, path)
        }
    }

    @Test
    fun `a failing guard fails again on the reused entry where dokka no longer warns`() {
        val (stored, reused) = failingGuardRuns.getOrThrow()

        assertTrue("$DOKKA_WARNING ':graphics-core'" in stored.output, stored.output)
        assertTrue(ENTRY_STORED in stored.output, stored.output)
        assertEquals(TaskOutcome.FAILED, stored.task(":graphics-core:verifyDokkaSourceSets")?.outcome)
        // On a reused entry configuration does not run, so the guard is the build's only signal of the empty site.
        assertTrue(REUSING in reused.output, reused.output)
        assertFalse(DOKKA_WARNING in reused.output, reused.output)
        assertEquals(TaskOutcome.FAILED, reused.task(":graphics-core:verifyDokkaSourceSets")?.outcome)
    }

    @Test
    fun `an unknown -PtestSet fails after a stored run with a known set`() {
        val (stored, changed) = testSetRuns.getOrThrow()

        assertTrue(ENTRY_STORED in stored.output, stored.output)
        assertFalse(REUSING in changed.output, changed.output)
        listOf("-PtestSet", "bogus").forEach { fragment ->
            assertTrue(fragment in changed.output, "missing '$fragment': ${changed.output}")
        }
    }

    private companion object {
        const val CONFIGURATION_CACHE = ".gradle/configuration-cache"
        val GUARD_ARGUMENTS = arrayOf(
            "checkKotlinAbi",
            "verifyBomCoverage",
            "verifyDokkaSourceSets",
            ":graphics-core:generateMetadataFileForJvmPublication",
            "--configuration-cache",
        )
        const val TEST_SET_TASK = ":graphics-desktop:help"

        // Gradle's and Dokka's own wording; a wrapper or plugin bump may reword them.
        const val ENTRY_STORED = "Configuration cache entry stored"
        const val REUSING = "Reusing configuration cache."
        val PROBLEM_TEXTS = listOf("problem was found", "problems were found", "Configuration cache problems")
        const val DOKKA_WARNING = "warning: Dokka could not load KotlinBasePlugin in project"

        // The root script's `alias(...) apply false` lines of the two Kotlin plugins and the publish plugin.
        val KOTLIN_AND_PUBLISH_ALIASES = Regex(
            //language=RegExp
            """^\s*alias\(libs\.plugins\.(kotlin\.(multiplatform|jvm)|vanniktech\.publish)\)\s+apply\s+false.*$""",
        )
    }
}
