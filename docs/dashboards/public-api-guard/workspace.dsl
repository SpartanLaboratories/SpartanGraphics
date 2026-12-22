// public-api-guard — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/3-g1-build-skeleton 4915039 (2026-12-22). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        reviewer = person "Reviewer" "Reads the dump's diff in a pull request."

        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            apiGuard = container "public-api-guard" "Makes every public declaration deliberate and every public-API change visible as a reviewed diff." "Kotlin Gradle plugin ABI validation" {
                guard = component "guardPublicApi()" "Switches on both guards for the multiplatform and the JVM extension alike." "Kotlin function" "Public"
                explicit = component "strict explicitApi()" "A public declaration without a written visibility or return type fails the compile. Test source sets are exempt." "Kotlin compiler option" "Internal"
                abi = component "abiValidation { }" "Compares the compiled public API with the committed dumps. Declarations marked with a listed annotation are left out; the list is empty." "Kotlin Gradle plugin DSL" "Internal"
                check = component "checkKotlinAbi" "Fails when the public API differs from the dump. It runs after updateKotlinAbi when both are asked for." "Gradle task" "Public"
                update = component "updateKotlinAbi" "Writes the dumps after an intended change, so the change is reviewed as a diff and committed with the code." "Gradle task" "Public"
                coreDump = component "graphics-core.api" "The public JVM API of graphics-core as last recorded." "ABI dump" "Public"
                coreKlib = component "graphics-core.klib.api" "The public js API of graphics-core as last recorded." "klib ABI dump" "Public"
                desktopDump = component "graphics-desktop.api" "The public JVM API of graphics-desktop as last recorded." "ABI dump" "Public"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
            repoDocs = container "repository-docs-and-rules" "README, CONTRIBUTING, CHANGELOG and the repository's file rules." "Markdown · dotfiles"
            suite = container "build-logic-test-suite" "The tests of the build logic, most of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        sg.conventions -> sg.apiGuard.guard "Calls, in both library conventions"
        sg.apiGuard.guard -> sg.apiGuard.explicit "Switches on"
        sg.apiGuard.guard -> sg.apiGuard.abi "Switches on"
        sg.apiGuard.abi -> sg.apiGuard.check "Registers, on check"
        sg.apiGuard.abi -> sg.apiGuard.update "Registers"
        sg.apiGuard.check -> sg.apiGuard.coreDump "Compares with"
        sg.apiGuard.check -> sg.apiGuard.coreKlib "Compares with"
        sg.apiGuard.check -> sg.apiGuard.desktopDump "Compares with"
        sg.apiGuard.update -> sg.apiGuard.coreDump "Rewrites"
        sg.apiGuard.update -> sg.apiGuard.coreKlib "Rewrites"
        sg.apiGuard.update -> sg.apiGuard.desktopDump "Rewrites"
        sg.apiGuard.explicit -> sg.modules "Checks the main sources of"
        contributor -> sg.apiGuard.update "Runs, after an intended change"
        reviewer -> sg.apiGuard.coreDump "Reads the diff of"
        sg.ci -> sg.apiGuard.check "Runs, through build"
        sg.repoDocs -> sg.apiGuard.coreDump "Keeps LF line endings on"
        sg.suite -> sg.apiGuard.guard "Tests, in nested builds"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "public-api-guard and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.apiGuard "Components" "public-api-guard as built at 4915039." {
            include *
            autoLayout tb
        }
        dynamic sg.apiGuard "ChangeTheApi" "How an intended API change is recorded, as built." {
            contributor -> sg.apiGuard.update "./gradlew updateKotlinAbi"
            sg.apiGuard.update -> sg.apiGuard.coreDump "writes the new API"
            reviewer -> sg.apiGuard.coreDump "reads the diff"
            sg.ci -> sg.apiGuard.check "build runs the check"
            sg.apiGuard.check -> sg.apiGuard.coreDump "API and dump agree"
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
