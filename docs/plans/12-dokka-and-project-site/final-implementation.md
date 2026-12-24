# Dokka and project site: as built

- **Covers:**
  [SpartanLaboratories/SpartanGraphics#12](https://github.com/SpartanLaboratories/SpartanGraphics/issues/12), "Adopt the
  organization's Dokka and project site standard".
- **Plan:** [`plan.md`](plan.md). What the change does to its surroundings, the outcome of the plan's assumptions, the
  follow-ups and the known gaps are in [`consequences.md`](consequences.md).
- **Status:** built, and checked on Windows 11. The merge publishes the site; what shows only then is in
  [`consequences.md`, 6.1](consequences.md#61-after-the-merge).
- **Branch and commits:** `feature/12-dokka-and-project-site`, cut from `main` at `2573266`: `5365459` the logo and the
  Dokka theme, `f30a5fa` the pages, `a0a0adc` the assembly script and the workflows, `59fe356` the tests, `85c8440` the
  contributing guide. What follows them changes comments, documents and the form of some test strings, and nothing the
  build or the site does.
- **Versions moved:** none. `version=0.1.0-SNAPSHOT` stays.

## What was built

The files are those of [plan 6](plan.md#6-file-by-file-changes), each as the plan gives it but for the
[deviations](#deviations).

- **The theme.** The logo lies in `docs/brand/` and the Dokka stylesheet in `docs/dokka/styles/`. The root script sets
  both on the aggregate, and `configureDokka()` on each library module, so the reference carries them, and so does each
  javadoc jar that has pages.
- **The pages.** `website/` holds the landing page and `404.html` with their stylesheet and script, the browser tab's
  icon, `robots.txt` and `sitemap.xml`. Its `README.md` says what each file is and what on the page goes out of date.
- **The assembly.** `.github/scripts/assemble-site.sh` puts the pages, the logo and the rendered reference together in
  `build/site`. It fails when the reference has no index page, or no page for a module whose API dump records a
  declaration.
- **The check before the merge.** In `ci.yml`, `Build (windows-latest)` runs that script on the reference it has
  rendered, and the change detection no longer counts `docs/brand/` and `docs/dokka/` as documentation.
- **The deployment.** `pages.yml` ("GitHub Pages") renders the reference on Linux for each push to `main`, runs the same
  script and deploys the result.
- **The contributing guide.** `CONTRIBUTING.md` has a section "Project site" with the repository setting the site needs
  and the steps for a failed deployment, and names the site in the other sections it concerns.

**The tests.** 21 new ones, which read files and start no nested build:

| Set | Class | Tests | What they hold |
|---|---|---|---|
| integration | `PagesWorkflowTest`, new | 7 | Only the deploy job can deploy, for `main` and after the build job; no deployment cancels another; both workflows run the assembly script |
| integration | `ProjectSiteLinksTest`, new | 6 | Every local link on the pages, and every address in `robots.txt` and `sitemap.xml`, leads to something on the site |
| integration | `RepositoryContractTest` | 1 more, 16 in all | The theme's two files exist, and the root script names the same two paths as `SpartanBuild` |
| nonfunctional | `ProjectSitePagesTest`, new | 7 | The accessibility basics of both pages, and that no page or stylesheet loads code or a style from another site |

With them the build logic has 136 tests in 20 classes: component 12, deterministic 31, integration 75, e2e 6 and
nonfunctional 12.

## Deviations

No command, step or setting differs from the plan's. What differs is the browser tab's icon, the wording of comments and
documents, and how far the tests go.

- **The browser tab's icon** ([plan 6.1](plan.md#61-files-taken-from-spartanlabsbuildframework) and
  [6.2](plan.md#62-new-files)). `website/assets/favicon.svg` is this site's own: a square and a circle on the navy and
  bronze badge, for a 2D graphics library. The plan takes the
  [icon of SpartanLabsBuildFramework's site](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/c52685fd29fd5b9b512c3f2d9253ab9e242e9b18/website/assets/favicon.svg),
  which shows the W of WebTools and stands for nothing here. `website/README.md` lists the icon apart from the files
  taken over.
- **Comments in `assemble-site.sh`** ([plan 5.4](plan.md#54-assembling-the-site)). The plan's header says that the
  script fails "writing nothing". The script removes an earlier `build/site` before its checks, so the header now says
  that first, and that a missing page leaves no `build/site`. Two comments are added: every path starts from the
  repository's root, and a dump that is not blank records a declaration, where a missing dump counts as blank. The
  comment on `mkdir` is worded more plainly.
- **Three comments in `ci.yml`** ([plan 5.5](plan.md#55-the-check-before-the-merge)). The plan leaves all three as they
  were. Two said that only the run for a push to `main` writes the Gradle cache, as the build skeleton's
  [CI plan, 4.1](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#41-shape) does. `pages.yml`,
  which the same push starts, writes it too ([`consequences.md`, 3.2](consequences.md#32-on-github)), so the first now
  says so and the second says only that the run writes it. The third said that the Linux job hosts the GL tests. There
  are none yet, so it says that the job will host them.
- **A comment in `pages.yml`** ([plan 5.6](plan.md#56-publishing-the-site)). The plan's text says that `ci.yml` runs the
  assembly script on every pull request. One that changes only documentation skips that job (CI plan,
  [6.4](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#64-the-documentation-only-skip)), so the
  comment says "on every pull request that changes more than documentation". It also says that the script fails when a
  module's page is missing, not only the whole reference.
- **Documentation in `Docs.kt`** ([plan 5.3](plan.md#53-the-logo-and-the-dokka-theme)). The plan changes one KDoc there,
  to name the theme. Three more texts are now exact: the KDoc of `DOKKA_HTML_PUBLICATION` says that it is the name of a
  task and what the task renders; the `@throws` of `configureDokka()` says which tasks can be missing and why; and a new
  comment says that source links lead to `main`, a
  [known gap of the build skeleton](../1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md#7-known-gaps).
- **`website/README.md`** ([plan 6.2](plan.md#62-new-files)). It names three additions to the published files, where the
  plan has two: the logo, the API reference and the empty `.nojekyll`. The script makes all three.
- **`CONTRIBUTING.md`, "Releasing"** ([plan 7](plan.md#7-documentation-impact)). The step for the organization's page
  also links the repository that holds the page's source.
- **`README.md` and `CHANGELOG.md`** ([plan 7](plan.md#7-documentation-impact)). Where both said that nothing is
  published yet, they now say that nothing is on Maven Central yet, because the site is published. The changelog's entry
  on the logo and the stylesheet adds that a module's javadoc jars stay empty until it has a public declaration, and its
  entry on the site names the API reference under `/api/`.
- **More negative controls** ([plan 8](plan.md#8-test-plan)). A rule that is never seen to fail proves little, so more
  of them have one.
  - `PagesWorkflowTest`: the permission rule also reads a scope with its key or its value in quotes, with more spaces
    around the colon, or inside braces, where the plan names the text `pages: write`. The conditions of the deploy job,
    `needs:` and `if:`, count only as keys of the job itself, and have a control of their own. Both controls also hold
    that a job after the deploy job does not count as part of it.
  - `ProjectSiteLinksTest`: the check of `robots.txt` and `sitemap.xml` has a control, and the made-up pages hold more
    dead and good links than the plan's.
  - `ProjectSitePagesTest`: the title of an `svg` element does not count as the page's title, and a blank language, a
    second viewport and a `frame` have a control.
- **The size and form of the test code** ([plan 8](plan.md#8-test-plan)). `ProjectSite.kt` and the three new classes
  have 752 lines, where the plan estimates about 300. The negative controls with their made-up pages and workflows take
  229 of them, KDoc and comments 136, package and import lines 68 and blank lines 64; the other 255 are the rules and
  the checks of the real files. As in the other test classes, a string that holds a pattern, YAML, HTML or Kotlin has a
  `//language=` comment, which the plan does not mention.

## Acceptance

| Requirement ([plan 1](plan.md#1-requirements)) | Outcome |
|---|---|
| The landing page, published by each push to `main` with the reference under `/api/` | Built: the assembled site has the page at its root and the reference under `api/`, and `pages.yml` deploys it. The first publication comes with the merge ([`consequences.md`, 6.1](consequences.md#61-after-the-merge)) |
| What the page says | Met: each part the requirement names is on it |
| The logo and the stylesheet, on the reference and in each javadoc jar that has pages | Met: on the aggregate, and, with a declaration added for the check, on a module's pages and in its three jars ([checks by hand](#the-checks-by-hand)) |
| A CI job renders the reference and assembles the site; no job is added | Met: `Build (windows-latest)` does both. The jobs, their names and the list of `main`'s required checks are unchanged |
| A change to the logo or the stylesheet alone runs CI | Met: the detection's own script answers `relevant=true` for each ([checks by hand](#the-checks-by-hand)) |
| Only the deploy job can deploy, no deployment cancels another, and the pages keep to the rules on links, accessibility basics and other sites | Met: the tests under [What was built](#what-was-built) hold it |
| Each library module ships Dokka's output as its javadoc jar | Met, unchanged. The four jars are empty while no module has a declaration |
| No version moves, nothing a consumer can reach changes, nothing is published to Maven Central | Met: `gradle.properties`, the API dumps and the publishing convention are unchanged, and the two new constants are `internal` |

## Measurements

On Windows 11 with the JDK 21 toolchain and the Gradle 9.9.4 wrapper, on 2026-12-24 (UTC).

### The build and the tests

| Command | Outcome |
|---|---|
| `./gradlew check :build-logic:test "-PtestSet=component,deterministic"` | Green, with the 43 tests of the component and deterministic sets |
| `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest --continue` | Green, with 75, 6 and 12 tests |
| `./gradlew :dokkaGeneratePublicationHtml javadocJars --rerun-tasks` | Green in 18 s, 17 tasks executed, with no Dokka warning |
| `bash .github/scripts/assemble-site.sh` | `Assembled the site in build/site` |

No test failed or was skipped. The three new classes take under half a second together.

### The assembled site

- It has 67 files and 2,637,889 bytes: the reference with 58 files and 1,873,013 bytes, the logo with 726,377 bytes, and
  eight files of the site's own with 38,499 bytes. The reference is one page, "All modules", with its navigation and
  Dokka's assets.
- `api/` equals the render and `assets/brand/` equals `docs/brand/`, file by file. `website/README.md` is not in it.
- Of its own site's files the landing page loads 763 KB, and the logo is 95% of that.
- Each of the four javadoc jars has 261 bytes.

### The checks by hand

| Check | Outcome |
|---|---|
| The assembly script, in a copy outside the checkout | Without the reference's `index.html` it exits with 1, names that path and leaves no `build/site`, not even an earlier one. With a declaration written into a JVM or klib dump of `graphics-core`, or into the dump of `graphics-desktop`, and no page for the module, it exits with 1, names the module's page and leaves no `build/site`. With the page there it succeeds, and it does so from another folder too |
| The change detection's `case` from `ci.yml`, on sample paths | `relevant=true` for `docs/brand/x.png`, `docs/dokka/styles/dokka-styles.css`, `website/index.html`, `website/assets/styles.css` and `.github/scripts/assemble-site.sh`, and for one of them together with a plan. Not for `docs/plans/x.md`, `docs/roadmap/x.png`, `README.md` or `website/README.md` |
| The theme on a module's pages, in a copy with `public fun probe(): Unit = Unit` in `graphics-core` | The module's page and the declaration's link `dokka-styles.css` after Dokka's own stylesheets. The three javadoc jars of `graphics-core` hold the logo and the stylesheet and have 1,229,128 bytes each; the one of `graphics-desktop` stays at 261. The assembled site has the module's pages, with 72 files and 2,666,047 bytes |
| The assembled site in headless Chrome, 1280 and 375 pixels wide | At 375 pixels the menu button shows, opens and closes the menu, and `aria-expanded` follows; at 1280 the links show without it. The theme button switches the theme and a reload keeps it. Neither width scrolls sideways. `/api/` shows the logo and the theme, and "SPARTAN" can be read on both headers in both themes. `404.html` has its styles, and its button leads to the landing page |
