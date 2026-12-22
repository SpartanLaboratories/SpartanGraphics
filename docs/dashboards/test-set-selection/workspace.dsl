// test-set-selection — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/3-g1-build-skeleton 4915039 (2026-12-22). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        includingBuild = person "Including build" "A build that includes this one; its -P values reach this build."

        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            testSets = container "test-set-selection" "Lets one Gradle property, -PtestSet, select test sets by package on every test task of every target, and refuses a request it does not know." "Kotlin helper of build-logic" {
                property = component "-PtestSet" "The Gradle property a contributor passes. Entries are trimmed, blank ones ignored and duplicates dropped; with none, every set runs." "Gradle property" "Public"
                sets = component "SpartanBuild.TEST_SETS" "The names a request may hold. Gating is not one: the gating set is the pre-commit run and has no package." "Kotlin constant" "Public"
                parse = component "parseTestSets(raw, known)" "Parses the request. A failure names every unknown value and the known sets, and for gating points to CONTRIBUTING.md." "Kotlin function" "Internal"
                pattern = component "testSetFilterPattern(testSet)" "The filter pattern of one set: every test of that set, whatever it tests, on any target." "Kotlin function" "Internal"
                configure = component "configureTestSets(requested)" "Reads the request while the project is configured and adds the patterns to its test tasks, those registered later included." "Kotlin function" "Public"
                filter = component "filter on every AbstractTestTask" "Each test task includes only the chosen packages; a set with no tests on a target passes without running any." "Gradle test filter" "Internal"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            repoDocs = container "repository-docs-and-rules" "README, CONTRIBUTING, CHANGELOG and the repository's file rules." "Markdown · dotfiles"
            suite = container "build-logic-test-suite" "The tests of the build logic, most of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        contributor -> sg.testSets.property "Passes"
        includingBuild -> sg.testSets.property "Passes on, from its own command line"
        sg.conventions -> sg.testSets.configure "Calls, in both library conventions"
        sg.conventions -> sg.testSets.sets "Holds, in SpartanBuild"
        sg.testSets.configure -> sg.testSets.property "Reads"
        sg.testSets.configure -> sg.testSets.parse "Parses with"
        sg.testSets.parse -> sg.testSets.sets "Checks names against"
        sg.testSets.parse -> sg.repoDocs "Points to, for gating"
        sg.testSets.configure -> sg.testSets.pattern "Builds each pattern with"
        sg.testSets.configure -> sg.testSets.filter "Adds the patterns to"
        sg.testSets.filter -> sg.modules "Selects the tests of"
        sg.suite -> sg.testSets.configure "Tests, in-process and in nested builds"
        sg.suite -> sg.testSets.parse "Tests, as a pure function"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "test-set-selection and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.testSets "Components" "test-set-selection as built at 4915039." {
            include *
            autoLayout tb
        }
        dynamic sg.testSets "SelectSets" "How a request selects tests, as built." {
            contributor -> sg.testSets.property "-PtestSet=component,deterministic"
            sg.testSets.configure -> sg.testSets.property "reads it at configuration"
            sg.testSets.configure -> sg.testSets.parse "parses it"
            sg.testSets.parse -> sg.testSets.sets "every name known"
            sg.testSets.configure -> sg.testSets.pattern "one pattern per set"
            sg.testSets.configure -> sg.testSets.filter "added to every test task"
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
