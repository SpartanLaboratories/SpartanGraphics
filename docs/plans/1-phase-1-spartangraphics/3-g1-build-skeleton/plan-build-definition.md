# G1 build skeleton, unit U1: build definition

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage 1 of Phase 1, tracking issue
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md), unit **U1 `build-definition`** (§10.1): system S1, the
  root part of S4 and the file part of S13.
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`. U1 is the **first** stage of the one pull
  request that closes #3.
- **Plans:** the Gradle wrapper, `settings.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`, the root
  `build.gradle.kts`, `.gitignore`, `.gitattributes` and `.editorconfig`.
- **Status:** plan.
- **Citations:** documents by section, code by symbol, never by line number. Findings are cited as `<file> §n` or
  `<file> Fn` and live in [`research/`](research/README.md).

---

## 1. Scope and non-goals

### 1.1 Scope

U1 writes the files every other unit builds on. After it, a clone has a runnable Gradle 9.9.4 wrapper, a build whose
root already loads the Kotlin, Dokka and vanniktech plugins once (the hoist), the version catalog that holds every
version the finished build uses, and the repository files that keep line endings, the wrapper jar and the build output
straight.

| File | System | Section |
| --- | --- | --- |
| `gradle/wrapper/gradle-wrapper.properties`, `gradle/wrapper/gradle-wrapper.jar`, `gradlew`, `gradlew.bat` | S1 | §3.1 |
| `settings.gradle.kts` | S1 | §3.2 |
| `gradle.properties` | S1 | §3.3 |
| `gradle/libs.versions.toml` | S1 | §3.4 |
| `build.gradle.kts` (root) | S1, root part of S4 | §3.5 |
| `.gitignore` | S13 (file part) | §3.6 |
| `.gitattributes` | S13 (file part), S3's anchor rule | §3.7 |
| `.editorconfig` | S13 (file part) | §3.8 |

U1 leaves the build green on its own: with no `build-logic/`, no module and no Kotlin source, the root build
configures, loads the four plugins and runs `help`, `tasks`, `build` and the Dokka aggregate task (§5.1).

### 1.2 Non-goals

- No `build-logic/` and no `pluginManagement { includeBuild("build-logic") }` line (U2; §2.1 says why the line cannot
  be in U1).
- No `include(...)` entry and no `dokka(project(...))` entry (U3; Gradle 9 refuses to run a build whose included
  project has no directory).
- No module, no BOM, no ABI dump, no `kotlin-js-store/` file (U3).
- No workflow file (U5), no `README.md`, `CONTRIBUTING.md` or `CHANGELOG.md` content (U6).
- No GitHub setting (U7). Nothing is pushed or published by this unit.
- No `dependabot.yml`, no `CODEOWNERS`, no `distributionSha256Sum`-less wrapper, no `-all` distribution.
- No second version-catalog file, no `libs` override, no `buildscript {}` block, no `allprojects {}`.

---

## 2. Current state

**Baseline.** `main` @ `6c71ecb`. This issue's research reached `main` through its own documentation pull request #11
(`Refs #3`), and `feature/3-g1-build-skeleton` is cut from `6c71ecb`. (`main` has since moved to `d90f9e4`, pull request
#13, which rewords roadmap documents only and touches no file of this change.) The tracked files outside `docs/` are
`LICENSE` (Apache-2.0), `README.md` (one heading, `# SpartanGraphics`) and `.gitignore`. No build, source or test file
exists.

**Verified in the repository.**

- `.gitignore` is GitHub's Java template plus an "IDE and editor files" section (`.idea/`, `.vscode/`, `.fleet/`,
  `.settings/`, `.nbproject/`, `.project`, `.classpath`, `*.iml`, `*.iws`, `*.ipr`, `*.swp`, `*~`) added by `72a2d6b`,
  which pull request #11 merged. The template's `Package Files` group ignores `*.jar`, which would silently drop
  `gradle/wrapper/gradle-wrapper.jar`; the file ignores `.kotlin/` and nothing under `build/` or `.gradle/`. It ends
  with a newline, and `.idea/` is already ignored.
- No tracked file contains a CR character, so the catch-all `* text=auto eol=lf` of §3.7 renormalises nothing.
- An empty local directory `x/` exists in the working tree; git does not track it (git does not list empty
  directories), and it belongs to no unit.
- `core.autocrlf` is `true` on the development machine, which is the case `.gitattributes` has to survive (M8).

**Verified outside the repository.**

