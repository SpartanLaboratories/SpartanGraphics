// ci-workflow — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        github = softwareSystem "GitHub" "Starts the workflow, holds its cache and artifacts, and shows its checks." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            ci = container "ci-workflow" "Runs every guard of the build, in four jobs, on each pull request that changes more than documentation and on every push to main. Three of the jobs are required checks of main." "GitHub Actions" {
                changes = component "Detect build-relevant changes" "Says that nothing build-relevant changed only when a pull request touches nothing but Markdown files and files under docs/, those of docs/brand/ and docs/dokka/ excepted: the logo and the stylesheet are built into the API reference and the project site. It builds nothing and is not a required check." "GitHub Actions job" "Public"
                settings = component "workflow settings" "Permissions, concurrency and the JDK version every job uses. A push to main is never cancelled: it writes the Gradle cache, as the deployment of the project site does." "workflow keys" "Internal"
                build = component "Build (windows-latest)" "Runs every check of every module, renders the API reference and uploads it, then assembles the project site with the deployment's own script. A required check of main." "GitHub Actions job" "Public"
                testkit = component "build-logic (TestKit)" "Runs the integration, end-to-end and nonfunctional suites of build-logic on Windows. A required check of main." "GitHub Actions job" "Public"
                ubuntu = component "Compile (ubuntu-latest)" "Checks that gradlew is executable, then compiles everything on Linux. A required check of main." "GitHub Actions job" "Public"
                macos = component "Compile (macos-latest)" "Checks that gradlew is executable, then compiles everything on macOS. Not a required check: GitHub does not always have a macOS machine free, and cancels a job that has waited 15 minutes for one." "GitHub Actions job" "Public"
            }
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            apiGuard = container "public-api-guard" "Strict explicit API and the committed API dumps, checked by check." "Kotlin Gradle plugin ABI validation"
            docs = container "documentation-pipeline" "Dokka on each library module, the API reference, the project site around it and the guard against an empty reference." "Dokka 2.3.1"
            suite = container "build-logic-test-suite" "The tests of the build logic, many of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
            bom = container "bill-of-materials" "graphics-bom: keeps every published artifact on one version, and fails check when a module is missing." "java-platform"
            governance = container "repository-governance" "GitHub's settings: how main is protected, and how a pull request merges." "GitHub branch protection"
            repoDocs = container "repository-docs-and-rules" "README, CONTRIBUTING, CHANGELOG and the repository's file rules." "Markdown · dotfiles"
        }
        contributor -> github "Opens a pull request on"
        github -> sg.ci.changes "Starts"
        sg.ci.changes -> sg.ci.build "Tells whether to run"
        sg.ci.changes -> sg.ci.testkit "Tells whether to run"
        sg.ci.changes -> sg.ci.ubuntu "Tells whether to run"
        sg.ci.changes -> sg.ci.macos "Tells whether to run"
        sg.ci.settings -> sg.ci.changes "Apply to"
        sg.ci.build -> sg.definition "Runs the wrapper of"
        sg.ci.build -> sg.apiGuard "Runs, through build"
        sg.ci.build -> sg.bom "Runs the coverage check of"
        sg.ci.build -> sg.docs "Renders the reference and assembles the project site of"
        sg.ci.build -> sg.suite "Runs the in-process tests of"
        sg.ci.build -> github "Uploads the API reference to"
        sg.ci.testkit -> sg.suite "Runs the nested suites of"
        sg.suite -> sg.ci.settings "Checks that no job can deploy under"
        sg.ci.ubuntu -> sg.definition "Runs the wrapper of"
        sg.ci.macos -> sg.definition "Runs the wrapper of"
        sg.repoDocs -> sg.ci.build "Documents, with the other jobs"
        sg.governance -> sg.ci.build "Requires before a merge"
        sg.governance -> sg.ci.testkit "Requires before a merge"
        sg.governance -> sg.ci.ubuntu "Requires before a merge"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "ci-workflow and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.ci "Components" "ci-workflow as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.ci "PullRequest" "A pull request that changes the build, as built." {
            contributor -> github "opens a pull request"
            github -> sg.ci.changes "starts the workflow"
            sg.ci.changes -> sg.ci.build "relevant"
            sg.ci.build -> sg.apiGuard "checks the API dumps"
            sg.ci.build -> sg.docs "renders the API reference"
            sg.ci.build -> github "uploads it"
            sg.ci.build -> sg.docs "assembles the project site"
            sg.ci.changes -> sg.ci.testkit "relevant"
            sg.ci.testkit -> sg.suite "the nested suites"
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
