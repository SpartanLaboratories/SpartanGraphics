// bill-of-materials — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/3-g1-build-skeleton 4915039 (2026-12-22). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        consumer = person "Consumer" "A Gradle or Maven build that uses the libraries."

        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            bom = container "bill-of-materials" "graphics-bom keeps every artifact this repository publishes on one version in a consumer's build, and fails check when a module is missing from its list." "java-platform · Gradle" {
                script = component "graphics-bom/build.gradle.kts" "The BOM project. allowDependencies() is not called, so a dependency added by mistake fails at configuration instead of being published." "java-platform project" "Public"
                kmpList = component "kmpModules" "The multiplatform modules. Each gives a project constraint for the root coordinate and a string constraint for each target's artifact." "Kotlin list" "Internal"
                jvmList = component "jvmModules" "The JVM modules. Each gives one project constraint." "Kotlin list" "Internal"
                task = component "VerifyBomCoverage" "Reads every module's build script and fails with one line per disagreement. It reads files only, never another project." "Gradle task class" "Public"
                problems = component "bomCoverageProblems(…)" "Classifies each script by the library convention id it applies, comments left out, and compares it with the lists. Each cause is reported once, with its repair." "Kotlin function" "Internal"
                reader = component "readModuleScripts(files)" "Reads the module scripts; a failure names the file and is never a partial map." "Kotlin function" "Internal"
                artifact = component "graphics-bom" "The platform a consumer imports to keep every SpartanGraphics artifact on one version. Every library module carries it as an api platform." "Maven BOM" "Public"
            }
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            suite = container "build-logic-test-suite" "The tests of the build logic, most of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        consumer -> sg.bom.artifact "Imports as a platform"
        sg.conventions -> sg.bom.script "Adds as an api platform to every library module"
        sg.bom.script -> sg.bom.kmpList "Constrains"
        sg.bom.script -> sg.bom.jvmList "Constrains"
        sg.bom.kmpList -> sg.modules "Names graphics-core of"
        sg.bom.jvmList -> sg.modules "Names graphics-desktop of"
        sg.bom.script -> sg.publishing "Applies"
        sg.bom.script -> sg.definition "Takes group and version from"
        sg.bom.script -> sg.bom.artifact "Builds"
        sg.bom.script -> sg.bom.task "Registers, on check"
        sg.bom.task -> sg.bom.kmpList "Takes as input"
        sg.bom.task -> sg.bom.jvmList "Takes as input"
        sg.bom.task -> sg.bom.reader "Reads the scripts with"
        sg.bom.task -> sg.bom.problems "Compares with"
        sg.bom.reader -> sg.modules "Reads the build scripts of"
        contributor -> sg.bom.kmpList "Adds a new multiplatform module to"
        sg.suite -> sg.bom.problems "Tests, as a pure function"
        sg.suite -> sg.bom.task "Tests, in-process and in nested builds"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "bill-of-materials and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.bom "Components" "bill-of-materials as built at 4915039." {
            include *
            autoLayout tb
        }
        dynamic sg.bom "CheckCoverage" "How a forgotten module is found, as built." {
            sg.bom.script -> sg.bom.task "check runs verifyBomCoverage"
            sg.bom.task -> sg.bom.reader "every module's script"
            sg.bom.reader -> sg.modules "*/build.gradle.kts"
            sg.bom.task -> sg.bom.problems "compare with both lists"
            contributor -> sg.bom.kmpList "adds the missing name"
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
