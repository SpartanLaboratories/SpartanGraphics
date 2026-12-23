# G1 build skeleton: architecture

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton", the first stage of Phase 1
  ([#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1), "Phase 1: SpartanGraphics (tracking)").
- **Designs:** the build, verification, publishing and governance skeleton that every later stage
  of the roadmap adds modules and code to: what systems the skeleton is made of, what each owns,
  how they fit together and with the adjacent repositories, and how the work splits into
  plannable units.
- **Status:** design; the seven unit plans in this folder implement it (§10).
- **Related documents:**
  - [`research/README.md`](research/README.md): the research questions, the verification of
    every load-bearing claim, and the topic summary this design rests on. The seven findings
    files beside it hold the detail and the snippets; this document references them and does not
    restate them.
  - [`consequences.md`](consequences.md): what G1 does to its surroundings and leaves behind,
    including the known gaps.
  - `docs/roadmap/vision-and-roadmap.md`: the target architecture (§2), Phase 1 (§3), and the
    constants across all phases (§6).
  - `docs/plans/spartan-libraries-split.md`, "Build conventions" and "Phase 1: SpartanGraphics":
    the baseline the roadmap extends.
  - The organisation's working agreement, `CONTRIBUTING.md` in
    [SpartanLaboratories/.github](https://github.com/SpartanLaboratories/.github).
- **Citations:** documents by section, code by symbol, never by line number. Research findings
  are cited as `<file>.md §n`.

---

## 1. Requirements

G1 delivers a build with no Kotlin source that already behaves, in every respect a later stage
depends on, like the finished library build. Each requirement below carries its acceptance
criterion.

**Modules and identity**

- R1. Three Gradle projects: `graphics-core` (Kotlin Multiplatform, targets `jvm()` and
  `js { nodejs() }`, default hierarchy template, no `browser()`, no `wasmJs`), `graphics-desktop`
  (`kotlin("jvm")` with `java-library`, `api(graphics-core)`) and `graphics-bom` (`java-platform`).
  Neither library module holds Kotlin source. *Accepted when* `./gradlew build` is green with
  empty `src/` trees.
- R2. Folder name = Gradle project name = artifactId, under group `io.github.spartanlaboratories`;
  packages `com.spartanlabs.*`. *Accepted when* a consumer's `includeBuild("../SpartanGraphics")`
  substitutes `io.github.spartanlaboratories:graphics-desktop` with no substitution rule.
- R3. One shared version, `0.1.0-SNAPSHOT`, in one place, carried by every artifact including the
  BOM. *Accepted when* changing that one line changes every publication's version.
- R4. No LWJGL, GeneralTools, kotlinx.coroutines or `graphics-gl` in the build.

**Toolchain and floor**

- R5. Gradle wrapper 9.9.4, `-bin`, with its published `distributionSha256Sum` (§2). *Accepted
  when* CI's wrapper validation passes and the build runs on it.
- R6. A version catalog `gradle/libs.versions.toml` holding every version the build uses, and
  only those; a private `build-logic` included build with convention plugins for a KMP library
  module, a JVM library module and publishing.
- R7. Kotlin Gradle plugin 2.4.21; consumer floor `languageVersion`/`apiVersion` 2.2 with a
  JVM and common `kotlin-stdlib` requirement of 2.2.0; web klibs follow the compiler. JDK 21
  toolchain, JVM 21 bytecode, `TargetJvmVersion` 21 declared on the KMP `jvm` publication.
  *Accepted when* the generated module metadata carries `org.gradle.jvm.version: 21` and
  `kotlin-stdlib` `requires 2.2.0` on every JVM variant (`toolchain-versions-and-pins.md` §6.5).
- R8. The composite-consumer floor is Gradle 9.0.0, stated in `CONTRIBUTING.md` and proved by an
  e2e test, `CompositeConsumerFloorTest`, in which a Kotlin 2.1.20 consumer on Gradle 9.0.0
  includes a copy of this build.

**Public-API guard and documentation**

- R9. Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation on both library
  modules from the first commit; three zero-byte reference dumps committed; `check` fails on an
  unrecorded public-API change on every operating system. The BOM has no dump.
- R10. Dokka builds every library module's javadoc jar; the root aggregates one HTML site with
  Dokka's default theme and a footer naming Spartan Laboratories; CI builds the site; there is no
  GitHub Pages site. A module with no source does not fail the build, and a module whose Dokka
  cannot see the Kotlin plugin does.

**Tests**

- R11. **The gating set is a process, not a package.** It is the pre-commit run plus each plan's
  manual checks, with the outcomes recorded in the pull request's description (the gating
  record). Gating checks are temporary by definition, so there is no `testing.gating` folder.
  - Persistent tests live in `com.spartanlabs.testing.<set>.<production package>` with six set
    segments: `component`, `integration`, `deterministic`, `e2e`, `nonfunctional` and `uat`. The
    uat set is used selectively, for systems a downstream developer using the library sees
    directly: public authoring APIs, installable systems and lookup `Result`s.
  - `-PtestSet=<set>[,<set>]` takes those six names and filters every test task. Unset, `check`
    runs every set.
  - `kotlin.test` in common code; JUnit Jupiter 5.14.4 and MockK only in JVM-only tests; logback
    as the JVM test backend. Logging goes through kotlin-logging (slf4j on the JVM).
- R12. The build logic is itself tested.
  - **gating:** the pre-commit run, whose `check` holds the real-build guards, plus G1's manual
    checks.
  - **component:** `ProjectBuilder` tests of the task classes and helpers whose subject is in
    memory.
  - **integration:** the repository-contract test and the BOM coverage task's test, which read
    files, and TestKit tests against a mutated copy of the real build.
  - **deterministic:** pure-function tests.
  - **e2e:** the Gradle 9.0.0 consumer test.
  - **nonfunctional:** a configuration-cache store-and-reuse test.
  - **No uat test:** G1 ships no public API and nothing a downstream developer uses directly.

  The build-logic test tasks are never served from the build cache.

**Publishing, CI, release and governance**

- R13. `com.vanniktech.maven.publish` 0.37.0 to the Central Portal with signing, shaped like
  GeneralTools' `mavenPublishing` block. Every version bump is released automatically from the
  merged default branch with `publishAndReleaseToMavenCentral`, then tagged in the repository's
  existing style and given a GitHub release from the CHANGELOG. Signing keys and Central Portal
  credentials never enter CI, and nothing publishes from CI. G1 moves no version and releases
  nothing; the first release is G7's `0.1.0`, whose tag style is settled then (the repository has
  no tags yet).
- R14. GitHub Actions on Temurin JDK 21: `Build (windows-latest)` runs the full build and every
  non-GL test; `Compile (ubuntu-latest)` and `Compile (macos-latest)` compile; `build-logic
  (TestKit)` on `windows-latest` runs the nested suites. All but `Compile (macos-latest)` are
  required checks. A pull request that changes only documentation (files under `docs/` and Markdown
  files) skips the four jobs, which then report success; any other change runs all four. Actions
  are pinned by major tag. There is no release workflow.
- R15. `main` is protected by classic branch protection: `Build (windows-latest)`,
  `Compile (ubuntu-latest)` and `build-logic (TestKit)` as required checks bound to the GitHub
  Actions app, `strict`, a pull request with 0 approvals, conversations resolved, force pushes and
  deletion blocked, administrators included. Beside it: merge commits only, head branches deleted on
  merge, merge-commit title and body from the pull request, and a read-only default workflow token.
  The repository settings and the protection are applied by written procedures that read every write
  back from GitHub before the next step: the settings after the G1 pull request's first green run
  and before its merge, the protection after the merge.

**Repository files**

- R16. `.gitignore` (the `*.jar` rule no longer drops the wrapper jar), `.gitattributes`,
  `.editorconfig`, `CONTRIBUTING.md` supplementing the organisation's baseline and pointing to its
  coding rules (its Policy and Design Manifesto), `CHANGELOG.md` with `[Unreleased]`, a README per
  module, and the root README. No copy of the coding rules in the repository (no
  `.aiassistant/rules/`), no `dependabot.yml`, no `CODEOWNERS`.

---

## 2. Current state

**Baseline.** `main` @ `6c71ecb`. The repository holds `README.md` (one heading), the Apache-2.0
`LICENSE`, `.gitignore`, and under `docs/` the roadmap with its research, the split plan, the
Phase 1 folder with a superseded architecture draft, and this issue's `research/`, which reached
`main` through its own documentation pull request, #11 (`Refs #3`). No source, test or build file
exists. `feature/3-g1-build-skeleton` is cut from `6c71ecb`. `main` has since moved to `d90f9e4`
(#13), which rewords roadmap documents and touches no file of this change.

**Repository facts** (checked against the code and the GitHub API):

- `.gitignore` is GitHub's Java template plus an "IDE and editor files" section (`72a2d6b`, merged
  in #11). It ignores `*.jar`, which would drop `gradle/wrapper/gradle-wrapper.jar`, and
  `.kotlin/`, and nothing under `build/` or `.gradle/`; it ends with a newline.
- `main` has no branch protection and no ruleset. All three merge methods are enabled,
  `delete_branch_on_merge` is off, `default_workflow_permissions` is `write`, and the repository
  is public.

**Verified outside-world facts the design rests on** (research README "Verification results" and
"Currency"; every version and advisory re-read at its source on 2026-11-21, and the Gradle and Dokka
releases, their checksums and the Gradle advisories again on 2026-12-22):

| Fact | Where established |
| --- | --- |
| Gradle 9.9.4 (2026-12-10) is the current release; its `-bin` checksum is `b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b` and its wrapper JAR checksum `621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8`, the same JAR as 9.9.2 and 9.9.3 | [services.gradle.org/versions/current](https://services.gradle.org/versions/current); the `distributions/gradle-9.9.4-*.sha256` files; [gradle.org/release-checksums](https://gradle.org/release-checksums/) |
| Twelve published Gradle advisories affect 9.x releases before 9.9.4: three of 2026-10-07 (GHSA-mvvg-497x-hmj8, GHSA-xwqc-3h47-hg64, GHSA-j5m7-59rp-24f5, high), fixed in 9.8.1; three of 2026-11-10 (GHSA-3cfg-jpcr-gfp3, critical, catalog values run as code in generated accessors; GHSA-gqrr-4j89-5267 and GHSA-pcp8-98xm-c6pr, high), fixed in 9.9.1; four of 2026-11-19 (GHSA-99wf-vhq9-wm2x, GHSA-7f7r-77ff-fr6f, GHSA-4mf6-7pm2-6wm8, GHSA-35pj-rg5r-8rpv, high), fixed in 9.9.2; two of 2026-12-10 (GHSA-586q-8676-p43g, critical, a plugin descriptor's `implementation-class` written unescaped into the generated accessors of precompiled script plugins; GHSA-882j-w269-vr32, high, `includeModule` matching as a regular expression), fixed in 9.9.4. 9.9.4 is the first public 9.x release that fixes all twelve; other 9.x patch releases are available only through Gradle's paid Security Subscription. The fallback 9.7.1 (checksum `acd53f1e…d20a`) carries all twelve. On 9.7.1 this build's exposure to eleven of them is low: it imports no published catalog, declares no SFTP repository, uses no dependency verification, uses no `includeModule`, sets the TestKit directory and runs TestKit under Gradle's `Test` task, and its CI runners are single-user. GHSA-586q-8676-p43g reaches it: `build-logic` holds precompiled script plugins and has third-party jars (the Kotlin, Dokka and vanniktech plugins and what they bring) on its compile classpath, and the advisory puts every such build at risk | [gradle/gradle security advisories](https://github.com/gradle/gradle/security/advisories), each advisory's Patches table |
| Gradle 9.9 embeds Kotlin 2.4.21, and `kotlin-dsl` compiles build logic at language and API version 2.2 on every Gradle 9.0 to 9.9. The `wrapper` task fails when `gradle-wrapper.properties` holds `distributionSha256Sum` and the task is given none, so a `wrapper` run that changes the version passes that version's sum | Gradle's compatibility table and wrapper guide at `v9.9.4`; `build-logic-and-version-catalog.md` F1 |
| The Kotlin Gradle plugin 2.4.21's documented Gradle range ends at 9.7.0, so 9.9.4 is two minors past it; newer Gradle is permitted with possible deprecation warnings and the plugin checks only a minimum. Dokka 2.3.0 prints one deprecation on Gradle 9.8 and later (`Configuration.setVisible`); Dokka 2.3.1 (2026-12-08) no longer sets `Configuration.isVisible` on Gradle 9 (Kotlin/dokka#4601), and with it this build prints no deprecation on Gradle 9.9.2 (measured 2026-12-22, `help --warning-mode all`). vanniktech's own development branch builds on 9.9.2 with KGP 2.4.21 and Dokka 2.3.0 (`4530ec6c`, 2026-11-20) | [kotlinlang.org, Gradle compatibility](https://kotlinlang.org/docs/gradle-configure-project.html); `toolchain-versions-and-pins.md` F1, F2; [Dokka 2.3.1 release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.1); Dokka's `gradleUtils.kt` at `v2.3.1` |
| Latest stable releases: Dokka 2.3.1 (it keeps 2.3.0's FreeMarker 2.3.35, where 2.2.0 shipped 2.3.32 with the critical CVE-2026-84939, and raises Jackson from 2.22.2 to 2.22.4, which resolves CVE-2026-110879; 2.3.0 removed K1 analysis, which this build never enables, and the V2 plugin still applies silently under `pluginMode=V2Enabled`), vanniktech 0.37.0, foojay resolver 1.0.0, kotlin-logging 8.0.7, `slf4j-api` 2.0.20, logback 1.6.8 (it depends on slf4j 2.0.19, so 2.0.20 wins), MockK 1.14.12, JUnit 5.14.4 (the newest 5.x release, the line `kotlin-test-junit5` 2.4.21 is tested against) | Maven Central and Plugin Portal metadata (`dokka-base` 2.3.1's POM); [Dokka 2.3.1 release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.1); `toolchain-versions-and-pins.md` §6.2, F10 |
| vanniktech 0.37.0's minimum Gradle is 9.0.0, enforced through `org.gradle.plugin.api-version`; every jar on `build-logic`'s compile classpath carries Kotlin class metadata 2.2.0 or lower, so Gradle 9.0.0's embedded Kotlin 2.2.0 can compile it | `toolchain-versions-and-pins.md` F5 |
| `pluginManagement { includeBuild }` makes a plugin build that offers no dependency substitutions; a root `plugins {}` block with `apply false` puts a plugin in the classloader every subproject shares; Dokka cannot load `KotlinBasePlugin` from a sibling classloader and renders an empty site | `build-logic-and-version-catalog.md` F3, F4; MyGameTools `build.gradle.kts` (the comment on its `plugins` block) and `settings.gradle.kts` |
| The root hoist, measured on this build (Gradle 9.9.2, Dokka 2.3.0; the messages the negative controls pin held again with Dokka 2.3.1 on Gradle 9.9.2 on 2026-12-22, and are measured again on 9.9.4 before the merge): without its two Kotlin aliases, configuration fails at the first library module, where vanniktech's `MavenPublishBasePlugin` cannot access the Kotlin plugin classes, before Dokka is configured, and with the configuration cache it fails the same way on every run. Without the Kotlin and vanniktech aliases, configuration succeeds, Dokka warns that it could not load `KotlinBasePlugin` and documents no source set, and `verifyDokkaSourceSets` fails; on a run that reuses a configuration-cache entry Dokka prints no warning and the guard fails again. Without the Dokka line the root script does not compile. Without the vanniktech alias alone, or one of the two Kotlin aliases, the build stays green | `plan-build-logic-tests.md` §2, "The root hoist, measured on this build" (commands and outputs) |
| The 2.4 `abiValidation` DSL: one extension on `KotlinBaseExtension` for both module kinds; the check compares line by line; an empty module needs and accepts empty committed references; `checkKotlinAbi` and `updateKotlinAbi` in one invocation need `mustRunAfter` | `abi-validation-across-modules.md` F1, F2, F4, F5 |
| Dokka registers a documented source set per Kotlin source set when it can see the Kotlin plugin, and none otherwise; with Kotlin visible and no declarations it exits "Nothing to document" and the task succeeds; the lifecycle task `dokkaGenerate` has no outputs and yields an empty jar; Dokka's Javadoc format does not support KMP | `dokka-multi-module.md` F2–F5 |
| A project constraint on a KMP project yields the root coordinate only; Maven consumers and Gradle's POMs name `graphics-core-jvm`; a `java-platform` with `api(platform(...))` from each module is Gradle's documented alignment shape and has no cycle; `enforcedPlatform` and `strictly` leak to consumers | `kmp-bom-alignment.md` F1–F3, F6 |
| TestKit's `withPluginClasspath()` loads every injected plugin into one classloader, so the hoist cannot be tested through it; `Test` is a `@CacheableTask`; Node.js lands under the Gradle user home | `testing-build-logic.md` F2, F4; `ci-release-and-branch-protection.md` F16 |
| A required-check name is the job's `name`; path-filtered workflows leave required checks pending, while a job skipped by its own condition reports success; admins are exempt from classic protection unless `enforce_admins`; the GitHub Actions app id is 15368; current actions: `checkout` v7.0.1, `setup-java` v6.3.0 (its Java problem matcher is off unless `problem-matcher: true`; it matches javac and Maven output, which this build does not produce), `gradle/actions` v6.4.1 (it fixes GHSA-chpw-2mqm-95cc in the dependency-graph `download-and-submit` mode, which this build does not use), `upload-artifact` v7.0.2; each major tag resolves to its latest release | `ci-release-and-branch-protection.md` F1–F3, F5, F7, §6.8; each action's latest release and major tag, read on 2026-11-21 |
| KGP 2.4.21's `js` target blocks Gradle's Isolated Projects (KT-80311, planned for 2.5.20); AGP 9.4 needs Gradle 9.6.0 or newer | research README "Currency"; `docs/roadmap/research/android-build-and-platform-floors.md` §6 |
| The game client builds with `kotlin("jvm")` 2.1.20 and `jvmToolchain(23)`, on a Gradle wrapper inside the composite-consumer floor | research README "Verification results" |
| Gradle 9 does not run a build whose included project has no directory ("Starting with version 9.0.0, Gradle will not run builds if a project directory is missing or read-only") | Gradle `upgrading_version_8.adoc` at `v9.8.2`, "Including projects without an existing directory" |

**Precedents this design follows.**

- MyGameTools: `build-logic` as a `kotlin-dsl` included build with precompiled script plugins
  (`gametools.kotlin-library`, `gametools.published-library`); the root `plugins {}` hoist that
  makes module Dokka render (its `build.gradle.kts` `plugins` block and
  `docs/plans/40-umbrella-empty-sources-jar/plan.md` §1.2); `JavadocJar.Dokka("dokkaGeneratePublicationHtml")`;
  TestKit tests kept off `test` through a separate `integrationTest` task; the CI job name
  `build-logic (TestKit)`; a `CONTRIBUTING.md` whose "Coding rules" section points to the
  organisation's Policy and Design Manifesto and keeps only the repository's own facts.
- GeneralTools (`build.gradle.kts` on `feat/issue-7-kotlin-multiplatform`, not merged):
  `languageFloor`, `stdlibFloor` and the `TargetJvmVersion` attribute; `explicitApi()` with
  `abiValidation()`; the package-filter test selection over `com.spartanlabs.testing.<set>.*`
  (its `parseTestLevels` and `-PtestLevel`, which this build names `parseTestSets` and
  `-PtestSet`); the `mavenPublishing` block with `publishToMavenCentral()`,
  `signAllPublications()` and the POM.

---

## 3. Assumptions

Each is an inference the research could not execute. The first local runs and the first
pull-request run settle them; each has its fallback.

| Assumption | If false |
| --- | --- |
| A1. The root hoist's two measured failures (§2) stay the same across plugin bumps: without the Kotlin aliases vanniktech's publish plugin fails configuration with its own message; without them and the vanniktech alias Dokka warns and documents nothing | A bump that changes either turns `DokkaSourceSetGuardTest`'s negative controls or `ConfigurationCacheTest`'s reused-entry run red; M1 is taken again and the controls pin what it shows. The hoist stays: each line keeps its plugin in the one classloader that vanniktech's and Dokka's own messages prescribe |
| A2. The `commonMain` platform dependency on `graphics-bom` reaches the `js` resolution and the published `-js` module | The line moves to `jvmMain`; `js` consumers are unaligned and `CONTRIBUTING.md` records it |
| A3. Dokka 2.3.1's embedded Kotlin analysis accepts empty `commonMain`, `jvmMain`, `jsMain` and `main` source sets | Source sets with no Kotlin file are suppressed until the first declaration, and the guard reads registered names instead of documented ones for that interval |
| A4. Gradle 9.9.4 runs KGP 2.4.21, Dokka 2.3.1 and vanniktech 0.37.0 with no deprecation warning | The wrapper falls back to 9.7.1, inside KGP's documented range: two lines of `gradle-wrapper.properties` (`distributionUrl`, `distributionSha256Sum`) and nothing else. 9.7.1 carries the twelve open advisories of §2, so it is used only while the incompatibility lasts |
| A5. `mustRunAfter(updateTaskProvider)` lets `updateKotlinAbi checkKotlinAbi` run in one invocation | The line is dropped and `CONTRIBUTING.md` prescribes two invocations |
| A6. The `build-logic (TestKit)` job finishes in about 15 minutes or less on `windows-latest` | Documentation-only pull requests already skip it (S10); a code pull request waits for it, and moving the heavy suite off the pull-request path is a follow-up (`consequences.md`) |
| A7. The protection API accepts `checks` with `app_id` and no `contexts` | Retry with `"contexts": []`; the order of operations already runs CI before the protection is applied |
| A8. `build-logic` compiles and its plugins apply under Gradle 9.0.0 through a consumer's composite (the static classpath analysis holds; the runtime half is untested) | The floor becomes the wrapper line, recorded in `CONTRIBUTING.md`; no `-Xskip-metadata-version-check` enters a build meant to be a model |
| A9. `assemble` and the test-class tasks on the compile jobs do not pull Node.js and Yarn | Seconds of cost, not correctness; the compile task list can be narrowed to the compile tasks |
| A10. A build with `version=0.1.0` and no signing keys still passes `build` (signing applies to publication tasks only) | G7's version-bump pull request cannot pass CI, which never holds the keys; signing is then made conditional on the keys being present, in S9, before G7. Checked once locally before G7 |

---

## 4. Non-goals

- No Kotlin source, no basic types, no `Camera`, no contracts: those are G2 to G6.
- No `graphics-gl`, `graphics-test`, `assets-core`, `audio-*`, Android or web module; no Android
  convention plugin. The "add a module" and "add a module kind" paths (§8) exist for them.
- No LWJGL, GeneralTools, kotlinx.coroutines or any third-party `api` dependency; no
  `com.gradleup.tapmoc` dependency check (reconsidered when the first third-party `api`
  dependency arrives at G2).
- No GitHub Pages site, no Dokka theme, logo or stylesheet.
- No publishing from CI, no registry credential in CI, no release workflow, no release of
  `0.1.0` (G7).
- No `dependabot.yml`, no `CODEOWNERS`, no SHA-pinning requirement, no build scans, no
  Develocity.
- No Isolated Projects requirement: KGP's `js` target blocks it; this build adds no violation
  of its own.
- No per-set Gradle test tasks in the library modules (MyGameTools' style) and no JUnit tags
  (WebTools' style): sets are selected by package filter.
- No change to any sibling repository.

---

## 5. System inventory

Thirteen systems. Each has one responsibility. "Placement" names the folder or file that owns it;
several systems live inside `build-logic`, because that is where typed, testable build code
belongs in this build.

### S1. Build definition

- **Responsibility:** declares what the build is made of and loads every plugin exactly once.
- **Placement:** `settings.gradle.kts`, `build.gradle.kts` (root), `gradle.properties`,
  `gradle/libs.versions.toml`, `gradle/wrapper/`.
- **Owns:** the wrapper (9.9.4, `-bin`, checksum); the project list `include("graphics-bom",
  "graphics-core", "graphics-desktop")` and `rootProject.name = "SpartanGraphics"`;
  `pluginManagement { includeBuild("build-logic") }`; the foojay toolchain resolver (the one
  version outside the catalog, because settings plugins cannot read it); `mavenCentral()`; the
  project identity `group` and `version` in `gradle.properties`, which Gradle assigns to every
  project before any script runs; the runtime flags (configuration cache, parallel, build cache,
  the daemon heap `org.gradle.jvmargs`, `kotlin.code.style`, Dokka `pluginMode=V2Enabled`); the
  catalog, whose `[versions]`,
  `[libraries]` and `[plugins]` are the single source of every version; and the **root hoist**,
  the root `plugins {}` block that applies the Kotlin multiplatform, Kotlin JVM and vanniktech
  aliases with `apply false` and Dokka applied, from the same four catalog aliases
  `build-logic` consumes (`build-logic-and-version-catalog.md` §6.2–§6.5).
- **Does not own:** any module configuration (S2), the Dokka aggregate's module list (S4, though
  it is written in the root file), any version named outside the catalog other than foojay's.

### S2. Convention layer

- **Responsibility:** turns a module's one-line plugin application into a fully configured,
  publishable library project, with every shared value read from one place.
- **Placement:** `build-logic/` (its `settings.gradle.kts` importing `../gradle/libs.versions.toml`,
  its `build.gradle.kts` with `kotlin-dsl` and the four plugin-marker dependencies derived from
  the catalog aliases), `build-logic/src/main/kotlin/`.
- **Owns:**
  - Three precompiled script plugins, the only ids a module script names:
    `spartangraphics.kmp-library` (Kotlin multiplatform, `jvm()` + `js { nodejs() }`, the
    source-set dependency sets), `spartangraphics.jvm-library` (`java-library` + Kotlin JVM, the
    configuration dependency sets) and `spartangraphics.publishing` (S9's publishing shape; both
    library conventions apply it, and the BOM applies it directly).
  - Typed helpers in package `com.spartanlabs.graphics.build`, one file per concern:
    `Catalog.kt` (the one place a catalog alias is a string: `Project.catalog`,
    `VersionCatalog.version`, `.library`, `.kotlinFloor()`), `SpartanBuild.kt` (policy that is not
    an artifact: `JVM_LEVEL`, `JVM_TARGET`, `TEST_SETS`, `NON_PUBLIC_API_MARKERS`, the BOM project
    path, `DOKKA_FOOTER`), `Floor.kt` (`applyFloor` for `languageVersion`/`apiVersion`, `applyJvmShape` for
    `jvmTarget` and `jvmDefault = ENABLE`). The floor's language level is derived from the catalog's
    `kotlin-floor = "2.2.0"`, so the stdlib pin and the language level cannot drift apart.
  - The consumer floor as published: `api(kotlin-stdlib:2.2.0)` in `commonMain` and in `api`;
    `jsMain` `api(kotlin-stdlib:$coreLibrariesVersion)`; `jvmToolchain(21)` with explicit
    `jvmTarget`; the `TargetJvmVersion` attribute on the KMP `jvm` target
    (`toolchain-versions-and-pins.md` §6.3).
  - The logging and test dependency sets: kotlin-logging as `implementation` in common/main code,
    `slf4j-api` on the JVM, `kotlin("test")` in common tests, `junit-bom` + Jupiter +
    `junit-platform-launcher` + MockK + logback in JVM-only tests; `useJUnitPlatform()`.
- **Does not own:** the policy the helper systems below implement (it calls them:
  `guardPublicApi()`, `configureTestSets()`, `api(platform(graphics-bom))`), any module's POM
  name or description, any dependency between library modules.

### S3. Public-API guard

- **Responsibility:** makes every public declaration deliberate and every public-API change
  visible as a reviewed diff.
- **Placement:** `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/PublicApi.kt`;
  `<module>/api/<module>.api` and `<module>/api/<module>.klib.api`; the `.gitattributes` rule
  `**/api/*.api text eol=lf`.
- **Owns:** `KotlinBaseExtension.guardPublicApi()`, one function for both module kinds: strict
  `explicitApi()` and `abiValidation { … }` with the exclusion filter over
  `SpartanBuild.NON_PUBLIC_API_MARKERS` (empty in G1) and the `mustRunAfter` ordering of
  `checkKotlinAbi` after `updateKotlinAbi` (`abi-validation-across-modules.md` §6.1); the single
  `ExperimentalAbiValidation` opt-in; the three committed zero-byte dumps, written by
  `updateKotlinAbi` rather than by hand; the developer contract "run `updateKotlinAbi`, review
  the dump diff, commit it with the code".
- **Does not own:** anything in the BOM or the root (neither applies a Kotlin plugin, so neither
  has an ABI task); test source sets (exempt from strict mode).

### S4. Documentation pipeline

- **Responsibility:** renders each library module's API with Dokka into its javadoc jars and one
  aggregated site, and fails the build when Dokka would silently document nothing.
- **Placement:** `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt`; the
  `dependencies { dokka(project(…)) }` and `dokka { … }` blocks of the root `build.gradle.kts`.
- **Owns:** `Project.configureDokka()`, which applies Dokka by id (no version: the root hoist
  loaded it), sets `jdkVersion` 21 and source links from the repository root to
  `…/blob/main`, registers the `verifyDokkaSourceSets` task and wires it into `check` and ahead
  of `dokkaGenerateModuleHtml` and `dokkaGeneratePublicationHtml`, and registers the per-module
  `javadocJars` lifecycle task over vanniktech's javadoc-jar tasks; the task class
  `VerifyDokkaSourceSets`, which fails when no Dokka source set is documented, the one signal
  that separates "Kotlin plugin not visible" from "no source yet" in G1
  (`dokka-multi-module.md` F4, F6, §6.3); the root aggregate `:dokkaGeneratePublicationHtml` from
  `dokka(project(":graphics-core"))` and `dokka(project(":graphics-desktop"))`, written to
  `build/dokka/html/`; the footer "Spartan Laboratories" on Dokka's default theme, set on the
  aggregate in the root and on each module in `Docs.kt` (module pages render with their own
  HTML configuration, as MyGameTools' `gametools.published-library` records), the one string the
  design states twice.
- **Does not own:** which modules receive Dokka (S9 decides by module kind), the javadoc jar's
  wiring into publications (S9), any Pages deployment (none).

### S5. Test-set selection

- **Responsibility:** lets one Gradle property select test sets by package on every test task
  of every target, and validates the request.
- **Placement:** `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/TestSets.kt`.
- **Owns:** the pure `parseTestSets(raw, known): Result<List<String>>` (GeneralTools'
  `parseTestLevels`, moved out of a build script so it can be tested) and the pure
  `testSetFilterPattern(testSet)` yielding `com.spartanlabs.testing.<set>.*`;
  `Project.configureTestSets(requested: Provider<String>)`, which reads `-PtestSet`, adds the
  include patterns to every `AbstractTestTask` (`jvmTest`, `jsNodeTest`, `test`) with
  `isFailOnNoMatchingTests = false`, and is the one place a failed parse becomes a
  `GradleException`. The provider is a parameter so component tests can feed a value.
  - **The six selectable names** are `SpartanBuild.TEST_SETS`: `component`, `integration`,
    `deterministic`, `e2e`, `nonfunctional` and `uat`.
  - **`gating` is not one of them.** The gating set has no package, so a selectable `gating`
    would select nothing. `-PtestSet=gating` instead fails with a message that names the six sets
    and points to `CONTRIBUTING.md`, section "Test sets".
  - **In a composite build** the including build's `-P` value reaches this build. GeneralTools'
    multiplatform build selects its sets with `-PtestLevel`, so until it uses `-PtestSet` too, an
    invocation of a composite that includes both builds and selects sets in both passes both
    properties.
- **Does not own:** `build-logic`'s own set split, which is by task name (S8), because the
  included build's script cannot import its own compiled parser.

### S6. Bill of materials

- **Responsibility:** keeps every artifact this repository publishes on one version in every
  consumer's graph, and fails `check` when a module is missing from its list.
- **Placement:** `graphics-bom/build.gradle.kts`;
  `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/VerifyBomCoverage.kt`.
- **Owns:** a `java-platform` project with no `allowDependencies()`, applying
  `spartangraphics.publishing`; a hand-written constraint list grouped by module kind
  (`kmpModules = ["graphics-core"]` → `api(project(":graphics-core"))` plus string constraints for
  `graphics-core-jvm` and `graphics-core-js`; `jvmModules = ["graphics-desktop"]` →
  `api(project(":graphics-desktop"))`), all at the shared version (`kmp-bom-alignment.md` §6.1);
  the `VerifyBomCoverage` task and the pure `bomCoverageProblems(scripts, kmp, jvm)`, which scan
  `*/build.gradle.kts` for the library convention ids and report a module on disk missing from
  its list, a listed module with no directory or of the other kind, and an unknown
  `spartangraphics.*-library` id ("teach VerifyBomCoverage the new module kind"); its POM name
  and description.
- **Does not own:** the `api(platform(project(":graphics-bom")))` edge in each library module,
  which S2's conventions declare (`commonMain` for KMP, `api` for JVM); any Kotlin plugin, ABI
  task or Dokka task.

### S7. Library module skeletons

- **Responsibility:** are the two published library projects, each reduced to the convention it
  applies, its POM text, its inter-module dependencies and its committed API dumps.
- **Placement:** `graphics-core/`, `graphics-desktop/`.
- **Owns:** `graphics-core/build.gradle.kts` (`plugins { id("spartangraphics.kmp-library") }`,
  `mavenPublishing { pom { name; description } }`); `graphics-desktop/build.gradle.kts`
  (`plugins { id("spartangraphics.jvm-library") }`, `dependencies { api(project(":graphics-core")) }`,
  the POM text); the `api/` dumps; empty source trees (`src/commonMain/kotlin`,
  `src/jvmMain/kotlin`, `src/jsMain/kotlin`, `src/commonTest/kotlin`, `src/jvmTest/kotlin` for
  core; `src/main/kotlin`, `src/test/kotlin` for desktop), created by the first G2 commit if not
  before; `kotlin-js-store/yarn.lock` once the first `js` resolution writes it; each module's
  README.
- **Does not own:** any configuration a convention can hold; any version.

### S8. Build-logic test suite

- **Responsibility:** proves every behaviour the convention layer promises, in the test set that
  matches each behaviour's risk, without ever being served from the build cache.
- **Placement:** `build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/graphics/build/`,
  one class per file; shared support in `com.spartanlabs.testing.support`
  (`RealBuildWorkspace`, `ConsumerFixture`, `ModuleMetadata`); probe scripts in
  `build-logic/src/test/resources/probes/`; the test-task wiring in `build-logic/build.gradle.kts`.
- **Owns:**
  - **The seventeen test classes** of `testing-build-logic.md` §6.2, across the component,
    integration, deterministic, e2e and nonfunctional sets.
    - `RepositoryContractTest` is an integration class
      (`com.spartanlabs.testing.integration.graphics.build`). It reads the real repository's
      files, so it is no isolated component test. It checks the contract between the committed
      files and the tools that consume them: Gradle's settings and ABI tasks, and git's
      attributes. It also checks that no source set holds a `testing/gating` package. It runs
      in-process, inside `integrationTest`.
    - The gating set is process: the pre-commit run plus the manual checks below.
    - The uat set has nothing in G1, which ships no public API.
  - **The `RealBuildWorkspace`.** It copies the real build (settings, root build, properties,
    catalog, `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts`,
    `build-logic/src/main`, the module folders, `kotlin-js-store/**`, `.gitattributes`; U4 §5.2
    owns the list) into TestKit's workspace and mutates it under `mutating { }` with restore. The
    Yarn lock is copied but unused, because nested runs never run the `js` test task. Nested
    builds run on the wrapper's Gradle in one shared workspace, and on Gradle 9.0.0 in a workspace
    of its own.
  - **The task split.**
    - `:build-logic:test` runs the component and deterministic sets in-process and sits on
      `:build-logic:check`.
    - `integrationTest`, `e2eTest` and `nonfunctionalTest` are separate `Test` tasks selected by
      package. They are off `check`, marked `upToDateWhen { false }` and `doNotCacheIf(...)`, and
      ordered with `mustRunAfter`.
  - **How the nested runs behave.**
    - They pass `--no-build-cache`.
    - On CI they share the runner's Gradle user home (the `CI` environment variable is present);
      locally they keep TestKit's isolated home.
    - They never invoke `check` or the `js` test task, so Node.js is never downloaded.
  - **The manual checks M1 to M10.** These are gating checks whose outcomes go in the gating
    record:
    - M1–M5, M8, M9 and M10 run once for G1;
    - M6 (`--warning-mode all`) runs for G1 and again at every wrapper or plugin bump;
    - M7 (the `js` filter execution) runs when the first `commonTest` class lands in G2.
- **Does not own:** any production helper (it tests S2 to S6); logback or kotlin-logging on its
  classpath (`kotlin-dsl`'s `gradleApi()` ships its own SLF4J provider).

### S9. Publishing

- **Responsibility:** gives every published project the coordinates, POM, signing and
  artifact shape Maven Central requires, chosen by the project's kind.
- **Placement:** `build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts`.
- **Owns:** `com.vanniktech.maven.publish` applied by id; `mavenPublishing {
  publishToMavenCentral(); signAllPublications(); coordinates(group, name, version); pom { licence,
  developers, scm } }` in GeneralTools' shape; the kind selection by
  `pluginManager.withPlugin(...)`: KMP → `configureDokka()` and
  `KotlinMultiplatform(javadocJar = JavadocJar.Dokka("dokkaGeneratePublicationHtml"), sourcesJar =
  SourcesJar.Sources())`; Kotlin JVM → `configureDokka()` and `KotlinJvm(...)` with the same
  arguments; `java-platform` → `JavaPlatform()` with no javadoc jar and no Dokka
  (`dokka-multi-module.md` §6.3). Pinning the platform keeps a vanniktech upgrade or a second
  Dokka plugin from changing the jar silently.
- **Does not own:** the release itself (S11), any credential, the version (S1).

### S10. CI workflow

- **Responsibility:** runs every guard of the build on every pull request that changes more than
  documentation and on every push to `main`, under four literal job names. Three of them are also
  the required checks; `Compile (macos-latest)` is not one.
- **Placement:** `.github/workflows/ci.yml`.
- **Owns:** a change detection job, `Detect build-relevant changes`, which is not a required
  check: on a pull request that changes only files under `docs/` and Markdown files it reports
  that nothing build-relevant changed, and each of the four jobs then skips itself, reporting
  success, so the required checks still report. Only that explicit answer skips a job, so a
  failed or cancelled detection runs everything, and a push to `main` always runs everything
  (`ci-release-and-branch-protection.md` §6.8). Four plain jobs (§6.1 there): `Build (windows-latest)`
  running `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue
  --stacktrace` and uploading `build/dokka/html` as a workflow artifact; `Compile (ubuntu-latest)`
  and `Compile (macos-latest)` running `./gradlew assemble testClasses jvmTestClasses jsTestClasses`
  after a `gradlew` executable-bit check; `build-logic (TestKit)` on `windows-latest` running the
  three nested suites with `--continue --no-build-cache`. Triggers `pull_request` (no filter),
  `push` to `main`, `workflow_dispatch`; concurrency cancelling superseded pull-request runs only;
  workflow-level `contents: read`; Temurin JDK 21 through `actions/setup-java`;
  `gradle/actions/setup-gradle` with `cache-provider: basic`, which also validates the wrapper
  jar; actions pinned by major tag (`checkout@v7`, `setup-java@v6`, `setup-gradle@v6`,
  `upload-artifact@v7`); one `JAVA_VERSION` value kept equal to `SpartanBuild.JVM_LEVEL` by hand.
- **Does not own:** publishing, the GitHub release, GL tests (a later stage's Linux job), a
  Gradle 9.0.0 job (the e2e test `CompositeConsumerFloorTest` replaces it).

### S11. Release

- **Responsibility:** turns every version bump that reaches `main` into a Maven Central release,
  a tag and a GitHub release.
- **Placement:** no file in this repository and no workflow: the release runs from the merged
  default branch, outside CI. `CONTRIBUTING.md`, "Releasing", describes it.
- **Owns:** the release itself: `publishAndReleaseToMavenCentral` from the merged default branch
  (S9's publishing shape), then a tag in the repository's existing style and a GitHub release
  from the CHANGELOG. Signing keys and Central Portal credentials stay on the publishing machine
  and never enter CI. The repository has no tags yet, so G7's `0.1.0` settles the tag style.
- **Does not own:** the version (S1: a version bump changes the one `version=` line and moves the
  CHANGELOG's `[Unreleased]` entries under the new version), the CI gate on `main` it relies on
  (S10), the publication's shape (S9). G1 moves no version, so G1 releases nothing.

### S12. Repository governance

- **Responsibility:** makes "the default branch never receives direct commits, and only green
  pull requests merge" true in GitHub's settings, binding the only maintainer too.
- **Placement:** GitHub repository state, not files. Its procedure, payloads and rollback live in
  the unit plan and in `CONTRIBUTING.md`; the payload file itself is scratch.
- **Owns:** classic branch protection on `main` by one idempotent `PUT …/branches/main/protection`
  with the payload of `ci-release-and-branch-protection.md` §6.4.2 (without its
  `Compile (macos-latest)` entry: three checks with `app_id: 15368`, `strict`, 0 approvals with
  stale-review dismissal, conversation resolution, no force push, no deletion, linear history off,
  `enforce_admins: true`); the repository settings `PATCH` (`allow_squash_merge=false`,
  `allow_rebase_merge=false`, `delete_branch_on_merge=true`, `merge_commit_title=PR_TITLE`,
  `merge_commit_message=PR_BODY`) and the workflow-token `PUT`
  (`default_workflow_permissions=read`); the order of operations (§6.7 there): first green run
  creates the check names, settings before the merge, protection after the merge within seven days
  of a green run, then a proof pull request with a refused administrator merge and a rejected direct
  push. Each is a written procedure with its inputs and the checks it must pass, and every write is
  read back from GitHub before the next step. The proof pull request records the protection as
  applied in `final-implementation.md`. Beside them: the escape hatch
  (`DELETE`/`POST …/enforce_admins`) and the later changes (one approval when a second maintainer
  joins; replacing the check list when a job is renamed).
- **Does not own:** the job names (S10 owns them; renaming one is a change to both).

### S13. Repository documentation

- **Responsibility:** tells a reader and a contributor what this repository is, how to build,
  test, extend and release it, and where the coding rules it follows are.
- **Placement:** `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `.editorconfig`, `.gitattributes`
  (the `gradlew text eol=lf` and `kotlin-js-store/**/yarn.lock text eol=lf` rules beside S3's ABI
  rule), `.gitignore`. The module READMEs belong to the modules (S7) and follow the same README
  rule.
- **Owns:**
  - **The root README:** what the library is, the module table with coordinates, the roadmap
    pointer, how to build, and how to consume through a composite build.
  - **`CONTRIBUTING.md`,** supplementing the organisation's baseline and linking back to it, in the
    shape of MyGameTools' `CONTRIBUTING.md`. It covers:
    - the pointer to the organisation's coding rules (its Policy and Design Manifesto) with this
      repository's own facts, the module layout and the commit scopes;
    - where the version lives (`gradle.properties`, `version=`) and which artifacts share it
      (every publication, the BOM included);
    - the build and test commands: `build`, `check`, `-PtestSet`, `updateKotlinAbi`,
      `:build-logic:check`, the nested suites and `:dokkaGeneratePublicationHtml`;
    - the two test sets that are not plain packages, in its section "Test sets":
      - **the gating set** is the pre-commit run
        `./gradlew check :build-logic:test -PtestSet=component,deterministic` plus each plan's
        manual checks, with outcomes recorded in the pull request's description (the gating
        record);
      - **the uat set** (`testing.uat`) is used only for systems a downstream developer sees
        directly: public authoring APIs, installable systems and lookup `Result`s;
    - the "add a module" path (§8);
    - the composite-consumer floor: Gradle 9.0.0 and JDK 17 or newer, with the JDK 21 toolchain
      provisioned by foojay;
    - CI, including the documentation-only skip (S10);
    - how a version bump is released (S11);
    - the branch protection and its escape hatch.
  - **`CHANGELOG.md`** with `[Unreleased]`, whose version-scheme sentence links the organisation's
    Versioning page.
- **Does not own:** the coding rules, which are the organisation's and are not copied here; the
  research and plan documents under `docs/plans/` (the planning-folder rules own those).

---

## 6. Interactions

### 6.1 Diagram

```mermaid
flowchart LR
  subgraph consumers[Composite consumers in other repositories]
    client[Game client<br/>Kotlin 2.1.20, JDK 23]
    ui[SpartanUI<br/>KMP library, later]
  end

  subgraph def[S1 Build definition]
    settings[settings.gradle.kts<br/>include list, pluginManagement includeBuild]
    catalog[gradle/libs.versions.toml]
    props[gradle.properties<br/>group, version, flags]
    root[Root build.gradle.kts<br/>plugin hoist + Dokka aggregate]
  end

  subgraph bl[build-logic included build]
    conv[S2 Convention layer<br/>kmp-library, jvm-library, publishing<br/>Catalog, SpartanBuild, Floor]
    api[S3 Public-API guard<br/>guardPublicApi]
    docs[S4 Documentation<br/>configureDokka, VerifyDokkaSourceSets]
    levels[S5 Test-set selection<br/>configureTestSets]
    bomcheck[S6 VerifyBomCoverage task]
    tests[S8 Build-logic test suite]
  end

  subgraph projects[Published projects]
    core[S7 graphics-core<br/>KMP: jvm + js]
    desktop[S7 graphics-desktop<br/>JVM]
    bom[S6 graphics-bom<br/>java-platform]
  end

  subgraph gh[GitHub]
    ci[S10 CI workflow<br/>change detection, four named jobs]
    gov[S12 Branch protection<br/>and repository settings]
  end

  rel[S11 Release<br/>from the merged default branch, outside CI]

  settings -->|pluginManagement includeBuild| conv
  catalog -->|from files ../gradle/libs.versions.toml| conv
  catalog -->|same four plugin aliases| root
  root -.->|one plugin classloader<br/>Kotlin, Dokka, vanniktech| conv
  props -->|group and version<br/>assigned to every project| projects

  core -->|plugins id kmp-library| conv
  desktop -->|plugins id jvm-library| conv
  bom -->|plugins id publishing| conv
  conv --> api
  conv --> levels
  conv -->|withPlugin kotlin.*| docs
  conv -->|api platform graphics-bom| bom
  bom -->|constraints project :graphics-core<br/>-jvm, -js, :graphics-desktop| core
  bom --> desktop
  bom -->|check depends on| bomcheck
  bomcheck -.->|reads */build.gradle.kts| projects
  desktop -->|api project :graphics-core| core
  root -->|dokka project :graphics-core, :graphics-desktop| docs

  tests -.->|TestKit on a mutated copy| def
  tests -.->|TestKit on a mutated copy| projects
  tests -.->|generated consumer on Gradle 9.0.0| conv

  ci -->|gradlew build :build-logic:check<br/>:dokkaGeneratePublicationHtml javadocJars| def
  ci -->|gradlew :build-logic:integrationTest e2eTest nonfunctionalTest| tests
  rel -->|a version bump of version=| props
  rel -.->|relies on the CI gate on main| ci
  gov -->|required checks = three of the job names| ci

  client -->|includeBuild ../SpartanGraphics<br/>substitution by group:name| def
  ui -->|includeBuild, later| def
```

Solid arrows are calls or declared dependencies; dashed arrows are shared state read without a
declared Gradle dependency (the classloader, the file scan, the copy of the build).

### 6.2 Boundaries

| Boundary | Direction | What crosses | Kind | Contract |
| --- | --- | --- | --- | --- |
| S1 → S2 | settings includes `build-logic` | the plugin build and its ids; the catalog file | configuration | `pluginManagement { includeBuild("build-logic") }`; `build-logic` imports `../gradle/libs.versions.toml` as `libs`; the plugin build offers no dependency substitutions, so it adds nothing to a consumer's composite |
| S1 → S2, S4, S9 | root hoist | plugin classes in the root classloader | shared state | the root `plugins {}` applies the four catalog aliases; convention plugins and `configureDokka()` apply the same ids **without a version**; a plugin used by any module is added to the root block with its version in the catalog |
| S1 → every project | `gradle.properties` | `group`, `version` | shared state | assigned before any script runs; `coordinates(group, name, version)` and the BOM read them; `CONTRIBUTING.md` names the one `version=` line |
| S7, S6 → S2 | module scripts apply a convention id | one plugin id, POM text, inter-module `api` edges | call | a module script contains nothing a convention can hold |
| S2 → S3, S5 | the two library conventions | `kotlin { guardPublicApi() }`, `configureTestSets()` | call | both helpers are `internal` to `build-logic`; both work on `KotlinBaseExtension` or `Project`, so one function serves both module kinds |
| S2 → S9 → S4 | the library conventions apply `spartangraphics.publishing`; publishing selects by kind | `withPlugin(kotlin.multiplatform)` / `withPlugin(kotlin.jvm)` → `configureDokka()` + `KotlinMultiplatform`/`KotlinJvm(JavadocJar.Dokka(...))`; `withPlugin(java-platform)` → `JavaPlatform()` | call (reactive) | the BOM never receives Dokka, an ABI task or a Kotlin plugin |
| S2 → S6 | each library convention | `api(platform(project(":graphics-bom")))` in `commonMain` (KMP) or `api` (JVM) | declared dependency | published as `org.gradle.category: platform` with `endorseStrictVersions`; POMs import the BOM |
| S6 → S7 | the BOM's constraints | `api(project(":graphics-core"))`, string constraints for `-jvm` and `-js`, `api(project(":graphics-desktop"))` | declared constraint | no cycle: a constraint is not a dependency; a project constraint yields the root coordinate, hence the string entries for target publications |
| S6 → S7 | `verifyBomCoverage` | the text of `*/build.gradle.kts` | shared state (files only) | no cross-project configuration; classifies by convention id after stripping comments; the integration test `BomCoverageGuardTest` covers the target-publication mapping the scan cannot |
| S4 root → S7 | the aggregate | `dokka(project(":graphics-core"))`, `dokka(project(":graphics-desktop"))` | declared dependency | hand-written list, never the BOM; the `--dry-run` assertion of `DokkaSourceSetGuardTest` checks it against the modules on disk |
| S8 → S1, S2, S7 | TestKit | a copy of the real build, mutated and restored | shared state (copy) | never `withPluginClasspath()`; nested runs name tasks and never run `check` or the `js` test task; `--no-build-cache` |
| S10 → build | workflow steps | Gradle invocations by task name | call | task names are part of the CI contract: `build`, `:build-logic:check`, `:dokkaGeneratePublicationHtml`, `javadocJars`, `assemble testClasses jvmTestClasses jsTestClasses`, the three nested suites |
| S11 → S1 | the release | `version=` from `gradle.properties`; the CHANGELOG | shared state | a change of that one line reaching `main` is a version bump, and every version bump is released; G1 changes it not |
| S12 → S10 | protection | the `name` strings of the three required jobs | shared state | rename a required job only together with the protection's check list |
| consumers → S1 | `includeBuild("../SpartanGraphics")` | project substitution by `group:name` | composite | consumers depend on root coordinates; per-target coordinates are never substituted (KT-56161); the including build runs this build on **its** Gradle and compiles `build-logic` with **its** embedded Kotlin, which is why the floor is Gradle 9.0.0; the runtime flags in this build's `gradle.properties` do not apply to the consumer's invocation |

---

## 7. Integration with existing systems

### 7.1 Files already in the repository

| Existing file | How it meets the design | Verdict |
| --- | --- | --- |
| `.gitignore` | GitHub's Java template plus an "IDE and editor files" section. The `*.jar` rule would drop `gradle/wrapper/gradle-wrapper.jar`, and nothing under `build/` or `.gradle/` is ignored. Replaced by the Gradle and Kotlin ignore set the build needs (`build/`, `.gradle/`, `.kotlin/`, `kotlin-js-store/` **not** ignored since `yarn.lock` is committed, `node_modules/`), keeping every rule of the IDE section, with the wrapper jar un-ignored by a negation rule | in scope now (S13) |
| `README.md` | One heading today. Rewritten under the global README rule to describe the project, modules, build, tests and consumption | in scope now (S13) |
| `LICENSE` | Unchanged; the publishing POM's licence block names Apache-2.0 | untouched |
| `docs/roadmap/**`, `docs/plans/spartan-libraries-split.md`, `docs/plans/1-phase-1-spartangraphics/superseded/**` | Unchanged. The roadmap's §2.1 `build-logic` entry lists "Android library, ABI validation" conventions; G1 ships the KMP, JVM and publishing conventions, with ABI validation as a helper both library conventions call rather than a convention of its own, and the Android convention as a Phase 3 seam (§8.3) | untouched; the roadmap wording is consistent with the design and needs no edit |
| `docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/research/**` | The evidence; this document cites it | untouched |

### 7.2 GitHub repository state

| Existing state | Design | Verdict |
| --- | --- | --- |
| No protection on `main`; three merge methods; branches kept on merge; `write` default workflow token | S12 applies the three settings after the G1 pull request's first green run and before its merge, and the protection after the merge, by written procedures that read every write back | in scope now, as the last unit (U7), around the merge |

### 7.3 Adjacent repositories

| Repository | How they meet | Change there |
| --- | --- | --- |
| **MyGameTools** | The root-hoist precedent, the `JavadocJar.Dokka` wiring, the `build-logic (TestKit)` job name, and the shape of `CONTRIBUTING.md`, whose "Coding rules" section points to the organisation's Policy and Design Manifesto | none |
| **GeneralTools** | Source of the floor settings, the package-filter test selection (its `parseTestLevels` and `-PtestLevel`, named `parseTestSets` and `-PtestSet` here) and the `mavenPublishing` block. Until its multiplatform build uses `-PtestSet` too, a composite invocation that selects sets in both builds passes both properties. One divergence to record: its `.gitattributes` comment says `checkKotlinAbi` compares byte-for-byte; the plugin's `AbiToolsImpl.filesDiff` compares line by line (`abi-validation-across-modules.md` F5). The comment is wrong in a way that costs nothing; its root-anchored `api/*.api` pattern is correct for a single-module build | none in G1; the wording fix is recorded on [GeneralTools#7](https://github.com/SpartanLaboratories/GeneralTools/issues/7#issuecomment-6306553293); the property name is a follow-up there (`consequences.md`) |
| **The game client** (`SpartanLabsGaming/MyGameClient`, today the `GameGraphics` checkout) | The composite consumer the floor is designed for: `kotlin("jvm")` 2.1.20 and JDK 23, on a Gradle wrapper inside the floor. It includes this build when the split plan's C1 starts, not in G1. Manual steps M3 and M4 build a throwaway copy of it against this build | none in G1 |
| **SpartanUI** | Does not exist yet. Its build is to be a copy of this one's shape (settings, catalog, `build-logic`, conventions); it will include this build as a KMP consumer | none |
| **SpartanLaboratories/.github** | The baseline `CONTRIBUTING.md` this repository's supplements and links to. Nothing under `~/.claude/` changes, so the mirror rule is not triggered | none |

---

## 8. Extension and stability

### 8.1 Principles applied

- **Mechanism in the build, policy as parameters** (roadmap §2.4). The conventions ship the
  mechanism; every rule a later stage might change is one value in one place: the JVM level and
  the test-set names in `SpartanBuild`; the consumer floor as the catalog's `kotlin-floor`; every
  library version in the catalog; the non-public markers list; the BOM's two module lists; the
  test set as `-PtestSet`; the Dokka footer text; the CI `JAVA_VERSION`.
  Nothing a module might disagree with is hard-coded in a module script, and nothing the
  conventions decide is duplicated in one.
- **Interface plus a supplied default** maps, for build logic, to "one typed helper per concern,
  called by the conventions": a later convention (Android) composes the same helpers; a later
  module kind adds a branch to the publishing convention's kind selection, not a copy of it.
- **Additive and opt-in.** A new module, target, kind or plugin is an addition to a list (the
  include list, the BOM lists, the Dokka aggregate list, the root hoist, the compile job's task
  list); existing modules are unaffected. A forgotten list entry fails a required check:
  `verifyBomCoverage` fails `check`, and the repository-contract test fails the integration suite
  that the `build-logic (TestKit)` job runs.
- **Hooks.** The guards expose their inputs as task properties (`documentedSourceSets`,
  `moduleScripts`, the module lists) so in-process tests drive them without Gradle, and
  `configureTestSets` takes its provider as a parameter.
- **Documentation levels.** At level 1, every public class in `build-logic`
  (`VerifyDokkaSourceSets`, `VerifyBomCoverage`) and the convention scripts' header comments carry
  KDoc; the helper functions are `internal` with KDoc stating their contract; the root hoist and
  the `.gitattributes` anchor carry line comments explaining the non-obvious reason each line
  exists, because both are lines a reader would otherwise delete. Level 2, the API reference, is
  the library modules' and is empty in G1. At level 3 the topology lives here and the
  contributor's view in `CONTRIBUTING.md`. Level 4, the boards, is generated.
- **The named test sets** apply to the build itself (S8) exactly as they will apply to the
  library code, with the same package segments, so the first G2 test lands in a tree whose
  shape is already proven.
  - The gating set is the same process everywhere: the pre-commit run
    `./gradlew check :build-logic:test -PtestSet=component,deterministic`, plus each plan's
    manual checks, with outcomes in the gating record.
  - The uat set is used only where a downstream developer meets a system directly, which G1 does
    not have.

### 8.2 Public surfaces of the build and their stability

`build-logic` is private (roadmap §2.1): it is not published and its classes are not reachable
from a consumer's build script. The library-design stability tiers (Stable Core,
`@SupportedExtension`, Experimental) annotate published Kotlin API and do not attach to build
logic. The build's surfaces are instead contracts between this repository, its contributors, its
CI and its composite consumers; their stability is stated in `CONTRIBUTING.md` and enforced by
S8. Each surface below is open or closed as stated.

| Surface | Used by | Open or closed | Parameterised | Stability |
| --- | --- | --- | --- | --- |
| Convention ids `spartangraphics.kmp-library`, `spartangraphics.jvm-library`, `spartangraphics.publishing` | module scripts, `verifyBomCoverage`, `RepositoryContractTest` | open set: a new kind adds an id (`spartangraphics.android-library` in Phase 3) | — | fixed for the life of the build; renaming one is a change to every module script, the BOM check and `CONTRIBUTING.md` |
| `-PtestSet=<set>[,<set>]` and the six persistent set names (`gating` is not one: the gating set is process-only) | developers, CI, the composite consumer's invocations (the property reaches the included build) | the set list is closed by the named test sets; the property name is fixed | the property value | fixed; documented in `CONTRIBUTING.md` |
| Task names `updateKotlinAbi`, `checkKotlinAbi`, `verifyDokkaSourceSets`, `verifyBomCoverage`, `javadocJars`, `dokkaGeneratePublicationHtml`, `:build-logic:test`, `integrationTest`, `e2eTest`, `nonfunctionalTest` | CI, `CONTRIBUTING.md` | the KGP and Dokka names are theirs; the four this build registers are fixed | — | a rename is a change to `ci.yml` and `CONTRIBUTING.md` together |
| Catalog aliases (`kotlin`, `kotlin-floor`, `dokka`, `vanniktech-publish`, the library aliases, the four plugin aliases) | `Catalog.kt` (the only string lookups), the root hoist, `build-logic/build.gradle.kts` | open: add entries freely; the catalog holds only what the build uses | every version | an alias `Catalog.kt` names is fixed; `CatalogTest` guards the error path |
| `SpartanBuild` constants: `JVM_LEVEL`, `JVM_TARGET`, `TEST_SETS`, `NON_PUBLIC_API_MARKERS`, the BOM path, `DOKKA_FOOTER` | the conventions and helpers | `internal` | they **are** the parameters | `JVM_LEVEL` changes only with the bytecode level of the Android-consumed modules, which the Android phase settles (roadmap §2.5, "Platform floors") |
| The BOM lists `kmpModules`, `jvmModules` | `graphics-bom/build.gradle.kts`, `verifyBomCoverage` | open: one entry per module | the lists | guarded by `check` |
| The Dokka aggregate list `dokka(project(...))` | root build | open: one entry per library module, never the BOM | the list | guarded by `DokkaSourceSetGuardTest`'s `--dry-run` assertion |
| The root hoist `plugins {}` block | root build | open: one line per plugin any module uses | the aliases | without the Kotlin aliases configuration fails in vanniktech's own check; without them and vanniktech's, `verifyDokkaSourceSets` fails; without Dokka's line the root script does not compile; `DokkaSourceSetGuardTest`'s two negative controls pin the first two |
| The four CI job names | `ci.yml`, the protection | closed set of four until a stage adds a job (the Linux GL job later); three of them are required checks | — | a change of a required one is a change to the protection's check list in the same step |
| The published coordinates `io.github.spartanlaboratories:<folder>` and the shared version | consumers, the BOM, the composite substitution | closed by R2 and R3 | the version, in `gradle.properties` | Stable: the roadmap's one-version rule (§6) |
| The composite-consumer floor (Gradle 9.0.0, JDK 17 or newer) | the game client, SpartanUI | — | — | stated in `CONTRIBUTING.md`; moves only when a plugin bump forces it, and the e2e test `CompositeConsumerFloorTest` is what fails first |

The published library API itself (empty in G1) is governed by the roadmap's tiers from G2; G1
only installs the guard (S3) that makes every change to it visible.

### 8.3 How later stages slot in without rework

- **Add a module** (G4's `graphics-test` and `assets-core`, G6's `audio-core` and `audio-desktop`,
  Phase 2's `audio-test`, Phase 3's `graphics-gl` extraction): create the folder; add it to
  `include(...)`; write a script of one convention id, POM text and inter-module `api` edges; add
  it to `kmpModules` or `jvmModules` in the BOM; add `dokka(project(":<module>"))` in the root;
  run `updateKotlinAbi` and commit the dumps. Each forgotten step fails a required check:
  - the BOM step: `verifyBomCoverage`, in `check`;
  - a missing dump: `checkKotlinAbi`, in `check`;
  - the include or a dump: `RepositoryContractTest`, in the integration suite of the
    `build-logic (TestKit)` job;
  - the Dokka entry: `DokkaSourceSetGuardTest`'s `--dry-run` assertion.

  `CONTRIBUTING.md` lists the six steps.
- **The first uat test** arrives with the first public authoring API, in `testing.uat`. When
  it lands, its stage settles whether `check` runs `testing.uat` or a separate task runs it before
  a release, which MyGameTools #133 proposes for its own build. G1's `check` runs every set that
  exists.
- **Add an unpublished module** (`reference-scenes`, `bench-desktop`, the sample apps, later
  phases): these must not apply a `*-library` convention, because the library conventions apply
  publishing. The seam is a fourth convention kind without `spartangraphics.publishing`,
  composed from the same helpers (floor, test sets; no ABI guard, no Dokka); `verifyBomCoverage`
  already ignores a script that applies no library id. Not built in G1.
- **Add a module kind** (Phase 3's `graphics-android`, `audio-android`): a
  `spartangraphics.android-library` convention calling the same helpers; a new `withPlugin`
  branch in the publishing convention selecting vanniktech's Android platform; a third list in
  the BOM; AGP added to the root hoist with its version in the catalog. `bomCoverageProblems`
  reports the unknown id until it is taught the kind. Gradle 9.9.4 already satisfies AGP 9.4's
  floor of 9.6.0; KGP 2.4.21 documents AGP only to 9.3.1, which Phase 3 settles.
- **Add a target** (Phase 4's `wasmJs` on `graphics-core`; `browser()` for the web module): a
  line in the KMP convention or the module script; a `-wasm-js` string constraint in the BOM
  (`BomCoverageGuardTest` maps `generatePomFileFor<Target>Publication` tasks to BOM entries and
  fails until it is added); a `<target>TestClasses` task on the compile jobs; a new dump line in
  the klib header.
- **Add a plugin** (AGP, kotlinx.serialization, tapmoc): catalog `[plugins]` alias → root hoist
  with `apply false` → `implementation(plugin(libs.plugins.<alias>))` in `build-logic` → applied by
  id in a convention. A plugin that, like vanniktech, checks that it can reach the Kotlin plugin
  fails configuration when its hoist line is missing; one that, like Dokka, only warns gets a guard of
  its own in the way of `verifyDokkaSourceSets`, with a negative control beside
  `DokkaSourceSetGuardTest`'s.
- **G2, the first declaration:** the three dumps become non-empty in the same commit as the
  declaration; the Dokka jars gain pages and the page-level assertion of `dokka-multi-module.md`
  F6 is added, conditioned on a non-empty dump; manual step M7 runs the `js` filter once; the
  GeneralTools `api` dependency and the first look at tapmoc's `checkDependencies()` arrive.
- **G4, the opt-in markers:** `ExperimentalGraphicsApi` and its peers are public API that may
  change in a minor and belong **in** the dumps; `NON_PUBLIC_API_MARKERS` is for a
  public-but-internal marker if one is ever introduced. Whether to add such a marker is G4's
  call, and the list exists so it costs one line.
- **G7, the release:** the version bump sets `version=0.1.0` in `gradle.properties` (the one
  line) and moves the CHANGELOG's `[Unreleased]` entries under `0.1.0`. Once it merges, S11
  releases it from `main`: `publishAndReleaseToMavenCentral`, then the tag, whose style that first
  release settles, and the GitHub release from the CHANGELOG; the BOM publishes with the rest, and
  the signing key and the Central Portal token never enter CI. `./gradlew build -Pversion=0.1.0`
  is run once locally beforehand (A10). The alignment check "a consumer with
  `graphics-core:0.2.0` and `graphics-desktop:0.1.0` resolves desktop to 0.2.0" becomes testable
  once a second version exists.
- **Later CI jobs** (the Linux GL job of G5, the nightly emulator of Phase 3): new plain jobs
  with literal names, added to the protection's check list in the same step. The compile jobs
  are plain rather than a matrix for exactly this reason.
- **Isolated Projects** becomes available when KGP's `js` target supports it (KT-80311); nothing
  in this build's scripts violates it (manual step M5 checks that once for G1).

---

## 9. Alternatives considered

| Alternative | Why it does not fit | What would make it win |
| --- | --- | --- |
| Binary convention plugins registered through `gradlePlugin {}` | they lose the typed `kotlin {}` accessors in the convention scripts; the `.kt` helpers already give the same testability (`build-logic-and-version-catalog.md` F1) | a convention that must be applied programmatically with parameters, or a need to publish the conventions |
| The generated-accessor workaround (`libs` accessors on `build-logic`'s classpath) | depends on the internal `LibrariesForLibs` class and an open Gradle issue (gradle/gradle#15383); `Catalog.kt` wraps about ten lookups | Gradle supporting catalog accessors in precompiled script plugins |
| A top-level `includeBuild("build-logic")` (MyGameTools' form) | makes `build-logic` a library build that offers substitutions, which a consumer's composite could trip over; `pluginManagement { includeBuild }` is plugin-only (F4) | nothing: the plugin form costs nothing |
| A root-applied convention plugin as the hoist (Ktor's shape) | hides the purpose of the root block behind a plugin id; the explicit `apply false` lines carry their own comment | the root growing enough configuration of its own to warrant a plugin; it remains the fallback |
| `allprojects {}` / `subprojects {}` configuration (WebTools' shape) | cross-project configuration, incompatible with Isolated Projects and with per-module typed accessors | nothing |
| A settings-level hoist | settings plugins cannot read the catalog, so versions would be declared twice | nothing |
| Gradle 9.7.1 as the wrapper | inside KGP's documented range, but open to the twelve published advisories of §2, two of them critical, which in the 9.x line only 9.9.4 fixes publicly, on the machine that will hold the signing key and the Central Portal token at G7; on the evidence 9.9.4 costs no deprecation with Dokka 2.3.1 | a measured incompatibility on the first run: 9.7.1 is then a two-line change, with its advisories open |
| Gradle 9.8.2 as the wrapper | one minor past KGP's documented range instead of two, but open to the nine advisories published since its release, two of them critical | nothing: it is neither inside KGP's range nor fixed |
| `com.gradleup.tapmoc` for the floor pins | seven days old at the time of research, rewrote its checking in that release, built against KGP 2.3.0, and another plugin in the root block; the hand pins are about fifteen lines in one helper | a third-party `api` dependency whose metadata must be checked (G2) |
| `-Xjdk-release=21` instead of a toolchain | the toolchain both restricts the JDK API and runs the tests on a real 21 | Android-consumed modules needing a lower API level than the build JDK (roadmap §2.5, deferred to Phase 3) |
| The binary-compatibility-validator plugin | maintenance mode, applied once at the root to configure every subproject, and lists different members from KGP's dumper | nothing |
| Switching ABI validation off until the first declaration | no switch exists; JetBrains treats the empty module as validated like any other (KT-78344) | nothing |
| A central `api/` dump tree | buys nothing; every comparable build keeps `api/` beside the module | nothing |
| A fourth convention id `spartangraphics.docs` | a public id for about twenty lines that read as well in `Docs.kt`; typed accessors matter little for `extensions.configure<DokkaExtension>` | documentation configuration growing per module kind |
| Dokka applied unconditionally in the publishing convention | the BOM would receive Dokka | nothing |
| `dokkaGenerate` as the javadoc jar's input | a lifecycle task with no outputs; Coil 3.6.3 ships 261-byte jars this way | nothing |
| A page count or a log grep as the empty-site guard | in G1 both the classloader failure and "no source yet" render zero pages; Dokka's warning is printed only on a run that configures the build, never on one that reuses a configuration-cache entry (measured, §2) | real pages (G2), when the page-level assertion is added beside the source-set guard |
| A generated BOM | every generator reads another project's state; OkHttp 5.5.0's generated BOM constrains tests and samples, one at `unspecified` | nothing |
| `enforcedPlatform` or `strictly` in the BOM | both propagate to every consumer's graph | nothing |
| The BOM dependency in `jvmMain` only (Kotlin's own libraries' shape) | leaves `js` consumers unaligned, the one scenario besides JVM the BOM exists for | A2 failing: it is the fallback |
| TestKit fixtures with `withPluginClasspath()` | every injected plugin loads from one classloader, so the hoist's arrangement always holds and the negative controls can never bite | nothing |
| TestKit suites on `check` | minutes of nested builds on every `./gradlew build`; MyGameTools keeps its TestKit tests off `build` for the same reason | nothing |
| A permanent CI job assembling `build-logic` on Gradle 9.0.0 | the e2e consumer test proves strictly more (substitution, the stdlib pin, the JVM-attribute failure) in the suite rather than the workflow | the heavy suite moving off the pull-request path |
| A matrix for the compile jobs | required-check names with expressions are not proven; the Linux job diverges when it hosts GL tests | nothing |
| One aggregate "CI passed" required check | hides which guarantee failed; an `always()` subtlety | the job count growing past what a protection list reads well with |
| `Compile (macos-latest)` as a fourth required check | GitHub had a macOS machine for one of the first three runs, after a wait of 10 minutes, and cancels a job after 15; a required check that gets no machine blocks every pull request that changes code, and the job compiles the same tasks as the Ubuntu one | GitHub having macOS machines reliably, or a job that proves something only macOS can |
| Workflow-level path filters | a filtered workflow leaves the required checks pending | nothing; the job-internal documentation-only skip on every job (S10) gives the same saving with the checks still reporting |
| Running all four jobs on documentation-only pull requests | minutes of Windows and TestKit time on a change no job can fail on; a skipped job still reports its required check | a documentation file becoming a build or test input (the detection then counts it as code) |
| A release workflow on pushed `v` tags creating the GitHub release | the release from the merged default branch creates the tag and the GitHub release itself, so a tag-triggered workflow would race it for the same release, and the tag style is not settled until G7 | a release that must be gated on a CI run of the tagged commit |
| A repository ruleset instead of classic protection | works equally; classic is what the organisation's baseline names and MyGameTools uses; the ruleset's one advantage is a pull-request-only admin bypass, which is the weaker rule | the organisation adopting rulesets |
| Administrators exempt from the protection | with one maintainer the rule would be advisory | a second maintainer and a wanted emergency override |
| Actions pinned by full SHA | pins would go stale with nothing to bump them (no `dependabot.yml`); every action-running job holds a read-only token and no secret | a `dependabot.yml` or a write-token job that runs an action |
| JUnit Jupiter 6.1.3 | API-compatible with `kotlin-test-junit5` 2.4.21 but not the line it is tested against; 5.14.4 is; moving is one catalog line | the first `jvmTest` run on 6.x in a later stage |
| Per-set Gradle test tasks (MyGameTools) or JUnit tags (WebTools) | per-set tasks do not work across KMP targets; `commonTest` cannot use JUnit tags (roadmap §6, "Tests") | nothing |
| Copies of the coding rules in `.aiassistant/rules/` | the rules are the organisation's, in its Policy and Design Manifesto; a copy keeps them in two places that can drift apart, and no repository of the organisation keeps one | nothing |
| Keeping GeneralTools' `-PtestLevel` name | one property name across a composite with GeneralTools, but it calls a group of tests a level, which the organisation's vocabulary reserves for documentation; nothing depends on the name yet | nothing |
| Creating `graphics-gl`, `graphics-test` or `assets-core` as empty modules now | the roadmap puts them in G4 and Phase 3; the "add a module" path costs six steps and is guarded | nothing |

---

## 10. Decomposition

### 10.1 Units

Seven units, one plan document each (`plan-<slug>.md` in this folder). Each has one
responsibility and a seam the next unit's plan can be written against.

| # | Slug | Scope | Systems | Depends on | Lands |
| --- | --- | --- | --- | --- | --- |
| U1 | `build-definition` | Wrapper 9.9.4 with checksum, `gradlew` committed `100755`; `settings.gradle.kts` (the foojay resolver, repositories, `rootProject.name`; no `pluginManagement` block and no module entries yet); `gradle.properties`; `gradle/libs.versions.toml`; root `build.gradle.kts` (the hoist, the aggregate's `dokka {}` block with module name and footer; no `dokka(project(...))` entries yet); `.gitignore` fix; `.gitattributes`; `.editorconfig` | S1, root part of S4, file part of S13 | — | 1st |
| U2 | `build-logic-conventions` | `build-logic/` settings and build (`kotlin-dsl`, catalog import, plugin-marker dependencies); the `pluginManagement { includeBuild("build-logic") }` block at the top of the root `settings.gradle.kts`, added with the directory it names; the three convention plugins; `Catalog.kt`, `SpartanBuild.kt`, `Floor.kt`, `PublicApi.kt`, `TestSets.kt`, `Docs.kt` with `VerifyDokkaSourceSets`, `VerifyBomCoverage.kt` with `bomCoverageProblems` | S2, S3, S4 (module part), S5, S6 (task part), S9 | U1 (catalog aliases, hoist) | 2nd |
| U3 | `modules-and-bom` | `graphics-core/`, `graphics-desktop/`, `graphics-bom/` build scripts and POM text, each added through the "add a module" path of §8.3: its `include(...)` entry in `settings.gradle.kts`, its BOM list entry, and, for the two library modules, its `dokka(project(...))` entry in the root build; the three zero-byte dumps written by `updateKotlinAbi`; empty source trees; `kotlin-js-store/yarn.lock`; the three module READMEs | S6 (project part), S7 | U1 (settings, root build, catalog), U2 (convention ids, `VerifyBomCoverage`) | 3rd |
| U4 | `build-logic-tests` | The seventeen test classes, `RealBuildWorkspace`, `ConsumerFixture`, `ModuleMetadata`, the probe scripts; the test-task wiring in `build-logic/build.gradle.kts` (`test` with the heavy sets excluded, `integrationTest`, `e2eTest`, `nonfunctionalTest`, `doNotCacheIf`, `upToDateWhen { false }`); the gating manual checks M1 to M10, whose outcomes go in the gating record. Built in two parts: U4a (the in-process tests and the test-task wiring) and U4b (the TestKit suites) | S8 | U2, U3 (the real build it copies; task and helper names) | 4th |
| U5 | `ci-and-release` | `.github/workflows/ci.yml`: the change detection job and the four jobs, three of them required, with the documentation-only skip; no release workflow (S11 needs none) | S10 | U2, U4 (task names), U3 (module task names such as `jsTestClasses`) | 5th |
| U6 | `repository-docs-and-rules` | Root `README.md`, `CONTRIBUTING.md` (with its pointer to the organisation's coding rules), `CHANGELOG.md` | S13 | U1–U5 for the commands, names and floor it documents | 6th |
| U7 | `main-protection` | The written procedures for the GitHub settings: read the first run's check names, apply the repository settings before the merge, apply the protection after it within seven days of a green run, prove it in a proof pull request, each write read back from GitHub before the next step; the escape-hatch and later-change commands, whose text `CONTRIBUTING.md` (U6) carries | S12 | U5 (the four job names), the G1 pull request's first green run | 7th, around the merge: the repository settings after the pull request's first green run and before the merge, the protection after the merge |

U2 is the largest unit. It is not split further because the helpers are each twenty to sixty
lines and share one package, one test harness and one set of conventions that call them; two
plans would need the same context, and the seams between the helpers are function calls inside
one build, not boundaries two implementers could work to independently.

### 10.2 Building order, version control and pull-request shape

U1 to U6 are built in order on `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`, and land
in **one pull request** against `main` that closes #3. This issue's research reached `main`
before, through its own documentation pull request, #11 (`Refs #3`). U7's procedures bracket the
merge and change no file: the repository settings after the pull request's first green run and
before the merge, the protection after it.

**The stages.** The units are the stages and the order of building; U4 is built in two parts.
U7 is a procedure around the merge, not a build stage.

| id | name | brief | kind | steps |
| --- | --- | --- | --- | --- |
| U1 | Build definition | The Gradle wrapper, settings, properties, version catalog, root build and repository text rules are in place and the module-less build runs. | work | |
| U2 | Convention layer and build helpers | The build-logic included build, the three convention plugins and the typed helpers compile and pass the build-logic check. | work | |
| U3 | Modules and the BOM | The three modules, their empty API dumps and the BOM build green through the add-a-module path. | work | |
| U4a | Build-logic tests: in-process tests and test wiring | The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check. | work | |
| U4b | Build-logic tests: TestKit suites | The integration, e2e and nonfunctional suites run against a copy of the real build. | work | |
| U5 | CI workflow | The CI workflow runs the four jobs with the documentation-only skip. | work | |
| U6 | Repository documents | The README, CONTRIBUTING and CHANGELOG document the build as built. | work | |

Each stage leaves the build green before the next starts:
- U1's settings include neither `build-logic` nor a module, because Gradle refuses an included
  build or project whose directory is missing. Its root build therefore names no aggregate entry.
  Dokka applies Gradle's `lifecycle-base` plugin, so the root already has `build` and `check`.
- U2 adds `pluginManagement { includeBuild("build-logic") }` in the stage that creates the
  directory, and its `build-logic` compiles on its own (`./gradlew :build-logic:check`).
- U3 adds each module through the "add a module" path, so it is also the first exercise of the
  steps `CONTRIBUTING.md` documents.
- U4a lands the component and deterministic tests with the test-task wiring, and U4b the TestKit
  suites.

**Version control.** Every plan's version-control section cites this paragraph.
- The implementer commits nothing, and no unit is a commit of its own.
- Once U1 to U6 are built and their checks pass, the whole change set is committed as one commit.
  `gradlew` is committed with mode `100755`. The planning documents of this folder
  (`architecture.md`, the seven plans, `consequences.md`, `final-implementation.md`) follow in a
  later commit, with the folder's generated board files (`dashboard.html`, `plan.json`,
  `plan.js`), which no unit writes.
- The checks that need a committed state run after the change-set commit: U1 §8.4 step 5 (with
  B2, B3 and B14), U3's C14 (a fresh clone) and C15 (the composite consumers; U4's M8, M3 and M4),
  U5 §7.1 item 2 and U6's D1 and D7.
- The pull request is opened and merged by the landing. Its description, which becomes the merge
  commit's body, carries the gating record of every unit. It merges with a merge commit once its
  four checks are green and U7's Procedure 1 (the repository settings) is verified.
- No version moves (`0.1.0-SNAPSHOT` stays), nothing is published, and the CHANGELOG entry goes
  under `## [Unreleased]`.
- After the merge, the only change is U7's proof pull request: it has `Refs #3`, closes nothing and
  records the protection as applied in `final-implementation.md`. It also brings the documents and
  the comments of `ci.yml` to three required checks. The rest of the as-built reconciliation of the
  documents lands with the main pull request.
- Deviations are recorded in `final-implementation.md`.

One pull request fits the work:
- every unit is skeleton, with no product code;
- the first run of that pull request is what creates the four check names U7 needs;
- `main` is unprotected until U7, so intermediate merges would be the one window in which direct,
  unchecked changes could reach `main`.

Several pull requests would be the right shape only if a reviewer needed smaller diffs. Under
the organisation's "Planning large work" rule a design spanning more than one pull request gets
a tracking issue with sub-issues; that would make #3 a tracking issue with one sub-issue per
unit, one branch and pull request per sub-issue, `Refs #3` on each and `Closes` on the last, and
U7 moved after the last merge. Nothing in G1 calls for that today.

---

## 11. Risks at the systems level

- **Nothing in the research was run.** Every wiring claim is established from documentation,
  source, sibling builds and one measured MyGameTools outcome, not from executing this
  combination. The first local runs and the first pull-request run are the measurements, and §3
  lists the fallback for each assumption. The order of operations for U7 is built so that no
  irreversible step precedes a green run.
- **Gradle 9.9.4 with KGP 2.4.21.** Two minors past the plugin's documented range. This build,
  with its `js` target, runs on 9.9.2 with Dokka 2.3.1 and prints no deprecation; 9.9.4 is a
  patch release of the same minor, measured on this build before the merge (A4). The fallback
  (9.7.1) is two lines and carries the twelve open advisories of §2; if it is taken, the wrapper
  returns to a fixed release before G7, when the signing key and the Central Portal token are
  first used for this repository.
- **The TestKit job's duration on `windows-latest`** is estimated at 8 to 14 minutes cold on
  Linux-class I/O and up to twice that on Windows. It gates every pull request that changes more
  than documentation. If the first measurement exceeds about 15 minutes, moving the heavy suite
  off the pull-request path is the follow-up (A6).
- **The documentation-only skip** lets a pull request whose files the detection classes as
  documentation merge without running the jobs. The detection counts only files under `docs/`
  and Markdown files, lists a renamed file under its old path too, and runs everything on a push
  to `main`, on a pull request whose diff lists no file, and when it fails or is cancelled.
- **Build-cache masking.** `Test` is cacheable and the build cache is on; without
  `doNotCacheIf` on `:build-logic:test` and the heavy tasks, a run could be loaded from the cache
  without testing changed files. The first runs are read for `FROM-CACHE` on those tasks.
- **Administrators included in the protection** means a pull request stuck on a check that
  cannot pass (a renamed job, a runner outage) blocks the only maintainer until
  `enforce_admins` is removed and restored. The escape hatch is two API calls, recorded in
  `CONTRIBUTING.md`.
- **The BOM's reach to `js` consumers** rests on the least-evidenced step (A2). Its fallback
  leaves `js` consumers unaligned, which matters only once a `js` consumer exists (SpartanUI's
  `js` target, Phase 4).
- **Breaking changes:** none; nothing is published yet and no consumer exists.
- **Cross-repository impact:** none required. The game client includes this build only from
  the split plan's C1; its wrapper is inside the stated floor. SpartanUI copies this build's
  shape when it starts.
- **Concurrency and performance shape:** the build turns on parallel execution and the
  configuration cache; `verifyBomCoverage` reads files only and the BOM's constraints are plain
  project constraints, so nothing configures another project. The nested TestKit runs are
  serialised (`maxParallelForks = 1`) because they share a mutable workspace.
- **Migration:** none; the repository has no build to migrate from. The one existing file the
  design changes materially is `.gitignore`.

---

## 12. Considerations

None. Every point that could have been a call has a determinate answer in §1 and §5, argued from
the subject in §9:
- the wrapper line and the JUnit line;
- how the Gradle 9.0.0 floor is guarded;
- where Dokka is applied, and how an empty site is detected;
- whether administrators are included, and which repository settings accompany the protection;
- how actions are pinned;
- whether the TestKit job gates every pull request that changes code, and whether the nested
  builds share the runner's Gradle home;
- the Dokka styling;
- the gating and uat set definitions;
- how a version bump is released;
- where the coding rules live: in the organisation's Policy and Design Manifesto, with no copy in
  the repository.
