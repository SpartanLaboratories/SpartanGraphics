# Dokka and project site: implementation plan

- **Covers:**
  [SpartanLaboratories/SpartanGraphics#12](https://github.com/SpartanLaboratories/SpartanGraphics/issues/12), "Adopt the
  organization's Dokka and project site standard".
- **Architecture:** none, a single unit. [Design](#5-design) carries the system's shape.
- **Branch:** `feature/12-dokka-and-project-site`, cut from `main` at 2573266.
- **Status:** planning only.
- **What this plans:** a project site on GitHub Pages with a hand-written landing page and the Dokka API reference, the
  Spartan Laboratories theme on that reference, and the checks that hold the site.

## 1. Requirements

The standard is the organization's
[Dokka and project sites](https://github.com/SpartanLaboratories/.github/blob/main/documentation/dokka.md) page.

- `website/` holds a hand-written landing page. Each push to `main` publishes it at
  `https://spartanlaboratories.github.io/SpartanGraphics/`, with the Dokka reference under `/api/`.
- The page says what exists: the purpose, the pre-release state, the CI badge, the three modules with their planned
  coordinates, the API reference with a note that it is still empty, and links to the roadmap, the repository and the
  README. It says what is coming in one sentence.
- The Spartan Laboratories logo lies in `docs/brand/` and a Dokka stylesheet in `docs/dokka/styles/`. The reference
  carries both, and so does each javadoc jar that has pages in it.
- A CI job renders the reference on each build that changes more than documentation. The required job
  `Build (windows-latest)` already does: its `:dokkaGeneratePublicationHtml javadocJars` reaches the Dokka publication
  tasks of the root, `graphics-core` and `graphics-desktop`, which are those the standard's
  `dokkaGeneratePublicationHtml` runs. No job is added, and the list of `main`'s required checks stays as it is. The
  same job also assembles the site as the deployment does, so a site that cannot be assembled stops the merge.
- A change to the logo or the stylesheet alone runs CI.
- Only the deploy job can deploy. Deployments never cancel one another. Every local link on the pages leads to something
  on the site. The pages meet the accessibility basics. No page or stylesheet loads a script or a style from another
  site. Tests in `build-logic`'s integration and nonfunctional sets hold these.
- Each library module ships Dokka's output as its javadoc jar. This is already so
  (`build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts:73`, `:83`) and is unchanged.
- No version moves, nothing a consumer can reach changes, and nothing is published to Maven Central.

## 2. Current state

**Documentation build.** Dokka 2.3.1 (`gradle/libs.versions.toml:8`). The root aggregates `graphics-core` and
`graphics-desktop` (`build.gradle.kts:22-29`). Warnings fail the build at the root (`build.gradle.kts:34`) and in each
module (`build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt:102`). Each javadoc jar is built from
`dokkaGeneratePublicationHtml` (`Docs.kt:27`). Both HTML configurations set only a footer (`build.gradle.kts:36-41`,
`Docs.kt:104-106`), and the root script's comment calls it "the one string this build states twice"
(`build.gradle.kts:39`).

**CI.** The Windows job renders (`.github/workflows/ci.yml:98`) and uploads `build/dokka/html`
(`.github/workflows/ci.yml:99-105`). The `changes` job counts everything under `docs/` as documentation
(`.github/workflows/ci.yml:63-66`). No CI job renders the reference on Linux: the Ubuntu job's Gradle command
(`.github/workflows/ci.yml:145`) reaches no Dokka task, as a dry run shows.

**The reference today.** The modules hold no Kotlin source and their three API dumps (`graphics-core/api/`,
`graphics-desktop/api/`) are blank. The reference is one "All modules" page with nothing in it, and
`build/dokka/html/graphics-core/` and `graphics-desktop/` are empty folders. With one declaration in `graphics-core`,
`graphics-core/index.html` appears and the other folder stays empty. The G1 research describes why
([F5](../1-phase-1-spartangraphics/3-g1-build-skeleton/research/dokka-multi-module.md)), and that assets and
stylesheets are set at the root and per module
([F9](../1-phase-1-spartangraphics/3-g1-build-skeleton/research/dokka-multi-module.md)). The rendered reference loads no
script, stylesheet or font from another site.

**The theme lines of [5.3](#53-the-logo-and-the-dokka-theme).** With them in place the render succeeds with and without
a declaration, and the aggregate links `styles/dokka-styles.css` last and holds `images/spartan-laboratories-logo.png`.
A stylesheet path that names no file fails the root's render ("The source file doesn't exist."). A wrong path in the
module setup alone goes unseen while the modules have no declaration, and fails
`:graphics-core:dokkaGeneratePublicationHtml` once one has. A test therefore holds the two paths
([Test plan](#8-test-plan)).

**GitHub.** Pages is off: `gh api repos/SpartanLaboratories/SpartanGraphics/pages` answers 404. `main` is protected with
three required checks: `Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)`.

**Nested test builds.** They work on a copy of the repository without `docs/` and `website/`
(`build-logic/src/test/kotlin/com/spartanlabs/testing/support/RealBuildWorkspace.kt:21-23`). None of them renders Dokka,
and configuring with both theme files absent succeeds (`--dry-run` and `verifyDokkaSourceSets` both exit 0), so that
helper does not change. A later nested test that renders has to add the two files to the copied set.

**Outside facts.**

- [Pages REST calls](https://docs.github.com/en/rest/pages/pages?apiVersion=2022-11-28): `build_type` is `legacy` or
  `workflow`, `source` is optional, creating answers 201, and reading answers 200 or 404.
- [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax): on a Windows
  runner `shell: bash` is the bash of Git for Windows, run as `bash --noprofile --norc -eo pipefail {0}`. In a
  concurrency group a new run replaces a pending one, and a running one is cancelled only with
  `cancel-in-progress: true`.
- [`workflow_dispatch`](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_dispatch)
  runs a workflow only when its file exists on the default branch.
- GitHub
  [creates the `github-pages` environment](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
  itself.
- `actions/configure-pages` can turn Pages on only with a token other than `GITHUB_TOKEN`
  ([its `action.yml`](https://github.com/actions/configure-pages/blob/main/action.yml), input `enablement`).

**The organization's other sites.** KotlinBottools, SpartanUI and SpartanLabsBuildFramework publish this way; each has a
`github-pages` environment that lets only `main` deploy. The framework's
[first deployment](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51373054866) failed in
its deploy job because Pages was off, and [a run with Pages
on](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/actions/runs/51377088722) succeeded.

## 3. Assumptions

- **The reference renders on Linux as it does on Windows.** No CI job proves it before the first deployment. What speaks
  for it: SpartanLabsBuildFramework renders with the same Dokka version on `ubuntu-latest` in its own Pages workflow,
  and `Compile (ubuntu-latest)` compiles these modules there on every pull request that changes more than
  documentation. If false, the first row of [5.8](#58-when-a-deployment-fails) applies: `main` and its checks are
  unaffected and nothing is published.
- **GitHub creates the `github-pages` environment with a rule that lets `main` deploy**, as in the three sibling
  repositories. If false, the environment row of [5.8](#58-when-a-deployment-fails) applies.
- **The framework's files are taken at the commit named in [6.1](#61-files-taken-from-spartanlabsbuildframework).** If
  its `main` has moved by then, they are taken at that commit all the same: the listed differences are against it.

## 4. Non-goals

- A test of Dokka's source and JDK links. There is no declaration to link to yet; it belongs to
  [#4](https://github.com/SpartanLaboratories/SpartanGraphics/issues/4).
- A new CI job, or any change to `main`'s required checks.
- A check that renders on Linux before the merge.
- The repository's homepage field on GitHub.
- A card on the organization's page. It comes with the first release.
- A custom domain.
- A version bump or a release.
- Moving the theme into a shared plugin
  ([SpartanLabsBuildFramework#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22) and
  [#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15)).
- A test that runs the assembly script or `site.js`.

## 5. Design

### 5.1 The site and its parts

The documentation pipeline gets a published end. Its parts are `website/` (hand-written pages), `docs/brand/` and
`docs/dokka/styles/` (the theme's one home), the existing Dokka render, the assembly script, the two workflows that run
it, and one repository setting.

| Address under the site's root | Source |
|---|---|
| `/`, `/404.html`, `/robots.txt`, `/sitemap.xml` | the files of `website/` of those names (`/` is `index.html`) |
| `/assets/` | `website/assets/` |
| `/assets/brand/` | `docs/brand/` |
| `/api/` | `build/dokka/html/`, the rendered reference |
| `/.nojekyll` | made by the assembly script |

`website/README.md` is not published.

```mermaid
flowchart LR
    PR[Pull request] --> B["ci.yml: Build (windows-latest)"]
    B --> R1[Render the reference] --> A1[assemble-site.sh] --> T[Result thrown away]
    M[Push to main] --> P["pages.yml: Build site"]
    P --> R2[Render the reference] --> A2[assemble-site.sh] --> U[Upload the site] --> D[Deploy job] --> S[Published site]
```

Everything here is internal to the repository. `SpartanBuild` is `internal`, and no module's public API or metadata
changes, so there is no stability tier to place. The seams a contributor uses are the script's one command and the two
theme paths, which are where the framework's publishing plugin will look for them by default.

### 5.2 The landing page

`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this
project's content. Top to bottom it holds:

1. The head: title, description, canonical address, Open Graph and card metas, theme colour, favicon, stylesheet.
2. The skip link, and the header with the logo, the project's name, and the navigation: Modules, API reference, GitHub,
   the theme button, and the menu button for narrow screens.
3. The hero: eyebrow, headline, lede, and three buttons (the modules, the roadmap, the README).
4. The build status strip with the CI badge.
5. **Modules:** one card per module.
6. **API reference:** one paragraph and a button to `api/`.
7. The footer: copyright, licence, and links to GitHub, the README, the roadmap and the API reference.

The blocks that are this project's own are these. The title and description metas:

```html
<title>SpartanGraphics - a 2D graphics library for Kotlin Multiplatform</title>
<meta name="description" content="SpartanGraphics is a Kotlin Multiplatform 2D graphics library for Spartan Laboratories projects. It is pre-release: nothing is published yet. Apache-2.0.">
<meta property="og:title" content="SpartanGraphics - a 2D graphics library for Kotlin Multiplatform">
<meta property="og:description" content="SpartanGraphics is a Kotlin Multiplatform 2D graphics library for Spartan Laboratories projects. It is pre-release: nothing is published yet. Apache-2.0.">
```

The hero copy:

```html
      <div class="hero-copy">
        <p class="eyebrow">Kotlin Multiplatform &middot; Apache-2.0 &middot; pre-release</p>
        <h1>A <span class="grad">2D graphics library</span> for Kotlin Multiplatform.</h1>
        <p class="lede">
          SpartanGraphics is a 2D graphics library for Spartan Laboratories projects. It is pre-release: the build, its
          checks and its publishing setup are in place, the modules hold no Kotlin source yet, and nothing is published,
          so this page has no install instructions. The basic types, the camera, shapes, input, the desktop renderer and
          audio arrive in the Phase 1 stages of the
          <a href="https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/roadmap/vision-and-roadmap.md" rel="noopener">roadmap</a>.
        </p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="#modules">The modules</a>
          <a class="btn btn-ghost" href="https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/roadmap/vision-and-roadmap.md" rel="noopener">See the roadmap</a>
          <a class="btn btn-ghost" href="https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/README.md" rel="noopener">Read the README</a>
        </div>
      </div>
```

The modules section, in place of the framework's section of the same id, its table and its note below the table:

```html
  <section id="modules" class="section">
    <div class="wrap">
      <h2 class="section-title">Modules</h2>
      <p class="section-lede">Three modules that share one version. The coordinates are planned: none is published yet.</p>

      <div class="cards">
        <article class="card module">
          <h3>graphics-core <span class="tag">Kotlin Multiplatform</span></h3>
          <p class="coord"><code>io.github.spartanlaboratories:graphics-core</code></p>
          <p>The part that does not depend on a renderer: the graphics model an application uses, and the contracts every platform's backend implements. For the JVM and for JavaScript on Node.</p>
        </article>
        <article class="card module">
          <h3>graphics-desktop <span class="tag">Kotlin/JVM</span></h3>
          <p class="coord"><code>io.github.spartanlaboratories:graphics-desktop</code></p>
          <p>The backend for the JVM desktop, on top of <code>graphics-core</code>: the window and its input, the OpenGL renderer and the asset sources.</p>
        </article>
        <article class="card module">
          <h3>graphics-bom <span class="tag">Bill of materials</span></h3>
          <p class="coord"><code>io.github.spartanlaboratories:graphics-bom</code></p>
          <p>Keeps every artifact of the library on one version. It has no code.</p>
        </article>
      </div>
    </div>
  </section>
```

The paragraph of the section `id="api"`:

```html
      <p>
        The API reference is generated by Dokka from the current build and published with this page. It is still empty:
        the modules have no public declarations yet.
      </p>
```

The footer's added link, between README and API reference:

```html
      <a href="https://github.com/SpartanLaboratories/SpartanGraphics/blob/main/docs/roadmap/vision-and-roadmap.md" rel="noopener">Roadmap</a>
```

Everything else is the framework's page with `SpartanLabsBuildFramework` replaced by `SpartanGraphics`.

- The page names no version number.
- It has no install instructions, because nothing is published.
- The elements `site.js` looks up are kept: `.theme-toggle`, `.nav-toggle` and `#site-nav`.
- The modules are cards, whose rules `assets/styles.css` already has.

The wording that will go stale, and which work replaces it, is in
[Sequencing and follow-ups](#11-sequencing-and-follow-ups).

**Alternatives not used.**

- A section on the stages of Phase 1: each stage that lands would put it out of date, and the roadmap already has them.
- The later phases as well: the page would say more about plans than about what exists.
- The framework's table for the modules: at a phone's width it hides the coordinates and the description behind a
  sideways scroll.

### 5.3 The logo and the Dokka theme

The logo and the stylesheet are set twice: the root block styles the aggregate's pages, and each module renders its own
pages with its own HTML configuration.

**Root `build.gradle.kts`.** The `pluginsConfiguration.html` block (`build.gradle.kts:36-41`) becomes:

```kotlin
    pluginsConfiguration.html {
        // This block styles the aggregate's pages. Each module renders its own pages with its own HTML configuration, so
        // the stylesheet, the logo and the footer are set again in build-logic's Docs.kt, from SpartanBuild's constants
        // (DOKKA_STYLESHEET_PATH, BRAND_LOGO_PATH, DOKKA_FOOTER). Change each together with its twin.
        customStyleSheets.from(file("docs/dokka/styles/dokka-styles.css"))
        customAssets.from(file("docs/brand/spartan-laboratories-logo.png"))
        footerMessage = "© 2026 Spartan Laboratories"
    }
```

The comment above the `dokka(project(...))` lines (`build.gradle.kts:23-26`) gains one sentence:
`.github/scripts/assemble-site.sh reads these lines by pattern, so they stay one per line as written.`

**`Docs.kt`.** In the existing `configureEach` block (`Docs.kt:104-106`), above `footerMessage.set(...)`;
`repositoryRoot` is the value of that function (`Docs.kt:92`):

```kotlin
        customStyleSheets.from(repositoryRoot.file(SpartanBuild.DOKKA_STYLESHEET_PATH))
        customAssets.from(repositoryRoot.file(SpartanBuild.BRAND_LOGO_PATH))
```

In the KDoc of `configureDokka()` (`Docs.kt:75-76`), "the module footer" becomes "the theme (stylesheet, logo,
footer)".

**`SpartanBuild.kt`.** Two constants beside `DOKKA_FOOTER` (`SpartanBuild.kt:35-36`):

```kotlin
    /** The Dokka stylesheet, relative to the repository root; its twin is in the root `build.gradle.kts`. */
    const val DOKKA_STYLESHEET_PATH = "docs/dokka/styles/dokka-styles.css"

    /** The logo Dokka copies, relative to the repository root; its twin is in the root `build.gradle.kts`. */
    const val BRAND_LOGO_PATH = "docs/brand/spartan-laboratories-logo.png"
```

The object's KDoc (`SpartanBuild.kt:10-11`) names the twins: the footer and the two paths in the root
`build.gradle.kts`, and `JVM_LEVEL` in `.github/workflows/ci.yml` and `.github/workflows/pages.yml`.

The stylesheet names the logo as `../images/spartan-laboratories-logo.png`, so the logo's file name does not change.

**The logo on the header.** The landing page's header and the reference's are dark in both themes, and the word
"SPARTAN" in the logo is navy. The framework's two stylesheets put a cream glow behind the logo for that. The glow is
a circle that fades out at the logo's sides, and the word reaches past it on the left and on the right: with the glow
alone its letters have a contrast of 1.0 to 1.3, which cannot be read. So both copies also draw a cream outline around
the logo's own shape, one declaration in each rule that shows the logo
([6.1](#61-files-taken-from-spartanlabsbuildframework)):

```css
filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));
```

With it the word has a contrast of about 3 to 4.5, in both themes and at both of the logo's sizes, 56 and 40 pixels. The
bronze "LABORATORIES" under it loses some of its own (1.4 to 2.4, from at least 2.5) and can still be read at 56 pixels.
No information rests on either word: the project's name stands beside the logo as text.

**Alternatives not used.**

- A theme set only at the root: the module pages and the javadoc jars would keep Dokka's look.
- A brighter or wider glow behind the word: it shows as a lit plate on the header, and its place and size would have to
  follow each new drawing of the logo. The outline follows whatever shape the file has.
- Waiting for the framework's shared theme
  ([SpartanLabsBuildFramework#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22)): it comes
  after the framework's first release, and until then the reference would have no theme. The files lie at the standard's
  paths, where the framework's publishing plugin also looks by default, so a later move to that plugin changes no path.

### 5.4 Assembling the site

One script, `.github/scripts/assemble-site.sh`, run by both workflows and by hand:

```bash
#!/usr/bin/env bash
# Assembles the project site into build/site, from this repository's files and the rendered API reference:
#
#   website/, without its README.md   ->  the site's root
#   docs/brand/                       ->  assets/brand/
#   build/dokka/html/                 ->  api/
#   an empty .nojekyll                ->  the root, so GitHub Pages serves every file as it is
#
# Render the reference first (./gradlew :dokkaGeneratePublicationHtml), then run this from any directory:
#
#   bash .github/scripts/assemble-site.sh
#
# Two workflows run it: ci.yml on Windows, where a failure stops the merge, and pages.yml on Linux, which publishes the
# result. So it uses only bash and the tools that Git for Windows and the Linux runner both bring, and nothing of the
# runner: no path, variable or setting.
#
# It fails, naming the missing page and writing nothing, when the reference has no index page, or no page for a module
# whose API dumps record a declaration. A module whose dumps are blank has no public API, and Dokka renders no page for
# it.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

reference=build/dokka/html
site=build/site

rm -rf "$site"

if [ ! -f "$reference/index.html" ]; then
  echo "::error::No API reference: $reference/index.html is missing."
  exit 1
fi

# The members of the root's Dokka aggregate: its dokka(project(":<module>")) lines.
for module in $(sed -nE 's/^[[:space:]]*dokka\(project\(":([^"]+)"\)\).*/\1/p' build.gradle.kts); do
  if grep -qs '[^[:space:]]' "$module"/api/*.api && [ ! -f "$reference/$module/index.html" ]; then
    echo "::error::No API reference for $module: $reference/$module/index.html is missing."
    exit 1
  fi
done

mkdir -p "$site/assets/brand"
cp -R website/. "$site/"
rm -f "$site/README.md"
cp -R docs/brand/. "$site/assets/brand/"
mkdir "$site/api" # without -p: fails when website/ holds an api folder, which the reference would mix with
cp -R "$reference/." "$site/api/"
touch "$site/.nojekyll"
echo "Assembled the site in $site"
```

**Contract.**

- **Input:** `build/dokka/html/`, `website/`, `docs/brand/`, the root script's `dokka(project(...))` lines and the API
  dumps.
- **Output:** `build/site/`, which the `build/` line of `.gitignore` (`.gitignore:20`) already covers.
- **Exit:** 0 or 1. A missing page means exit 1, a message that names the path, and no `build/site/`.

**Behaviour.** A good render assembles; `api/` equals the render and `README.md` is left out. A missing index, and a
module whose dumps record a declaration but which has no page, each exit 1. A declaration only in the klib dump counts.
It runs from any directory. A `website/api/` folder makes it fail.

**The two runs stay the same** because both execute this one file; there is nothing to keep in step.

**Nothing depends on the runner's system.** It uses bash with `cd`, `dirname`, `sed`, `grep`, `cp`, `rm`, `mkdir` and
`touch`, which Git for Windows and the Linux runner both bring. Paths are relative to the script's own place, it reads
no variable or setting of the runner, and `.gitattributes` keeps `*.sh` at LF in every checkout (`.gitattributes:11`).
It is run as `bash <path>`, so it needs no executable bit.

**Alternatives not used.**

- The commands inline in each workflow: two copies drift apart, and the check before the merge would then test a
  different text from the one that publishes.
- A Gradle task: it is build logic for what the standard has the workflow do, in the area the framework's publishing
  plugin is to take over.
- A composite action: it cannot be run on a developer's machine.

### 5.5 The check before the merge

`ci.yml`'s job `Build (windows-latest)` gets a step "Assemble the project site" after the upload of the rendered API
docs, so the docs can be inspected when the assembly fails, and before the upload of failure reports. It sets
`shell: bash`, because the job's default shell is PowerShell. The assembled folder is thrown away. The `changes` filter
counts `docs/brand/*` and `docs/dokka/*` as relevant; the new `case` line stands before `docs/*`, because the first
match wins. Every change to `.github/workflows/ci.yml`:

```diff
@@ -8,8 +8,9 @@ name: CI
 # Why no `paths:` / `branches:` filter on pull_request: a workflow that is skipped by a filter leaves its required
 # checks pending and blocks the merge. Documentation-only pull requests are skipped inside the workflow instead: the
-# `changes` job reports relevant=false when a pull request changes only files under docs/ and Markdown files, and
-# each of the four jobs then skips itself (a skipped job reports success, so a required check still reports). Any
-# other change runs all four jobs. Only an explicit `false` skips, so a failed or cancelled detection runs
-# everything. See docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md, section 6.4.
+# `changes` job reports relevant=false when a pull request changes only Markdown files and files under docs/, except
+# those of docs/brand/ and docs/dokka/ (the logo and the stylesheet are inputs of the API docs and of the project
+# site), and each of the four jobs then skips itself (a skipped job reports success, so a required check still
+# reports). Any other change runs all four jobs. Only an explicit `false` skips, so a failed or cancelled detection
+# runs everything. See docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md, section 6.4.
 
 on:
@@ -35,6 +36,7 @@ env:
 jobs:
   # Not a required check. Reports relevant=false only for a pull request that changes at least one file and nothing
-  # but files under docs/ and Markdown files. A push, a manual run, an empty diff or any other change reports
-  # relevant=true. A failed detection reports nothing, which runs the four jobs too.
+  # but Markdown files and files under docs/, those of docs/brand/ and docs/dokka/ excepted. A push, a manual run, an
+  # empty diff or any other change reports relevant=true. A failed detection reports nothing, which runs the four jobs
+  # too.
   changes:
     name: Detect build-relevant changes
@@ -62,4 +64,5 @@ jobs:
               while IFS= read -r file; do
                 case "$file" in
+                  docs/brand/* | docs/dokka/*) relevant=true ;;
                   docs/* | *.md) ;;
                   *) relevant=true ;;
@@ -104,4 +107,9 @@ jobs:
           if-no-files-found: error
           retention-days: 14
+      # The deployment's own script (pages.yml), on the docs rendered above: a site that cannot be assembled fails this
+      # required check, not the deployment after the merge. On Windows `bash` is the one of Git for Windows.
+      - name: Assemble the project site
+        shell: bash
+        run: bash .github/scripts/assemble-site.sh
       - name: Upload reports of a failed build
         if: failure()
```

**Alternatives not used.**

- A separate Linux job that is not required: a broken site could still be merged.
- The same job as a required check: it changes the protection's check list in the same step, and renders the reference a
  second time on every pull request.

### 5.6 Publishing the site

`.github/workflows/pages.yml`:

```yaml
name: GitHub Pages

# Publishes the project site, https://spartanlaboratories.github.io/SpartanGraphics/: website/ at its root and the Dokka
# API reference under /api/. The repository's Pages source has to be GitHub Actions, a repository setting outside this
# tree (CONTRIBUTING.md, "Project site"). Without it the deploy job fails with "Ensure GitHub Pages has been enabled"
# and nothing is published.
#
# No job here is a required check: they run after a merge. What stops a merge is the same assembly in ci.yml's
# `Build (windows-latest)`.

on:
  push:
    branches: [main]
  # By hand: from main it deploys again; from another branch it only builds the site, which tries that branch's site on
  # Linux before the merge.
  workflow_dispatch:

# The job that runs Gradle holds no token that can deploy: the two write scopes are on the deploy job alone.
permissions:
  contents: read

# The runs for main wait for one another, and a deployment that has started is never cancelled. Of several waiting runs
# GitHub keeps the newest, whose state of main is the one to publish.
concurrency:
  group: pages-${{ github.ref }}
  cancel-in-progress: false

env:
  # Keep equal to SpartanBuild.JVM_LEVEL in build-logic, as in ci.yml.
  JAVA_VERSION: "21"

jobs:
  build:
    name: Build site
    runs-on: ubuntu-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v7
        with:
          persist-credentials: false # no later step needs the checkout's token
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: ${{ env.JAVA_VERSION }}
      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-provider: basic # the MIT-licensed provider, as in ci.yml
      - name: Render the API reference
        run: ./gradlew :dokkaGeneratePublicationHtml --stacktrace
      # The script ci.yml runs on every pull request. It fails when the reference is missing.
      - name: Assemble the project site
        shell: bash
        run: bash .github/scripts/assemble-site.sh
      - uses: actions/upload-pages-artifact@v5
        with:
          path: build/site
          include-hidden-files: true # without this the artifact drops .nojekyll

  deploy:
    name: Deploy to GitHub Pages
    needs: build
    if: ${{ github.ref == 'refs/heads/main' }}
    runs-on: ubuntu-latest
    timeout-minutes: 15
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

What each choice is for:

- **`contents: read` at the top, the two write scopes on the deploy job alone:** the job that runs Gradle holds no token
  that can deploy.
- **A concurrency group per ref with `cancel-in-progress: false`:** runs for `main` wait for one another, a started
  deployment is never cancelled, and a waiting run is replaced only by a newer one that publishes a newer `main`. A run
  started by hand on another branch never displaces one for `main`.
- **The deploy job's `if`:** only `main` is ever published, without relying on the environment's rule. A run started by
  hand on another branch builds the site on Linux and deploys nothing; GitHub offers that only once the file is on
  `main`.
- **`include-hidden-files: true`:** without it the artifact drops `.nojekyll`.
- **Linux:** as the organization's other sites.
- **Actions by major tag:** as `CONTRIBUTING.md` has it (`CONTRIBUTING.md:209-210`).

### 5.7 Turning GitHub Pages on

Pages is a repository setting, made outside the tree: source "GitHub Actions" (`build_type=workflow`), no source branch,
no custom domain.

**When:** just before the merge, once the change is built and verified. It must come before the merge, because the
merge's push to `main` starts the first deployment, which fails while Pages is off. The setting alone publishes nothing.

**Input:** repository `SpartanLaboratories/SpartanGraphics`, public, default branch `main`; Pages off before (the read
answers 404). It needs a `gh` login with administrator rights on the repository. Run the procedure as one bash script:
its `exit` ends an interactive shell if the lines are pasted into one.

```bash
R=SpartanLaboratories/SpartanGraphics
[ "$(gh api "repos/$R" --jq '[.full_name, .visibility, .default_branch] | join(" ")')" = "$R public main" ] || { echo "stopped: $R is not a public repository with main as its default branch" >&2; exit 1; }
code="$(gh api -i "repos/$R/pages" 2>/dev/null | sed -n '1s/^HTTP[^ ]* \([0-9][0-9][0-9]\).*/\1/p')"
[ "$code" = 404 ] || { echo "stopped: GET repos/$R/pages answered '$code', not 404; nothing was written" >&2; exit 1; }
gh api -X POST "repos/$R/pages" -f build_type=workflow --silent || { echo "stopped: the Pages source was not set" >&2; exit 1; }
gh api "repos/$R/pages" --jq '[.build_type, .html_url] | join(" ")'
```

**Guards.** The first stops on the wrong or a changed repository. The second stops when Pages is already on, or when the
read fails for another reason than "not there". It writes once, and every guard stops the procedure before that write.

**Check:** the last line prints `workflow https://spartanlaboratories.github.io/SpartanGraphics/`.

**To undo** (apart from the procedure): `gh api -X DELETE repos/SpartanLaboratories/SpartanGraphics/pages`, which
answers 204.

**After the merge:** the `pages.yml` run on `main` succeeds; `/`, `/api/` and
`/assets/brand/spartan-laboratories-logo.png` under the site's address answer 200, and `/README.md` answers 404.

**Alternatives not used.**

- Setting it after the merge: the first deployment fails and has to be run again.
- Setting it from the workflow with `actions/configure-pages`: that needs a token other than `GITHUB_TOKEN`, a stored
  secret this repository does not have.

### 5.8 When a deployment fails

In every case `main`, its required checks and the site published before stay as they are (before the first success the
address answers 404), and nothing retries by itself. Run again with `gh workflow run`, which builds the ref as it is
now; re-running the old run publishes the old commit.

| What fails | What it means | What to do |
|---|---|---|
| "Render the API reference" or "Assemble the project site" in `Build site` | The reference does not render on Linux, or a page the message names is missing | A download fault: `gh workflow run pages.yml --ref main`. A real fault: fix it by a pull request; from the first merge on, `gh workflow run pages.yml --ref <branch>` builds that branch's site on Linux without publishing it |
| "Deploy to GitHub Pages" with "Ensure GitHub Pages has been enabled" | Pages is off | [5.7](#57-turning-github-pages-on), then `gh workflow run pages.yml --ref main` |
| "Deploy to GitHub Pages" refused by the environment's protection rules | `main` is not allowed to deploy | `gh api repos/SpartanLaboratories/SpartanGraphics/environments/github-pages/deployment-branch-policies` must list `main`; the rule is a repository setting. Then run again |

### 5.9 Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| theme | Theme | The logo and the stylesheet are on every page of the API reference | work | brand-files: Brand files; aggregate-pages: Aggregate pages; module-pages: Module pages |
| site | Website | The project site's pages are written | work | taken-files: Files taken over; landing-page: Landing page; folder-readme: The folder's README |
| workflows | Workflows | The site is assembled before a merge and published after it | work | script: Assembly script; ci-step: CI step and change filter; pages-workflow: Pages workflow |
| checks | Tests | Tests hold the site's links, pages, workflow and theme files | work | reader: Shared reader; links: Links; workflow: Workflow; pages: Site pages; theme-files: Theme files |
| documents | Contributing guide | The contributing guide describes the project site | work | |
| verification | Verification | The site renders, assembles, passes its tests and works in a browser | check | render: Render and assemble; suites: The suites; by-hand: Checks by hand |

- **`theme`** needs nothing. Done when the two theme files are committed at their paths and the root script and
  `Docs.kt` load them from there.
- **`site`** needs nothing. Done when `website/` holds the files of
  [6.1](#61-files-taken-from-spartanlabsbuildframework) and its README.
- **`workflows`** needs `theme` and `site`. Done when the script assembles `build/site/` from a render, `ci.yml` runs
  it, and `pages.yml` is in place.
- **`checks`** needs `theme`, `site` and `workflows`. Done when the tests of [Test plan](#8-test-plan) pass.
- **`documents`** needs `workflows` and `checks`, whose commands it quotes. Done when `CONTRIBUTING.md` carries the
  changes of [Documentation impact](#7-documentation-impact).
- **`verification`** needs all of them. Done when every command and check of [Test plan](#8-test-plan) gives its
  expected result.

`README.md` and `CHANGELOG.md` belong to no stage: they are brought up to date last, from
[Documentation impact](#7-documentation-impact) and the built state. The Pages setting and the first deployment come
after the stages ([5.7](#57-turning-github-pages-on)).

## 6. File-by-file changes

### 6.1 Files taken from SpartanLabsBuildFramework

Each of them but the logo comes from SpartanLabsBuildFramework's `main` at
`c52685fd29fd5b9b512c3f2d9253ab9e242e9b18`, at the same path as here. Fetch a file byte for byte (Git Bash), then check
that `git hash-object --no-filters <path>` prints its blob before making the listed edits:

```bash
gh api -H "Accept: application/vnd.github.raw" \
  "repos/SpartanLaboratories/SpartanLabsBuildFramework/contents/<path>?ref=c52685fd29fd5b9b512c3f2d9253ab9e242e9b18" > <path>
```

The logo is the organization's current one, an 800 by 800 PNG with a transparent background, and its blob says which
file that is. The framework's `main` at that commit holds an older drawing
(`6b680404171c361cdbcda35e51a45a87776f5f74`), so the logo is not taken from there. The blob can be fetched from the
repository of the organization's page, and is checked in the same way:

```bash
gh api -H "Accept: application/vnd.github.raw" \
  repos/SpartanLaboratories/OrganizationPage/git/blobs/0a30e9cb8c1327eb53e7c933118c36a8745a6bb0 \
  > docs/brand/spartan-laboratories-logo.png
```

| File | Blob | What differs here |
|---|---|---|
| `docs/brand/spartan-laboratories-logo.png` | `0a30e9cb8c1327eb53e7c933118c36a8745a6bb0` (726,377 bytes) | Nothing. It is neither resized nor compressed again: the organization keeps one identical file everywhere |
| `website/assets/favicon.svg` | `e41166d6e32981f7c3236f3ab6bc337fbd7ae23e` | Nothing |
| `website/assets/site.js` | `45290cbbf483bc1f2e3a27c0cfe93e7bf1dfb5d5` | The name in line 1. `STORE_KEY = "webtools-theme"` stays: the organization's sites share it on purpose |
| `website/assets/styles.css` | `3244a52784c4d4bf3e403cf49537c93c4db3aa28` | The name in line 1; the logo's outline, lines 143-147 (below); the comment at lines 199-200 (below), whose rule stays |
| `docs/dokka/styles/dokka-styles.css` | `3dbd2ac05f7befdf22d8011460692f9e3c715b1c` | The header comment, lines 2 and 4 (below); the logo's outline, lines 201 and 226-234 (below) |
| `website/404.html` | `a434cc1d60efec2b0a96410b6d42e848fbc1d703` | `SpartanLabsBuildFramework` becomes `SpartanGraphics` in the title (line 6) and the absolute paths (lines 8, 9, 25, 26) |
| `website/robots.txt` | `dd97cbda0f0120359c85d91f58ee0b0a96fd5372` | The repository name in the sitemap's address (line 4) |
| `website/sitemap.xml` | `70d103bd26cbdaa9e71a2244d01a6b0abc8290df` | The repository name in the two addresses (lines 4 and 9) |
| `website/index.html` | `85037da9880de05482aa46dad01d9e16475364ef` | [5.2](#52-the-landing-page) |
| `website/README.md` | `1a9d39d4e8e720c60022768d20cea1a9e7903a37` | Rewritten ([6.2](#62-new-files)) |
| `.github/workflows/pages.yml` | `811ee2deb0b2293c128a386a626fa5c84d58e3b0` | Taken from [5.6](#56-publishing-the-site) as it stands there; the differences are listed below |

`website/index.html` is fetched and edited like the others. `website/README.md` and `pages.yml` are written from this
plan, so they need no fetch.

In `website/assets/styles.css`, whose line numbers are the framework's, the rule of the logo with its comment (lines
143-147) becomes:

```css
/* Square logo over a soft bronze glow, with a cream outline that follows its shape: the navy lettering reaches past the
   glow and would vanish on the ink header. No border-radius: it would clip the logo's corners. */
.brand-mark {
  width: 56px; height: 56px; flex: none; display: block;
  background: var(--logo-glow) center / 100% 100% no-repeat;
  filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, .9));
}
```

and the comment at lines 199-200 becomes one line:

```css
/* On a phone the brand shrinks and its name wraps when it has to, so the menu button stays on screen. */
```

In `docs/dokka/styles/dokka-styles.css`, by the framework's line numbers again, lines 2 and 4 become:

```css
 * Spartan Laboratories theme for the SpartanGraphics Dokka API reference.
 * Loaded by the root build.gradle.kts and by build-logic's Docs.kt via
```

line 201 becomes:

```css
 *   logo    - soft bronze/cream glow and a cream outline, so the navy lettering stays legible on the always-dark header
```

and the rule of the logo with its comment (lines 226-234) becomes:

```css
/* The glow is painted behind the logo image itself: the logo's own background layer comes
   first (on top), the glow second. The outline follows the logo's shape, because its lettering
   reaches past the glow. */
.library-name--link:before {
    background: var(--dokka-logo-image-url) center / var(--dokka-logo-width) var(--dokka-logo-height) no-repeat,
                var(--sl-logo-glow) center / 100% 100% no-repeat;
    /* No border-radius: it would clip the logo's corners. The glow already fades out
       before the box edge, so the square box never shows. */
    border-radius: 0;
    filter: drop-shadow(0 0 1.5px rgba(238, 226, 204, 0.9));
}
```

`pages.yml` differs from the framework's in these points:

- The assembly is `bash .github/scripts/assemble-site.sh` in place of the inline commands, and the site is `build/site`,
  not `_site`. The script's rules differ from those commands: it moves to the repository root itself, anchors the
  `dokka(project(...))` pattern to the line's start, reads every `*.api` dump of a module (the klib dump too), and makes
  `api/` without `-p`.
- The concurrency group is per ref (`pages-${{ github.ref }}`), not `pages`.
- The deploy job runs only for `main`.
- Gradle setup is `gradle/actions/setup-gradle@v6` with `cache-provider: basic`, not the v5 line.
- Actions are pinned by major tag, not by commit.
- The JDK version is the workflow's `JAVA_VERSION`, not a literal in the step.
- The render task is written `:dokkaGeneratePublicationHtml`, and its step and the assembly step are named.
- The comments are this repository's.

### 6.2 New files

- **`.github/scripts/assemble-site.sh`:** verbatim in [5.4](#54-assembling-the-site).
- **`.github/workflows/pages.yml`:** verbatim in [5.6](#56-publishing-the-site).
- **`website/README.md`:** rewritten, with these sections.
  - *Project website* (the title and lead): the source of the site at its address; a static landing page with no build
    step and no site generator; the files are published as they are, with the two additions of the table; this README is
    not published. A table of the files: `index.html` (its content, as [5.2](#52-the-landing-page) lists it);
    `assets/styles.css`, `assets/site.js` and `assets/favicon.svg` (taken from SpartanLabsBuildFramework's site so that
    the organization's sites look alike; they also hold what this page does not use, such as tables, tabs and code
    samples with a copy button, kept so the two copies can be compared; a change here reaches no other site);
    `assets/brand/` (not in the folder: the logo is copied from `docs/brand/`, linked as `../docs/brand/`, at assembly;
    that folder is its one home, shared with the reference's theme); `404.html` (absolute `/SpartanGraphics/...` paths,
    because GitHub Pages serves it for a missing address at any depth); `robots.txt` and `sitemap.xml` (hints for search
    engines). Then a link to `../CONTRIBUTING.md#project-site` for assembly, publishing and failures.
  - *What on the page will go out of date:* the page carries no version number. With the first public declaration go the
    empty-reference note (section "API reference") and the lede's "the modules hold no Kotlin source yet". The lede's
    sentence on what is coming follows the status paragraph of the root `README.md`: the two change together. The
    pre-release wording (the `description` and `og:description` metas, the eyebrow, the rest of the lede, the lede of
    "Modules") goes with the first release.
    `grep -n -i "pre-release\|planned\|published\|still empty\|no kotlin source\|phase 1" website/index.html` finds
    them all.
  - *Its checks:* `ProjectSiteLinksTest` (integration), `ProjectSitePagesTest` (nonfunctional) and `PagesWorkflowTest`
    (integration), one line each on what fails them, with a link to `../CONTRIBUTING.md#test-sets` for the commands. No
    test runs `site.js`: after a change to the page, the stylesheet or the script, look at the page (at a phone's width
    the menu button opens and closes the menu and `aria-expanded` follows; the theme button switches the theme and a
    reload keeps it).
  - *Looking at it locally:* the render, the script, then any static file server over `build/site`
    (`python -m http.server 8000 --directory build/site`). On Windows run the script from Git Bash. `404.html` shows
    without styles locally, because its absolute paths name the published site's folder.
- **The test files:** [Test plan](#8-test-plan).

The publishing process is described in `CONTRIBUTING.md` only; the two documents link to each other. In the framework's
repository `website/README.md` describes it, but the Pages setting and the steps for a failed deployment belong beside
the CI rules, which `CONTRIBUTING.md` already holds.

### 6.3 Changed files

| File | Change |
|---|---|
| `build.gradle.kts` | The theme lines and two comments ([5.3](#53-the-logo-and-the-dokka-theme)) |
| `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt` | The theme lines and the KDoc ([5.3](#53-the-logo-and-the-dokka-theme)) |
| `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/SpartanBuild.kt` | Two constants and the KDoc ([5.3](#53-the-logo-and-the-dokka-theme)) |
| `.github/workflows/ci.yml` | The diff of [5.5](#55-the-check-before-the-merge) |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt` | One test and a KDoc clause ([Test plan](#8-test-plan)) |
| `CONTRIBUTING.md`, `README.md`, `CHANGELOG.md` | [Documentation impact](#7-documentation-impact) |

Unchanged: `.gitignore`, `.gitattributes`, `build-logic/build.gradle.kts`, `RealBuildWorkspace.kt` and the publishing
convention `spartangraphics.publishing.gradle.kts`.

**Failure paths.** A theme file that is missing fails Dokka's render tasks; the script fails as
[5.4](#54-assembling-the-site) says. No signature changes and no `Result` is introduced.

**Logging.** The script's own messages are its log; `::error::` lines show on the run's page. The change adds no Kotlin
log event; the existing info message of `configureDokka()` (`Docs.kt:128-133`) stays as it is.

## 7. Documentation impact

**Levels.** Level 1: KDoc and line comments in `Docs.kt`, `SpartanBuild.kt` and the root script, the comments of the two
workflows and of the script, and the test classes' KDoc. Level 2: the generated API reference gets its theme; its
content does not change. Level 3: the documents below and the landing page. Level 4: the dashboards under
`docs/dashboards/`, refreshed from the built state. `documentation-pipeline` gains the project site, its script and its
workflow; `build-definition`, `convention-layer`, `build-logic-test-suite`, `ci-workflow` and
`repository-docs-and-rules` each cover a file that changes here, and `repository-governance` the Pages setting.

**`README.md`.**

- After the status paragraph (`README.md:9-13`): a line that links the site and the API reference and says the reference
  is still empty.
- The comment on the Dokka command in "Build and test" (`README.md:49`) adds that each push to `main` publishes it.

**`CHANGELOG.md`, `## [Unreleased]`, `### Added`.**

- The project site, with its address, published by each push to `main`.
- The Spartan Laboratories logo and stylesheet on the API reference and in the javadoc jars.
- The existing GitHub Actions entry (`CHANGELOG.md:41-43`) says a documentation-only pull request skips the four jobs:
  add that a change to `docs/brand/` or `docs/dokka/` does not count as documentation.

**`CONTRIBUTING.md`.**

- Contents list (`CONTRIBUTING.md:8-19`): add "Project site" before "Versioning".
- Module layout tree (`CONTRIBUTING.md:49-54`): add `website/`; `docs/` also holds the logo and the Dokka stylesheet.
- Commands table (`CONTRIBUTING.md:88-100`): a row for `bash .github/scripts/assemble-site.sh` (assembles `build/site/`
  from a render; run from Git Bash on Windows) and how to look at the site (a static file server over `build/site`).
- Test sets, the changes after which the heavy suites are run (`CONTRIBUTING.md:135-138`): add that after a change to
  `website/`, `docs/brand/`, `docs/dokka/`, `.github/workflows/` or `.github/scripts/` the site's checks are run, with
  the two commands of [Test plan](#8-test-plan).
- "Adding a module" (`CONTRIBUTING.md:170-188`): give the module a card on the landing page; no check reads it.
- "CI and branch protection" (`CONTRIBUTING.md:190-212`): documentation is Markdown files and files under `docs/` except
  `docs/brand/` and `docs/dokka/`; the Windows job's row also assembles the site; the pinned actions gain
  `actions/upload-pages-artifact@v5` and `actions/deploy-pages@v5`; `pages.yml` runs after a merge and is no required
  check.
- A new section **"Project site"** before "Versioning": `pages.yml` publishes on each push to `main`; the layout in one
  line (`website/` at the root, the reference under `/api/`); the Pages setting (source "GitHub Actions") and how to
  read it (`gh api repos/SpartanLaboratories/SpartanGraphics/pages --jq .build_type` prints `workflow`); what to do when
  a deployment fails (the substance of [5.8](#58-when-a-deployment-fails)); a link to `website/README.md` for the page.
- "Releasing" (`CONTRIBUTING.md:297-310`): the first release replaces the page's pre-release wording and adds the card
  on the organization's page.

**`website/README.md`:** [6.2](#62-new-files).

## 8. Test plan

The tests follow `RepositoryContractTest.kt` in form: KDoc "Set: … Guards: …", numbered import regions, backticked
names, a negative control beside each scan, and `RealBuildWorkspace.repoRoot().getOrThrow()` for the root. The readers
follow the framework's
[`ProjectSitePages.kt`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/c52685fd29fd5b9b512c3f2d9253ab9e242e9b18/build-logic/src/test/kotlin/com/spartanlabs/testing/support/buildlogic/ProjectSitePages.kt),
and the assertions its `PagesWorkflowGatingTest.kt`, `ProjectSiteGatingTest.kt`,
`ProjectSiteAccessibilityNonFunctionalTest.kt` and `ProjectSiteSecurityNonFunctionalTest.kt`. About 300 lines of test
code in all. No HTML or YAML parser is on the test classpath, so files are read with regular expressions and by
indentation. All paths below are under `build-logic/src/test/kotlin/com/spartanlabs/testing/`.

**A trap.** A glob such as `website/` followed by `*.html` in a KDoc opens a nested comment and breaks the compilation.
Write "the `.html` files of `website/`".

### `support/ProjectSite.kt`

```kotlin
internal class ProjectSite(private val root: File) {
    val pages: Map<String, String>          // each .html file of website/ by name, carriage returns removed
    val documentedModules: Set<String>      // aggregate members with a non-blank API dump
    fun deadLinks(page: String, text: String): List<String>  // the targets of a page that lead nowhere, as written
    fun holds(path: String): Boolean        // whether the published site has this path under its root

    companion object {
        const val ADDRESS = "https://spartanlaboratories.github.io/SpartanGraphics/"
    }
}

internal fun attributeValues(text: String, name: String): List<String>
internal fun openingTags(text: String, name: String): List<String>
internal fun isExternalAddress(target: String): Boolean
```

All values are immutable. A file that cannot be read throws, which fails the test that asked; nothing returns `Result`,
because there is no failure a test would handle. The three file-level functions use the framework's patterns.

- `documentedModules`: the names in the lines of the root `build.gradle.kts` that match
  `^\s*dokka\(project\(":([^"]+)"\)\)`, kept when any `.api` file in `<module>/api/` is not blank.
- **Targets of a page:** every `href` and `src` value, and each `content` value that starts with `ADDRESS` (other
  `content` values are text, not addresses).
- **Link rules,** in order:
  1. A target that starts with `ADDRESS` counts as local: it becomes `/SpartanGraphics/` plus the rest.
  2. Any other target with a scheme, or starting with `//`, is external and not looked at.
  3. `#id` needs that id on the page.
  4. The query and the fragment are dropped.
  5. `/SpartanGraphics/…` is a path from the site's root; any other absolute path is dead.
  6. On `404.html` a relative target is dead, because GitHub Pages serves that page at any depth.
- **`holds(path)`:**
  1. An empty path, or one ending in `/`, means its `index.html`.
  2. A path with a `..` segment, and the root `README.md`, are not held.
  3. `assets/brand/<file>` is looked up in `docs/brand/`, everything else outside `api/` in `website/`, with the exact
     case: each segment is looked up in its folder's `list()`, and the last names a file. Windows ignores case, GitHub
     Pages does not.
  4. `api/index.html` is held. The reference is not rendered in the test's checkout, and the assembly, which both the
     required Windows job and the deployment run, fails when that index is missing.
  5. `api/<module>/index.html` is held only when the module is in `documentedModules`. Today none is, so a link to a
     module's pages is dead until the module has a declaration, which is when Dokka starts to render its page.
  6. Any other path under `api/` is not held.

### Integration set

**`integration/graphics/build/ProjectSiteLinksTest.kt`**

- The site has `index.html` and `404.html`, and `deadLinks` is empty for every page.
- Every address on `https://spartanlaboratories.github.io/` in `website/robots.txt` and `website/sitemap.xml` starts
  with `ADDRESS` and its rest is held; at least three are found.
- Negative control, a made-up page: `missing.html`, `#nowhere`, `/elsewhere`, `api/no-such-module/`, `README.md`,
  `../LICENSE` and `Assets/styles.css` are dead; a relative `index.html` is dead on `404.html`; `#here` with that id,
  `https://example.org/`, `api/`, `assets/styles.css?v=1#x` and `assets/brand/spartan-laboratories-logo.png` are not.
- Negative control of the module rule, in a `@TempDir` holding a root script with two members, one with a non-blank dump
  and one with a blank one: only the first's `api/<module>/` is held.

**`integration/graphics/build/PagesWorkflowTest.kt`** reads every file in `.github/workflows/`, with whole-line comments
and trailing ` #` comments removed. A job's block is the lines from its key to the next line indented two spaces or
less.

- `pages: write` and `id-token: write` occur once each across all workflows, both in the `deploy` job of `pages.yml`,
  and no workflow has `write-all`. This rule is a private function from the files' texts to a list of problems.
- The workflow-level `permissions:` block of `pages.yml` holds `contents: read` alone.
- `pages.yml` has one `concurrency:` line and `cancel-in-progress: false`.
- The deploy job holds `needs: build` and `if: ${{ github.ref == 'refs/heads/main' }}`.
- `ci.yml` and `pages.yml` each have the line `run: bash .github/scripts/assemble-site.sh`.
- Negative control of the permission rule: made-up workflows with a scope on a build job, and with `write-all`, give
  problems.

**`integration/graphics/build/RepositoryContractTest.kt`** gets one more test, and its KDoc the clause "the theme files
`SpartanBuild` names, which the root script names too". It imports `com.spartanlabs.graphics.build.SpartanBuild`.

```kotlin
@Test
fun `the theme files exist and the root script names the same two paths`() {
    val rootScript = File(root, "build.gradle.kts").readText()
    listOf(SpartanBuild.DOKKA_STYLESHEET_PATH, SpartanBuild.BRAND_LOGO_PATH).forEach { path ->
        assertTrue(File(root, path).isFile, "$path must be committed")
        assertTrue("file(\"$path\")" in rootScript, "build.gradle.kts must load $path")
    }
}
```

### Nonfunctional set

**`nonfunctional/graphics/build/ProjectSitePagesTest.kt`** runs over `ProjectSite.pages`, after asserting that
`index.html` and `404.html` are among them. Each group is a private function from a text to a list of problems.

- **Structure:** each page has a non-blank `lang` on `<html>`, a non-blank title, exactly one `<main>` and one `<h1>`,
  and one viewport meta with `width=device-width` that leaves zoom on (no `user-scalable=no` or `0`; a `maximum-scale`,
  if any, of at least 2).
- **Names:** each image has an `alt`; each button has a non-blank `aria-label`, or non-blank text once each `svg`
  element and every tag is removed; each `aria-controls` names an id on the page.
- **Other sites:** no page loads a script, a stylesheet (`link` with `rel` of `stylesheet`, `preload`, `modulepreload`
  or `import`), a frame, an embedded object or a base address from an external address. No `@import` or `url(...)` in
  `website/assets/styles.css`, in the stylesheet at `SpartanBuild.DOKKA_STYLESHEET_PATH`, or in a page's `<style>` or
  `style` attribute leads to one, `data:` excepted. Links and images, such as the CI badge, may.
- A negative control for each of the three groups, on made-up text.

Dokka's generated pages are outside this test.

### Where they run

In CI, the job `build-logic (TestKit)`. Locally, these read files and start no nested build:

```bash
./gradlew :build-logic:integrationTest --tests "*ProjectSiteLinksTest" --tests "*PagesWorkflowTest" --tests "*RepositoryContractTest"
./gradlew :build-logic:nonfunctionalTest --tests "*ProjectSitePagesTest"
```

### Verification

**Render and assemble,** from Git Bash. Expected: both succeed and `build/site/` holds the layout of
[5.1](#51-the-site-and-its-parts).

```bash
./gradlew :dokkaGeneratePublicationHtml javadocJars
bash .github/scripts/assemble-site.sh
```

**The suites.** `CONTRIBUTING.md` asks for these after a change to `build-logic/` or the root script, and they exercise
it: their nested builds and the consumer configure the changed `Docs.kt` and root script. Expected: all pass.

```bash
./gradlew check :build-logic:test "-PtestSet=component,deterministic"
./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest
```

**By hand.**

- **The script's two failure paths,** in an empty folder outside the repository holding copies of `.github/scripts/`,
  `website/`, `docs/brand/`, `build.gradle.kts`, `graphics-core/api/`, `graphics-desktop/api/` and `build/dokka/html/`.
  Without `build/dokka/html/index.html`: exit 1, the message names that path, and there is no `build/site/`. With it
  back and any line written into `graphics-core/api/graphics-core.api`: exit 1, the message names
  `build/dokka/html/graphics-core/index.html`, and there is no `build/site/`.
- **The module theme,** in a throwaway copy of the repository with `public fun probe(): Unit = Unit` in a new file
  `graphics-core/src/commonMain/kotlin/com/spartanlabs/graphics/Probe.kt`, after
  `./gradlew :dokkaGeneratePublicationHtml javadocJars`: `build/dokka/html/graphics-core/index.html` links
  `dokka-styles.css`, and the `graphics-core-jvm` javadoc jar in `graphics-core/build/libs/` holds
  `images/spartan-laboratories-logo.png` and `styles/dokka-styles.css`.
- **The `changes` filter's `case`** with its lines from `ci.yml`, on sample paths. Relevant: `docs/brand/x.png`,
  `docs/dokka/styles/dokka-styles.css`, `website/index.html`. Not relevant: `docs/plans/x.md`, `README.md`,
  `website/README.md`.
- **The assembled page in a browser,** served from `build/site`, at a desktop's and a phone's width: the menu button
  opens and closes the menu and `aria-expanded` follows; the theme button switches the theme and a reload keeps it;
  `/api/` shows the logo and the theme; and on both headers, in the light and in the dark theme, the word "SPARTAN" in
  the logo can be read.

**Record:** the commands with their results and each check by hand with its outcome go into the pull request's
description under "Gating record", as `CONTRIBUTING.md` ("The gating set") asks.

**Not automated:** the deployment and the setting, which the checks of [5.7](#57-turning-github-pages-on) cover, and
`site.js`. No test runs the script: on a Windows machine the name `bash` may start the Linux subsystem's instead of
Git's, and CI runs the script on every pull request that changes more than documentation.

## 9. Risks and edge cases

| Risk | What lowers it |
|---|---|
| The first Linux render comes with the first deployment | [Assumptions](#3-assumptions); a failure there publishes nothing and leaves `main` as it is |
| The page's "still empty" and pre-release wording go stale | [Sequencing and follow-ups](#11-sequencing-and-follow-ups) names what replaces each |
| Each javadoc jar grows by the logo's 726 KB once its module has a declaration (1.2 MB for a module with one class); an empty module's jar still holds only its manifest | Accepted: the standard brands the reference |
| The landing page loads the 726 KB logo for a mark of 56 pixels, 95% of all it loads from this site, and the reference loads a copy of its own | Accepted: the organization keeps one identical file everywhere. The logo's box has a fixed size, so the text shows without waiting for it and nothing moves when it arrives |
| The stylesheet overrides Dokka's own | It is looked at again at every Dokka version bump |
| The copied files are this site's own, and a change to the framework's reaches nothing here | `website/README.md` says so |
| The script and the link test read the root script's `dokka(project(":<module>"))` lines by pattern, so another way of writing them leaves a module unchecked | The root script's comment says they stay as written |
| A dump can record a declaration that Dokka leaves out (one hidden with `@suppress`), and a module with only such declarations then fails the assembly | The required check fails before the merge and names the module's missing page |
| A pull request that changes only `website/README.md` skips CI | Right: the file is not published |
| The Pages job and `Compile (ubuntu-latest)` share a Gradle cache key, so only one of them saves it | Harmless |

**Compatibility:** nothing published changes.

## 10. Version control

- **Branch:** `feature/12-dokka-and-project-site`.
- **One unit, one pull request:** all of it lands together. The workflow without the pages or the script fails, and the
  theme lines without the two files fail the render.
- **Types:** theme `build:`, pages `docs:`, script and workflows `ci:`, tests `test:`, documents `docs:`.
- **No version moves.**
- **Keep out:** the modified board files under `docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/`, and
  `docs/plans/board.js`, `board.json` and `index.html`, which are not this work's.

## 11. Sequencing and follow-ups

**Order:** the stages of [5.9](#59-stages); then `README.md` and `CHANGELOG.md`; then the Pages setting; then the merge,
which publishes; then the after-merge check of [5.7](#57-turning-github-pages-on).

**Follow-ups.**

- [#4](https://github.com/SpartanLaboratories/SpartanGraphics/issues/4) adds the first declaration, and with it replaces
  the "still empty" note on the page and in `README.md`, and the lede's "the modules hold no Kotlin source yet". It may
  link the module's pages, and it adds the test of Dokka's source and JDK links.
- Each stage of Phase 1 that lands takes what it adds out of the lede's sentence on what is coming, together with the
  same sentence in the status paragraph of `README.md`.
- [#9](https://github.com/SpartanLaboratories/SpartanGraphics/issues/9) replaces the pre-release wording and adds the
  organization page's card.
- A new module gets a card on the landing page.
- [SpartanLabsBuildFramework#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22) and
  [#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) later take over the theme files and
  the two constants.
- [#15](https://github.com/SpartanLaboratories/SpartanGraphics/issues/15) of this repository (the Windows Gradle cache)
  may add a last step to the same CI job: it belongs after the assembly step.
