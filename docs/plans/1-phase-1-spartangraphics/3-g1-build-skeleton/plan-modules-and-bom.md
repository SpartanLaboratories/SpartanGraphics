# G1 build skeleton, unit U3 `modules-and-bom`: implementation plan

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton", the first stage of Phase 1
  ([#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md), unit **U3 `modules-and-bom`** (§10.1), systems
  **S6 (project part)** and **S7**, added through the "add a module" path of §8.3.
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`; this unit is the third stage of the
  single change that closes #3 (U1, U2, **U3**, U4a, U4b, U5, U6 in order; version control is in §10).
- **What this plans:** the three module build scripts (`graphics-core`, `graphics-desktop`,
  `graphics-bom`) with their POM text, the lines each module adds to U1's `settings.gradle.kts` and root
  `build.gradle.kts`, the BOM and its `verifyBomCoverage` hook, the three zero-byte ABI dumps written by
  `updateKotlinAbi`, `kotlin-js-store/yarn.lock`, the handling of the empty source trees, and the three
  module READMEs.
- **Status:** plan.
- **Version:** no bump; the build stays at `0.1.0-SNAPSHOT`.
- **Citations:** documents by section, code by symbol, never by line number. Findings are cited as
  `<file>.md §n` or `<file>.md Fn` (all under [`research/`](research/)).

---

## 1. Scope and non-goals

**In scope** (architecture §10.1, U3):

- `graphics-core/build.gradle.kts`, `graphics-desktop/build.gradle.kts`, `graphics-bom/build.gradle.kts`,
  each with its POM `name` and `description`.
- Each module added through the six steps of §8.3: its `include(...)` entry, its BOM list entry, its
  `dokka(project(...))` entry (the two library modules only), its committed ABI dump (the two library
  modules only).
- The BOM: `java-platform`, `spartangraphics.publishing`, the constraint list, no `allowDependencies()`,
  and the `verifyBomCoverage` task hooked to `check`.
- `graphics-core/api/graphics-core.api`, `graphics-core/api/graphics-core.klib.api`,
  `graphics-desktop/api/graphics-desktop.api`, all 0 bytes, produced by `./gradlew updateKotlinAbi`.
- `kotlin-js-store/yarn.lock`, written by the first `js` resolution and committed.
- The empty source trees (§4.5).
- `graphics-core/README.md`, `graphics-desktop/README.md`, `graphics-bom/README.md`.
- The gating checks that first become runnable when the modules exist (§7).

**Non-goals** (architecture §4, plus this unit's edges):

- No Kotlin source, no test source, no resource file in any module; no LWJGL, GeneralTools,
  kotlinx.coroutines or `graphics-gl` dependency; no third-party `api` dependency.
- No convention, helper or task class: `spartangraphics.kmp-library`, `spartangraphics.jvm-library`,
  `spartangraphics.publishing`, `VerifyBomCoverage`, `bomCoverageProblems`, `configureDokka()` and
  `guardPublicApi()` are U2's. This unit calls them.
- No wrapper, catalog, `gradle.properties`, `.gitignore`, `.gitattributes` or `.editorconfig` content:
  U1's. This unit adds one line to U1's `settings.gradle.kts` and one block to U1's root
  `build.gradle.kts`, nothing else in either.
- No automated test class: the 17 classes are U4's. No workflow file: U5's. No root `README.md`,
  `CONTRIBUTING.md` or `CHANGELOG.md`: U6's.
- No publication, no signing, no release.
- No module beyond the three (`graphics-gl`, `graphics-test`, `assets-core`, `audio-*`, Android, web).

---

## 2. Requirements and acceptance criteria

Restated from architecture §1 for the files this unit owns.

| # | Requirement (architecture ref) | Accepted when |
| --- | --- | --- |
| Q1 | Three Gradle projects with the stated kinds and targets (R1) | `./gradlew build` is green with no `src/` directory in any module; `./gradlew projects` lists exactly `:graphics-bom`, `:graphics-core`, `:graphics-desktop` |
| Q2 | Folder = project name = artifactId under `io.github.spartanlaboratories` (R2) | the `include(...)` names equal the folder names; the generated POMs and `.module` files carry the artifactIds `graphics-core`, `graphics-core-jvm`, `graphics-core-js`, `graphics-desktop`, `graphics-bom`; the composite check M3 resolves `graphics-desktop` with no substitution rule |
| Q3 | One version in one place, carried by every artifact including the BOM (R3) | every generated POM and `.module` of every module shows `0.1.0-SNAPSHOT`, and the BOM's four constraints `requires` the same string; nothing in the three scripts names a version |
| Q4 | No LWJGL, GeneralTools, kotlinx.coroutines, `graphics-gl` (R4) | `./gradlew :graphics-core:dependencies :graphics-desktop:dependencies` shows only the Kotlin stdlib, the BOM, the logging/test sets the conventions add, and `graphics-core` under `graphics-desktop` |
| Q5 | The generated metadata shows the floor (R7) | `org.gradle.jvm.version: 21` and `kotlin-stdlib` `requires 2.2.0` on every JVM variant of `graphics-core` and `graphics-desktop` (`toolchain-versions-and-pins.md` §6.5) |
| Q6 | Three zero-byte dumps committed; `check` fails on an unrecorded public-API change; the BOM has none (R9) | `git hash-object` prints blob `e69de29bb2d1d6434b8b29ae775ad8c2e48c5391` for each of the three (`git ls-files -s` shows it once the change set is committed); `check --dry-run` lists both `checkKotlinAbi` tasks and none for the BOM |
| Q7 | Dokka builds each library module's javadoc jar; the root aggregates one site; an empty module does not fail; the BOM gets no Dokka (R10) | `./gradlew :dokkaGeneratePublicationHtml javadocJars` is green; `build/dokka/html` holds the "All modules" index; `verifyDokkaSourceSets` exists in both library modules and not in the BOM |
| Q8 | A forgotten step of the "add a module" path fails a required check (§8.3) | the table in §4.6 holds when each negative control of §7.1 is run once |
| Q9 | A README per module (R16) | the three files exist with the contents of §5.9 to §5.11 |
| Q10 | Each stage leaves the build green; from this one the full build is green (§10.2) | `./gradlew build` and `./gradlew :build-logic:check` are green after this stage, and on a fresh clone of the change-set commit (C14) |

---

## 3. Current state

**Baseline.** `main` @ `6c71ecb`. This issue's research reached `main` through its own documentation pull
request #11 (`Refs #3`), and `feature/3-g1-build-skeleton` is cut from `6c71ecb`. (`main` has since moved to
`d90f9e4`, pull request #13, which rewords roadmap documents only and touches no file of this change.) No
build, source or test file exists at the baseline. U1 and U2 are built before this unit, so every
statement about their files is a statement about what their plans specify.

**What U1 and U2 provide** (`plan-build-definition.md`, `plan-build-logic-conventions.md`):

- U1 and U2: `settings.gradle.kts` with `pluginManagement { includeBuild("build-logic") }` (added by U2),
  the foojay resolver, `rootProject.name = "SpartanGraphics"` and **no `include(...)`**; `gradle.properties` with
  `group=io.github.spartanlaboratories` and `version=0.1.0-SNAPSHOT`; the catalog; the root
  `build.gradle.kts` with the hoisted `plugins {}` block and `dokka { ... }` and **no
  `dokka(project(...))` entry**; `.gitignore` (keeps `kotlin-js-store/` and `api/` tracked, ignores
  `build/`, `.kotlin/`, `node_modules/`); `.gitattributes` holding `**/api/*.api text eol=lf` and
  `kotlin-js-store/**/yarn.lock text eol=lf`.
- U2: the convention ids `spartangraphics.kmp-library`, `spartangraphics.jvm-library`,
  `spartangraphics.publishing`; the public class `com.spartanlabs.graphics.build.VerifyBomCoverage`
  (`moduleScripts: ConfigurableFileCollection`, `kotlinMultiplatformModules: SetProperty<String>`,
  `kotlinJvmModules: SetProperty<String>`); `SpartanBuild.BOM_PROJECT_PATH = ":graphics-bom"`. The
  library conventions declare the `api(platform(":graphics-bom"))` edge (`commonMain` for KMP, `api` for
  JVM), the floor, the ABI guard, the test sets, `coordinates(group, name, version)` and the common
  POM block (licence, developers, scm); Dokka is applied only for the two Kotlin kinds.

**Facts this unit rests on** (each from the findings, re-verified in the research README
"Verification results"):

- A project constraint on a KMP project yields the root coordinate only; the target publications are
  children of the root, so `graphics-core-jvm` and `graphics-core-js` need string constraints. Maven
  consumers and the POMs Gradle writes name `graphics-core-jvm`. A BOM with `api(platform(...))` from each
  module is Gradle's documented alignment shape and has no cycle (`kmp-bom-alignment.md` F1-F3, §6.1).
- `enforcedPlatform` and `strictly` leak to consumers; neither is used. `allowDependencies()` is not
  called, so a stray dependency in the platform fails fast (`kmp-bom-alignment.md` F1, F6).
- vanniktech 0.37.0's `JavaPlatform()` publishes pom packaging with no javadoc or sources jar
  (`kmp-bom-alignment.md` F7). Neither Dokka nor an ABI task reaches a project that applies no Kotlin
  plugin (`dokka-multi-module.md` §6.3; `abi-validation-across-modules.md` F2).
- The JVM dump file is `<project.name>.api`, the klib dump `<project.name>.klib.api`, both beside the
  module in `api/`. With no source the JVM dump is 0 bytes and, with no `js` klib, so is the klib dump;
  `checkKotlinAbi` requires a committed reference for every dump the plugin writes and accepts it empty
  (`abi-validation-across-modules.md` F3, F4).
- Dokka registers one documented source set per Kotlin source set when it can see the Kotlin plugin,
  even when the source root does not exist; with no declarations it exits "Nothing to document" and the
  task succeeds (`dokka-multi-module.md` F4, F5).
- `check` on `graphics-core` runs the `js` test task's dependencies even with no tests, so a cold Gradle
  home downloads Node.js and Yarn and `kotlinNpmInstall`/`kotlinStoreYarnLock` run
  (`testing-build-logic.md` F4). The stored Yarn lock is copied only when none exists, is compared line
  by line ignoring line endings, and defaults to `FAIL` on mismatch; GeneralTools' migrated build, whose
  web targets held no source, wrote `kotlin-js-store/yarn.lock` (the Mocha tooling closure) from
  `./gradlew build` (GeneralTools `docs/plans/7-kotlin-multiplatform/plan-kmp-build.md`, "What the
  migrated build does while the web targets have no sources" and §6.5).
- Precedent for module scripts: MyGameTools' `gametools-core/build.gradle.kts` and
  `gametools-net/build.gradle.kts` (one convention id, `mavenPublishing { pom { name; description } }`,
  inter-module `api(project(...))`). The difference here is that the coordinates come from the
  publishing convention, so the module script holds no `coordinates(...)` call.

### 3.1 Assumptions

Architecture §3 lists A2, A3, A4, A5 and A9; this unit is where each is first measured on real modules
(checks C8, C10, C5, C4, C11) and its fallback is in §8. In addition this plan relies on:

| # | Assumption | If false |
| --- | --- | --- |
| S1 | U1 and U2 are built as their plans state (names, files and public class as listed in §3 and §9.2) | the implementer adapts the three scripts and the two edits to the built text and records the difference in `final-implementation.md` |
| S2 | The `api`, `mavenPublishing` and `dokka` accessors resolve in the module and root scripts (the conventions apply `java-library`, vanniktech and Dokka before the script body, and the root applies Dokka) | step 2 of §6 fails at `./gradlew projects`; the cause is in U2's convention or U1's root block, and the fix is made there as a recorded deviation |
| S3 | The `js` test tooling resolves npm packages and `kotlinStoreYarnLock` stores a lock even with no `js` test source | no lock is committed (R6) |
| S4 | A zero-source KMP module with a `js` target assembles without error | R12 |
| S5 | vanniktech names the publication of a `java-platform` and of a `kotlin("jvm")` project `maven` | task names are read from `tasks --all`; nothing in the committed files depends on the name |

---

## 4. Design

### 4.1 Shape

```mermaid
flowchart LR
  subgraph settings[settings.gradle.kts - U1 file, one line added]
    inc["include(graphics-bom, graphics-core, graphics-desktop)"]
  end
  subgraph root[root build.gradle.kts - U1 file, one block added]
    dk["dependencies { dokka(core); dokka(desktop) }"]
  end
  subgraph bom[graphics-bom: java-platform]
    lists["kmpModules / jvmModules"]
    cons["constraints: core, core-jvm, core-js, desktop"]
    ver["verifyBomCoverage -> check"]
  end
  core["graphics-core<br/>kmp-library"]
  desk["graphics-desktop<br/>jvm-library"]
  conv["U2 conventions"]

  inc --> bom
  inc --> core
  inc --> desk
  core -->|plugins id| conv
  desk -->|plugins id| conv
  bom -->|plugins id publishing| conv
  desk -->|"api(project(':graphics-core'))"| core
  conv -.->|"api(platform(':graphics-bom'))"| bom
  lists --> cons
  cons -.->|constraint, not a dependency| core
  cons -.->|constraint| desk
  ver -.->|reads */build.gradle.kts| core
  ver -.-> desk
  dk --> core
  dk --> desk
```

Solid arrows are declared dependencies or calls; dashed arrows are constraints or file reads that add no
Gradle dependency.

### 4.2 The module scripts hold only what a convention cannot

Per architecture §6.2 ("a module script contains nothing a convention can hold"), each script reduces to
one convention id, POM text and inter-module edges:

- `graphics-core`: `id("spartangraphics.kmp-library")` and the POM name and description. It declares no
  dependency: the BOM, the stdlib floor, logging and test sets come from the convention.
- `graphics-desktop`: `id("spartangraphics.jvm-library")`, `api(project(":graphics-core"))` and the POM
  text. `api` (not `implementation`) because `graphics-core` types appear in `graphics-desktop`'s public
  signatures from G5, and because composite consumers must see `graphics-core` as a project
  substitution through root coordinates.
- `graphics-bom`: `java-platform`, `id("spartangraphics.publishing")`, the two module lists, the
  constraints, the POM text and the coverage task.

No script sets `group`, `version`, `coordinates(...)`, a Kotlin option, a toolchain, a test dependency or
a Dokka option.

### 4.3 The BOM

- Four constraints, all at the BOM project's own `version` (the one `gradle.properties` line):
  `graphics-core` and `graphics-desktop` by `project(...)` notation (published as root coordinates), and
  `graphics-core-jvm` and `graphics-core-js` by string. `bomGroup`/`bomVersion` are read from the BOM
  project at the top level of the script, because inside a task or POM block `group`/`name` resolve to
  the task's or POM's property.
- The string constraints are the only entries a consumer's Maven resolution can use; the project
  constraints are what Gradle's resolution aligns. Both are needed (`kmp-bom-alignment.md` F2, F3).
  The BOM never uses `strictly`, so `endorseStrictVersions` has nothing to endorse and nothing leaks.
- The two lists are the single place the BOM is told about a module. `verifyBomCoverage` is configured
  from the same two lists, so the constraints and the check cannot drift apart, and `moduleScripts` reads
  every `*/build.gradle.kts` under the repository root (`isolated.rootProject.projectDirectory`, the
  Isolated-Projects-safe form).
- The scan classifies a script by the convention id it contains, after U2's `classify` strips `//` and
  `/* */` comments; U4's `BomCoverageProblemsTest` pins this ("a convention id inside a comment does not
  classify a script"). A string is not stripped. As hygiene, **no script in this unit names a
  `spartangraphics.*-library` id anywhere except in its own `plugins {}` block**, not in a comment or a
  string, so the result never depends on the stripping: `graphics-bom/build.gradle.kts` is scanned too, and
  an id outside code could classify the BOM as a library module. Comments in the three scripts say "the KMP
  library convention" and "the JVM library convention".
- Error path: a module missing from a list, a listed module with no directory or of the other kind, or an
  unknown `spartangraphics.*-library` id fails `check` with U2's `GradleException` listing every problem,
  one per line. A dependency declared in the platform instead of a constraint fails Gradle's own
  configuration check. A missing or extra constraint string for a target publication fails no `check`
  task in G1; `BomCoverageGuardTest` maps `generatePomFileFor<Target>Publication` tasks to BOM entries.

### 4.4 The aggregate and the include list

- `include("graphics-bom", "graphics-core", "graphics-desktop")` goes into `settings.gradle.kts` after
  `rootProject.name = "SpartanGraphics"`. Alphabetical order, one call.
- The root gains one `dependencies {}` block with two `dokka(project(...))` lines. The list is
  hand-written and **never contains the BOM** (it applies no Kotlin plugin, so Dokka would register no
  source set for it and `verifyDokkaSourceSets` is not applied there). `dokka(...)` is the accessor the
  root's applied Dokka plugin provides.

### 4.5 Empty source trees

Git does not track empty directories, and none of the tools needs one:

- Gradle treats a missing source directory as `NO-SOURCE`; the Kotlin Gradle plugin does not require the
  default source roots to exist; Dokka registers a documented source set per Kotlin source set whether or
  not its root exists (`dokka-multi-module.md` F4).
- **Nothing is committed under any `src/`.** No `.gitkeep`, no placeholder `.kt`. A placeholder would have
  to be deleted by the first G2 commit and is checked by nothing; its only effect would be to put a
  non-Kotlin file in a source root. The first G2 commit creates `src/commonMain/kotlin/...` (and the other
  roots as needed) with the first declaration and the regenerated dumps.
- Consequence for U4: its harness must create parent directories when it writes a probe file into a
  copied module (`graphics-desktop/src/main/kotlin/Probe.kt`, `graphics-core/src/commonMain/kotlin/...`,
  `.../src/commonTest/kotlin/...`). Listed in §9.2.

### 4.6 The "add a module" path as exercised here

This unit performs the six steps for each module; U6's `CONTRIBUTING.md` documents the same six steps.
Each forgotten step fails a required check (architecture §8.3):

| # | Step | Done here in | Forgotten step is caught by |
| --- | --- | --- | --- |
| 1 | Create the folder, with its `README.md` and `build.gradle.kts` | `graphics-*/README.md`, `graphics-*/build.gradle.kts` | `RepositoryContractTest` (U4, integration set): `include(...)` against directories with a `build.gradle.kts` |
| 2 | Add it to `include(...)` | `settings.gradle.kts` | `RepositoryContractTest` (a directory with a `build.gradle.kts` that is not included). `verifyBomCoverage` scans files and does not read the settings, so it does not catch this; a module that is listed in the BOM but not included fails the BOM's `project(...)` constraint at configuration |
| 3 | Script of one convention id, POM text, inter-module `api` edges | the three scripts | `verifyBomCoverage` reports an unknown `spartangraphics.*-library` id |
| 4 | Add it to `kmpModules` or `jvmModules` in the BOM | `graphics-bom/build.gradle.kts` | `verifyBomCoverage`, in `check` |
| 5 | Add `dokka(project(":<module>"))` in the root build (library modules, never the BOM) | root `build.gradle.kts` | `DokkaSourceSetGuardTest`'s `--dry-run` assertion (U4); no `check` task fails in G1 |
| 6 | Run `updateKotlinAbi`, review, commit the dumps (library modules) | the three `api/*.api` files | `checkKotlinAbi`, in `check`; also `RepositoryContractTest` |

The BOM itself skips steps 4 to 6 (it is not a library module).

### 4.7 Failure handling, logging, paradigm

- These are build scripts: no Kotlin signature is added, so no `Result` is returned and nothing is
  thrown by code written here. The failure paths are the guards above (`verifyBomCoverage`,
  `checkKotlinAbi`, Gradle's platform check, `verifyDokkaSourceSets` in U2's wiring); every one is an
  expected failure that fails the build with a message naming the repair. There is no programmer-error
  path in this unit's text.
- Style: immutable `val` lists, `forEach` over the lists to build the constraints, no mutable state, no
  `afterEvaluate`, no cross-project access.
- Logging: no log statement is added. The events this unit relies on are Gradle's lifecycle output and
  U2's `info` line from `verifyDokkaSourceSets` ("Dokka documents [...] in :graphics-core"), which the
  gating record captures with `--info` (§7.1, C10).

---

## 5. File-by-file changes

Order of the list is the order of the implementation steps in §6.

### 5.1 `settings.gradle.kts` (U1's file, one line added)

Add after `rootProject.name = "SpartanGraphics"`:

```kotlin
// Folder name = Gradle project name = artifactId. A new entry here also needs: the BOM list in
// graphics-bom/build.gradle.kts, a dokka(project(...)) line in the root build (library modules only),
// and a committed ABI dump (CONTRIBUTING.md, "Adding a module").
include("graphics-bom", "graphics-core", "graphics-desktop")
```

Nothing else in the file changes. If U1's built file already carries a comment block at that point, the
new lines go beneath it.

### 5.2 `build.gradle.kts` (root, U1's file, one block added)

Add between the `plugins {}` block and the `dokka { ... }` block:

```kotlin
dependencies {
    // The aggregate site's module list is hand-written: one line per library module, i.e. per project that
    // applies a Kotlin plugin. Never add graphics-bom: it has no Kotlin plugin, so Dokka would register no
    // source set for it. A forgotten line fails no `check` task; the --dry-run assertion of build-logic's
    // Dokka guard test does.
    dokka(project(":graphics-core"))
    dokka(project(":graphics-desktop"))
}
```

If U1's built root script already contains a `dependencies {}` block (its plan does not call for one),
merge the two lines into it instead of adding a second block.

### 5.3 `graphics-core/build.gradle.kts` (new)

```kotlin
plugins {
    id("spartangraphics.kmp-library")
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics Core")
        description.set(
            "SpartanGraphics core: the renderer-independent graphics model and the backend contracts. " +
                "Kotlin Multiplatform, for the JVM and JS targets."
        )
    }
}
```

No dependency block: the BOM, the stdlib floor, logging and the test sets come from the convention.

### 5.4 `graphics-desktop/build.gradle.kts` (new)

```kotlin
plugins {
    id("spartangraphics.jvm-library")
}

dependencies {
    // Root coordinate of the KMP module: a composite consumer substitutes project names, never the
    // per-target artifacts (graphics-core-jvm), and Gradle selects the jvm variant by attributes.
    api(project(":graphics-core"))
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics Desktop")
        description.set(
            "SpartanGraphics desktop backend for the JVM: window, input and OpenGL rendering on LWJGL."
        )
    }
}
```

The description states the artifact's purpose at its first release (G5 fills it); `graphics-desktop`
holds no LWJGL dependency in G1.

### 5.5 `graphics-bom/build.gradle.kts` (new)

```kotlin
import com.spartanlabs.graphics.build.VerifyBomCoverage

plugins {
    // Constraints only. allowDependencies() is deliberately not called, so a dependency added here by
    // mistake fails at configuration instead of publishing.
    `java-platform`
    // vanniktech publishing; for a java-platform project it selects JavaPlatform(): pom packaging, no
    // javadoc jar, no sources jar, no Dokka, no Kotlin plugin and so no ABI task.
    id("spartangraphics.publishing")
}

// Every artifact this repository publishes, by module kind, and nothing else (no tests, samples or tooling).
// Adding a module to settings.gradle.kts means adding it to one of these lists; verifyBomCoverage (below)
// fails `check` when a list and the module scripts on disk disagree.
val kmpModules = listOf("graphics-core")     // publications: <name> (root), <name>-jvm, <name>-js
val jvmModules = listOf("graphics-desktop")  // publication:  <name>

// The BOM project's own group and version. gradle.properties assigns the same values to every project, so
// they equal each module's. Read here, not inside a block, where `group` and `name` mean something else.
val bomGroup = group.toString()
val bomVersion = version.toString()

dependencies {
    constraints {
        kmpModules.forEach { module ->
            // A project constraint publishes the ROOT coordinate only: Kotlin's per-target publications are
            // children of the root component. This line is what Gradle consumers align on.
            api(project(":$module"))
            // The per-target publications need string constraints. Maven consumers, and the POMs Gradle writes
            // for JVM modules, name <module>-jvm; <module>-js serves a Gradle consumer that skips the root.
            // A new target (for example wasmJs, which publishes <module>-wasm-js) needs its own line here;
            // BomCoverageGuardTest (target completeness) fails until it is added.
            api("$bomGroup:$module-jvm:$bomVersion")
            api("$bomGroup:$module-js:$bomVersion")
        }
        jvmModules.forEach { module -> api(project(":$module")) }
    }
}

mavenPublishing {
    pom {
        name.set("SpartanGraphics BOM")
        description.set("Bill of materials that keeps every SpartanGraphics artifact on one version.")
    }
}

val verifyBomCoverage = tasks.register<VerifyBomCoverage>("verifyBomCoverage") {
    group = "verification"
    description = "Fails when a library module on disk is missing from the BOM lists, or listed but absent."
    // File text only: no access to another project's state, so the task is configuration-cache and
    // Isolated-Projects safe.
    moduleScripts.from(fileTree(isolated.rootProject.projectDirectory) { include("*/build.gradle.kts") })
    kotlinMultiplatformModules.set(kmpModules)
    kotlinJvmModules.set(jvmModules)
}

tasks.named("check") { dependsOn(verifyBomCoverage) }
```

Rules for editing this file: keep the comments free of convention-id strings (§4.3);
keep both lists as plain `listOf(...)` of string literals (the coverage scan and U4's `RepositoryContractTest`
do not parse them, but U6's "add a module" step names them verbatim).

Published BOM content at the snapshot version (what gating check C7 compares against; the release shape
of `kmp-bom-alignment.md` §6.4 with `0.1.0-SNAPSHOT` in place of `0.1.0` and `org.gradle.status:
integration` in place of `release`): four `dependencyManagement` rows in the POM and four
`dependencyConstraints` in each of the two variants (`apiElements`, `runtimeElements`) of the `.module`,
each `{"requires": "0.1.0-SNAPSHOT"}`, none `strictly`.

### 5.6 `graphics-core/api/graphics-core.api` (new, 0 bytes)

Produced by `./gradlew :graphics-core:updateKotlinAbi` (or the root `updateKotlinAbi`). Never created or
edited by hand: producing it with the plugin proves the plugin writes exactly this name.

### 5.7 `graphics-core/api/graphics-core.klib.api` (new, 0 bytes)

Same task. 0 bytes because the `js` target has no klib when there is no source, and the klib dump merger
writes nothing for a merged dump without targets (`abi-validation-across-modules.md` F4). If the plugin
writes anything (for example a header), the file the plugin wrote is kept, never an edited one, and the
deviation is recorded (§8, R5).

### 5.8 `graphics-desktop/api/graphics-desktop.api` (new, 0 bytes)

Same task, `:graphics-desktop:updateKotlinAbi`. `graphics-bom/` gets no `api/` directory.

### 5.9 `graphics-core/README.md` (new, full content)

````markdown
# graphics-core

The renderer-independent part of SpartanGraphics: the app-facing graphics model and the contracts every
platform backend implements. Kotlin Multiplatform, with a `jvm` and a `js` (Node.js) target. It has no
backend, no window and no GL code; those live in the device-family modules such as
[`graphics-desktop`](../graphics-desktop/README.md).

**Status:** the module holds no Kotlin source yet. Its build, public-API guard, documentation and
publishing setup are complete and exercised by CI.

## Coordinates

Group `io.github.spartanlaboratories`, version `0.1.0-SNAPSHOT` on `main` (the first release is `0.1.0`).

| You are | Depend on |
| --- | --- |
| A Gradle build, including a composite build (`includeBuild("../SpartanGraphics")`) | `io.github.spartanlaboratories:graphics-core`. This root coordinate resolves to the right target; a composite build substitutes only this one |
| A Maven build | `io.github.spartanlaboratories:graphics-core-jvm`, with [`graphics-bom`](../graphics-bom/README.md) imported |
| A Gradle build that skips the root | `graphics-core-js` for a `js` target |

Consumers keep every SpartanGraphics artifact on one version through
[`graphics-bom`](../graphics-bom/README.md); this module already depends on it.

## What lands here, and when

| Stage | Adds to `graphics-core` |
| --- | --- |
| G2 | basic types taken from multiplatform GeneralTools 3.x through `api`; a 4x4 matrix; `Camera2D` behind a `Camera` interface |
| G3 | shapes, layers, culling, picking, outlines, clips; the draw model that emits a `RenderFrame` |
| G4 | abstract input, the `RenderBackend` and the other platform contracts (guarded by an opt-in marker until 1.0) |

The authoritative list is in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1;
Phase 1, §3).

## How it is built

- The build script holds one convention plugin id and the POM text; everything else (targets, the
  Kotlin 2.2 language and API floor, the `kotlin-stdlib` 2.2.0 requirement, the JDK 21 toolchain and
  bytecode, logging and test dependencies, publishing) comes from `build-logic`.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation guard the public API. The
  reference dumps are `api/graphics-core.api` (JVM) and `api/graphics-core.klib.api` (klib); both are empty
  until the first declaration. After an intended public-API change run `./gradlew updateKotlinAbi`, review
  the dump diff and commit it with the code.
- A JVM consumer needs Kotlin 2.1.20 or later; a `js` consumer needs Kotlin 2.4, because the klib ABI
  follows the compiler. The composite-consumer floor for Gradle is stated in
  [`CONTRIBUTING.md`](../CONTRIBUTING.md).
````

### 5.10 `graphics-desktop/README.md` (new, full content)

````markdown
# graphics-desktop

The SpartanGraphics backend for the JVM desktop: a GLFW window and input, a GL 3.3 renderer implementing
the `graphics-core` backend contracts on LWJGL, and the classpath and directory asset sources. A plain
Kotlin/JVM library (`java-library`).

**Status:** the module holds no Kotlin source yet and no LWJGL dependency. Its build, public-API guard,
documentation and publishing setup are complete and exercised by CI.

## Coordinates

Group `io.github.spartanlaboratories`, artifact `graphics-desktop`, version `0.1.0-SNAPSHOT` on `main`
(the first release is `0.1.0`).

| You are | Depend on |
| --- | --- |
| A Gradle build, including a composite build (`includeBuild("../SpartanGraphics")`) | `io.github.spartanlaboratories:graphics-desktop`. It brings [`graphics-core`](../graphics-core/README.md) through `api` |
| A Maven build | `io.github.spartanlaboratories:graphics-desktop`, with [`graphics-bom`](../graphics-bom/README.md) imported; its POM names `graphics-core-jvm` |

Bytecode is JVM 21, declared in the published metadata: a consumer on an older JVM fails at resolution,
not at run time.

## What lands here, and when

| Stage | Adds to `graphics-desktop` |
| --- | --- |
| G5 | the GLFW window, the batched GL 3.3 renderer implementing `RenderBackend`, textures, bitmap-font text, classpath assets, the frame loop, GLFW input, macOS and Linux handling |
| Later | the roadmap recommends moving the GL renderer into a pure-common `graphics-gl` module at the start of Phase 3, with no public API change; the stage is not yet settled (roadmap §2.1, "Where the shared GL renderer lives") |

The authoritative list is in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1;
Phase 1, §3).

## How it is built

- The build script holds one convention plugin id, `api(project(":graphics-core"))` and the POM text;
  everything else comes from `build-logic`, shared with `graphics-core`.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation guard the public API. The reference
  dump is `api/graphics-desktop.api`, empty until the first declaration. After an intended public-API change
  run `./gradlew updateKotlinAbi`, review the dump diff and commit it with the code.
- The module depends on [`graphics-bom`](../graphics-bom/README.md), so a `graphics-core` and a
  `graphics-desktop` of different versions cannot resolve silently in a Gradle build.
````

### 5.11 `graphics-bom/README.md` (new, full content)

````markdown
# graphics-bom

The bill of materials of SpartanGraphics. It constrains every artifact this repository publishes, and only
those, to one version, so a mixed-version set cannot resolve silently (a mix such as `graphics-core` 0.2.0
beside `graphics-desktop` 0.1.0 fails at run time with `AbstractMethodError`). A `java-platform` project
with no code, published with the rest.

**Status:** complete for the current modules. It is published with the other artifacts at the first
release.

## Contents

Four constraints, all at the shared version, no `strictly` and no forced version:

| Constraint | Why |
| --- | --- |
| `graphics-core` | the root coordinate Gradle resolves |
| `graphics-core-jvm` | the artifact Maven consumers name, and the one Gradle writes into POMs |
| `graphics-core-js` | for a Gradle consumer that names the `js` artifact directly |
| `graphics-desktop` | |

## Coordinates and use

Group `io.github.spartanlaboratories`, artifact `graphics-bom`, version `0.1.0-SNAPSHOT` on `main` (the
first release is `0.1.0`).

- **Gradle:** nothing to do. Every library module depends on the BOM through `api(platform(...))`, so
  Gradle aligns the family and the highest requested version wins. Do not use `enforcedPlatform` on it in a
  library: the forced versions would propagate to your consumers. An application may.
- **Maven:** import it, then name artifacts without versions.

  ```xml
  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>io.github.spartanlaboratories</groupId>
        <artifactId>graphics-bom</artifactId>
        <version>0.1.0</version>
        <type>pom</type>
        <scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>
  ```

  Then depend on `graphics-desktop`, and on `graphics-core-jvm` when your code uses the core directly.
- **Composite build:** `includeBuild("../SpartanGraphics")` substitutes the modules and the BOM by
  `group:name`; depend on the root coordinates (`graphics-core`, `graphics-desktop`).

## Keeping it complete

The two lists in [`build.gradle.kts`](build.gradle.kts), `kmpModules` and `jvmModules`, name every library
module. The `verifyBomCoverage` task, part of `check`, fails when a module on disk is missing from them or
a listed module does not exist. A new target on a Kotlin Multiplatform module (for example `wasmJs`, which
publishes `-wasm-js`) needs one more string constraint. The steps for a new module are in
[`CONTRIBUTING.md`](../CONTRIBUTING.md#adding-a-module), "Adding a module".

The BOM has no Kotlin source, no API dump and no documentation of its own. The platform of the family is
described in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1).
````

### 5.12 `kotlin-js-store/yarn.lock` (new, generated)

Written by the first build that resolves the `js` test tooling (`kotlinNpmInstall`, then
`kotlinStoreYarnLock`, which copies `build/js/yarn.lock` into the store because none exists). It is the
Mocha tooling closure of the `js` test task. Never edited by hand; a Kotlin Gradle plugin bump regenerates
it with `./gradlew kotlinUpgradeYarnLock` (a fact U6 records in `CONTRIBUTING.md`).

- It is generated on the maintainer's Windows machine (CRLF there); U1's `.gitattributes` rule
  `kotlin-js-store/**/yarn.lock text eol=lf` stores it as LF. The plugin's own comparison ignores line
  endings, so no OS mismatch arises from that alone.
- It lives at the repository root (`kotlin-js-store/`), not in `graphics-core/`: the Node/Yarn root
  extension belongs to the root project.
- If the plugin writes no lock (it stores none that lists no package), no file is committed, check C6
  records "no lock written", and assumption S3 of §3.1 is revisited (risk R6).

### 5.13 Empty source trees

Nothing to add (§4.5). Listed so the file inventory is complete: no `src/` file in any module.

---

## 6. Implementation steps

Preconditions: the working branch is `feature/3-g1-build-skeleton`, with U1 and U2 built; `./gradlew
:build-logic:check` is green; the working tree holds nothing outside U1, U2 and the issue folder (see §10).
Re-read the built `settings.gradle.kts`, root `build.gradle.kts`, `.gitignore`, `.gitattributes` and U2's convention
scripts before editing: the line of §5.1 goes after the built `rootProject.name`, and the block of §5.2
between the built `plugins {}` and `dokka { }` blocks.

1. **Create the folders and scripts.** Write the three `build.gradle.kts` files (§5.3-§5.5) and the three
   READMEs (§5.9-§5.11).
2. **Add the module wiring.** Add the `include(...)` line (§5.1) and the root `dependencies {}` block
   (§5.2). Run `./gradlew projects` and read the three project paths; this is the first moment Gradle
   configures the modules, so any wiring mismatch with U2 (a convention that does not apply cleanly to a
   module with no source, a missing accessor such as `api` or `mavenPublishing`) shows here, before any
   task runs.
3. **Generate the dumps.** Run `./gradlew updateKotlinAbi`. Confirm exactly three new files under `api/`,
   each 0 bytes (`wc -c`), and nothing under `graphics-bom/` or the repository root. Never create them by
   hand.
4. **Check the task graph before executing it.**
   `./gradlew check --dry-run` and the compile-set `--dry-run` of check C11 (§7.1).
5. **First full build.** Run `./gradlew build`. On a cold Gradle home this downloads Node.js and Yarn,
   runs `kotlinNpmInstall`, and writes `kotlin-js-store/yarn.lock` through `kotlinStoreYarnLock`
   (`testing-build-logic.md` F4). Then run `./gradlew build` again: it must be green and leave `git
   status` unchanged (the lock is stable) and report a reused configuration-cache entry.
6. **Run the gating checks of §7.1** (C1 to C13) and keep every outcome for the gating record.
7. After the change-set commit (architecture §10.2), run C14 (a fresh clone) and C15 (the composite
   consumers): they need the committed state.
8. **Append deviations.** Anything that differed from this plan (a dump that was not 0 bytes, an assumption
   that failed, a task name that differed) is appended to `final-implementation.md` with its reasoning at
   the moment it is found; the outcomes of the checks go in the gating record.

---

## 7. Test plan

No automated test class lands in this unit; the 17 classes are U4's (U4a and U4b). This unit's
automated gate is the real-build guards inside `check`, which now exist for the first time.

### 7.1 The gating set: local gating (a process)

**The pre-commit run applies from this unit:**

```
./gradlew check :build-logic:test -PtestSet=component,deterministic
```

What it does here: `check` runs, for the first time on real modules, `:graphics-core:checkKotlinAbi`,
`:graphics-desktop:checkKotlinAbi` (against the three empty dumps), `verifyDokkaSourceSets` in both
library modules, `:graphics-bom:verifyBomCoverage`, the strict explicit-API compilations (no-source), and
the `jvmTest`, `jsNodeTest` and `test` tasks (no source, with the `-PtestSet` include patterns installed
on each and `isFailOnNoMatchingTests = false`; `jsNodeTest` still runs its Node/Yarn dependencies).
`:build-logic:test` runs whatever U2 built (no test class is expected before U4). A green run is the
pre-commit gate; its result is recorded in the gating record.

**This unit's checks.** Run on the working tree unless marked "after the change-set commit". Outcomes
go in the gating record (the pull request's description) as a table of check, command, result.

| # | Check | Command and expectation |
| --- | --- | --- |
| C1 | Project set | `./gradlew projects` lists exactly `:graphics-bom`, `:graphics-core`, `:graphics-desktop` under the root `SpartanGraphics` |
| C2 | Dumps | `git hash-object` prints blob `e69de29bb2d1d6434b8b29ae775ad8c2e48c5391` and `wc -c` prints `0` for each of `graphics-core/api/graphics-core.api`, `graphics-core/api/graphics-core.klib.api`, `graphics-desktop/api/graphics-desktop.api`; `graphics-bom` has no `api/` directory; `git check-ignore -v` on the three dumps and on `kotlin-js-store/yarn.lock` prints nothing; once the change set is committed, `git ls-files -s graphics-core/api graphics-desktop/api` shows the same blob for each of the three |
| C3 | Guard wiring | `./gradlew check --dry-run` lists `:graphics-core:checkKotlinAbi`, `:graphics-desktop:checkKotlinAbi`, `:graphics-core:verifyDokkaSourceSets`, `:graphics-desktop:verifyDokkaSourceSets`, `:graphics-bom:verifyBomCoverage`, and none of `:graphics-bom:checkKotlinAbi`, `:graphics-bom:verifyDokkaSourceSets` or a root ABI task. `AbiGuardTest` (integration set) asserts the five listed tasks, and the absence of a BOM or root ABI task, on every run |
| C4 | Check and update in one invocation (A5) | `./gradlew updateKotlinAbi checkKotlinAbi` passes in one invocation and leaves `git status` unchanged |
| C5 | Full build, twice | `./gradlew build` green on a cold run; a second `./gradlew build` green with an unchanged `git status` and a reused configuration-cache entry |
| C6 | Yarn lock | `kotlin-js-store/yarn.lock` exists and is non-empty; `git check-attr eol -- kotlin-js-store/yarn.lock` prints `eol: lf` (and, once the change set is committed, `git ls-files --eol kotlin-js-store/yarn.lock` shows `i/lf`); a second build neither rewrites it nor fails the lock comparison. Record "no lock written" if none appears |
| C7 | BOM content | `./gradlew :graphics-bom:generatePomFileForMavenPublication :graphics-bom:generateMetadataFileForMavenPublication` (publication name read from `./gradlew :graphics-bom:tasks --all`), then read `graphics-bom/build/publications/<name>/`: POM packaging `pom` with four `dependencyManagement` rows; `module.json` with two variants (`apiElements`, `runtimeElements`) of `org.gradle.category: platform`, each with the four `dependencyConstraints` `requires` `0.1.0-SNAPSHOT`; no `strictly`; no jar, sources or javadoc artifact |
| C8 | BOM reaches `js` (A2) | `./gradlew :graphics-core:dependencies --configuration jsCompileClasspath` lists `project :graphics-bom`; the same for `jvmCompileClasspath`; after `generateMetadataFileFor{KotlinMultiplatform,Jvm,Js}Publication` of `:graphics-core` the root, `-jvm` and `-js` `module.json` each contain `"module": "graphics-bom"` with `org.gradle.category: platform` and `endorseStrictVersions` |
| C9 | Floor in the metadata (Q5) | `graphics-core` `jvmApiElements-published` and `jvmRuntimeElements-published`: `org.gradle.jvm.version: 21`, `kotlin-stdlib` `requires 2.2.0`; root metadata variants `kotlin-stdlib` 2.2.0; `js` variants require the catalog's `kotlin` version. `graphics-desktop` `apiElements` and `runtimeElements`: 21, `kotlin-stdlib` 2.2.0, `graphics-core`, `graphics-bom`; the `graphics-desktop` POM names `graphics-core-jvm` and imports the BOM (`<scope>import</scope>`). Per `toolchain-versions-and-pins.md` §6.5 |
| C10 | Documentation (A3) | `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets --no-configuration-cache --info` passes with no `Dokka could not load KotlinBasePlugin` and logs `commonMain`, `jsMain`, `jvmMain` and `main`; `./gradlew :dokkaGeneratePublicationHtml javadocJars --continue` is green; record the file list of `build/dokka/html` and the sizes of the javadoc jars (manifest-only expected); open `build/dokka/html/index.html` once (U4's M9: an "All modules" page with an empty table) |
| C11 | CI compile set (A9) | `./gradlew assemble testClasses jvmTestClasses jsTestClasses --dry-run`: every name matches at least one project (`testClasses` in `graphics-desktop`; `jvmTestClasses` and `jsTestClasses` in `graphics-core`) and the graph contains no `kotlinNodeJsSetup`; then run it for real and green |
| C12 | Negative controls (never part of the change set; copy each file aside first and restore it from the copy afterwards) | (a) remove `"graphics-core"` from `kmpModules`: `./gradlew :graphics-bom:verifyBomCoverage` fails naming `graphics-core`; (b) delete `graphics-desktop/api/graphics-desktop.api`: `./gradlew :graphics-desktop:checkKotlinAbi` fails with "Expected file with ABI declarations ... does not exist"; (c) delete the `dokka(project(":graphics-desktop"))` line: `./gradlew :dokkaGeneratePublicationHtml --dry-run` no longer lists `:graphics-desktop:dokkaGenerateModuleHtml` and no check task fails (the gap `DokkaSourceSetGuardTest` closes) |
| C13 | Working-tree hygiene | `git status --short` shows no `build/`, `.gradle/`, `.kotlin/`, `node_modules/` or `kotlin-js-store/` byproduct other than `yarn.lock`; every entry is a file of U1 to U3 or of the issue folder |
| C14 | Fresh clone, after the change-set commit (U4's M8) | clone the local repository at that commit to a scratch path with `git -c core.autocrlf=true clone`, run `./gradlew updateKotlinAbi`: `git status` is clean |
| C15 | Composite consumers, after the change-set commit (U4's M3 and M4) | per U4's procedure: a throwaway copy of the game client, `includeBuild("../SpartanGraphics")` and a dependency on `io.github.spartanlaboratories:graphics-desktop`, built on the copy's own wrapper (M3) and on this build's wrapper (M4); `dependencyInsight` shows `project :graphics-bom` as the platform and `project :graphics-core` selected by constraint |

**Other U4 manual checks that need the modules on disk.** M1 (the hoist negative controls), M5 (the Isolated
Projects diagnostic), M6 (`--warning-mode all`) and M10 (IDE import) can first run in this unit because
the modules exist from here; U4's plan assigns when each is run and recorded. This plan does not redefine
them. M2 (build-logic on Gradle 9.0.0) and M7 (the `js` filter execution, at G2) do not depend on this
unit.

### 7.2 The automated sets: which U4 test covers which behaviour of these files

| U4 test class (set) | Behaviour of this unit's files it locks down |
| --- | --- |
| `RepositoryContractTest` (integration, `testing.integration.graphics.build`) | for each `*/build.gradle.kts`: the dumps exist (core: `.api` and `.klib.api`; desktop: `.api`); the BOM has no `api/`; `include(...)` equals the directories with a `build.gradle.kts`; `gradle.properties` identity; the `.gitattributes` anchor |
| `BomCoverageProblemsTest` (deterministic), `VerifyBomCoverageTest` (integration) | U2's logic, including that a convention id inside a comment does not classify a script; this unit supplies the real lists they mirror |
| `AbiGuardTest` (integration) | `check --dry-run` lists the two `checkKotlinAbi` and none for the BOM; the check/update behaviour on `graphics-desktop` and `graphics-core` |
| `PublishedMetadataTest` (integration) | the BOM `.module` has exactly the four constraints at the project version, none `strictly`; every library variant carries `graphics-bom` as a platform with `endorseStrictVersions`; the `graphics-desktop` POM names `graphics-core-jvm` and imports the BOM; `jsCompileClasspath` lists `graphics-bom` (A2) |
| `DokkaSourceSetGuardTest` (integration) | `:dokkaGeneratePublicationHtml --dry-run` lists `dokkaGenerateModuleHtml` for every directory applying a library convention and nothing for `graphics-bom`, i.e. the root `dokka(project(...))` list against the modules on disk |
| `BomCoverageGuardTest` (integration) | a `graphics-probe` module fails `:graphics-bom:verifyBomCoverage`; `generatePomFileFor<Target>Publication` tasks of `graphics-core` map one-to-one to the BOM's `graphics-core-<target>` strings |
| `ExplicitApiTest`, `TestSetFilterTest`, `CompilerContractTest` (integration) | use the committed module folders as their copy source; they write probe files under `src/` (see §9.2) |
| `CompositeConsumerFloorTest` (e2e, `testing.e2e.graphics.build`) | the generated consumer includes a copy of this build and depends on `graphics-desktop`: substitution of `graphics-desktop`, `graphics-core`, `graphics-bom`, stdlib 2.2.0, the JDK 21 attribute failure |
| `ConfigurationCacheTest` (nonfunctional, `testing.nonfunctional.graphics.build`) | `checkKotlinAbi verifyBomCoverage verifyDokkaSourceSets :graphics-core:generateMetadataFileForJvmPublication` store and reuse on these modules |

### 7.3 The uat set

None. G1 ships no public API; what a consumer meets in this unit is packaging (coordinates, the BOM, the
composite include), which is decided mechanically in the integration set (`PublishedMetadataTest`) and the
e2e set (`CompositeConsumerFloorTest`).

### 7.4 What cannot be automated

Rendering of the aggregate site (M9), IDE import (M10), the maintainer's `core.autocrlf` behaviour (C14),
and the real game client's build (C15) are judged by a person; the e2e set's generated consumer stands in
for the last.

---

## 8. Risks and edge cases

| # | Risk or edge | Effect | Fallback |
| --- | --- | --- | --- |
| R1 | **A2: the `commonMain` platform dependency does not reach the `js` resolution or the `-js` module** (C8 shows `graphics-bom` absent from `jsCompileClasspath` or from the `-js`/root `module.json`) | `js` consumers are unaligned | Move the one `api(...platform...)` line of `spartangraphics.kmp-library` from `commonMain` to `jvmMain`. The file is U2's; the edit is part of this change set as a recorded deviation. Knock-on in siblings: `PublishedMetadataTest` and its `jsCompileClasspath` assertion change to "JVM variants only"; U6's `CONTRIBUTING.md` records that `js` consumers are unaligned; the sentence in `graphics-core/README.md` ("this module already depends on it") gains "for the JVM target" and `graphics-bom/README.md` says the same |
| R2 | **A3: Dokka 2.3.1's analysis cannot handle empty `commonMain`/`jvmMain`/`jsMain`/`main` source sets** (C10 fails in `dokkaGeneratePublicationHtml`) | the aggregate or the javadoc jars fail | Architecture §3 A3: suppress source sets that hold no Kotlin file until the first declaration and have the guard read registered names; the change is in U2's `Docs.kt`, again recorded as a deviation |
| R3 | **A5: `mustRunAfter` does not allow `updateKotlinAbi checkKotlinAbi` in one invocation** (C4) | none for `check`; developer ergonomics | U2 drops the line; U6's `CONTRIBUTING.md` prescribes two invocations; step 3 of §6 already uses separate invocations |
| R4 | **A9: `assemble` or the test-class tasks pull Node.js and Yarn** (C11 graph contains `kotlinNodeJsSetup`) | seconds on the compile jobs, not correctness | U5 narrows the compile task list to compile tasks; no change here |
| R5 | **A dump is not 0 bytes** (for example the klib dump carries a header) | the planned "0 bytes, blob `e69de29...`" does not hold | Keep exactly what `updateKotlinAbi` wrote and record the deviation; `RepositoryContractTest` (U4) checks existence only, so it holds |
| R6 | **No lock written** (the js test tooling closure resolves no package with no test source) | `kotlin-js-store/yarn.lock` is absent from the change set | Record it in C6 and `final-implementation.md`; the first G2 change that adds a `commonTest` class adds the lock then; U1's `.gitattributes` rule is unchanged |
| R7 | **Lock generated on Windows differs in packages from Linux** | the Windows CI job compares against the stored lock; a later Linux build would fail the comparison (`yarnLockMismatchReport` defaults to `FAIL`) | Only the Windows job runs the Yarn tasks (A9); if a Linux run ever does, regenerate there with `./gradlew kotlinUpgradeYarnLock` and commit (GeneralTools U4 precedent) |
| R8 | **Convention-id text in a string of a scanned script** (comments are stripped by U2's `classify`; strings are not) | `verifyBomCoverage` misclassifies a script (the BOM as a library, or a module as the other kind) | §4.3: ids appear only in `plugins {}`. U2's `build-logic/build.gradle.kts`, which `*/build.gradle.kts` also matches, must carry none either; C12(a) and `./gradlew check` expose a violation at once |
| R9 | **Project constraint access under Isolated Projects** | `project(":$module")` inside `constraints {}` could be reported by `--isolated-projects` | It is Gradle's documented sample and creates a `ProjectDependency` without reading the other project's state; M5 reads the diagnostic. KGP's `js` target blocks Isolated Projects independently (KT-80311), so no requirement is at stake |
| R10 | **`fileTree` over the root directory is slow or sweeps unwanted scripts** | cost or a false classification | The include pattern `*/build.gradle.kts` matches one level only; `build-logic/build.gradle.kts` matches but applies no library id and is ignored; the stray untracked empty `x/` directory in the working tree holds no script |
| R11 | **Gradle 9.9.4 with KGP 2.4.21, Dokka 2.3.1, vanniktech 0.37.0 (A4)**; 9.9.4 is two minors past the Kotlin Gradle plugin's documented fully-supported range (7.6.3 to 9.7.0), where newer Gradle is permitted with possible deprecation warnings | this unit is the first to run the plugins on real modules | Only if an incompatibility actually shows: the wrapper falls back to 9.7.1 (two lines of `gradle-wrapper.properties`, U1's file: `distributionUrl` to `gradle-9.7.1-bin.zip` and `distributionSha256Sum` to `acd53f1edaf02f1a8ff99879f8a34b302661a057d9b063ae9e35b552f804d20a`; the 9.9.4 wrapper JAR stays and bootstraps it). 9.7.1 carries all twelve open Gradle advisories (U1 lists them). Record in `final-implementation.md` |
| R12 | **A KMP module with no `js` source: `jsJar`/klib packaging and the `-js` publication metadata** | `assemble` or `generateMetadataFileForJsPublication` could fail on a missing klib | C5 and C8 are the first runs; the expected behaviour is a `NO-SOURCE` compile and an empty or absent klib that does not fail `assemble`. If it fails, the fix is U2's (target configuration) and is recorded as a deviation |
| R13 | **Breaking change / compatibility** | none: nothing is published and no consumer exists; the coordinates become fixed once G7 publishes | n/a |
| R14 | **Cross-repository impact** | none required; M3, M4 and C15 only read a throwaway copy of the client | n/a |

---

## 9. Documentation impact and seams

### 9.1 Documentation impact

This unit touches levels 1 and 3 of the documentation levels; it adds no declaration, so level 2 has no
content from it, and level 4 is generated.

- **Level 1 (inline documentation: line comments and KDoc):** line comments in the four edited or created
  scripts: the string constraints for target publications and the "no allowDependencies" line (BOM
  script), the never-the-BOM Dokka list (root build), the root-coordinate-only `api` edge
  (`graphics-desktop`), the include list's reminder of the other steps (settings). No KDoc is added (no
  Kotlin declaration); `VerifyBomCoverage`'s KDoc is U2's.
- **Level 2 (the API reference Dokka generates):** nothing from this unit. The aggregate site is an "All
  modules" index with an empty table, and the javadoc jars are manifest-only, until G2's first declaration.
- **Level 3 (plan documents, READMEs, CHANGELOGs, `CONTRIBUTING.md`):** the three module READMEs are
  created here (new files, §5.9 to §5.11): each module's purpose, coordinates and consumer contract (root
  coordinate for Gradle and composite builds, `-jvm` plus the BOM import for Maven, `-js` for a Gradle
  consumer that skips the root, the BOM's four constraints, no `enforcedPlatform` in a library). The POM
  `name`/`description` of each script is the published description. `architecture.md` is not edited by
  this unit; anything that deviates (R1 to R6 of §8) is recorded in `final-implementation.md`.
- **Level 4 (boards):** none; the issue's board is generated and no unit writes it.
- **README currency:** three new READMEs are created in this change. The root `README.md` (U6) must list
  the modules and their coordinates; this unit supplies the rows below. `CONTRIBUTING.md` (U6) must carry
  the six "add a module" steps of §4.6 and the lock-upgrade command `./gradlew kotlinUpgradeYarnLock`.
  The CHANGELOG entry for G1 goes under `## [Unreleased]` and is U6's.

Rows for U6's root module table:

| Module | Kind | Coordinates (group `io.github.spartanlaboratories`) | One line |
| --- | --- | --- | --- |
| `graphics-bom` | BOM (`java-platform`) | `graphics-bom` | keeps every artifact on one version |
| `graphics-core` | Kotlin Multiplatform (`jvm`, `js`) | `graphics-core` (`-jvm`, `-js`) | renderer-independent model and backend contracts |
| `graphics-desktop` | JVM library | `graphics-desktop` | desktop backend: GLFW window, input, GL renderer on LWJGL |

### 9.2 Interfaces with sibling units

**Consumes from U1 `build-definition`**

- `settings.gradle.kts`: `rootProject.name = "SpartanGraphics"` and no `include(...)`; this unit adds the
  one line of §5.1.
- Root `build.gradle.kts`: the hoisted `plugins {}` block and the `dokka { ... }` block, with no
  `dokka(project(...))` entry; this unit adds the one block of §5.2.
- `gradle.properties`: `group=io.github.spartanlaboratories`, `version=0.1.0-SNAPSHOT`.
- `.gitattributes`: `**/api/*.api text eol=lf` and `kotlin-js-store/**/yarn.lock text eol=lf`.
- `.gitignore`: does not ignore `api/`, `*.api` or `kotlin-js-store/`; ignores `build/`, `.kotlin/`,
  `node_modules/`.
- The wrapper and the catalog (Gradle 9.9.4; the catalog's `kotlin` version, which the `js` variants of the
  metadata must show).

**Consumes from U2 `build-logic-conventions`**

- Plugin ids `spartangraphics.kmp-library`, `spartangraphics.jvm-library`, `spartangraphics.publishing`.
- `com.spartanlabs.graphics.build.VerifyBomCoverage` (public abstract class: `moduleScripts`,
  `kotlinMultiplatformModules`, `kotlinJvmModules`), importable in the BOM script because that script
  applies `spartangraphics.publishing`; `SpartanBuild.BOM_PROJECT_PATH = ":graphics-bom"`.
- The library conventions apply `api(platform(":graphics-bom"))`, the floor, `guardPublicApi()`,
  `configureTestSets()`, `coordinates(group, name, version)` and the common POM block, and leave
  `pom.name` and `pom.description` unset. The publishing convention selects `JavaPlatform()` for
  `java-platform` and applies Dokka only for the two Kotlin kinds.
- `bomCoverageProblems` classifies by whole-token convention id after stripping `//` and `/* */` comments
  (pinned by `BomCoverageProblemsTest`); it ignores a script that applies no library id (the BOM,
  `build-logic`).

**Provides to U4 `build-logic-tests`**

- The real build U4 copies: three module folders, each with `build.gradle.kts`; `graphics-core/api/`
  with two dumps and `graphics-desktop/api/` with one, all 0 bytes; no `api/` in `graphics-bom/`; no
  `src/` directory anywhere (the harness creates parent directories for every probe file it writes);
  `kotlin-js-store/yarn.lock` at the repository root, inside the files `RealBuildWorkspace` copies (U4 §5.2
  owns the list, which holds `kotlin-js-store/**`); it is copied but unused, because nested runs never run
  the `js` test task.
- Project paths `:graphics-bom`, `:graphics-core`, `:graphics-desktop`; the exact include string
  `include("graphics-bom", "graphics-core", "graphics-desktop")`.
- Task names per project: `:graphics-core:` `checkKotlinAbi`, `updateKotlinAbi`, `verifyDokkaSourceSets`,
  `dokkaGenerateModuleHtml`, `dokkaGeneratePublicationHtml`, `javadocJars`, `jvmDokkaJavadocJar`,
  `jsDokkaJavadocJar`, `kotlinMultiplatformDokkaJavadocJar`, `jvmTest`, `jsNodeTest`, `jvmTestClasses`,
  `jsTestClasses`, `compileKotlinJvm`, `compileKotlinJs`, `generatePomFileFor<Name>Publication` and
  `generateMetadataFileFor<Name>Publication` with `<Name>` in `KotlinMultiplatform`, `Jvm`, `Js`;
  `:graphics-desktop:` `checkKotlinAbi`, `updateKotlinAbi`, `verifyDokkaSourceSets`, `dokkaJavadocJar`,
  `test`, `testClasses`, `compileKotlin`, and the publication tasks with `<Name>` read from
  `tasks --all`; `:graphics-bom:` `verifyBomCoverage` and the publication tasks (`<Name>` read from
  `tasks --all`; vanniktech's platform publication name). The names of the vanniktech-created
  publications for `graphics-desktop` and `graphics-bom` are derived from vanniktech's source, not
  observed; U4 reads them with `tasks --all` instead of hard-coding them.
- The BOM facts of §5.5 (four constraints, `requires` the project version, no `strictly`) and the
  published-metadata facts of check C9.
- M3, M4, M8, M9 are runnable from this unit; this plan runs them (C14, C15, C10) without redefining
  them. M1, M5, M6 and M10 also first become runnable here; U4 assigns them.

**Provides to U5 `ci-and-release`**

- The compile set `assemble testClasses jvmTestClasses jsTestClasses` resolves: `testClasses` in
  `graphics-desktop`, `jvmTestClasses` and `jsTestClasses` in `graphics-core`; check C11 records whether
  the graph pulls Node.js (A9).
- `javadocJars` exists in both library modules (not in the BOM); `:dokkaGeneratePublicationHtml` is the
  root aggregate writing `build/dokka/html/`, containing both modules; `build` includes the three
  `check` guards of C3.
- `kotlin-js-store/yarn.lock` is committed, so the Windows `build` job compares against it
  (`yarnLockMismatchReport=FAIL`); the first cold `build` downloads Node.js and Yarn.

**Provides to U6 `repository-docs-and-rules`**

- The six "add a module" steps with the check that catches each forgotten step (§4.6), and the module-row
  table of §9.1.
- The three module READMEs and their relative links (`../CONTRIBUTING.md` is referenced from each, so U6
  must create it at the repository root; `../docs/roadmap/vision-and-roadmap.md` exists).
- The A2 outcome (R1) if the fallback is taken: a `CONTRIBUTING.md` note that `js` consumers are
  unaligned.
- The lock-upgrade command for a Kotlin Gradle plugin bump: `./gradlew kotlinUpgradeYarnLock`.

**Provides to U7 `main-protection`**

Nothing directly; the first green run of the pull request is what creates the check names.

---

## 10. Version control

- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb` (shared by U1 to U6; one pull
  request, closing #3).
- **Commit shape (architecture §10.2):** the implementer commits nothing, and no unit is a commit of its
  own: the units are the stages and the order of building. Once U1 to U6 are built and their checks pass,
  the whole change set is committed as one commit; the planning documents of this folder follow in a later
  commit. This unit's files are `settings.gradle.kts` and `build.gradle.kts` (the edits of §5.1 and §5.2),
  the three `build.gradle.kts` and READMEs of the modules, the three dumps and `kotlin-js-store/yarn.lock`
  (if written).
- **One stage, not several:** adding a module without its BOM entry, its dump or its `include` makes
  `check` fail, so the modules, the wiring, the dumps and the lock are built together and leave the build
  green.
- **After the change-set commit:** C14 (a fresh clone) and C15 (the composite consumers) run, because they
  need the committed state. The pull request's description carries the gating record of §7.1, with every
  outcome of C1 to C15.
- **Not this unit's files:** the issue folder's board files (`dashboard.html`, `plan.json`, `plan.js`) are
  generated. `.idea/` is already ignored on `main`; the empty local `x/` folder is not tracked by git.
- No version bump; nothing is published.
- Deviations are recorded in `final-implementation.md`.

---

## 11. Sequencing and follow-ups

- **Order:** this unit is built after U1 and U2. U4a and U4b follow and assert against these files; U5
  runs this unit's build on the CI jobs; U6 documents the commands and the six steps; U7's procedures act
  around the merge (the settings before it, the protection after it), and the pull request's first green run
  creates the check names.
- **G2 (first declaration):** the first `commonMain` declaration regenerates `graphics-core.api` and
  `graphics-core.klib.api` in the same change (the klib dump becomes a header plus declarations), creates
  the first `src/` trees, and adds the Dokka page-level assertion; the first `commonTest` class adds
  the lock if C6 recorded none, and runs U4's M7.
- **G4 onward, Phase 3:** `graphics-test`, `assets-core`, `audio-*` and the `graphics-gl` extraction use
  the same six steps; a new Kotlin Multiplatform target adds a string constraint to the BOM.
- **G7:** the first release publishes the BOM with the rest; the check "a consumer with `graphics-core`
  0.2.0 and `graphics-desktop` 0.1.0 resolves desktop to 0.2.0" becomes testable once a second version
  exists.

---

## 12. Considerations

None. The calls this unit makes (no placeholder files in the empty source trees, one stage rather than
several, `api` rather than `implementation` for the `graphics-core` edge, the module-level POM wording)
have determinate answers in the architecture's requirements and the findings, argued in §4 and §10.
