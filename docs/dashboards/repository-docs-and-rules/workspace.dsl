// repository-docs-and-rules — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        reader = person "Reader" "Wants to know what the repository offers."
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        org = softwareSystem "Organization guide" "The organization's contributing baseline, coding rules and versioning scheme." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            repoDocs = container "repository-docs-and-rules" "Tells a reader what this repository is and a contributor how to build, test, extend and release it, and keeps line endings and formatting the same on every machine." "Markdown · dotfiles" {
                readme = component "README.md" "The modules and their coordinates, what a consumer needs, how to build, how to use the build from another one, the project site and the roadmap." "Markdown" "Public"
                changelog = component "CHANGELOG.md" "What changed, version by version. A release takes its notes from here." "Markdown" "Public"
                contributing = component "CONTRIBUTING.md" "This repository's own facts, beside the organization's baseline and coding rules it links to." "Markdown" "Public"
                build = component "build and test" "What to run, when, and what the six selectable sets and the gating set are." "Markdown section" "Internal"
                extend = component "extend" "Every place a new module is written in, its card on the landing page included, and how the API dumps are updated." "Markdown section" "Internal"
                ship = component "CI, protection and releases" "The jobs and which of them are required, how main is protected and the way out of a stuck check, and how a version bump is released." "Markdown section" "Internal"
                siteGuide = component "project site" "How the project site is assembled and published, the GitHub Pages setting it needs, and what to do when a deployment fails." "Markdown section" "Internal"
                websiteReadme = component "website/README.md" "What each file of the project site is, what on the page goes out of date, its checks, and how to look at it locally. It is not published." "Markdown" "Public"
                attributes = component ".gitattributes" "Line endings in every checkout, with rules of their own for gradlew, the API dumps and the Yarn lock." "Git attributes" "Public"
                editor = component ".editorconfig" "Shared editor defaults. The API dumps and the Yarn lock are left exactly as their tools wrote them." "EditorConfig" "Public"
                ignore = component ".gitignore" "Keeps build output out of Git, and keeps the wrapper jar and source folders named build in." "Git ignore rules" "Public"
            }
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            apiGuard = container "public-api-guard" "Strict explicit API and the committed API dumps, checked by check." "Kotlin Gradle plugin ABI validation"
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
            governance = container "repository-governance" "GitHub's settings: how main is protected, and how a pull request merges." "GitHub branch protection"
            docs = container "documentation-pipeline" "Dokka on each library module, the API reference, the project site around it and the guard against an empty reference." "Dokka 2.3.1"
            testSets = container "test-set-selection" "-PtestSet selects test sets by package on every test task." "Kotlin helper"
            suite = container "build-logic-test-suite" "The tests of the build logic, many of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
        }
        reader -> sg.repoDocs.readme "Reads first"
        contributor -> sg.repoDocs.contributing "Follows"
        sg.repoDocs.readme -> sg.repoDocs.contributing "Points a contributor to"
        sg.repoDocs.readme -> sg.modules "Lists the coordinates of"
        sg.repoDocs.contributing -> sg.repoDocs.build "Holds"
        sg.repoDocs.contributing -> sg.repoDocs.extend "Holds"
        sg.repoDocs.contributing -> sg.repoDocs.ship "Holds"
        sg.repoDocs.contributing -> sg.repoDocs.siteGuide "Holds"
        sg.repoDocs.siteGuide -> sg.docs "Documents the project site of"
        sg.repoDocs.siteGuide -> sg.repoDocs.websiteReadme "Leaves the page itself to"
        sg.repoDocs.websiteReadme -> sg.docs "Explains the pages of"
        sg.repoDocs.contributing -> org "Supplements"
        sg.repoDocs.changelog -> org "Follows the versioning scheme of"
        sg.repoDocs.ship -> sg.repoDocs.changelog "Has a release take its notes from"
        sg.repoDocs.ship -> sg.ci "Names the jobs of"
        sg.repoDocs.ship -> sg.governance "Documents, with how to change it"
        sg.repoDocs.build -> sg.testSets "Documents"
        sg.repoDocs.extend -> sg.definition "Says where a module is listed in"
        sg.testSets -> sg.repoDocs.build "Points to, when gating is asked for"
        sg.repoDocs.attributes -> sg.apiGuard "Keeps LF on the dumps of"
        sg.repoDocs.editor -> sg.apiGuard "Leaves the dumps of, as written"
        sg.suite -> sg.repoDocs.attributes "Checks the rules of"
        sg.suite -> sg.repoDocs.ignore "Checks the rules of"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "repository-docs-and-rules and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.repoDocs "Components" "repository-docs-and-rules as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.repoDocs "Contribute" "What a contributor reads, as built." {
            contributor -> sg.repoDocs.contributing "opens the guide"
            sg.repoDocs.contributing -> org "the baseline and coding rules"
            sg.repoDocs.contributing -> sg.repoDocs.build "what to run before a commit"
            sg.repoDocs.build -> sg.testSets "which sets to select"
            sg.repoDocs.contributing -> sg.repoDocs.extend "where a new module is listed"
            sg.repoDocs.extend -> sg.definition "settings and the catalog"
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
