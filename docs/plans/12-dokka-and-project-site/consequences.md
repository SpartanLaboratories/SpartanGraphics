# Dokka and project site: consequences

- **Covers:**
  [SpartanLaboratories/SpartanGraphics#12](https://github.com/SpartanLaboratories/SpartanGraphics/issues/12), "Adopt the
  organization's Dokka and project site standard".
- **Plan:** [`plan.md`](plan.md).
- **Status:** reconciled with the build, which [`final-implementation.md`](final-implementation.md) records. What only
  the merge can show is in [6.1](#61-after-the-merge).

What the project site does to its surroundings and what it leaves behind.

## 1. Published artifacts

- **Maven Central:** nothing. No version moves, and `0.1.0-SNAPSHOT` stays.
- **The project site,** `https://spartanlaboratories.github.io/SpartanGraphics/`, is new, and public from the merge on.
  Every push to `main` replaces it. Its API reference is that of `main`, not of a release: once a version is out, it can
  be ahead of that version.
- **The javadoc jars** gain the logo and the stylesheet as soon as their module has a declaration. `graphics-core` has
  three, one per publication, and each then grows to about 1.2 MB, more than half of it the logo
  ([measured with one declaration](final-implementation.md#the-checks-by-hand)). The jar of a module without source
  stays an empty one. The first release, `0.1.0`, is the first to carry the theme to a consumer.

## 2. Adoption

- Two places configured Dokka's look, the root script and `configureDokka()` in `Docs.kt`. Both take the theme
  ([plan 5.3](plan.md#53-the-logo-and-the-dokka-theme)); no other build script here configures Dokka.
- The site's pages, its script, both stylesheets and the workflow's shape come from SpartanLabsBuildFramework, and the
  logo is the organization's current one ([plan 6.1](plan.md#61-files-taken-from-spartanlabsbuildframework)). They are
  copies: from here on a change in one repository reaches nothing in the other, the next drawing of the logo included.
  The browser tab's icon is this site's own.

## 3. Blast radius

### 3.1 In the repository

The files are in [plan 6](plan.md#6-file-by-file-changes). No module's public API, API dump or Gradle metadata changes,
and the two constants `SpartanBuild` gains are `internal`. A build that includes this one as a composite is not
affected: the theme files are read only when Dokka renders, and from this repository's own root.

What now behaves differently for a contributor:

| Change in a pull request | Before | Now |
|---|---|---|
| Only the logo or the Dokka stylesheet | The four CI jobs were skipped | All four run |
| One that leaves the site impossible to assemble | Nothing noticed | `Build (windows-latest)` fails, which stops the merge |
| One that breaks a local link, an accessibility basic or the workflow's permissions | Nothing noticed | `build-logic (TestKit)` fails, which stops the merge |
| A new workflow with `pages: write` or `id-token: write` (to attest a release, for example) | Nothing noticed | `PagesWorkflowTest` fails until its rule names that workflow |
| A module whose only public declarations are hidden from Dokka with `@suppress` | Nothing noticed | The assembly fails, because the module's API dump is not blank and it has no page |

The root script's `dokka(project(":<module>"))` lines gain two readers that find them by pattern, the assembly script
and the link test, so each stays on a line of its own as written.

### 3.2 On GitHub

- **Pages** is turned on just before the merge, with GitHub Actions as its source
  ([plan 5.7](plan.md#57-turning-github-pages-on)). GitHub adds the `github-pages` environment itself and lists the
  deployments on the repository's page.
- **Each push to `main`** starts a second workflow run, "GitHub Pages", beside CI. It is no required check: its failure
  shows on `main`'s commit and stops nothing ([plan 5.8](plan.md#58-when-a-deployment-fails)).
- **The Gradle cache on Linux has two writers.** `Build site` in `pages.yml` and `Compile (ubuntu-latest)` in `ci.yml`
  ask for the same entry, because its key holds the platform and a hash of the build files, but no job's name
  ([`setup-gradle`'s source](https://github.com/gradle/actions/blob/v6/sources/src/cache-service-basic.ts)). After a
  change to a build file the job that ends first saves the entry, and the other one does not. What the saved entry
  lacks, Dokka's own libraries or those of the tests, the other job downloads on each run until a build file changes
  again. This costs time and changes no result. `cache-read-only: true` in `pages.yml` would leave the entry to CI.
- **Unchanged:** the protection of `main` with its three required checks, the read-only default of the workflow token,
  the merge settings and the repository's homepage field.

### 3.3 Consumers

None. Nothing is published to a registry, and the site has no install instructions.

## 4. Sibling units

None: the issue has no parent and is one unit. What it means for the stages of Phase 1 is in the next section.

## 5. Neighbouring issues and documents

### 5.1 Issues

| Issue | What this change means for it |
|---|---|
| [#4](https://github.com/SpartanLaboratories/SpartanGraphics/issues/4), the first declarations | It replaces the "still empty" note on the page and in `README.md` and the lede's "the modules hold no Kotlin source yet", and may link the module's pages, which the link test allows from then on. The test of Dokka's source and JDK links stays with it. A nested test build that renders Dokka needs `docs/brand/` and `docs/dokka/` in the files `RealBuildWorkspace.kt` copies. That test can also assert the stylesheet on a module's page, which closes a gap of [section 7](#7-known-gaps) |
| [#6](https://github.com/SpartanLaboratories/SpartanGraphics/issues/6) and [#8](https://github.com/SpartanLaboratories/SpartanGraphics/issues/8), new modules | Each new module gets a card on the page, a new step of "Adding a module" in `CONTRIBUTING.md` |
| Every stage of Phase 1 | It takes what it adds out of the lede's sentence on what is coming, with the same sentence in the status paragraph of `README.md` |
| [#9](https://github.com/SpartanLaboratories/SpartanGraphics/issues/9), the first release | It replaces the page's pre-release wording, says which version the page and the reference describe, and adds the card on the organization's page. It also replaces "Nothing is on Maven Central yet" in `README.md` and the same words in the introduction of `CHANGELOG.md` |
| [#15](https://github.com/SpartanLaboratories/SpartanGraphics/issues/15), the Windows Gradle cache | A last step it adds to `Build (windows-latest)` goes after the step that assembles the site |
| [SpartanLabsBuildFramework#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) and [#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22) | The framework's multiplatform plugin takes over the theme lines of `Docs.kt` and the two constants, and its shared theme the two theme files. Until then this repository keeps its own |

### 5.2 Statements in earlier documents that are no longer current

They are in the folder of [#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3), the build skeleton.
This change edits none of them.

| Document, section | Says | Now |
|---|---|---|
| [`architecture.md`, 1](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#1-requirements) (R10) and [4](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#4-non-goals); [`final-implementation.md`, 3](../1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md#3-acceptance) (R10); [`research/README.md`](../1-phase-1-spartangraphics/3-g1-build-skeleton/research/README.md) | No Pages site; Dokka's default look with a footer; no logo or stylesheet | The site and the theme exist |
| [`architecture.md`, S4](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#s4-documentation-pipeline) | No Pages deployment; the footer is the one string stated twice | `pages.yml` deploys; the footer and the two theme paths are each stated twice |
| `architecture.md`, 1 (R14) and [S10](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#s10-ci-workflow); [`plan-ci-and-release.md`, 6.4](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#64-the-documentation-only-skip); [`consequences.md`, 3.2](../1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md#32-github-state-u7) | Everything under `docs/` counts as documentation | `docs/brand/` and `docs/dokka/` do not. The header of `ci.yml`, which points to 6.4, states the exception itself |
| `architecture.md`, S10 and [8.1](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#81-principles-applied) | `JAVA_VERSION` is one value with one twin, `SpartanBuild.JVM_LEVEL`; the Windows job renders and uploads the reference | `pages.yml` holds the same value; the Windows job also assembles the site |
| [`plan-ci-and-release.md`, 4.1](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#41-shape) | The CI run for a push to `main` is the writer of the Gradle cache | The "GitHub Pages" run for the same push writes it too ([3.2](#32-on-github)) |
| [`architecture.md`, 9](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#9-alternatives-considered); `plan-ci-and-release.md`, [2](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#2-current-state) and [9](../1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md#9-risks-and-edge-cases); `research/README.md` | Every job that runs an action holds a read-only token and no secret, which speaks for pinning the actions by major tag | The deploy job of `pages.yml` runs an action with two write scopes ([section 7](#7-known-gaps)) |
| [`architecture.md`, S12](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#s12-repository-governance) | The repository's settings are the protection, the merge settings and the workflow token | The Pages source is one more |

## 6. Follow-ups

Those of [plan 11](plan.md#11-sequencing-and-follow-ups) are all still open and stand in [section 5.1](#51-issues).
Beside them:

### 6.1 After the merge

The merge's push to `main` starts the first deployment, which also settles the first two assumptions of
[plan 3](plan.md#3-assumptions). Until a deployment has succeeded, the site's address answers 404. The third assumption
held: the framework's files were taken at the commit
[plan 6.1](plan.md#61-files-taken-from-spartanlabsbuildframework) names.

| What | How it is checked | If it fails |
|---|---|---|
| The Pages setting, made just before the merge | `gh api repos/SpartanLaboratories/SpartanGraphics/pages --jq .build_type` prints `workflow` | The deploy job ends with "Ensure GitHub Pages has been enabled", and nothing is published. The setting is made as [plan 5.7](plan.md#57-turning-github-pages-on) says; then `gh workflow run pages.yml --ref main` |
| The render on Linux, the first assumption | The job `Build site` of the "GitHub Pages" run on `main` succeeds | `main` and its required checks are not affected, and nothing is published. After a download fault, `gh workflow run pages.yml --ref main`; a real fault is fixed by a pull request, tried first with `--ref <branch>` ([plan 5.8](plan.md#58-when-a-deployment-fails), first row) |
| The `github-pages` environment lets `main` deploy, the second assumption | The job `Deploy to GitHub Pages` succeeds, and `gh api repos/SpartanLaboratories/SpartanGraphics/environments/github-pages/deployment-branch-policies --jq '.branch_policies[].name'` prints `main` | The rule is a repository setting and has to name `main`; then `gh workflow run pages.yml --ref main` ([plan 5.8](plan.md#58-when-a-deployment-fails), third row) |
| The site is there | Under its address `/`, `/api/` and `/assets/brand/spartan-laboratories-logo.png` answer 200, and `/README.md` answers 404 | The run's artifact `github-pages`, kept for a day, holds what was deployed. A file missing there was lost in the assembly or the upload; one that is there and not on the site is deployed again with `gh workflow run pages.yml --ref main` |

### 6.2 Issues in other repositories

| Issue | What it is | What it means here |
|---|---|---|
| [SpartanLabsBuildFramework#60](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/60) | The navy "SPARTAN" in the logo cannot be read on the dark headers of its site and its API reference | Both stylesheets here already have the outline that solves it ([plan 5.3](plan.md#53-the-logo-and-the-dokka-theme)). The framework's shared theme ([#22](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/22)) has to bring it along before it replaces this repository's |
| [WebTools#124](https://github.com/SpartanLaboratories/WebTools/issues/124), [KotlinBottools#83](https://github.com/SpartanLaboratories/KotlinBottools/issues/83) | The same on their sites | Nothing changes here |
| [SpartanLabsBuildFramework#61](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/61) | A black row with the version in the API reference's header on a narrow screen | The reference here has it too ([section 7](#7-known-gaps)). Once it is fixed there, `docs/dokka/styles/dokka-styles.css` takes the same rule, because it is a copy |

### 6.3 Later

| When | Follow-up |
|---|---|
| Every bump of the Dokka version | Look at the reference: the stylesheet overrides Dokka's own rules. After the merge, see that the Linux render still succeeds |
| Every bump of an action's major tag | `pages.yml` holds the tags too, two of them its own (`CONTRIBUTING.md`, "CI and branch protection") |
| Something that bumps pinned commits comes into use, or a job that runs an action gets a token or a secret that reaches further than the site | Pin the actions by commit, in both workflows ([section 7](#7-known-gaps)) |

## 7. Known gaps

- **No check renders the reference on Linux before a merge.** A change that breaks only the Linux render shows in the
  deployment after the merge. Once `pages.yml` is on `main`, `gh workflow run pages.yml --ref <branch>` tries a branch
  by hand.
- **No test holds that `Docs.kt` gives the theme to a module's pages.** A test holds that both files exist and that the
  root script names the same two paths. While no module has a page there is nothing to read; the check is by hand
  ([`final-implementation.md`, "The checks by hand"](final-implementation.md#the-checks-by-hand)).
- **Nothing ties the assembly script to the tests' model of the published site.** The link test works out from the
  repository's files which address the site has (`ProjectSite.kt`), and the script puts the files there. If the script
  put one elsewhere, the link test would stay green and the published page would have a dead link.
- **No test covers how the script finds the modules.** It reads the root script's `dokka(project(":<module>"))` lines by
  pattern. It passes over a line written another way: a missing page of that module then goes unnoticed, and the script
  succeeds.
- **No test holds the order of the patterns in the change detection of `ci.yml`.** The one for `docs/brand/` and
  `docs/dokka/` has to stand before the one for `docs/`. In the other order a pull request that changes only the logo or
  the stylesheet would skip the four jobs again.
- **No test runs the assembly script's failure paths or `site.js`.** CI runs the script on a good render only; the
  failures, the menu button and the theme button are checked by hand.
- **The two test commands `CONTRIBUTING.md` gives after a change to `.github/scripts/` do not run the script.** They
  hold that both workflows call it. `Build (windows-latest)` is what runs it, on the pull request.
- **A `website/api/` folder leaves a part of the site in `build/site`.** The script fails on such a folder, as it
  should, but only after it has copied the pages. The next run removes them.
- **`JAVA_VERSION` in `pages.yml` is kept equal to `SpartanBuild.JVM_LEVEL` by hand,** as the one in `ci.yml` is. No
  test compares them.
- **Some of the site's checks have no negative control.** The main rules have one. Without one are narrower conditions,
  such as that a scope's key is read whole and that a dump is a file with the extension `.api`, and the checks that
  compare a file as it stands: the `contents: read` and the concurrency group of `pages.yml`, the script's line in both
  workflows, and the two theme paths in the root script.
- **An action pinned by major tag runs with write scopes.** The deploy job holds `pages: write` and `id-token: write`
  and runs `actions/deploy-pages@v5`. The build skeleton's architecture names such a job as a reason to pin by commit
  ([section 9](../1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md#9-alternatives-considered)). The tag
  stays: nothing here would bump a pinned commit, the action is GitHub's own, and the job can deploy this site but not
  change the repository, which has no secret either. A moved tag could publish other content. So could any action of the
  build job, whose output is deployed, so a pin on this one action would not close the gap.
- **The API reference's header has a black row on a narrow screen.** Below 900 pixels Dokka gives the version a row of
  its own and paints it black, in both themes; the version can be read. The stylesheet is a copy of
  SpartanLabsBuildFramework's and does not restyle that row. The fix is left to its source
  ([6.2](#62-issues-in-other-repositories)).
- **Nothing checks the page's wording:** the "still empty" note, the pre-release wording, the list of what is coming,
  and whether every module has a card.
- **Links to other sites are not checked,** those to this repository's own files on GitHub included. Moving
  `docs/roadmap/vision-and-roadmap.md` would leave three dead links on the page, and no test would fail.
- **The accessibility test reads the markup only.** Contrast, keyboard order and what a screen reader says are not
  tested, nor are the pages Dokka generates.
- **The page's CI badge can read "failing" while every required check is green,** when GitHub has no macOS machine free,
  as `README.md`'s does
  ([known gaps of #3](../1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md#7-known-gaps)).
