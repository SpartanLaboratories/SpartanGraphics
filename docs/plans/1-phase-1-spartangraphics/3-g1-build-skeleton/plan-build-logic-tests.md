# Plan U4: `build-logic-tests`

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage 1 of Phase 1,
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md), unit **U4 `build-logic-tests`** (system S8,
  "Build-logic test suite"), requirements R11 and R12, §8.1 and §10.1. Detailed source:
  [`research/testing-build-logic.md`](research/testing-build-logic.md) §6, as refined by the
  research README's Summary ("Testing the build logic").
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`.
- **Plans:** the seventeen test classes of the build-logic suite, the shared support
  (`RealBuildWorkspace`, `ConsumerFixture`, `ModuleMetadata`), the probe scripts, the test dependencies
  and test-task wiring appended to `build-logic/build.gradle.kts`, and the gating manual checks M1 to M10.
  The unit is built in two parts: **U4a** (the component and deterministic tests and the test-task wiring)
  and **U4b** (the TestKit suites); the stage table is in §13.
- **Status:** plan (planning only; nothing is implemented).
- **Target version:** none. This unit changes no published artifact and bumps no version.

---

## 1. Requirements

This unit makes true the following parts of the architecture.

- **R11 (tests, repository-wide).** Persistent tests live in
  `com.spartanlabs.testing.<set>.<production package>` with the six set segments `component`,
  `integration`, `deterministic`, `e2e`, `nonfunctional`, `uat`. **The gating set is a process, not a package:**
  the pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` plus each
  plan's manual checks, with outcomes recorded in the pull request's description (the gating record). There is no
  `testing.gating` folder in `build-logic` or anywhere.
- **R12 (the build logic is itself tested).**
  - component set: `ProjectBuilder` tests of the task classes and helpers whose subject is in memory.
  - integration set: the repository-contract test and the BOM coverage task's test, which read files, and TestKit
    tests against a mutated copy of the real build.
  - deterministic set: pure-function tests.
  - e2e set: the Gradle 9.0.0 composite-consumer test (R8).
  - nonfunctional set: a configuration-cache store-and-reuse test.
  - No uat set.
  - The build-logic test tasks are never served from the build cache.

Acceptance criteria for this unit:

1. `./gradlew :build-logic:test` runs six in-process classes (the component and deterministic sets) and is
   green; `./gradlew :build-logic:check` is green.
2. `./gradlew :build-logic:integrationTest` runs nine classes (the integration set) and is green locally and on
   the `build-logic (TestKit)` job; `:build-logic:e2eTest` runs one class (the e2e set) and
   `:build-logic:nonfunctionalTest` runs one class (the nonfunctional set); both are green.
3. None of the four test tasks is ever `UP-TO-DATE` (heavy three) or `FROM-CACHE` (all four).
4. A deliberate break of each guarded behaviour turns the matching test red (the table in §9.1).
5. No logback and no kotlin-logging on `build-logic`'s test classpath.
6. No nested run executes `check`, `build`, `allTests` or a `js` test task, so Node.js is never downloaded.
7. The pull request's description carries the gating record of §8.

## 2. Current state

**Baseline.** `main` @ `6c71ecb`. This issue's research reached `main` through its own documentation pull
request #11 (`Refs #3`), and `feature/3-g1-build-skeleton` is cut from that commit. (`main` has since moved to
`d90f9e4`, pull request #13, which rewords roadmap documents only and touches no file of this change.) At the
time of writing the repository holds no build, source or test file. This unit's inputs are therefore the
declarations, names and messages of the sibling plans, not code that can be read. Every assertion below that
depends on a message or a task name of a sibling unit is listed in §12 so the sibling plans can be checked
against it.

**Verified outside-world facts this unit rests on** (research README "Verification results"):

