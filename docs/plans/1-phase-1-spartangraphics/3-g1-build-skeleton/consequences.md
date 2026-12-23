# Consequences: G1, build skeleton

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton", stage 1 of Phase 1
  ([#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md). **Plans, in building order:**
  [`plan-build-definition.md`](plan-build-definition.md) (U1),
  [`plan-build-logic-conventions.md`](plan-build-logic-conventions.md) (U2),
  [`plan-modules-and-bom.md`](plan-modules-and-bom.md) (U3),
  [`plan-build-logic-tests.md`](plan-build-logic-tests.md) (U4a, U4b),
  [`plan-ci-and-release.md`](plan-ci-and-release.md) (U5),
  [`plan-repository-docs-and-rules.md`](plan-repository-docs-and-rules.md) (U6),
  [`plan-main-protection.md`](plan-main-protection.md) (U7, the procedures around the merge).
- **Status:** reconciled with the build: stages U1 to U6 are built, and U7 runs around the merge.
  What was built, its deviations from the plans and the measurements are in
  [`final-implementation.md`](final-implementation.md).

This document records what G1 does to its surroundings and leaves behind: what it publishes, what it
takes from other builds, what it touches, what it means for the later stages of Phase 1 and for
neighbouring repositories, the work it leaves, and the gaps the build leaves open.

---

## 1. Published artifacts

**None.** G1 moves no version: `version=0.1.0-SNAPSHOT` stays in `gradle.properties`, so nothing is
released, and the CHANGELOG entry sits under `## [Unreleased]`.

What G1 fixes for the first release, G7's `0.1.0`:

- **Coordinates:** `io.github.spartanlaboratories:graphics-core` (with the target publications
  `graphics-core-jvm` and `graphics-core-js`), `io.github.spartanlaboratories:graphics-desktop` and
  `io.github.spartanlaboratories:graphics-bom`, all on one version.
- **Published shape:** Gradle module metadata with `org.gradle.jvm.version: 21` and `kotlin-stdlib`
  `requires 2.2.0` on every JVM variant; the BOM as a `platform` that every library module's
  metadata and POM import; a Dokka javadoc jar and a sources jar per library module; signatures on
  every publication.
- **The release:** every version bump is released automatically from the merged default branch with
  `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub
  release from the CHANGELOG. Signing keys and Central Portal credentials never enter CI. The
  repository has no tags yet, so G7's release settles the tag style (architecture S11).

---

## 2. Adoption

**Nothing in this repository is refactored onto the new build.** `main` @ `6c71ecb` holds a one-line
`README.md`, the Apache-2.0 `LICENSE`, `.gitignore` and `docs/`: no build file, source or test uses a
mechanism G1 supersedes. The one existing file G1 changes materially is `.gitignore`, replaced by U1
because its `*.jar` rule would drop the wrapper jar and it ignores nothing under `build/` or `.gradle/`;
the replacement keeps every rule of its "IDE and editor files" section.

**Mechanisms G1 takes from the organisation's other builds, unchanged in their source:**

| Mechanism | Taken from | Shape here |
| --- | --- | --- |
| The root `plugins {}` hoist that puts Kotlin, Dokka and vanniktech in one classloader | MyGameTools (its `build.gradle.kts` and `docs/plans/40-umbrella-empty-sources-jar/plan.md`) | the same block, fed from the catalog's `[plugins]` aliases, with a `pluginManagement` `build-logic` instead of a top-level include |
| `build-logic` as a `kotlin-dsl` included build with precompiled convention plugins | MyGameTools `build-logic/` | three ids (`spartangraphics.kmp-library`, `.jvm-library`, `.publishing`) and typed helpers in `com.spartanlabs.graphics.build` |
| Package-filter test selection over `com.spartanlabs.testing.<set>.*`; the consumer floor; the KMP `TargetJvmVersion` attribute; the `mavenPublishing` block | GeneralTools `build.gradle.kts` (its multiplatform branch, not merged) | its `parseTestLevels` and `-PtestLevel` become `parseTestSets` in `TestSets.kt`, tested, and `-PtestSet`, with six selectable sets |
| The gating set as a process and a selective uat set | MyGameTools #133 | `CONTRIBUTING.md`, "Test sets"; no `testing.gating` package anywhere |
| A `CONTRIBUTING.md` that points to the organisation's coding rules and keeps only the repository's own facts | MyGameTools `CONTRIBUTING.md`, "Coding rules" | the rules are the organisation's Policy and Design Manifesto; the repository keeps no copy of them |

**Repositories that will adopt this build's shape.** SpartanUI's skeleton (split plan, Phase 2, its
U1: "Skeleton, same conventions") is the first; its own plan decides what it copies. Nothing in G1
requires a change in another repository.

---

## 3. Blast radius

### 3.1 Files

| Unit | Creates or changes |
| --- | --- |
| U1 | `gradle/wrapper/*`, `gradlew`, `gradlew.bat`, `settings.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`, root `build.gradle.kts`, `.gitignore` (replaced), `.gitattributes`, `.editorconfig` |
| U2 | `build-logic/` (settings, build script, three convention plugins, seven helper files); the `pluginManagement` block of `settings.gradle.kts` |
| U3 | `graphics-core/`, `graphics-desktop/`, `graphics-bom/` (scripts, READMEs, three empty ABI dumps); `kotlin-js-store/yarn.lock`; the `include(...)` line and the root `dokka(project(...))` entries |
| U4a, U4b | `build-logic/src/test/**` (17 classes, the harness, two probes); the test block of `build-logic/build.gradle.kts` |
| U5 | `.github/workflows/ci.yml` |
| U6 | root `README.md` (rewritten), `CONTRIBUTING.md`, `CHANGELOG.md` |
| U7 | GitHub settings; and, in the pull request after the merge, the record of the protection in `final-implementation.md` and three required checks instead of four in `CONTRIBUTING.md`, the comments of `ci.yml` and the documents of this folder |

There are no call sites: the repository holds no Kotlin source before or after G1.

### 3.2 GitHub state (U7)

- **Merging:** merge commits only, head branches deleted on merge, the merge commit's title and body
  taken from the pull request. A pull request's description therefore becomes its merge commit's body;
  G1's carries its gating record.
- **Workflow token:** read-only by default. The CI workflow declares `permissions:`; a future workflow
  that forgets to fails visibly instead of holding a write token.
- **Protection of `main`:** three required checks bound to the GitHub Actions app
  (`Build (windows-latest)`, `Compile (ubuntu-latest)`, `build-logic (TestKit)`), `strict`, a pull
  request with 0 approvals, conversations resolved, no force push or deletion, administrators
  included.
  - `Compile (macos-latest)` runs and does not block: GitHub does not always have a macOS machine
    free ([`final-implementation.md`](final-implementation.md#u7-repository-settings-and-protection)
    §2, U7). A pull request can therefore merge although it does not compile on macOS.
  - A later pull request that changes only documentation (files under `docs/` and Markdown files) has
    its four jobs skipped, and they report success; every other pull request runs all four jobs, the
    `windows-latest` TestKit job among them.
  - No one can push to `main` or merge past a pending check without the escape hatch in
    `CONTRIBUTING.md`, "CI and branch protection".
  - Renaming or adding a required CI job is a change to the protection's check list in the same pull
    request.

### 3.3 Consumers

- **None today.** Nothing is published until G7's `0.1.0`.
- **Composite consumers** (the game client from the split plan's C1, SpartanUI from its U1) include this
  build with Gradle 9.0.0 or newer on JDK 17 or newer, depend on the root coordinates, and must not name
  a project `SpartanGraphics` without renaming the include. `-PtestSet` given in their invocations
  reaches this build's test tasks. GeneralTools' multiplatform build selects its sets with
  `-PtestLevel`, so until it uses `-PtestSet` too, an invocation of a composite that includes both
  builds and selects sets in both passes both properties.
- **JVM consumers** compile with Kotlin 2.1.20 or newer (metadata 2.2, `kotlin-stdlib` 2.2.0) and run on
  Java 21 or newer, which resolution enforces. **`js` consumers** need Kotlin 2.4.
- **Maven consumers** (after G7) import `graphics-bom` and name `graphics-core-jvm`.

---

## 4. Sibling units: the later stages of Phase 1

G1 is the first stage of #1. What it leaves in place for G2 to G7, and what each of them takes up:

| Stage | What G1 means for it |
| --- | --- |
| G2 | M7, the `js` filter execution, runs with the first `commonTest` class; the first declarations make the dumps non-empty and add a page-level Dokka assertion, which also asserts each module page's source links and JDK documentation links (`jdkVersion` and `sourceLink` in `Docs.kt`); `reportUndocumented`, Dokka's module and package documentation from `includes` files, and the per-package options come with those declarations ([`plan-build-logic-conventions.md`](plan-build-logic-conventions.md#12-sequencing-and-follow-ups) §12, [`dokka-multi-module.md`](research/dokka-multi-module.md#8-gaps) §8); `com.gradleup.tapmoc`'s `checkDependencies()` is reconsidered at the first third-party `api` dependency (multiplatform GeneralTools 3.x); the README "Status" paragraph and the CHANGELOG |
| G4 | `graphics-test` and `assets-core` through the "add a module" path; the first `NON_PUBLIC_API_MARKERS` entry if a public-but-internal marker appears |
| G5 | the Linux GL job, a new plain job added to the protection's check list in the same pull request; `graphics-desktop`'s LWJGL dependency |
| G7 | the first version bump and so the first automatic release, which settles the tag style; A10, a release-version build without signing keys, run locally first; Dokka source links that point at a tag instead of `blob/main`; the CHANGELOG link references; `CONTRIBUTING.md`, "Releasing", corrected from the first release; the mixed-version BOM check becomes testable |

---

## 5. Neighbouring issues and documents

### 5.1 Other repositories

- **GeneralTools** ([GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7), the
  multiplatform move): its build selects test sets with `-PtestLevel`; this build uses `-PtestSet`.
  Renaming GeneralTools' property makes one property select sets across a composite of both builds.
  The wording fix to its `.gitattributes` comment (the ABI check compares line by line, not byte for
  byte) is recorded on
  [GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7#issuecomment-6306553293).
  G2 onward waits for multiplatform GeneralTools 3.x; G1 does not.
- **MyGameClient**, the game client (`GameGraphics`): it builds with this build included, on its own
  Gradle 9.0.0 wrapper and on this build's Gradle 9.9.4
  ([`final-implementation.md`](final-implementation.md#43-the-manual-checks) §4.3, M3 and M4). On
  Gradle 9.9.4 its own build prints deprecations, none from this repository. Two of their kinds fail in
  Gradle 10: the multi-string dependency notation of its `build.gradle.kts`, and the Usage attribute
  with a legacy value that its Kotlin Gradle plugin 2.1.20 declares. The third kind, the same plugin's
  calls of `Configuration.setVisible(boolean)`, is removed in Gradle 11. The client's build must change
  the first two before it can run on Gradle 10; none of the three concerns this build.

### 5.2 Older planning documents that differ from what G1 builds

Each is a candidate for a dated callout in that document; this change makes none.

| Document, section | Says | G1 builds |
| --- | --- | --- |
| Roadmap `docs/roadmap/vision-and-roadmap.md` §6, "Tests" | every module keeps the test sets, one set per package segment, with seven segments, `testing.gating` first | six segments; the gating set is the pre-commit process with no package (MyGameTools #133) |
| Roadmap §6, "Releases and SpartanUI" | releases go to Maven Central by hand, signed, through `com.vanniktech.maven.publish` | every version bump released automatically from the merged default branch, signed, through the same plugin |
| Roadmap §2.6 table | the uat set as "the game client, reference-device runs, human review", by hand | a selective `testing.uat` package, which does not contradict it; the stage that adds the first uat test reconciles the two |
| Split plan `docs/plans/spartan-libraries-split.md`, "Build conventions", "Coding rules" | `.aiassistant/rules` "is copied into each new repo, with the logging and testing rules adjusted", naming no source repository | no copy: `CONTRIBUTING.md` points to the organisation's Policy and Design Manifesto, as every other repository of the organisation does |
| Split plan, "Build conventions", "Branches" | `<type>/<pr-id>-<slug>`, for example `feature/g1-build-skeleton` | the organisation's `feature/<issue#>-<slug>`: `feature/3-g1-build-skeleton` |

---

## 6. Follow-ups

### 6.1 Settled by G1's own first runs

The assumptions G1's own runs settle, each with its outcome; the measurements are in
[`final-implementation.md`](final-implementation.md#4-measurements) §4.

Settled on the local runs. Each holds, so no fallback is taken:

- A2, the BOM reaching `js` (U3 C8): `PublishedMetadataTest` finds `graphics-bom` on the `js` compile
  classpath of `graphics-core` and as a platform of every published library variant with
  dependencies, so the platform line stays in `commonMain`;
- A3, Dokka 2.3.1 on empty source sets (U3 C10): Dokka documents every source set of both library
  modules, `webMain` among them, with no warning;
- A4, Gradle 9.9.4 with the plugins (U1 B6, B9): no deprecation (B9, M6), so the wrapper stays on
  9.9.4 and the 9.7.1 fallback is not taken;
- A5, `mustRunAfter` (U3 C4): `AbiGuardTest` runs `updateKotlinAbi` and `checkKotlinAbi` in one
  invocation;
- A8, the Gradle 9.0.0 floor of a composite consumer: `build-logic` assembles on Gradle 9.0.0 (M2),
  and the consumer of `CompositeConsumerFloorTest` and the game client (M3) build on it;
- A9 on the local runs (U3 C11): the task list of the compile jobs,
  `assemble testClasses jvmTestClasses jsTestClasses`, runs neither `kotlinNodeJsSetup` nor
  `kotlinNpmInstall` (M8);
- U4's T1 to T10: T1 to T6, T9 and T10 hold. T7 holds on this host's checkout path of 40
  characters; W7 reads the runner's. For T8 the local runs are the measurements, and what they
  found that the plan did not give is in [`final-implementation.md`](final-implementation.md#2-deviations)
  §2, U4a and U4b;
- U5's W3 and W4: `gradlew` is committed `100755` and LF (B2, B3), and the root runs
  `:build-logic:check` and the three heavy test tasks by path.

Settled on CI's first runs, the pull request's and the first `push` run on `main`
([`final-implementation.md`](final-implementation.md#44-the-runs-on-github) §4.4):

- A6, the TestKit job's duration: about 8 minutes, within the 15 that would move the heavy suite;
- A9 on the compile jobs: neither sets up Node.js, so the task list stays;
- W1: `./gradlew` runs in PowerShell on `windows-latest`;
- W2: the two Windows jobs compute the same cache key, and neither saves an entry, for another
  reason: the Gradle daemon still holds its lock files
  ([#15](https://github.com/SpartanLaboratories/SpartanGraphics/issues/15)). What the shared key
  does shows once that is fixed;
- W7: the TestKit suites and `kotlinNpmInstall` pass on the runner's checkout path;
- W6, the line ends of the Windows checkout, was not read; nothing depends on it.

Settled by the procedures around the merge:

- A7, the protection payload: GitHub takes `checks` with an explicit `app_id` and no `contexts`.

### 6.2 After the merge

- The protection is applied, and the pull request that proves it, with `Refs #3`, closes nothing and
  records it in
  [`final-implementation.md`](final-implementation.md#45-the-settings-and-the-protection-of-main)
  §4.5.
- Open, to be read when it occurs:
  - the four jobs skipped on a documentation-only pull request, with the required checks reporting
    success (U5 §7.1 item 9), on the first pull request that changes only documentation;
  - no `:build-logic` test task `FROM-CACHE` in a Windows job that restored its cache (U5 §7.1 item
    6), once [#15](https://github.com/SpartanLaboratories/SpartanGraphics/issues/15) is fixed.

### 6.3 Later

| When | Follow-up |
| --- | --- |
| Every wrapper or plugin bump | M6 (`./gradlew build --warning-mode all --no-configuration-cache --rerun-tasks`); the message fragments U4's tests assert, the hoist's two measured failures among them (architecture A1: vanniktech's "not able to access Kotlin plugin classes" and Dokka's warning, pinned by `DokkaSourceSetGuardTest` and `ConfigurationCacheTest`, re-measured with M1 when either changes); `kotlinUpgradeYarnLock` on a Kotlin Gradle plugin bump |
| When GitHub has macOS machines reliably again, or a job proves something only macOS can | `Compile (macos-latest)` becomes a required check (`CONTRIBUTING.md`, "Later changes") |
| If the TestKit job exceeds about 15 minutes | the heavy suite moves off the pull-request path |
| GeneralTools' multiplatform build | `-PtestSet` in place of `-PtestLevel`, so one property selects sets across a composite of both builds |
| First uat test | whether `check` runs `testing.uat` or a separate pre-release task does (MyGameTools #133 proposes the latter for its own build) |
| Android phase | AGP 9.4 needs Gradle 9.6.0 or newer, which 9.9.4 meets; KGP 2.4.21 documents AGP only to 9.3.1; the `spartangraphics.android-library` convention and its `withPlugin` branch |
| KGP 2.5.20 | Isolated Projects, once the `js` target supports it (KT-80311) |
| A second maintainer | one required approval; reconsider `enforce_admins` |
| Any time, not planned | Node.js and Yarn caching on CI; a `compileAll` lifecycle task for the compile jobs; a convention for unpublished modules (reference scenes, benchmarks, samples); a test that compares `ci.yml`'s job names with `CONTRIBUTING.md`; a `SECURITY.md`, which the organisation's guide refers to |

---

## 7. Known gaps

What the build leaves open.

- Behaviours of `build-logic` that no automated test asserts: the module footer text (checked by eye in
  manual step M9), the POM block and signing configuration (U2's gating check U2-5; signing needs keys
  the repository never holds), the publishing-kind failure of `spartangraphics.publishing` (U2-6), and
  its `publishToMavenCentral()` call, whose first run is G7's release (A10).
- Dokka's `jdkVersion` and `sourceLink` settings (`configureDokka()` in `Docs.kt`) have no test or manual
  check: with no declaration, the module pages hold no source or JDK link to read. G2's page-level Dokka
  assertion covers them (§4).
- The multiplatform consumer `README.md` documents (`graphics-core` declared in `commonMain` with an
  explicit version) has no test. `CompositeConsumerFloorTest` builds the JVM consumer `README.md`
  documents: the BOM platform and `graphics-desktop`.
- No required check proves that the build compiles on macOS; `Compile (macos-latest)` shows it when
  GitHub has a machine. When it has none, GitHub marks the whole run as failed, so the CI badge of
  `README.md` reads "failing" although every required check on `main` is green.
- The rule that changes to `main` arrive by pull request is set and read back, but no test has shown it
  refusing a push on its own: the direct push that was tried was refused for its pending checks
  ([`final-implementation.md`](final-implementation.md#45-the-settings-and-the-protection-of-main)
  §4.5).
- The escape hatch (removing and restoring administrator enforcement, `DELETE` then
  `POST .../protection/enforce_admins`) is not exercised against the live repository; its commands are
  taken from GitHub's REST reference and are documented in `CONTRIBUTING.md`.
- Dokka source links point at `blob/main` and drift after a release; a tag-based `remoteUrl` for
  non-snapshot versions is G7's.
- No automated check compares the commands and names that `README.md` and `CONTRIBUTING.md` document
  with the build; U6's gating checks D1 and D4 compare them by hand, and the prose can drift between
  runs of them.
- No `SECURITY.md` exists in the repository, though the organisation's Security section points to one.
