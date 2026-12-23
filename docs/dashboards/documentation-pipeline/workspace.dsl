// documentation-pipeline — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics docs/main-protection 79bdeef (2026-12-23). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Builds, tests and changes the repository with the Gradle wrapper."
        reader = person "API reader" "Reads the rendered API."
        github = softwareSystem "GitHub" "Holds the source the links point at, and a CI run's uploaded site." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            docs = container "documentation-pipeline" "Renders each library module's API with Dokka into its javadoc jars and one aggregated site, and fails the build when Dokka would document nothing or gives a warning." "Dokka 2.3.1" {
                configure = component "configureDokka()" "Applies Dokka with no version and sets the JDK level, source links to the main branch, the footer, the guard and javadocJars, and makes a Dokka warning a failure. Called for a module that has a Kotlin plugin, never for the BOM." "Kotlin function" "Public"
                html = component "dokkaGeneratePublicationHtml" "Renders the module's site. Its output is what goes into each javadoc jar. A Dokka warning fails it." "Dokka task" "Public"
                jars = component "javadocJars" "A lifecycle task over vanniktech's javadoc-jar tasks, found lazily." "Gradle task" "Public"
                verify = component "VerifyDokkaSourceSets" "Fails when no Dokka source set would be documented. A module whose source sets hold no source yet passes." "Gradle task class" "Public"
                message = component "noDokkaSourceSetsMessage" "The failure's text: Dokka could not load the Kotlin plugin, and the plugins belong in the root script's plugins block." "Kotlin function" "Internal"
                aggregate = component "dokka { } and dokka(project(…))" "The aggregate: its module list, name and footer, with a Dokka warning made a failure here too. A module left out of the list fails no check task; a build-logic test finds it." "Dokka DSL" "Public"
                site = component "build/dokka/html" "One site over both modules, rendered by the root's dokkaGeneratePublicationHtml. It is a build output, deployed nowhere." "HTML" "Internal"
            }
            definition = container "build-definition" "The settings, root script, catalog, properties and wrapper: what the build is made of." "Gradle 9.9.4 · Kotlin DSL"
            publishing = container "publishing" "Coordinates, POM, signing and artifact shape by module kind." "vanniktech 0.37.0"
            modules = container "library-module-skeletons" "graphics-core and graphics-desktop, with no Kotlin source yet." "Kotlin Multiplatform and Kotlin/JVM"
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
            suite = container "build-logic-test-suite" "The tests of the build logic, most of them nested Gradle builds of a copy of this build." "JUnit 5 · Gradle TestKit"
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
        sg.ci -> github "Uploads the site to"
        reader -> sg.docs.site "Reads"
        sg.suite -> sg.docs.verify "Tests, in-process and in nested builds"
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
        component sg.docs "Components" "documentation-pipeline as built at 79bdeef." {
            include *
            autoLayout tb
        }
        dynamic sg.docs "RenderSite" "How the aggregated site is rendered, as built." {
            sg.ci -> sg.docs.aggregate ":dokkaGeneratePublicationHtml"
            sg.docs.aggregate -> sg.docs.verify "the guard runs in each module"
            sg.docs.aggregate -> sg.docs.site "one site over both modules"
            sg.ci -> github "uploads the site as an artifact"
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