| Fact | Source |
| --- | --- |
| TestKit's `withPluginClasspath()` loads every injected plugin from one classloader, so the root hoist could never be removed under it; a copy of the real build keeps `pluginManagement { includeBuild("build-logic") }` and loads plugins as a developer's build does | `testing-build-logic.md` F2, §6 |
| `Test` is a `@CacheableTask`; the repository sets `org.gradle.caching=true`; `outputs.upToDateWhen { false }` does not opt a task out of the cache, `outputs.doNotCacheIf` does | `ci-release-and-branch-protection.md` F16 |
| TestKit's default Gradle user home is the TestKit directory, set with `org.gradle.testkit.dir`; `-g <dir>` as a build argument overrides it, daemons stay under the TestKit directory; distributions come from the real home; `withGradleVersion("9.0.0")` downloads that distribution; the nested JDK cannot be selected | `testing-build-logic.md` F3 |
| Node.js and Yarn install under the Gradle user home and are prerequisites of the `js` test task only (klib compile, ABI tasks, metadata generation and Dokka do not need them); a `NO-SOURCE` test task still runs its dependencies, so `check` on `graphics-core` downloads Node | `testing-build-logic.md` F4 |
| `AbstractTestTask.filter` (`TestFilter.includePatterns`, `isFailOnNoMatchingTests`) and `KotlinCompilationTask.compilerOptions` are readable without running Node or compiling | `testing-build-logic.md` F6 |
| Gradle prescribes two runs to prove configuration-cache compatibility (store, then `Reusing configuration cache.`) | `testing-build-logic.md` F7 |
| `kotlin-dsl` applies `java-gradle-plugin` (`gradleTestKit()` on the test classpath) and `gradleApi()` ships its own SLF4J provider | `testing-build-logic.md` F2, F9 |
| A composite consumer runs this build on its Gradle and compiles `build-logic` with that Gradle's embedded Kotlin (2.2.0 on Gradle 9.0.0); vanniktech 0.37.0's minimum is Gradle 9.0.0 | `architecture.md` §2, R8 |
| A task of an included build is addressable from a consumer by the qualified path `:<included-build-name>:<project>:<task>`, and the included build's name can be set with `includeBuild(path) { name = "..." }` | Gradle 9.0.0 user guide, "Composite Builds" |
| JUnit Jupiter 5.14.4 and MockK 1.14.12 are the catalog versions; the JUnit Platform launcher must be declared explicitly on Gradle 9 | research README Summary, "Toolchain" |
| Kotlin identifiers in backticks may not contain `. ; [ ] / < > : \` on the JVM | Kotlin language specification, JVM name restrictions |

**The root hoist, measured on this build** (2026-11-22; Gradle 9.9.2, the Kotlin Gradle plugin 2.4.21, Dokka 2.3.0,
vanniktech 0.37.0). Each row ran on the built tree (M1) or on a byte-identical copy of it outside the checkout. The
lines were removed from the root `build.gradle.kts` by line match, as the negative controls remove them, and the file
was restored and compared byte for byte afterwards. These are the failures `DokkaSourceSetGuardTest` and
`ConfigurationCacheTest` pin. With Dokka 2.3.1 on Gradle 9.9.2 (2026-12-22, a copy outside the checkout) both classes
pass, so the fragments they match hold; on the Gradle 9.9.4 wrapper M1 is taken again (§8).

| Root `plugins {}` lines removed | Command | Outcome |
| --- | --- | --- |
| none | `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets --no-configuration-cache --info` | green: `Dokka documents [commonMain, jsMain, jvmMain, webMain] in :graphics-core` and `Dokka documents [main] in :graphics-desktop` |
| the two Kotlin aliases | the same command | exit 1 at configuration, at `graphics-core/build.gradle.kts` line 1: `An exception occurred applying plugin request [id: 'spartangraphics.kmp-library']`, `Failed to apply plugin class 'com.vanniktech.maven.publish.MavenPublishBasePlugin'`, and "detected Kotlin plugin org.jetbrains.kotlin.multiplatform but was not able to access Kotlin plugin classes. Please make sure that the Kotlin plugin and the publish plugin are applied to the same project. In many cases this means you need to add both the root project with `apply false`." No task of a library module runs and Dokka prints nothing |
| the two Kotlin aliases | `./gradlew :graphics-core:verifyDokkaSourceSets --configuration-cache`, twice | the same failure at configuration on both runs; neither run reuses an entry |
| the two Kotlin aliases and the vanniktech alias | `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets --no-configuration-cache --continue` | configuration succeeds; `warning: Dokka could not load KotlinBasePlugin in project ':graphics-core', even though plugin org.jetbrains.kotlin.multiplatform is applied.`, the same for `:graphics-desktop` with `org.jetbrains.kotlin.jvm`, each followed by Dokka's advice to apply the Dokka and Kotlin plugins to the root project (`apply false` where the root does not need them); both `verifyDokkaSourceSets` tasks `FAILED`, with `Dokka has no source set to document in :graphics-core` and `… in :graphics-desktop` |
| the same three lines | `./gradlew :graphics-core:verifyDokkaSourceSets --configuration-cache`, twice | first run: the warning, `:graphics-core:verifyDokkaSourceSets` `FAILED`, `Configuration cache entry stored.`; second run: `Reusing configuration cache.`, no warning, the same task `FAILED`, `Configuration cache entry reused.` |
| the vanniktech alias alone | `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets :graphics-core:jvmDokkaJavadocJar --no-configuration-cache --info` | green, with the same documented source sets |
| the `kotlin.jvm` alias alone | the guard command of the first row | green: the two Kotlin ids are one jar |
| the Dokka line | `./gradlew help --no-configuration-cache` | the root script does not compile: `Unresolved reference 'dokka'` at both `dokka(project(...))` lines and at the `dokka {}` block |

**Where this unit plugs in.** `build-logic/build.gradle.kts` (U2) ends its main part with `kotlin-dsl`,
the four `implementation(plugin(...))` lines and the `plugin(...)` helper. This unit appends one block
after it. Test sources are `build-logic/src/test/kotlin/...` and test resources are
`build-logic/src/test/resources/probes/`. The test source set sees the `internal` members of
`build-logic`'s main source set (same module).

## 3. Assumptions

| Assumption | If false |
| --- | --- |
| T1. `groovy.json.JsonSlurper` is on the test compile classpath through `gradleApi()` | `ModuleMetadata` switches to `kotlinx-serialization-json` (`Json.parseToJsonElement`): one catalog library entry `kotlinx-serialization-json` in `gradle/libs.versions.toml` (U1's file) and one `testImplementation` line in the block of §6.1; no other file changes |
| T2. `org.slf4j.LoggerFactory` is visible to test code through `gradleApi()` (Gradle bundles `slf4j-api`) | the harness logs with `System.err.println("[testkit] ...")` lines carrying the same event names and fields (§6.3) |
| T3. A module build script that applies only a convention plugin can load Kotlin Gradle plugin types from an appended probe (the root hoist makes the plugin classes visible to every script) | the probes read the extension through `project.extensions.getByName("kotlin")` and reflection on the same property names; the contract keys and the assertions do not change |
| T4. `KotlinJavaToolchain.javaVersion` exists on `UsesKotlinJavaToolchain.kotlinJavaToolchain` in KGP 2.4.21 | the `toolchainJava` line leaves `compiler-options.probe` and the matching assertions leave `CompilerContractTest`; the toolchain is still asserted through each project's `javaToolchain` key, and the JDK 21 level through `jvmTarget` 21 and the published `org.gradle.jvm.version` 21 (`PublishedMetadataTest`) |
| T5. Dokka's `logger.info` line `Dokka documents [<names>] in <module path>` is emitted by `VerifyDokkaSourceSets` (the shape of the research sketch) | `DokkaSourceSetGuardTest` asserts the registered source-set names through a `printDokkaContract` probe instead of the log line (one more probe resource; no other change) |
| T6. The Gradle running the tests (the wrapper's) can run the shared workspace's nested builds (TestKit's default distribution is the one the test JVM was started from) | not expected to fail; if it does the shared workspace pins `withGradleVersion` to the wrapper version read from `gradle/wrapper/gradle-wrapper.properties` |
| T7. Windows paths under `build-logic/build/testkit/` stay below the path-length limit with a CI checkout path of about 40 characters | `-Pspartangraphics.testkitRoot=<short absolute path>` moves the whole TestKit root (§6.1); the CI command line gains that property in U5 |
| T8. The wiring, the probes, the harness and every expected message are established from documentation, source and sibling builds, not from a run; the timings of §9.2 are estimates | the first local run and the first pull-request run are the measurements; a mismatch is corrected in the class or probe it concerns (the fallbacks above cover the known ones), and the §9.2 timings are replaced by the measured ones |
| T9. `tasks --all` prints every `generate*Publication` task under the `> Task :<path>:tasks` header that `RealBuildWorkspace.taskNames` expects, and vanniktech registers the publication names §6.4 lists | `PublishedMetadataTest` and `BomCoverageGuardTest` derive the names at run time and fail with the task list in the message; the header pattern in `taskNames` is corrected to the printed one (one function, no test change) |
| T10. A `kotlin.test` probe in `graphics-core` and a JUnit probe in `graphics-desktop` run with no extra test dependency, because U2's conventions declare the test dependency sets | `TestSetFilterTest` appends the missing `testImplementation` line to the module script inside its mutation; no other file changes |

## 4. Non-goals

- No production code. Every helper under test belongs to U1 to U3; this unit tests them and adds no
  seam to them. (`parseTestSets`, `testSetFilterPattern`, `parseKotlinFloor` and
  `Project.configureTestSets(requested)` are U2's, designed testable.)
- No `uat` class and nothing else in the uat set (§9.3).
- No `testing.gating` package or folder, and no JUnit tags.
- No `withPluginClasspath()`, no `ProjectBuilder` test of a convention script (a `ProjectBuilder` project
  has no `libs` catalog), no copied-guard fixture.
- No `-PtestSet` for `build-logic`'s own tests: they split by task name, because the included build's
  script cannot import its own compiled `parseTestSets`.
- No CI workflow (U5), no `CONTRIBUTING.md` or README text (U6), no GitHub settings (U7).
- No retries of flaky nested runs: a retry hides a wiring bug; network flakes are re-run by a person.
- No dedicated test classes for the harness's own pure functions; the architecture fixes the suite at
  seventeen classes and the harness is exercised by all nine nested classes (`isBuildOutput` is also pinned by
  `RepositoryContractTest`).
- No test of `jsNodeTest` execution (M7, G2).

## 5. Design

### 5.1 Shape

```mermaid
flowchart LR
  subgraph jvm[Test JVM of a build-logic Test task]
    c2[Component and deterministic classes<br/>in-process, ProjectBuilder, MockK]
    rc[RepositoryContractTest<br/>reads the real repository]
    tk[Integration, e2e and nonfunctional classes<br/>TestKit]
    ws[RealBuildWorkspace<br/>copy, mutate, restore, run]
    cf[ConsumerFixture]
    mm[ModuleMetadata]
  end
  repo[(Real repository<br/>spartangraphics.repoRoot)]
  copy[(Copy of the real build<br/>build-logic/build/testkit/workspace<br/>and workspace-9.0.0)]
  nested[Nested Gradle builds<br/>wrapper's Gradle / Gradle 9.0.0<br/>isolated TestKit home or CI home]
  rc -->|reads| repo
  ws -->|syncs allow-listed files| copy
  repo -->|source| ws
  tk --> ws
  ws -->|GradleRunner, named tasks only| nested
  nested -->|builds| copy
  cf -->|writes consumer next to the 9.0.0 copy| nested
  tk --> mm
  mm -->|parses module.json| copy
```

Tasks (names are part of the CI contract):

| Task | Set | Selects | On `check` | Up to date | Build cache |
| --- | --- | --- | --- | --- | --- |
| `:build-logic:test` | component, deterministic | everything except `integration`, `e2e`, `nonfunctional` | yes | normal | never (`doNotCacheIf`) |
| `:build-logic:integrationTest` | integration | `com.spartanlabs.testing.integration.*` | no | never | never |
| `:build-logic:e2eTest` | e2e | `com.spartanlabs.testing.e2e.*` | no | never | never |
| `:build-logic:nonfunctionalTest` | nonfunctional | `com.spartanlabs.testing.nonfunctional.*` | no | never | never |

`e2eTest` is ordered after `integrationTest`, and `nonfunctionalTest` after `e2eTest`, with
`mustRunAfter`. `maxParallelForks = 1` on the three, because they share one mutable workspace; JUnit's
own parallel execution is not enabled.

### 5.2 The copy of the real build and its rules

`RealBuildWorkspace` keeps one **copy of the real build** under the TestKit root and runs every nested
build in it. The copy contains exactly: `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`,
`gradle/libs.versions.toml`, `.gitattributes`, `build-logic/settings.gradle.kts`,
`build-logic/build.gradle.kts`, `build-logic/src/main/**`, `graphics-*/**` and `kotlin-js-store/**`. It
omits `build-logic/src/test`, `docs`, `.git`, `.idea` and the wrapper (TestKit supplies the
distribution). The copy therefore runs the same `settings.gradle.kts`, catalog, hoist and convention
scripts a consumer includes.

Rules the harness enforces:

1. **Build output is not source.** A relative path is build output when its first segment, or its second
   segment, is `build`, `.gradle` or `.kotlin`. The test helper `RealBuildWorkspace.isBuildOutput` is the
   one definition. A depth-independent rule ("any directory named `build`") would drop the package
   directory `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/`, which is why the rule is
   positional. Build output survives restores, so the shared copy's compiled `build-logic` is reused
   across test classes.
2. **Mutations happen only inside `mutating { }`.** `write`, `append`, `delete` and `edit` throw
   `IllegalStateException` outside it, so a change cannot leak into a later test. `mutating` snapshots
   every non-output file (bytes and directory set) before the block and restores the tree in `finally`:
   rewrites changed and deleted files, deletes files and directories that did not exist at the
   snapshot. This also undoes what `updateKotlinAbi` rewrites. A restore that fails marks the workspace
   **tainted**; every later `build` call then throws, so a half-restored copy cannot produce a
   misleading green.
3. **One workspace per Gradle version.** `shared` runs the Gradle that runs the tests (the wrapper's);
   `fresh("9.0.0")` is a separate copy with its own `build-logic/build`, because one `build-logic/build`
   cannot be compiled by two Gradle versions without invalidating the other's outputs.
4. **Task names, never `check`.** Nested runs name their tasks. The harness rejects (with
   `IllegalArgumentException`, a programmer error) any non-option argument whose last path segment is
   `check`, `build`, `allTests`, `jsTest`, `jsNodeTest` or `jsBrowserTest`, unless `--dry-run` or `-m`
   is present. This keeps Node.js out.
5. **Common arguments on every nested run:** `--no-build-cache`, `--stacktrace`, `--console=plain`,
   `-Pkotlin.compiler.execution.strategy=in-process` (no Kotlin daemons outlive the test JVM),
   `-Dorg.gradle.vfs.watch=false`,
   `-Dorg.gradle.daemon.idletimeout=120000` (idle nested daemons exit after two minutes so they do not
   hold file locks on `build/testkit`), and `--no-configuration-cache` **unless the caller passes
   `--configuration-cache` or `--no-configuration-cache`**. The nested daemons' heap is not an argument:
   it comes from `org.gradle.jvmargs` in the copied `gradle.properties` (U1's value), and the consumer of
   `CompositeConsumerFloorTest` carries the same line in its own `gradle.properties` (`ConsumerFixture`),
   because a root build reads only its own. Configuration-time assertions and the
   execution-time probes need the cache off; only `ConfigurationCacheTest` turns it on. When
   `spartangraphics.testkit.sharedGradleHome` is `true`, the runs add `-g <real Gradle user home>`, where
   the real home is resolved like Gradle does: system property `gradle.user.home`, then the environment
   variable `GRADLE_USER_HOME`, then `~/.gradle`.
6. **Per-class run caching.** Each nested class runs its invocations once, inside
   `by lazy { runCatching { ... } }` fields that hold the `Result` of the whole scenario (including a
   thrown `UnexpectedBuildFailure`), and each `@Test` asserts on one behaviour of that result with
   `getOrThrow()`. Test methods stay one-behaviour-each without re-running Gradle, and a failed scenario
   reports the same cause in every method that depends on it instead of re-running.

### 5.3 Error-handling design (harness)

- **Expected failures are `Result`s.** Loading the environment from system properties
  (`Result<Environment>`), creating a workspace (`Result<RealBuildWorkspace>`), reading a property or
  catalog version from the copy (`Result<String>`), parsing module metadata (`Result<ModuleMetadata>`),
  finding a variant (`Result<ModuleMetadata.Variant>`), locating the foojay version for the consumer and
  deleting its build output (`Result<ConsumerFixture>`), and resolving the repository root (`Result<File>`).
- **Unwrap sites.** Only the test classes unwrap, with `getOrThrow()` (the failure becomes the test's
  failure, with its message naming the missing system property or file). The two lazily created
  workspaces unwrap once inside `shared` and `fresh`.
- **Programmer errors are thrown.** Mutating outside `mutating { }`, a nested `mutating`, a forbidden
  task argument, a call on a tainted workspace, an `edit` whose transform changes nothing, a missing
  probe resource, and `deleteOutput` on a path that is not build output.
- **Nested build outcomes** follow TestKit: `build()` throws `UnexpectedBuildFailure` on failure,
  `buildAndFail()` throws `UnexpectedBuildSuccess` on success. A test that expects a failing guard
  therefore fails if the guard stops biting.
- **No `try`/`catch` for control flow.** `runCatching` captures a scenario into a `Result`; `try` /
  `finally` appears once, in `mutating`, because restoration must run on every exit.

### 5.4 Logging (harness)

slf4j through `org.slf4j.LoggerFactory` (T2), logger `com.spartanlabs.testing.support.RealBuildWorkspace`.
No implementation is added; the Gradle test worker's provider prints at INFO into the task's report.
Events, each a single line of `key=value` fields:

| Level | Event | Fields |
| --- | --- | --- |
| INFO | `workspace.synced` | `dir`, `gradleVersion` (`wrapper` when null), `copied`, `deleted`, `millis` |
| INFO | `nested.run.started` | `dir`, `gradleVersion`, `args`, `sharedHome` |
| INFO | `nested.run.finished` | `args`, `outcome` (`success` / `failed-as-expected` / `unexpected`), `millis` |
| DEBUG | `mutation.begun` / `mutation.ended` | `files`, `dirs` |
| INFO | `workspace.restored` | `rewritten`, `deleted` (only when either is non-zero) |
| WARN | `workspace.restore.failed` | `dir`, `cause`; the workspace is tainted |
| WARN | `environment.property.missing` | `name` (before returning the failure) |
| WARN | `consumer.skipped` | `reason` (`CompositeConsumerFloorTest` on a test JVM newer than 24, off CI) |

## 6. File-by-file changes

All paths are relative to the repository root. Production package is `com.spartanlabs.graphics.build`;
test packages are `com.spartanlabs.testing.<set>.graphics.build`; support is
`com.spartanlabs.testing.support`. Test source root is `build-logic/src/test/kotlin/`, so a package maps
to `com/spartanlabs/testing/...` below it.

**Naming rule for tests.** Methods are backtick names. The JVM forbids `. ; [ ] / < > : \` in them, so
the names below avoid those characters (a file name such as `CONTRIBUTING.md` becomes "CONTRIBUTING
file" in a name; the assertion still compares the real text).

### 6.1 `build-logic/build.gradle.kts` (modified: the block is appended after U2's main part)

Constraints on the block: it uses only Gradle API that exists in **Gradle 9.0.0**, because the file is
evaluated by a composite consumer's Gradle in `CompositeConsumerFloorTest`; it is appended after U2's
`plugin(...)` helper and adds no `import` (U2's part has none), so `java.time.Duration` and the logging
enum are fully qualified; it declares only the names `testRepoRoot`, `testKitRootPath` and `heavyTestSets`, so it
cannot collide with U2's `plugin(...)` helper.

```kotlin
// ===== Tests of the build logic =====
// The component and deterministic sets run in `test`: in-process, seconds, part of `check`.
// The integration, e2e and nonfunctional sets run in three separate tasks that spawn nested Gradle builds. They are not part of `check`
// (a root `./gradlew build` never runs an included build's tests anyway); CI and developers name them.

dependencies {
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(libs.mockk)
    // Gradle 9 no longer supplies the JUnit Platform launcher to a Test task; it must be declared.
    testRuntimeOnly(libs.junit.platform.launcher)
    // No logback and no kotlin-logging: kotlin-dsl's gradleApi() ships its own SLF4J provider, and a second one would conflict.
}

// Plain strings, resolved at configuration time: the Test tasks hand them to the test JVM as system properties.
val testRepoRoot: String = layout.projectDirectory.dir("..").asFile.absolutePath
// Lever for Windows path length: -Pspartangraphics.testkitRoot=C:\sg-tk moves every nested workspace and the TestKit home.
val testKitRootPath: String = providers.gradleProperty("spartangraphics.testkitRoot")
    .orElse(layout.buildDirectory.dir("testkit").map { it.asFile.absolutePath })
    .get()
val heavyTestSets = mapOf("integrationTest" to "integration", "e2eTest" to "e2e", "nonfunctionalTest" to "nonfunctional")

tasks.withType<Test>().configureEach {
    useJUnitPlatform()
    systemProperty("spartangraphics.repoRoot", testRepoRoot)
    // `Test` is a @CacheableTask and org.gradle.caching=true: without this, a run could be loaded from the build cache
    // while the repository files these tests read (not declared inputs) had changed, and test nothing.
    outputs.doNotCacheIf("these tests read repository files that are not declared task inputs") { true }
    testLogging {
        events("failed", "skipped")
        exceptionFormat = org.gradle.api.tasks.testing.logging.TestExceptionFormat.FULL
    }
}

// The component and deterministic sets. The heavy packages are excluded by name, so a new heavy class cannot slip into `check`.
tasks.test {
    filter {
        heavyTestSets.values.forEach { testSet -> excludeTestsMatching("com.spartanlabs.testing.$testSet.*") }
    }
}

// The integration, e2e and nonfunctional sets: nested Gradle builds against a copy of the real build.
heavyTestSets.forEach { (taskName, testSet) ->
    tasks.register<Test>(taskName) {
        group = "verification"
        description = "Test set $testSet: TestKit runs against a copy of the real build (nested Gradle builds)."
        testClassesDirs = sourceSets.test.get().output.classesDirs
        classpath = sourceSets.test.get().runtimeClasspath
        filter {
            includeTestsMatching("com.spartanlabs.testing.$testSet.*")
        }
        // The build under test is a set of files outside this task's declared inputs, so the task must never be skipped as up to date.
        outputs.upToDateWhen { false }
        maxParallelForks = 1 // the three suites share one mutable workspace
        maxHeapSize = "1g"   // the test JVM only drives TestKit; the nested daemons take org.gradle.jvmargs from the copied gradle.properties
        timeout.set(java.time.Duration.ofMinutes(30))
        systemProperty("org.gradle.testkit.dir", "$testKitRootPath/gradle-home")
        systemProperty("spartangraphics.testkit.root", testKitRootPath)
        // On CI the nested builds share the runner's Gradle user home, so setup-gradle's cache covers them. Locally they keep
        // TestKit's isolated home, so a developer's ~/.gradle/gradle.properties cannot leak in.
        systemProperty("spartangraphics.testkit.sharedGradleHome", providers.environmentVariable("CI").isPresent.toString())
    }
}
tasks.named("e2eTest") { mustRunAfter("integrationTest") }
tasks.named("nonfunctionalTest") { mustRunAfter("e2eTest") }
```

Failure handling: a misspelled catalog alias fails the configuration of `build-logic` with Gradle's
"Unresolved reference: junit" (a programmer error caught at first run). A missing `CI` variable means
`false`. The block registers no `dependsOn` onto `check`. Neither filter sets `isFailOnNoMatchingTests`, so
Gradle's default, `true`, holds: a heavy task whose include pattern selects no test, or a task run with a `--tests`
pattern that matches nothing, fails with `No tests found for given includes`, so a wrong package prefix cannot pass
with zero tests. Every one of the four tasks selects classes from G1 on. The product modules' test tasks are another
matter: `configureTestSets` (U2) keeps `isFailOnNoMatchingTests = false` on them, because a `-PtestSet` selection
that a module has no test for is not a failure.

### 6.2 Probes: `build-logic/src/test/resources/probes/` (created)

Plain-text resources, read by `RealBuildWorkspace.probe(name)` and appended to a module build script
inside `mutating { }`. They are named `*.probe` (not `.gradle.kts`) so the IDE does not treat them as
build scripts. They contain **no `import`** (the text lands after the script's own statements) and use
fully qualified types. Both are `notCompatibleWithConfigurationCache` and run only with
`--no-configuration-cache`. Each prints `CONTRACT <key>=<value>` lines; a key may contain `:` and `.`,
the value starts after the first `=`.

`test-filter.probe` (task `printFilterContract`):

```kotlin
// Integration-set probe, appended inside RealBuildWorkspace.mutating { }. Reads project state at execution time, so it is incompatible with the configuration cache.
tasks.register("printFilterContract") {
    notCompatibleWithConfigurationCache("reads project state at execution time")
    doLast {
        // Realises every test task, jsNodeTest included, without running it (so without Node.js).
        project.tasks.withType(org.gradle.api.tasks.testing.AbstractTestTask::class.java).forEach { test ->
            println("CONTRACT ${test.path}.includePatterns=" + test.filter.includePatterns.sorted().joinToString("|"))
            println("CONTRACT ${test.path}.failOnNoMatchingTests=" + test.filter.isFailOnNoMatchingTests)
        }
    }
}
```

`compiler-options.probe` (task `printCompilerContract`):

```kotlin
// Integration-set probe, appended inside RealBuildWorkspace.mutating { }. Configured options are the only observable: with no source the compile tasks are NO-SOURCE.
tasks.register("printCompilerContract") {
    notCompatibleWithConfigurationCache("reads project state at execution time")
    doLast {
        project.tasks.withType(org.jetbrains.kotlin.gradle.tasks.KotlinCompilationTask::class.java).forEach { compile ->
            val options = compile.compilerOptions
            println("CONTRACT ${compile.path}.languageVersion=${options.languageVersion.orNull?.version}")
            println("CONTRACT ${compile.path}.apiVersion=${options.apiVersion.orNull?.version}")
            if (options is org.jetbrains.kotlin.gradle.dsl.KotlinJvmCompilerOptions) {
                println("CONTRACT ${compile.path}.jvmTarget=${options.jvmTarget.orNull?.target}")
                println("CONTRACT ${compile.path}.jvmDefault=${options.jvmDefault.orNull?.name}")
            }
            if (compile is org.jetbrains.kotlin.gradle.tasks.UsesKotlinJavaToolchain) {
                println("CONTRACT ${compile.path}.toolchainJava=${compile.kotlinJavaToolchain.javaVersion.orNull?.majorVersion}")
            }
        }
        // The toolchain the project requests: toolchainJava alone also reads 21 when Gradle itself runs on a JDK 21.
        project.extensions.findByType(org.gradle.api.plugins.JavaPluginExtension::class.java)?.let { java ->
            println("CONTRACT ${project.path}.javaToolchain=${java.toolchain.languageVersion.orNull?.asInt()}")
        }
    }
}
```

Expected values for the project `graphics-core` or `graphics-desktop`: `languageVersion` and `apiVersion`
are `2.2`; `jvmTarget` is `21`; `jvmDefault` is `ENABLE`; `toolchainJava` is `21` (T4); the project key
`javaToolchain` (`:graphics-core.javaToolchain`, `:graphics-desktop.javaToolchain`) is `21`; both modules have a
`JavaPluginExtension`, the multiplatform one included. Without `jvmToolchain` in the
conventions and with Gradle on a JDK 21, every `toolchainJava` key still reads `21` and `javaToolchain` reads `null`
(measured 2026-12-22), so only the project key shows that the conventions request the toolchain.

### 6.3 Shared support: `build-logic/src/test/kotlin/com/spartanlabs/testing/support/`

Package `com.spartanlabs.testing.support`. All types are `internal` (the test source set is the only
consumer) and carry KDoc stating their contract. No class here is a test, so no set filter selects them.

#### `RealBuildWorkspace.kt`

```kotlin
internal class RealBuildWorkspace private constructor(
    val dir: File,                       // the copy of the real build
    val gradleVersion: String?,          // null = the Gradle that runs the tests
    private val environment: Environment // repoRoot, testKitRoot, sharedGradleHome, realGradleUserHome (private data class)
) {
    // Nested runs. All take named tasks; all add the common arguments of §5.2 rule 5; none is thread-safe.
    /** @throws UnexpectedBuildFailure if the build fails; @throws IllegalArgumentException on a forbidden task name; @throws IllegalStateException if the workspace is tainted. */
    fun build(vararg args: String): BuildResult = buildIn(dir, *args)
    /** @throws UnexpectedBuildSuccess if the build succeeds. */
    fun buildAndFail(vararg args: String): BuildResult = buildAndFailIn(dir, *args)
    fun buildIn(projectDir: File, vararg args: String): BuildResult      // projectDir: the consumer of CompositeConsumerFloorTest
    fun buildAndFailIn(projectDir: File, vararg args: String): BuildResult

    // Mutation. Only inside mutating { } (IllegalStateException otherwise); relativePath uses '/'.
    /** Snapshots every non-build-output file and directory, runs [block], and restores the tree in `finally`.
     *  @throws IllegalStateException when nested, or when the restore itself fails (the original exception, if any, is added as suppressed; the workspace is tainted). */
    fun <T> mutating(block: RealBuildWorkspace.() -> T): T
    fun write(relativePath: String, text: String)        // creates parents; bytes as given, no newline translation (CRLF tests rely on it)
    fun append(relativePath: String, text: String)
    fun delete(relativePath: String)                     // file or directory tree; absent path is a no-op
    fun edit(relativePath: String, transform: (String) -> String) // @throws IllegalStateException when the transform leaves the text unchanged
    fun appendProbe(relativeScript: String, probeName: String)    // append("\n" + probe(probeName))
    /** Deletes build output only (e.g. "graphics-desktop/build/test-results"); allowed outside mutating { }. @throws IllegalStateException when the path is not build output. */
    fun deleteOutput(relativePath: String)

    // Reads (never mutate).
    fun read(relativePath: String): String
    fun exists(relativePath: String): Boolean
    fun gradleProperty(name: String): Result<String>     // from the copy's gradle.properties; failure names the key
    fun catalogVersion(alias: String): Result<String>    // `alias = "x"` in [versions] of the copy's catalog; failure names the alias
    /** One `tasks --all` invocation over [projectPaths] (e.g. ":graphics-core"); returns task names per project path. */
    fun taskNames(projectPaths: List<String>): Map<String, Set<String>>

    companion object {
        val shared: RealBuildWorkspace by lazy { create(gradleVersion = null).getOrThrow() }
        fun fresh(gradleVersion: String): RealBuildWorkspace = create(gradleVersion).getOrThrow()
        fun repoRoot(): Result<File>                      // failure message: "system property spartangraphics.repoRoot is not set; run through :build-logic:integrationTest"
        fun isBuildOutput(relativePath: String): Boolean  // §5.2 rule 1
        fun contract(output: String): Map<String, String> // CONTRACT key=value lines
        fun probe(name: String): String                   // classpath resource /probes/<name>.probe; IllegalStateException when missing
        private fun create(gradleVersion: String?): Result<RealBuildWorkspace>
    }
}
```

Behaviour:

- `create` loads the environment (`spartangraphics.repoRoot`, `spartangraphics.testkit.root`,
  `spartangraphics.testkit.sharedGradleHome`; `org.gradle.testkit.dir` is read by TestKit itself), then
  syncs the allow-listed files of §5.2 from the repository into `<testkit.root>/workspace` (or
  `workspace-<gradleVersion>`), using the same snapshot/restore routine as `mutating`, so stale sources
  from an earlier run are removed and build output is kept. A missing property or an unreadable file
  yields `Result.failure` with the property or path in the message and logs
  `environment.property.missing`.
- The snapshot is a private `TreeSnapshot` (`files: Map<String, ByteArray>`, `dirs: Set<String>`) with
  `capture(root, include)` and `restoreTo(root): Result<RestoreReport>`. `RestoreReport(rewritten,
  deleted)` feeds the `workspace.restored` event.
- `mutating` is `try { block() } finally { restore }`. A restore failure is thrown from the `finally`
  as `IllegalStateException("workspace <dir> could not be restored: ...; delete it and re-run")`, with
  an in-flight exception from `block` attached through `addSuppressed`, and the workspace is tainted.
- `taskNames` builds the arguments `:p1:tasks --all :p2:tasks --all ...`, splits the output on
  `> Task :<path>:tasks` headers and collects, per section, every line matching `^(\w+) - ` as a task
  name. Failure of the build propagates as `UnexpectedBuildFailure`.
- `contract` keeps the last value when a key repeats and ignores lines that do not start with
  `CONTRACT `.
- The runner is `GradleRunner.create().withProjectDir(projectDir).withArguments(...)`, plus
  `.withGradleVersion(gradleVersion)` when non-null. It never calls `withPluginClasspath()` and does not
  call `forwardOutput()` (a failure's message already carries the output).
- Concurrency: instances are not thread-safe; the three heavy tasks run with `maxParallelForks = 1` and
  JUnit runs classes sequentially.

#### `ConsumerFixture.kt`

```kotlin
internal class ConsumerFixture private constructor(val dir: File, private val workspaceDir: File, private val foojayVersion: String, private val projectVersion: String, private val daemonJvmArgs: String) {
    /** (Re)writes `build.gradle.kts` of the consumer; jvmTarget 17 makes the consumer ask for Java 17 artifacts. */
    fun writeBuild(jvmTarget: Int = 21)
    companion object {
        /** Deletes the consumer's `build` directory, then writes settings, build, `gradle.properties` and one source file into [dir]; failure names the missing foojay version, `version=` or `org.gradle.jvmargs=` line, or the `build` directory it could not delete. */
        fun create(workspace: RealBuildWorkspace, dir: File): Result<ConsumerFixture>
    }
}
```

Generated files (`foojayVersion` is read from the copy's `settings.gradle.kts` by the pattern
`id("org.gradle.toolchains.foojay-resolver-convention") version "<v>"`, so it cannot drift;
`projectVersion` from `workspace.gradleProperty("version")`; `daemonJvmArgs` from
`workspace.gradleProperty("org.gradle.jvmargs")`; the workspace path is written in
`invariantSeparatorsPath` form):

```kotlin
// gradle.properties (the consumer is the root build, so only its own file sets the daemon heap)
org.gradle.jvmargs=<daemonJvmArgs>

