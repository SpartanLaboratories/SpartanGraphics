// spartangraphics — C4 model as code (Structurizr DSL): the systems and how they interact. Source of truth for the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository."
        consumer = person "Consumer" "A build that uses the libraries, today by including this one as a composite."
        github = softwareSystem "GitHub" "Hosts the repository, runs the workflow and shows its checks." "External"
        site = softwareSystem "Project site" "The landing page and the API reference on GitHub Pages. Not published yet: GitHub Pages is not turned on for the repository, and nothing has been deployed." "External,Planned"
        central = softwareSystem "Maven Central" "Serves the build's dependencies; no artifact of this repository is on it yet." "External"
        sg = softwareSystem "SpartanGraphics" "The Kotlin graphics libraries for the desktop and the web, still without source, and the Gradle build that configures, checks, documents and will publish them." {
            definition = container "build-definition" "Declares what the build is made of and loads every plugin exactly once: the wrapper, the project list, the version catalog, the shared group and version, and the root script." "Gradle 9.9.4 · Kotlin DSL"
            conventions = container "convention-layer" "Turns a module's one-line plugin application into a fully configured, publishable library project, with every shared value read from one place." "Gradle included build · Kotlin DSL plugins"
            apiGuard = container "public-api-guard" "Makes every public declaration deliberate and every public-API change visible as a reviewed diff." "Kotlin Gradle plugin ABI validation"
            docs = container "documentation-pipeline" "Renders each library module's API with Dokka into its javadoc jars and one API reference, assembles the project site around that reference, and fails the build when Dokka would document nothing or gives a warning." "Dokka 2.3.1"
            testSets = container "test-set-selection" "Lets one Gradle property, -PtestSet, select test sets by package on every test task of every target, and refuses a request it does not know." "Kotlin helper of build-logic"
            bom = container "bill-of-materials" "graphics-bom keeps every artifact this repository publishes on one version in a consumer's build, and fails check when a module is missing from its list." "java-platform · Gradle"
            modules = container "library-module-skeletons" "The two library projects, graphics-core and graphics-desktop, each a convention, its POM text, its dependencies on other modules and its committed API dumps. Neither holds Kotlin source yet." "Kotlin Multiplatform · Kotlin/JVM"
            suite = container "build-logic-test-suite" "Proves what the build promises, in the test set that matches each behaviour's risk, where it takes one by running real Gradle builds on a copy of this one, and never from the build cache." "JUnit 5 · Gradle TestKit"
            publishing = container "publishing" "Gives every published project the coordinates, POM, signing and artifact shape Maven Central requires, chosen by the project's kind." "vanniktech Maven publish 0.37.0"
            ci = container "ci-workflow" "Runs every guard of the build, in four jobs, on each pull request that changes more than documentation and on every push to main. Three of the jobs are required checks of main." "GitHub Actions"
            release = container "release-workflow" "Turns each version bump on main into a Maven Central release, a tag and a GitHub release, outside CI. There is no workflow and nothing has been released." "Gradle · GitHub releases" "Planned"
            governance = container "repository-governance" "GitHub's settings for the repository: changes reach main by pull request, with three required checks green and administrators included, and merge with a merge commit only." "GitHub branch protection"
            repoDocs = container "repository-docs-and-rules" "Tells a reader what this repository is and a contributor how to build, test, extend and release it, and keeps line endings and formatting the same on every machine." "Markdown · dotfiles"
        }
        contributor -> sg.definition "Runs ./gradlew"
        consumer -> sg.modules "Uses, through a composite build"
        sg.definition -> sg.conventions "Includes the build of"
        sg.modules -> sg.conventions "Apply a library convention of"
        sg.conventions -> sg.apiGuard "Calls guardPublicApi()"
        sg.conventions -> sg.testSets "Calls configureTestSets()"
        sg.conventions -> sg.publishing "Applies"
        sg.bom -> sg.publishing "Applies"
        sg.modules -> sg.bom "Carry as an api platform"
        sg.publishing -> sg.docs "Calls configureDokka()"
        sg.ci -> sg.definition "Runs the wrapper of"
        sg.ci -> sg.suite "Runs"
        sg.ci -> sg.docs "Renders the reference and assembles the project site of"
        sg.suite -> sg.docs "Tests"
        sg.repoDocs -> sg.docs "Explains"
        sg.docs -> site "Would deploy to (planned)"
        consumer -> site "Would read (planned)"
        github -> sg.docs "Starts the deployment of, on a push to main"
        sg.suite -> sg.conventions "Tests a copy of"
        sg.suite -> sg.apiGuard "Tests"
        sg.repoDocs -> sg.definition "Explains"
        github -> sg.ci "Starts"
        sg.definition -> central "Resolves dependencies from"
        sg.release -> sg.publishing "Would run its publish tasks (planned)"
        sg.release -> central "Would release to (planned)"
        sg.governance -> sg.ci "Requires three checks of"
        github -> sg.governance "Enforces"
        sg.repoDocs -> sg.governance "Explains"
        contributor -> github "Opens pull requests on"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "The systems in the repository." {
            include *
            autoLayout tb
        }
        dynamic sg "PullRequest" "What a pull request that changes the build sets off, as built." {
            contributor -> github "opens a pull request"
            github -> sg.ci "starts the workflow"
            sg.ci -> sg.definition "./gradlew build …"
            sg.definition -> sg.conventions "compiles and applies"
            sg.conventions -> sg.apiGuard "the API check"
            sg.publishing -> sg.docs "the documentation guard"
            sg.ci -> sg.docs "assembles the project site"
            sg.ci -> sg.suite "the nested suites"
            github -> sg.governance "a merge waits for the required checks"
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
