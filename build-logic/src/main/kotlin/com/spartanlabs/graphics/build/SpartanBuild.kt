package com.spartanlabs.graphics.build

import org.jetbrains.kotlin.gradle.dsl.JvmTarget

/**
 * Build policy that is not an artifact version: typed constants, deliberately not in the version catalog (a catalog
 * holds libraries; Gradle's own guidance says not to store non-library constants there).
 *
 * Immutable. Every member is a parameter of the conventions: change it here and nowhere else.
 */
internal object SpartanBuild {
    /** JDK feature release of the toolchain and the bytecode level of every published module. */
    const val JVM_LEVEL = 21

    /** [JVM_LEVEL] as a Kotlin `jvmTarget`; derived so the two cannot drift. Equals [JvmTarget.JVM_21]. */
    val JVM_TARGET: JvmTarget = JvmTarget.fromTarget(JVM_LEVEL.toString())

    /**
     * The six persistent test sets, in the order the named test sets list them. `gating` is a process, has no
     * package, and is therefore deliberately absent: `-PtestSet=gating` is rejected (see [parseTestSets]).
     */
    val TEST_SETS: List<String> = listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    /**
     * Fully qualified names of annotations that mark public-but-not-API declarations, excluded from the ABI dumps.
     * Empty in G1. Markers meant to stay visible in the dumps (the experimental opt-in tier, `@SupportedExtension`)
     * must NOT be listed: excluding them would hide the changes the dumps exist to show.
     */
    val NON_PUBLIC_API_MARKERS: List<String> = emptyList()

    /** Gradle path of the bill-of-materials project every library module depends on. */
    const val BOM_PROJECT_PATH = ":graphics-bom"

    /**
     * Footer of the module sites. Equals the footer string in the root `build.gradle.kts`, which cannot import
     * `build-logic` classes; the one string the design states twice.
     */
    const val DOKKA_FOOTER = "© 2026 Spartan Laboratories"
}
