package com.spartanlabs.testing.e2e.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.ConsumerFixture
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import org.slf4j.LoggerFactory
// 4.3 Testing
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Assumptions
import org.junit.jupiter.api.BeforeAll
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
import org.junit.jupiter.api.fail
//endregion

/**
 * Set: e2e. Guards: the consumer floor of a composite build: a Kotlin 2.1.20 consumer on Gradle 9.0.0 includes this
 * build, compiles against it with the modules and the BOM substituted by project and the stdlib at the floor 2.2.0, a
 * consumer asking for Java 17 fails at resolution, and `-PtestSet` reaches the included build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CompositeConsumerFloorTest {
    private val workspace by lazy { RealBuildWorkspace.fresh(FLOOR_GRADLE) }
    private val consumer by lazy {
        ConsumerFixture.create(workspace, workspace.dir.resolveSibling("consumer-$FLOOR_GRADLE")).getOrThrow()
    }

    private val compile by lazy {
        runCatching {
            workspace.mutating {
                // The consumer's source uses this class, so its compiler reads the library's Kotlin metadata.
                write("graphics-desktop/src/main/kotlin/Probe.kt", "public class Probe\n")
                buildIn(
                    consumer.dir,
                    "compileKotlin",
                    "dependencies", "--configuration", "compileClasspath",
                    "dependencyInsight", "--dependency", "kotlin-stdlib", "--configuration", "compileClasspath",
                )
            }
        }
    }
    private val java17 by lazy {
        runCatching {
            consumer.writeBuild(jvmTarget = 17)
            // The other runs use the same consumer, so the default build script comes back even when this run throws.
            runCatching { workspace.buildAndFailIn(consumer.dir, "compileKotlin") }
                .also { consumer.writeBuild() }
                .getOrThrow()
        }
    }
    private val unknownSet by lazy {
        runCatching {
            workspace.buildAndFailIn(consumer.dir, ":graphics:graphics-desktop:test", "--dry-run", "-PtestSet=bogus")
        }
    }
    private val knownSet by lazy {
        runCatching {
            workspace.buildIn(consumer.dir, ":graphics:graphics-desktop:test", "--dry-run", "-PtestSet=component")
        }
    }

    // Gradle 9.0.0 runs on JVM 17 to 24 and TestKit cannot select the JDK.
    @BeforeAll
    fun requireSupportedJvm() {
        val feature = Runtime.version().feature()
        if (feature <= 24) return
        if (System.getProperty("spartangraphics.testkit.sharedGradleHome").toBoolean()) {
            fail("the test JVM is newer than 24; CI must run JDK 21")
        }
        LoggerFactory.getLogger(RealBuildWorkspace::class.java).warn(
            "consumer.skipped reason={}",
            "test JVM $feature is newer than 24, off CI",
        )
        Assumptions.assumeTrue(false)
    }

    @Test
    fun `a Kotlin 2 1 20 consumer on Gradle 9 0 0 compiles against the included build`() {
        // Compiles build-logic with Gradle 9.0.0's embedded Kotlin 2.2.0 and applies the plugins.
        assertEquals(TaskOutcome.SUCCESS, compile.getOrThrow().task(":compileKotlin")?.outcome)
    }

    @Test
    fun `the modules and the bom are substituted by project`() {
        val output = compile.getOrThrow().output

        // Lines of the consumer's `dependencies` report; [^\s]* takes in the included build's path before the project.
        listOf(
            //language=RegExp
            """-> project :[^\s]*graphics-desktop""",
            //language=RegExp
            """project :[^\s]*graphics-core""",
            //language=RegExp
            """project :[^\s]*graphics-bom""",
        ).forEach { pattern ->
            assertTrue(Regex(pattern).containsMatchIn(output), "no match for $pattern: $output")
        }
    }

    @Test
    fun `the stdlib resolves to the floor`() {
        // The fragments below end in "\n"; the nested build prints the platform's line ends.
        val insight = compile.getOrThrow().output.replace("\r\n", "\n")
            .substringAfter("> Task :dependencyInsight\n", missingDelimiterValue = "")

        assertTrue("org.jetbrains.kotlin:kotlin-stdlib:2.2.0\n" in insight, insight)
    }

    @Test
    fun `a consumer asking for Java 17 fails at resolution naming Java 21`() {
        val result = java17.getOrThrow()

        // Resolution fails while Gradle determines the dependencies of :compileKotlin, so the task never runs.
        assertTrue("task ':compileKotlin'" in result.output, result.output)
        assertNull(result.task(":compileKotlin"), "no class may be compiled")
        assertTrue("Java 21" in result.output, result.output)
        assertTrue("Java 17" in result.output, result.output)
    }

    @Test
    fun `an unknown test set reaches the included build and fails with its message`() {
        val output = unknownSet.getOrThrow().output

        (listOf("-PtestSet", "bogus") + SETS).forEach { fragment ->
            assertTrue(fragment in output, "missing '$fragment': $output")
        }
    }

    @Test
    fun `a known test set passes through the included build`() {
        knownSet.getOrThrow()
    }

    private companion object {
        const val FLOOR_GRADLE = "9.0.0"
        val SETS = listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")
    }
}
