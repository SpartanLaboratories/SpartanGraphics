package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testkit.runner.TaskOutcome
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: strict explicit API mode in the main compilations of both library conventions, and its
 * exemption for test source sets, on a copy of the real build.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class ExplicitApiTest {
    private val workspace get() = RealBuildWorkspace.shared

    private val scenarioA by lazy {
        runCatching {
            workspace.mutating {
                write("graphics-desktop/src/main/kotlin/Probe.kt", "class Probe\n")
                buildAndFail(":graphics-desktop:compileKotlin")
            }
        }
    }
    private val scenarioB by lazy {
        runCatching {
            workspace.mutating {
                write("graphics-desktop/src/test/kotlin/Probe.kt", "class Probe\n")
                build(":graphics-desktop:compileTestKotlin")
            }
        }
    }
    private val scenarioC by lazy {
        runCatching {
            workspace.mutating {
                write("graphics-core/src/commonMain/kotlin/Probe.kt", "class Probe\n")
                buildAndFail(":graphics-core:compileKotlinJvm")
            }
        }
    }

    @Test
    fun `a declaration without a visibility modifier fails the jvm module main compile`() {
        val result = scenarioA.getOrThrow()

        assertEquals(TaskOutcome.FAILED, result.task(":graphics-desktop:compileKotlin")?.outcome)
        assertTrue(EXPLICIT_API_MESSAGE in result.output, "the output must contain '$EXPLICIT_API_MESSAGE'")
    }

    @Test
    fun `the same declaration compiles in the test source set`() {
        assertEquals(TaskOutcome.SUCCESS, scenarioB.getOrThrow().task(":graphics-desktop:compileTestKotlin")?.outcome)
    }

    @Test
    fun `a declaration without a visibility modifier fails the multiplatform module jvm compile`() {
        val result = scenarioC.getOrThrow()

        assertEquals(TaskOutcome.FAILED, result.task(":graphics-core:compileKotlinJvm")?.outcome)
        assertTrue(EXPLICIT_API_MESSAGE in result.output, "the output must contain '$EXPLICIT_API_MESSAGE'")
    }

    private companion object {
        // The compiler's own wording; a Kotlin bump may reword it.
        const val EXPLICIT_API_MESSAGE = "explicit API mode"
    }
}
