// repository-governance — C4 model as code (Structurizr DSL). Source of truth for the structure shown on the board beside it.
// As-is at SpartanGraphics feature/12-dokka-and-project-site 85c8440 (2026-12-24). Code is authoritative on any conflict.
workspace "SpartanGraphics" "Kotlin graphics libraries for the desktop and the web, built by one Gradle build." {

    !identifiers hierarchical

    model {
        contributor = person "Contributor" "Changes the repository, by pull request."
        github = softwareSystem "GitHub" "Hosts the repository, holds these settings and applies them." "External"
        sg = softwareSystem "SpartanGraphics" "The repository as a software system: its Gradle build and the libraries it builds." {
            governance = container "repository-governance" "GitHub's settings for the repository: changes reach main by pull request, with three required checks green and administrators included, and merge with a merge commit only." "GitHub branch protection" {
                protection = component "protection of main" "The rules of the branch main. GitHub applies them to every push and every merge." "group of settings" "Public"
                checks = component "required checks" "Build (windows-latest), Compile (ubuntu-latest) and build-logic (TestKit) must pass, reported by GitHub Actions, on a branch that is up to date with main. Compile (macos-latest) is not required." "branch protection" "Internal"
                review = component "pull request required" "A change comes by pull request. No approval is asked for while there is one maintainer, a new push dismisses an approval given, and every conversation must be resolved." "branch protection" "Internal"
                admins = component "administrators included" "Administrators are held to the same rules, so the only maintainer is too." "branch protection" "Internal"
                refs = component "no force push, no deletion" "main can be neither force-pushed nor deleted." "branch protection" "Internal"
                merging = component "merge settings" "How a pull request merges into any branch of the repository." "group of settings" "Public"
                method = component "merge commit only" "A merge commit is the only method: squash and rebase merges are off, and so is auto-merge." "repository setting" "Internal"
                message = component "title and text" "The merge commit takes its title and text from the pull request, so the title must be a valid Conventional Commit." "repository setting" "Internal"
                cleanup = component "head branch deleted" "GitHub deletes a pull request's head branch when it merges." "repository setting" "Internal"
                token = component "workflow token" "A workflow's token can only read unless the workflow asks for more, and no workflow can approve a pull request." "Actions setting" "Public"
                pagesSource = component "GitHub Pages" "The project site needs GitHub Pages, with GitHub Actions as its source. It is not turned on yet: GitHub answers that the repository has no Pages site, so the site's workflow cannot deploy." "repository setting" "Public,Planned"
            }
            ci = container "ci-workflow" "The GitHub Actions workflow that runs the build's guards." "GitHub Actions"
            repoDocs = container "repository-docs-and-rules" "README, CONTRIBUTING, CHANGELOG and the repository's file rules." "Markdown · dotfiles"
            docs = container "documentation-pipeline" "Dokka on each library module, the API reference, the project site around it and the guard against an empty reference." "Dokka 2.3.1"
        }
        contributor -> github "Opens and merges pull requests on"
        github -> sg.governance.protection "Applies, at every push and merge"
        github -> sg.governance.merging "Applies, at every merge"
        github -> sg.governance.token "Gives a workflow its token by"
        sg.governance.protection -> sg.governance.checks "Holds"
        sg.governance.protection -> sg.governance.review "Holds"
        sg.governance.protection -> sg.governance.admins "Holds"
        sg.governance.protection -> sg.governance.refs "Holds"
        sg.governance.merging -> sg.governance.method "Holds"
        sg.governance.merging -> sg.governance.message "Holds"
        sg.governance.merging -> sg.governance.cleanup "Holds"
        sg.governance.checks -> sg.ci "Requires three jobs of"
        sg.governance.token -> sg.ci "Limits the token of"
        sg.governance.token -> sg.docs "Limits the token of the workflow of"
        sg.governance.pagesSource -> sg.docs "Would let the site be deployed by (planned)"
        sg.repoDocs -> sg.governance.pagesSource "Documents, with how to turn it on"
        sg.repoDocs -> sg.governance.protection "Documents, with how to change it"
    }

    views {
        systemContext sg "Context" "SpartanGraphics and who touches it." {
            include *
            autoLayout lr
        }
        container sg "Containers" "repository-governance and the systems it works with." {
            include *
            autoLayout lr
        }
        component sg.governance "Components" "repository-governance as built at 85c8440." {
            include *
            autoLayout tb
        }
        dynamic sg.governance "Merge" "A pull request into main, as built." {
            contributor -> github "merges a pull request"
            github -> sg.governance.protection "may it merge?"
            sg.governance.protection -> sg.governance.checks "the required checks"
            sg.governance.checks -> sg.ci "three jobs, green"
            github -> sg.governance.merging "with a merge commit"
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
