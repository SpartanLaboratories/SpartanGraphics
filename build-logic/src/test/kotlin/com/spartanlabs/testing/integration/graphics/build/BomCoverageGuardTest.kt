package com.spartanlabs.testing.integration.graphics.build

import com.spartanlabs.testing.support.ModuleMetadata
import com.spartanlabs.testing.support.RealBuildWorkspace
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.TestInstance

/**
 * Set: integration. Guards: the BOM's coverage of the library modules on a copy of the real build: the committed
 * module lists pass `verifyBomCoverage`, an unlisted library directory fails it by name, and every Kotlin
 * Multiplatform target publication of `graphics-core` has a BOM constraint, with no constraint lacking a publication.
 */
@TestInstance(TestInstance.Lifecycle.PER_CLASS)
class BomCoverageGuardTest {
    private val workspace get() = RealBuildWorkspace.shared

    private val committedLists by lazy { runCatching { workspace.build(":graphics-bom:verifyBomCoverage") } }

    private val unlistedLibrary by lazy {
        runCatching {
            workspace.mutating {
                write("graphics-probe/build.gradle.kts", "plugins { id(\"spartangraphics.jvm-library\") }\n")
                buildAndFail(":graphics-bom:verifyBomCoverage")
            }
        }
    }

    /**
     * The kebab-cased kmp target publications of graphics-core, and the suffixes of the BOM's graphics-core-
     * constraints.
     */
    private val targetCoverage by lazy {
        runCatching {
            val tasks = workspace.taskNames(listOf(":graphics-core", ":graphics-bom"))
            val targets = tasks.getValue(":graphics-core").mapNotNull { POM_TASK.matchEntire(it)?.groupValues?.get(1) }
                .filter { it != "KotlinMultiplatform" }
                .map { it.replaceFirstChar(Char::lowercaseChar).kebabCased() }
                .toSet()
            val bomTasks = tasks.getValue(":graphics-bom").filter { METADATA_TASK.matches(it) }
            check(bomTasks.size == 1) {
                "expected one generateMetadataFileFor...Publication task in :graphics-bom, found $bomTasks"
            }
            val bomTask = bomTasks.single()
            workspace.build(":graphics-bom:$bomTask")
            val publication = METADATA_TASK.matchEntire(bomTask)!!.groupValues[1].replaceFirstChar(Char::lowercaseChar)
            val metadata = ModuleMetadata.read(
                workspace.dir.resolve("graphics-bom/build/publications/$publication/module.json"),
            ).getOrThrow()
            val constrained = metadata.variants.flatMap { it.dependencyConstraints }.map { it.module }
                .filter { it.startsWith(CORE_PREFIX) }
                .map { it.removePrefix(CORE_PREFIX) }
                .toSet()
            targets to constrained
        }
    }

    @Test
    fun `the committed module lists pass the coverage check`() {
        committedLists.getOrThrow()
    }

    @Test
    fun `an unlisted library directory fails the coverage check naming it`() {
        val output = unlistedLibrary.getOrThrow().output

        assertTrue("graphics-probe" in output, output)
    }

    @Test
    fun `every kmp target publication has a bom entry and no bom entry lacks a publication`() {
        val (targets, constrained) = targetCoverage.getOrThrow()

        assertEquals(
            targets,
            constrained,
            "kmp target publications of graphics-core vs. graphics-core-* constraints of the BOM",
        )
    }

    // wasmJs becomes wasm-js, the artifact suffix the Kotlin Gradle plugin publishes.
    private fun String.kebabCased(): String = replace(Regex("[A-Z]")) { "-" + it.value.lowercase() }

    private companion object {
        const val CORE_PREFIX = "graphics-core-"
        val POM_TASK = Regex("generatePomFileFor(\\w+)Publication")
        val METADATA_TASK = Regex("generateMetadataFileFor(\\w+)Publication")
    }
}
