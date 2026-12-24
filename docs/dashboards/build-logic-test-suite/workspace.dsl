// build-logic-test-suite — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."

        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            suite = container "build-logic-test-suite" "Proves what the build promises, in the test set that matches each behaviour's risk, where it takes one by running real Gradle builds on a copy of this one, and never from the build cache." "JUnit 5 · Gradle TestKit" {
                test = component "test" "Runs the component and deterministic sets. The other sets' packages are excluded by name, so a new class of theirs cannot slip in." "Test task" "Public"
                component = component "component · 3 classes" "One helper each, against an in-memory Gradle project." "JUnit 5" "Internal"
                deterministic = component "deterministic · 3 classes" "The pure functions, on many inputs." "JUnit 5" "Internal"
                integrationTest = component "integrationTest" "Guards, metadata, compiler settings, the repository's own files, the links of the project site and the workflow that publishes it. Four classes start no nested build: RepositoryContractTest, VerifyBomCoverageTest, ProjectSiteLinksTest and PagesWorkflowTest." "Test task" "Public"
                e2eTest = component "e2eTest" "A Kotlin 2.1.20 consumer on Gradle 9.0.0 includes a copy of this build and compiles against it." "Test task" "Public"
                nonfunctionalTest = component "nonfunctionalTest" "The configuration cache is stored without problems, reused, and the guards still run on the reused entry. The project site's pages keep the accessibility basics and load no code or style from another site; that class starts no nested build." "Test task" "Public"
                buildCopy = component "RealBuildWorkspace" "Copies the real build, runs TestKit on it, and changes files only inside mutating { }, which restores them. It refuses check and the js test tasks." "Kotlin class" "Internal"
                consumer = component "ConsumerFixture" "Writes the consumer project the end-to-end test builds." "Kotlin" "Internal"
                metadata = component "ModuleMetadata" "Reads the variants and dependencies of a published module." "Kotlin" "Internal"
                probes = component "2 probe scripts" "Print the compiler options and the test filters of the copied build." "Gradle script text" "Internal"
                siteModel = component "ProjectSite" "The project site as the repository's files would publish it: its pages, the logo and the reference's pages of each module that has a declaration. Nothing is rendered or assembled." "Kotlin class" "Internal"
            }
            conventions = container "convention-layer" "The convention plugins and helpers that configure each library module." "precompiled script plugins · Kotlin"
            apiGuard = container "public-api-guard" "Strict explicit API and the committed API dumps, checked by check." "Kotlin Gradle plugin ABI validation"
            docs = container "documentation-pipeline" "Dokka on each library module, the API reference, the project site around it and the guard against an empty reference." "Dokka 2.3.1"
            testSets = container "test-set-selection" "-PtestSet selects test sets by package on every test task." "Kotlin helper"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
        }
        contributor -> sg.suite.test "Runs, through :build-logic:check"
        contributor -> sg.suite.integrationTest "Runs by name"
        sg.ci -> sg.suite.test "Runs, in its Windows build job"
        sg.ci -> sg.suite.integrationTest "Runs, in its TestKit job"
        sg.ci -> sg.suite.e2eTest "Runs, in its TestKit job"
        sg.ci -> sg.suite.nonfunctionalTest "Runs, in its TestKit job"
        sg.suite.test -> sg.suite.component "Runs"
        sg.suite.test -> sg.suite.deterministic "Runs"
        sg.suite.component -> sg.conventions "Tests the catalog lookups of"
        sg.suite.component -> sg.docs "Tests the guard task of"
        sg.suite.deterministic -> sg.bom "Tests the coverage function of"
        sg.suite.deterministic -> sg.testSets "Tests the parser of"
        sg.suite.deterministic -> sg.conventions "Tests the floor parser of"
        sg.suite.integrationTest -> sg.suite.buildCopy "Builds in"
        sg.suite.e2eTest -> sg.suite.consumer "Builds"
        sg.suite.consumer -> sg.suite.buildCopy "Includes the copy in"
        sg.suite.nonfunctionalTest -> sg.suite.buildCopy "Builds in"
        sg.suite.buildCopy -> sg.definition "Copies"
        sg.suite.buildCopy -> sg.suite.probes "Appends to a script of the copy"
        sg.suite.integrationTest -> sg.suite.metadata "Reads publications with"
        sg.suite.integrationTest -> sg.suite.siteModel "Finds dead links with"
        sg.suite.nonfunctionalTest -> sg.suite.siteModel "Reads the pages with"
        sg.suite.siteModel -> sg.docs "Reads the site's files of"
        sg.suite.integrationTest -> sg.docs "Checks who can deploy the site of"
        sg.suite.integrationTest -> sg.ci "Checks that no job can deploy in"
        sg.suite.integrationTest -> sg.apiGuard "Tests"
        sg.suite.integrationTest -> sg.publishing "Tests the metadata of"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "build-logic-test-suite and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.suite "Components" "build-logic-test-suite as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.suite "NestedBuild" "How a nested-build test works, as built." {
            sg.ci -> sg.suite.integrationTest ":build-logic:integrationTest"
            sg.suite.integrationTest -> sg.suite.buildCopy "mutating { … }"
            sg.suite.buildCopy -> sg.definition "a copy of the real files"
            sg.suite.buildCopy -> sg.suite.probes "a probe is appended"
            sg.suite.integrationTest -> sg.suite.metadata "reads what was built"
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