| Fact | Source |
| --- | --- |
| Gradle 9.9.4 (released 2026-12-10) is the current release. `-bin` ZIP checksum `b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b`; wrapper JAR checksum `621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8` (the same JAR as 9.9.0 to 9.9.3) | [services.gradle.org/versions/current](https://services.gradle.org/versions/current); [`gradle-9.9.4-bin.zip.sha256`](https://services.gradle.org/distributions/gradle-9.9.4-bin.zip.sha256); [`gradle-9.9.4-wrapper.jar.sha256`](https://services.gradle.org/distributions/gradle-9.9.4-wrapper.jar.sha256); [gradle.org/release-checksums](https://gradle.org/release-checksums/) |
| Twelve published Gradle advisories affect 9.x releases before 9.9.4: three of 2026-10-07 (GHSA-mvvg-497x-hmj8, GHSA-xwqc-3h47-hg64, GHSA-j5m7-59rp-24f5; high; fixed in 9.8.1), three of 2026-11-10 (GHSA-3cfg-jpcr-gfp3, critical, "Version catalog values run as code in generated accessors"; GHSA-gqrr-4j89-5267, GHSA-pcp8-98xm-c6pr; high; fixed in 9.9.1), four of 2026-11-19 (GHSA-99wf-vhq9-wm2x, TestKit's predictable temporary directory; GHSA-7f7r-77ff-fr6f, snapshot dependencies skipping dependency verification; GHSA-4mf6-7pm2-6wm8, SFTP host keys; GHSA-35pj-rg5r-8rpv, the daemon registry briefly readable; all high; fixed in 9.9.2) and two of 2026-12-10 (GHSA-586q-8676-p43g, critical, a plugin descriptor's `implementation-class` written unescaped into the generated accessors of precompiled script plugins; GHSA-882j-w269-vr32, high, `includeModule` matching as a regular expression; fixed in 9.9.4). **9.9.4 is the first public 9.x release that fixes all twelve**; the other 9.x patch releases are available only through Gradle's paid Security Subscription. The 9.7.1 fallback (`-bin` checksum `acd53f1edaf02f1a8ff99879f8a34b302661a057d9b063ae9e35b552f804d20a`) carries all twelve. This build's exposure to eleven of them is low: it imports no published catalog, declares no SFTP repository, uses no dependency verification, uses no `includeModule`, sets `org.gradle.testkit.dir` and runs TestKit under Gradle's `Test` task, and CI runners are single-user machines. GHSA-586q-8676-p43g reaches it: `build-logic` holds precompiled script plugins and has third-party jars on its compile classpath, and the advisory puts every such build at risk | [gradle/gradle security advisories](https://github.com/gradle/gradle/security/advisories), each advisory's Patches table |
| Gradle's own `gradle-wrapper.properties` at `v9.9.4` holds `distributionBase`, `distributionPath`, `distributionSha256Sum`, `distributionUrl`, `networkTimeout=10000`, `retries=0`, `retryBackOffMs=500`, `validateDistributionUrl=true`, `zipStoreBase`, `zipStorePath` | [`gradle/wrapper/gradle-wrapper.properties` at `v9.9.4`](https://github.com/gradle/gradle/blob/v9.9.4/gradle/wrapper/gradle-wrapper.properties) |
| The `wrapper` task fails when `gradle-wrapper.properties` holds `distributionSha256Sum` and the task is given no sum; it keeps the existing sum only when the Gradle version does not change. Every `wrapper` command that changes the version therefore passes `--gradle-distribution-sha256-sum <that version's -bin sum>`. Since Gradle 9.9 the task also keeps the existing wrapper properties (distribution type, timeouts) when it regenerates the file | [Gradle's wrapper guide](https://docs.gradle.org/current/userguide/gradle_wrapper.html) |
| KGP 2.4.21 documents Gradle 7.6.3 to 9.7.0 as fully supported and permits newer Gradle with possible deprecation warnings; 9.9.4 is two minors past that ceiling. vanniktech's development branch builds on Gradle 9.9.2 with KGP 2.4.21 and Dokka 2.3.0 (commit `4530ec6c`, 2026-11-20) | [kotlinlang.org, Gradle compatibility](https://kotlinlang.org/docs/gradle-configure-project.html); `toolchain-versions-and-pins.md` F1 |
| Dokka 2.3.0 (2026-11-05) prints one `Configuration.setVisible` deprecation on Gradle 9.8 and later. Dokka 2.3.1 (2026-12-08) no longer sets `Configuration.isVisible` on Gradle 9 (Kotlin/dokka#4601), and with it this build prints no deprecation on Gradle 9.9.2 (measured 2026-12-22, `help --warning-mode all` in a copy outside the checkout); 2.3.1 also raises Jackson from 2.22.2 to 2.22.4, which resolves CVE-2026-110879. 2.3.0 removed K1 analysis (this build sets no K1 flag), and `pluginMode=V2Enabled` still applies the V2 plugin with no message | [Dokka 2.3.0 release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.0); [Dokka 2.3.1 release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.1); Dokka's `gradleUtils.kt` at `v2.3.1` |
| Settings plugins cannot read the version catalog; a root `plugins { alias(libs.plugins.x) apply false }` can, and is the hoist point that puts Kotlin, Dokka and vanniktech in one classloader | `build-logic-and-version-catalog.md` F3 |
| Measured on this build: without the two Kotlin `apply false` lines the build fails at configuration (vanniktech's `MavenPublishBasePlugin` cannot reach the Kotlin plugin classes); without those and the vanniktech line Dokka warns that it could not load `KotlinBasePlugin` and documents nothing; without the Dokka line the root script does not compile; without the vanniktech line alone, or one Kotlin line alone, the build stays green | `plan-build-logic-tests.md` §2, "The root hoist, measured on this build" |
| A plugin requested with a version while already on a parent classpath fails (gradle/gradle#20084), so versions appear only in the root block, through the catalog | `build-logic-and-version-catalog.md` F3 |
| `group` and `version` in the root `gradle.properties` are assigned to every project (BOM included) before any script runs; Gradle's runtime flags are read only from the invoking build's root | `build-logic-and-version-catalog.md` F5, F6 |
| The default `repositoriesMode` must stay: the Kotlin/JS plugin adds Node.js and Yarn repositories to projects | `build-logic-and-version-catalog.md` F6 |
| Dokka 2.3.0 and 2.3.1 run the V2 plugin by default; `...pluginMode=V2Enabled` also drops the V1 shims; no `noWarn` line is needed | `dokka-multi-module.md` F1, §6.2; [Dokka 2.3.0 release notes](https://github.com/Kotlin/dokka/releases/tag/v2.3.0) |
| `checkKotlinAbi` compares `lines()` with `lines()`: CRLF cannot fail it, a trailing-newline difference does; `.gitattributes` patterns with a slash in the middle are anchored, so the rule needs a leading `**/`; empty files are exempt from `insert_final_newline` | `abi-validation-across-modules.md` F5, §6.3 |
| A file added on Windows is committed as `100644`; the fix is `git update-index --chmod=+x gradlew`. KGP's lock check ignores line endings | `ci-release-and-branch-protection.md` F12 |
| The daemon heap comes from `org.gradle.jvmargs` in the real `gradle.properties`, which TestKit copies | `testing-build-logic.md` §5 |

### 2.1 Why `includeBuild("build-logic")` is not in U1

Gradle fails configuration for an `includeBuild` whose directory is missing, and `build-logic/` is created by U2. The
`pluginManagement { includeBuild("build-logic") }` block therefore arrives with U2, in the stage that creates the
directory (architecture §10.2), for the same reason the `include(...)` entry arrives with U3's module directories.
After U3 the settings file holds both, which is S1's end state.

### 2.2 Assumptions

Facts the plan relies on and could not establish, each with what changes if it is false.

| Assumption | If false |
| --- | --- |
| `:dokkaGeneratePublicationHtml` succeeds on a root with no module to aggregate. It has not been observed. | The task is dropped from U1's pre-commit table (§5.1) and first runs from U3, when the aggregate has modules. Nothing else in U1 changes. |
| `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8` is large enough for the Kotlin/JS and Dokka work, and not too large for `macos-latest` (7 GB). The figure is an estimate, and the TestKit daemon's heap was never measured (`testing-build-logic.md` §8). | An out-of-memory failure on a first run raises the figure, or memory pressure on `macos-latest` lowers it: one line of `gradle.properties` (§3.3). |
| The `wrapper` task writes the keys of §3.1 in the order shown. The expected text is Gradle's own file at `v9.9.4`. | The generated file wins, and the B checks assert only the `distributionUrl` and `distributionSha256Sum` lines. |
| IntelliJ IDEA and other editors honour `unset` in the `.editorconfig` sections of §3.8. The EditorConfig specification supports it; it has not been observed in the IDE (B12). | An editor may append a newline to an ABI dump, and `checkKotlinAbi` fails loudly on the next run; no data is lost. |
| The JDK that runs Gradle 9.9.4 is JDK 21, the development machine's. The wrapper and the foojay resolver need no other, and Gradle 9's minimum is JDK 17. | A JDK below the minimum Gradle 9.9.4 supports fails at wrapper start-up; the fix is to run the wrapper with a supported JDK, and nothing in U1's files changes. |

---

## 3. Design

U1 is configuration only. Its design is the content of its files; everything in the finished build that other units add
reaches these files through the seams of §6.

```mermaid
flowchart LR
  subgraph U1[U1: files this plan writes]
    wrap[gradle/wrapper + gradlew]
    set[settings.gradle.kts<br/>foojay, repositories, rootProject.name]
    props[gradle.properties<br/>group, version, flags]
    cat[gradle/libs.versions.toml]
    root[build.gradle.kts<br/>hoist + dokka block]
    repo[.gitignore .gitattributes .editorconfig]
  end
  cat -->|libs.plugins.* aliases| root
  set -.->|U2 adds pluginManagement includeBuild| bl[build-logic/]
  cat -->|from files ../gradle/libs.versions.toml| bl
  set -.->|U3 adds include| mods[graphics-bom, graphics-core, graphics-desktop]
  root -.->|U3 adds dokka project entries| mods
  props -->|group, version| mods
  repo -->|api dumps, gradlew, yarn.lock rules| mods
  wrap -->|9.9.4 -bin, checksum| ci[U5 workflows validate the jar]
```

Solid arrows are what exists after U1; dashed arrows are the additions of later units.

### 3.1 The Gradle wrapper

The wrapper pins Gradle 9.9.4, the `-bin` distribution, with its published checksum.

**`gradle/wrapper/gradle-wrapper.properties`** (the generated file is authoritative; this is the expected text, which is
Gradle's own key set at `v9.9.4` plus the 9.9.4 checksum and URL):

```properties
distributionBase=GRADLE_USER_HOME
distributionPath=wrapper/dists
distributionSha256Sum=b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b
distributionUrl=https\://services.gradle.org/distributions/gradle-9.9.4-bin.zip
networkTimeout=10000
retries=0
retryBackOffMs=500
validateDistributionUrl=true
zipStoreBase=GRADLE_USER_HOME
zipStorePath=wrapper/dists
```

The file carries no comments: Gradle regenerates it and drops them, and the plan records the reasoning instead.

- **`-bin`, not `-all`:** the sources are not needed and the download is smaller; the IDE fetches sources on demand.
- **`distributionSha256Sum`:** the wrapper aborts when the downloaded distribution does not match, so a swapped or
  corrupted ZIP never runs.
- **`validateDistributionUrl=true`:** Gradle's default; it makes the wrapper reject a URL that is not a Gradle
  distribution.

**`gradle/wrapper/gradle-wrapper.jar`, `gradlew`, `gradlew.bat`:** produced by Gradle 9.9.4 itself. They are byte for
byte the files Gradle 9.9.2 produces: the JAR checksum is the same (§2), and Gradle's wrapper script templates are
unchanged between `v9.9.2` and `v9.9.4`.

**How they are generated.** The wrapper cannot bootstrap itself, so the first run uses any installed Gradle (for
example the wrapper of a sibling checkout: `../MyGameTools/gradlew -p .`). The order matters because the JAR and scripts
come from the Gradle that runs the task:

1. Create the files of §3.2 to §3.8 first, so the working tree holds a valid build and `.gitattributes` is in force
   before any wrapper file is written.
2. From the repository root run, with any Gradle 9.0.0 or newer (no Gradle is on the PATH of the development machine;
   the sibling wrapper `../MyGameTools/gradlew -p .` is 9.7.1):
   ```
   gradle wrapper --gradle-version 9.9.4 --distribution-type bin \
       --gradle-distribution-sha256-sum b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b
   ```
   Step 1 wrote the root build, so the `wrapper` task configures it, and that resolves vanniktech 0.37.0, whose
   minimum is Gradle 9.0.0 (enforced through `org.gradle.plugin.api-version`); an older Gradle fails at plugin
   resolution.
3. Run the same command with the new wrapper (`./gradlew wrapper ...`, same arguments). This second run is what makes
   `gradle-wrapper.jar` and the scripts 9.9.4's own: the first run copies them from whichever Gradle was installed.
4. Record `sha256sum gradlew gradlew.bat gradle/wrapper/*`, run the command a third time and confirm the checksums are
   unchanged: the generation is idempotent.
5. `gradlew` must be recorded as mode `100755`. A file added from Windows is recorded as `100644`, and without the
   executable bit `./gradlew` fails on Linux and macOS with "Permission denied"
   (`ci-release-and-branch-protection.md` F12); `git update-index --chmod=+x gradlew` sets the bit on a file already in
   the index. The change-set commit (architecture §10.2) carries `gradlew` at `100755`, and §8.4 step 5 checks it
   on the committed tree.

A tree that already holds the wrapper of an earlier Gradle 9 version takes steps 2 to 4 with `./gradlew` in place of
the installed Gradle: the first `./gradlew wrapper ...` runs on the earlier version and writes the properties of §3.1,
and the second runs on 9.9.4, which it downloads with the checksum enforced. From a 9.9.2 wrapper the properties file
is expected to be the only file that changes; `git diff --stat -- gradlew gradlew.bat gradle/wrapper/` shows it.

**How the result is verified** (checks B1 to B6, §5.1):

- the JAR's SHA-256 equals the wrapper JAR checksum published for 9.9.4 (`621008af...daf8`);
- the properties file holds the 9.9.4 URL and the checksum above, character for character;
- `./gradlew --version` prints `Gradle 9.9.4`, and the first invocation downloads the distribution with the checksum
  enforced;
- `git ls-files -s gradlew` prints mode `100755` (from the committed tree, §8.4 step 5);
- CI's `gradle/actions/setup-gradle` validates the JAR again against Gradle's published list (U5).

**Fallback (A4).** If the first run shows an incompatibility between Gradle 9.9.4 and KGP 2.4.21, Dokka 2.3.1 or
vanniktech 0.37.0, the properties file changes in two lines:
`distributionUrl` to `gradle-9.7.1-bin.zip` and `distributionSha256Sum` to
`acd53f1edaf02f1a8ff99879f8a34b302661a057d9b063ae9e35b552f804d20a`. The JAR and the scripts need not change: any
published wrapper JAR bootstraps any distribution and passes validation (the 9.9.2 JAR, which is the 9.9.4 JAR,
bootstraps 9.7.1). Regenerating
them with 9.7.1 (JAR checksum `7a9ce74cff467ca1bf60a4fcd9f05185acceda4d0f382434d393e17864262c5d`) is optional; when it
uses the `wrapper` task, the command passes
`--gradle-distribution-sha256-sum acd53f1edaf02f1a8ff99879f8a34b302661a057d9b063ae9e35b552f804d20a`, because the task
fails when the properties hold `distributionSha256Sum` and it is given none. Nothing else in the repository changes.
**9.7.1 carries all twelve open advisories** listed in §2 (the three fixed in 9.8.1, the three fixed in 9.9.1, the four
fixed in 9.9.2 and the two fixed in 9.9.4), which is why it is used only for an incompatibility that actually shows.

### 3.2 `settings.gradle.kts`

```kotlin
plugins {
    // Settings plugins cannot read the version catalog, so this is the one version outside gradle/libs.versions.toml.
    // It lets the JDK 21 toolchain the library modules request be provisioned when it is not installed.
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}

dependencyResolutionManagement {
    // The default repositoriesMode is kept on purpose: the Kotlin/JS plugin adds Node.js and Yarn distribution
    // repositories to projects, and FAIL_ON_PROJECT_REPOS or PREFER_SETTINGS would reject them.
    repositories { mavenCentral() }
}

// Names the build, not an artifact: the root project publishes nothing. A composite consumer must not have a project
// of the same name; includeBuild(...) { name = "..." } is the escape hatch.
rootProject.name = "SpartanGraphics"
```

- `gradle/libs.versions.toml` is imported as `libs` by Gradle's convention, so no `versionCatalogs {}` block is written.
- There is no `pluginManagement {}` block. Plugins resolve from the Gradle Plugin Portal, the default, which hosts the
  Kotlin, Dokka, vanniktech and foojay plugins. U2 adds `pluginManagement { includeBuild("build-logic") }` as the
  **first statement** (Gradle requires `pluginManagement` before `plugins`).
- There is no `include(...)`. U3 adds `include("graphics-bom", "graphics-core", "graphics-desktop")` after
  `rootProject.name`.

### 3.3 `gradle.properties`

```properties
# Project identity. Gradle assigns group and version to EVERY project (the root and the BOM included) before any script
# runs, so no allprojects {} block or convention plugin sets them. `version` is the one version line of the repository:
# every publication, the BOM included, carries it, and a version bump changes it. A user-level
# ~/.gradle/gradle.properties would override this file; CI may pass -Pversion=.
group=io.github.spartanlaboratories
version=0.1.0-SNAPSHOT

# Runtime flags for THIS build's own invocations. Gradle reads org.gradle.* only from the root build of an invocation,
# so a composite consumer that includes this build runs with its own flags, not these.
org.gradle.configuration-cache=true
org.gradle.parallel=true
org.gradle.caching=true

# Daemon heap for the Kotlin/JS and Dokka work. Setting org.gradle.jvmargs replaces Gradle's defaults (-Xmx512m and a
# 384m metaspace cap), so the metaspace cap is restated; the Kotlin compile daemon inherits these arguments. TestKit
# copies this file into its workspace, so the build-logic test daemons get the same heap as a developer's.
# The 2g figure is an estimate; raise it if a first run ends in an OutOfMemoryError.
org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8

kotlin.code.style=official

# Dokka runs its V2 Gradle plugin by default; V2Enabled also drops the disabled V1 task and configuration shims.
# There is deliberately no ...pluginMode.noWarn line: it only silences a V1 message that V2 modes never print.
org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled
```

**`org.gradle.jvmargs` (U1's decision).** The reason for setting it: with the property absent the daemon runs with
Gradle's 512 MB default, and the Kotlin compile daemon inherits it; a KMP module with a `js` target, the Dokka workers
and the nested TestKit builds (U4) are the heavy parts of this build, and an out-of-memory failure on a developer's
machine or a runner is a wrong-looking failure. `-Xmx2g` fits `macos-latest` (7 GB) with the Kotlin daemon and a test JVM
beside it. `-Dfile.encoding=UTF-8` makes the daemon's encoding independent of the platform when this build runs on JDK 17
(Gradle 9's minimum), where the Windows default is not UTF-8; the scripts contain a `©`. A composite consumer's
invocation reads its own `gradle.properties`, not this one, so the line governs this repository's own runs, the CI jobs
and the nested TestKit builds. The value is unmeasured (Assumptions, §2.2).

The `version=` line keeps the exact shape `version=<value>` with no spaces and no quotes: `RepositoryContractTest` (U4)
parses it with a line match, and a version bump is a change of this one line (architecture S11).

### 3.4 `gradle/libs.versions.toml`

The catalog:

```toml
# The one place a version is written, except the foojay resolver, a settings plugin that cannot read this file
# (it is literal in settings.gradle.kts). The root build and build-logic read the same [plugins] aliases, so
# the two cannot load different plugin versions. kotlin("test") has no entry: its version follows the Kotlin plugin.

[versions]
kotlin             = "2.4.21"   # the compiler and the Kotlin Gradle plugin
kotlin-floor       = "2.2.0"    # consumer floor: the stdlib pin; language and API version 2.2 are derived from it
dokka              = "2.3.1"
vanniktech-publish = "0.37.0"
kotlin-logging     = "8.0.7"
slf4j              = "2.0.20"
logback            = "1.6.8"    # the JVM test backend
junit              = "5.14.4"   # junit-bom; the newest 5.x release, the line kotlin-test-junit5 2.4.21 is tested against
mockk              = "1.14.12"

[libraries]
kotlin-stdlib-floor     = { module = "org.jetbrains.kotlin:kotlin-stdlib", version.ref = "kotlin-floor" }
kotlin-logging          = { module = "io.github.oshai:kotlin-logging", version.ref = "kotlin-logging" }
slf4j-api               = { module = "org.slf4j:slf4j-api", version.ref = "slf4j" }
logback-classic         = { module = "ch.qos.logback:logback-classic", version.ref = "logback" }
junit-bom               = { module = "org.junit:junit-bom", version.ref = "junit" }
junit-jupiter           = { module = "org.junit.jupiter:junit-jupiter" }                # version from junit-bom
junit-platform-launcher = { module = "org.junit.platform:junit-platform-launcher" }     # version from junit-bom
mockk                   = { module = "io.mockk:mockk", version.ref = "mockk" }

[plugins]
kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
kotlin-jvm           = { id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
dokka                = { id = "org.jetbrains.dokka", version.ref = "dokka" }
vanniktech-publish   = { id = "com.vanniktech.maven.publish", version.ref = "vanniktech-publish" }
```

- Library entries have no consumer until U2 and U3; the file is the final one so no later unit edits a version here.
- The accessor names `kotlin` (leaf) and `kotlin.floor` coexist in Gradle's generated accessors; `build-logic` does not
  use the accessors but the string lookups of `Catalog.kt` (U2).
- Bumping JUnit to 6.x is the one `junit` line.

### 3.5 Root `build.gradle.kts`

```kotlin
// The root project holds no source. It hoists the plugins every module uses (below) and aggregates the modules' API
// documentation into one Dokka site; every other concern lives in a module script or a build-logic convention plugin.

plugins {
    // Hoist every plugin the modules use into the ROOT classpath so Gradle shares ONE copy of each with every project.
    // The build-logic conventions apply these ids with no version. Without the two Kotlin lines the build fails at
    // configuration: vanniktech's publish plugin cannot reach the Kotlin plugin classes, and its message says to apply
    // both from the root with `apply false`. Without the Kotlin and vanniktech lines Dokka cannot load
    // KotlinBasePlugin: it only logs a warning (which also prescribes this block) and documents nothing, which
    // verifyDokkaSourceSets turns into a failure. Without the Dokka line the dokka {} block below does not compile.
    // Versions are written only here, through the catalog aliases build-logic also reads: naming a version anywhere
    // else fails with "plugin is already on the classpath with an unknown version" (Gradle #20084).
    // A plugin a module starts to use (AGP in the Android phase) is added here, with its version in the catalog.
    // One alias per line, exactly as written: build-logic's tests remove these lines by line match to pin the failures
    // above. The two Kotlin ids are one jar; both are listed so that each module kind's plugin is visibly covered.
    alias(libs.plugins.kotlin.multiplatform) apply false
    alias(libs.plugins.kotlin.jvm) apply false
    alias(libs.plugins.vanniktech.publish) apply false
    alias(libs.plugins.dokka) // applied, not 'apply false': the root is the aggregate
}

dokka {
    moduleName = "SpartanGraphics"

    pluginsConfiguration.html {
        // Dokka's default theme, with only a footer. This block styles the aggregate's pages; each module renders its
        // own pages with its own HTML configuration, so the same text is set per module in build-logic's Docs.kt
        // (SpartanBuild.DOKKA_FOOTER). It is the one string this build states twice.
        footerMessage = "© 2026 Spartan Laboratories"
    }
}
```

- The root applies Dokka but no Kotlin plugin, so Dokka's adapter registers no source set at the root and prints no
  warning there.
- There is no `dependencies { dokka(project(...)) }` block: U3 adds it between `plugins` and `dokka`, one entry per
  library module and never `graphics-bom`.
- The text contains `©` (U+00A9). The file is UTF-8 without BOM, which `.editorconfig` (`charset = utf-8`) enforces.

### 3.6 `.gitignore`

The file on `main` (GitHub's Java template plus an "IDE and editor files" section) is replaced by the Gradle, Kotlin and
IDE set. The package-file rules of the template are kept so a stray build artefact is not committed, and the one
repository-owned jar is un-ignored. BlueJ and J2ME entries (the template's first lines) are dropped: nothing in this
toolchain produces them. Every rule of `main`'s "IDE and editor files" section stays: `.idea/`, `.vscode/`, `.fleet/`,
`.settings/`, `.nbproject/`, `.project`, `.classpath`, `*.iml`, `*.iws`, `*.ipr`, `*.swp` and `*~` each appear below.

```gitignore
# Compiled classes, logs and JVM crash dumps
*.class
*.log
hs_err_pid*
replay_pid*

# Package files: build artefacts are never committed...
*.jar
*.war
*.nar
*.ear
*.zip
*.tar.gz
*.rar
# ...except the one jar the repository owns. This negation must stay below the *.jar rule above.
!gradle/wrapper/gradle-wrapper.jar

### Gradle and Kotlin ###
.gradle/
build/
# The Kotlin package com.spartanlabs.graphics.build (and its test mirror) is a directory named build: without these
# negations the rule above would drop build-logic's source files from git.
!**/src/main/**/build/
!**/src/test/**/build/
# Kotlin Gradle plugin session data
.kotlin/
node_modules/
# kotlin-js-store/ is NOT ignored: its yarn.lock is committed so Kotlin/JS resolves the same npm packages everywhere.

### IntelliJ IDEA ###
.idea/
*.iws
*.iml
*.ipr
out/
!**/src/main/**/out/
!**/src/test/**/out/

### Other editors ###
.fleet/
.vscode/
.classpath
.project
.settings/
.nbproject/
.apt_generated
.factorypath
.springBeans
.sts4-cache
bin/
!**/src/main/**/bin/
!**/src/test/**/bin/
.nb-gradle/
/nbproject/private/
/nbbuild/
/dist/
/nbdist/
*.swp
*.swo
*~
*.bak

### Operating systems ###
.DS_Store
Thumbs.db
```

- **The wrapper jar.** `!gradle/wrapper/gradle-wrapper.jar` is anchored to the repository root (it has a slash in the
  middle) and works because `gradle/` and `gradle/wrapper/` are not themselves ignored.
- **The `build` package negations** are load-bearing: `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/` and
  `build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/graphics/build/` are source directories named `build`
  (the `**` between `src/main` and `build` matches the intermediate package directories). The same negations are written
  for `out/` and `bin/` as in the sibling repositories. They do not un-ignore `build-logic/build/` or a module's
  `build/`, which are not below `src/main` or `src/test`.
- **IDE entries** keep every rule of `main`'s "IDE and editor files" section. `.nbproject/` is the only one this set
  lacks (it has `.nb-gradle/` and `/nbproject/private/` instead), so it is in the "Other editors" group. `.idea/` is already ignored on `main`.
- **Dashboard folders.** The `build/`, `out/` and `bin/` rules, at any depth, also ignore a folder of that name under
  `docs/dashboards/`. A system board's slug must therefore not be one of those names (WebTools' `build` system board is
  `gradle-build`), or the rule needs a negation.

### 3.7 `.gitattributes`

```gitattributes
# Normalise line endings: LF in the index and, because of eol=lf, in every checkout, Windows included.
* text=auto eol=lf

# Windows batch scripts keep CRLF in the working tree so cmd.exe runs them; the index still holds LF.
*.bat text eol=crlf
*.cmd text eol=crlf

# gradlew is a shell script: CRLF in a checkout breaks its shebang on Linux and macOS. Its executable bit is not an
# attribute: it is mode 100755 in the index (git update-index --chmod=+x gradlew), which CI re-checks.
gradlew text eol=lf
*.sh text eol=lf

# ABI reference dumps stay LF in the index and in every checkout. checkKotlinAbi compares line by line, so line endings
# cannot fail the check; this keeps `git diff` empty after updateKotlinAbi and the files identical on every OS.
# The leading **/ is required: a pattern with a slash in the middle is relative to this file, so `api/*.api` would
# match only /api/ and never graphics-core/api/. `*` also covers the *.klib.api name.
**/api/*.api text eol=lf

# The stored Yarn lock stays LF whichever system wrote it; the build's lock check ignores line endings.
kotlin-js-store/**/yarn.lock text eol=lf

# Binaries: the wrapper jar and images are never diffed or normalised.
*.jar binary
*.png binary
*.jpg binary
*.jpeg binary
*.gif binary
*.ico binary
*.zip binary

# Generated wrapper files stay out of language statistics.
gradlew linguist-vendored
gradlew.bat linguist-vendored
```

- The three explicit rules (`**/api/*.api`, `gradlew`, `kotlin-js-store/**/yarn.lock`) are redundant with the catch-all
  `* text=auto eol=lf` on purpose: they are the stated contract, survive a later change of the catch-all, and are the
  exact lines `RepositoryContractTest` (U4) looks for. Each must stay on its own line, spelled as above.
- The comment above the `api` rule corrects GeneralTools' wording: the plugin compares line by line, not byte for byte
  (`abi-validation-across-modules.md` F5). The correction costs nothing there and is recorded in the architecture §7.3.

### 3.8 `.editorconfig`

```editorconfig
# https://editorconfig.org: shared editor defaults for this repository.
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 4
max_line_length = 120

[*.{kt,kts}]
# Kotlin official style, matching kotlin.code.style=official in gradle.properties.
ij_kotlin_allow_trailing_comma = true
ij_kotlin_allow_trailing_comma_on_call_site = true

[*.{yml,yaml,json}]
indent_size = 2

[*.md]
# Two trailing spaces are a Markdown line break.
trim_trailing_whitespace = false

[*.bat]
# Matches .gitattributes: batch files are CRLF in the working tree.
end_of_line = crlf
indent_style = tab

[**/api/*.api]
# Generated by updateKotlinAbi and compared line by line: a trailing-newline difference fails checkKotlinAbi, so no
# editor or formatter may rewrite these files. (An empty dump is exempt from insert_final_newline by the specification;
# a non-empty one already ends with a newline.)
insert_final_newline = unset
trim_trailing_whitespace = unset
max_line_length = unset

[kotlin-js-store/**/yarn.lock]
# Written by Yarn; the build's lock check compares the content, so leave it exactly as Yarn wrote it.
insert_final_newline = unset
trim_trailing_whitespace = unset
```

- The `[**/api/*.api]` section is the EditorConfig side of the ABI contract of `abi-validation-across-modules.md` F5:
  `insert_final_newline = false` would be wrong for non-empty dumps and `true` is harmless, so the section unsets both
  rather than choosing.
- `max_line_length = 120` is the limit the Kotlin sources and build scripts of this repository keep; the embedded
  scripts of this plan keep it too.

---

## 4. File-by-file changes

Every file is created; the only existing file that changes is `.gitignore` (replaced). Logging, `Result` and KDoc do not
apply: U1 holds no Kotlin class or function, so there is no signature, no `Result` and no log event. The failure
behaviour of each file is therefore the build tool's, listed here so a reader knows what a wrong edit does.

| Path | Action | Content | Failure behaviour if wrong |
| --- | --- | --- | --- |
| `gradle/wrapper/gradle-wrapper.properties` | create | §3.1 | wrong checksum or URL: the wrapper aborts before running anything (fail-fast) |
| `gradle/wrapper/gradle-wrapper.jar` | create, generated | §3.1 | not Gradle's own: CI wrapper validation fails (U5) |
| `gradlew` | create, generated, mode `100755` | §3.1 | `100644`: "Permission denied" on Linux and macOS; U5's compile jobs check the bit first |
| `gradlew.bat` | create, generated | §3.1 | none for U1 |
| `settings.gradle.kts` | create | §3.2 | a syntax error fails configuration; a wrong foojay version fails plugin resolution |
| `gradle.properties` | create | §3.3 | a wrong `group` breaks composite substitution (`RepositoryContractTest`, `CompositeConsumerFloorTest`); a wrong `version` shape breaks `RepositoryContractTest`'s parse and every publication's version |
| `gradle/libs.versions.toml` | create | §3.4 | a malformed entry fails settings; a typo in an alias used by the root fails the root script's compilation |
| `build.gradle.kts` | create | §3.5 | removing the two Kotlin hoist lines fails configuration where the publish plugin applies; removing them with the vanniktech line is caught by `verifyDokkaSourceSets` (U2); removing the Dokka line fails the script's compilation. `DokkaSourceSetGuardTest` (U4) pins the first two (measured: U4 §2) |
| `.gitignore` | replace | §3.6 | a missing negation drops build-logic sources from git silently, caught by B7 and by U4's checks that see the files |
| `.gitattributes` | create | §3.7 | a missing `**/` leaves `graphics-core/api/` un-normalised, caught by `RepositoryContractTest` |
| `.editorconfig` | create | §3.8 | none at build time; an IDE reformat of a dump is caught by `checkKotlinAbi` |

**Logging.** None to add. The only observable events are Gradle's own: the wrapper's download line, the "Configuration
cache entry stored/reused" lines, and the `--warning-mode all` deprecation list, which §5.1 records.

---

## 5. Test plan

### 5.1 The gating set: a process

The gating set is the pre-commit run plus the manual checks below, with outcomes recorded in the pull request's
description (the gating record).

**The pre-commit run at U1.** The full run `./gradlew check :build-logic:test -PtestSet=component,deterministic`
applies from U2 on (it tests something from U3 and U4): at U1 there is no `build-logic`, so `:build-logic:test` does not
exist. The root already has `check` and `build`, because `org.jetbrains.dokka` applies Gradle's `lifecycle-base` plugin
(`DokkaBasePlugin` at Dokka `v2.3.0`, unchanged at `v2.3.1`: "apply the lifecycle-base plugin so the clean task is
available"); at U1 they have
no work. What runs at U1:

| Command | Expectation |
| --- | --- |
| `./gradlew --version` | prints `Gradle 9.9.4`; the first call downloads the distribution with the checksum enforced |
| `./gradlew help` | succeeds; the build configures with the four plugins on the root classpath |
| `./gradlew help` (second run) | "Reusing configuration cache." |
| `./gradlew tasks --all` | lists `dokkaGenerate`, `dokkaGeneratePublicationHtml` and the other root Dokka tasks |
| `./gradlew :dokkaGeneratePublicationHtml` | succeeds with no module to aggregate; record the files under `build/dokka/html/` |
| `./gradlew build` and `./gradlew check` | succeed with no work: the lifecycle tasks come from Dokka's `lifecycle-base`; from U3 they aggregate the modules' tasks |

**U1's manual checks** (outcomes in the pull request's description; named B1 to B14 so they do not collide with U4's
M1 to M10):

| # | Check | Expectation |
| --- | --- | --- |
| B1 | `sha256sum gradle/wrapper/gradle-wrapper.jar` | `621008afc4f5d59357fcf06ffa644dd5aade5e091bdc363742710445f73cdaf8` |
| B2 | `git ls-files -s gradlew gradle/wrapper/gradle-wrapper.jar` | `gradlew` is `100755`; the jar is `100644` and present |
| B3 | `git ls-files --eol gradlew gradlew.bat` | `gradlew`: `i/lf w/lf attr/text eol=lf`; `gradlew.bat`: `i/lf w/crlf attr/text eol=crlf` |
| B4 | `curl -sL https://services.gradle.org/distributions/gradle-9.9.4-bin.zip.sha256` | equals `distributionSha256Sum` (an independent re-read of the published value) |
| B5 | a third `./gradlew wrapper --gradle-version 9.9.4 --distribution-type bin --gradle-distribution-sha256-sum b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b` | the checksums of `gradlew`, `gradlew.bat` and `gradle/wrapper/*` are unchanged (§3.1 step 4) |
| B6 | `./gradlew buildEnvironment` | the root classpath holds `kotlin-gradle-plugin` 2.4.21, `dokka-gradle-plugin` 2.3.1 and `gradle-maven-publish-plugin` 0.37.0, i.e. the catalog's versions |
| B7 | `git check-ignore -v` on `gradle/wrapper/gradle-wrapper.jar`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Catalog.kt`, `build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/X.kt`, `kotlin-js-store/yarn.lock` | each reports **not ignored** (exit 1, or a `!` rule); and `build-logic/build/x`, `graphics-core/build/x`, `.gradle/x`, `.kotlin/x`, `.idea/x`, `node_modules/x` are ignored |
| B8 | `git check-attr text eol -- graphics-core/api/graphics-core.klib.api graphics-desktop/api/graphics-desktop.api api/x.api kotlin-js-store/yarn.lock gradlew` | all `text: set`, `eol: lf` (the `**/` anchor reaches module `api/` directories and the root one) |
| B9 | `./gradlew help --warning-mode all` | record every deprecation; expected: none (A4). With Dokka 2.3.1 this build printed none on Gradle 9.9.2 (2026-12-22, a copy outside the checkout); Dokka 2.3.0's `Configuration.setVisible` deprecation is gone. This is the first run of M6 |
| B10 | `./gradlew help --isolated-projects` | a free baseline for M5: record the problems, which must come only from KGP's js target (KT-80311), not from the root script |
| B11 | the line ends of the new text files, read by git itself: `git ls-files --eol -co --exclude-standard -- .editorconfig .gitattributes .gitignore build.gradle.kts gradle.properties gradle/libs.versions.toml gradle/wrapper/gradle-wrapper.properties gradlew settings.gradle.kts`; and a look for BOM and trailing whitespace in the same files (`grep -nE ' +$'`). Git reads the bytes, so the result does not depend on how a shell hands a CR to a pattern: `grep -c $'\r'` can count 0 on a file that holds CRs in Git Bash | every file shows `w/lf` (LF only, no CR; `gradlew.bat` is B3's); no trailing whitespace, UTF-8 without BOM, every file ends with a newline |
| B12 | open the root in IntelliJ IDEA | `libs.plugins.*` accessors resolve in `build.gradle.kts`; the `.editorconfig` is read (this is the U1 part of M10) |
| B13 | `git status --short` after the files are written | the new and changed entries are exactly the files of §8.2 (the issue folder's documents aside); no `.idea/` entry (ignored) |
| B14 | `git ls-files -s .gitattributes .gitignore .editorconfig settings.gradle.kts gradle.properties build.gradle.kts gradle/libs.versions.toml` | all `100644` |

B2, B3 and B14 read the index, so they run on the committed tree together with §8.4 step 5; the other checks run before
the change-set commit.

**U4's manual checks that touch U1's files** (referenced by number, defined in `research/testing-build-logic.md` §6.7 as
reclassified into the gating set, not redefined here):

| M | Touches U1 through | When it runs |
| --- | --- | --- |
| M1 | the `apply false` lines of the root `plugins {}` block: removing the two Kotlin lines fails configuration where the publish plugin applies; removing the vanniktech line as well makes Dokka warn and the guard fail | once U2 and U3 exist; this plan fixes the shape of those three lines (§3.5) |
| M2, M3, M4 | `gradle.properties`, the catalog and the root build as read by a Gradle 9.0.0 consumer and by the repository's wrapper line | after U2 and U3 |
| M5 | the root script (B10 is its early baseline) | rerun with the modules from U3 |
| M6 | the wrapper and the plugin versions (B9 is its first run) | at G1 and at every wrapper or plugin bump |
| M8 | `.gitattributes` and the `api` dumps under `core.autocrlf=true` | after U3 writes the dumps |
| M9 | the footer in the root `dokka {}` block | after U3 gives the aggregate modules |
| M10 | the catalog and root script in the IDE (B12 is its U1 part) | after U2 |

### 5.2 The automated sets: U4's classes that cover U1's files

U1 adds no Kotlin, so it adds no test. These classes of `plan-build-logic-tests.md`
(`research/testing-build-logic.md` §6.2) exercise U1's files; their paths are
`build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/graphics/build/<Class>.kt`.

| Set | Class | What it locks down of U1's files |
| --- | --- | --- |
| integration (in-process) | `integration.graphics.build.RepositoryContractTest` | `gradle.properties` holds `group=io.github.spartanlaboratories` and a `version=` line; `.gitattributes` holds the line `**/api/*.api text eol=lf`; every `include(...)` of `settings.gradle.kts` names an existing directory and every directory with a `build.gradle.kts` is included (vacuously true at U1; it bites from U3) |
| integration | `integration.graphics.build.DokkaSourceSetGuardTest` | the hoist's **negative controls**: with the two Kotlin `apply false` lines removed from the copied root `plugins {}` block, configuration fails where the publish plugin applies; with the vanniktech line removed as well, Dokka warns and `verifyDokkaSourceSets` fails; `:dokkaGeneratePublicationHtml --dry-run` lists `dokkaGenerateModuleHtml` for each library directory (reads the root `dokka(project(...))` entries U3 adds) |
| integration | `AbiGuardTest`, `PublishedMetadataTest`, `CompilerContractTest` | run on a copy of the real build, so on U1's settings, catalog, properties (`version` in the published metadata) and root script |
| e2e | `e2e.graphics.build.CompositeConsumerFloorTest` | U1's files evaluated by Gradle 9.0.0 and its embedded Kotlin 2.2.0 inside a consumer's composite: the catalog syntax, the root script (`libs.plugins.*`, the `dokka {}` block), `group`-based substitution |
| nonfunctional | `nonfunctional.graphics.build.ConfigurationCacheTest` | `org.gradle.configuration-cache=true` and the hoisted root: store, then reuse, with the guard tasks running on the reused entry, and the Dokka guard failing again on a reused entry where Dokka no longer warns |

What U1 asks of U4 (an interface, §6): the assertions above need the exact file shapes of §3 (one alias per line in the
root block; `version=` and `group=` at line start without spaces; the three `.gitattributes` lines spelled as in §3.7).
Beyond `RepositoryContractTest`'s inventory, the executable bit, the wrapper checksum and the `gradlew` / `yarn.lock`
attribute lines are checked in the gating set (B1 to B3, B8) and in CI (U5's bit check and wrapper validation), not by a
nested test; U4 may add the two attribute lines to `RepositoryContractTest` at no cost.

### 5.3 The uat set

None. U1 ships no public API and nothing a downstream developer uses directly: what a consumer meets in G1 is
packaging, which the integration and e2e sets decide mechanically (architecture §1, R12).

### 5.4 What cannot be automated

- That the development machine's `core.autocrlf=true` checkout leaves `git status` clean (M8).
- That the IDE imports the catalog and `.editorconfig` correctly (B12, M10).
- The executable bit on a fresh Windows checkout is covered only by CI's Linux and macOS jobs (U5), not by a local test.

---

## 6. Interfaces with sibling units

**U1 provides (names exactly as the sibling plans use them).**

| To | What | Shape U1 fixes |
| --- | --- | --- |
| U2 `build-logic-conventions` | the catalog `gradle/libs.versions.toml` | exactly §3.4; `build-logic/settings.gradle.kts` imports it with `from(files("../gradle/libs.versions.toml"))`; the `[plugins]` aliases `kotlin-multiplatform`, `kotlin-jvm`, `dokka`, `vanniktech-publish` are the four it turns into plugin-marker dependencies; `Catalog.kt` reads `[versions]` `kotlin-floor` and the `[libraries]` aliases by string |
| U2 | the hoist | the root `plugins {}` block of §3.5; conventions apply the four ids with no version |
| U2 | `settings.gradle.kts` insertion point | U2 adds `pluginManagement { includeBuild("build-logic") }` as the **first** statement; U3 then adds the `include(...)` line |
| U2 | `gradle.properties` | `group`, `version` are not visible to the included `build-logic`; conventions read `project.group` and `project.version` of the consuming project |
| U3 `modules-and-bom` | `settings.gradle.kts` | U3 adds `include("graphics-bom", "graphics-core", "graphics-desktop")` after `rootProject.name`; each module directory exists in the same stage |
| U3 | root `build.gradle.kts` | U3 adds `dependencies { dokka(project(":graphics-core")); dokka(project(":graphics-desktop")) }` between `plugins` and `dokka`; never the BOM |
| U3 | `.gitattributes`, `.editorconfig`, `.gitignore` | the dumps `graphics-core/api/graphics-core.api`, `graphics-core/api/graphics-core.klib.api`, `graphics-desktop/api/graphics-desktop.api` (0 bytes) are covered by `**/api/*.api text eol=lf`; `kotlin-js-store/yarn.lock` is covered by `kotlin-js-store/**/yarn.lock text eol=lf` and is not ignored; module `build/` directories are ignored |
| U3 | `gradle.properties` | `version=0.1.0-SNAPSHOT` is the one version every publication, the BOM included, carries |
| U4 `build-logic-tests` | the files it copies into `RealBuildWorkspace` | settings, root build, properties, catalog, `.gitattributes` (U4 §5.2 owns the full copy list); `RepositoryContractTest` reads `gradle.properties` and `.gitattributes`; the hoist negative control removes the two Kotlin alias lines by line match; `ConfigurationCacheTest` relies on `org.gradle.configuration-cache=true`; the heavy tasks inherit `org.gradle.jvmargs` through the copied file |
| U4 | `.gitignore` | `build-logic/src/test/kotlin/.../graphics/build/` classes are not ignored (§3.6) |
| U5 `ci-and-release` | the wrapper | Gradle 9.9.4 `-bin`; the jar's published checksum `621008af...daf8` (for `setup-gradle`'s validation); `gradlew` is `100755` and LF; Windows runs `gradlew.bat` |
| U5 | `gradle.properties` | any CI step that reads `version=` does so by line match and strips `\r`; the key is at line start with no spaces |
| U6 `repository-docs-and-rules` | facts to document | the single `version=` line in `gradle.properties` and the artifacts sharing it; Gradle 9.9.4 with 9.7.1 as the documented fallback (two properties lines; 9.7.1 carries all twelve open advisories of §2); the composite-consumer floor Gradle 9.0.0; the `org.gradle.jvmargs` value; `kotlin-js-store/` is committed; the `.editorconfig` and `.gitattributes` rules; the module-add path edits `settings.gradle.kts` and the root `dokka(project(...))` list |
| U7 `main-protection` | none | U1 holds no GitHub state |

**U1 consumes.** Nothing from a sibling: it is first. It consumes the architecture and the findings cited above.

**U1 does not depend on any file another unit creates.** The only coupling runs the other way: U2 and U3 edit two of
U1's files at the insertion points above.

---

## 7. Risks and edge cases

| Risk | Effect | Handling |
| --- | --- | --- |
| Gradle 9.9.4 with KGP 2.4.21, Dokka 2.3.1, vanniktech 0.37.0 (A4) | two minors past KGP's documented range; this build ran on Gradle 9.9.2 with Dokka 2.3.1 and printed no deprecation (2026-12-22), and 9.9.4 is a patch release of the same minor; vanniktech's development branch builds on 9.9.2 | B6, B9 record it; fallback: two lines of `gradle-wrapper.properties` to 9.7.1 (§3.1); revisit before G7, the first release |
| The 9.7.1 fallback | 9.7.1 carries all twelve open Gradle advisories (§2); 9.9.4 is the first public 9.x release that fixes all twelve | the fallback is used only for an incompatibility that actually shows; this build's exposure to eleven of them is low (§2: no published catalog, no SFTP repository, no dependency verification, no `includeModule`, TestKit under the `Test` task with `org.gradle.testkit.dir` set, single-user CI runners), and GHSA-586q-8676-p43g reaches `build-logic`'s precompiled script plugins |
| Wrapper JAR from the wrong Gradle | first generation with an older Gradle leaves its JAR | the second generation run (§3.1 step 3); B1 compares the checksum |
| `gradlew` committed `100644` | Linux and macOS jobs fail | `git update-index --chmod=+x` (step 5) and B2; U5 re-checks in CI |
| `*.jar` ignore rule kept below its negation | wrapper jar silently untracked | the negation is placed after the rule (§3.6); B7; `git status` shows the jar as new |
| `build/` ignore swallows `graphics/build` Kotlin packages | build-logic sources silently not committed | the two negations (§3.6); B7 |
| Dokka's aggregate with zero modules | behaviour not observed (the research never ran it) | the run of `:dokkaGeneratePublicationHtml` records it; if it fails with no module, the task is dropped from U1's pre-commit run and runs from U3 (Assumptions, §2.2) |
| `org.gradle.jvmargs` too small or too large | OOM on a runner, or memory pressure on `macos-latest` (7 GB) | 2 GB is an estimate (Assumptions, §2.2); read the first CI runs; one-line change |
| Changing `jvmargs` starts a new daemon | a one-off cost on the first run | none needed |
| `-Dfile.encoding=UTF-8` in `org.gradle.jvmargs` | none on JDK 21 (already UTF-8); decouples JDK 17 runs | kept for the composite-consumer floor |
| Hoist shape | measured (U4 §2): without the Kotlin lines configuration fails where the publish plugin applies; without them and the vanniktech line Dokka documents nothing; without the Dokka line this script does not compile; the vanniktech line alone, or one Kotlin line alone, can go with the build still green | the lines stay as written: each line has a measured failure behind it or keeps the plugin beside the Kotlin plugin that vanniktech's and Dokka's own messages tell to hoist; `DokkaSourceSetGuardTest` pins the first two failures (A1: they hold across plugin bumps) |
| `kotlin-floor` and `kotlin` accessor names collide | a build-logic script using generated accessors would see a nested provider | `build-logic` uses string lookups (`Catalog.kt`); the root uses only `libs.plugins.*` |
| `unset` in `.editorconfig` unsupported by an older editor plugin | an editor may still append a newline to a dump | `checkKotlinAbi` fails loudly (B-level: the first `updateKotlinAbi` diff); no data loss |
| `.gitattributes` `* text=auto eol=lf` on existing files | renormalisation of existing files | none: no tracked file contains CR (checked §2); `.bat` files get CRLF only in the working tree |
| A user-level `~/.gradle/gradle.properties` overriding `version` or flags | a local build differs from CI | stated in the file's comment (§3.3); CI has no user-level file |
| Breaking changes, cross-repo impact | none: nothing is published, no sibling repository is touched | n/a |

---

## 8. Version control

### 8.1 Branch and place in the sequence

- The branch `feature/3-g1-build-skeleton` is cut from `main` @ `6c71ecb`. This issue's research reached `main` through
  its own documentation pull request #11 (`Refs #3`). (`main` has since moved to `d90f9e4`, pull request #13, which
  rewords roadmap documents only and touches no file of this change.)
- U1 is the **first** stage of the single pull request that closes #3. The units are built in the order U1, U2, U3, U4a,
  U4b, U5, U6, each leaving the build green before the next starts.
- No version bump (`0.1.0-SNAPSHOT` is the starting value); nothing is published.

### 8.2 U1's files and the change-set commit

Architecture §10.2: the implementer commits nothing and no unit is a commit of its own. Once U1 to U6 are built and
their checks pass, the whole change set is committed as one commit; the planning documents of this folder follow in a
later commit. `gradlew` is committed with mode `100755`. U1's files are:

- `gradle/wrapper/gradle-wrapper.properties`, `gradle/wrapper/gradle-wrapper.jar`, `gradlew` (mode `100755`),
  `gradlew.bat`;
- `settings.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`, `build.gradle.kts`;
- `.gitignore` (changed), `.gitattributes`, `.editorconfig`.

This plan and `architecture.md` are planning documents of the issue folder; they are not U1's files. The check that
needs a committed state is §8.4 step 5 (with B2, B3 and B14).

No version bump; nothing is published. Deviations are recorded in `final-implementation.md`.

### 8.3 Not carried

- The issue folder's board files (`dashboard.html`, `plan.json`, `plan.js`) are generated and are no unit's files.
- `.idea/` is already ignored on `main`; the empty local `x/` folder is not tracked.

### 8.4 Order of work

1. `.gitignore`, `.gitattributes`, `.editorconfig` (so the wrapper files are written under the rules).
2. `gradle/libs.versions.toml`, `gradle.properties`, `settings.gradle.kts`, `build.gradle.kts`.
3. The wrapper (§3.1 steps 2 to 5).
4. §5.1 commands and B1 to B14; record the outcomes for the pull request's description.
5. After the change-set commit (architecture §10.2), confirm `git ls-files -s gradlew` shows mode `100755` from the
   committed tree.

---

## 9. Documentation impact

The levels are the four documentation levels: 1 inline documentation (line comments and KDoc), 2 the API reference Dokka
generates from the KDoc, 3 plan documents, READMEs, CHANGELOGs and `CONTRIBUTING.md`, 4 boards.

- **Level 1.** The line comments in every file of §3: the hoist, the foojay version outside the catalog, the
  `repositoriesMode` default, the `.gitattributes` anchor, the `build` package negations, the `jvmargs` value, the
  footer's two places. These are the lines a reader would otherwise delete. There is no KDoc: U1 holds no Kotlin class,
  function or interface.
- **Level 2.** No KDoc, so nothing for Dokka to render from U1. The root `dokka {}` block (§3.5) fixes the aggregate
  site's name and footer, which U3's modules and the generated site then carry.
- **Level 3.** The contract with composite consumers and CI: `group` / `version` in `gradle.properties`, the wrapper's
  checksum and the executable bit, the `.gitattributes` rules, the 9.7.1 fallback and its twelve open advisories. They are
  documented in `CONTRIBUTING.md` by U6 (§6, U6 row). `architecture.md` holds the topology (S1, §6.2) and the order of
  building (§10.2): it states the settings with the `pluginManagement` block and the `include(...)` list as S1's end
  state, which U2 and U3 complete. The CHANGELOG entry for G1 is U6's, under `## [Unreleased]`.
- **Level 4.** None: the issue board is generated and no unit writes it.
- **README currency.** U1 adds a build step (the wrapper), a dependency set (the catalog) and a module-less root. The root
  `README.md` is rewritten by U6, in the same change set; the state after U1 keeps its one heading, which is accepted
  because the change set is what lands on `main` and the README changes in it. No module README changes here.

---

## 10. Considerations

None. Every call this unit makes has a determinate answer in the architecture or in §3 (the `jvmargs` value and the
`.gitignore` set are stated as design).