// settings.gradle.kts
plugins { id("org.gradle.toolchains.foojay-resolver-convention") version "<foojayVersion>" }
rootProject.name = "consumer"
includeBuild("<workspace path>") { name = "graphics" } // an explicit name makes ":graphics:graphics-desktop:test" addressable

// build.gradle.kts (jvmTarget = 21)
plugins {
    `java-library`
    kotlin("jvm") version "2.1.20"
}
repositories { mavenCentral() }
dependencies {
    api(platform("io.github.spartanlaboratories:graphics-bom:<projectVersion>"))
    api("io.github.spartanlaboratories:graphics-desktop:<projectVersion>")
}
// with jvmTarget = 17 the file also holds:
//   java { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
//   kotlin { compilerOptions { jvmTarget.set(org.jetbrains.kotlin.gradle.dsl.JvmTarget.JVM_17) } }

// src/main/kotlin/Consumer.kt: a real source file, so compileKotlin resolves the classpath instead of skipping as NO-SOURCE
fun main() = println("consumer")
```

The consumer's directory is `<testkit.root>/consumer-9.0.0`, next to the 9.0.0 workspace. It runs through
`workspace.buildIn(consumer.dir, ...)` on Gradle 9.0.0 and the same TestKit directory. Its dependencies are the
two the root `README.md` documents for a JVM consumer, the `graphics-bom` platform and `graphics-desktop`, declared
with `api` where the README writes `implementation`: for the consumer's own compile and runtime classpaths the two
configurations resolve the same.

In `ConsumerFixture.kt` the class KDoc's first paragraph and the generated `dependencies` block read, exactly:

```kotlin
/**
 * A generated consumer build that includes a [RealBuildWorkspace] the way a game build does: `includeBuild(...)` under
 * the name `graphics`, a Kotlin 2.1.20 JVM library, and `api` dependencies on the `graphics-bom` platform and on
 * `graphics-desktop`, both at the shared version.
```

```kotlin
            |dependencies {
            |    api(platform("io.github.spartanlaboratories:graphics-bom:$projectVersion"))
            |    api("io.github.spartanlaboratories:graphics-desktop:$projectVersion")
            |}
```

**Every run starts the consumer without build output.** `create` deletes `<dir>/build` before it writes the
files, so the consumer's `:compileKotlin` executes on every run, a repeated local run on the same TestKit root
included, and `CompositeConsumerFloorTest` C1 can require `SUCCESS`. Only `build` goes: Gradle reruns a task
whose outputs are gone, and the consumer's `.gradle` directory, which an idle nested daemon may still hold open
for up to two minutes (§5.2 rule 5), is kept. A `build` directory that cannot be deleted fails `create`, naming
its path. The 9.0.0 workspace keeps its own build output, as its sync does by design; C1 asserts on the
consumer's task only.

#### `ModuleMetadata.kt`

```kotlin
internal class ModuleMetadata private constructor(val variants: List<Variant>) {
    data class Dependency(val group: String, val module: String, val requires: String?, val strictly: String?, val endorseStrictVersions: Boolean, val attributes: Map<String, String>)
    data class Variant(val name: String, val attributes: Map<String, String>, val dependencies: List<Dependency>, val dependencyConstraints: List<Dependency>) {
        fun dependency(module: String): Dependency?
    }
    /** @return the variant, or a failure naming [name] and the variants present. */
    fun variant(name: String): Result<Variant>
    companion object {
        /** Parses Gradle module metadata 1.1 (`variants[].name/attributes/dependencies/dependencyConstraints`); malformed JSON or a missing `variants` array is a failure. */
        fun parse(json: String): Result<ModuleMetadata>
        fun read(file: File): Result<ModuleMetadata>
    }
}
```

Attribute values are stringified (`21` becomes `"21"`, `true` becomes `"true"`), so assertions compare
strings. Parsing uses `groovy.json.JsonSlurper` inside `runCatching` (T1).

### 6.4 integration: `com.spartanlabs.testing.integration.graphics.build`

Directory `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/`. Every
class has class-level KDoc "Set: integration. Guards: ...". "Nested runs" counts Gradle invocations on the shared
workspace.

#### `RepositoryContractTest.kt` (in-process, reads the real repository)

Runs inside `integrationTest`, with no nested build. It reads the real files under
`RealBuildWorkspace.repoRoot()` (unwrapped once in a lazy field). Module scripts are the
`*/build.gradle.kts` directly under the root; a script is a kmp module when its text contains the
token `"spartangraphics.kmp-library"` (with quotes), a jvm module for `"spartangraphics.jvm-library"`.
The `build-logic` directory is the plugin build, not a project, and is skipped.

| Method | Assertions |
| --- | --- |
| `every kmp-library module commits its jvm and klib dumps` | for each kmp module `<d>`: `<d>/api/<d>.api` and `<d>/api/<d>.klib.api` are regular files |
| `every jvm-library module commits its jvm dump` | for each jvm module `<d>`: `<d>/api/<d>.api` is a regular file |
| `the bom has no api directory` | every module directory that applies neither library id has no `api` directory |
| `at least one kmp-library and one jvm-library module exist` | both lists non-empty, so the other methods cannot pass vacuously |
| `every include in settings names an existing directory` | each string argument of every `include(...)` call in `settings.gradle.kts` (`:` read as `/`) is an existing directory |
| `every directory with a build script is included` | each module script directory is among the include names (folder = project name = artifactId) |
| `settings renames no project` | `settings.gradle.kts` matches neither `project(...).name` nor `project(...).projectDir` |
| `gradle properties hold the group and a version` | `gradle.properties` loaded with `java.util.Properties`: `group` equals `io.github.spartanlaboratories`, `version` is present and not blank |
| `gitattributes holds the anchored api rule` | `.gitattributes` has a line equal (trimmed) to `**/api/*.api text eol=lf` |
| `gitattributes keeps the wrapper script and the yarn lock LF` | `.gitattributes` has a line equal (trimmed) to `gradlew text eol=lf` and one equal to `kotlin-js-store/**/yarn.lock text eol=lf` |
| `no source set holds a testing gating package` | scanning the repository (skipping `.git`, `.idea` and build output per `isBuildOutput`) finds no directory named `gating` whose parent directory is named `testing`; the failure message lists each offending path |
| `the gating scan detects a gating package in a temporary tree` | a `@TempDir` tree with `build-logic/src/test/kotlin/com/spartanlabs/testing/gating` yields exactly that path (negative control of the scan) |
| `the gating scan ignores build output but not package directories named build` | in a `@TempDir` tree, `graphics-core/build/tmp/testing/gating` is ignored and `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/testing/gating` is reported (pins the positional rule of §5.2) |

Error handling: a missing repository root fails every method with the message from
`RealBuildWorkspace.repoRoot()`; a malformed `settings.gradle.kts` (no `include` call) fails the include
methods with "no include(...) call found in settings.gradle.kts".

#### `VerifyBomCoverageTest.kt` (in-process, reads module scripts from a temporary directory)

Runs inside `integrationTest`, with no nested build. Its subject is the task's reading of the module scripts from
disk: module scripts are written to `@TempDir/<module>/build.gradle.kts`; a `ProjectBuilder` project
(`withProjectDir(@TempDir)`, `withGradleUserHomeDir(@TempDir)`, so `~/.gradle` stays clean) registers the task with
`moduleScripts.from(project.fileTree(tempDir) { include("*/build.gradle.kts") }, extraScripts)`,
`kotlinMultiplatformModules.set(setOf(...))` and `kotlinJvmModules.set(setOf(...))`; `verify()` is called.
`extraScripts` are files added as they are, so a path with no file reaches the task. The decision logic the task
calls is covered without files by `BomCoverageProblemsTest` (§6.7).

| Method | Assertions |
| --- | --- |
| `consistent modules pass` | kmp `graphics-core`, jvm `graphics-desktop`, and a platform script: `verify()` returns |
| `a library directory missing from its list fails naming it` | a third jvm script not listed: `GradleException` whose message contains its directory name |
| `a listed module of another kind fails` | `graphics-core` listed under jvm: `GradleException` mentioning `graphics-core` |
| `several problems arrive in one exception one per line` | two problems at once: `GradleException` whose message has exactly two lines, each naming one module |
| `an unreadable module script fails naming it and keeps the cause` | the consistent modules plus `@TempDir/graphics-gone/build.gradle.kts`, which does not exist, as an extra script: `GradleException` whose message contains that file's path, with a non-null `cause` |

The file `build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/VerifyBomCoverageTest.kt`
reads, in full:

```kotlin
package com.spartanlabs.testing.integration.graphics.build

import com.spartanlabs.graphics.build.VerifyBomCoverage
import org.gradle.api.GradleException
import org.gradle.testfixtures.ProjectBuilder
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Assertions.assertNotNull
import org.junit.jupiter.api.Assertions.assertTrue
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.assertDoesNotThrow
import org.junit.jupiter.api.assertThrows
import org.junit.jupiter.api.io.TempDir
import java.io.File

/**
 * Set: integration. Guards: the `VerifyBomCoverage` task, which reads the module build scripts from disk and fails when
 * they disagree with the BOM's two module lists, reporting every problem in one exception, or when a script cannot be
 * read.
 */
class VerifyBomCoverageTest {
    @TempDir
    lateinit var projectDir: File

    @TempDir
    lateinit var gradleUserHome: File

    @TempDir
    lateinit var tempDir: File

    private val kmpScript = """plugins { id("spartangraphics.kmp-library") }"""
    private val jvmScript = """plugins { id("spartangraphics.jvm-library") }"""
    private val platformScript = """plugins { `java-platform`; id("spartangraphics.publishing") }"""

    private fun writeModule(module: String, script: String) {
        File(tempDir, "$module/build.gradle.kts").apply { parentFile.mkdirs() }.writeText(script)
    }

    private fun writeConsistentModules() {
        writeModule("graphics-core", kmpScript)
        writeModule("graphics-desktop", jvmScript)
        writeModule("graphics-bom", platformScript)
    }

    // [extraScripts] are added as they are, so a path with no file reaches the task.
    private fun verifyTask(kmp: Set<String>, jvm: Set<String>, vararg extraScripts: File): VerifyBomCoverage {
        val project = ProjectBuilder.builder().withProjectDir(projectDir).withGradleUserHomeDir(gradleUserHome).build()
        return project.tasks.register("verifyBomCoverage", VerifyBomCoverage::class.java) {
            moduleScripts.from(project.fileTree(tempDir) { include("*/build.gradle.kts") }, extraScripts)
            kotlinMultiplatformModules.set(kmp)
            kotlinJvmModules.set(jvm)
        }.get()
    }

    @Test
    fun `consistent modules pass`() {
        writeConsistentModules()

        assertDoesNotThrow { verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop")).verify() }
    }

    @Test
    fun `a library directory missing from its list fails naming it`() {
        writeConsistentModules()
        writeModule("graphics-extra", jvmScript)

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop")).verify()
        }

        assertTrue("graphics-extra" in failure.message.orEmpty(), failure.message)
    }

