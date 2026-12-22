package com.spartanlabs.testing.integration.graphics.build

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlabs.testing.support.RealBuildWorkspace
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance
//endregion

/**
 * Set: integration. Guards: the compiler options of every Kotlin compile task of both library modules: language and
 * API version at the consumer floor 2.2, JVM target 21 with default methods enabled, and a JDK 21 toolchain.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class CompilerContractTest {
    private val workspace get() = RealBuildWorkspace.shared

    private val contract by lazy {
        runCatching {
            workspace.mutating {
                // The probe prints the configured options: with no source the compile tasks are NO-SOURCE.
                appendProbe("graphics-desktop/build.gradle.kts", "compiler-options")
                appendProbe("graphics-core/build.gradle.kts", "compiler-options")
                RealBuildWorkspace.contract(build("printCompilerContract").output)
            }
        }
    }

    @Test
    fun `every compile task is pinned to the consumer floor`() {
        val contract = contract.getOrThrow()

        MAIN_TASKS.forEach { path ->
            assertEquals(FLOOR, contract["$path.languageVersion"], "$path.languageVersion in $contract")
            assertEquals(FLOOR, contract["$path.apiVersion"], "$path.apiVersion in $contract")
        }
        // Test compilations included.
        contract.filterKeys { it.endsWith(".languageVersion") || it.endsWith(".apiVersion") }.forEach { (key, value) ->
            assertEquals(FLOOR, value, key)
        }
    }

    @Test
    fun `every jvm compile task targets jvm 21 with default methods enabled`() {
        val contract = contract.getOrThrow()

        listOf(":graphics-desktop:compileKotlin", ":graphics-core:compileKotlinJvm").forEach { path ->
            assertTrue("$path.jvmTarget" in contract, "$path is missing from $contract")
        }
        contract.filterKeys { it.endsWith(".jvmTarget") }.forEach { (key, value) -> assertEquals("21", value, key) }
        contract.filterKeys { it.endsWith(".jvmDefault") }.forEach { (key, value) ->
            assertEquals("ENABLE", value, key)
        }
    }

    @Test
    fun `every jvm compile task runs on a 21 toolchain`() {
        val contract = contract.getOrThrow()

        listOf(":graphics-desktop", ":graphics-core").forEach { project ->
            assertEquals("21", contract["$project.javaToolchain"], "$project.javaToolchain in $contract")
        }
        listOf(":graphics-desktop:compileKotlin", ":graphics-core:compileKotlinJvm").forEach { path ->
            assertTrue("$path.toolchainJava" in contract, "$path is missing from $contract")
        }
        contract.filterKeys { it.endsWith(".toolchainJava") }.forEach { (key, value) -> assertEquals("21", value, key) }
    }

    private companion object {
        const val FLOOR = "2.2"
        val MAIN_TASKS = listOf(
            ":graphics-desktop:compileKotlin",
            ":graphics-core:compileKotlinJvm",
            ":graphics-core:compileKotlinJs",
            ":graphics-core:compileCommonMainKotlinMetadata",
        )
    }
}
