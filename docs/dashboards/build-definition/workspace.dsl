// build-definition — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        consumerBuild = person "Including build" "Another Gradle build that includes this one as a composite."
        central = softwareSystem "Maven Central" "Serves the build's dependencies." "External"
        portal = softwareSystem "Gradle Plugin Portal" "Serves the foojay settings plugin." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            definition = container "build-definition" "Declares what the build is made of and loads every plugin exactly once: the wrapper, the project list, the version catalog, the shared group and version, and the root script." "Gradle 9.9.4 · Kotlin DSL" {
                settings = component "settings.gradle.kts" "Names the build SpartanGraphics, includes build-logic as a plugin build and the three projects, and declares Maven Central for their dependencies." "Gradle settings script" "Public"
                includeLogic = component "pluginManagement" "Includes build-logic as a plugin build, so it supplies the convention plugins and offers no dependency substitution to a consumer's composite." "settings block" "Internal"
                foojay = component "foojay resolver 1.0.0" "The toolchain resolver. Its version is the one written outside the catalog, because a settings plugin cannot read the catalog." "settings plugin" "Internal"
                include = component "include(…)" "The project list. A folder's name is its Gradle project name and its artifact id." "settings statement" "Internal"
                root = component "build.gradle.kts" "The root script. It loads the plugins every module uses and aggregates the modules' API documentation into one reference, with its logo, stylesheet and footer; it publishes nothing." "Gradle script" "Public"
                hoist = component "plugins { } hoist" "Loads the two Kotlin plugins, vanniktech and Dokka once into the root classpath, from the catalog aliases, so every project shares one copy of each. Dokka is applied, because the root is the aggregate." "plugins block" "Internal"
                catalog = component "gradle/libs.versions.toml" "The one place a version is written, foojay's excepted. The root script and build-logic read the same aliases, so they cannot load different plugin versions." "version catalog" "Public"
                floor = component "kotlin-floor = 2.2.0" "The consumer floor: the Kotlin standard library a consumer is asked for, and the source of the language and API level." "catalog version" "Internal"
                kotlin = component "kotlin = 2.4.21" "The version of the Kotlin compiler and of both Kotlin plugins." "catalog version" "Internal"
                properties = component "gradle.properties" "Project identity and the flags of this build's own runs." "Gradle properties" "Public"
                identity = component "group and version" "Gradle assigns both to every project before a script runs, so every publication, the BOM included, carries the one version line." "project properties" "Internal"
                flags = component "runtime flags" "Used when this build is the root of an invocation. A composite consumer that includes this build runs with its own flags." "Gradle properties" "Internal"
                wrapper = component "Gradle wrapper" "Downloads and starts the pinned Gradle for a contributor and for CI. The distribution is checked against its SHA-256." "Gradle wrapper" "Public"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            docs = container "documentation-pipeline" "Dokka on each library module, the API reference, the project site around it and the guard against an empty reference." "Dokka 2.3.1"
        }
        contributor -> sg.definition.wrapper "Runs ./gradlew"
        consumerBuild -> sg.definition.settings "Includes the build with its own Gradle, 9.0.0 or newer"
        sg.definition.wrapper -> sg.definition.settings "Starts Gradle 9.9.4 on"
        sg.definition.settings -> sg.definition.includeLogic "Reads first"
        sg.definition.includeLogic -> sg.conventions "Includes the build that supplies"
        sg.definition.settings -> sg.definition.foojay "Applies"
        sg.definition.foojay -> portal "Is resolved from"
        sg.definition.settings -> sg.definition.include "Lists the projects in"
        sg.definition.include -> sg.modules "Includes"
        sg.definition.include -> sg.bom "Includes"
        sg.definition.settings -> sg.definition.root "Configures the root project from"
        sg.definition.properties -> sg.definition.identity "Holds"
        sg.definition.properties -> sg.definition.flags "Holds"
        sg.definition.identity -> sg.modules "Sets group and version on"
        sg.definition.identity -> sg.bom "Sets group and version on"
        sg.definition.catalog -> sg.definition.floor "Holds"
        sg.definition.catalog -> sg.definition.kotlin "Holds"
        sg.definition.root -> sg.definition.hoist "Loads the plugins in"
        sg.definition.hoist -> sg.definition.catalog "Reads the four plugin aliases of"
        sg.conventions -> sg.definition.catalog "Reads the same aliases of"
        sg.definition.root -> sg.docs "Lists the documented modules and sets the reference's theme for"
        sg.definition.settings -> central "Resolves dependencies from"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "build-definition and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.definition "Components" "build-definition as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.definition "Configure" "How an invocation configures the build, as built." {
            contributor -> sg.definition.wrapper "./gradlew build"
            sg.definition.wrapper -> sg.definition.settings "evaluates the settings"
            sg.definition.includeLogic -> sg.conventions "compiles the convention plugins"
            sg.definition.identity -> sg.modules "assigns group and version"
            sg.definition.root -> sg.definition.hoist "loads the plugins once"
            sg.definition.hoist -> sg.definition.catalog "takes the versions"
            autoLayout lr
        }
        styles {
            element "Person"          { shape person  background #08427b color #ffffff }
            element "Software System" { background #1168bd color #ffffff }
            element "External"        { background #999999 color #ffffff }
            element "Container"       { background #438dd5 color #ffffff }
            element "Component"       { background #85bbf0 color #000000 }
            element "Internal"        { background #c6dcf5 color #000000 }
            element "Standalone"      { background #eeeeee color #000000 border dotted }
            element "Planned"         { background #ffffff color #666666 border dashed opacity 60 }
        }
    }
}