    @Test
    fun `a listed module of another kind fails`() {
        writeConsistentModules()

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = emptySet(), jvm = setOf("graphics-core", "graphics-desktop")).verify()
        }

        assertTrue("graphics-core" in failure.message.orEmpty(), failure.message)
    }

    @Test
    fun `several problems arrive in one exception one per line`() {
        writeConsistentModules()
        writeModule("graphics-extra", jvmScript) // first problem: a library directory missing from its list

        // Second problem: graphics-ghost is listed but has no directory.
        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core", "graphics-ghost"), jvm = setOf("graphics-desktop")).verify()
        }

        val lines = failure.message.orEmpty().lines()
        assertEquals(2, lines.size, failure.message)
        assertEquals(1, lines.count { "graphics-extra" in it && "graphics-ghost" !in it }, failure.message)
        assertEquals(1, lines.count { "graphics-ghost" in it && "graphics-extra" !in it }, failure.message)
    }

    @Test
    fun `an unreadable module script fails naming it and keeps the cause`() {
        writeConsistentModules()
        val missing = File(tempDir, "graphics-gone/build.gradle.kts")

        val failure = assertThrows<GradleException> {
            verifyTask(kmp = setOf("graphics-core"), jvm = setOf("graphics-desktop"), missing).verify()
        }

        assertTrue(missing.path in failure.message.orEmpty(), failure.message)
        assertNotNull(failure.cause, failure.message)
    }
}
```

The class has no file under `testing/component/`: a class's set is its package, so a second copy in
`com.spartanlabs.testing.component.graphics.build` would also run in `:build-logic:test`.

#### `ExplicitApiTest.kt` (3 nested runs)

Uses `shared`; the scenarios run inside `mutating { }`.

- Scenario A: write `graphics-desktop/src/main/kotlin/Probe.kt` = `class Probe`; `buildAndFail(":graphics-desktop:compileKotlin")`.
- Scenario B: write the same text to `graphics-desktop/src/test/kotlin/Probe.kt`; `build(":graphics-desktop:compileTestKotlin")`.
- Scenario C: write `graphics-core/src/commonMain/kotlin/Probe.kt` = `class Probe`; `buildAndFail(":graphics-core:compileKotlinJvm")`.

| Method | Assertions |
| --- | --- |
| `a declaration without a visibility modifier fails the jvm module main compile` | A: `task(":graphics-desktop:compileKotlin")?.outcome == FAILED`; output contains `explicit API mode` |
| `the same declaration compiles in the test source set` | B: `task(":graphics-desktop:compileTestKotlin")?.outcome == SUCCESS` |
| `a declaration without a visibility modifier fails the multiplatform module jvm compile` | C: `task(":graphics-core:compileKotlinJvm")?.outcome == FAILED`; output contains `explicit API mode` |

The message fragment `explicit API mode` is a constant in the class (a Kotlin bump may reword it;
recorded in §10).

#### `AbiGuardTest.kt` (7 nested runs)

Uses `shared`. Scenarios:

- R1 (no mutation): `build("check", "--dry-run")`.
- R2 (inside `mutating`, so the restore undoes what `updateKotlinAbi` writes): read `graphics-core/api/graphics-core.api` and `graphics-core/api/graphics-core.klib.api`; `build(":graphics-core:updateKotlinAbi", ":graphics-core:checkKotlinAbi")`; read both files again.
- R3 (inside one `mutating`): `delete("graphics-desktop/api/graphics-desktop.api")` and `delete("graphics-core/api/graphics-core.klib.api")`; `buildAndFail(":graphics-desktop:checkKotlinAbi", ":graphics-core:checkKotlinAbi", "--continue")`.
- R4 to R7 (inside one `mutating`): write `graphics-desktop/src/main/kotlin/Probe.kt` = `public class Probe`;
  - R4: `buildAndFail(":graphics-desktop:checkKotlinAbi")`;
  - R5: `build(":graphics-desktop:updateKotlinAbi", ":graphics-desktop:checkKotlinAbi")` in **one invocation**, then read `graphics-desktop/api/graphics-desktop.api`;
  - R6: rewrite that dump with `\r\n` line endings; `build(":graphics-desktop:checkKotlinAbi")`;
  - R7: append one `\n` to that dump; `buildAndFail(":graphics-desktop:checkKotlinAbi")`.

| Method | Assertions |
| --- | --- |
| `check lists the abi check of both library modules and none for the bom` | R1 output contains `:graphics-core:checkKotlinAbi` and `:graphics-desktop:checkKotlinAbi`; no line contains both `:graphics-bom:` and `Abi` (case-insensitive); no line starts with `:checkKotlinAbi` (the root has none) |
| `check lists the bom coverage guard and the dokka guard of both library modules` | R1 output contains `:graphics-bom:verifyBomCoverage`, `:graphics-core:verifyDokkaSourceSets` and `:graphics-desktop:verifyDokkaSourceSets`, so `check` and the pre-commit run reach both guards |
| `committed empty dumps are what update writes and check accepts` | R2: both tasks succeed (outcome `SUCCESS` or `UP_TO_DATE` or `NO_SOURCE`, never `FAILED`); both dumps as read before the run are empty strings, and both as read after it equal them |
| `missing dumps fail the check with the expected-file message` | R3: build failed; the output contains `Expected file with ABI declarations` at least twice and mentions both `graphics-desktop.api` and `graphics-core.klib.api` |
| `an unrecorded public declaration fails the check` | R4: output contains `<<<ABI has changed>>>` |
| `update and check run in one invocation and the dump records the declaration` | R5: build succeeded; the dump text contains `Probe` (proves the `mustRunAfter` ordering, assumption A5) |
| `a dump with CRLF line endings still passes` | R6: build succeeded |
| `a dump with an extra trailing newline fails` | R7: output contains `<<<ABI has changed>>>` |
| `no run executed a Node setup task` | across R2 to R7, no `result.tasks` entry has a path ending in `kotlinNodeJsSetup` (cost guard for F4; R1 is a dry run) |

The class KDoc, the R2 scenario, the second method and the R2 method read, exactly (the Node method reads R2's
result as `committedDumps.getOrThrow().result`, and the companion object holds
`val CORE_DUMPS = listOf(CORE_DUMP, CORE_KLIB_DUMP)` after `DESKTOP_DUMP`):

```kotlin
/**
 * Set: integration. Guards: the ABI validation of both library modules: `check` reaches `checkKotlinAbi` in each and
 * none in the BOM, the committed empty dumps pass and are what `updateKotlinAbi` writes, a missing dump or an
 * unrecorded public declaration fails, update and check run in one invocation, line endings do not matter but an extra
 * trailing newline does, and no run sets up Node. Also that `check` reaches the BOM coverage guard and the Dokka guard
 * of both library modules.
 */
```

```kotlin
    /** The committed core dumps as found before one update-and-check run and as that run leaves them. */
    private class CommittedDumps(val result: BuildResult, val before: List<String>, val after: List<String>)

    private val committedDumps by lazy {
        runCatching {
            workspace.mutating {
                val before = CORE_DUMPS.map { read(it) }
                val result = build(":graphics-core:updateKotlinAbi", ":graphics-core:checkKotlinAbi")
                CommittedDumps(result, before, CORE_DUMPS.map { read(it) })
            }
        }
    }
```

```kotlin
    @Test
    fun `check lists the bom coverage guard and the dokka guard of both library modules`() {
        val output = checkDryRun.getOrThrow().output

        listOf(
            ":graphics-bom:verifyBomCoverage",
            ":graphics-core:verifyDokkaSourceSets",
            ":graphics-desktop:verifyDokkaSourceSets",
        ).forEach { path -> assertTrue(path in output, "$path is missing: $output") }
    }

    @Test
    fun `committed empty dumps are what update writes and check accepts`() {
        val dumps = committedDumps.getOrThrow()

        listOf(":graphics-core:updateKotlinAbi", ":graphics-core:checkKotlinAbi").forEach { path ->
            assertTrue(dumps.result.task(path)?.outcome in PASSED, "$path: ${dumps.result.task(path)?.outcome}")
        }
        assertEquals(listOf("", ""), dumps.before, "the committed dumps $CORE_DUMPS")
        assertEquals(dumps.before, dumps.after, "updateKotlinAbi rewrote the committed dumps $CORE_DUMPS")
    }
```

#### `TestSetFilterTest.kt` (5 nested runs)

Uses `shared`. Probe tests (written inside `mutating`):

- `graphics-desktop/src/test/kotlin/com/spartanlabs/testing/component/probe/ProbeComponentTest.kt` and `.../integration/probe/ProbeIntegrationTest.kt`, each `class X { @org.junit.jupiter.api.Test fun runs() { <JVM_TEST_STACK_CHECK> } }` in the matching package;
- `graphics-core/src/commonTest/kotlin/com/spartanlabs/testing/component/probe/ProbeComponentTest.kt` and `.../integration/probe/ProbeIntegrationTest.kt`, using `kotlin.test.Test`;
- `graphics-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/probe/ProbeJvmComponentTest.kt`, a JUnit test running the same check (`commonTest` also compiles for `js`, which has neither MockK nor logback).

`JVM_TEST_STACK_CHECK` creates a relaxed MockK mock and calls it, and requires SLF4J's logger factory to be logback's
`LoggerContext`, so a JVM probe test, and with it the nested build, fails unless the test classpath of each
convention carries MockK and logback. The probe's file names keep F2 to F4 unchanged: `ProbeJvmComponentTest` is in
the component package and does not contain `ProbeComponentTest`.

Before each run the harness calls `deleteOutput("graphics-desktop/build/test-results")` and
`deleteOutput("graphics-core/build/test-results")`; result XML is read from
`graphics-desktop/build/test-results/test/TEST-*.xml` and `graphics-core/build/test-results/jvmTest/TEST-*.xml`.
Runs never name `jsNodeTest`.

- F1: `buildAndFail(":graphics-desktop:test", "-PtestSet=bogus")`.
- F2: `build(":graphics-desktop:test", ":graphics-core:jvmTest")` (property unset).
- F3: same tasks with `-PtestSet=component`.
- F4: same tasks with `-PtestSet=uat`.
- F5: `appendProbe("graphics-desktop/build.gradle.kts", "test-filter")`, `appendProbe("graphics-core/build.gradle.kts", "test-filter")`; `build("printFilterContract", "-PtestSet=component")`, parsed with `contract(...)`.

| Method | Assertions |
| --- | --- |
| `an unknown set fails and lists the six selectable sets` | F1: output contains `-PtestSet`, `bogus` and each of `component`, `integration`, `deterministic`, `e2e`, `nonfunctional`, `uat` |
| `with no set selected every set runs on both targets` | F2: result XML exists for `ProbeComponentTest` and `ProbeIntegrationTest` in both modules |
| `the component set runs only the component package` | F3: XML for `ProbeComponentTest` exists in both modules; none for `ProbeIntegrationTest` |
| `a set with no tests succeeds without running any` | F4: both test tasks `SUCCESS`; no `TEST-*.xml` in either results directory |
| `the filter reaches the jvm, desktop and js test tasks` | F5: for `:graphics-desktop:test`, `:graphics-core:jvmTest` and `:graphics-core:jsNodeTest`: `<path>.includePatterns` equals `com.spartanlabs.testing.component.*` and `<path>.failOnNoMatchingTests` equals `false` |

The class KDoc, the probe writer and the companion's check read, exactly:

```kotlin
/**
 * Set: integration. Guards: `-PtestSet` in both library conventions: an unknown set fails with the list of sets, no
 * selection runs every set, a selection runs only its packages on the jvm and desktop test tasks, an empty selection
 * is green, and the filter reaches every test task, `jsNodeTest` included, without running it. The JVM probe tests
 * also use MockK and require logback behind SLF4J, so the test classpath of both conventions is exercised.
 */
```

```kotlin
    private fun RealBuildWorkspace.writeProbeTests() {
        listOf(
            "component" to "ProbeComponentTest",
            "integration" to "ProbeIntegrationTest",
        ).forEach { (testSet, name) ->
            write(
                "graphics-desktop/src/test/kotlin/com/spartanlabs/testing/$testSet/probe/$name.kt",
                "package com.spartanlabs.testing.$testSet.probe\n\n" +
                    "class $name { @org.junit.jupiter.api.Test fun runs() { $JVM_TEST_STACK_CHECK } }\n",
            )
            write(
                "graphics-core/src/commonTest/kotlin/com/spartanlabs/testing/$testSet/probe/$name.kt",
                "package com.spartanlabs.testing.$testSet.probe\n\nclass $name { @kotlin.test.Test fun runs() {} }\n",
            )
        }
        // commonTest also compiles for js, which has neither MockK nor logback, so the jvm check has a class of its own.
        write(
            "graphics-core/src/jvmTest/kotlin/com/spartanlabs/testing/component/probe/ProbeJvmComponentTest.kt",
            "package com.spartanlabs.testing.component.probe\n\n" +
                "class ProbeJvmComponentTest { @org.junit.jupiter.api.Test fun runs() { $JVM_TEST_STACK_CHECK } }\n",
        )
    }
```

```kotlin
        // A JVM probe test fails, and with it the nested build, unless MockK mocks and SLF4J is bound to logback.
        const val JVM_TEST_STACK_CHECK = "io.mockk.mockk<Runnable>(relaxed = true).run(); " +
            "check(org.slf4j.LoggerFactory.getILoggerFactory().javaClass.name == " +
            "\"ch.qos.logback.classic.LoggerContext\")"
```

`JVM_TEST_STACK_CHECK` is the companion object's last member, after `SETS`.

#### `CompilerContractTest.kt` (1 nested run)

Uses `shared`. Inside `mutating`: `appendProbe(...)` of `compiler-options` to both module scripts;
`build("printCompilerContract")`; keys parsed with `contract(...)`.

| Method | Assertions |
| --- | --- |
| `every compile task is pinned to the consumer floor` | for the four tasks `:graphics-desktop:compileKotlin`, `:graphics-core:compileKotlinJvm`, `:graphics-core:compileKotlinJs`, `:graphics-core:compileCommonMainKotlinMetadata`: both `languageVersion` and `apiVersion` equal `2.2`; and every `*.languageVersion` / `*.apiVersion` key of the run equals `2.2` (test compilations included) |
| `every jvm compile task targets jvm 21 with default methods enabled` | at least the two JVM main tasks present; every key `*.jvmTarget` equals `21` and every `*.jvmDefault` equals `ENABLE` |
| `every jvm compile task runs on a 21 toolchain` | `:graphics-desktop.javaToolchain` and `:graphics-core.javaToolchain` equal `21`; the keys `:graphics-desktop:compileKotlin.toolchainJava` and `:graphics-core:compileKotlinJvm.toolchainJava` exist; every `*.toolchainJava` key equals `21` (T4) |

That method reads, exactly:

```kotlin
    @Test
    fun `every jvm compile task runs on a 21 toolchain`() {
        val contract = contract.getOrThrow()

        listOf(":graphics-desktop", ":graphics-core").forEach { project ->
            assertEquals("21", contract["$project.javaToolchain"], "$project.javaToolchain in $contract")
        }
        listOf(":graphics-desktop:compileKotlin", ":graphics-core:compileKotlinJvm").forEach { path ->
            assertTrue("$path.toolchainJava" in contract, "$path is missing from $contract")
        }
        contract.filterKeys { it.endsWith(".toolchainJava") }.forEach { (key, value) -> assertEquals("21", value, key) }
    }
```

The research inventory also listed `kotlin.explicitApi` is Strict; it is asserted behaviourally by
`ExplicitApiTest` (a public read accessor for the mode is not part of the plugin's documented API).

#### `PublishedMetadataTest.kt` (2 nested runs)

Uses `shared`, no mutation.

- P1: `taskNames(listOf(":graphics-core", ":graphics-desktop", ":graphics-bom"))`; from each project's set pick the tasks named `generateMetadataFileFor<X>Publication` and `generatePomFileFor<X>Publication`.
- P2: `build(<every picked task, project-qualified>, ":graphics-core:dependencies", "--configuration", "jsCompileClasspath")`. The publication directory for task suffix `<X>` is `<project>/build/publications/<decapitalised X>/`, holding `module.json` and `pom-default.xml`. Expected publications: `graphics-core` `kotlinMultiplatform`, `jvm`, `js`; `graphics-desktop` and `graphics-bom` `maven` (the test derives them, it does not hard-code them; `graphics-core` must yield three, the other two one each).

`version` is `gradleProperty("version")`; `kotlin` is `catalogVersion("kotlin")`.

| Method | Assertions |
| --- | --- |
| `graphics-core jvm variants require jvm 21 and the stdlib floor` | `jvm` publication variants `jvmApiElements-published` and `jvmRuntimeElements-published`: attribute `org.gradle.jvm.version` equals `21`; dependency `kotlin-stdlib` has `requires` `2.2.0` |
| `graphics-core root metadata requires the stdlib floor` | `kotlinMultiplatform` publication variant `metadataApiElements` has dependency `kotlin-stdlib` with `requires` `2.2.0` |
| `graphics-core js variants require the compiler version of the stdlib` | `js` publication: at least one variant has a `kotlin-stdlib` dependency, and every such variant has one whose `requires` equals the catalog's `kotlin` version |
| `graphics-desktop variants require jvm 21, the stdlib floor and graphics-core` | `maven` publication variants `apiElements` and `runtimeElements`: `org.gradle.jvm.version` `21`; `kotlin-stdlib` `requires` `2.2.0`; a dependency on module `graphics-core` |
| `every library variant with dependencies carries the bom as an endorsing platform` | in the `graphics-core` and `graphics-desktop` publications, every variant whose `dependencies` is non-empty has a dependency on module `graphics-bom` with attribute `org.gradle.category` equal `platform` and `endorseStrictVersions` true (pins assumption A2: the platform reaches `js`) |
| `every library publication has a sources variant` | every publication of `graphics-core` and `graphics-desktop` has a variant with `org.gradle.category` `documentation` and `org.gradle.docstype` `sources` |
| `the logging libraries reach consumers only through runtime variants` | in every publication of `graphics-core` and `graphics-desktop`, a variant that depends on `kotlin-logging` or `slf4j-api` has an `org.gradle.usage` ending in `-runtime`; the core `jvmRuntimeElements-published` and the desktop `runtimeElements` variants depend on both |
| `the bom constrains exactly the library artifacts at the shared version` | `graphics-bom` `apiElements` and `runtimeElements`: `dependencyConstraints` modules are exactly `graphics-core`, `graphics-core-jvm`, `graphics-core-js`, `graphics-desktop`; each `requires` equals the project `version`; none has `strictly` |
| `the graphics-desktop pom names the jvm artifact and imports the bom` | `pom-default.xml`: some `<dependency>` block has artifactId `graphics-core-jvm`; some `<dependency>` block has artifactId `graphics-bom` and contains `<scope>import</scope>` |
| `the js compile classpath of graphics-core lists the bom` | P2 output of `dependencies --configuration jsCompileClasspath` contains `graphics-bom` |

The class KDoc, the `js` method and the two methods that follow the platform method read, exactly; the companion
object holds `val LOGGING_MODULES = setOf("kotlin-logging", "slf4j-api")` after `BOM_MODULES`:

```kotlin
/**
 * Set: integration. Guards: what the publications declare: JDK 21 and the stdlib floor on the JVM variants, the
 * compiler's stdlib on the js variants, the BOM as an endorsing platform on every library variant with dependencies,
 * a sources variant in every library publication, the logging libraries in runtime variants only, the BOM's
 * constraints on exactly the library artifacts, the desktop POM's references, and the BOM on the js compile classpath.
 * Publication names are derived from the task list, not hard-coded.
 */
