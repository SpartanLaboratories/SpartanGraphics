// documentation-pipeline — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        reader = person "API reader" "Reads the rendered API."
        github = softwareSystem "GitHub" "Holds the source the links point at and a CI run's uploaded reference, and starts the deployment." "External"
        published = softwareSystem "Project site" "The project site at spartanlaboratories.github.io/SpartanGraphics. It is not there yet: GitHub Pages is not turned on for the repository, nothing has been deployed, and the address answers 404." "External,Planned"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            docs = container "documentation-pipeline" "Renders each library module's API with Dokka into its javadoc jars and one API reference, assembles the project site around that reference, and fails the build when Dokka would document nothing or gives a warning." "Dokka 2.3.1 · GitHub Actions" {
                configure = component "configureDokka()" "Applies Dokka with no version and sets the JDK level, source links to the main branch, the theme (stylesheet, logo and footer), the guard and javadocJars, and makes a Dokka warning a failure. Called for a module that has a Kotlin plugin, never for the BOM." "Kotlin function" "Public"
                html = component "dokkaGeneratePublicationHtml" "Renders the module's site. Its output is what goes into each javadoc jar. A Dokka warning fails it." "Dokka task" "Public"
                jars = component "javadocJars" "A lifecycle task over vanniktech's javadoc-jar tasks, found lazily." "Gradle task" "Public"
                verify = component "VerifyDokkaSourceSets" "Fails when no Dokka source set would be documented. A module whose source sets hold no source yet passes." "Gradle task class" "Public"
                message = component "noDokkaSourceSetsMessage" "The failure's text: Dokka could not load the Kotlin plugin, and the plugins belong in the root script's plugins block." "Kotlin function" "Internal"
                aggregate = component "dokka { } and dokka(project(…))" "The aggregate: its module list, name and theme, with a Dokka warning made a failure here too. A module left out of the list fails no check task; a build-logic test finds it. The assembly script reads the list too, so each module keeps a line of its own." "Dokka DSL" "Public"
                site = component "build/dokka/html" "The API reference over both modules, rendered by the root's dokkaGeneratePublicationHtml. A build output: the project site holds it under /api/. It has no module's page yet, because no module has a public declaration." "HTML" "Internal"
                look = component "logo and stylesheet" "The Spartan Laboratories logo and the Dokka stylesheet. They style the reference and each module's own pages, and so the javadoc jars; the project site shows the same logo." "PNG · CSS" "Internal"
                website = component "website/" "The landing page, the page for a missing address, their stylesheet and script, the tab's icon, robots.txt and sitemap.xml. They are published as they are, with no build step." "HTML · CSS · JavaScript" "Internal"
                assemble = component "assemble-site.sh" "Puts website/, the logo and the rendered reference together. It fails, naming the page and leaving no build/site, when the reference has no index page, or no page for a module whose API dump records a declaration." "bash script" "Public"
                assembled = component "build/site" "The project site as it would be published: the landing page at the root, the reference under /api/ and the logo under /assets/brand/. A build output." "HTML" "Internal"
                deployment = component "pages.yml" "The workflow GitHub Pages. For each push to main it renders the reference on Linux, runs the assembly script and deploys the result; started by hand on another branch, it builds the site and deploys nothing. Only its deploy job can deploy." "GitHub Actions workflow" "Public"
            }
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
            suite = container "build-logic-test-suite" "The tests of the build logic, many of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
            repoDocs = container "repository-docs-and-rules" "README, CONTRIBUTING, CHANGELOG and the repository's file rules." "Markdown · dotfiles"
        }
        sg.publishing -> sg.docs.configure "Calls, for each Kotlin module kind"
        sg.docs.configure -> sg.docs.html "Configures"
        sg.docs.configure -> sg.docs.verify "Registers, on check"
        sg.docs.configure -> sg.docs.jars "Registers"
        sg.docs.configure -> github "Links the source to"
        sg.docs.html -> sg.docs.verify "Runs first"
        sg.docs.aggregate -> sg.docs.verify "Runs first, in each module"
        sg.docs.verify -> sg.docs.message "Fails with"
        sg.docs.jars -> sg.docs.html "Packs the output of"
        sg.docs.html -> sg.modules "Documents"
        sg.definition -> sg.docs.aggregate "Holds, in the root script"
        sg.docs.aggregate -> sg.modules "Lists"
        sg.docs.aggregate -> sg.docs.site "Renders"
        contributor -> sg.docs.aggregate "Runs :dokkaGeneratePublicationHtml"
        sg.ci -> sg.docs.aggregate "Runs :dokkaGeneratePublicationHtml"
        sg.ci -> sg.docs.jars "Runs javadocJars"
        sg.ci -> github "Uploads the reference to"
        sg.ci -> sg.docs.assemble "Runs, before a merge"
        reader -> sg.docs.site "Reads"
        sg.suite -> sg.docs.verify "Tests, in-process and in nested builds"
        sg.suite -> sg.docs.website "Checks the links and the accessibility basics of"
        sg.suite -> sg.docs.deployment "Checks who can deploy, in"
        sg.docs.configure -> sg.docs.look "Sets on a module's pages"
        sg.docs.aggregate -> sg.docs.look "Sets on the reference's pages"
        sg.docs.assemble -> sg.docs.website "Copies"
        sg.docs.assemble -> sg.docs.look "Copies the logo of"
        sg.docs.assemble -> sg.docs.site "Checks and copies"
        sg.docs.assemble -> sg.docs.assembled "Writes"
        sg.docs.assemble -> sg.docs.aggregate "Reads the module list of"
        github -> sg.docs.deployment "Starts, on a push to main"
        sg.docs.deployment -> sg.docs.aggregate "Renders the reference with"
        sg.docs.deployment -> sg.docs.assemble "Runs"
        sg.docs.deployment -> published "Would deploy to (planned)"
        reader -> published "Would read (planned)"
        sg.repoDocs -> sg.docs.deployment "Documents, with what to do when it fails"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "documentation-pipeline and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.docs "Components" "documentation-pipeline as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.docs "RenderSite" "How the reference is rendered and the project site assembled in CI, as built." {
            sg.ci -> sg.docs.aggregate ":dokkaGeneratePublicationHtml"
            sg.docs.aggregate -> sg.docs.verify "the guard runs in each module"
            sg.docs.aggregate -> sg.docs.site "the reference over both modules"
            sg.ci -> github "uploads it as an artifact"
            sg.ci -> sg.docs.assemble "assembles the project site"
            sg.docs.assemble -> sg.docs.assembled "pages, logo and reference"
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
