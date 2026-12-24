// convention-layer — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        central = softwareSystem "Maven Central" "Serves the plugins the conventions apply." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            conventions = container "convention-layer" "Turns a module's one-line plugin application into a fully configured, publishable library project, with every shared value read from one place." "Gradle included build · Kotlin DSL plugins" {
                kmp = component "spartangraphics.kmp-library" "Configures a multiplatform library: the jvm and js targets, the consumer floor, the source sets' dependencies, the API guard, the test sets and publishing." "precompiled script plugin" "Public"
                targets = component "targets" "The jvm target states its JVM level as a variant attribute, so a consumer on an older JVM fails at dependency resolution." "Kotlin DSL" "Internal"
                sourceSets = component "source-set dependencies" "The BOM, the stdlib floor and kotlin-logging in common code, slf4j on the JVM, the compiler's stdlib on js, and the test libraries." "Kotlin DSL" "Internal"
                jvm = component "spartangraphics.jvm-library" "Configures a JVM library with the same floor, JVM level, dependencies, API guard, test sets and publishing." "precompiled script plugin" "Public"
                policy = component "SpartanBuild" "Build policy that is not a version: the JVM level, the six test sets, the markers left out of the API dumps, the BOM's path, and the documentation's footer, stylesheet and logo." "Kotlin object" "Public"
                catalogKt = component "Catalog.kt" "The one place a catalog alias is looked up. A missing entry fails with the file, the table and the alias." "Kotlin" "Public"
                floorKt = component "Floor.kt" "Turns the catalog's floor into a Kotlin language level, and sets the JVM target and default-method shape." "Kotlin" "Internal"
                logicSettings = component "build-logic/settings.gradle.kts" "Creates the catalog libs from the root build's file, so both builds read one set of versions." "Gradle settings script" "Internal"
                logicBuild = component "build-logic/build.gradle.kts" "Compiles the conventions with Gradle's embedded Kotlin, with the four plugins' markers taken from the catalog." "Gradle script" "Internal"
            }
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            apiGuard = container "public-api-guard" "Strict explicit API and the committed API dumps, checked by check." "Kotlin Gradle plugin ABI validation"
            testSets = container "test-set-selection" "-PtestSet selects test sets by package on every test task." "Kotlin helper"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            suite = container "build-logic-test-suite" "The tests of the build logic, many of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        contributor -> sg.conventions.policy "Changes a shared value in"
        sg.modules -> sg.conventions.kmp "Applies, in graphics-core"
        sg.modules -> sg.conventions.jvm "Applies, in graphics-desktop"
        sg.conventions.kmp -> sg.conventions.targets "Declares"
        sg.conventions.kmp -> sg.conventions.sourceSets "Declares"
        sg.conventions.kmp -> sg.apiGuard "Calls guardPublicApi()"
        sg.conventions.jvm -> sg.apiGuard "Calls guardPublicApi()"
        sg.conventions.kmp -> sg.testSets "Calls configureTestSets()"
        sg.conventions.jvm -> sg.testSets "Calls configureTestSets()"
        sg.conventions.kmp -> sg.publishing "Applies"
        sg.conventions.jvm -> sg.publishing "Applies"
        sg.conventions.kmp -> sg.conventions.catalogKt "Looks up libraries and the floor in"
        sg.conventions.jvm -> sg.conventions.catalogKt "Looks up libraries and the floor in"
        sg.conventions.catalogKt -> sg.conventions.floorKt "Parses the floor with"
        sg.conventions.kmp -> sg.conventions.floorKt "Applies the floor and JVM shape of"
        sg.conventions.jvm -> sg.conventions.floorKt "Applies the floor and JVM shape of"
        sg.conventions.floorKt -> sg.conventions.policy "Reads the JVM level of"
        sg.conventions.sourceSets -> sg.bom "Adds as an api platform"
        sg.conventions.jvm -> sg.bom "Adds as an api platform"
        sg.conventions.logicSettings -> sg.definition "Reads the catalog of"
        sg.conventions.logicBuild -> central "Resolves the plugin markers from"
        sg.conventions.logicBuild -> sg.conventions.kmp "Compiles"
        sg.conventions.logicBuild -> sg.conventions.jvm "Compiles"
        sg.definition -> sg.conventions.logicSettings "Includes the build of"
        sg.suite -> sg.conventions.logicBuild "Tests a copy of"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "convention-layer and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.conventions "Components" "convention-layer as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.conventions "ApplyConvention" "What applying the multiplatform convention does, as built." {
            sg.modules -> sg.conventions.kmp "plugins { id(…kmp-library) }"
            sg.conventions.kmp -> sg.publishing "applies the publishing convention"
            sg.conventions.kmp -> sg.apiGuard "guardPublicApi()"
            sg.conventions.kmp -> sg.conventions.catalogKt "kotlinFloor()"
            sg.conventions.catalogKt -> sg.conventions.floorKt "parseKotlinFloor"
            sg.conventions.kmp -> sg.testSets "configureTestSets()"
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
