package com.spartanlabs.graphics.build

import org.jetbrains.kotlin.gradle.dsl.KotlinBaseExtension
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation

/**
 * Turns on the two public-API guards of a library module: strict explicit API (main and common compilations; test
 * source sets are exempt) and the Kotlin Gradle plugin's ABI validation, with reference dumps in `<module>/api/` and
 * `check` depending on `checkKotlinAbi`. One function serves the multiplatform and the JVM extension because
 * `explicitApi()` and `abiValidation` are members of [KotlinBaseExtension]'s hierarchy.
 *
 * Call it from library conventions only: once a project has called `abiValidation`, the tasks cannot be switched off,
 * so a later non-API module (sample, benchmark) must not apply a library convention.
 *
 * Does not throw. A mis-set marker name is not detected here (an unknown annotation simply excludes nothing).
 */
@OptIn(ExperimentalAbiValidation::class) // the single opt-in of the build: the DSL is experimental in 2.4
internal fun KotlinBaseExtension.guardPublicApi() {
    explicitApi()
    abiValidation {
        // Default layout: <projectDir>/api/<project.name>.api, plus <project.name>.klib.api for a klib target.
        filters {
            exclude { annotatedWith.addAll(SpartanBuild.NON_PUBLIC_API_MARKERS) }
        }
        // checkKotlinAbi reads the files updateKotlinAbi writes; without an ordering Gradle 9 rejects
        // `updateKotlinAbi checkKotlinAbi` in one invocation ("uses this output without declaring a dependency").
        checkTaskProvider.configure { mustRunAfter(updateTaskProvider) }
    }
}
