pluginManagement {
    // A plugin build: it supplies the spartangraphics.* convention plugins and offers no dependency substitutions to
    // this build or to a consumer's composite. Plugins not found here resolve from the Gradle Plugin Portal, the
    // default.
    includeBuild("build-logic")
}

plugins {
    // Settings plugins cannot read the version catalog, so this is the one version outside gradle/libs.versions.toml.
    // It lets the JDK 21 toolchain the library modules request be provisioned when it is not installed.
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

dependencyResolutionManagement {
    // The default repositoriesMode is kept on purpose: the Kotlin/JS plugin adds Node.js and Yarn distribution
    // repositories to projects, and FAIL_ON_PROJECT_REPOS or PREFER_SETTINGS would reject them.
    repositories { mavenCentral() }
}

// Names the build, not an artifact: the root project publishes nothing. A composite consumer must not have a project
// of the same name; includeBuild(...) { name = "..." } is the escape hatch.
rootProject.name = "SpartanGraphics"

// Folder name = Gradle project name = artifactId. A new entry here also needs: the BOM list in
// graphics-bom/build.gradle.kts, a dokka(project(...)) line in the root build (library modules only),
// and a committed ABI dump (CONTRIBUTING.md, "Adding a module").
include("graphics-bom", "graphics-core", "graphics-desktop")
