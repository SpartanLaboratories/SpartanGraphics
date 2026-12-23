// build-logic is a plugin build, included from the root settings' pluginManagement block. A plugin build does not
// inherit the main build's version catalog, so the same file is imported here under the same name: the root build's
// plugins {} block and this build then read one set of versions.
dependencyResolutionManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal() // fallback for plugin markers; the markers used here are also on Maven Central
    }
    versionCatalogs {
        create("libs") { from(files("../gradle/libs.versions.toml")) }
    }
}

rootProject.name = "build-logic"
