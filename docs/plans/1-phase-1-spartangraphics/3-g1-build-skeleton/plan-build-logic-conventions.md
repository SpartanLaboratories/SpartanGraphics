# Plan: U2 `build-logic-conventions`

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage one of
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1), "Phase 1: SpartanGraphics (tracking)").
- **Architecture:** [`architecture.md`](architecture.md), unit **U2 `build-logic-conventions`** (§10.1): systems S2
  (convention layer), S3 (public-API guard), the module part of S4 (documentation pipeline), S5 (test-set selection),
  the task part of S6 (bill of materials) and S9 (publishing).
- **Research:** [`research/README.md`](research/README.md) and the findings files cited by section below.
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`.
- **Plans:** the `build-logic` included build: its settings and build script, the three precompiled convention
  plugins, and the typed helpers they call.
- **Status:** plan.
- **Target release:** none. No version bump; nothing is published.

---

## 1. Scope and requirements

### 1.1 What this unit delivers

An included build `build-logic/` that compiles on its own (no module applies it yet) and offers three plugin ids a
module script can name:

| Plugin id | File | What a module gets |
| --- | --- | --- |
| `spartangraphics.kmp-library` | `spartangraphics.kmp-library.gradle.kts` | Kotlin Multiplatform with `jvm()` and `js { nodejs() }`, the consumer floor, JDK 21, the public-API guard, test-set selection, publishing, the BOM edge, the logging and test dependency sets |
| `spartangraphics.jvm-library` | `spartangraphics.jvm-library.gradle.kts` | the same for a `java-library` + Kotlin JVM module |
| `spartangraphics.publishing` | `spartangraphics.publishing.gradle.kts` | vanniktech coordinates, signing, POM, and the platform chosen by module kind (Dokka for the two Kotlin kinds, none for `java-platform`) |

and the typed helpers in `com.spartanlabs.graphics.build`: `Catalog.kt`, `SpartanBuild.kt`, `Floor.kt`,
`PublicApi.kt`, `TestSets.kt`, `Docs.kt` (with `VerifyDokkaSourceSets`) and `VerifyBomCoverage.kt` (with
`bomCoverageProblems`).

### 1.2 Acceptance criteria

1. `./gradlew :build-logic:check` (and the standalone form `./gradlew -p build-logic check`) is green with
   `--warning-mode all` showing no warning attributed to `build-logic`'s own sources, while no module applies a
   convention.
2. Gradle lists exactly the three plugin ids above for the build (`build-logic/build/pluginDescriptors/`).
3. Every shared value a convention uses is read from one place: versions and the floor from the catalog
   (`Catalog.kt` is the only place an alias is a string), policy from `SpartanBuild`.
4. Plugins are requested by id with no version anywhere in `build-logic` (the root build's `plugins {}` block loads
   them once).
5. Every expected failure of a new function is a `Result` or a named `GradleException` at one unwrap point (§4);
   every public type has KDoc (level 1, the source of the API reference) and every `internal` helper has KDoc stating
   its contract.
6. The seams in §6 match the names the sibling units use, character for character.
7. The stage leaves the build green on its own: nothing in it needs U3's modules or U4's tests.

### 1.3 Non-goals

- No module script, no `include(...)` entry, no BOM constraint list, no `dokka(project(...))` entry, no POM
  name/description: those are U3.
- No test class, no test dependency or test-task wiring in `build-logic/build.gradle.kts`: those are U4. The coverage
  of this unit's helpers by the automated sets is built with U4 (§7).
- No wrapper, catalog, `gradle.properties`, root build or `.gitignore`: U1. No workflow: U5. No README,
  `CONTRIBUTING.md`, `CHANGELOG.md` or rules: U6.
- No Android convention, no fourth ("unpublished module") convention, no `com.gradleup.tapmoc`,
  no `-Xjdk-release`, no `-Xskip-metadata-version-check`, no toolchain on `build-logic` itself, no Kotlin plugin
  applied to `build-logic` (architecture §4, §8.3, §9).
- No `allprojects {}`/`subprojects {}`; nothing here reads another project's state (§5.6).

---

## 2. Current state

**Baseline.** `main` @ `6c71ecb`; this issue's research reached `main` through its own documentation pull request #11
(`Refs #3`), and `feature/3-g1-build-skeleton` is cut from `6c71ecb`. (`main` has since moved to `d90f9e4`, pull
request #13, which rewords roadmap documents only and touches no file of this unit.) The repository holds no build
file, no source and no `build-logic/` directory. `git log` for the area shows only documentation commits, so there is
no prior intent to preserve.

**Blast radius.** A grep of the repository finds no reference to `build-logic`, `spartangraphics.` or
`com.spartanlabs.graphics.build` outside `docs/`. Every consumer of this unit's names is a sibling unit's file
(§6).

**Precedents adopted.**

| Precedent | What is taken | What changes |
| --- | --- | --- |
| MyGameTools `build-logic/` (`gametools.kotlin-library`, `gametools.published-library`, `build.gradle.kts`, `settings.gradle.kts`) | precompiled script plugins with `kotlin-dsl`; plugin-marker dependencies; sibling convention applied by id from another convention; the POM block; `JavadocJar.Dokka("dokkaGeneratePublicationHtml")`; a per-module `dokka { pluginsConfiguration.html { footerMessage } }` because module pages render with their own HTML configuration | markers come from catalog aliases, not literal strings; `pluginManagement` include instead of a top-level one; Dokka only for Kotlin kinds; typed `.kt` helpers instead of logic in scripts |
| GeneralTools `build.gradle.kts` | the floor (`languageFloor`, `stdlibFloor`), `TargetJvmVersion` attribute on the KMP `jvm` target, `abiValidation()` with `explicitApi()`, `parseTestLevels` and the `AbstractTestTask` filter over `com.spartanlabs.testing.<set>.*`, the `mavenPublishing` block, the `jsMain` stdlib at `coreLibrariesVersion` | `parseTestLevels` moves out of a script into `TestSets.kt` (as `parseTestSets`) so it can be tested, takes the set names of this build, drops `gating` from the selectable set and gains the `gating` message; the property is `-PtestSet`; the floor's language level is derived from the catalog's `kotlin-floor`; JDK 21 not 17; the JVM-shape helper adds `jvmDefault` |

Neither precedent is changed. GeneralTools' multiplatform build (branch `feat/issue-7-kotlin-multiplatform`, not
merged) selects its sets with `-PtestLevel`. Until it uses `-PtestSet` too, an invocation of a composite build that
includes both builds and selects sets in both passes both properties (§10).

**Verified outside-world facts this unit rests on** (re-opened 2026-10-20 unless the research already cites them):