```

```kotlin
    @Test
    fun `graphics-core js variants require the compiler version of the stdlib`() {
        val variants = metadata(":graphics-core", "js").variants
            .filter { variant -> variant.dependencies.any { it.module == "kotlin-stdlib" } }

        assertTrue(variants.isNotEmpty(), "no graphics-core js variant depends on kotlin-stdlib")
        variants.forEach { variant ->
            val requires = variant.dependencies.filter { it.module == "kotlin-stdlib" }.map { it.requires }
            assertTrue(kotlin in requires, "${variant.name}: kotlin-stdlib requires $requires, expected $kotlin")
        }
    }
```

```kotlin
    @Test
    fun `every library publication has a sources variant`() {
        listOf(":graphics-core", ":graphics-desktop").forEach { project ->
            published.getOrThrow().metadata.getValue(project).forEach { (publication, metadata) ->
                assertTrue(
                    metadata.variants.any {
                        it.attributes["org.gradle.category"] == "documentation" &&
                            it.attributes["org.gradle.docstype"] == "sources"
                    },
                    "$project $publication has no sources variant: ${metadata.variants.map { it.name }}",
                )
            }
        }
    }

    @Test
    fun `the logging libraries reach consumers only through runtime variants`() {
        listOf(":graphics-core", ":graphics-desktop").forEach { project ->
            published.getOrThrow().metadata.getValue(project).forEach { (publication, metadata) ->
                metadata.variants.forEach { variant ->
                    val logging = variant.dependencies.map { it.module }.filter { it in LOGGING_MODULES }
                    val usage = variant.attributes["org.gradle.usage"].orEmpty()
                    assertTrue(
                        logging.isEmpty() || usage.endsWith("-runtime"),
                        "$project $publication ${variant.name} ($usage) declares $logging",
                    )
                }
            }
        }
        listOf(
            metadata(":graphics-core", "jvm").variant("jvmRuntimeElements-published"),
            metadata(":graphics-desktop", "maven").variant("runtimeElements"),
        ).map { it.getOrThrow() }.forEach { variant ->
            val logging = variant.dependencies.map { it.module }.filter { it in LOGGING_MODULES }.toSet()
            assertEquals(LOGGING_MODULES, logging, variant.name)
        }
    }
```

The desktop javadoc jar is asserted by `DokkaSourceSetGuardTest`, through `javadocJars`.

If A2 fails (the `commonMain` platform line does not reach `js`), the fallback moves the dependency to
`jvmMain` in U2's convention; the fifth and eighth methods are then changed in the same change to
exempt the `js` variants and the `jsCompileClasspath` check, and `CONTRIBUTING.md` records it.

#### `DokkaSourceSetGuardTest.kt` (5 nested runs)

Uses `shared`. The class holds the Dokka guard's positive checks, the `javadocJars` task, and the two negative
controls of the root hoist, each pinning a failure measured on this build (§2, "The root hoist, measured on this
build").

- D1: `build(":graphics-core:verifyDokkaSourceSets", ":graphics-desktop:verifyDokkaSourceSets", "--info")`.
- D2: `build(":graphics-core:jvmDokkaJavadocJar", ":dokkaGeneratePublicationHtml", "--dry-run")`. The desktop module
  enters D2 only through the aggregate.
- D5: `build("javadocJars", "--dry-run")`, a run of its own: in D2 the desktop javadoc jar would bring in the desktop
  guard by a second path, so D2 could no longer show that the aggregate runs that guard first.
- D3 (inside `mutating`): `edit("build.gradle.kts")` removing every line that matches `^\s*alias\(libs\.plugins\.kotlin\.(multiplatform|jvm)\)\s+apply\s+false.*$` (the transform must remove two lines, else the harness's no-change check or the test's own `check` fails: the control found nothing to remove); `buildAndFail(":graphics-core:verifyDokkaSourceSets")`.
- D4 (inside `mutating`): `edit("build.gradle.kts")` removing every line that matches `^\s*alias\(libs\.plugins\.(kotlin\.(multiplatform|jvm)|vanniktech\.publish)\)\s+apply\s+false.*$` (the transform must remove three lines, checked the same way); `buildAndFail(":graphics-core:verifyDokkaSourceSets", ":graphics-desktop:verifyDokkaSourceSets", "--continue")`.

Dokka's warning is matched by its prefix `warning: Dokka could not load KotlinBasePlugin in project`: the guard's own
failure message quotes the phrase `Dokka could not load KotlinBasePlugin`, so the bare phrase cannot tell the warning
from the guard.

| Method | Assertions |
| --- | --- |
| `the guard passes in both library modules without the classloader warning` | D1 succeeded; output does not contain `warning: Dokka could not load KotlinBasePlugin in project` |
| `the guard logs the documented source sets of each module` | the output line containing `:graphics-core` after `Dokka documents` lists exactly `commonMain`, `jsMain`, `jvmMain` and `webMain` (the default hierarchy's shared web source set); the line for `:graphics-desktop` lists exactly `main` (T5) |
| `the javadoc jar and the aggregate run the guard first` | D2: in the output, the index of `:graphics-core:verifyDokkaSourceSets` is lower than the index of `:graphics-core:dokkaGeneratePublicationHtml`; the same holds for `:graphics-core:dokkaGenerateModuleHtml`; `:graphics-desktop:verifyDokkaSourceSets` is present and its index is lower than that of `:graphics-desktop:dokkaGenerateModuleHtml` |
| `javadocJars builds the javadoc jar of the desktop module` | D5 output contains `:graphics-desktop:dokkaJavadocJar` |
| `the aggregate documents every library module and never the bom` | D2: for each directory under the copy whose `build.gradle.kts` contains `"spartangraphics.kmp-library"` or `"spartangraphics.jvm-library"`, a line contains `:<dir>:dokkaGenerateModuleHtml`; no line contains both `:graphics-bom:` and `okka` |
| `removing the hoisted kotlin plugins fails configuration where the publish plugin applies` | D3: build failed at configuration: `task(":graphics-core:verifyDokkaSourceSets")` is `null` (no task of the module ran); output contains `graphics-core`, `spartangraphics.kmp-library`, `MavenPublishBasePlugin` and `not able to access Kotlin plugin classes`; output does not contain `warning: Dokka could not load KotlinBasePlugin in project` |
| `removing the hoisted kotlin and publish plugins leaves dokka nothing to document and the guard fails` | D4: `task(":graphics-core:verifyDokkaSourceSets")?.outcome == FAILED` and the same for `:graphics-desktop`; output contains `warning: Dokka could not load KotlinBasePlugin in project ':graphics-core'`, `warning: Dokka could not load KotlinBasePlugin in project ':graphics-desktop'`, `Dokka has no source set to document in :graphics-core` and `Dokka has no source set to document in :graphics-desktop` |

D3 pins the hoist's first failure: without the Kotlin aliases the publish plugin cannot reach the Kotlin plugin
classes, so configuration stops before Dokka is configured. D4 pins the failure `verifyDokkaSourceSets` exists for:
with the publish plugin no longer hoisted either, configuration succeeds, Dokka cannot load `KotlinBasePlugin`, only
warns, and documents nothing. The fragments both controls match are the plugins' own text, re-read at every plugin
bump (assumption A1 of the architecture).

The class KDoc's first sentence, the D5 field (placed directly after the D2 field), the end of the ordering method
and the D5 method read, exactly:

```kotlin
/**
 * Set: integration. Guards: the Dokka guard `verifyDokkaSourceSets` (it passes and logs the documented source sets of
 * each library module, and runs ahead of the javadoc jar and the aggregate, which documents every library module and
 * never the BOM), the `javadocJars` task, and the root hoist, through two negative controls that remove its lines from
 * the copy's root script: without the Kotlin aliases configuration fails where the publish plugin applies; without the
 * Kotlin and publish aliases Dokka only warns, documents nothing, and the guard fails.
 */
```

```kotlin
    // A run of its own: in dryRun, the desktop javadoc jar would bring in the desktop guard by a second path.
    private val javadocJarsDryRun by lazy { runCatching { workspace.build("javadocJars", "--dry-run") } }
```

```kotlin
        // The desktop module enters this run only through the aggregate, so its guard comes from the aggregate's
        // dependency alone.
        val desktopGuardIndex = output.indexOf(":graphics-desktop:verifyDokkaSourceSets")
        assertTrue(desktopGuardIndex >= 0, output)
        assertTrue(
            desktopGuardIndex < output.indexOf(":graphics-desktop:dokkaGenerateModuleHtml"),
            ":graphics-desktop:dokkaGenerateModuleHtml must come after the guard: $output",
        )
    }

    @Test
    fun `javadocJars builds the javadoc jar of the desktop module`() {
        val output = javadocJarsDryRun.getOrThrow().output

        assertTrue(":graphics-desktop:dokkaJavadocJar" in output, output)
    }
```

The lines from the comment `The desktop module enters this run only through the aggregate` on close
`the javadoc jar and the aggregate run the guard first`, after its loop over the core tasks.

#### `BomCoverageGuardTest.kt` (4 nested runs)

Uses `shared`.

- B1: `build(":graphics-bom:verifyBomCoverage")` (no mutation).
- B2 (inside `mutating`): `write("graphics-probe/build.gradle.kts", "plugins { id(\"spartangraphics.jvm-library\") }\n")`; `buildAndFail(":graphics-bom:verifyBomCoverage")`.
- B3: `taskNames(listOf(":graphics-core", ":graphics-bom"))`.
- B4: `build(<the single :graphics-bom:generateMetadataFileFor...Publication task>)`, then `ModuleMetadata.read(graphics-bom/build/publications/<name>/module.json)`.

| Method | Assertions |
| --- | --- |
| `the committed module lists pass the coverage check` | B1 succeeded |
| `an unlisted library directory fails the coverage check naming it` | B2: build failed; output contains `graphics-probe` |
| `every kmp target publication has a bom entry and no bom entry lacks a publication` | the target set = the `<X>` of `generatePomFileFor<X>Publication` tasks of `:graphics-core` except `KotlinMultiplatform`, each decapitalised then kebab-cased (`wasmJs` becomes `wasm-js`); it equals the set of suffixes of BOM `dependencyConstraints` modules starting `graphics-core-` (so a target added to the convention without a BOM entry fails) |

### 6.5 e2e: `com.spartanlabs.testing.e2e.graphics.build`

#### `CompositeConsumerFloorTest.kt` (4 nested runs, own workspace)

Path `build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/graphics/build/CompositeConsumerFloorTest.kt`.
Uses `RealBuildWorkspace.fresh("9.0.0")` and `ConsumerFixture.create(workspace, <testkit.root>/consumer-9.0.0)`.

**JVM guard.** Gradle 9.0.0 runs on JVM 17 to 24 and TestKit cannot select the JDK. At class start:
when `Runtime.version().feature() > 24`, off CI this logs `consumer.skipped` and calls
`Assumptions.assumeTrue(false)`; on CI (`spartangraphics.testkit.sharedGradleHome` is `true`) it fails
with "the test JVM is newer than 24; CI must run JDK 21", so a skipped floor test cannot pass a pull
request.

Scenarios (all `buildIn(consumer.dir, ...)` on Gradle 9.0.0):

- C1: `build("compileKotlin", "dependencies", "--configuration", "compileClasspath", "dependencyInsight", "--dependency", "kotlin-stdlib", "--configuration", "compileClasspath")`, on a consumer with no build output (`ConsumerFixture.create` deletes it), so `:compileKotlin` executes on every run.
- C2: `consumer.writeBuild(jvmTarget = 17)`; `buildAndFail("compileKotlin")`; then `consumer.writeBuild()` back to 21.
- C3: `buildAndFail(":graphics:graphics-desktop:test", "--dry-run", "-PtestSet=bogus")`.
- C4: `build(":graphics:graphics-desktop:test", "--dry-run", "-PtestSet=component")`.

The qualified path makes Gradle configure the included build's `graphics-desktop`, where the JVM library
convention parses `-PtestSet` (U2's `configureTestSets` parses when it is called), so C3 fails on
`bogus` at configuration and C4 passes, and `--dry-run` keeps either from executing a test.

| Method | Assertions |
| --- | --- |
| `a Kotlin 2 1 20 consumer on Gradle 9 0 0 compiles against the included build` | C1: `task(":compileKotlin")?.outcome == SUCCESS` (this compiles `build-logic` with Gradle 9.0.0's embedded Kotlin 2.2.0 and applies the plugins: assumption A8) |
| `the modules and the bom are substituted by project` | C1 output matches `-> project :[^\s]*graphics-desktop`, `project :[^\s]*graphics-core` and `project :[^\s]*graphics-bom` |
| `the stdlib resolves to the floor` | C1 output contains `org.jetbrains.kotlin:kotlin-stdlib:2.2.0` in the `dependencyInsight` section |
| `a consumer asking for Java 17 fails at resolution naming Java 21` | C2: build failed; output contains `Java 21` and `Java 17`, and the failing task is `:compileKotlin` before any class is compiled |
| `an unknown test set reaches the included build and fails with its message` | C3: output contains `-PtestSet`, `bogus` and all six set names |
| `a known test set passes through the included build` | C4 succeeded |

### 6.6 nonfunctional: `com.spartanlabs.testing.nonfunctional.graphics.build`

#### `ConfigurationCacheTest.kt` (6 nested runs)

Path `build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ConfigurationCacheTest.kt`.
Uses `shared`. Every run passes `--configuration-cache` (so the harness does not add
`--no-configuration-cache`).

- G1, G2 (no mutation): the same arguments twice: `build("checkKotlinAbi", "verifyBomCoverage", "verifyDokkaSourceSets", ":graphics-core:generateMetadataFileForJvmPublication", "--configuration-cache")`.
- G3, G4 (inside one `mutating`, the two Kotlin aliases and the vanniktech alias removed exactly as `DokkaSourceSetGuardTest` D4): `buildAndFail(":graphics-core:verifyDokkaSourceSets", "--configuration-cache")` twice.
- G5, G6 (no mutation; `deleteOutput(".gradle/configuration-cache")` first, as before G1 and G3):
  `build(":graphics-desktop:help", "-PtestSet=component", "--configuration-cache")`, then
  `buildAndFail(":graphics-desktop:help", "-PtestSet=bogus", "--configuration-cache")`. `help` configures the
  desktop module, where the JVM library convention parses `-PtestSet`, and runs no test.

| Method | Assertions |
| --- | --- |
| `the first run stores a configuration cache entry without problems` | G1 output contains `Configuration cache entry stored`; contains neither `problems were found` nor `Configuration cache problems` |
| `the second run reuses the entry` | G2 output contains `Reusing configuration cache.`; no problem text |
| `the guard tasks still execute on the reused entry` | G2: `:graphics-bom:verifyBomCoverage`, `:graphics-core:verifyDokkaSourceSets` and `:graphics-desktop:verifyDokkaSourceSets` have outcome `SUCCESS` (not `UP_TO_DATE`, `FROM_CACHE`, `SKIPPED`) |
| `a failing guard fails again on the reused entry where dokka no longer warns` | G3: output contains `warning: Dokka could not load KotlinBasePlugin in project ':graphics-core'` and `Configuration cache entry stored`, and `:graphics-core:verifyDokkaSourceSets` is `FAILED`; G4: output contains `Reusing configuration cache.`, does not contain `warning: Dokka could not load KotlinBasePlugin in project`, and the same task is `FAILED` |
| `an unknown -PtestSet fails after a stored run with a known set` | G5 output contains `Configuration cache entry stored`; G6 output does not contain `Reusing configuration cache.` and contains `-PtestSet` and `bogus`, so a changed `-PtestSet` invalidates the stored entry and is parsed again |

On a reused entry the configuration does not run, so Dokka prints no warning and the guard is the build's only
signal of the empty site (§2, the measured runs). The two Kotlin aliases alone are not used here: without them the
configuration fails on every run and no entry is ever reused (§2), which `DokkaSourceSetGuardTest` D3 already pins.

The class KDoc, the G5 and G6 field (placed directly after the G1 and G2 field) and the new method (after the
G3 and G4 method) read, exactly; the companion object holds `const val TEST_SET_TASK = ":graphics-desktop:help"`
after `GUARD_ARGUMENTS`:

```kotlin
/**
 * Set: nonfunctional. Guards: configuration-cache compatibility of the guards and the publication metadata (a first
 * run stores an entry without problems, a second reuses it and still executes the guards), the Dokka guard as the
 * only signal on a reused entry, where Dokka no longer warns, and `-PtestSet` as an input of the stored entry.
 */
```

```kotlin
    // A stored entry for a known set, then an unknown one: the property is read at configuration time.
    private val testSetRuns by lazy {
        runCatching {
            workspace.deleteOutput(CONFIGURATION_CACHE)
            val stored = workspace.build(TEST_SET_TASK, "-PtestSet=component", "--configuration-cache")
            stored to workspace.buildAndFail(TEST_SET_TASK, "-PtestSet=bogus", "--configuration-cache")
        }
    }
