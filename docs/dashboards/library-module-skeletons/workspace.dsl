// library-module-skeletons — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/3-g1-build-skeleton 4915039 (2026-12-22). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        consumer = person "Consumer" "A build that uses the libraries, today by including this one as a composite."

        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            modules = container "library-module-skeletons" "The two library projects, graphics-core and graphics-desktop, each a convention, its POM text, its dependencies on other modules and its committed API dumps. Neither holds Kotlin source yet." "Kotlin Multiplatform · Kotlin/JVM" {
                core = component "graphics-core" "Will hold the renderer-independent graphics model and the backend contracts, for the JVM and JS. It has no source yet." "Kotlin Multiplatform library" "Public"
                coreJvm = component "graphics-core-jvm" "The JVM artifact. Its variants state JVM 21, so an older consumer fails at resolution." "Kotlin/JVM target" "Public"
                coreJs = component "graphics-core-js" "The js artifact. Its standard library follows the compiler, so a web consumer needs Kotlin 2.4." "Kotlin/JS target" "Public"
                coreApi = component "graphics-core/api" "The recorded public API of both targets." "ABI dumps" "Internal"
                desktop = component "graphics-desktop" "Will hold the desktop backend: window, input and OpenGL rendering on LWJGL. It has no source yet, and no LWJGL dependency." "Kotlin/JVM library" "Public"
                desktopApi = component "graphics-desktop/api" "The recorded public API." "ABI dump" "Internal"
                yarn = component "kotlin-js-store/yarn.lock" "The Yarn lock the Kotlin/JS plugin writes and checks." "Yarn lock" "Internal"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
        }
        consumer -> sg.modules.desktop "Depends on, through a composite build"
        consumer -> sg.modules.core "Depends on, through a composite build"
        sg.modules.desktop -> sg.modules.core "Has as api"
        sg.modules.core -> sg.modules.coreJvm "Publishes as"
        sg.modules.core -> sg.modules.coreJs "Publishes as"
        sg.modules.core -> sg.modules.coreApi "Records its API in"
        sg.modules.desktop -> sg.modules.desktopApi "Records its API in"
        sg.modules.core -> sg.conventions "Applies spartangraphics.kmp-library of"
        sg.modules.desktop -> sg.conventions "Applies spartangraphics.jvm-library of"
        sg.modules.core -> sg.bom "Carries as an api platform"
        sg.modules.desktop -> sg.bom "Carries as an api platform"
        sg.definition -> sg.modules.core "Includes, with group and version"
        sg.definition -> sg.modules.desktop "Includes, with group and version"
        sg.modules.coreJs -> sg.modules.yarn "Locks its tools in"
        sg.modules.core -> sg.publishing "Is shaped for publication by"
        sg.modules.desktop -> sg.publishing "Is shaped for publication by"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "library-module-skeletons and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.modules "Components" "library-module-skeletons as built at 4915039." {
            include *
            autoLayout tb
        }
        dynamic sg.modules "Consume" "How a consumer gets the modules today, as built." {
            consumer -> sg.modules.desktop "depends on the root coordinate"
            sg.modules.desktop -> sg.modules.core "brings it as api"
            sg.modules.core -> sg.modules.coreJvm "the JVM variant is chosen"
            sg.modules.core -> sg.bom "one version for all"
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