| Fact | Source |
| --- | --- |
| `kotlin-dsl` compiles `build-logic` at language and API version 2.2 on every Gradle 9.0 to 9.9 (Gradle 9.9 embeds Kotlin 2.4.21; the language and API version stay 2.2), applies Gradle's embedded Kotlin (never version it, never apply KGP to `build-logic`), and tolerates a toolchain-less build | `build-logic-and-version-catalog.md` F1, F11 (`toolchain-versions-and-pins.md`); Gradle's Kotlin compatibility table at `v9.9.4` |
| A plugin build does not inherit the main build's catalog and imports it with `from(files("../gradle/libs.versions.toml"))`; precompiled scripts read the catalog only in their body, through `VersionCatalogsExtension`, never in `plugins {}` | `build-logic-and-version-catalog.md` F2, §6.6 |
| The root `plugins {}` block (with `apply false`) puts the Kotlin, Dokka and vanniktech plugins in one classloader; a plugin requested **with a version** while already on the classpath fails; versions therefore live only in the root block | `build-logic-and-version-catalog.md` F3 |
| `abiValidation`, `explicitApi()` live on `KotlinBaseExtension`/`KotlinTopLevelExtension` for both module kinds; the 2.4 DSL is `filters { exclude { annotatedWith } }`, `checkTaskProvider`, `updateTaskProvider`; the check and the update need `mustRunAfter` in one invocation | `abi-validation-across-modules.md` F1, F2, F8, §6.1 |
| Dokka registers a documented source set per Kotlin source set only when it can load `KotlinBasePlugin`; `DokkaPlugin`/`DokkaFormatPlugin` register `dokkaGenerateModuleHtml` and `dokkaGeneratePublicationHtml` while the plugin applies (read at tag `v2.3.0`: `DokkaFormatPlugin.apply`, `DokkaFormatTasks`, `TaskNames`; up to `v2.3.1`, the Dokka version of this build, the plugin's main sources change only the internal `DokkaSourceSetSpec.inputSourceFiles` and `internal/gradleUtils.kt`); the HTML parameters are registered under the name `html` as `DokkaHtmlPluginParameters` with `footerMessage`; `DokkaSourceLinkSpec` has `localDirectory` and `remoteUrl(String)` | `dokka-multi-module.md` F4, F7, F9; [Dokka v2.3.0 sources](https://github.com/Kotlin/dokka/tree/v2.3.0/dokka-runners/dokka-gradle-plugin/src/main/kotlin); [`v2.3.0...v2.3.1`](https://github.com/Kotlin/dokka/compare/v2.3.0...v2.3.1) |
| vanniktech 0.37.0: `JavadocJar.Dokka(taskName)` registers `com.vanniktech.maven.publish.tasks.JavadocJar` tasks (`dokkaJavadocJar`, or one per KMP publication) that depend on and copy the Dokka task; platforms `KotlinMultiplatform`, `KotlinJvm`, `JavaPlatform` exist with `javadocJar`/`sourcesJar` arguments; `JavaPlatform` carries no javadoc or sources jar | `dokka-multi-module.md` F2; [vanniktech 0.37.0 `Platform.kt`, `tasks/JavadocJar.kt`](https://github.com/vanniktech/gradle-maven-publish-plugin/tree/0.37.0/plugin/src/main/kotlin/com/vanniktech/maven/publish) |
| Tasks of an included build run by fully qualified path (`:build-logic:check`); the same page introduces builds included through `pluginManagement` as "a special case of included builds"; `android/nowinandroid` runs `./gradlew :build-logic:convention:check` in CI with `pluginManagement { includeBuild("build-logic") }` | Gradle `composite_builds.adoc` at `v9.9.4` ("Executing Tasks", "Plugins for Settings Files"); nowinandroid `settings.gradle.kts` and `.github/workflows/Build.yaml` |
| `KotlinDependencyHandler` has no `platform()` since Kotlin 2.4; the replacement is `project.dependencies.platform(...)` | `kmp-bom-alignment.md` F4 |
| Gradle takes the highest requested stdlib, so test runtimes run on 2.4.21 even though `main` publishes `requires 2.2.0`; the floor is proved by published metadata (`PublishedMetadataTest`), not by the unit tests | `toolchain-versions-and-pins.md` F6 |

---

## 3. Assumptions

| # | Assumption | If false |
| --- | --- | --- |
| A1 | (architecture A1) The hoist's two measured failures stay the same across plugin bumps: without the root Kotlin aliases vanniktech's publish plugin fails configuration; without them and the vanniktech alias Dokka documents nothing and `verifyDokkaSourceSets` fails (U4 §2) | Not a defect of this unit: a bump that changes either failure turns U4's controls red, M1 is taken again, and the guard's message changes only if Dokka's failure mode does. The guard and the hoist stay either way |
| A3 | (architecture A3) Dokka 2.3.1 accepts empty `commonMain`, `jvmMain`, `jsMain` and `main` source sets | `configureDokka()` keeps the guard but `documentedSourceSets` reads registered names instead of non-suppressed ones until the first declaration (one expression in `Docs.kt`) |
| A5 | (architecture A5) `mustRunAfter(updateTaskProvider)` lets `updateKotlinAbi checkKotlinAbi` run in one invocation | Drop the one line in `PublicApi.kt`; U6 documents two invocations |
| A8 | (architecture A8) `build-logic` compiles and its plugins apply under Gradle 9.0.0 through a consumer's composite | The floor becomes the wrapper line; no compiler flag enters `build-logic`. Nothing in this unit's code uses a Kotlin language feature newer than 2.2, so the compile half has no known blocker |
| U2-a | `KotlinVersion.fromVersion("<major>.<minor>")` (the `org.jetbrains.kotlin.gradle.dsl.KotlinVersion` enum) throws for a level it does not know, and `org.jetbrains.kotlin.gradle.dsl.KotlinVersion` and `kotlin.KotlinVersion` do not clash under an explicit import | `parseKotlinFloor` switches to a lookup over `KotlinVersion.entries`; the contract (`"9.9.0"` is a failure) is unchanged |
| U2-b | `project.dependencies.project(path)` (the Kotlin DSL extension on `DependencyHandler`) is unambiguous inside a `KotlinDependencyHandler` scope, where a bare `project(path)` could bind to the handler's member | The scripts use `project.dependencies.add("commonMainApi", project.dependencies.platform(project.dependencies.project(...)))` or the member form; the published result is the same |
| U2-c | The `documentedSourceSets` provider (a `providers.provider {}` over `dokka.dokkaSourceSets`) can be stored as a configuration-cache input and is re-evaluated at store time | The helper registers the list as a plain `@Input` filled in `afterEvaluate` (`dokka-multi-module.md` §6.6 step 5 names this fallback); `ConfigurationCacheTest` is what shows it |
| U2-d | `pluginsConfiguration.withType<DokkaHtmlPluginParameters>().configureEach { footerMessage.set(...) }` styles the module pages in V2 mode (the typed form of the `html { }` block MyGameTools writes in a script) | The footer is set through `pluginsConfiguration.named("html")`; no automated test sees the footer (listed in §7.4), manual step M9 does |
| U2-e | The code of §5 compiles and applies as written. It is derived from documentation and from reading the pinned sources of Kotlin Gradle plugin 2.4.21, Dokka 2.3.0 (whose plugin API Dokka 2.3.1 keeps) and vanniktech 0.37.0, and was not compiled when the plan was written. The assumptions that carry the most weight are U2-a, U2-b, U2-c and U2-d | The first `:build-logic:check` (U2-1) is the measurement; each fix stays inside this unit's files, and the signatures of §6 are unchanged unless a fix cannot avoid it |

---

## 4. Design

### 4.1 Shape

```mermaid
flowchart TB
  subgraph module[A module build script, U3]
    ms[plugins id spartangraphics.xxx]
  end

  subgraph conv[build-logic precompiled scripts]
    kmp[kmp-library]
    jvm[jvm-library]
    pub[publishing]
  end

  subgraph helpers[com.spartanlabs.graphics.build]
    cat[Catalog.kt<br/>catalog, version, library, kotlinFloor]
    sb[SpartanBuild.kt]
    floor[Floor.kt<br/>parseKotlinFloor, applyFloor, applyJvmShape]
    api[PublicApi.kt<br/>guardPublicApi]
    sets[TestSets.kt<br/>parseTestSets, testSetFilterPattern, configureTestSets]
    docs[Docs.kt<br/>configureDokka, VerifyDokkaSourceSets]
    bom[VerifyBomCoverage.kt<br/>bomCoverageProblems]
  end

  ms --> kmp
  ms --> jvm
  ms --> pub
  kmp --> pub
  jvm --> pub
  kmp & jvm --> floor
  kmp & jvm --> api
  kmp & jvm --> sets
  kmp & jvm --> cat
  floor --> cat
  floor --> sb
  api --> sb
  sets --> sb
  pub -->|withPlugin kotlin.multiplatform / kotlin.jvm| docs
  pub -->|withPlugin java-platform: JavaPlatform, no Dokka| pub
  docs --> sb
  ms -.->|graphics-bom script registers the task class, U3| bom
```

Solid arrows are calls. `VerifyBomCoverage` is a task class that U3's `graphics-bom/build.gradle.kts` registers; no
convention applies it.

### 4.2 Decisions that fix the shape (argued from the subject)

- **Precompiled script plugins plus typed `.kt` helpers.** The scripts keep the typed `kotlin {}`/`mavenPublishing {}`
  accessors; everything that has a failure path or needs a test lives in `.kt` files where the component and deterministic
  sets reach it. Binary plugins would lose the accessors; the generated-`libs`-accessor workaround leans on an internal Gradle
  class for about ten lookups, so `Catalog.kt` wraps `VersionCatalogsExtension` instead.
- **Helpers take the extension or options type as the receiver.** Typed accessors exist only inside precompiled
  scripts, so `guardPublicApi()` is an extension on `KotlinBaseExtension` (serving both Kotlin extensions),
  `applyFloor` on `KotlinCommonCompilerOptions`, `applyJvmShape` on `KotlinJvmCompilerOptions`.
- **`internal` helpers, `public` task classes.** Module scripts outside `build-logic` reference only the two task
  classes; they are `public abstract` with KDoc. Everything else is `internal` and is visible to the
  `build-logic` test source set.
- **The floor's language level is derived, not duplicated.** The catalog holds `kotlin-floor = "2.2.0"`; `2.2` is
  computed from it, so the stdlib pin and `languageVersion`/`apiVersion` cannot drift.
- **Plugins are requested by id, never with a version, and Kotlin/Dokka/vanniktech are not applied to `build-logic`
  itself.** They are on its classpath as markers derived from the same four catalog aliases the root block applies,
  so the two cannot load different versions.
- **The Dokka helper and the publishing convention select by module kind through `pluginManager.withPlugin(...)`.**
  `withPlugin` fires immediately for an already-applied plugin and later for one applied afterwards, so the order of
  `plugins {}` entries is irrelevant. The BOM (`java-platform`) therefore never receives Dokka, a Kotlin plugin or an
  ABI task.
- **`JVM_TARGET` is derived from `JVM_LEVEL`** (`JvmTarget.fromTarget(JVM_LEVEL.toString())`, which equals
  `JvmTarget.JVM_21`), so a future level bump is one edit.
- **A convention applying `spartangraphics.publishing` to a project of no recognised kind fails at the end of
  evaluation.** vanniktech's own auto-detection would otherwise pick a platform silently (and could change the jar
  format), which the explicit `configure(...)` calls exist to prevent. The failure is the extension path of
  architecture §8.3 made loud: "add a `withPlugin` branch".

### 4.3 Error-handling policy (applies to every signature in §5)

| Failure | Kind | Handling |
| --- | --- | --- |
| Floor string malformed or unsupported; `-PtestSet` names an unknown set; module scripts unreadable | **expected** (bad input or environment) | pure function returns `Result.failure(...)`; unwrapped with `getOrElse`/`fold` at exactly one named place, which throws `GradleException` with the function's message and the cause |
| Catalog alias missing; catalog `libs` not registered; project applies publishing with no recognised kind; Dokka registered no source set; BOM and modules disagree | **configuration/programmer error surfaced to the build author** | `GradleException` thrown at the function that detects it (these are the build's own guards: raising is their contract), message names the file, table and alias or the repair |
| A required `@Input` property unset on a task | programmer error | Gradle's own task validation fails the build; the code does not defend against it |

The unwrap points: `VersionCatalog.kotlinFloor()` (floor), `Project.configureTestSets()` (test sets),
`VerifyBomCoverage.verify()` (script read and coverage), `VerifyDokkaSourceSets.verify()` (empty source-set list).
Pure functions never throw for expected failures.

### 4.4 Logging

`build-logic` logs through Gradle's `Logger` (slf4j-backed; `kotlin-dsl`'s `gradleApi()` brings its own provider, so
neither kotlin-logging nor logback is on this build's classpath). Events:

| Event | Where | Level | Content |
| --- | --- | --- | --- |
| Test sets selected | `configureTestSets` | `info` | project path and the parsed set list |
| `-PtestSet` rejected | `configureTestSets` (thrown) | surfaced as the build failure | the parser's message |
| Dokka configured | `configureDokka` | `info` | project path, source-link root, footer |
| Dokka documents source sets | `VerifyDokkaSourceSets.verify` | `info` | sorted names and module path (`DokkaSourceSetGuardTest` reads `commonMain`, `jsMain`, `jvmMain`, `main` from this line) |
| Dokka guard failed | `VerifyDokkaSourceSets.verify` (thrown) | build failure | module path and repair |
| Publishing kind selected | `spartangraphics.publishing` | `info` | project path and kind (`kotlin-multiplatform`, `kotlin-jvm`, `java-platform`) |
| BOM coverage verified | `VerifyBomCoverage.verify` | `info` | scanned module count, `kmp` and `jvm` lists |
| BOM coverage problems | `VerifyBomCoverage.verify` (thrown) | build failure | one problem per line |

---

## 5. File-by-file changes

All paths are relative to the repository root. Every file is new. Order of implementation: §5.1 and §5.2, the
helpers §5.3 to §5.9 (compile after each), then the scripts §5.10 to §5.12 (the scripts need the helpers).

Code is the complete intended content. It has not been compiled; the assumptions it rests on, U2-e first, are in §3.

### 5.1 `build-logic/settings.gradle.kts`

```kotlin
// build-logic is a plugin build, included from the root settings' pluginManagement block. A plugin build does not
// inherit the main build's version catalog, so the same file is imported here under the same name: the root build's
// plugins {} block and this build then read one set of versions.
dependencyResolutionManagement {
    repositories {
        mavenCentral()
        gradlePluginPortal() // fallback for plugin markers; the markers used here are also on Maven Central
    }
    versionCatalogs {
        create("libs") { from(files("../gradle/libs.versions.toml")) }
    }
}

rootProject.name = "build-logic"
```

No toolchain resolver, no `pluginManagement`: `kotlin-dsl` is part of the Gradle distribution and `build-logic`
declares no toolchain (so a composite consumer needs no JDK 21 provisioning for it).

### 5.2 `build-logic/build.gradle.kts` (this unit's part, and where U4's part begins)

```kotlin
plugins {
    // kotlin-dsl supplies Gradle's embedded Kotlin and the precompiled-script-plugin machinery.
    // Never give it a version; never apply kotlin("jvm") or the Kotlin Gradle plugin to this build (they are
    // dependencies below, not plugins here).
    `kotlin-dsl`
}

dependencies {
    // The four plugins the conventions apply by id, as plugin-marker dependencies derived from the SAME four catalog
    // aliases the root build's plugins {} block applies, so the two cannot disagree on a version.
    implementation(plugin(libs.plugins.kotlin.multiplatform))
    implementation(plugin(libs.plugins.kotlin.jvm))
    implementation(plugin(libs.plugins.dokka))
    implementation(plugin(libs.plugins.vanniktech.publish))
}

// Marker coordinates for a catalog [plugins] alias (the helper Gradle's version-catalog documentation shows).
fun DependencyHandlerScope.plugin(plugin: Provider<PluginDependency>): Provider<String> =
    plugin.map { "${it.pluginId}:${it.pluginId}.gradle.plugin:${it.version.requiredVersion}" }
```

Notes.

- `PluginDependency` and `Provider` are Kotlin DSL default imports; `DependencyHandlerScope` too.
- This is the whole file at this stage. U4 appends its test block after the `plugin()` helper (the test dependencies
  and the four test tasks); it adds no import and leaves the `implementation` lines and the helper untouched.
- Failure path: a missing `[plugins]` alias is a Gradle accessor error at script compile time (the alias names are
  U1's catalog).

### 5.3 `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/SpartanBuild.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.jetbrains.kotlin.gradle.dsl.JvmTarget

/**
 * Build policy that is not an artifact version: typed constants, deliberately not in the version catalog (a catalog
 * holds libraries; Gradle's own guidance says not to store non-library constants there).
 *
 * Immutable. Every member is a parameter of the conventions: change it here and nowhere else.
 */
internal object SpartanBuild {
    /** JDK feature release of the toolchain and the bytecode level of every published module. */
    const val JVM_LEVEL = 21

    /** [JVM_LEVEL] as a Kotlin `jvmTarget`; derived so the two cannot drift. Equals [JvmTarget.JVM_21]. */
    val JVM_TARGET: JvmTarget = JvmTarget.fromTarget(JVM_LEVEL.toString())

    /**
     * The six persistent test sets, in the order the named test sets list them. `gating` is a process, has no
     * package, and is therefore deliberately absent: `-PtestSet=gating` is rejected (see [parseTestSets]).
     */
    val TEST_SETS: List<String> = listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")

    /**
     * Fully qualified names of annotations that mark public-but-not-API declarations, excluded from the ABI dumps.
     * Empty in G1. Markers meant to stay visible in the dumps (the experimental opt-in tier, `@SupportedExtension`)
     * must NOT be listed: excluding them would hide the changes the dumps exist to show.
     */
    val NON_PUBLIC_API_MARKERS: List<String> = emptyList()

    /** Gradle path of the bill-of-materials project every library module depends on. */
    const val BOM_PROJECT_PATH = ":graphics-bom"

    /**
     * Footer of the module sites. Equals the footer string in the root `build.gradle.kts`, which cannot import
     * `build-logic` classes; the one string the design states twice.
     */
    const val DOKKA_FOOTER = "© 2026 Spartan Laboratories"
}
```

Failure path: `JvmTarget.fromTarget` throws only for an unsupported level, a programmer error that fails class
initialisation the first time the object is touched (visible in the first `:build-logic:check` and every test).

### 5.4 `.../Catalog.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.artifacts.MinimalExternalModuleDependency
import org.gradle.api.artifacts.VersionCatalog
import org.gradle.api.artifacts.VersionCatalogsExtension
import org.gradle.api.provider.Provider
import org.gradle.kotlin.dsl.getByType
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion

private const val CATALOG_NAME = "libs"
private const val CATALOG_FILE = "gradle/libs.versions.toml"

/**
 * The version catalog `libs` of the build this project belongs to. Precompiled script plugins cannot use generated
 * `libs` accessors, so every lookup in `build-logic` goes through this property and [version]/[library].
 *
 * @throws GradleException if no catalog named `libs` is registered (a settings misconfiguration).
 */
internal val Project.catalog: VersionCatalog
    get() = extensions.getByType<VersionCatalogsExtension>().find(CATALOG_NAME).orElseThrow {
        GradleException("No version catalog '$CATALOG_NAME' is registered; $CATALOG_FILE must be the build's default catalog.")
    }

/**
 * The required version of the catalog's `[versions]` entry [alias].
 *
 * @param alias the entry name as written in the TOML (dashes, e.g. `kotlin-floor`).
 * @return the entry's required version string.
 * @throws GradleException naming [CATALOG_FILE], the table `[versions]` and [alias] when the entry is missing.
 */
internal fun VersionCatalog.version(alias: String): String =
    findVersion(alias).map { it.requiredVersion }.orElseThrow { missingEntry("[versions]", alias) }

/**
 * The `[libraries]` entry [alias] as a dependency provider (versionless entries take their version from a BOM).
 *
 * @param alias the entry name as written in the TOML.
 * @return a provider that can be passed to `api`, `implementation`, `platform(...)` and friends.
 * @throws GradleException naming [CATALOG_FILE], the table `[libraries]` and [alias] when the entry is missing.
 */
internal fun VersionCatalog.library(alias: String): Provider<MinimalExternalModuleDependency> =
    findLibrary(alias).orElseThrow { missingEntry("[libraries]", alias) }

/**
 * The consumer floor's language and API version, derived from the catalog's `kotlin-floor` (for example `2.2.0` gives
 * 2.2). This is the single place a floor failure becomes a `GradleException`; the parsing is [parseKotlinFloor].
 *
 * @return the Kotlin language level to pass to [applyFloor].
 * @throws GradleException (cause: the parser's failure) when `kotlin-floor` is missing, malformed or unsupported.
 */
internal fun VersionCatalog.kotlinFloor(): KotlinVersion =
    parseKotlinFloor(version(KOTLIN_FLOOR_KEY)).getOrElse { cause ->
        throw GradleException(cause.message ?: "Invalid catalog entry '$KOTLIN_FLOOR_KEY'.", cause)
    }

private fun missingEntry(table: String, alias: String) =
    GradleException("$CATALOG_FILE has no $table entry '$alias'.")
```

Error design: the two lookups throw (a missing alias is a mistake in a build file, found on the first
configuration, never a recoverable runtime state). `CatalogTest` pins the three message parts.

### 5.5 `.../Floor.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.jetbrains.kotlin.gradle.dsl.JvmDefaultMode
import org.jetbrains.kotlin.gradle.dsl.KotlinCommonCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion // the Gradle DSL enum, not kotlin.KotlinVersion

/** The catalog key of the consumer floor; used in every message about it. */
internal const val KOTLIN_FLOOR_KEY = "kotlin-floor"

private val FLOOR_LEVEL = Regex("""^(\d+)\.(\d+)(?:\..*)?$""")

/**
 * Pure. Maps a floor version string to the Kotlin language level it implies: the first two components.
 * `"2.2.0"`, `"2.2.21"` and `"2.2"` give [KotlinVersion.KOTLIN_2_2].
 *
 * @param version the value of the catalog's [KOTLIN_FLOOR_KEY] entry.
 * @return success with the language level, or failure (an [IllegalArgumentException]) whose message names the
 *   catalog key [KOTLIN_FLOOR_KEY] when the string has no numeric `major.minor` prefix (`""`, `"2"`, `"2.x.0"`) or the
 *   level is not one the Kotlin Gradle plugin on this build's classpath supports (`"9.9.0"`).
 */
internal fun parseKotlinFloor(version: String): Result<KotlinVersion> {
    val level = FLOOR_LEVEL.matchEntire(version.trim())?.let { "${it.groupValues[1]}.${it.groupValues[2]}" }
        ?: return Result.failure(
            IllegalArgumentException("Catalog entry '$KOTLIN_FLOOR_KEY' is '$version'; expected <major>.<minor>[.<patch>], for example 2.2.0.")
        )
    return runCatching { KotlinVersion.fromVersion(level) }.fold(
        onSuccess = { Result.success(it) },
        onFailure = {
            Result.failure(
                IllegalArgumentException("Catalog entry '$KOTLIN_FLOOR_KEY' is '$version'; the Kotlin Gradle plugin does not know language level $level.", it)
            )
        },
    )
}

/**
 * The consumer floor: the metadata this module writes and the library API it may use both follow [floor]. Set at the
 * extension level, so it covers every target and shared source set. The js/web klib ABI still follows the compiler;
 * `coreLibrariesVersion` is not lowered.
 *
 * `.set` rather than `=` keeps this independent of the assignment plugin reaching into `.kt` files.
 *
 * @param floor the language and API level, from [kotlinFloor].
 */
internal fun KotlinCommonCompilerOptions.applyFloor(floor: KotlinVersion) {
    languageVersion.set(floor)
    apiVersion.set(floor)
}

/**
 * The JVM bytecode level plus the published default-method shape. `ENABLE` also emits `DefaultImpls`, so a consumer on
 * an older Kotlin that implements a published interface still compiles. It is the compiler default only because
 * language 2.2 switches it on; stating it keeps the shape fixed across later floor changes.
 */
internal fun KotlinJvmCompilerOptions.applyJvmShape() {
    jvmTarget.set(SpartanBuild.JVM_TARGET)
    jvmDefault.set(JvmDefaultMode.ENABLE)
}
```

`applyFloor` and `applyJvmShape` cannot fail (they assign properties). `parseKotlinFloor` never throws;
`Catalog.kt` unwraps it. `KotlinFloorTest` asserts the seven inputs named in its KDoc.

### 5.6 `.../PublicApi.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.jetbrains.kotlin.gradle.dsl.KotlinBaseExtension
import org.jetbrains.kotlin.gradle.dsl.abi.ExperimentalAbiValidation

/**
 * Turns on the two public-API guards of a library module: strict explicit API (main and common compilations; test
 * source sets are exempt) and the Kotlin Gradle plugin's ABI validation, with reference dumps in `<module>/api/` and
 * `check` depending on `checkKotlinAbi`. One function serves the multiplatform and the JVM extension because
 * `explicitApi()` and `abiValidation` are members of [KotlinBaseExtension]'s hierarchy.
 *
 * Call it from library conventions only: once a project has called `abiValidation`, the tasks cannot be switched off,
 * so a later non-API module (sample, benchmark) must not apply a library convention.
 *
 * Does not throw. A mis-set marker name is not detected here (an unknown annotation simply excludes nothing).
 */
@OptIn(ExperimentalAbiValidation::class) // the single opt-in of the build: the DSL is experimental in 2.4
internal fun KotlinBaseExtension.guardPublicApi() {
    explicitApi()
    abiValidation {
        // Default layout: <projectDir>/api/<project.name>.api, plus <project.name>.klib.api for a klib target.
        filters {
            exclude { annotatedWith.addAll(SpartanBuild.NON_PUBLIC_API_MARKERS) }
        }
        // checkKotlinAbi reads the files updateKotlinAbi writes; without an ordering Gradle 9 rejects
        // `updateKotlinAbi checkKotlinAbi` in one invocation ("uses this output without declaring a dependency").
        checkTaskProvider.configure { mustRunAfter(updateTaskProvider) }
    }
}
```

The 2.4 names only (`filters`, `exclude`, `checkTaskProvider`, `updateTaskProvider`); the removed `enabled`,
`klib {}`, `legacyDump {}`, `variants`, `excluded`/`included` are never used.

### 5.7 `.../TestSets.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.provider.Provider
import org.gradle.api.tasks.testing.AbstractTestTask
import org.gradle.kotlin.dsl.withType

private const val GATING = "gating"

/**
 * Pure. Parses the value of `-PtestSet`.
 *
 * `null` or blank gives success with an empty list (no filter). Entries are comma-separated, trimmed, blank entries
 * are ignored, duplicates are dropped and the request order is kept. Matching is case-sensitive.
 *
 * @param raw the raw property value, or `null` when unset.
 * @param known the selectable set names ([SpartanBuild.TEST_SETS] in the build).
 * @return success with the requested sets, or failure (an [IllegalArgumentException]) whose message names every
 *   unknown value and lists [known]; when `gating` is one of the unknown values the message adds that the gating set
 *   is the pre-commit run described in `CONTRIBUTING.md`, section "Test sets", and has no package, so selecting it
 *   would select nothing.
 */
internal fun parseTestSets(raw: String?, known: List<String>): Result<List<String>> {
    val requested = raw.orEmpty().split(',').map(String::trim).filter(String::isNotEmpty).distinct()
    val unknown = requested.filterNot(known::contains)
    return if (unknown.isEmpty()) Result.success(requested)
    else Result.failure(IllegalArgumentException(unknownSetsMessage(unknown, known)))
}

private fun unknownSetsMessage(unknown: List<String>, known: List<String>): String = buildString {
    append("Unknown -PtestSet value(s) $unknown; expected a comma-separated subset of $known.")
    if (GATING in unknown) {
        append(" 'gating' is not selectable: the gating set is the pre-commit run described in CONTRIBUTING.md, section \"Test sets\", and has no package.")
    }
}

/**
 * Pure. The test-class filter pattern of a test set: every test of that set, in any production package, on any target.
 *
 * @param testSet a name from [SpartanBuild.TEST_SETS].
 * @return `com.spartanlabs.testing.<testSet>.*`.
 */
internal fun testSetFilterPattern(testSet: String): String = "com.spartanlabs.testing.$testSet.*"

/**
 * Applies `-PtestSet` to every test task of this project, `jvmTest`, `jsNodeTest` and `test` alike, including tasks
 * registered after this call (`configureEach`). With sets requested each task includes only the matching packages and
 * tolerates "no tests found" (a set with no tests on a target is a green no-op). With none requested nothing changes
 * and `check` runs every set.
 *
 * This is the one place a failed parse becomes an exception. The property is read at configuration time, so it is a
 * configuration-cache input; in a composite build the including build's `-P` value reaches this build, and an unknown
 * set fails with this build's message.
 *
 * @param requested the raw property; a parameter so component tests can supply a value (a `ProjectBuilder` project
 *   cannot receive `-P`). Defaults to the Gradle property `testSet`.
 * @throws GradleException (cause: the parser's failure) when the requested value names an unknown set.
 */
internal fun Project.configureTestSets(requested: Provider<String> = providers.gradleProperty("testSet")) {
    val testSets = parseTestSets(requested.orNull, SpartanBuild.TEST_SETS).getOrElse { cause ->
        throw GradleException(cause.message ?: "Invalid -PtestSet.", cause)
    }
    if (testSets.isEmpty()) return
    logger.info("Test sets selected for {}: {}", path, testSets)
    tasks.withType<AbstractTestTask>().configureEach {
        filter.isFailOnNoMatchingTests = false
        testSets.forEach { filter.includeTestsMatching(testSetFilterPattern(it)) }
    }
}
```

Adopted from GeneralTools' `parseTestLevels`: same trimming, blank-skipping and de-duplication. What changed here: the
set names (six, of this build), the `gating` message, the pattern function made separately testable
(`testSetFilterPattern`), and the property renamed to `-PtestSet`.

### 5.8 `.../Docs.kt`

```kotlin
package com.spartanlabs.graphics.build

import com.vanniktech.maven.publish.tasks.JavadocJar as JavadocJarTask
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.Project
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.TaskAction
import org.gradle.kotlin.dsl.getByType
import org.gradle.kotlin.dsl.register
import org.gradle.kotlin.dsl.withType
import org.gradle.work.DisableCachingByDefault
import org.jetbrains.dokka.gradle.DokkaExtension
import org.jetbrains.dokka.gradle.engine.plugins.DokkaHtmlPluginParameters

/**
 * The Dokka task that holds a module's HTML site in a declared `@OutputDirectory`; the input of every javadoc jar.
 * The lifecycle task `dokkaGenerate` has no outputs and would give an empty jar.
 */
internal const val DOKKA_HTML_PUBLICATION = "dokkaGeneratePublicationHtml"

private const val SOURCE_LINK_ROOT_URL = "https://github.com/SpartanLaboratories/SpartanGraphics/blob/main"

/** The failure message of [VerifyDokkaSourceSets]; names the module, the likely cause and the repair. */
internal fun noDokkaSourceSetsMessage(modulePath: String): String =
    "Dokka has no source set to document in $modulePath, so its site and javadoc jar would be empty. This almost " +
        "always means Dokka could not load KotlinBasePlugin: a run that configures the build prints that warning, a " +
        "run that reuses a configuration cache entry does not. Keep the Kotlin, Dokka and vanniktech plugins in the " +
        "root build.gradle.kts plugins {} block with their versions from the catalog, and request them without a " +
        "version everywhere else."

/**
 * Fails the build when Dokka would document nothing because it registered no source set.
 *
 * Dokka itself only warns when it cannot load `KotlinBasePlugin` (the Kotlin plugin lives in another classloader) and
 * then renders an empty site; a module with no Kotlin source yet also renders nothing, so only the *configured*
 * source sets tell the two apart. On a run that reuses a configuration cache entry Dokka does not warn at all, and
 * this task is the only signal.
 *
 * @property documentedSourceSets names of the Dokka source sets that will be documented (not suppressed). Captured at
 *   configuration time so the task does not touch the project at execution time.
 * @property modulePath the owning project's path, used in the message.
 */
@DisableCachingByDefault(because = "Compares configured names only; there is nothing to cache.")
public abstract class VerifyDokkaSourceSets : DefaultTask() {
    @get:Input
    public abstract val documentedSourceSets: ListProperty<String>

    @get:Input
    public abstract val modulePath: Property<String>

    /**
     * Succeeds when [documentedSourceSets] is non-empty.
     *
     * @throws GradleException with [noDokkaSourceSetsMessage] when it is empty. This throw is the task's contract (the
     *   guard exists to fail the build), the one place the condition becomes an exception.
     */
    @TaskAction
    public fun verify() {
        val names = documentedSourceSets.get()
        if (names.isEmpty()) throw GradleException(noDokkaSourceSetsMessage(modulePath.get()))
        logger.info("Dokka documents {} in {}", names, modulePath.get())
    }
}

/**
 * Applies Dokka to a Kotlin library module and configures it: JDK level, source links, the module footer, the
 * `verifyDokkaSourceSets` guard and the `javadocJars` lifecycle task. Call it once per project, from
 * `withPlugin(<kotlin plugin>)`, never for the BOM.
 *
 * Dokka is requested by id with no version: the root `plugins {}` block loaded it, and the root script's `dokka {}`
 * block does not compile without that line, so the typed `DokkaExtension` lookup always sees that one copy.
 *
 * Wiring: `verifyDokkaSourceSets` is on `check` and runs ahead of `dokkaGenerateModuleHtml` (what the root aggregate
 * consumes) and `dokkaGeneratePublicationHtml` (what every javadoc jar consumes). `tasks.named` is used on purpose:
 * Dokka registers both tasks while its plugin applies, and a rename in a future Dokka should fail here, not silently
 * un-guard the module.
 *
 * @throws org.gradle.api.UnknownTaskException if a Dokka task renamed (a Dokka upgrade), or
 *   `org.gradle.api.UnknownDomainObjectException` if the Dokka extension is not the one this build compiled against.
 */
internal fun Project.configureDokka() {
    pluginManager.apply("org.jetbrains.dokka") // no version: the root plugins {} block loaded the plugin

    val dokka = extensions.getByType<DokkaExtension>()
    val repositoryRoot = isolated.rootProject.projectDirectory // Isolated-Projects-safe way to name the root

    dokka.dokkaSourceSets.configureEach {
        jdkVersion.set(SpartanBuild.JVM_LEVEL)
        sourceLink {
            // The repository root as the local directory: one block serves every source set of a KMP or JVM module.
            localDirectory.set(repositoryRoot)
            remoteUrl(SOURCE_LINK_ROOT_URL)
        }
    }
    // Module pages render with their OWN html configuration; the root block only styles the aggregate pages.
    dokka.pluginsConfiguration.withType<DokkaHtmlPluginParameters>().configureEach {
        footerMessage.set(SpartanBuild.DOKKA_FOOTER)
    }

    val owner = path // the project path; inside the task block, `path` would be the task's
    val verify = tasks.register<VerifyDokkaSourceSets>("verifyDokkaSourceSets") {
        group = "verification"
        description = "Fails when Dokka registered no source set for this module (empty site and javadoc jar)."
        documentedSourceSets.set(
            providers.provider { dokka.dokkaSourceSets.filterNot { it.suppress.get() }.map { it.name }.sorted() },
        )
        modulePath.set(owner)
    }
    tasks.named("check") { dependsOn(verify) }
    tasks.named("dokkaGenerateModuleHtml") { dependsOn(verify) }
    tasks.named(DOKKA_HTML_PUBLICATION) { dependsOn(verify) }

    tasks.register("javadocJars") {
        group = "documentation"
        description = "Builds every javadoc jar of this module from Dokka's HTML publication."
        // Lazy: vanniktech registers its javadoc-jar tasks later, when the publishing convention calls configure(...).
        dependsOn(tasks.withType<JavadocJarTask>())
    }
    logger.info(
        "Dokka configured for {}: source links to {}, footer '{}'",
        owner,
        SOURCE_LINK_ROOT_URL,
        SpartanBuild.DOKKA_FOOTER,
    )
}
```

### 5.9 `.../VerifyBomCoverage.kt`

```kotlin
package com.spartanlabs.graphics.build

import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.provider.SetProperty
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.InputFiles
import org.gradle.api.tasks.PathSensitive
import org.gradle.api.tasks.PathSensitivity
import org.gradle.api.tasks.TaskAction
import org.gradle.work.DisableCachingByDefault
import java.io.File

private const val KMP_LIBRARY_ID = "spartangraphics.kmp-library"
private const val JVM_LIBRARY_ID = "spartangraphics.jvm-library"
private const val BOM_SCRIPT = "graphics-bom/build.gradle.kts"

// A whole token: starts at "spartangraphics." and runs over every id character, so `spartangraphics.kmp-library-x`
// is one token and is not `spartangraphics.kmp-library`.
private val PLUGIN_ID_TOKEN = Regex("""(?<![A-Za-z0-9_.\-])spartangraphics\.[A-Za-z0-9_.\-]+""")
private val LIBRARY_ID_SHAPE = Regex("""^spartangraphics\.[A-Za-z0-9_\-]+-library$""")
// One left-to-right pass over both comment forms, so the comment that opens first wins: a "/*" inside a line comment
// and a "//" inside a block comment are comment text. A line comment needs a line start or whitespace before it, so
// "https://" in a string survives; the replacement keeps that whitespace.
private val COMMENT = Regex("""(?m)(^|\s)//.*$|/\*[\s\S]*?\*/""")

/** Which library convention ids a module script applies. */
private data class LibraryIds(val kmp: Boolean, val jvm: Boolean, val unknown: List<String>)

private fun classify(script: String): LibraryIds {
    val code = script.replace(COMMENT, "$1")
    val tokens = PLUGIN_ID_TOKEN.findAll(code).map { it.value }.toSet()
    return LibraryIds(
        kmp = KMP_LIBRARY_ID in tokens,
        jvm = JVM_LIBRARY_ID in tokens,
        unknown = tokens.filter { LIBRARY_ID_SHAPE.matches(it) && it != KMP_LIBRARY_ID && it != JVM_LIBRARY_ID }.sorted(),
    )
}

/**
 * Pure. The disagreements between the module directories and the BOM's two module lists; empty means consistent.
 *
 * Scripts are classified by the library convention id they apply (matched as whole tokens, ignoring comments); a
 * script applying neither id (the BOM itself, `build-logic`) is ignored. Exactly one problem is reported per cause,
 * each naming the module and the repair:
 * - a module applying a library convention but listed in neither list;
 * - a listed module with no directory, one that applies the other kind's convention, or one that applies no library
 *   convention;
 * - a module applying an unknown `spartangraphics.*-library` id ("teach VerifyBomCoverage the new module kind");
 * - a module applying both known library ids.
 * Problems are ordered by module name, directory-side problems before list-side problems.
 *
 * @param scripts module directory name to the text of its `build.gradle.kts`.
 * @param kmp the BOM's `kmpModules`.
 * @param jvm the BOM's `jvmModules`.
 * @return the problems, one human-readable sentence each; never throws.
 */
internal fun bomCoverageProblems(scripts: Map<String, String>, kmp: Set<String>, jvm: Set<String>): List<String> {
    val modules = scripts.toSortedMap().mapValues { (_, text) -> classify(text) }

    val directorySide = modules.flatMap { (name, ids) ->
        buildList {
            ids.unknown.forEach {
                add("Module '$name' applies '$it', which VerifyBomCoverage does not know: teach VerifyBomCoverage the new module kind and add its publications to the BOM.")
            }
            if (ids.kmp && ids.jvm) add("Module '$name' applies both $KMP_LIBRARY_ID and $JVM_LIBRARY_ID; a module has exactly one library convention.")
            if (ids.kmp && !ids.jvm && name !in kmp && name !in jvm) add("Module '$name' applies $KMP_LIBRARY_ID but is not in kmpModules in $BOM_SCRIPT; add it there.")
            if (ids.jvm && !ids.kmp && name !in kmp && name !in jvm) add("Module '$name' applies $JVM_LIBRARY_ID but is not in jvmModules in $BOM_SCRIPT; add it there.")
        }
    }

    fun listSide(listName: String, listed: Set<String>, ownId: String, otherId: String, ownApplied: (LibraryIds) -> Boolean, otherApplied: (LibraryIds) -> Boolean) =
        listed.sorted().mapNotNull { name ->
            val ids = modules[name]
            when {
                ids == null -> "'$name' is listed in $listName in $BOM_SCRIPT but has no directory with a build.gradle.kts; remove it or create the module."
                ownApplied(ids) -> null
                otherApplied(ids) -> "'$name' is listed in $listName but applies $otherId; move it to the other list in $BOM_SCRIPT."
                ids.unknown.isNotEmpty() -> null // already reported on the directory side
                else -> "'$name' is listed in $listName but its build script applies no library convention; remove it or apply $ownId."
            }
        }

    return directorySide +
        listSide("kmpModules", kmp, KMP_LIBRARY_ID, JVM_LIBRARY_ID, { it.kmp }, { it.jvm }) +
        listSide("jvmModules", jvm, JVM_LIBRARY_ID, KMP_LIBRARY_ID, { it.jvm }, { it.kmp })
}

/** Reads each module build script; a failure is the unreadable file's path and cause, never a partial map. */
internal fun readModuleScripts(files: Collection<File>): Result<Map<String, String>> =
    runCatching { files.associate { it.parentFile.name to it.readText() } }

/**
 * Fails `check` when the library modules on disk and the BOM's two module lists disagree: a forgotten BOM entry, a stale
 * one, or a module of a kind the BOM does not know. Registered by `graphics-bom/build.gradle.kts` and wired into its
 * `check`. Reads files only, never another project, so it is configuration-cache and Isolated-Projects safe.
 *
 * @property moduleScripts the `build.gradle.kts` of every module directory, one level below the repository root
 *   (relative-path sensitive inputs; the module name is the file's parent directory name).
 * @property kotlinMultiplatformModules the BOM's `kmpModules` (directory names).
 * @property kotlinJvmModules the BOM's `jvmModules` (directory names).
 */
@DisableCachingByDefault(because = "Reads build scripts and declares no output; there is nothing to cache.")
public abstract class VerifyBomCoverage : DefaultTask() {
    @get:InputFiles
    @get:PathSensitive(PathSensitivity.RELATIVE)
    public abstract val moduleScripts: ConfigurableFileCollection

    @get:Input
    public abstract val kotlinMultiplatformModules: SetProperty<String>

    @get:Input
    public abstract val kotlinJvmModules: SetProperty<String>

    /**
     * Succeeds when [bomCoverageProblems] is empty.
     *
     * @throws GradleException containing every problem, one per line, or reporting that a module script could not be
     *   read (cause attached). These throws are the task's contract and the one place the pure results become exceptions.
     */
    @TaskAction
    public fun verify() {
        val scripts = readModuleScripts(moduleScripts.files).getOrElse { cause ->
            throw GradleException("verifyBomCoverage could not read the module build scripts: ${cause.message}", cause)
        }
        val problems = bomCoverageProblems(scripts, kotlinMultiplatformModules.get(), kotlinJvmModules.get())
        if (problems.isNotEmpty()) throw GradleException(problems.joinToString("\n"))
        logger.info("BOM coverage verified over {} modules: kmp={}, jvm={}", scripts.size, kotlinMultiplatformModules.get(), kotlinJvmModules.get())
    }
}
```

Notes for the implementer.

- The KDoc deliberately avoids the glob `*/build.gradle.kts`, because `*/` would end the comment.
- Comment stripping exists because `*/build.gradle.kts` also matches the BOM's own script and `build-logic`'s, and a
  comment mentioning a convention id must not classify a script. The line-comment branch needs a line start or
  preceding whitespace, so a URL such as `https://github.com/...` inside a POM string is untouched. Both comment forms
  are stripped in one pass, so a `/*` inside a `//` comment (`// see docs/* ...`) opens no block that could swallow
  a later plugin id; a `/*` inside a string still opens one, as a `//` after whitespace inside a string still ends
  the code there, which the fixed shape of the module scripts allows.
- Whole-token cases: `spartangraphics.kmp-library-x` is neither known id and does not end in `-library`, so it is
  ignored (no problem), and listing its module gives the "applies no library convention" problem.
- `moduleScripts` paths: the module name is the file's parent directory name, so the fileTree U3 passes must be
  `*/build.gradle.kts` relative to the repository root.

### 5.10 `build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts`

```kotlin
// Convention: publishing to Maven Central through vanniktech, shared by both library conventions and the BOM.
// Applies the coordinates, signing, POM and the platform for the module's KIND. Releasing happens from the merged
// default branch, outside this build; nothing here holds a credential.

import com.spartanlabs.graphics.build.DOKKA_HTML_PUBLICATION
import com.spartanlabs.graphics.build.configureDokka
import com.vanniktech.maven.publish.JavaPlatform
import com.vanniktech.maven.publish.JavadocJar
import com.vanniktech.maven.publish.KotlinJvm
import com.vanniktech.maven.publish.KotlinMultiplatform
import com.vanniktech.maven.publish.SourcesJar

plugins {
    // By id, no version: the root plugins {} block loaded vanniktech. No Dokka here: the BOM applies this convention too.
    id("com.vanniktech.maven.publish")
}

//region Coordinates, signing, POM
// group and version come from the root gradle.properties (assigned to every project before any script runs); the
// artifactId is the project name, which equals the folder. Read into locals so no lambda receiver shadows them.
val publicationGroup = group.toString()
val publicationArtifact = name
val publicationVersion = version.toString()

mavenPublishing {
    publishToMavenCentral() // Central Portal publishing; G1 publishes nothing
    signAllPublications()   // applies to publication tasks only; the keys are never in the build or in CI
    coordinates(publicationGroup, publicationArtifact, publicationVersion)

    pom {
        inceptionYear.set("2026")
        url.set("https://github.com/SpartanLaboratories/SpartanGraphics")
        licenses {
            license {
                name.set("The Apache License, Version 2.0")
                url.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
                distribution.set("http://www.apache.org/licenses/LICENSE-2.0.txt")
            }
        }
        developers {
            developer {
                id.set("SpaSinghOut")
                name.set("Spartak Singh")
                url.set("https://github.com/SpaSinghOut")
            }
        }
        scm {
            url.set("https://github.com/SpartanLaboratories/SpartanGraphics/")
            connection.set("scm:git:git://github.com/SpartanLaboratories/SpartanGraphics.git")
            developerConnection.set("scm:git:ssh://git@github.com/SpartanLaboratories/SpartanGraphics.git")
        }
    }
}
//endregion

//region Platform by module kind
// The kind is pinned explicitly so a vanniktech upgrade, or a second Dokka plugin, cannot change the artifact shape
// silently. withPlugin fires immediately if the plugin is already applied and later if not, so plugin order is irrelevant.
// Dokka reaches only the two Kotlin kinds; the BOM never receives it.
pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
    logger.info("{}: publishing kind kotlin-multiplatform", path)
    configureDokka()
    mavenPublishing {
        configure(KotlinMultiplatform(javadocJar = JavadocJar.Dokka(DOKKA_HTML_PUBLICATION), sourcesJar = SourcesJar.Sources()))
    }
}
pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
    logger.info("{}: publishing kind kotlin-jvm", path)
    configureDokka()
    mavenPublishing {
        configure(KotlinJvm(javadocJar = JavadocJar.Dokka(DOKKA_HTML_PUBLICATION), sourcesJar = SourcesJar.Sources()))
    }
}
pluginManager.withPlugin("java-platform") {
    logger.info("{}: publishing kind java-platform", path)
    mavenPublishing { configure(JavaPlatform()) } // pom packaging: no javadoc jar, no sources jar, no Dokka
}

// A project of no recognised kind would be auto-configured by vanniktech with whatever it detects. Fail instead:
// a new module kind adds a withPlugin branch above (architecture 8.3, "Add a module kind").
afterEvaluate {
    val kinds = listOf("org.jetbrains.kotlin.multiplatform", "org.jetbrains.kotlin.jvm", "java-platform")
    if (kinds.none(pluginManager::hasPlugin)) {
        throw GradleException("$path applies spartangraphics.publishing but none of $kinds; add a withPlugin branch for its kind.")
    }
}
//endregion
```

Notes.

- `JavadocJar.Dokka(String)` and `SourcesJar.Sources()` are the 0.37.0 forms GeneralTools and MyGameTools use.
- The BOM's POM name/description and each module's are set by their own scripts (`mavenPublishing { pom { ... } }`,
  U3); this convention sets only what is shared.
- `GradleException` is a Kotlin DSL default import.
- Release. Every version bump is released automatically from the merged default branch with
  `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the
  CHANGELOG. Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases nothing; the
  first release is G7's `0.1.0`, whose tag style is settled then (the repository has no tags yet). Nothing in this
  convention changes for that: it declares coordinates, signing and the POM only.

### 5.11 `build-logic/src/main/kotlin/spartangraphics.kmp-library.gradle.kts`

```kotlin
// Convention: a published Kotlin Multiplatform library module (targets jvm and js/node).
// A module applies this id and declares only its POM text and its inter-module `api` edges.

import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.graphics.build.applyFloor
import com.spartanlabs.graphics.build.applyJvmShape
import com.spartanlabs.graphics.build.catalog
import com.spartanlabs.graphics.build.configureTestSets
import com.spartanlabs.graphics.build.guardPublicApi
import com.spartanlabs.graphics.build.kotlinFloor
import com.spartanlabs.graphics.build.library
import org.gradle.api.attributes.java.TargetJvmVersion

plugins {
    // No version on any plugin request in build-logic: the root build's plugins {} block loads these plugins once, with
    // versions from the catalog. A version here fails ("already on the classpath") or splits the classloader copy.
    id("org.jetbrains.kotlin.multiplatform")
    id("spartangraphics.publishing")
}

kotlin {
    //region Public-API guard, JDK and consumer floor
    guardPublicApi()
    jvmToolchain(SpartanBuild.JVM_LEVEL)
    // Extension level: covers every target and shared source set. The js klib ABI still follows the compiler (a web
    // consumer needs Kotlin 2.4); coreLibrariesVersion is NOT lowered because the web compilers reject an older stdlib.
    compilerOptions { applyFloor(catalog.kotlinFloor()) }
    //endregion

    //region Targets (default hierarchy template; no browser(), no wasmJs)
    jvm {
        compilerOptions { applyJvmShape() }
        // A KMP jvm publication declares no org.gradle.jvm.version. Declare it, so a consumer on an older JVM fails at
        // dependency resolution instead of with UnsupportedClassVersionError.
        attributes { attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, SpartanBuild.JVM_LEVEL) }
    }
    js { nodejs() }
    //endregion

    //region Dependencies by source set
    sourceSets {
        // The web compilers reject a stdlib klib older than themselves, so the js stdlib follows the compiler.
        val webStdlib = "org.jetbrains.kotlin:kotlin-stdlib:$coreLibrariesVersion"

        named("commonMain") {
            dependencies {
                // Published in the root metadata variant and every target module: one version for the whole family.
                // project.dependencies.platform(...) replaces KotlinDependencyHandler.platform(), removed in Kotlin 2.4.
                api(project.dependencies.platform(project.dependencies.project(SpartanBuild.BOM_PROJECT_PATH)))
                api(catalog.library("kotlin-stdlib-floor")) // published as `requires 2.2.0` in the jvm and metadata variants
                implementation(catalog.library("kotlin-logging"))
            }
        }
        named("jsMain") { dependencies { api(webStdlib) } }
        named("jvmMain") { dependencies { implementation(catalog.library("slf4j-api")) } } // kotlin-logging-jvm brings none
        named("commonTest") { dependencies { implementation(kotlin("test")) } }
        named("jvmTest") {
            dependencies {
                implementation(project.dependencies.platform(catalog.library("junit-bom"))) // lifts kotlin-test-junit5's 5.10.1 requests
                implementation(catalog.library("junit-jupiter"))
                runtimeOnly(catalog.library("junit-platform-launcher")) // must be explicit on Gradle 9
                implementation(catalog.library("mockk"))
                runtimeOnly(catalog.library("logback-classic")) // the JVM test logging backend
            }
        }
    }
    //endregion
}

configureTestSets() // -PtestSet on jvmTest and jsNodeTest alike
tasks.withType<Test>().configureEach { useJUnitPlatform() } // kotlin-test then resolves to kotlin-test-junit5
```

### 5.12 `build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts`

```kotlin
// Convention: a published Kotlin/JVM library module (java-library + Kotlin JVM).
// A module applies this id and declares only its POM text and its inter-module `api` edges.

import com.spartanlabs.graphics.build.SpartanBuild
import com.spartanlabs.graphics.build.applyFloor
import com.spartanlabs.graphics.build.applyJvmShape
import com.spartanlabs.graphics.build.catalog
import com.spartanlabs.graphics.build.configureTestSets
import com.spartanlabs.graphics.build.guardPublicApi
import com.spartanlabs.graphics.build.kotlinFloor
import com.spartanlabs.graphics.build.library

plugins {
    `java-library` // the `api` configuration; infers org.gradle.jvm.version from the toolchain
    // No version on any plugin request in build-logic (see spartangraphics.kmp-library).
    id("org.jetbrains.kotlin.jvm")
    id("spartangraphics.publishing")
}

kotlin {
    guardPublicApi()
    jvmToolchain(SpartanBuild.JVM_LEVEL) // also sets the Java toolchain, which sets TargetJvmVersion
    compilerOptions {
        applyFloor(catalog.kotlinFloor())
        applyJvmShape() // KotlinJvmProjectExtension.compilerOptions is KotlinJvmCompilerOptions
    }
}

dependencies {
    api(platform(project(SpartanBuild.BOM_PROJECT_PATH))) // Gradle's documented alignment shape; no cycle
    api(catalog.library("kotlin-stdlib-floor"))           // without it KGP would publish kotlin-stdlib at the compiler's version
    implementation(catalog.library("kotlin-logging"))
    implementation(catalog.library("slf4j-api"))

    testImplementation(kotlin("test"))
    testImplementation(platform(catalog.library("junit-bom")))
    testImplementation(catalog.library("junit-jupiter"))
    testRuntimeOnly(catalog.library("junit-platform-launcher")) // must be explicit on Gradle 9
    testImplementation(catalog.library("mockk"))
    testRuntimeOnly(catalog.library("logback-classic"))
}

configureTestSets()
tasks.withType<Test>().configureEach { useJUnitPlatform() }
```

### 5.13 One cross-unit block: `settings.gradle.kts`

Gradle fails configuration for an `includeBuild` whose directory is missing, so U1's settings file names no
`build-logic`, and this stage adds the block with the directory it names. It is the **first statement** of the root
`settings.gradle.kts`, above U1's `plugins {}` block (Gradle requires `pluginManagement` first):

```kotlin
pluginManagement {
    // A plugin build: it supplies the spartangraphics.* convention plugins and offers no dependency substitutions to
    // this build or to a consumer's composite. Plugins not found here resolve from the Gradle Plugin Portal, the default.
    includeBuild("build-logic")
}
```

Nothing else in U1's file changes.

---

## 6. Seams

### 6.1 Consumed from U1

| What | Name | Used by |
| --- | --- | --- |
| Catalog `[plugins]` aliases | `kotlin-multiplatform`, `kotlin-jvm`, `dokka`, `vanniktech-publish` | `build-logic/build.gradle.kts` (as `libs.plugins.<alias>`) |
| Catalog `[versions]` | `kotlin-floor` (`2.2.0`) | `Catalog.kt` via `kotlinFloor()` |
| Catalog `[libraries]` | `kotlin-stdlib-floor`, `kotlin-logging`, `slf4j-api`, `logback-classic`, `junit-bom`, `junit-jupiter`, `junit-platform-launcher`, `mockk` (the junit entries version-less, from the BOM; versions `junit = "5.14.4"`, `mockk = "1.14.12"`, `logback = "1.6.8"`, `kotlin-logging = "8.0.7"`, `slf4j = "2.0.20"`) | the two library conventions, by string through `Catalog.kt` |
| The root `plugins {}` hoist | the four aliases, Kotlin and vanniktech `apply false`, Dokka applied | the version-less plugin requests in every convention and in `configureDokka()`; `VerifyDokkaSourceSets`' message points to it |
| `gradle.properties` | `group=io.github.spartanlaboratories`, `version=0.1.0-SNAPSHOT` | `spartangraphics.publishing` (`coordinates`) |
| Root footer string | `© 2026 Spartan Laboratories` | must equal `SpartanBuild.DOKKA_FOOTER` |
| `.gitignore` | `build/`, `.gradle/`, `.kotlin/` ignored at any depth | `build-logic/build/` and `build-logic/.gradle/` are build output of this unit |
| The wrapper | `gradlew`, Gradle 9.9.4 | every verification command here |
| `settings.gradle.kts` | the foojay resolver (the toolchain provisioner that `jvmToolchain(21)` needs in the modules); this unit adds the `pluginManagement` block above it | §5.13 |

### 6.2 Provided to U3 (`modules-and-bom`)

| What | Exact name |
| --- | --- |
| Convention ids a module script names | `spartangraphics.kmp-library`, `spartangraphics.jvm-library`, `spartangraphics.publishing` (the BOM applies the last directly, with `` `java-platform` ``) |
| Task class for `graphics-bom/build.gradle.kts` | `com.spartanlabs.graphics.build.VerifyBomCoverage` (`public abstract`), inputs `moduleScripts: ConfigurableFileCollection` (module name = parent directory name of each file, so pass `fileTree(root) { include("*/build.gradle.kts") }`), `kotlinMultiplatformModules: SetProperty<String>`, `kotlinJvmModules: SetProperty<String>` |
| Behaviour U3's module scripts rely on | each library convention already adds `api(platform(project(":graphics-bom")))`, the stdlib pin, logging and test dependencies, `explicitApi()`, ABI tasks (`updateKotlinAbi`, `checkKotlinAbi`; dumps in `<module>/api/`), `verifyDokkaSourceSets` and `javadocJars`; a module script sets only POM `name`/`description` (`mavenPublishing { pom { ... } }`) and its `api(project(...))` edges |
| Task names U3 and the root see | `verifyDokkaSourceSets`, `dokkaGenerateModuleHtml`, `dokkaGeneratePublicationHtml`, `javadocJars`, `updateKotlinAbi`, `checkKotlinAbi` |
| Constraint on the BOM script | its text must not apply a `spartangraphics.*-library` id in code (the scan would classify it); comments are ignored |

### 6.3 Provided to U4 (`build-logic-tests`)

| What | Exact name and contract |
| --- | --- |
| Visibility | helpers are `internal` (visible to `build-logic`'s test source set); `VerifyDokkaSourceSets` and `VerifyBomCoverage` are `public abstract` |
| `Catalog.kt` | `Project.catalog`, `VersionCatalog.version(alias)`, `.library(alias)`, `.kotlinFloor()`; a missing alias throws `GradleException` naming `gradle/libs.versions.toml`, the table and the alias |
| `SpartanBuild.kt` | `JVM_LEVEL = 21`, `JVM_TARGET`, `TEST_SETS = [component, integration, deterministic, e2e, nonfunctional, uat]` (six; no `gating`), `NON_PUBLIC_API_MARKERS = []`, `BOM_PROJECT_PATH = ":graphics-bom"`, `DOKKA_FOOTER` |
| `Floor.kt` | `parseKotlinFloor(String): Result<KotlinVersion>` (failure messages name `kotlin-floor`), `applyFloor`, `applyJvmShape`, `KOTLIN_FLOOR_KEY` |
| `PublicApi.kt` | `KotlinBaseExtension.guardPublicApi()` |
| `TestSets.kt` | `parseTestSets`, `testSetFilterPattern`, `Project.configureTestSets(requested)`; the unknown-value message begins "Unknown -PtestSet value(s) ..."; the `gating` message ends "...and has no package."; the `info` line "Test sets selected for <path>: [sets]" |
| `Docs.kt` | `DOKKA_HTML_PUBLICATION`, `noDokkaSourceSetsMessage(modulePath)`, `VerifyDokkaSourceSets` (`documentedSourceSets`, `modulePath`, `verify()`), `Project.configureDokka()`; the `info` line "Dokka documents [names] in <path>" |
| `VerifyBomCoverage.kt` | `bomCoverageProblems(scripts, kmp, jvm)`, `readModuleScripts(files)`, `VerifyBomCoverage.verify()` (message = problems joined by `"\n"`, no header line) |
| `build-logic/build.gradle.kts` | U4 appends its block after the `plugin()` helper of §5.2 and adds no import |
| Behaviours with no test among U4's classes | footer text, POM block content, the publishing-kind failure (§7.4) |

### 6.4 Provided to U5 and U6

- U5: task names `verifyDokkaSourceSets` (inside `check`), `dokkaGeneratePublicationHtml`, `javadocJars`, `checkKotlinAbi`;
  nothing else of this unit appears in a workflow.
- U6: the list in §8.

---

## 7. Test plan

U2's helpers and conventions are covered by U4's classes, which are built after this unit. When this stage is built the
evidence is the gating set only, so the gating checks below are not optional.

### 7.1 The gating set: process (outcomes recorded in the pull request's description)

At this stage:

| # | Check | Expectation |
| --- | --- | --- |
| U2-1 | `./gradlew :build-logic:check --warning-mode all` and `./gradlew -p build-logic check --warning-mode all` | green; `generatePrecompiledScriptPluginAccessors` and `validatePlugins` ran; no Kotlin compiler warning and no deprecation attributed to `build-logic`'s sources; `:build-logic:test` is `NO-SOURCE` |
| U2-2 | list `build-logic/build/pluginDescriptors/` | exactly three descriptors: `spartangraphics.kmp-library`, `spartangraphics.jvm-library`, `spartangraphics.publishing` |
| U2-3 | `./gradlew help` from the root, twice with the configuration cache on | green; the second run reports "Reusing configuration cache"; `pluginManagement { includeBuild }` resolves |
| U2-4 | `git status` after the runs | lists the files of this unit and no `build-logic/build/` or `build-logic/.gradle/` output (both ignored) |

The pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` passes trivially at this
stage: the root `check` (from Dokka's `lifecycle-base`) has no work and `:build-logic:test` is `NO-SOURCE`. It tests
something from U3 (modules) and U4 (tests) on.

After U3 (run once, outcomes recorded then):

| # | Check | Expectation |
| --- | --- | --- |
| U2-5 | `./gradlew :graphics-core:generatePomFileForJvmPublication :graphics-desktop:generatePomFileForMavenPublication` (publication names as the plugin generates them) and read the POMs | licence, developer, SCM URLs and `inceptionYear` as in §5.10; the `-jvm` POM imports the BOM |
| U2-6 | apply `spartangraphics.publishing` to a throwaway `java-library` module (deleted afterwards) | evaluation fails with the "none of [...]" message of §5.10 |
| U2-7 | `./gradlew :graphics-core:dependencies --configuration jsCompileClasspath` | lists `graphics-bom` (architecture A2; `PublishedMetadataTest` asserts the same) |

U4's manual checks that touch this unit, referenced and not redefined (U4 owns the procedures):

| U4 check | Touches | When it can run |
| --- | --- | --- |
| M1 (hoist negative controls) | `configureDokka`, `VerifyDokkaSourceSets`, the version-less plugin requests (A1) | after U3 |
| M2 (`gradle -p build-logic assemble` on a Gradle 9.0.0 distribution) | the whole of this unit (A8) | **at this stage**: `build-logic` stands alone |
| M5 (`--isolated-projects` diagnostic) | `isolated.rootProject`, no cross-project reads | after U3 |
| M6 (`--warning-mode all`) | all scripts and helpers | U2-1 at this stage; again after U3 |
| M9 (site look) | the footer from `configureDokka` (U2-d) | after U3 |
| M10 (IDE import) | `libs` and imports resolve in `build-logic/src/main` | at this stage for `build-logic` alone |
| M3, M4, M7, M8 | composite consumer, the js filter run (G2), `core.autocrlf` | not this stage |

### 7.2 The automated sets: where each behaviour is asserted (U4 classes of `research/testing-build-logic.md` §6.2)

| Behaviour of this unit | U4 class | Set, package |
| --- | --- | --- |
| `parseTestSets`: null/blank, trimming, blank entries, duplicates, order, unknown values named, known sets listed, `gating` message; `testSetFilterPattern`; `TEST_SETS` is exactly the six names | `TestSetsTest` | deterministic, `com.spartanlabs.testing.deterministic.graphics.build` |
| `bomCoverageProblems`: consistent input; each problem class gives exactly one problem naming module and repair; BOM script ignored; whole-token matching | `BomCoverageProblemsTest` | deterministic, `...deterministic.graphics.build` |
| `parseKotlinFloor`: `2.2.0`, `2.2.21`, `2.2` give `KOTLIN_2_2`; `2`, empty, `2.x.0`, `9.9.0` fail naming `kotlin-floor` | `KotlinFloorTest` | deterministic, `...deterministic.graphics.build` |
| `configureTestSets`: patterns, `isFailOnNoMatchingTests`, later-registered task, null provider, unknown set throws `GradleException` | `ConfigureTestSetsTest` | component, `com.spartanlabs.testing.component.graphics.build` |
| `VerifyDokkaSourceSets.verify` empty vs non-empty | `VerifyDokkaSourceSetsTest` | component, `...component.graphics.build` |
| `VerifyBomCoverage.verify` over temp-dir scripts | `VerifyBomCoverageTest` | integration (in-process), `...integration.graphics.build` |
| `Catalog.kt` lookups and the three-part missing-alias message | `CatalogTest` | component, `...component.graphics.build` |
| strict `explicitApi()` in both kinds, tests exempt | `ExplicitApiTest` | integration, `com.spartanlabs.testing.integration.graphics.build` |
| ABI tasks in `check`, none on the BOM, missing/changed dump failures, `mustRunAfter` (one-invocation pass), CRLF vs trailing newline | `AbiGuardTest` | integration, `...integration.graphics.build` |
| `-PtestSet` filter on `test`, `jvmTest`, `jsNodeTest`; `useJUnitPlatform` | `TestSetFilterTest` | integration, `...integration.graphics.build` |
| floor, JVM target, `jvmDefault`, strict mode, toolchain 21 in the compiler options | `CompilerContractTest` | integration, `...integration.graphics.build` |
| `TargetJvmVersion` 21, `requires 2.2.0` pins, BOM edge and platform attributes, BOM POM import, `jsCompileClasspath` lists the BOM | `PublishedMetadataTest` | integration, `...integration.graphics.build` |
| `configureDokka` wiring (`verifyDokkaSourceSets` before the Dokka tasks, source sets logged), no `KotlinBasePlugin` warning, the hoist's negative controls (without the Kotlin aliases configuration fails where the publish plugin applies; without them and the vanniktech alias the guard fails) | `DokkaSourceSetGuardTest` | integration, `...integration.graphics.build` |
| `VerifyBomCoverage` on the real build, target publications vs BOM entries | `BomCoverageGuardTest` | integration, `...integration.graphics.build` |
| convention ids, dumps and `include(...)` agree with the files of the repository | `RepositoryContractTest` | integration (in-process), `...integration.graphics.build` |
| `build-logic` compiles and the conventions apply under Gradle 9.0.0; `TargetJvmVersion`/stdlib pin through a composite; foreign `-PtestSet` | `CompositeConsumerFloorTest` | e2e, `com.spartanlabs.testing.e2e.graphics.build` |
| configuration-cache store and reuse of the guards and test-set provider (U2-c) | `ConfigurationCacheTest` | nonfunctional, `com.spartanlabs.testing.nonfunctional.graphics.build` |

`TestSetsTest` asserts both the six-name `TEST_SETS` and the `gating` message of §5.7, through the fragments
`-PtestSet`, `bogus`, `'gating' is not selectable` and `section "Test sets"`.

### 7.3 The uat set

None for this unit. The uat set is for systems a downstream developer sees directly (public authoring APIs, installable
systems, lookup `Result`s). `build-logic` is private and unpublished; what a consumer meets in G1 is packaging
(coordinates, the BOM, the composite include), which the integration and e2e sets decide mechanically.

### 7.4 What cannot be automated here

Rendering of the site and the footer (M9); the IDE import (M10); the runtime half of the Gradle 9.0.0 floor (KGP 2.4.21
applying under Gradle 9.0.0 through nested precompiled scripts) beyond what `CompositeConsumerFloorTest` shows (M2);
POM content and signing configuration (U2-5; signing needs keys the repository never holds); the publishing-kind failure
(U2-6).

---

## 8. Documentation impact

The four documentation levels: 1 inline documentation (line comments and KDoc), 2 the API reference Dokka generates
from the KDoc, 3 plan documents, READMEs, CHANGELOGs, `CONTRIBUTING.md` and the project site's landing page, 4 boards.

| Level | Touched | Required in this change |
| --- | --- | --- |
| 1, inline documentation | yes | KDoc on the two public task classes and on every `internal` helper (`@param`, `@return`, `@throws`, as written in §5); `//region`/`//endregion` and line comments in the three scripts (§5.10 to §5.12), on every non-obvious line: the version-less plugin requests, the `TargetJvmVersion` attribute, the `jsMain` stdlib, the `withPlugin` kind selection, the `afterEvaluate` kind guard, the `mustRunAfter` |
| 2, API reference | no change | `build-logic` is unpublished and Dokka documents none of it; this unit builds the pipeline that produces level 2 for the modules (U3) |
| 3, plans, READMEs, CHANGELOG, `CONTRIBUTING.md` | indirectly | the `-PtestSet` contract (six names, `gating` rejected, global in a composite invocation), the published shape (`org.gradle.jvm.version: 21`, `requires 2.2.0`, BOM as `platform`) and the composite floor are documented in `CONTRIBUTING.md` and `README.md` by U6; §4.1 above is the unit-level diagram, and `architecture.md` already holds the topology |
| 4, boards | no | the issue board is generated; this unit writes none of it |

**README currency.** This unit adds a module (`build-logic`), commands and a build step, so the repository `README.md`
is updated in the same pull request; it is **U6's file**, and U6 is built after this unit. U6 must document, from this
unit:

- the three convention ids and what a module script contains (id, POM text, `api(project(...))` edges, nothing else);
- the commands `updateKotlinAbi` (run, review the dump diff, commit with the code), `checkKotlinAbi`, `verifyDokkaSourceSets`,
  `verifyBomCoverage`, `javadocJars`, `:dokkaGeneratePublicationHtml`, `:build-logic:check`;
- `-PtestSet=<set>[,<set>]` with the six names, that `gating` is **not** accepted and that the error text points to the
  section "Test sets" of `CONTRIBUTING.md` (U6 supplies that section, with its subsections "The gating set: pre-commit
  validation" and "The uat set: user acceptance"; the message in `TestSets.kt` says "the gating set is the pre-commit
  run described in CONTRIBUTING.md, section "Test sets"");
- where the shared values live: `kotlin-floor` in the catalog (language level derived from it), `JVM_LEVEL`,
  `TEST_SETS` and `NON_PUBLIC_API_MARKERS` in `SpartanBuild`, the footer in two places (`SpartanBuild.DOKKA_FOOTER` and the root
  build) and the JVM level also in CI's `JAVA_VERSION`;
- the "add a module", "add a module kind" (a `withPlugin` branch in the publishing convention, a third BOM list, teaching
  `VerifyBomCoverage`) and "add a plugin" (catalog alias, root hoist, marker in `build-logic/build.gradle.kts`, applied by id)
  paths, and "add an unpublished module" (needs a fourth convention);
- the composite-consumer floor: Gradle 9.0.0 compiles `build-logic` with its embedded Kotlin 2.2, so `build-logic` sources
  use no language feature newer than 2.2 (a rule for contributors to this unit's files);
- the Dokka output being an HTML site (the javadoc jars are not IDE-renderable Javadoc).

No `CHANGELOG.md` entry is written by this unit (nothing user-visible ships; U6 owns the file, and G1's entry goes
under `## [Unreleased]`).

---

## 9. Version control

The implementer commits nothing, and no unit is a commit of its own: the units are the stages and the order of
building (architecture §10.2). Once U1 to U6 are built and their checks pass, the whole change set is committed as one
commit; the planning documents of the issue folder, this plan among them, follow in a later commit, with the folder's
generated board files (`dashboard.html`, `plan.json`, `plan.js`), which are no unit's files.

- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`.
- **Order:** this unit is built second, after U1 and before U3, and leaves the build green: `./gradlew :build-logic:check`
  and `./gradlew help` pass. After U1 alone (no `build-logic` directory) the build also runs, because the include is
  added in this stage.
- **Files of this unit:**
  - `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts`
  - `build-logic/src/main/kotlin/spartangraphics.kmp-library.gradle.kts`, `.jvm-library.gradle.kts`, `.publishing.gradle.kts`
  - the seven helper files under `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/`
  - the `pluginManagement { includeBuild("build-logic") }` block at the top of `settings.gradle.kts` (§5.13)
- **Checks needing a committed state:** none of this unit's. The checks that run after the change-set commit belong to
  U1 (§8.4 step 5) and U3 (C14, a fresh clone; C15, the composite consumers).
- No version bump; nothing is published.
- Deviations are recorded in `final-implementation.md`.

---

## 10. Risks and edge cases

| Risk | Where | Handling / fallback |
| --- | --- | --- |
| The code of §5 has not been compiled (U2-e) | all code | the first `:build-logic:check` is the measurement; fixes stay inside this unit's files |
| Precompiled-script accessor generation applies the Kotlin, Dokka and vanniktech plugins in a throwaway project; a plugin that fails to apply there fails `build-logic`'s compile | §5.10 to §5.12 | U2-1 shows it at this stage; it is the compile half of A8 |
| `tasks.named("dokkaGenerateModuleHtml")` / `named(DOKKA_HTML_PUBLICATION)` fails if Dokka registers them later than `apply` | §5.8 | read at tag `v2.3.0`, and unchanged at `v2.3.1`: registered during apply (`DokkaFormatPlugin.apply`). If it ever differs, switch both lines to `tasks.matching { it.name == ... }.configureEach { dependsOn(verify) }`; `DokkaSourceSetGuardTest`'s `--dry-run` assertion then still catches a rename |
| The `documentedSourceSets` provider under the configuration cache (U2-c) | §5.8 | fallback in §3; `ConfigurationCacheTest` |
| Dokka with empty source sets (A3) | `VerifyDokkaSourceSets` | §3 A3 |
| A hoist line goes missing (A1) | the version-less plugin requests, `configureDokka` | measured (U4 §2): without the Kotlin aliases vanniktech's publish plugin fails configuration; without them and the vanniktech alias Dokka documents nothing and `verifyDokkaSourceSets` fails, also on a reused configuration cache entry, where Dokka does not warn; without the Dokka line the root script does not compile. U4's `DokkaSourceSetGuardTest` and `ConfigurationCacheTest` pin the first two |
| `mustRunAfter` not enough (A5) | `PublicApi.kt` | §3 A5 |
| Gradle 9.9.4 deprecations: none expected. Dokka 2.3.1 no longer sets `Configuration.isVisible` on Gradle 9 (Kotlin/dokka#4601), the source of Dokka 2.3.0's `Configuration.setVisible` deprecation, and with it this build printed no deprecation on Gradle 9.9.2 (2026-12-22) | M6 | a third-party deprecation is listed, not fixed here; one attributable to this unit is fixed here |
| Gradle 9.0.0 composite consumer (A8) | whole unit | `build-logic` sources use language 2.2 features only (`Result`, `runCatching`, `getOrElse`, `buildList`, no newer syntax); no `-Xskip-metadata-version-check`; `CompositeConsumerFloorTest` and M2 |
| `-PtestSet` is global in a composite invocation | `configureTestSets` | a foreign unknown set fails this build's configuration with this build's message; `CompositeConsumerFloorTest` asserts it. Documented by U6. GeneralTools' multiplatform build (branch `feat/issue-7-kotlin-multiplatform`, not merged) selects its sets with `-PtestLevel`; until it uses `-PtestSet` too, an invocation of a composite build that includes both builds and selects sets in both passes both properties |
| Regex group reference `"$1"` in the comment `replace` | `VerifyBomCoverage.kt` | `$1` is not a Kotlin string template (an identifier cannot start with a digit), so the literal passes through to `Regex.replace`; `"\$1"` is the equivalent explicit spelling if a compiler warning appears. Where the block branch matches, group 1 takes no part and is replaced by nothing |
| The BOM script or a module script quoting a convention id inside a string/comment | `bomCoverageProblems` | comments are stripped; a code occurrence is a real application. A script that mentions an id in a non-plugin string would misclassify: acceptable, the fixture is the module scripts' fixed shape |
| Wrong-kind module in the root `dokka(project(...))` list | U3's file | not detectable here; `DokkaSourceSetGuardTest`'s dry-run |
| Breaking changes / cross-repo | none | nothing published; `build-logic` is a plugin build, so it adds no dependency substitution to any composite consumer; no sibling repository changes |
| Performance | none material | `verifyBomCoverage` reads a handful of small files; Dokka forks a JVM only for the Dokka tasks |
| Concurrency | none | no shared mutable state in `build-logic`; helpers are pure or act on one `Project`; the task classes read only their inputs |

---

## 11. Interfaces with sibling units

**Expects from U1 `build-definition`:** the catalog aliases and entries of §6.1 exactly (`junit = "5.14.4"`,
`mockk = "1.14.12"`, `logback = "1.6.8"`, `kotlin-logging = "8.0.7"`); the root
`plugins {}` hoist of the four aliases (Kotlin multiplatform, Kotlin JVM, vanniktech `apply false`; Dokka applied); root
`dokka { moduleName = "SpartanGraphics"; pluginsConfiguration.html { footerMessage = "© 2026 Spartan Laboratories" } }`;
`gradle.properties` with `group`, `version`, configuration cache, parallel, build cache, `kotlin.code.style=official`
and `org.jetbrains.dokka.experimental.gradle.pluginMode=V2Enabled`; a `.gitignore` that ignores `build/`, `.gradle/`,
`.kotlin/` at any depth; the wrapper (Gradle 9.9.4). `settings.gradle.kts` with the foojay resolver, the repositories and
`rootProject.name`, and neither a `pluginManagement` block (this unit adds it, §5.13) nor a module entry.

**Provides to U3 `modules-and-bom`:** the ids, `VerifyBomCoverage` and the behaviours of §6.2.

**Provides to U4 `build-logic-tests`:** the internal contracts of §6.3 (`SpartanBuild.TEST_SETS`, `parseTestSets`,
`testSetFilterPattern`, `Project.configureTestSets(requested)` and the exact message texts of §5.7, whose fragments
`-PtestSet`, `bogus`, `'gating' is not selectable` and `section "Test sets"` U4 asserts), the end of this unit's part
of `build-logic/build.gradle.kts` (the `plugin()` helper), and the list of behaviours no test covers (§7.4).

**Provides to U5 `ci-and-release`:** the task names of §6.4.

**Provides to U6 `repository-docs-and-rules`:** the list of §8, including the section "Test sets" of `CONTRIBUTING.md`
(subsections "The gating set: pre-commit validation" and "The uat set: user acceptance") that the `gating` message
points to.

**U7 `main-protection`:** no interface.

---

## 12. Sequencing and follow-ups

1. Built after U1 (the catalog and the hoist exist). Implementation order inside the stage: §5.1 to §5.2 (compile the
   empty build), helpers §5.3 to §5.9 (compile after each), scripts §5.10 to §5.12, then §5.13 and the gating checks
   U2-1 to U2-4 plus M2 and M10 for `build-logic`.
2. U3 follows and is the first exercise of the conventions; U2-5 to U2-7 and M1, M5, M6, M9 run then.
3. Later stages (deliberately left): the page-level Dokka assertion once G2 adds the first declaration; `failOnWarning`,
   `reportUndocumented` and per-package options (G2); a tag-based `remoteUrl` for non-snapshot versions (G7); the
   fourth "unpublished module" convention when `reference-scenes`, a benchmark or a sample module appears; the
   Android convention and its `withPlugin` branch (Phase 3); the first `NON_PUBLIC_API_MARKERS` entry if G4 introduces a
   public-but-internal marker; `com.gradleup.tapmoc` and its `checkDependencies()` reconsidered at G2's first third-party
   `api` dependency.

---

## 13. Considerations

None.
