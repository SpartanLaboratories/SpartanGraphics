# Plan: repository documentation (U6, `repository-docs-and-rules`)

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage 1 of Phase 1,
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md), unit **U6 `repository-docs-and-rules`**
  (§10.1), system **S13** (§5), requirement R16, and the gating-set and uat-set definitions of R11.
  The composite-consumer floor (R8) is stated here.
- **Plans:** this is the sixth unit; its siblings are `plan-build-definition.md` (U1),
  `plan-build-logic-conventions.md` (U2), `plan-modules-and-bom.md` (U3),
  `plan-build-logic-tests.md` (U4), `plan-ci-and-release.md` (U5) and `plan-main-protection.md` (U7).
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb` (one pull request closing #3).
- **What this plans:** the root `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md`, each given here
  as complete text.
- **Status:** plan (planning only). Target release: none; `main` stays at `0.1.0-SNAPSHOT`.

---

## 1. Scope and non-goals

**In scope** (S13's own files):

- `README.md`, rewritten from one heading to a description of the project, its modules, how to
  build and test it and how to consume it.
- `CONTRIBUTING.md`, supplementing the organisation's baseline and linking back to it.
- `CHANGELOG.md`, with an `[Unreleased]` section holding G1's additions.

**Not in scope**

- `.gitignore`, `.gitattributes`, `.editorconfig` (U1) and the three module READMEs (U3).
- Any workflow, build or test file (U1, U2, U4, U5); the GitHub settings and protection procedures
  (U7). This unit documents the settings; it does not apply them.
- A copy of the coding rules: the repository has no `.aiassistant/rules/`. The rules are the
  organisation's Policy and Design Manifesto, and `CONTRIBUTING.md`, "Coding rules", points there.
- `dependabot.yml`, `CODEOWNERS`, `SECURITY.md`, a Pages site, a docs-drift test.
- Restating the organisation's baseline. `CONTRIBUTING.md` links to it; it does not copy its
  branching, commit, pull-request, merge or versioning-scheme rules.

---

## 2. Current state

**Baseline.** `main` @ `6c71ecb`. This issue's research reached `main` through its own documentation
pull request #11 (`Refs #3`), and `feature/3-g1-build-skeleton` is cut from that commit. (`main` has
since moved to `d90f9e4`, pull request #13, which rewords roadmap documents only and touches no file
of this change.) The repository root holds `README.md` (the single line `# SpartanGraphics`, no final
newline), `LICENSE` (Apache-2.0), `.gitignore` and `docs/`. There is no `CONTRIBUTING.md` or
`CHANGELOG.md`.

