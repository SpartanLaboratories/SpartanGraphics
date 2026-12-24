// The root project holds no source. It hoists the plugins every module uses (below) and aggregates the modules' API
// documentation into one Dokka site; every other concern lives in a module script or a build-logic convention plugin.

plugins {
    // Hoist every plugin the modules use into the ROOT classpath so Gradle shares ONE copy of each with every project.
    // The build-logic conventions apply these ids with no version. Without the two Kotlin lines the build fails at
    // configuration: vanniktech's publish plugin cannot reach the Kotlin plugin classes, and its message says to apply
    // both from the root with `apply false`. Without the Kotlin and vanniktech lines Dokka cannot load
    // KotlinBasePlugin: it only logs a warning (which also prescribes this block) and documents nothing, which
    // verifyDokkaSourceSets turns into a failure. Without the Dokka line the dokka {} block below does not compile.
    // Versions are written only here, through the catalog aliases build-logic also reads: naming a version anywhere
    // else fails with "plugin is already on the classpath with an unknown version" (Gradle #20084).
    // A plugin a module starts to use (the Android Gradle plugin, say) is added here, with its version in the catalog.
    // One alias per line, exactly as written: build-logic's tests remove these lines by line match to pin the failures
    // above. The two Kotlin ids are one jar; both are listed so that each module kind's plugin is visibly covered.
    alias(libs.plugins.kotlin.multiplatform) apply false
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.vanniktech.publish) apply false
    alias(libs.plugins.dokka) // applied, not 'apply false': the root is the aggregate
}

dependencies {
    // The aggregate site's module list is hand-written: one line per library module, i.e. per project that
    // applies a Kotlin plugin. Never add graphics-bom: it has no Kotlin plugin, so Dokka would register no
    // source set for it. A forgotten line fails no `check` task; the --dry-run assertion of build-logic's
    // Dokka guard test does. .github/scripts/assemble-site.sh reads these lines by pattern, so they stay one per line
    // as written.
    dokka(project(":graphics-core"))
    dokka(project(":graphics-desktop"))
}

dokka {
    moduleName = "SpartanGraphics"

    dokkaPublications.configureEach { failOnWarning.set(true) }

    pluginsConfiguration.html {
        // This block styles the aggregate's pages. Each module renders its own pages with its own HTML configuration,
        // so the stylesheet, the logo and the footer are set again in build-logic's Docs.kt, from SpartanBuild's
        // constants (DOKKA_STYLESHEET_PATH, BRAND_LOGO_PATH, DOKKA_FOOTER). Change each together with its twin.
        customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage = "© 2026 Spartan Laboratories"
    }
}
