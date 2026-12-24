# Contributing to SpartanGraphics

SpartanGraphics follows the Spartan Labs
[contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md): issues and tracking
issues, branching, Conventional Commits, pull requests, merge commits and the version scheme all live there. This file
supplements it with what is specific to this repository and does not restate or override it.

- [Coding rules](#coding-rules)
- [Planning](#planning)
- [Module layout](#module-layout)
- [Commit scopes](#commit-scopes)
- [Running the build and tests](#running-the-build-and-tests)
- [Test sets](#test-sets)
- [Public API guard](#public-api-guard)
- [Adding a module](#adding-a-module)
- [CI and branch protection](#ci-and-branch-protection)
- [Project site](#project-site)
- [Versioning](#versioning)
- [Using this build from another build](#using-this-build-from-another-build)
- [Releasing](#releasing)

## Coding rules

All code, tests and documentation follow the organisation's
[Policy](https://github.com/SpartanLaboratories/.github/blob/main/POLICY.md) and
[Design Manifesto](https://github.com/SpartanLaboratories/.github/blob/main/DESIGN.md). In SpartanGraphics, the test
packages are `com.spartanlabs.testing.<set>` (see [Test sets](#test-sets)), public API is in Kotlin's strict
explicit-API mode, and the tiers of public surface (Stable Core, Supported Extension, Experimental behind an opt-in
marker) are defined in the roadmap's [cross-cutting principles](docs/roadmap/vision-and-roadmap.md). The Experimental
tier's opt-in marker arrives with the first declarations.

## Planning

Phase 1 is tracking issue [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1), with one sub-issue per
stage (G1 to G7). The tracking-issue, milestone and Project rules are in the
[organisation guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#planning-large-work).
Plans live under [`docs/plans/`](docs/plans/) in a folder per issue (`<number>-<slug>/`) that mirrors the issue
hierarchy; the roadmap is [`docs/roadmap/vision-and-roadmap.md`](docs/roadmap/vision-and-roadmap.md). A pull request
that implements an issue closes it; a planning or documentation pull request only references it (`Refs #N`).

## Module layout

| Module | Kind | Coordinates | Depends on |
| --- | --- | --- | --- |
| `graphics-core` | Kotlin Multiplatform, targets `jvm` and `js { nodejs() }` | `io.github.spartanlaboratories:graphics-core`; Maven consumers use `graphics-core-jvm` | `api(platform(graphics-bom))` |
| `graphics-desktop` | Kotlin/JVM library | `io.github.spartanlaboratories:graphics-desktop` | `api(graphics-core)`, `api(platform(graphics-bom))` |
| `graphics-bom` | `java-platform` | `io.github.spartanlaboratories:graphics-bom` | constraints on the modules above |

```
SpartanGraphics/
├── build-logic/              private included build: convention plugins, helpers and their tests (not published)
├── gradle/libs.versions.toml every version the build uses (the foojay resolver's is in settings.gradle.kts)
├── gradle.properties         group, version and the build's runtime flags
├── graphics-core/ graphics-desktop/ graphics-bom/
├── website/                  the project site's landing page (see its README.md)
└── docs/                     roadmap and plans, the logo (brand/) and the API reference's stylesheet (dokka/)
```

Folder name, Gradle project name and artifactId are the same string, under the group `io.github.spartanlaboratories`;
packages are `com.spartanlabs.*`. A module script names exactly one convention plugin and otherwise holds only its POM
text and its dependencies on other modules:

| Convention id | Applied by |
| --- | --- |
| `spartangraphics.kmp-library` | a Kotlin Multiplatform library module |
| `spartangraphics.jvm-library` | a Kotlin/JVM library module |
| `spartangraphics.publishing` | both library conventions, and `graphics-bom` directly |

Every shared value has one home: `group` and `version` in `gradle.properties`; every library and plugin version in
`gradle/libs.versions.toml`; the consumer floor as the catalog's `kotlin-floor`; the JVM level (21) and the test-set
names in `build-logic`. The root `build.gradle.kts` loads the Kotlin, Dokka and vanniktech plugins once for every
project: without its Kotlin lines the publish plugin fails the build at configuration, and a Dokka that cannot see the
Kotlin plugin documents nothing, which `verifyDokkaSourceSets` turns into a failure. A plugin a module uses is added
there, with its version in the catalog, and is applied by id without a version everywhere else.

## Commit scopes

`core`, `desktop`, `bom` (a module's folder name without the `graphics-` prefix), `build-logic`, `gradle` (the wrapper,
`settings.gradle.kts`, the catalog, `gradle.properties` and the root build script), `ci`, `release`, `docs`,
`contributing`, for example `feat(core): …`. A commit that spans several areas carries no scope. A new module adds its
own scope here in the commit that adds it. Branch names follow the organisation guide, for example
`feature/3-g1-build-skeleton`.

## Running the build and tests

Gradle starts on JDK 17 or newer. The build compiles and tests with a JDK 21 toolchain, which Gradle downloads through
the foojay resolver when it is missing, and the first run of a `js` test task downloads Node.js and Yarn into the Gradle
user home. The wrapper pins Gradle 9.9.4.

| Command | What it runs |
| --- | --- |
| `./gradlew build` | Compiles, runs every set of every module's tests, runs `checkKotlinAbi`, `verifyDokkaSourceSets` and `verifyBomCoverage`, and assembles. It does not run `build-logic`'s tests. |
| `./gradlew check :build-logic:test "-PtestSet=component,deterministic"` | The pre-commit run ([the gating set](#the-gating-set-pre-commit-validation)). |
| `./gradlew check "-PtestSet=<set>[,<set>]"` | Only the named sets, on every target. |
| `./gradlew :graphics-core:jvmTest -PtestSet=<set>` | One target's test task, filtered. The filter selects tests; it never skips a target's task. |
| `./gradlew updateKotlinAbi` | Rewrites the API dumps ([Public API guard](#public-api-guard)). |
| `./gradlew checkKotlinAbi` | Compares the public API with the dumps; part of `check`. |
| `./gradlew :dokkaGeneratePublicationHtml` | The aggregated API site in `build/dokka/html/`. A Dokka warning, such as a KDoc link to a name that does not exist, fails it. |
| `bash .github/scripts/assemble-site.sh` | The [project site](#project-site) in `build/site/`, from `website/`, `docs/brand/` and the API site the command above renders, so run that first. On Windows run it from Git Bash. To look at the site, serve the folder with any static file server, for example `python -m http.server 8000 --directory build/site`. |
| `./gradlew javadocJars` | Each library module's javadoc jar, built from Dokka; a Dokka warning fails it too. |
| `./gradlew :build-logic:check` | The component and deterministic sets of `build-logic`'s tests. |
| `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest` | The heavy `build-logic` suites (the integration, e2e and nonfunctional sets): nested builds of a mutated copy of this one, and a Gradle 9.0.0 consumer. They take minutes, download a Gradle 9.0.0 distribution and are never served from the build cache. On Windows a deep checkout path can take the nested builds over the path length limit; `"-Pspartangraphics.testkitRoot=<short absolute path>"` moves their workspaces and the TestKit home there from `build-logic/build/testkit/`. One class: `./gradlew :build-logic:integrationTest --tests "*AbiGuardTest"`. |
| `./gradlew kotlinUpgradeYarnLock` | After a Kotlin Gradle plugin bump: regenerates `kotlin-js-store/yarn.lock`, which is committed. |

An included build's tasks run only when named, which is why `:build-logic:check` is separate from `build`.

Windows PowerShell breaks an unquoted `-P` argument that has a comma or a dot in it. Keep the quotes the commands above
have; they work in every shell.

## Test sets

Tests are grouped into named sets. They live in `com.spartanlabs.testing.<set>.<production package>`, one set per
package segment and one test class per file: production code in `com.spartanlabs.graphics.build` is tested in
`com.spartanlabs.testing.component.graphics.build`. Common code is tested with `kotlin.test` in `src/commonTest/kotlin`,
which a Kotlin Multiplatform module runs on `jvm` and on `js`. JUnit 5, MockK and the logback test backend appear only
in JVM-only tests (`src/jvmTest/kotlin`, `src/test/kotlin`). The component set mocks every external call.

| Set | What it is | Package segment |
| --- | --- | --- |
| gating | Pre-commit validation | none: a process |
| component | Isolated component behaviour | `component` |
| integration | Integration and external interfaces | `integration` |
| deterministic | Deterministic logic | `deterministic` |
| e2e | End-to-end system integration | `e2e` |
| nonfunctional | Non-functional validation | `nonfunctional` |
| uat | User acceptance | `uat` |

`-PtestSet=<set>[,<set>]` takes the six segment names and adds the package filter `com.spartanlabs.testing.<set>.*`
to every test task of every target. Left unset, `check` runs every set. An unknown name fails the build and lists the
six. A set with no matching test is not a failure. `build-logic`'s own sets are separated by task (above), not by
this property.

### The gating set: pre-commit validation

The gating set is a process, not a package: gating checks are temporary, so there is no `gating` package and
`-PtestSet=gating` fails with a message that points here. Before a pull request is marked ready:

1. Run `./gradlew check :build-logic:test "-PtestSet=component,deterministic"`. It holds the real-build guards. After a
   change to `build-logic/`, the root `settings.gradle.kts` or `build.gradle.kts`, `gradle/libs.versions.toml` or a
   module's build script, also run
   `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest`. After a change to
   `website/`, `docs/brand/`, `docs/dokka/`, `.github/workflows/` or `.github/scripts/`, run the checks of the
   [project site](#project-site), which read files and start no nested build:

   ```sh
   ./gradlew :build-logic:integrationTest --tests "*ProjectSiteLinksTest" --tests "*PagesWorkflowTest" --tests "*RepositoryContractTest"
   ./gradlew :build-logic:nonfunctionalTest --tests "*ProjectSitePagesTest"
   ```

2. Run the manual checks that the plan being delivered lists; plans are beside their architecture under `docs/plans/`.
3. Record the outcomes in the pull request's description under a "Gating record" heading: the command and its result,
   then each manual check with its outcome.

Throwaway checks written for a piece of work are removed before the pull request is ready; a check that should stay
becomes a test in a set's package.

### The uat set: user acceptance

`uat` is used only for systems a downstream developer using the library sees directly: public authoring APIs,
installable systems and lookup `Result`s. Internal mechanics get no uat test. While no such system exists `uat` holds
nothing, and `check` runs every set that exists.

## Public API guard

Both library modules compile in strict explicit-API mode: every declaration reachable from outside states `public` and
its type. Test source sets are exempt. The Kotlin Gradle plugin's ABI validation compares the public API with the dumps
committed beside each module:

- `graphics-core/api/graphics-core.api` and `graphics-core/api/graphics-core.klib.api`;
- `graphics-desktop/api/graphics-desktop.api`.

`graphics-bom` has no Kotlin code and no dump. A module with no declarations has an empty dump, and an empty dump is
still committed. `.gitattributes` keeps the dumps LF.

When `check` fails with `<<<ABI has changed>>>`:

1. Run `./gradlew updateKotlinAbi`. Never edit a dump by hand.
2. Review `git diff -- "*/api/*"`: that diff is the public-API change.
3. Commit the dumps in the same commit as the code that changed them.

## Adding a module

1. Create the module's folder, named as its artifactId, with its `README.md`.
2. Add it to `include(...)` in `settings.gradle.kts`.
3. Write its `build.gradle.kts`: one convention id, its POM text and its dependencies on other modules. `graphics-core`
   and `graphics-desktop` are the worked examples for a Multiplatform and a JVM module.
4. Add it to `kmpModules` or `jvmModules` in `graphics-bom/build.gradle.kts`.
5. Add `dokka(project(":<module>"))` to the root `build.gradle.kts`. Never add the BOM.
6. Run `./gradlew updateKotlinAbi`, review and commit the dumps.
7. Give the module a card on the landing page, in the section "Modules" of `website/index.html`.

A forgotten step fails a check: step 4 fails `verifyBomCoverage` (in `check`), step 6 fails `checkKotlinAbi`, and steps
2 and 5 fail the `build-logic` integration suite, which the `build-logic (TestKit)` job runs on every pull request that
changes more than documentation; run `./gradlew :build-logic:integrationTest` locally to see them before pushing. No
check reads the module's `README.md` or looks for its card. A module that must not be published does not fit these
steps: both library conventions apply publishing, and no convention for unpublished modules exists yet.

A new Kotlin Multiplatform target is added in the KMP convention, and also needs a string constraint `<module>-<target>`
in `graphics-bom/build.gradle.kts` for each Multiplatform module (the integration suite fails until it is there) and its
`<target>TestClasses` task in the two compile jobs of `ci.yml`.

## CI and branch protection

`.github/workflows/ci.yml` runs on every pull request and every push to `main`, and can be started by hand (a run
started by hand satisfies no required check). It has no workflow-level path filter, because a filtered workflow would
leave a required check pending; each job decides for itself instead. A pull request that changes only documentation
(Markdown files and files under `docs/`, except `docs/brand/` and `docs/dokka/`, whose logo and stylesheet the API
reference and the project site are built from) has all four jobs skipped, and a skipped job reports success, so the
required checks still report. Any other change runs all four jobs. A change detection that fails or is cancelled never
skips a job. Every job runs on Temurin JDK 21, and no job holds a registry credential.

| Job | Required | Runs on | What it runs |
| --- | --- | --- | --- |
| `Build (windows-latest)` | yes | `windows-latest` | `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace`, then uploads `build/dokka/html` as an artifact and assembles the [project site](#project-site) from it, as the deployment does. It runs every test of the modules that opens no GL context, and the component and deterministic sets of `build-logic`'s tests. |
| `Compile (ubuntu-latest)` | yes | `ubuntu-latest` | `./gradlew assemble testClasses jvmTestClasses jsTestClasses` |
| `Compile (macos-latest)` | no | `macos-latest` | the same compile tasks |
| `build-logic (TestKit)` | yes | `windows-latest` | the three heavy `build-logic` suites with `--continue --no-build-cache` |

`Compile (macos-latest)` does not block a merge, because GitHub does not always have a macOS machine free: it cancels a
job that has waited 15 minutes for one. Read its result before you merge; when it failed on the code, fix it first.

A second workflow, `.github/workflows/pages.yml`, publishes the [project site](#project-site). It runs after a merge, so
it is no required check.

Actions are pinned by major tag (`actions/checkout@v7`, `actions/setup-java@v6`, `gradle/actions/setup-gradle@v6`,
`actions/upload-artifact@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`). Nothing bumps them
automatically; read a new major's release notes, then edit the tag in each workflow that has it.

`main` is protected by classic branch protection, administrators included: changes arrive by pull request (no approval
is required while there is one maintainer, and conversations must be resolved), the three required jobs must pass, the
branch must be up to date, and force pushes and deletion are blocked. The repository allows merge commits only, deletes
head branches on merge, takes the merge commit's title and body from the pull request (so the title must be a valid
Conventional Commit), and gives workflows a read-only token by default; each workflow declares the permissions it needs.

A required job's `name` is the name of its check. Rename one only together with the protection's check list.

**Escape hatch.** Because administrators are included, a pull request stuck on a check that cannot pass (a renamed job,
a runner outage) blocks the only maintainer. Input: the pull request number `<pr>`. Stop applying the rule to
administrators, merge, then restore it at once, reading each write back before the next step:

```sh
gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins
gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins --jq .enabled   # false
gh pr merge <pr> --merge --admin
gh api --method POST repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins
gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins --jq .enabled   # true
```

Note the override in the pull request. Prefer fixing the check.

**Later changes.** Each is a procedure with its input, its write and a read-back that must show the expected value.

- **A second maintainer joins:** require one approval.

  ```sh
  gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_pull_request_reviews -F required_approving_review_count=1 -F dismiss_stale_reviews=true
  gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_pull_request_reviews --jq .required_approving_review_count   # 1
  ```

- **A required job is renamed or added.** Input: the full new set of required job names. The job's first run on its pull
  request creates the new name. In that pull request, after that run and before the merge, replace the list of required
  checks with the full new set (the old name removed, the new job added; the GitHub Actions app id is 15368), read it
  back, then merge. A name that stays on the list without reporting blocks every pull request. The same write makes
  `Compile (macos-latest)` a required check, or takes a check off the list.

  ```sh
  # required-checks.json: {"strict": true, "checks": [{"context": "<job name>", "app_id": 15368}, ...]}
  gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --input required-checks.json
  gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --jq '[.checks[].context]'   # exactly the new set
  ```

- **A check added to the list** must have completed successfully in this repository within the past seven days; re-run
  CI first if it has not.
- **Removing the protection entirely:**
  `gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection`.
- **Not to set:** "Require linear history" (it forbids the merge commits the organisation's merge strategy requires) and
  SHA-pinning enforcement for actions (it rejects the actions pinned by major tag).

## Project site

`.github/workflows/pages.yml` publishes the site at <https://spartanlaboratories.github.io/SpartanGraphics/> on each
push to `main`: `website/` at its root and the API reference under `/api/`. The page itself, what on it goes out of date
and its checks are described in [`website/README.md`](website/README.md).

`.github/scripts/assemble-site.sh` puts the site together. `Build (windows-latest)` runs the same script on every pull
request that changes more than documentation, so a site that cannot be assembled stops the merge. Only the deploy job
can deploy, and it runs for `main` alone. Started by hand on another branch
(`gh workflow run pages.yml --ref <branch>`), the workflow builds that branch's site on Linux and publishes nothing.

**The setting.** GitHub Pages is a repository setting outside this tree; its source has to be "GitHub Actions". Read it
with:

```sh
gh api repos/SpartanLaboratories/SpartanGraphics/pages --jq .build_type   # workflow
```

**When a deployment fails.** `main`, its required checks and the site published before stay as they are (before the
first success the address answers 404), and nothing retries by itself. Start a new run rather than re-running the old
one: a new run builds the ref as it is now, the old one publishes the old commit.

| What fails | What it means | What to do |
| --- | --- | --- |
| "Render the API reference" or "Assemble the project site" in `Build site` | The reference does not render on Linux, or a page the message names is missing. | After a download fault, `gh workflow run pages.yml --ref main`. Otherwise fix it by a pull request; `gh workflow run pages.yml --ref <branch>` tries the fix on Linux first. |
| `Deploy to GitHub Pages`, with "Ensure GitHub Pages has been enabled" | Pages is off. | An administrator turns it on with `gh api -X POST repos/SpartanLaboratories/SpartanGraphics/pages -f build_type=workflow` and reads it back as above. Then `gh workflow run pages.yml --ref main`. |
| `Deploy to GitHub Pages`, refused by the environment's protection rules | `main` is not allowed to deploy. | `gh api repos/SpartanLaboratories/SpartanGraphics/environments/github-pages/deployment-branch-policies` must list `main`; the rule is a repository setting. Then `gh workflow run pages.yml --ref main`. |

## Versioning

The scheme and the bump table are on the organisation's
[Versioning page](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md), which the
[organisation guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#versioning) points to. The
version lives in one place: the `version=` line of `gradle.properties`, `0.1.0-SNAPSHOT` on `main`. Every publication
shares it: `graphics-core` (the root and its `-jvm` and `-js` publications), `graphics-desktop` and `graphics-bom`.
Changing that line changes every artifact; no module script names a version. Until `1.0.0` the roadmap batches breaking
changes at phase boundaries (`0.2.0`, `0.3.0`, …).

A `version=` or `group=` in the user-level `~/.gradle/gradle.properties` outranks the repository's file and silently
changes every artifact; keep only credentials there. `-Pversion=…` on the command line outranks both.

## Using this build from another build

A consumer includes this build with `includeBuild("../SpartanGraphics")` and depends on the root coordinates
(`io.github.spartanlaboratories:graphics-desktop`, `graphics-core`, `graphics-bom`). Gradle substitutes the projects by
group and name, so no substitution rule is needed.

**Floor.** Consumers include this build with Gradle 9.0.0 or newer, running on JDK 17 or newer (Gradle 9.0.0 itself runs
on JDK 17 to 24); the JDK 21 toolchain is provisioned through this build's foojay resolver. The repository builds on
Gradle 9.9.4. The including build runs this build on its own Gradle and compiles `build-logic` with that Gradle's
embedded Kotlin, which is why the floor is 9.0.0, the minimum of the vanniktech publishing plugin. The e2e
composite-consumer test (`CompositeConsumerFloorTest`) in `:build-logic:e2eTest` proves it with a Kotlin 2.1.20 consumer
on Gradle 9.0.0. If a plugin bump forces the floor up, that test fails first, and this section changes with it.

- Depend on root coordinates only. The per-target coordinates (`graphics-core-jvm`, `graphics-core-js`) are not projects
  and are never substituted.
- The root project is named `SpartanGraphics`. If a consumer has a project of that name, include with
  `includeBuild("../SpartanGraphics") { name = "…" }`.
- `-P` properties on the consumer's command line reach this build, so `-PtestSet=<set>` there filters this build's test
  tasks, and an unknown set fails with this build's message.
- The runtime flags in this repository's `gradle.properties` (configuration cache, parallel execution, build cache)
  apply to invocations from this repository only.

## Releasing

The scheme is on the organisation's
[Versioning page](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md).
In this repository:

- Every version bump that reaches `main` is released automatically from the merged default branch with
  `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the
  `CHANGELOG.md`.
- Every publication, the BOM included, carries the one `version=` line of `gradle.properties`. A version bump changes
  that line and moves the `CHANGELOG.md` `[Unreleased]` entries under the new version heading.
- Signing keys and Central Portal credentials never enter CI; the signing key and the Portal token stay on the
  publishing machine.
- G1 releases nothing. The first release is `0.1.0`, whose tag style is settled then (the repository has no tags yet).
  It replaces the landing page's pre-release wording, which `website/README.md` lists, and adds this library's card to
  the organization's page, whose source is [OrganizationPage](https://github.com/SpartanLaboratories/OrganizationPage).