**The coding rules** are the organisation's: its
[Policy](https://github.com/SpartanLaboratories/.github/blob/main/POLICY.md) and
[Design Manifesto](https://github.com/SpartanLaboratories/.github/blob/main/DESIGN.md) in
`SpartanLaboratories/.github`. No repository of the organisation keeps a copy of them; each
repository's `CONTRIBUTING.md` points there and keeps only that repository's own facts.

**The organisation's baseline** (`SpartanLaboratories/.github`, `CONTRIBUTING.md`): states that a
repository's own `CONTRIBUTING.md` "**supplements** this baseline and links back to it; it does not
restate or override it", and that it says "where its version lives and which artifacts share it"
(Versioning) and the commit scopes (Commit messages). Its section anchors used below:
`#planning-large-work`, `#branching-model`, `#commit-messages`, `#pull-requests`, `#merge-strategy`,
`#versioning`. The guide's Versioning section points to the organisation's Versioning page,
`https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md`, which holds the
scheme and the bump table. The guide no longer has a "Releasing" section.

**Precedents.** MyGameTools' `CONTRIBUTING.md` (sections: coding rules, which point to the
organisation's Policy and Design Manifesto and name only GameTools' own test packages and opt-in
marker; module layout, planning, commit scopes, running the build and tests, versioning; no
Releasing section) and its `CHANGELOG.md` (Keep a Changelog 1.1.0, `[Unreleased]` with `### Added`,
link references at the foot).

**Facts the files rest on**, each from the architecture or its research:

| Fact | Source |
| --- | --- |
| Every version bump is released automatically from the merged default branch with `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the CHANGELOG. Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases nothing; the first release is G7's `0.1.0`, whose tag style is settled then (the repository has no tags yet) | architecture R13, R14 |
| The signing key and the Portal token live in the publishing machine's user-level `~/.gradle/gradle.properties`, never in the repository or in CI | GeneralTools `kmp-maven-central-publishing.md` ([at `d424aaf`](https://github.com/SpartanLaboratories/GeneralTools/blob/d424aaf/docs/plans/7-kotlin-multiplatform/research/kmp-maven-central-publishing.md)) F3, F7, Pitfall 10 |
| The user-level `gradle.properties` outranks the project's, so a stray `version=` overrides the repository's; `-Pversion=` outranks both | `build-logic-and-version-catalog.md` F5 |
| `-P` properties given in a consumer's invocation reach the included build, so `-PtestSet` there reaches this build's test tasks; a project named like the root project (`SpartanGraphics`) collides unless the include is renamed; per-target coordinates are never substituted | same, F6 |
| The wrapper is Gradle 9.9.4; the documented fallback is 9.7.1, which carries twelve open Gradle advisories (9.9.4 is the first public 9.x release that fixes all twelve) | architecture §2 (A4); [Gradle security advisories](https://github.com/gradle/gradle/security/advisories) |
| The composite-consumer floor statement | `toolchain-versions-and-pins.md` §6.6, adapted to Gradle 9.9.4 |
| Escape hatch and later protection changes | `ci-release-and-branch-protection.md` §6.4.1, §6.4.3 |
| The docs-only relief is a job-internal skip, not a path filter, because a filtered workflow leaves a required check pending | same, F2, §6.8 |
| Maven consumers import the BOM and name `graphics-core-jvm`; Gradle consumers use root coordinates | `kmp-bom-alignment.md` §6.5 |
| ABI workflow: `updateKotlinAbi`, review `git diff -- "*/api/*"`, commit with the code; `checkKotlinAbi` fails with `<<<ABI has changed>>>` | `abi-validation-across-modules.md` §6.4 |
| `javadocJars` and the aggregate `:dokkaGeneratePublicationHtml` | `dokka-multi-module.md` §6.5 |
| The "add a module" steps | `kmp-bom-alignment.md` §6.6; architecture §8.3 |

---

## 3. Assumptions

| Assumption | If false |
| --- | --- |
| The sibling plans keep the names, commands and floor of section 6 | The seams table (section 6) is the list walked against the built files (D4); each mismatch is one edit to one file here |
| U1's `.gitattributes` catch-all `* text=auto eol=lf` keeps `*.md` LF in the index and in every checkout | The files are LF in the index regardless (they are committed as LF); a `core.autocrlf` checkout would show CRLF locally. The gating check `git ls-files --eol` (D7) reads both columns |
| Assumption A2 of the architecture (the BOM reaches `js` consumers) holds | The BOM sentence in the README and the "Versioning" bullet in `CONTRIBUTING.md` change as stated in section 8 |
| Assumption A4 (Gradle 9.9.4 runs the build) holds | The wrapper line in `README.md` and `CONTRIBUTING.md` becomes 9.7.1, the documented fallback, which carries twelve open Gradle advisories; it is used only if 9.9.4 shows an incompatibility |
| The "Releasing" section's statement of the automatic release matches what runs at G7's release (the architecture's A10 covers the signing configuration of the release build) | G7 corrects the section from the first release's observed behaviour; the sentence about the tag style is settled there |
| The escape-hatch and later-change commands behave as written, including the `required_status_checks` payload without `contexts` (architecture A7) | The commands are unproven until U7 applies the protection; the proof pull request's recorded outcomes (P1 to P4) correct the text in `CONTRIBUTING.md` |

---

## 4. Design

### 4.1 One fact, one home

Each document states a fact once and the others link to it. This keeps the three files from
drifting from the build and from each other.

```mermaid
flowchart LR
  props[gradle.properties<br/>group, version] --> contrib
  catalog[gradle/libs.versions.toml] -.->|no version numbers copied| contrib
  ci[.github/workflows<br/>job names, task lists] --> contrib
  conv[convention ids, task names] --> contrib
  contrib[CONTRIBUTING.md<br/>the commands, floor, steps]
  contrib --> readme[README.md<br/>short build and use section, links]
  org[the organisation Policy<br/>and Design Manifesto] -.->|linked, not copied| contrib
  contrib --> changelog[CHANGELOG.md<br/>a version bump moves its Unreleased]
```

- **`README.md`** holds the shortest true description a newcomer needs: what the library is, the
  module table, one build command, the test-set idea, how to consume it, and links. Every
  detail beyond that is a link into `CONTRIBUTING.md`.
- **`CONTRIBUTING.md`** is the single home of the commands, the gating-set and uat-set definitions,
  the version location, the composite-consumer floor, the six "add a module" steps, the release
  statement and the escape hatch. It carries no version numbers other than the ones that
  are contract values (Gradle 9.9.4, 9.0.0, JDK 17 and 21, `0.1.0-SNAPSHOT`).
- **The coding rules** are the organisation's. `CONTRIBUTING.md`, "Coding rules", links its Policy
  and Design Manifesto and states only this repository's facts; nothing restates the rules.
- **`CHANGELOG.md`** records what a consumer or contributor gains; a version bump moves
  `[Unreleased]` under a version heading.

### 4.2 Conventions this unit's text fixes

- **Commit scopes** are the area names a commit touches: `core`, `desktop`, `bom` (the module
  folder without its `graphics-` prefix), `build-logic`, `gradle` (the wrapper, settings, catalog,
  `gradle.properties` and root build script), `ci`, `release`, `docs`, `contributing`. A commit that
  spans several areas carries no scope. A new module adds its own scope to the list in
  the commit that adds the module.
- **The `gating` message anchor.** `-PtestSet=gating` fails with a message that points to
  `CONTRIBUTING.md`, section "Test sets" (anchor `#test-sets`), which holds the gating-set
  definition. U2's message cites that section by that title. The subsections are "The gating set:
  pre-commit validation" (anchor `#the-gating-set-pre-commit-validation`) and "The uat set: user
  acceptance" (anchor `#the-uat-set-user-acceptance`).
- **Protection is written in the present tense** in `CONTRIBUTING.md`. U7 applies the repository
  settings before the merge and the protection after it, so for the interval between the merge and
  the protection the file describes a state that is about to be true; the protection is applied
  within seven days of a green run (architecture §10.2, R15). The documentation states the settings
  and each procedure as state and steps, each write with its read-back. The proof pull request (P1
  to P4) records the protection as applied; of this unit's files it changes `CONTRIBUTING.md`, which
  then names three required checks instead of four.
- **Continuous integration** is documented as it is built: all four jobs skip themselves on a pull
  request that changes only documentation, and report success, so the three required checks still
  report. `Compile (macos-latest)` is named as the one job that is not required, with the reason.
- **Pinned actions** are documented as major tags (`actions/checkout@v7` and so on), bumped by
  editing the tag by hand. The SHA-bump recipe of `ci-release-and-branch-protection.md` §6.9 is not
  carried over, because the architecture pins by major tag.
- **No sibling repository is named as exposed to a Gradle advisory**, and no consumer's wrapper
  version is stated.
- **The line-ending contract.** All three files are committed with LF.

---

## 5. File-by-file changes

All three files are new or replaced. Text is LF. Nothing here is code, so there are no
signatures, `Result` paths, logging events or concurrency to plan; the documents' correctness is
the property under test (section 7).

Files are given in full below, each in a four-backtick fence so their own fences nest.

### 5.1 `README.md` (replaced)

````markdown
# SpartanGraphics

A Kotlin Multiplatform 2D graphics library for Spartan Laboratories projects, with its asset-loading and audio
artifacts. It has no knowledge of GameTools or of any game.

[![CI](https://github.com/SpartanLaboratories/SpartanGraphics/actions/workflows/ci.yml/badge.svg)](https://github.com/SpartanLaboratories/SpartanGraphics/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-Apache%202.0-brightgreen.svg)](LICENSE)

**Status: pre-release, `0.1.0-SNAPSHOT`.** The build, its checks and its publishing setup are in place, and the
modules hold no Kotlin source yet. The basic types, the camera, shapes, input, the desktop renderer and audio arrive
in the Phase 1 stages of the [roadmap](docs/roadmap/vision-and-roadmap.md). Every version bump that reaches `main` is
released to Maven Central automatically; the first release, `0.1.0`, comes at the end of Phase 1. Nothing is published
yet.

## Modules

Every artifact is published under the group `io.github.spartanlaboratories` and shares one version.

| Module | Kind | Gradle coordinates | Maven artifacts | Depends on |
|---|---|---|---|---|
| [`graphics-core`](graphics-core/README.md) | Kotlin Multiplatform: `jvm` and `js` (Node) | `io.github.spartanlaboratories:graphics-core` | `graphics-core-jvm`, `graphics-core-js` | `graphics-bom` |
| [`graphics-desktop`](graphics-desktop/README.md) | Kotlin/JVM | `io.github.spartanlaboratories:graphics-desktop` | `graphics-desktop` | `graphics-core` (`api`), `graphics-bom` |
| [`graphics-bom`](graphics-bom/README.md) | Bill of materials (`java-platform`) | `io.github.spartanlaboratories:graphics-bom` | `graphics-bom` | constrains the modules above |

Gradle reads the Gradle module metadata of the root coordinate `graphics-core` and selects the variant for your
target. Maven does not read it, so a Maven build names `graphics-core-jvm`. The BOM keeps every artifact of this
repository on one version in a consumer's dependency graph: a build that holds `graphics-core` 0.2.0 and
`graphics-desktop` 0.1.0 resolves both to 0.2.0.

## What a consumer needs

- **JVM:** Java 21 or newer at run time (the JVM variants declare `org.gradle.jvm.version` 21, so Gradle fails at
  resolution on an older JVM) and Kotlin 2.1.20 or newer to compile. The libraries are compiled with language and API
  version 2.2 and depend on `kotlin-stdlib` 2.2.0.
- **`js`:** Kotlin 2.4 or newer. Web klibs follow the compiler.
- **Including this build as a composite:** Gradle 9.0.0 or newer. See
  [Using this build from another build](CONTRIBUTING.md#using-this-build-from-another-build).

## Build and test

Gradle starts on JDK 17 or newer and downloads the JDK 21 toolchain the build compiles and tests with. The wrapper
pins Gradle 9.9.4.

```sh
./gradlew build                                                     # compile, test, check the public API, assemble
./gradlew check :build-logic:test -PtestSet=component,deterministic # the pre-commit run (the gating set)
./gradlew updateKotlinAbi                                           # after an intended public-API change; commit the dump diff
./gradlew :dokkaGeneratePublicationHtml                             # the API site, in build/dokka/html/
```

Tests live in `com.spartanlabs.testing.<set>.<production package>`, one package segment per set: `component`,
`integration`, `deterministic`, `e2e`, `nonfunctional` and `uat`. `-PtestSet=<set>[,<set>]` runs only the named
sets on every target; left unset, `check` runs every set. The gating set, the pre-commit run, is a process rather than a
package. The sets, every command and the checks that guard the build are in
[CONTRIBUTING.md](CONTRIBUTING.md#running-the-build-and-tests).

## Using it from another build

Nothing is on Maven Central yet. Until `0.1.0`, include this repository as a composite build. In the consuming
build's `settings.gradle.kts`:

```kotlin
includeBuild("../SpartanGraphics")
```

and depend on the root coordinates; Gradle substitutes the projects by group and name, and the version is ignored
while the build is included:

```kotlin
dependencies {
    implementation(platform("io.github.spartanlaboratories:graphics-bom:0.1.0-SNAPSHOT"))
    implementation("io.github.spartanlaboratories:graphics-desktop:0.1.0-SNAPSHOT")
}
```

A Kotlin Multiplatform consumer declares `io.github.spartanlaboratories:graphics-core` in `commonMain` with an explicit
version. After the release, a Maven build imports the BOM and names the JVM artifacts:

```xml
<dependencyManagement><dependencies><dependency>
  <groupId>io.github.spartanlaboratories</groupId><artifactId>graphics-bom</artifactId>
  <version>0.1.0</version><type>pom</type><scope>import</scope>
</dependency></dependencies></dependencyManagement>
<!-- dependencies: graphics-desktop, and graphics-core-jvm where the code uses core directly; neither needs a version -->
```

## Roadmap and contributing

The target architecture and the phases are in [`docs/roadmap/vision-and-roadmap.md`](docs/roadmap/vision-and-roadmap.md);
the plans for each stage are under [`docs/plans/`](docs/plans/). Contributions follow
[CONTRIBUTING.md](CONTRIBUTING.md), which supplements the
[Spartan Labs contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md). The
changes of each release are in [CHANGELOG.md](CHANGELOG.md).

## License

Apache License 2.0, see [LICENSE](LICENSE).
````

### 5.2 `CONTRIBUTING.md` (new)

````markdown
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
- [Versioning](#versioning)
- [Using this build from another build](#using-this-build-from-another-build)
- [Releasing](#releasing)

## Coding rules

All code, tests and documentation follow the organisation's
[Policy](https://github.com/SpartanLaboratories/.github/blob/main/POLICY.md) and
[Design Manifesto](https://github.com/SpartanLaboratories/.github/blob/main/DESIGN.md). In SpartanGraphics, the test
packages are `com.spartanlabs.testing.<set>` (see [Test sets](#test-sets)), public API is in Kotlin's strict explicit-API
mode, and the tiers of public surface (Stable Core, Supported Extension, Experimental behind an opt-in marker) are
defined in the roadmap's [cross-cutting principles](docs/roadmap/vision-and-roadmap.md). The Experimental tier's opt-in
marker arrives with the first declarations.

## Planning

Phase 1 is tracking issue [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1), with one sub-issue per
stage (G1 to G7). The tracking-issue, milestone and Project rules are in the
[organisation guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#planning-large-work).
Plans live under [`docs/plans/`](docs/plans/) in a folder per issue (`<number>-<slug>/`) that mirrors the issue
hierarchy; the roadmap is [`docs/roadmap/vision-and-roadmap.md`](docs/roadmap/vision-and-roadmap.md). A pull request that
implements an issue closes it; a planning or documentation pull request only references it (`Refs #N`).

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
└── docs/                     roadmap and plans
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
names in `build-logic`. The root `build.gradle.kts` loads the Kotlin, Dokka and vanniktech plugins once for every project:
without its Kotlin lines the publish plugin fails the build at configuration, and a Dokka that cannot see the Kotlin
plugin documents nothing, which `verifyDokkaSourceSets` turns into a failure. A plugin a module uses is added there, with
its version in the catalog, and is applied by id without a version everywhere else.

## Commit scopes

`core`, `desktop`, `bom` (a module's folder name without the `graphics-` prefix), `build-logic`, `gradle` (the wrapper,
`settings.gradle.kts`, the catalog, `gradle.properties` and the root build script), `ci`, `release`, `docs`,
`contributing`, for example `feat(core): …`. A commit that spans several areas carries no scope. A new module adds its own
scope here in the commit that adds it. Branch names follow the organisation guide, for example
`feature/3-g1-build-skeleton`.

## Running the build and tests

Gradle starts on JDK 17 or newer. The build compiles and tests with a JDK 21 toolchain, which Gradle downloads through the
foojay resolver when it is missing, and the first run of a `js` test task downloads Node.js and Yarn into the Gradle user
home. The wrapper pins Gradle 9.9.4.

| Command | What it runs |
| --- | --- |
| `./gradlew build` | Compiles, runs every set of every module's tests, runs `checkKotlinAbi`, `verifyDokkaSourceSets` and `verifyBomCoverage`, and assembles. It does not run `build-logic`'s tests. |
| `./gradlew check :build-logic:test -PtestSet=component,deterministic` | The pre-commit run ([the gating set](#the-gating-set-pre-commit-validation)). |
| `./gradlew check -PtestSet=<set>[,<set>]` | Only the named sets, on every target. |
| `./gradlew :graphics-core:jvmTest -PtestSet=<set>` | One target's test task, filtered. The filter selects tests; it never skips a target's task. |
| `./gradlew updateKotlinAbi` | Rewrites the API dumps ([Public API guard](#public-api-guard)). |
| `./gradlew checkKotlinAbi` | Compares the public API with the dumps; part of `check`. |
| `./gradlew :dokkaGeneratePublicationHtml` | The aggregated API site in `build/dokka/html/`. |
| `./gradlew javadocJars` | Each library module's javadoc jar, built from Dokka. |
| `./gradlew :build-logic:check` | `build-logic`'s in-process tests (the component and deterministic sets). |
| `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest` | The heavy `build-logic` suites (the integration, e2e and nonfunctional sets): nested builds of a mutated copy of this one, and a Gradle 9.0.0 consumer. They take minutes, download a Gradle 9.0.0 distribution and are never served from the build cache. One class: `./gradlew :build-logic:integrationTest --tests "*AbiGuardTest"`. |
| `./gradlew kotlinUpgradeYarnLock` | After a Kotlin Gradle plugin bump: regenerates `kotlin-js-store/yarn.lock`, which is committed. |

An included build's tasks run only when named, which is why `:build-logic:check` is separate from `build`.

## Test sets

Tests are grouped into named sets. They live in `com.spartanlabs.testing.<set>.<production package>`, one set per package
segment and one test class per file: production code in `com.spartanlabs.graphics.build` is tested in
`com.spartanlabs.testing.component.graphics.build`. Common code is tested with `kotlin.test` in `src/commonTest/kotlin`,
which a Kotlin Multiplatform module runs on `jvm` and on `js`. JUnit 5, MockK and the logback test backend appear only in
JVM-only tests (`src/jvmTest/kotlin`, `src/test/kotlin`). The component set mocks every external call.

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

1. Run `./gradlew check :build-logic:test -PtestSet=component,deterministic`. It holds the real-build guards. After a
   change to `build-logic/`, the root `settings.gradle.kts` or `build.gradle.kts`, `gradle/libs.versions.toml` or a
   module's build script, also run
   `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest`.
2. Run the manual checks that the plan being delivered lists; plans are beside their architecture under `docs/plans/`.
3. Record the outcomes in the pull request's description under a "Gating record" heading: the command and its result,
   then each manual check with its outcome.

Throwaway checks written for a piece of work are removed before the pull request is ready; a check that should stay becomes a
test in a set's package.

### The uat set: user acceptance

`uat` is used only for systems a downstream developer using the library sees directly: public authoring APIs, installable
systems and lookup `Result`s. Internal mechanics get no uat test. While no such system exists `uat` holds nothing, and
`check` runs every set that exists.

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

A forgotten step fails a check: step 4 fails `verifyBomCoverage` (in `check`), step 6 fails `checkKotlinAbi`, and steps
2 and 5 fail the `build-logic` integration suite, which the `build-logic (TestKit)` job runs on every pull request that
changes more than documentation; run `./gradlew :build-logic:integrationTest` locally to see them before pushing. No
check reads the module's `README.md`. A module that must not be published does not fit these steps: both library
conventions apply publishing, and no convention for unpublished modules exists yet.

A new Kotlin Multiplatform target is added in the KMP convention, and also needs a string constraint `<module>-<target>` in
`graphics-bom/build.gradle.kts` for each Multiplatform module (the integration suite fails until it is there) and its
`<target>TestClasses` task in the two compile jobs of `ci.yml`.

## CI and branch protection

`.github/workflows/ci.yml` runs on every pull request and every push to `main`, and can be started by hand (a run started
by hand satisfies no required check). It has no workflow-level path filter, because a filtered workflow would leave a
required check pending; each job decides for itself instead. A pull request that changes only documentation (files under
`docs/` and Markdown files) has all four jobs skipped, and a skipped job reports success, so the required checks still
report. Any other change runs all four jobs. A change detection that fails or is cancelled never skips a job. Every job runs
on Temurin JDK 21, and no job holds a registry credential.

| Job | Required | Runs on | What it runs |
| --- | --- | --- | --- |
| `Build (windows-latest)` | yes | `windows-latest` | `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace`, then uploads `build/dokka/html` as an artifact. It runs every test that opens no GL context. |
| `Compile (ubuntu-latest)` | yes | `ubuntu-latest` | `./gradlew assemble testClasses jvmTestClasses jsTestClasses` |
| `Compile (macos-latest)` | no | `macos-latest` | the same compile tasks |
| `build-logic (TestKit)` | yes | `windows-latest` | the three heavy `build-logic` suites with `--continue --no-build-cache` |

`Compile (macos-latest)` does not block a merge, because GitHub does not always have a macOS machine free: it cancels a
job that has waited 15 minutes for one. Read its result before you merge; when it failed on the code, fix it first.

Actions are pinned by major tag (`actions/checkout@v7`, `actions/setup-java@v6`, `gradle/actions/setup-gradle@v6`,
`actions/upload-artifact@v7`). Nothing bumps them automatically; read a new major's release notes, then edit the tag.

`main` is protected by classic branch protection, administrators included: changes arrive by pull request (no approval is
required while there is one maintainer, and conversations must be resolved), the three required jobs must pass, the branch
must be up to date, and force pushes and deletion are blocked. The repository allows merge commits only, deletes head branches on
merge, takes the merge commit's title and body from the pull request (so the title must be a valid Conventional Commit), and
gives workflows a read-only token by default; each workflow declares the permissions it needs.

A required job's `name` is the name of its check. Rename one only together with the protection's check list.

**Escape hatch.** Because administrators are included, a pull request stuck on a check that cannot pass (a renamed job, a
runner outage) blocks the only maintainer. Input: the pull request number `<pr>`. Stop applying the rule to administrators,
merge, then restore it at once, reading each write back before the next step:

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
  checks with the full new set (the old name removed, the new job added; the GitHub Actions app id is 15368), read it back,
  then merge. A name that stays on the list without reporting blocks every pull request. The same write makes
  `Compile (macos-latest)` a required check, or takes a check off the list.

  ```sh
  # required-checks.json: {"strict": true, "checks": [{"context": "<job name>", "app_id": 15368}, ...]}
  gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --input required-checks.json
  gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --jq '[.checks[].context]'   # exactly the new set
  ```

- **A check added to the list** must have completed successfully in this repository within the past seven days; re-run CI
  first if it has not.
- **Removing the protection entirely:**
  `gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection`.
- **Not to set:** "Require linear history" (it forbids the merge commits the organisation's merge strategy requires) and
  SHA-pinning enforcement for actions (it rejects the actions pinned by major tag).

## Versioning

The scheme and the bump table are on the organisation's
[Versioning page](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md), which the
[organisation guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#versioning) points to. The
version lives in one place: the `version=` line of `gradle.properties`, `0.1.0-SNAPSHOT` on `main`. Every publication shares
it: `graphics-core` (the root and its `-jvm` and `-js` publications), `graphics-desktop` and `graphics-bom`. Changing that
line changes every artifact; no module script names a version. Until `1.0.0` the roadmap batches breaking changes at phase
boundaries (`0.2.0`, `0.3.0`, …).

A `version=` or `group=` in the user-level `~/.gradle/gradle.properties` outranks the repository's file and silently changes
every artifact; keep only credentials there. `-Pversion=…` on the command line outranks both.

## Using this build from another build

A consumer includes this build with `includeBuild("../SpartanGraphics")` and depends on the root coordinates
(`io.github.spartanlaboratories:graphics-desktop`, `graphics-core`, `graphics-bom`). Gradle substitutes the projects by
group and name, so no substitution rule is needed.

**Floor.** Consumers include this build with Gradle 9.0.0 or newer, running on JDK 17 or newer (Gradle 9.0.0 itself runs on
JDK 17 to 24); the JDK 21 toolchain is provisioned through this build's foojay resolver. The repository builds on Gradle
9.9.4. The including build runs this build on its own Gradle and compiles `build-logic` with that Gradle's embedded Kotlin,
which is why the floor is 9.0.0, the minimum of the vanniktech publishing plugin. The e2e composite-consumer test
(`CompositeConsumerFloorTest`) in `:build-logic:e2eTest` proves it with a Kotlin 2.1.20 consumer on Gradle 9.0.0. If a
plugin bump forces the floor up, that test fails first, and this section changes with it.

- Depend on root coordinates only. The per-target coordinates (`graphics-core-jvm`, `graphics-core-js`) are not projects and
  are never substituted.
- The root project is named `SpartanGraphics`. If a consumer has a project of that name, include with
  `includeBuild("../SpartanGraphics") { name = "…" }`.
- `-P` properties on the consumer's command line reach this build, so `-PtestSet=<set>` there filters this build's test
  tasks, and an unknown set fails with this build's message.
- The runtime flags in this repository's `gradle.properties` (configuration cache, parallel execution, build cache) apply
  to invocations from this repository only.

## Releasing

The scheme is on the organisation's
[Versioning page](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md). In this repository:

- Every version bump that reaches `main` is released automatically from the merged default branch with
  `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the
  `CHANGELOG.md`.
- Every publication, the BOM included, carries the one `version=` line of `gradle.properties`. A version bump changes that
  line and moves the `CHANGELOG.md` `[Unreleased]` entries under the new version heading.
- Signing keys and Central Portal credentials never enter CI; the signing key and the Portal token stay on the publishing
  machine.
- G1 releases nothing. The first release is `0.1.0`, whose tag style is settled then (the repository has no tags yet).
````

### 5.3 `CHANGELOG.md` (new)

````markdown
# Changelog

All notable changes to **SpartanGraphics** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow the organisation's
[versioning scheme](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md),
`Major.Feature.MinorChange`, with a trailing letter for a bug-fix release. Every artifact (`graphics-core`, `graphics-desktop`, `graphics-bom`) is released together on
one version. Every version bump that reaches `main` is released to Maven Central automatically and tagged; nothing is
published yet.

## [Unreleased]

### Added
- The build skeleton (#3): a Gradle 9.9.4 wrapper (`-bin`, with its checksum), a version catalog
  (`gradle/libs.versions.toml`) and a private `build-logic` included build whose convention plugins
  `spartangraphics.kmp-library`, `spartangraphics.jvm-library` and `spartangraphics.publishing` configure every module. One
  shared version, `0.1.0-SNAPSHOT`, set by the `version=` line of `gradle.properties`, under the group
  `io.github.spartanlaboratories`.
- Three modules with no Kotlin source yet: `graphics-core` (Kotlin Multiplatform, targets `jvm` and `js` on Node),
  `graphics-desktop` (Kotlin/JVM, `api(graphics-core)`) and `graphics-bom` (a `java-platform` that keeps every artifact on
  one version, including the per-target `graphics-core-jvm` and `graphics-core-js`). Each library module takes
  `api(platform(graphics-bom))`.
- The consumer floor: language and API version 2.2 and a `kotlin-stdlib` requirement of 2.2.0, so a JVM consumer on Kotlin
  2.1.20 or newer compiles against the libraries; JVM 21 bytecode with `org.gradle.jvm.version` 21 declared on every JVM
  variant. A composite build including this one needs Gradle 9.0.0 or newer.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation on both library modules, with the (empty)
  `.api` and `.klib.api` dumps committed; `check` fails on an unrecorded public-API change. `./gradlew updateKotlinAbi`
  rewrites the dumps.
- Dokka: a javadoc jar for each library module and one aggregated API site
  (`./gradlew :dokkaGeneratePublicationHtml`, in `build/dokka/html/`), with a check that fails the build when Dokka would
  document nothing.
- Test sets selected by package filter: `-PtestSet=<set>[,<set>]` over `com.spartanlabs.testing.<set>.*` for
  `component`, `integration`, `deterministic`, `e2e`, `nonfunctional` and `uat`. The gating set is the pre-commit run
  defined in `CONTRIBUTING.md`.
- Tests for the build logic itself, in the component, integration, deterministic, e2e and nonfunctional sets: Gradle
  TestKit builds of a mutated copy of this build, and a Gradle 9.0.0 consumer of the composite.
- Publishing set up with the vanniktech Maven publish plugin for the Central Portal, with signing, in the shape of
  GeneralTools'. Every version bump that reaches `main` is released automatically with `publishAndReleaseToMavenCentral`;
  signing keys and Central Portal credentials never enter CI. Nothing is published yet.
- GitHub Actions: `Build (windows-latest)`, `Compile (ubuntu-latest)`, `Compile (macos-latest)` and `build-logic (TestKit)`
  on every pull request; a pull request that changes only documentation has all four jobs skipped, and they report
  success.
- Repository documents: the root `README.md`, a `README.md` per module, `CONTRIBUTING.md` (supplementing the organisation's
  guide and pointing to its coding rules) and this changelog.

[Unreleased]: https://github.com/SpartanLaboratories/SpartanGraphics/commits/main
````

---

## 6. Seams: every name the files document, and its owner

The seams table is the list walked against the built files (D4). "Where it appears" names the file in
this unit. A mismatch is fixed in this unit's text unless the contract itself is wrong, in which case
the architecture changes.

| Item documented | Where it appears | Owner (source of truth) |
| --- | --- | --- |
| Group `io.github.spartanlaboratories` | README, CONTRIBUTING, CHANGELOG | U1 `gradle.properties` `group=` |
| Version `0.1.0-SNAPSHOT`; the `version=` line | README, CONTRIBUTING Versioning and Releasing, CHANGELOG | U1 `gradle.properties` |
| Wrapper Gradle 9.9.4 | README, CONTRIBUTING (Running, Floor), CHANGELOG | U1 `gradle/wrapper/gradle-wrapper.properties` |
| Composite-consumer floor: Gradle 9.0.0, JDK 17 or newer, JDK 21 toolchain via foojay; Kotlin 2.1.20 consumer proof | README, CONTRIBUTING Floor, CHANGELOG | U1 (foojay in settings), U4 (the e2e `CompositeConsumerFloorTest`), architecture R8 |
| Module names `graphics-core`, `graphics-desktop`, `graphics-bom`; kinds; `api` edges | README table, CONTRIBUTING layout | U3 (scripts), U1 (`include`) |
| Maven artifacts `graphics-core-jvm`, `graphics-core-js` | README, CONTRIBUTING, CHANGELOG | U3 `graphics-bom/build.gradle.kts` entries |
| Module README paths `graphics-core/README.md`, `graphics-desktop/README.md`, `graphics-bom/README.md` | README links | U3 |
| Convention ids `spartangraphics.kmp-library`, `.jvm-library`, `.publishing`; `build-logic` package `com.spartanlabs.graphics.build` | CONTRIBUTING layout, Test sets example | U2 |
| Catalog path `gradle/libs.versions.toml`, alias `kotlin-floor`, the root `plugins {}` block (Kotlin, Dokka, vanniktech) | CONTRIBUTING layout | U1 |
| The six set names and their order; `-PtestSet` semantics (unset runs all, unknown fails listing six, no match is not a failure) | README, CONTRIBUTING | U2 `SpartanBuild.TEST_SETS`, `TestSets.kt`; U4 tests them |
| The `gating` failure message points to `CONTRIBUTING.md`, section "Test sets" | CONTRIBUTING, section "Test sets" | U2 (text), U4 (asserts it) |
| The pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` | README, CONTRIBUTING | this unit defines it; the gating sections of the U1 to U5 plans cite it |
| Task names `build`, `check`, `updateKotlinAbi`, `checkKotlinAbi`, `:dokkaGeneratePublicationHtml`, `javadocJars`, `verifyDokkaSourceSets`, `verifyBomCoverage` | CONTRIBUTING commands | U1 (Dokka root), U2 (`PublicApi.kt`, `Docs.kt`, `VerifyBomCoverage.kt`), U3 |
| Task names `:build-logic:check`, `:build-logic:test`, `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest`; sets per task | CONTRIBUTING commands | U4 `build-logic/build.gradle.kts` |
| Dump paths `graphics-core/api/graphics-core.api`, `graphics-core/api/graphics-core.klib.api`, `graphics-desktop/api/graphics-desktop.api` | CONTRIBUTING | U3 (written by `updateKotlinAbi`) |
| `kmpModules` / `jvmModules` in `graphics-bom/build.gradle.kts`; `dokka(project(":<module>"))` in the root; `include(...)` in settings | CONTRIBUTING "Adding a module" | U3 (exercises the six steps), U1, U2 |
| Docs output `build/dokka/html/` | README, CONTRIBUTING | U1 root `dokka {}` |
| The four job names; their task lists and flags; triggers; JDK 21; action majors `checkout@v7`, `setup-java@v6`, `setup-gradle@v6`, `upload-artifact@v7`; no workflow-level path filter; all four jobs skip themselves on a pull request that changes only documentation (files under `docs/` and Markdown files), and a failed or cancelled change detection never skips a job | CONTRIBUTING CI | U5 `ci.yml`; U7 binds the protection to the three required names |
| Release: automatic from the merged default branch with `publishAndReleaseToMavenCentral`, tagged, GitHub release from the CHANGELOG; signing keys and Central Portal credentials never in CI; no release workflow; the first release is G7's `0.1.0` | README, CONTRIBUTING Releasing, CHANGELOG | architecture R13, R14; U2 `spartangraphics.publishing`; U5 (no credential in `ci.yml`); G7 |
| Protection settings, repository settings, the escape hatch, the later changes, GitHub Actions app id 15368 | CONTRIBUTING CI | U7 (applies and proves them; its procedures read each write back); the text is this unit's |
| Commit scopes | CONTRIBUTING | this unit |
| Organisation baseline URL and anchors; the Versioning page `policy/version/README.md`; the Policy `POLICY.md` and the Design Manifesto `DESIGN.md` | README, CONTRIBUTING, CHANGELOG | `SpartanLaboratories/.github` (external) |

---

## 7. Test plan

Documentation has no behaviour to unit test. The controls are a recorded gating pass and the
automated checks that already touch the same facts from the build side.

### The gating set (process; outcomes recorded in the pull request's description)

Run after U1 to U5 are in place, on the finished tree. D1 runs on a clean checkout of the branch and D7
reads the index, so both run after the change-set commit; the others run on the working tree.

| # | Check | Expected |
| --- | --- | --- |
| D1 | Run once, on a clean checkout of the branch, every command the three files document: `./gradlew build`; the pre-commit run; `-PtestSet=component`; `-PtestSet=component,deterministic`; `-PtestSet=gating`; `-PtestSet=bogus`; `./gradlew :graphics-core:jvmTest -PtestSet=component`; `./gradlew updateKotlinAbi` then `git status`; `./gradlew checkKotlinAbi`; `./gradlew :dokkaGeneratePublicationHtml` then open `build/dokka/html/index.html`; `./gradlew javadocJars`; `./gradlew :build-logic:check`; `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest` (or the green `build-logic (TestKit)` run of the same head) | each exits as documented: `gating` fails pointing to "Test sets"; `bogus` fails listing the six names; `updateKotlinAbi` leaves a clean tree; the site and jars exist |
| D2 | The release command, which cannot be run: `./gradlew help --task publishAndReleaseToMavenCentral` (read-only) | the task exists |
| D3 | Link check: every relative link target exists (`grep -ho '](\([^)#h][^)]*\)' README.md CONTRIBUTING.md CHANGELOG.md` and `test -e`), every in-file anchor matches a heading (`#test-sets`, `#the-gating-set-pre-commit-validation`, `#the-uat-set-user-acceptance` among them), and each external URL (the organisation guide's sections, the Versioning page, the Policy and the Design Manifesto) opens | no dead link |
| D4 | Seams: walk section 6 against the built U1 to U5 files and the final plans, one row at a time (`grep` each name) | no mismatch; any fix is an edit here |
| D5 | No copy of the coding rules: no `.aiassistant/` directory in the tree, and `CONTRIBUTING.md`, "Coding rules", links the organisation's Policy and Design Manifesto and restates none of their rules | absent; links only |
| D7 | Line endings: `git ls-files --eol README.md CONTRIBUTING.md CHANGELOG.md` | `i/lf` for each |
| D8 | Constraint grep over the three files: no `dependabot` or `CODEOWNERS` as a recommendation, no sibling repository paired with an advisory, no consumer wrapper version, no SHA-bump recipe, no `testing.gating` as a valid package, no `SpartanLabsGaming` link, no `publishToMavenCentral` or `dropMavenCentralDeployment` command, no link to the organisation guide's `#releasing` | none present |
| D9 | The "add a module" steps match what U3's module files exercised (compare the six steps to U3's plan) | the same six actions, in the same order |
| D10 | Render README and CONTRIBUTING in a Markdown preview: tables, nested fences and the badge | render as intended |
| D11 | The escape hatch and later-change commands read against GitHub's REST reference for branch protection (read-only) and against U7's procedures (`plan-main-protection.md` §7.2); the outcomes of P1 to P4 that U7's proof pull request records are the live proof | same paths, methods and fields |

### The automated sets

Nothing in this unit is tested by an automated test, and none is added. The automated checks that
touch the same facts from the build side are owned by other units:

- U4's `RepositoryContractTest` (integration set, `com.spartanlabs.testing.integration.graphics.build`)
  fails if a source set holds a `testing/gating` package, which backs the gating-set rule in
  `CONTRIBUTING.md`.
- U2's test-set logic, tested by `TestSetsTest` (deterministic) and `ConfigureTestSetsTest`
  (component), and U4's `TestSetFilterTest` (integration), which checks the `gating` message, back the
  documented `-PtestSet` behaviour, including the pointer to this file.
- `checkKotlinAbi`, `verifyBomCoverage` and U4's integration suite back the "forgotten step
  fails" sentence of "Adding a module".

A test that compares prose commands with the build would need a Markdown command parser and would
fail on every wording edit; it is not proportionate to this skeleton. The limitation is recorded in
`consequences.md`.

### The uat set

None. The uat set is for systems a downstream developer using the library sees directly (public
authoring APIs, installable systems, lookup `Result`s). G1 ships no public API.

---

## 8. Documentation impact

The four documentation levels of the organisation's documentation rule:

- **Level 1 (line comments and KDoc):** none. These files carry no code, so no KDoc and no line
  comment is written.
- **Level 2 (the API reference Dokka generates):** none. Nothing here is KDoc, so the Dokka output
  does not change.
- **Level 3 (plan documents, READMEs, CHANGELOGs, `CONTRIBUTING.md`; this unit's centre):**
  - `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` are this unit's files. `CONTRIBUTING.md` is the
    contributor, CI and composite-consumer contract: the commands, the floor, the version location,
    the release statement, the protection and its escape hatch. Its "Coding rules" section links the
    organisation's Policy and Design Manifesto; the repository keeps no copy of the rules.
  - **README currency:** this unit is the `README.md` update the repository rule requires for G1. The
    README is proportional to a skeleton and links to `CONTRIBUTING.md` for detail. Module READMEs
    belong to U3. When G2 adds source, the README's Status paragraph and the `CHANGELOG.md` move
    with it.
  - The topology stays in `architecture.md`; the README holds only the module table.
- **Level 4 (boards):** none. The issue board is generated and no unit writes it.
- **Conditional edits after the first runs:** if assumption A2 fails, README's "The BOM keeps every
  artifact ... on one version" gains "for JVM consumers; `js` consumers are not aligned", and the
  Versioning bullet in `CONTRIBUTING.md` says the same. If A4 fails, "Gradle 9.9.4" becomes
  "Gradle 9.7.1" in `README.md`, `CONTRIBUTING.md` ("Running", "Floor") and `CHANGELOG.md`, with the
  statement that 9.7.1 carries twelve open Gradle advisories. If A5 fails, nothing changes here (the
  text never claims the two ABI tasks run in one invocation). If assumption A6 fails, nothing changes
  here: all four jobs already skip themselves on a documentation-only pull request.

---

## 9. Risks and edge cases

- **Documentation drifting from the build.** Commands, job names and task lists are repeated from
  U2, U4 and U5. Controls: the seams table (section 6) and D1 and D4 on the finished tree; this unit
  is built last for that reason. After merge, a changed task name is a change to `ci.yml`, the file here and
  the build together (architecture §8.2 states this for the task and job names).
- **The user-level `~/.gradle/gradle.properties` overriding `version`.** It outranks the
  repository's file. `CONTRIBUTING.md` says to keep only credentials there and that `-Pversion=`
  outranks both. A release run on a machine with a stray `version=` would publish the wrong
  version.
- **The protection is described before U7 applies it.** For the interval between the merge and
  the protection the file reads ahead of the repository's state. U7 applies the protection within
  seven days of a green run, the window the required-check names stay selectable.
- **Staleness of external anchors.** Links to the organisation's guide, its Versioning page, its
  Policy and its Design Manifesto could change; D3 checks them.
- **The fallback wrapper.** 9.7.1 carries twelve open Gradle advisories; 9.9.4 is the first public
  9.x release that fixes all twelve. The text names 9.7.1 only where assumption A4's fallback is applied,
  and the wrapper bump prompts a re-read of the wrapper lines (the M6 manual check of U4, run at
  every wrapper or plugin bump). No sibling repository is named.
- **The release text is untested until G7.** The first automatic release (`0.1.0`), its tag style
  and the signing configuration of a release-version build are settled at G7; G7 corrects the
  "Releasing" section from what it observes.
- **No breaking change, no wire or schema compatibility concern, no concurrency or performance
  concern, no cross-repository change.** Only `SpartanLaboratories/.github` and MyGameTools are
  read.

---

## 10. Version control

- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb` (the single pull request
  closes #3).
- The implementer commits nothing, and no unit is a commit of its own: the units are the stages and
  the order of building (architecture §10.2). Once U1 to U6 are built and their checks pass, the
  whole change set is committed as one commit; the planning documents of this folder, this plan
  among them, follow in a later commit, with the folder's generated board files (`dashboard.html`,
  `plan.json`, `plan.js`), which are no unit's files. The pull request is opened and merged by the
  landing; its description carries the gating record of every unit.
- **This unit:** built last, after U5 (the order is U1, U2, U3, U4a, U4b, U5, U6, each stage leaving
  the build green). It adds Markdown only, so it leaves the build green by construction. D1 and D7
  need a committed state and run after the change-set commit.
- No version bump; nothing is published.
- Deviations are recorded in `final-implementation.md`.

---

## 11. Interfaces with sibling units

**This unit expects:**

- From **U1** `build-definition`: `gradle.properties` with `group=io.github.spartanlaboratories` and
  `version=0.1.0-SNAPSHOT`; wrapper 9.9.4; the root `build.gradle.kts` `dokka {}` block writing
  `build/dokka/html/` and the root `plugins {}` hoist; the `.gitattributes` catch-all
  `* text=auto eol=lf`, which keeps `*.md` LF; the foojay resolver in
  `settings.gradle.kts`.
- From **U2** `build-logic-conventions`: the ids `spartangraphics.kmp-library`,
  `spartangraphics.jvm-library`, `spartangraphics.publishing`; the package
  `com.spartanlabs.graphics.build`; `-PtestSet` with the six set names (`SpartanBuild.TEST_SETS`,
  `TestSets.kt`) and the `gating` failure message that points to `CONTRIBUTING.md`, section
  "Test sets"; the tasks `updateKotlinAbi`, `checkKotlinAbi`, `verifyDokkaSourceSets`,
  `verifyBomCoverage`, `javadocJars`; the publishing convention configured with
  `publishToMavenCentral()` and `signAllPublications()`, which `publishAndReleaseToMavenCentral`
  uses.
- From **U3** `modules-and-bom`: the three module folders and READMEs; the Maven artifacts
  `graphics-core-jvm` and `graphics-core-js` in the BOM; the six "add a module" actions its module
  files exercise; the dump files at the paths listed in section 6.
- From **U4** `build-logic-tests`: the tasks `:build-logic:check`, `:build-logic:test`,
  `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest`; the e2e
  composite-consumer test `CompositeConsumerFloorTest` (Kotlin 2.1.20 on Gradle 9.0.0); the manual
  checks, whose outcomes go in the pull request's description beside this unit's D1 to D11.
- From **U5** `ci-and-release`: `ci.yml` jobs named `Build (windows-latest)`,
  `Compile (ubuntu-latest)`, `Compile (macos-latest)` and `build-logic (TestKit)` running the task
  lists of section 5.2; all four jobs skipping themselves on a pull request that changes only
  documentation (files under `docs/` and Markdown files), reporting success, and never skipping when
  change detection fails or is cancelled; actions pinned `checkout@v7`, `setup-java@v6`,
  `setup-gradle@v6`, `upload-artifact@v7`; no workflow-level path filter; no release workflow and no
  credential in `ci.yml`.
- From **U7** `main-protection`: the settings and the protection that `CONTRIBUTING.md` describes
  (protection with administrators included, merge commits only, head branches deleted on merge,
  merge-commit title and body from the pull request, read-only default workflow token), applied by
  its written procedures with each write read back; the escape hatch and later-change commands of
  its §7.2; and the outcomes of P1 to P4 that its proof pull request records.

**This unit provides:**

- To the gating sections of every plan: the definition ("the pre-commit run
  `./gradlew check :build-logic:test -PtestSet=component,deterministic` plus the plan's manual
  checks, outcomes in the pull request's description under a "Gating record" heading") and the uat
  set definition, in `CONTRIBUTING.md`, section "Test sets" (anchors `#test-sets`,
  `#the-gating-set-pre-commit-validation`, `#the-uat-set-user-acceptance`).
- To U2: the anchor the `gating` message cites (`CONTRIBUTING.md`, section "Test sets").
- To U3: the "Adding a module" section, which the module files' steps must match.
- To every later commit: the commit scopes (`gradle`, `build-logic`, `ci`, `docs`, none where a
  commit spans several areas, as G1's single change-set commit does).
- To U5 and U7: the job names, the documentation-only skip sentence and the escape-hatch commands,
  as the text they must keep equal.
- To G7: the "Releasing" section's statement of the automatic release, which G7 corrects from the
  first release.

---

## 12. Sequencing and follow-ups

- Build this unit after U5 (the order is U1, U2, U3, U4a, U4b, U5, U6). Its text rests on the
  other units' names, so D4 walks the seams table against their built files; the file contents in
  section 5 change only to match them.
- Follow-ups, not built here:
  - G2: update the README Status paragraph and add the CHANGELOG entry for the first declarations;
    note that the three dumps become non-empty.
  - G7, at the release that sets `version=0.1.0`: settle the tag style; replace the CHANGELOG
    `[Unreleased]` link with a `compare/<tag>...HEAD` link and add the `[0.1.0]` link; correct the
    "Releasing" section from what the first automatic release does, including how a release-version
    build is signed without keys in CI (architecture A10); make the README's consumption section
    describe Maven Central.
  - A docs-drift check that runs the commands in `CONTRIBUTING.md`'s table on a pull request, if the
    prose drifts more than twice. Not planned.
  - `SECURITY.md`: the organisation's Security section refers to one; the repository has none. A
    separate issue when one is wanted.

---

## 13. Considerations

None.