```

```kotlin
    @Test
    fun `an unknown -PtestSet fails after a stored run with a known set`() {
        val (stored, changed) = testSetRuns.getOrThrow()

        assertTrue(ENTRY_STORED in stored.output, stored.output)
        assertFalse(REUSING in changed.output, changed.output)
        listOf("-PtestSet", "bogus").forEach { fragment ->
            assertTrue(fragment in changed.output, "missing '$fragment': ${changed.output}")
        }
    }
```

### 6.7 deterministic: `com.spartanlabs.testing.deterministic.graphics.build`

Pure functions; no Gradle object, no `@TempDir`. Imports of the `internal` declarations from
`com.spartanlabs.graphics.build`.

#### `TestSetsTest.kt`

| Method | Assertions |
| --- | --- |
| `the six selectable sets are fixed in order` | `SpartanBuild.TEST_SETS == listOf("component", "integration", "deterministic", "e2e", "nonfunctional", "uat")` |
| `an absent or blank request selects no set` | `parseTestSets(null, known)`, `("")`, `("  ")` are `success(emptyList())` |
| `a single known set is accepted` | `parseTestSets("component", known)` is `success(listOf("component"))` |
| `several sets keep their order and are trimmed` | `"deterministic, component"` is `success(listOf("deterministic", "component"))` |
| `duplicate sets are dropped` | `"component,component,uat"` is `success(listOf("component", "uat"))` |
| `blank entries between commas are ignored` | `"component,,uat"` is `success(listOf("component", "uat"))` |
| `an unknown set fails and the message names it and lists the known sets` | `"bogus"` and `"Component"` (set names are case-sensitive) are failures; the message contains `-PtestSet`, the offending text and each of the six set names |
| `gating is rejected and the message says the gating set is the pre-commit run` | `parseTestSets("gating", known)` is a failure; the message contains `-PtestSet`, each of the six set names, `'gating' is not selectable` and `section "Test sets"` |
| `the filter pattern is the set package with a wildcard` | `testSetFilterPattern("component") == "com.spartanlabs.testing.component.*"` |

`known` is `SpartanBuild.TEST_SETS`. Failures are inspected with `exceptionOrNull()?.message`.

#### `BomCoverageProblemsTest.kt`

Inputs are `Map<String, String>` of directory name to script text such as
`plugins { id("spartangraphics.kmp-library") }`; `bomCoverageProblems(scripts, kmp, jvm)`.

| Method | Assertions |
| --- | --- |
| `consistent input has no problems` | `core` kmp, `desktop` jvm, lists `{core}` / `{desktop}`, plus a `bom` script applying no library id: result is empty |
| `a kmp module missing from the kmp list is reported once` | exactly one problem, containing `core` and the list to edit, `kmpModules` |
| `a jvm module missing from the jvm list is reported once` | exactly one problem, containing `desktop` and the list to edit, `jvmModules` |
| `a listed module with no directory is reported once` | list holds `ghost` with no script: exactly one problem, containing `ghost` |
| `a module listed under the wrong kind is reported once` | `core` is a kmp script but is in the jvm list: one problem, containing `core` |
| `an unknown library convention id is reported with the new-kind repair` | `plugins { id("spartangraphics.android-library") }`: one problem containing the directory name and `teach VerifyBomCoverage the new module kind` |
| `a listed module of an unknown kind is reported once` | the consistent scripts plus an `android` script applying `spartangraphics.android-library`, with `android` in the kmp list: exactly one problem, the new-kind repair (`teach VerifyBomCoverage the new module kind`), and no second problem for the listing |
| `a script that applies no library convention is ignored` | the `bom` script alone with empty lists: empty result |
| `convention ids match as whole tokens` | a script applying `spartangraphics.kmp-library-x` is neither accepted as `kmp-library` nor classified as a library module: listing its directory in the kmp list gives exactly the one "applies no library convention" problem |
| `a module applying both library ids is reported once` | a script applying `spartangraphics.kmp-library` and `spartangraphics.jvm-library`, listed in the kmp list: exactly one problem, containing the directory name and `exactly one library convention` |
| `a convention id inside a comment does not classify a script` | a `bom` script whose only mention of `spartangraphics.jvm-library` is in a `//` comment and in a `/* */` block, with empty lists: empty result |
| `a block comment opener inside a line comment hides no code` | a script whose `//` comment holds `/*`, followed by the `spartangraphics.jvm-library` id and then a `/* */` block, with empty lists: exactly one problem, naming the directory and `jvmModules` (the comment that opens first wins, so the id is code) |

The new methods, and the two assertions the missing-module methods gain, read exactly:

```kotlin
    // last line of `a kmp module missing from the kmp list is reported once`
        assertTrue("kmpModules" in problems.single(), problems.single())
    // last line of `a jvm module missing from the jvm list is reported once`
        assertTrue("jvmModules" in problems.single(), problems.single())
```

```kotlin
    @Test
    fun `a listed module of an unknown kind is reported once`() {
        val scripts = consistentScripts + ("android" to """plugins { id("spartangraphics.android-library") }""")

        val problems = bomCoverageProblems(scripts, setOf("core", "android"), setOf("desktop"))

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("teach VerifyBomCoverage the new module kind" in problems.single(), problems.single())
    }
```

```kotlin
    @Test
    fun `a block comment opener inside a line comment hides no code`() {
        val script = """
            // Sources: see docs/* in the repository root.
            plugins { id("spartangraphics.jvm-library") }
            /* POM text below. */
        """.trimIndent()

        val problems = bomCoverageProblems(mapOf("extra" to script), emptySet(), emptySet())

        assertEquals(1, problems.size, "problems: $problems")
        assertTrue("extra" in problems.single(), problems.single())
        assertTrue("jvmModules" in problems.single(), problems.single())
    }
```

`a listed module of an unknown kind is reported once` follows `an unknown library convention id is reported with the
new-kind repair`; `a block comment opener inside a line comment hides no code` is the class's last method.

#### `KotlinFloorTest.kt`

`parseKotlinFloor` returns `Result<KotlinVersion>` (`org.jetbrains.kotlin.gradle.dsl.KotlinVersion`).

| Method | Assertions |
| --- | --- |
| `the floor and its patch releases parse to Kotlin 2 2` | `"2.2.0"` and `"2.2.21"` are `success(KotlinVersion.KOTLIN_2_2)` |
| `a major dot minor floor parses to Kotlin 2 2` | `"2.2"` is `success(KOTLIN_2_2)` |
| `a bare major, an empty string and a non-numeric minor fail naming the catalog key` | `"2"`, `""`, `"2.x.0"` are failures whose message contains `kotlin-floor` |
| `a floor the compiler does not know fails naming the catalog key` | `"9.9.0"` is a failure whose message contains `kotlin-floor` |

### 6.8 component: `com.spartanlabs.testing.component.graphics.build`

All three use `ProjectBuilder.builder().withProjectDir(@TempDir).withGradleUserHomeDir(@TempDir)` where a
project is needed (the user home keeps `~/.gradle` clean). MockK is used only in `CatalogTest`. No
nested build.

#### `ConfigureTestSetsTest.kt`

A project with `plugins.apply("java")` (which registers the `test` task of type `Test`);
`project.configureTestSets(requested = project.provider { value })`. `configureTestSets` parses the
property when it is called, so the failure case asserts on the call itself.

| Method | Assertions |
| --- | --- |
| `known sets become include patterns and stop failing on no match` | request `"component,deterministic"`: `(tasks.getByName("test") as Test).filter.includePatterns` is exactly `{com.spartanlabs.testing.component.*, com.spartanlabs.testing.deterministic.*}`; `filter.isFailOnNoMatchingTests` is `false` |
| `a task registered after the call is filtered too` | register `extraTest` of type `Test` after the call, realise it: same two patterns |
| `an absent request leaves the filter untouched` | request `project.provider<String> { null }`: `includePatterns` is empty and `isFailOnNoMatchingTests` is `true` |
| `an unknown set fails with a message naming the property` | request `"bogus"`: the `configureTestSets` call throws a `GradleException` whose message contains `testSet` and `bogus` |

#### `VerifyDokkaSourceSetsTest.kt`

Task registered with `project.tasks.register("verifyDokkaSourceSets", VerifyDokkaSourceSets::class.java) { ... }`
and `verify()` called directly.

| Method | Assertions |
| --- | --- |
| `no documented source set fails naming the module and KotlinBasePlugin` | `documentedSourceSets` empty, `modulePath` `:graphics-core`: `verify()` throws a `GradleException` whose message contains `:graphics-core` and `KotlinBasePlugin` |
| `documented source sets pass` | `documentedSourceSets` `["commonMain", "jvmMain"]`: `verify()` returns |

#### `CatalogTest.kt`

`VersionCatalog` is a MockK mock; `Optional` results are stubbed (`findVersion` returns
`Optional<VersionConstraint>`; `findLibrary` returns `Optional<Provider<MinimalExternalModuleDependency>>`).

