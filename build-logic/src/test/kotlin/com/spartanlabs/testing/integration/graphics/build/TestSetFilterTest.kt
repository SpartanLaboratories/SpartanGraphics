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
import org.gradle.testkit.runner.BuildResult
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: `-PtestSet` in both library conventions: an unknown set fails with the list of sets, no
 * selection runs every set, a selection runs only its packages on the jvm and desktop test tasks, an empty selection
 * is green, and the filter reaches every test task, `jsNodeTest` included, without running it. The JVM probe tests
 * also use MockK and require logback behind SLF4J, so the test classpath of both conventions is exercised.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class TestSetFilterTest {
    private val workspace get() = RealBuildWorkspace.shared

    /** A run and the result files it left, one list per module. */
    private class Run(val result: BuildResult, val desktopResults: List<String>, val coreResults: List<String>)

    private class Runs(
        val unknownSet: BuildResult,
        val noSet: Run,
        val component: Run,
        val uat: Run,
        val contract: Map<String, String>,
    )

    private val runs by lazy {
        runCatching {
            workspace.mutating {
                writeProbeTests()
                val unknownSet = runWithFreshResults {
                    buildAndFail(":graphics-desktop:test", "-PtestSet=bogus")
                }.result
                val noSet = runWithFreshResults { build(*TEST_TASKS) }
                val component = runWithFreshResults { build(*TEST_TASKS, "-PtestSet=component") }
                val uat = runWithFreshResults { build(*TEST_TASKS, "-PtestSet=uat") }
                appendProbe("graphics-desktop/build.gradle.kts", "test-filter")
                appendProbe("graphics-core/build.gradle.kts", "test-filter")
                val contract = RealBuildWorkspace.contract(build("printFilterContract", "-PtestSet=component").output)
                Runs(unknownSet, noSet, component, uat, contract)
            }
        }
    }

    private fun RealBuildWorkspace.writeProbeTests() {
        listOf(
            "component" to "ProbeComponentTest",
            "integration" to "ProbeIntegrationTest",
        ).forEach { (testSet, name) ->
            write(
                "graphics-desktop/src/test/kotlin/com/spartanlabs/testing/$testSet/probe/$name.kt",
                "package com.spartanlabs.testing.$testSet.probe\n\n" +
                    "class $name { @org.junit.jupiter.api.Test fun runs() { $JVM_TEST_STACK_CHECK } }\n",
            )
            write(
                "graphics-core/src/commonTest/kotlin/com/spartanlabs/testing/$testSet/probe/$name.kt",
                "package com.spartanlabs.testing.$testSet.probe\n\nclass $name { @kotlin.test.Test fun runs() {} }\n",
            )
        }
        // commonTest also compiles for js, which has neither MockK nor logback, so the jvm check has a class of its
        // own.
        write(
            "graphics-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/probe/ProbeJvmComponentTest.kt",
            "package com.spartanlabs.testing.component.probe\n\n" +
                "class ProbeJvmComponentTest { @org.junit.jupiter.api.Test fun runs() { $JVM_TEST_STACK_CHECK } }\n",
        )
    }

    // Result XML of an earlier run would otherwise be read as this run's.
    private fun RealBuildWorkspace.runWithFreshResults(run: RealBuildWorkspace.() -> BuildResult): Run {
        deleteOutput("graphics-desktop/build/test-results")
        deleteOutput("graphics-core/build/test-results")
        val result = run()
        return Run(result, resultFiles(DESKTOP_RESULTS), resultFiles(CORE_RESULTS))
    }

    private fun RealBuildWorkspace.resultFiles(relativeDir: String): List<String> =
        File(dir, relativeDir).listFiles().orEmpty().map { it.name }
            .filter { it.startsWith("TEST-") && it.endsWith(".xml") }

    @Test
    fun `an unknown set fails and lists the six selectable sets`() {
        val output = runs.getOrThrow().unknownSet.output

        (listOf("-PtestSet", "bogus") + SETS).forEach { fragment ->
            assertTrue(fragment in output, "missing '$fragment': $output")
        }
    }

    @Test
    fun `with no set selected every set runs on both targets`() {
        val run = runs.getOrThrow().noSet

        listOf(run.desktopResults, run.coreResults).forEach { results ->
            assertTrue(results.any { "ProbeComponentTest" in it }, "$results")
            assertTrue(results.any { "ProbeIntegrationTest" in it }, "$results")
        }
        assertTrue(run.coreResults.any { "ProbeJvmComponentTest" in it }, "${run.coreResults}")
    }

    @Test
    fun `the component set runs only the component package`() {
        val run = runs.getOrThrow().component

        listOf(run.desktopResults, run.coreResults).forEach { results ->
            assertTrue(results.any { "ProbeComponentTest" in it }, "$results")
            assertTrue(results.none { "ProbeIntegrationTest" in it }, "$results")
        }
        assertTrue(run.coreResults.any { "ProbeJvmComponentTest" in it }, "${run.coreResults}")
    }

    @Test
    fun `a set with no tests succeeds without running any`() {
        val run = runs.getOrThrow().uat

        TEST_TASKS.forEach { path -> assertEquals(TaskOutcome.SUCCESS, run.result.task(path)?.outcome, path) }
        assertEquals(emptyList<String>(), run.desktopResults + run.coreResults)
    }

    @Test
    fun `the filter reaches the jvm, desktop and js test tasks`() {
        val contract = runs.getOrThrow().contract

        listOf(":graphics-desktop:test", ":graphics-core:jvmTest", ":graphics-core:jsNodeTest").forEach { path ->
            assertEquals("com.spartanlabs.testing.component.*", contract["$path.includePatterns"], "$path in $contract")
            // jsNodeTest never runs here, so only this flag shows that an empty selection is green on js.
            assertEquals("false", contract["$path.failOnNoMatchingTests"], "$path in $contract")
        }
    }

    private companion object {
        val TEST_TASKS = arrayOf(":graphics-desktop:test", ":graphics-core:jvmTest") // never jsNodeTest: no Node.js
        const val DESKTOP_RESULTS = "graphics-desktop/build/test-results/test"
        const val CORE_RESULTS = "graphics-core/build/test-results/jvmTest"
        val SETS = listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

        // A JVM probe test fails, and with it the nested build, unless MockK mocks and SLF4J is bound to logback.
        const val JVM_TEST_STACK_CHECK = "io.mockk.mockk<Runnable>(relaxed = true).run(); " +
            "check(org.slf4j.LoggerFactory.getILoggerFactory().javaClass.name == " +
            "\"ch.qos.logback.classic.LoggerContext\")"
    }
}
