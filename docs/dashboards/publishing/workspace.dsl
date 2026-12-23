// publishing — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/3-g1-build-skeleton 4915039 (2026-12-22). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        maintainer = person "Maintainer" "Publishes from a machine that holds the signing key and the portal token."
        portal = softwareSystem "Central Portal" "Receives the signed artifacts for Maven Central." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            publishing = container "publishing" "Gives every published project the coordinates, POM, signing and artifact shape Maven Central requires, chosen by the project's kind." "vanniktech Maven publish 0.37.0" {
                plugin = component "spartangraphics.publishing" "The convention both library conventions and the BOM apply." "precompiled script plugin" "Public"
                coordinates = component "coordinates" "Taken from gradle.properties and the project's name." "vanniktech DSL" "Internal"
                pom = component "POM" "The shared POM text. A module adds its own name and description." "vanniktech DSL" "Internal"
                signing = component "signAllPublications()" "Signs when a publication task runs. The keys are never in the build or in CI." "vanniktech DSL" "Internal"
                kmpKind = component "Kotlin Multiplatform" "Every publication carries a sources jar and a javadoc jar built from Dokka's HTML." "publishing platform" "Internal"
                jvmKind = component "Kotlin/JVM" "One publication with a sources jar and a javadoc jar built from Dokka's HTML." "publishing platform" "Internal"
                bomKind = component "java-platform" "The BOM: pom packaging, with no javadoc jar and no sources jar." "publishing platform" "Internal"
                kindGuard = component "no known kind" "A project of none of the three kinds fails, naming the kinds and the branch to add." "Gradle check" "Internal"
                tasks = component "publish tasks" "vanniktech's tasks. They run from the merged default branch, never in CI, and have not been run for this repository." "Gradle tasks" "Public"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            docs = container "documentation-pipeline" "Dokka on each library module, the aggregated API site and the guard against an empty one." "Dokka 2.3.1"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            suite = container "build-logic-test-suite" "The tests of the build logic, most of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        sg.conventions -> sg.publishing.plugin "Applies, in both library conventions"
        sg.bom -> sg.publishing.plugin "Applies"
        sg.publishing.plugin -> sg.publishing.coordinates "Sets"
        sg.publishing.plugin -> sg.publishing.pom "Sets"
        sg.publishing.plugin -> sg.publishing.signing "Switches on"
        sg.publishing.coordinates -> sg.definition "Take group and version from"
        sg.publishing.plugin -> sg.publishing.kmpKind "Selects, for graphics-core"
        sg.publishing.plugin -> sg.publishing.jvmKind "Selects, for graphics-desktop"
        sg.publishing.plugin -> sg.publishing.bomKind "Selects, for graphics-bom"
        sg.publishing.plugin -> sg.publishing.kindGuard "Ends with"
        sg.publishing.kmpKind -> sg.docs "Calls configureDokka(), takes the javadoc jar of"
        sg.publishing.jvmKind -> sg.docs "Calls configureDokka(), takes the javadoc jar of"
        sg.modules -> sg.publishing.pom "Adds its name and description to"
        sg.publishing.plugin -> sg.publishing.tasks "Registers"
        maintainer -> sg.publishing.tasks "Would run, for a release"
        sg.publishing.tasks -> portal "Would upload to; nothing is published yet"
        sg.publishing.tasks -> sg.publishing.signing "Sign with"
        sg.suite -> sg.publishing.plugin "Tests the published metadata of"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "publishing and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.publishing "Components" "publishing as built at 4915039." {
            include *
            autoLayout tb
        }
        dynamic sg.publishing "ShapePublication" "How a library's publication gets its shape, as built." {
            sg.conventions -> sg.publishing.plugin "applies the convention"
            sg.publishing.plugin -> sg.publishing.coordinates "group, name, version"
            sg.publishing.plugin -> sg.publishing.pom "licence, developer, scm"
            sg.publishing.plugin -> sg.publishing.kmpKind "the kind is recognised"
            sg.publishing.kmpKind -> sg.docs "configureDokka()"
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
