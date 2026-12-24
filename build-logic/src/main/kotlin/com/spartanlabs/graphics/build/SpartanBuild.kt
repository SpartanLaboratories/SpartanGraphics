package com.spartanlabs.graphics.build

//region 2. Intended Function
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
//endregion

/**
 * Build policy that is not an artifact version: typed constants.
 *
 * Immutable. Every member is a parameter of the conventions, which read it only from here. [DOKKA_FOOTER],
 * [DOKKA_STYLESHEET_PATH] and [BRAND_LOGO_PATH] each have a twin in the root `build.gradle.kts`, and [JVM_LEVEL] has
 * one in `.github/workflows/ci.yml` and one in `.github/workflows/pages.yml`: change each with its twins.
 */
internal object SpartanBuild {
    /** JDK feature release of the toolchain and the bytecode level of every published module. */
    const val JVM_LEVEL = 21

    /** [JVM_LEVEL] as a Kotlin `jvmTarget`; derived so the two cannot drift. Equals [JvmTarget.JVM_21]. */
    val JVM_TARGET: JvmTarget = JvmTarget.fromTarget(JVM_LEVEL.toString())

    /**
     * The six persistent test sets, in the order the named test sets list them. `gating` is not one of them:
     * `-PtestSet=gating` is rejected (see [parseTestSets]).
     */
    val TEST_SETS: List<String> = listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    /** Fully qualified names of annotations that mark public-but-not-API declarations, excluded from the ABI dumps. */
    val NON_PUBLIC_API_MARKERS: List<String> =
        // Never a marker whose declarations belong in the dumps (the experimental opt-in tier, @SupportedExtension):
        // the dumps would no longer show when those declarations change.
        emptyList()

    /** Gradle path of the bill-of-materials project every library module depends on. */
    const val BOM_PROJECT_PATH = ":graphics-bom"

    /** Footer of the module sites. Equals the footer string in the root `build.gradle.kts`. */
    const val DOKKA_FOOTER = "© 2026 Spartan Laboratories"

    /** The Dokka stylesheet, relative to the repository root; its twin is in the root `build.gradle.kts`. */
    const val DOKKA_STYLESHEET_PATH = "docs/dokka/styles/dokka-styles.css"

    /** The logo Dokka copies, relative to the repository root; its twin is in the root `build.gradle.kts`. */
    const val BRAND_LOGO_PATH = "docs/brand/spartan-laboratories-logo.png"
}