| Method | Assertions |
| --- | --- |
| `version returns the required version of an existing alias` | `findVersion("kotlin-floor")` stubbed with a constraint whose `requiredVersion` is `2.2.0`: `version("kotlin-floor") == "2.2.0"` |
| `version of a missing alias names the catalog file, the table and the alias` | `findVersion("nope")` empty: `GradleException` whose message contains `gradle/libs.versions.toml`, `[versions]` and `nope` |
| `library of a missing alias names the catalog file, the table and the alias` | `findLibrary("nope")` empty: `GradleException` whose message contains `gradle/libs.versions.toml`, `[libraries]` and `nope` |
| `kotlinFloor turns the catalog floor into the language version` | `kotlin-floor` `2.2.0`: `kotlinFloor() == KotlinVersion.KOTLIN_2_2` |
| `kotlinFloor with an invalid floor fails naming the catalog key` | `kotlin-floor` `9.9.0`: `GradleException` whose message contains `kotlin-floor` (the single place the floor's `Result` becomes an exception) |
| `catalog of a build without the libs catalog names the catalog and its file` | a mocked `Project` whose `VersionCatalogsExtension.find("libs")` is empty: reading `project.catalog` throws a `GradleException` whose message contains `'libs'` and `gradle/libs.versions.toml` |

Every nested run covers `Project.catalog`'s success path (the real build reads it); its failure path is the last
method, against a mocked project. The class KDoc and that method read, exactly (the class also imports
`com.spartanlabs.graphics.build.catalog`, `org.gradle.api.Project`,
`org.gradle.api.artifacts.VersionCatalogsExtension`, `org.gradle.api.plugins.ExtensionContainer` and
`org.gradle.api.reflect.TypeOf`):

```kotlin
/**
 * Set: component. Guards: the catalog helpers `VersionCatalog.version`, `VersionCatalog.library` and
 * `VersionCatalog.kotlinFloor`, against a mocked catalog: their results and the messages of a missing or invalid entry;
 * and `Project.catalog`'s message, against a mocked project, when the build registers no `libs` catalog.
 */
```

```kotlin
    @Test
    fun `catalog of a build without the libs catalog names the catalog and its file`() {
        val catalogs = mockk<VersionCatalogsExtension>()
        every { catalogs.find("libs") } returns Optional.empty()
        val extensions = mockk<ExtensionContainer>()
        every { extensions.getByType(any<TypeOf<VersionCatalogsExtension>>()) } returns catalogs
        val project = mockk<Project>()
        every { project.extensions } returns extensions

        val message = assertThrows<GradleException> { project.catalog }.message.orEmpty()

        listOf("'libs'", "gradle/libs.versions.toml").forEach { assertTrue(it in message, message) }
    }
```

`Project.catalog` uses the Kotlin DSL's `getByType<T>()`, which calls the `TypeOf` overload, so that is the one
stubbed.

### 6.9 Summary of files this unit creates or modifies

| Path | Change |
| --- | --- |
| `build-logic/build.gradle.kts` | modified: §6.1 block appended |
| `build-logic/src/test/resources/probes/test-filter.probe` | new |
| `build-logic/src/test/resources/probes/compiler-options.probe` | new |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/RealBuildWorkspace.kt` | new |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/ConsumerFixture.kt` | new |
| `build-logic/src/test/kotlin/com/spartanlabs/testing/support/ModuleMetadata.kt` | new |
| `.../testing/integration/graphics/build/RepositoryContractTest.kt`, `VerifyBomCoverageTest.kt`, `ExplicitApiTest.kt`, `AbiGuardTest.kt`, `TestSetFilterTest.kt`, `CompilerContractTest.kt`, `PublishedMetadataTest.kt`, `DokkaSourceSetGuardTest.kt`, `BomCoverageGuardTest.kt` | new (9 classes) |
| `.../testing/e2e/graphics/build/CompositeConsumerFloorTest.kt` | new |
| `.../testing/nonfunctional/graphics/build/ConfigurationCacheTest.kt` | new |
| `.../testing/deterministic/graphics/build/TestSetsTest.kt`, `BomCoverageProblemsTest.kt`, `KotlinFloorTest.kt` | new (3 classes) |
| `.../testing/component/graphics/build/ConfigureTestSetsTest.kt`, `VerifyDokkaSourceSetsTest.kt`, `CatalogTest.kt` | new (3 classes) |
| `docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-build-logic-tests.md` | this document (a planning document, committed with the folder's planning documents; §11) |

Removed: nothing. There is no `testing/gating` directory, and the repository-contract test's scan keeps
it that way.

## 7. Seams

### 7.1 Consumed from U1 `build-definition`

- `settings.gradle.kts`: plain `include("graphics-bom", "graphics-core", "graphics-desktop")` calls (string
  literals, added by U3), no project renames, `pluginManagement { includeBuild("build-logic") }` (added by
  U2), and the line `id("org.gradle.toolchains.foojay-resolver-convention") version "<v>"` (the consumer
  fixture reads `<v>`).
- `gradle.properties`: `group=io.github.spartanlaboratories`, `version=<shared>`, the flags
  (`org.gradle.configuration-cache=true`, `org.gradle.caching=true`, `org.gradle.parallel=true`) and
  `org.gradle.jvmargs` (the nested daemons' heap; the consumer fixture copies the line).
- `gradle/libs.versions.toml`: version `kotlin` (read by `PublishedMetadataTest`), version `kotlin-floor`,
  and the library aliases `junit-bom`, `junit-jupiter`, `junit-platform-launcher`, `mockk`
  (`libs.junit.bom`, `libs.junit.jupiter`, `libs.junit.platform.launcher`, `libs.mockk`). No logback or
  kotlin-logging alias is used by this unit.
- Root `build.gradle.kts`: the three lines `alias(libs.plugins.kotlin.multiplatform) apply false`,
  `alias(libs.plugins.kotlin.jvm) apply false` and `alias(libs.plugins.vanniktech.publish) apply false`, each
  on its own line (the negative controls remove them by pattern).
- `.gitattributes`: the line `**/api/*.api text eol=lf`.

### 7.2 Consumed from U2 `build-logic-conventions`

- Declarations in `com.spartanlabs.graphics.build` exactly as in `plan-build-logic-conventions.md` §5: `Catalog.kt`,
  `SpartanBuild`, `Floor.kt` (`parseKotlinFloor`), `TestSets.kt` (`parseTestSets`,
  `testSetFilterPattern`, `configureTestSets(requested)`), `Docs.kt` (`VerifyDokkaSourceSets`),
  `VerifyBomCoverage.kt` (`VerifyBomCoverage`, `bomCoverageProblems`). The `internal` ones are visible to
  the test source set.
- `build-logic/build.gradle.kts` main part: `kotlin-dsl`, the four `implementation(plugin(...))` lines and
  the `plugin(...)` helper, and **no** `test` configuration and no `useJUnitPlatform()`; no top-level
  names `testRepoRoot`, `testKitRootPath`, `heavyTestSets`.
- The message fragments listed in §12.

### 7.3 Consumed from U3 `modules-and-bom`

- Modules `graphics-core` (KMP: `jvm()`, `js { nodejs() }`), `graphics-desktop`, `graphics-bom`; the BOM
  constraint set `graphics-core`, `graphics-core-jvm`, `graphics-core-js`, `graphics-desktop`; the three
  committed zero-byte dumps; `include(...)` entries; the root `dokka(project(...))` entries;
  `verifyBomCoverage` on the BOM; no Kotlin source in any module.
- vanniktech publication names: the root Kotlin Multiplatform publication, `jvm`, `js` for
  `graphics-core`, and `maven` for `graphics-desktop` and `graphics-bom` (the tests derive names from
  `tasks --all` and fail with the task list if they differ).

### 7.4 Provided to U5 `ci-and-release`

- Task names `:build-logic:test`, `:build-logic:integrationTest`, `:build-logic:e2eTest`,
  `:build-logic:nonfunctionalTest`.
- The `build-logic (TestKit)` job command: `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest --continue --no-build-cache --stacktrace`.
- The Windows job command, which runs `:build-logic:test` through `:build-logic:check`:
  `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace`.
- System properties are set by this unit's `build.gradle.kts` block; U5 sets none. The runner's `CI`
  environment variable switches the nested builds to the runner's Gradle user home.
- Report location for the failure upload: `build-logic/build/reports/tests/` (one sub-folder per task).
- The optional lever `-Pspartangraphics.testkitRoot=<path>` (T7).
- JDK 21 on the job (the Gradle 9.0.0 consumer test fails, not skips, on a JVM newer than 24 when `CI` is
  set).

### 7.5 Provided to U6 `repository-docs-and-rules`

- The gating set's definition and command: `./gradlew check :build-logic:test -PtestSet=component,deterministic`
  plus each plan's manual checks, outcomes in the pull request's description. U6's `CONTRIBUTING.md`
  carries the template of §8.
- Commands: `./gradlew :build-logic:test`, `:build-logic:check`, the three nested tasks, and one class:
  `./gradlew :build-logic:integrationTest --tests "*AbiGuardTest"`.
- `-PtestSet` is the library modules' selector; `build-logic`'s own tests split by task name.
- Where nested workspaces live (`build-logic/build/testkit/`), and that a first local run may download a
  JDK 21 and the Gradle 9.0.0 distribution.
- The M1 to M10 table of §8 (procedure, expected outcome, frequency).
- The six `-PtestSet` names, `gating` not among them, and the uat-set rule (used only for systems a
  downstream developer sees directly; G1 has none).

## 8. The gating set: the pre-commit run and the manual checks M1 to M10

The gating set is a process. At the end of each of this unit's stages (U4a and U4b), and at every later change
to `build-logic`, run `./gradlew check :build-logic:test -PtestSet=component,deterministic`. On a cold machine `check` on
`graphics-core` also runs the `js` test task's Node.js and Yarn setup once (not a nested-build cost). After a change
to `build-logic/`, the root `settings.gradle.kts` or `build.gradle.kts`, `gradle/libs.versions.toml` or a module's
build script, the three heavy tasks run too:
`./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest` (the light run holds no
compiler-options or publication-metadata test).
Then run the manual checks that apply, and **record the outcomes in the pull request's description**. No
file in the repository records them.

| # | Check | Procedure | Expected outcome | When | Line in the pull request description |
| --- | --- | --- | --- | --- | --- |
| M1 | Hoist negative controls | On the real working tree, copy root `build.gradle.kts` aside; (a) delete its two `apply false` Kotlin aliases and run `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets --no-configuration-cache`; (b) delete the vanniktech `apply false` alias as well and run the same command with `--continue`; restore the file from the copy and compare it byte for byte | (a) the build fails at configuration, at `graphics-core/build.gradle.kts` line 1, with `Failed to apply plugin class 'com.vanniktech.maven.publish.MavenPublishBasePlugin'` and `not able to access Kotlin plugin classes`; no guard runs and Dokka prints no warning. (b) the output prints `warning: Dokka could not load KotlinBasePlugin in project` for both library modules and both `verifyDokkaSourceSets` tasks fail. Both are the measured outcomes of §2; a different outcome means the hoist's failures changed, and `DokkaSourceSetGuardTest` D3, D4 and `ConfigurationCacheTest` G3, G4 change with them (assumption A1 of the architecture) | G1, **before** those two tests are written, and again on the Gradle 9.9.4 wrapper with Dokka 2.3.1, together with a green run of the three heavy tasks | `M1 hoist controls: (a) "<first failure line>"; (b) guard failed with "<first line>"`, once per wrapper and Dokka version |
| M2 | `build-logic` on Gradle 9.0.0 | In a throwaway copy of the repository outside the working tree, run `./gradlew wrapper --gradle-version 9.0.0 --distribution-type bin --gradle-distribution-sha256-sum 8fad3d78296ca518113f3d29016617c7f9367dc005f932bd9d93bf45ba46072b`, then `./gradlew -p build-logic assemble`. The sum is required: the copy's properties file carries 9.9.4's checksum, and the `wrapper` task fails when a sum is present and none is given. A command that restores 9.9.4 passes `--gradle-distribution-sha256-sum b2e9488498a2495d12f499d55c9a16fc48b1961ef051d384e13276e333de9f9b` | `build-logic` compiles and its accessors generate (assumption A8). A failure names the plugin or classpath entry that needs a newer embedded Kotlin | G1, once, before `CompositeConsumerFloorTest` is trusted (a later red test then points at the consumer shape, not at this) | `M2 build-logic assemble on Gradle 9.0.0: success / <failure>` |
| M3 | Real client composite, on its own wrapper | Make a throwaway copy of the game client's checkout as a sibling directory of the SpartanGraphics checkout (so `../SpartanGraphics` resolves); add `includeBuild("../SpartanGraphics")` and a dependency on `io.github.spartanlaboratories:graphics-desktop:<version>`; build it on its own wrapper; run `./gradlew dependencyInsight --dependency graphics-core --configuration compileClasspath` | Builds; `dependencyInsight` shows `project :graphics-bom` as the platform and `project :graphics-core` selected. The real client has more plugins (serialization, `application`) than the fixture of `CompositeConsumerFloorTest` | G1, once, after the change-set commit (§11) | `M3 client copy on its own wrapper: builds / <failure>; platform shown: yes / no` |
| M4 | The same copy on this build's wrapper | In the M3 copy, take this repository's wrapper (`gradle/wrapper/gradle-wrapper.properties` and jar) and build again | Builds | G1, once, after the change-set commit (§11) | `M4 client copy on this build's wrapper: builds / <failure>` |
| M5 | Isolated Projects diagnostic | `./gradlew build --isolated-projects` in this repository | The run may fail; every reported problem is attributed to the Kotlin Gradle plugin's `js` target (KT-80311) and none to `build-logic` or a script of this repository | G1, once | `M5 isolated projects: <n> problems, all KGP js target / <problem from this repository>` |
| M6 | Deprecation warnings | `./gradlew build --warning-mode all -Dorg.gradle.deprecation.trace=true` | No deprecation is attributed to this repository's scripts or `build-logic`; third-party ones are listed. With Dokka 2.3.1 none is expected: on Gradle 9.9.2 the run printed no deprecation (2026-12-22, a copy outside the checkout), and the same Gradle prints Dokka 2.3.0's `Configuration.setVisible` deprecation. On Gradle 9.9.4 the run also prints no `Ignoring <n> plugin descriptor(s) with an invalid plugin id or implementation class` message, which would name a jar on `build-logic`'s classpath whose plugin descriptor Gradle now refuses | G1, and again at every wrapper or plugin bump | `M6 warning mode: <n> third-party, <n> from this repository` |
| M7 | `js` filter execution | `./gradlew :graphics-core:jsNodeTest -PtestSet=component`, then `-PtestSet=integration` | The component tests run on Node; the second run executes none and is green | When the first `commonTest` class lands (G2), in that change's pull request; in G1: `M7 deferred to G2 (no commonTest class yet)` | `M7 js filter: deferred to G2` |
| M8 | `core.autocrlf` on a developer's machine | `git -c core.autocrlf=true clone --branch feature/3-g1-build-skeleton <local path to the repository> <scratch dir>`; in it run `./gradlew updateKotlinAbi check`; then `git status` and `git ls-files --eol` | `git status` is clean after the build; the three dumps and `gradlew` show `i/lf w/lf` | G1, once, after the change-set commit (§11) | `M8 autocrlf clone: clean / <diff>` |
| M9 | Rendered site | `./gradlew :dokkaGeneratePublicationHtml`, open `build/dokka/html/index.html` | The "All modules" page opens with the intended module names (an empty table in G1) and the footer reads "© 2026 Spartan Laboratories" | G1, once | `M9 site: as intended / <note>` |
| M10 | IDE import | Import the repository and the M3 copy into IntelliJ IDEA | `libs` accessors resolve in `build-logic`; no red imports in `build-logic/src/main` and `build-logic/src/test`; the composite imports | G1, once | `M10 IDE import: clean / <problem>` |

Record template for the pull request's description:

```
### Gating record (G1)
Pre-commit run: ./gradlew check :build-logic:test -PtestSet=component,deterministic -> <green / failures>, <date>
Heavy suites (local, once): integrationTest <result, minutes>; e2eTest <result, minutes>; nonfunctionalTest <result, minutes>
Deliberate failures seen: <the 24 rows of the table in section 9.1, each seen red then restored>
Manual checks: M1 ... M10 (one line each, as above)
```

Failures of M1 to M10 are not tests to "fix"; each failure names the assumption of the architecture
(§3) it falsifies, and the fallback of that assumption applies.

## 9. Test plan

### 9.1 The gating set for this unit

At the end of stage U4a and again at the end of stage U4b:

1. `./gradlew check :build-logic:test -PtestSet=component,deterministic` is green. At U4a this runs the
   six classes of the component and deterministic sets.
2. At U4b: `./gradlew :build-logic:integrationTest` green locally (nine classes); `:build-logic:e2eTest` and
   `:build-logic:nonfunctionalTest` green once each.
3. **The tests run against the real tasks and are never cached or skipped:** `./gradlew :build-logic:cleanTest :build-logic:test --info`
   prints `Caching disabled for task ':build-logic:test' because:` and executes the task (no
   `FROM-CACHE`); a second `./gradlew :build-logic:integrationTest` does not report `UP-TO-DATE`.
4. **A deliberate failure is seen once per guard**, each applied in the working tree, run against the
   matching test, then reverted; the outcomes go in the record:

| # | Deliberate break (working tree, reverted) | Test that must turn red |
| --- | --- | --- |
| 1 | Reorder `SpartanBuild.TEST_SETS` | `TestSetsTest` (sets in order) |
| 2 | Delete `graphics-desktop/api/graphics-desktop.api` | `RepositoryContractTest`, `AbiGuardTest` (and `check`) |
| 3 | Remove the `mustRunAfter` line in `guardPublicApi()` | `AbiGuardTest` (update and check in one invocation) |
| 4 | Remove the two Kotlin `apply false` aliases and the vanniktech alias from the root build (real working tree) | `verifyDokkaSourceSets` in the real build's `check`, `DokkaSourceSetGuardTest` and `ConfigurationCacheTest` go red (D1 and G1 fail on the guard, and the controls find no line left to remove); this is M1 (b) seen through the tests. Removing the two Kotlin aliases alone fails the real build at configuration before any test runs (M1 (a)) |
| 5 | Delete `graphics-core-js` from the BOM constraints | `PublishedMetadataTest`, `BomCoverageGuardTest` |
| 6 | Set `JVM_LEVEL` / `JVM_TARGET` to 17 | `CompilerContractTest`, `PublishedMetadataTest` |
| 7 | Remove `**/api/*.api text eol=lf` from `.gitattributes` | `RepositoryContractTest` |
| 8 | `mkdir build-logic/src/test/kotlin/com/spartanlabs/testing/gating` | `RepositoryContractTest` (no gating package) |
| 9 | Make `configureTestSets` ignore an unknown set instead of failing | `ConfigureTestSetsTest`, `TestSetFilterTest` |
| 10 | No file changed: run `./gradlew :build-logic:integrationTest --tests "*NoSuchClassTest"` | the task itself fails with `No tests found for given includes` |
| 11 | Delete `tasks.named("check") { dependsOn(verifyBomCoverage) }` from `graphics-bom/build.gradle.kts` | `AbiGuardTest` (`check` lists the BOM coverage guard and the Dokka guards) |
| 12 | Delete `tasks.named("check") { dependsOn(verify) }` from `Docs.kt` | `AbiGuardTest` (the same method) |
| 13 | Delete `tasks.named("dokkaGenerateModuleHtml") { dependsOn(verify) }` from `Docs.kt` | `DokkaSourceSetGuardTest` (the javadoc jar and the aggregate run the guard first) |
| 14 | Delete `dependsOn(tasks.withType<JavadocJarTask>())` from the `javadocJars` registration in `Docs.kt` | `DokkaSourceSetGuardTest` (`javadocJars` builds the desktop javadoc jar) |
| 15 | Replace both `SourcesJar.Sources()` with `SourcesJar.None()` in `spartangraphics.publishing.gradle.kts` | `PublishedMetadataTest` (a sources variant in every library publication) |
| 16 | Declare `kotlin-logging` with `api` instead of `implementation` in `spartangraphics.jvm-library.gradle.kts` | `PublishedMetadataTest` (the logging libraries only in runtime variants) |
| 17 | Delete `testRuntimeOnly(catalog.library("logback-classic"))` from `spartangraphics.jvm-library.gradle.kts` | `TestSetFilterTest` (every method: the desktop probe tests fail) |
| 18 | Write `stale` and a newline into `graphics-core/api/graphics-core.api` | `AbiGuardTest` (committed empty dumps are what update writes and check accepts) |
| 19 | Delete the `jvmToolchain(SpartanBuild.JVM_LEVEL)` line from both library conventions, and run the test with `JAVA_HOME` on a JDK 21 | `CompilerContractTest` (every jvm compile task runs on a 21 toolchain: `javaToolchain` reads `null`) |
| 20 | In `VerifyBomCoverage.kt`, strip all block comments first and the line comments after them, with two regular expressions | `BomCoverageProblemsTest` (a block comment opener inside a line comment hides no code) |
| 21 | Swap `kmpModules` and `jvmModules` in the two missing-module problem texts of `bomCoverageProblems` | `BomCoverageProblemsTest` (both missing-module methods and the block-comment method) |
| 22 | Delete the `ids.unknown.isNotEmpty() -> null` branch of `bomCoverageProblems`'s list side | `BomCoverageProblemsTest` (a listed module of an unknown kind is reported once) |
| 23 | Drop the `cause` argument of the unreadable-script `GradleException` in `VerifyBomCoverage.verify()` | `VerifyBomCoverageTest`, run by `:build-logic:integrationTest` (an unreadable module script fails naming it and keeps the cause) |
| 24 | Drop `$CATALOG_FILE must be the build's default catalog` from `Project.catalog`'s message | `CatalogTest` (catalog of a build without the libs catalog names the catalog and its file) |

Rows 1 to 24 are the guards; each is seen red once and reverted, and the outcomes go in the record.

### 9.2 The automated sets: the classes

| Set | Classes (path under `build-logic/src/test/kotlin/com/spartanlabs/testing/`) | Task | Cost |
| --- | --- | --- | --- |
| component | `component/graphics/build/ConfigureTestSetsTest`, `VerifyDokkaSourceSetsTest`, `CatalogTest` | `:build-logic:test` | seconds |
| deterministic | `deterministic/graphics/build/TestSetsTest`, `BomCoverageProblemsTest`, `KotlinFloorTest` | `:build-logic:test` | seconds |
| integration | `integration/graphics/build/RepositoryContractTest` and `VerifyBomCoverageTest` (in-process) and the seven TestKit classes `ExplicitApiTest`, `AbiGuardTest`, `TestSetFilterTest`, `CompilerContractTest`, `PublishedMetadataTest`, `DokkaSourceSetGuardTest`, `BomCoverageGuardTest` | `:build-logic:integrationTest` | 27 nested runs (3 + 7 + 5 + 1 + 2 + 5 + 4) |
| e2e | `e2e/graphics/build/CompositeConsumerFloorTest` | `:build-logic:e2eTest` | 4 nested runs on Gradle 9.0.0, plus the distribution download and a second `build-logic` compile |
| nonfunctional | `nonfunctional/graphics/build/ConfigurationCacheTest` | `:build-logic:nonfunctionalTest` | 6 nested runs |

Counts: 17 classes; 6 run in `:build-logic:test`, 11 in the heavy tasks (`RepositoryContractTest` and
`VerifyBomCoverageTest` are the only ones of them without a nested build). The suite starts 37 nested Gradle
invocations in total; the research estimate (about 26 invocations, 8 to 14 minutes cold on Linux-class I/O, up to
twice that on Windows) is re-measured on the first pull-request run (architecture A6).

Test methods per set: component 12 (`CatalogTest` 6, `ConfigureTestSetsTest` 4, `VerifyDokkaSourceSetsTest` 2);
deterministic 25 (`BomCoverageProblemsTest` 12, `KotlinFloorTest` 4, `TestSetsTest` 9); integration 58
(`AbiGuardTest` 9, `BomCoverageGuardTest` 3, `CompilerContractTest` 3, `DokkaSourceSetGuardTest` 7, `ExplicitApiTest`
3, `PublishedMetadataTest` 10, `RepositoryContractTest` 13, `TestSetFilterTest` 5, `VerifyBomCoverageTest` 5); e2e 6
(`CompositeConsumerFloorTest`); nonfunctional 5 (`ConfigurationCacheTest`). 106 in all; `:build-logic:test` runs 37 of
them.

What the nested tests deliberately do not cover, and where it is covered instead: `jsNodeTest`
execution (M7); the real client (M3, M4); IDE import (M10); rendering (M9); a developer's git
configuration (M8); the runtime half of the Gradle 9.0.0 floor beyond the generated consumer (M2, M3).

### 9.3 The uat set: none

The uat set (`testing.uat`) is used only for systems a downstream developer using the library sees directly:
public authoring APIs, installable systems and lookup `Result`s. G1 ships no public API. What a consumer
meets in G1 is packaging (coordinates, the BOM, the composite include), and the integration and e2e sets
decide its behaviour mechanically. The `uat` name stays a selectable set in `SpartanBuild.TEST_SETS` for the
first authoring API; this unit adds no `uat` class and no `uat` folder.

### 9.4 What cannot be automated

M2 to M5, M8 to M10 (a person, a second machine or an IDE is needed), M6 (third-party deprecation noise
makes an assertion unstable), M7 (needs real `commonTest` classes). CI duration on `windows-latest` is a
measurement of the first run, not a test.

## 10. Risks and edge cases

| Risk | Mitigation and fallback |
| --- | --- |
| **A1: the hoist's controls match the plugins' own messages** (vanniktech's "not able to access Kotlin plugin classes", Dokka's warning prefix) | A plugin bump that rewords a message turns D3, D4 or G3 red with no regression behind it. The controls run at every bump with M6; a reworded message is re-measured with M1 and changes one fragment in the test |
| **A6: duration of the `build-logic (TestKit)` job** (37 invocations plus a second `build-logic` compile on 9.0.0) | First pull-request run is the measurement. Levers in order: batch assertions into fewer invocations with `--continue` (`AbiGuardTest`, `TestSetFilterTest`); never retries. The mutation scenarios already share one workspace and its compiled `build-logic` |
| **A8: `build-logic` and the plugins on Gradle 9.0.0 through a consumer's composite** | M2 first, then `CompositeConsumerFloorTest`; if red, the floor becomes the wrapper line (U6 documents it) and the test is changed to the new floor in the same change. No `-Xskip-metadata-version-check` enters the build |
| **Build-cache masking** (`Test` is cacheable; `org.gradle.caching=true`) | `doNotCacheIf` on all four tasks, `--no-build-cache` on nested runs and on the CI command; the first CI runs are read for `FROM-CACHE` on `:build-logic:*` tasks; check 3 of §9.1 |
| **The block is evaluated by Gradle 9.0.0** in `CompositeConsumerFloorTest` | Only Gradle API available in 9.0.0 is used; the test is the proof |
| **Windows path length** (`build-logic/build/testkit/workspace/graphics-core/build/...`) | `-Pspartangraphics.testkitRoot=<short path>` (T7) |
| **Orphaned daemons and file locks** | Kotlin compilation in-process; nested daemons exit after two idle minutes; the restore never touches build output, so a locked output file does not break a restore; `clean` of `build-logic/build/testkit` may need the daemons stopped on Windows |
| **JDK provisioning in an isolated TestKit home** | On CI `JAVA_HOME` is JDK 21, so nothing is provisioned. On a machine with only a newer JDK the first nested run downloads JDK 21 through the copy's foojay resolver into the TestKit home (slow once, then cached). TestKit cannot select the nested JDK |
| **Gradle 9.0.0 needs a JVM of 24 or lower** | Skip with an assumption off CI; fail on CI (§6.5) |
| **Shared mutable workspace corrupted by a failed restore** | Tainted flag; full-tree snapshot including directories; restore in `finally`; `updateKotlinAbi` rewrites are undone because dumps are tracked files |
| **Package directories named `build`** | Positional `isBuildOutput` (§5.2 rule 1) and its pin in `RepositoryContractTest` |
| **Messages of Kotlin Gradle plugin, Gradle and Dokka are asserted as fragments** (`explicit API mode`, `Expected file with ABI declarations`, `<<<ABI has changed>>>`, `Reusing configuration cache.`, `Configuration cache entry stored`) | Each fragment is one constant per class; a wrapper or plugin bump (M6's trigger) reads these tests first |
| **Heap** (nested daemons from the copied `org.gradle.jvmargs`, test JVM `1g`) is not measured | One line in `gradle.properties` (U1) and `maxHeapSize` in the block; adjust after the first run |
| **`ProjectBuilder` on newer JDKs** may need `--add-opens` for reflective access | If the first component-set run shows `InaccessibleObjectException`, add the reported `jvmArgs("--add-opens=...")` to the `withType<Test>` block; no test changes |
| **Network dependence** (Maven Central, Gradle Plugin Portal, `services.gradle.org`) | No retries; a red run from an outage is re-run |
| **Cross-repository impact** | None. The M3 and M4 copies are throwaway and outside the working tree |
| **Breaking changes** | None: no published artifact; the test tasks are new names |
| **README currency** | This unit adds commands (four test tasks, the gating run). U6 updates `README.md` and `CONTRIBUTING.md` in the same change set; U4a and U4b change no README |

## 11. Version control

- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`.
- **No commit per unit** (architecture §10.2). The implementer commits nothing; U4a and U4b are two stages of the
  order of building (U1, U2, U3, U4a, U4b, U5, U6), each leaving the build green. Once U1 to U6 are built and
  their checks pass, the whole change set is committed as one commit; the planning documents of this folder,
  this plan included, follow in a later commit, together with the folder's generated board files
  (`dashboard.html`, `plan.json`, `plan.js`), which are no unit's files.
- **Checks that need a committed state** run after the change-set commit: M3 and M4 (the composite consumers, U3's
  C15) and M8 (the `core.autocrlf` clone, U3's C14). The rest of the gating set runs on the working tree.
- **No version bump; nothing is published.** `gradle.properties` is not touched.
- Deviations are recorded in `final-implementation.md`.

## 12. Interfaces with sibling units

**This unit expects from U1 `build-definition`:**

- `settings.gradle.kts` with literal `include("...")` calls (U3), no project renames, `pluginManagement {
  includeBuild("build-logic") }` (U2) and the foojay line `id("org.gradle.toolchains.foojay-resolver-convention") version "<v>"`.
- `gradle.properties` with `group=io.github.spartanlaboratories`, `version=...`, the three runtime flags and
  `org.gradle.jvmargs`.
- `gradle/libs.versions.toml` with version `kotlin`, version `kotlin-floor`, and library aliases `junit-bom`,
  `junit-jupiter`, `junit-platform-launcher`, `mockk` (accessors `libs.junit.bom`, `libs.junit.jupiter`,
  `libs.junit.platform.launcher`, `libs.mockk`; `junit = "5.14.4"`, `mockk = "1.14.12"`).
- Root `build.gradle.kts` holding `alias(libs.plugins.kotlin.multiplatform) apply false` and
  `alias(libs.plugins.kotlin.jvm) apply false` each on its own line, plus `alias(libs.plugins.vanniktech.publish) apply false` and `alias(libs.plugins.dokka)`.
- `.gitattributes` with the line `**/api/*.api text eol=lf`.
- Should T1 fail: one catalog library `kotlinx-serialization-json` (this unit adds the line then).

**This unit expects from U2 `build-logic-conventions`:**

- The declarations of `plan-build-logic-conventions.md` §5 (`Project.catalog`, `VersionCatalog.version/library/kotlinFloor`, `SpartanBuild` with `JVM_LEVEL = 21`, `JVM_TARGET`, `TEST_SETS` = `component, integration, deterministic, e2e, nonfunctional, uat`, `NON_PUBLIC_API_MARKERS`, `BOM_PROJECT_PATH`, `DOKKA_FOOTER`; `parseKotlinFloor`; `parseTestSets`, `testSetFilterPattern`, `Project.configureTestSets(requested)`; public `VerifyDokkaSourceSets` (`documentedSourceSets`, `modulePath`, `@TaskAction verify()`); public `VerifyBomCoverage` (`moduleScripts`, `kotlinMultiplatformModules`, `kotlinJvmModules`, `@TaskAction verify()`); internal `bomCoverageProblems`).
- Behaviour: `parseTestSets` returns `success(emptyList())` for null, empty or blank, trims, keeps order, drops duplicates and blank entries, is case-sensitive; `configureTestSets` applies include patterns and `isFailOnNoMatchingTests = false` to every `AbstractTestTask`, including tasks registered later, and does nothing for an absent provider; a failed parse becomes a `GradleException` when `configureTestSets` runs (when a library convention configures a project), and its message is U2's `Unknown -PtestSet value(s) $unknown; expected a comma-separated subset of $known.`, followed by U2's ` 'gating' is not selectable: the gating set is the pre-commit run described in CONTRIBUTING.md, section "Test sets", and has no package.` when `gating` is among the unknown values (a failure with no message throws `Invalid -PtestSet.`; this unit does not assert that text).
- Message fragments this unit asserts:
  - the unknown-value failure of `parseTestSets` contains `-PtestSet`, the offending text and each of the six set names, and the `configureTestSets` exception contains `testSet` and the offending text (`bogus`);
  - the `parseTestSets("gating", ...)` failure contains `-PtestSet`, `'gating' is not selectable` and `section "Test sets"`;
  - the `parseKotlinFloor` failures and `kotlinFloor()` exception contain `kotlin-floor`;
  - `Catalog.version/library` exceptions are `GradleException`s containing `gradle/libs.versions.toml`, the table in brackets (`[versions]` or `[libraries]`) and the alias, and `Project.catalog`'s exception, when no `libs` catalog is registered, contains `'libs'` and `gradle/libs.versions.toml`;
  - `VerifyDokkaSourceSets.verify()` throws a `GradleException` whose message contains the module path and `KotlinBasePlugin`, and logs at INFO `Dokka documents [<names>] in <module path>`;
  - `VerifyBomCoverage.verify()` throws `GradleException` whose message is the problem strings joined by newlines; each problem names the module directory; a module missing from its list names that list (`kmpModules` or `jvmModules`); the unknown-id problem contains `teach VerifyBomCoverage the new module kind`, and a listed module of an unknown kind gets that problem alone; the both-ids problem contains `exactly one library convention`, and the listed-but-unclassified problem `applies no library convention`; an unreadable module script fails with a `GradleException` that names the script's path and carries the read failure as its `cause`;
  - `bomCoverageProblems` strips both comment forms in one pass from left to right, so the comment that opens first wins.
- `build-logic/build.gradle.kts` main part ends before this unit's block, applies `kotlin-dsl`, configures no `Test` task, and declares none of `testRepoRoot`, `testKitRootPath`, `heavyTestSets`; it uses only Gradle API available in 9.0.0.
- `guardPublicApi()` orders `checkKotlinAbi` after `updateKotlinAbi` with `mustRunAfter`; `verifyDokkaSourceSets` runs ahead of `dokkaGenerateModuleHtml` and `dokkaGeneratePublicationHtml` and is a dependency of each library module's `check`; `javadocJars` depends on every javadoc jar task, the desktop module's `dokkaJavadocJar` included, and vanniktech's `jvmDokkaJavadocJar` exists.
- The publishing convention gives every library publication a sources jar; the library conventions declare `kotlin-logging` and `slf4j-api` as `implementation` dependencies, request the JDK 21 toolchain with `jvmToolchain`, and put MockK and logback on their JVM test classpaths.

**This unit expects from U3 `modules-and-bom`:**

- Directories and project names `graphics-core`, `graphics-desktop`, `graphics-bom`, included in settings; `graphics-core` applies `spartangraphics.kmp-library`, `graphics-desktop` `spartangraphics.jvm-library` (each as `id("...")`), the BOM `java-platform` and `spartangraphics.publishing` only.
- Dumps `graphics-core/api/graphics-core.api`, `graphics-core/api/graphics-core.klib.api`, `graphics-desktop/api/graphics-desktop.api`, committed, zero bytes; no `graphics-bom/api`.
- The BOM's published constraints are exactly `graphics-core`, `graphics-core-jvm`, `graphics-core-js`, `graphics-desktop` at the shared version; `verifyBomCoverage` is registered on the BOM and is a dependency of its `check`.
- No Kotlin source in any module (the tests write their own probe sources inside mutations).
- The root `dokka(project(":graphics-core"))` and `dokka(project(":graphics-desktop"))` entries.

**This unit provides to U5 `ci-and-release`:**

- Task names `:build-logic:test`, `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest`; commands `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest --continue --no-build-cache --stacktrace` (TestKit job) and `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace` (Windows job; `:build-logic:check` runs `:build-logic:test`).
- System properties `spartangraphics.repoRoot`, `spartangraphics.testkit.root`, `spartangraphics.testkit.sharedGradleHome` (true when `CI` is present; nested builds then get `-g <runner's Gradle user home>`), `org.gradle.testkit.dir`, all set by this unit's block; U5 sets none.
- Reports in `build-logic/build/reports/tests/`; the optional `-Pspartangraphics.testkitRoot`.

**This unit provides to U6 `repository-docs-and-rules`:**

- The gating set's definition (the pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` plus each plan's manual checks, outcomes in the pull request's description), the record template and the M1 to M10 table of §8 (M1 to M5, M8 to M10 once for G1; M6 for G1 and every wrapper or plugin bump; M7 at G2).
- The commands and tasks above, the single-class command `./gradlew :build-logic:integrationTest --tests "*AbiGuardTest"`, and the statement that `-PtestSet` is the library modules' selector while `build-logic`'s own tests split by task name.
- The six set names, `gating` not among them; the uat set used only for systems a downstream developer sees directly, none in G1.

**This unit expects from U6 `repository-docs-and-rules`:**

- A `CONTRIBUTING.md` section titled "Test sets" (anchor `#test-sets`), with the subsections "The gating set: pre-commit validation" and "The uat set: user acceptance", so that the pointer in U2's gating message resolves. This unit asserts only the message fragment, not the file.

## 13. Sequencing and follow-ups

The unit is built as two stages, U4a and U4b, in the order of the series U1, U2, U3, U4a, U4b, U5, U6; each
leaves the build green before the next starts (architecture §10.2).

| id | name | brief | kind | steps |
| --- | --- | --- | --- | --- |
| U4a | Build-logic tests: in-process tests and test wiring | The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check. | work | |
| U4b | Build-logic tests: TestKit suites | The integration, e2e and nonfunctional suites run against a copy of the real build. | work | |

Order of work inside the unit:

1. With U1 to U3 built (the real build exists), append the §6.1 block; write and run the six classes of the
   component and deterministic sets. This completes stage U4a.
2. Run **M1** and **M2**: M1 confirms the two hoist failures `DokkaSourceSetGuardTest` and `ConfigurationCacheTest`
   pin, M2 that the Gradle 9.0.0 test is valid.
3. Write the support classes and probes; write `RepositoryContractTest`, `VerifyBomCoverageTest` and the seven
   integration-set TestKit classes; run `:build-logic:integrationTest` repeatedly until green.
4. Write `CompositeConsumerFloorTest` and `ConfigurationCacheTest`; run `:build-logic:e2eTest` and
   `:build-logic:nonfunctionalTest`.
5. Do the §9.1 deliberate failures. This completes stage U4b.
6. Run M3 to M6 and M8 to M10 against the finished change set (M3, M4 and M8 after the change-set commit, §11);
   fill the gating record into the pull request's description.

Follow-ups left for later:

- **First local run and first pull-request run:** replace the timings of §9.2 and the heap settings of §10 with the
  measured values (T8).
- **G2:** M7; a page-level assertion in `DokkaSourceSetGuardTest` once a declaration exists (conditioned on a
  non-empty dump); the dump contents become non-empty, and `AbiGuardTest`'s empty-dump positive control is
  updated in that change.
- **Each wrapper or plugin bump:** M6 and a read of the message-fragment constants (§10).
- **First uat-set test (first public authoring API):** that stage settles whether `check` runs `testing.uat`.
- **If A6 fails:** the trimming levers in §10.
- **Adding a module** (§8.3 of the architecture): `RepositoryContractTest` fails until `include(...)` and the
  dumps exist; `BomCoverageGuardTest` and `PublishedMetadataTest` until the BOM lists the module.

## 14. Documentation impact

Documentation levels as R-11 defines them: level 1 inline (line comments and KDoc), level 2 the Dokka API
reference, level 3 plan documents, READMEs, CHANGELOGs and `CONTRIBUTING.md`, level 4 boards.

- **Level 1 (touched).** This unit writes only level-1 documentation:
  - KDoc on the three support classes `RealBuildWorkspace`, `ConsumerFixture` and `ModuleMetadata` (§6.3):
    they are reusable helpers, so each type and each public function states its contract and its `@throws`.
  - A class-level KDoc on each test class naming its set and what it guards (§6.4); test methods carry no
    KDoc, only line comments where the logic is not obvious (a negative control, the positional
    `isBuildOutput` rule, a message fragment constant).
  - The line comments of the §6.1 block in `build-logic/build.gradle.kts` and of the two probes (§6.2).
- **Level 2 (none).** Test code is not in the API reference: the test source set is not documented and the support
  classes are `internal`.
- **Level 3 (touched, by U6).** `CONTRIBUTING.md` documents from this unit: the four test tasks and the
  single-class command, the gating set's pre-commit run and its record template, the M1 to M10 table, where the
  nested workspaces live, and the `-Pspartangraphics.testkitRoot` lever (§7.5, U6). No `README.md` change comes from
  this unit (U6 owns the README and the `CHANGELOG.md` entry under `## [Unreleased]`). This plan is itself a level-3
  document.
- **Level 4 (none).** The board is generated; this unit writes nothing there.

## 15. Considerations

None. The open measurements are assumptions (§3) with fallbacks.

`VerifyBomCoverageTest` is a class of the integration set (§6.4). What it checks is the `VerifyBomCoverage` task's
reading of the module scripts from disk, a failed read included: an exchange with the file system, which is the
integration set's subject under the organisation's testing rule (R-12), while the component set mocks every
external call. The task's decision logic is covered without files by `BomCoverageProblemsTest` (deterministic),
which runs in `:build-logic:test` and so in every pre-commit run. The class runs in `:build-logic:integrationTest`,
which the `build-logic (TestKit)` job runs on every pull request that changes code and the pre-commit run adds after
a change to `build-logic/` (§8). The component set keeps the three classes whose subjects are in memory:
`ConfigureTestSetsTest` and `VerifyDokkaSourceSetsTest` configure in-memory Gradle objects in a `ProjectBuilder`
project, and `CatalogTest` uses mocks only.
