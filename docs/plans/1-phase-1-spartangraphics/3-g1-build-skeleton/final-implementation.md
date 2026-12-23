# G1 build skeleton: as built

The as-built record of
[SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3), "G1: Build
skeleton": what was built, every deviation from the plans in this folder, the acceptance against
[`architecture.md`](architecture.md) §1 and the measurements behind it. What the change does to its surroundings, the
outcome of the plans' assumptions, the follow-ups and the known gaps are in [`consequences.md`](consequences.md).

- **Status:** stages U1 to U6 are built and on `main`. U7 is applied: the repository settings before the merge, the
  protection of `main` after it (§4.5).
- **Branch and commits:** `feature/3-g1-build-skeleton`, cut from `main` at `6c71ecb`. The code-landing commit is
  `4915039`: the skeleton, `3e134bd`, with a merge of `main` at `d90f9e4`, which changes no file of the build. After it
  36 files change in their comments and KDoc, their import groups and their wrapping, and three lines of code change:
  the two `failOnWarning` settings (U1, U2) and the order of the heavy test suites (U4a), all in §2. The three
  repository documents change with them (U6).
- **The merge:** pull request [#14](https://github.com/SpartanLaboratories/SpartanGraphics/pull/14), merged on
  2026-12-23 as `15d77ee`. What the runs on GitHub and the settings around the merge showed (§4.4, §4.5) reaches this
  record through the pull request that follows it.
- **Host of the measurements:** Windows 11, the JDK 21 toolchain and the Gradle 9.9.4 wrapper, on 2026-12-22 unless a
  measurement gives another date.
- **Versions moved:** none. `version=0.1.0-SNAPSHOT` stays, and nothing is released.

---

## 1. What was built

The files of stages U1 to U6 are those [`consequences.md`](consequences.md#31-files) §3.1 lists. Each holds what its
plan gives, with the deviations of §2.

Beside them, `docs/dashboards/` holds the first dashboards of the repository's systems, and `README.md` points to them.

**The build.** `./gradlew build` is green with no Kotlin file in either library module, and
`./gradlew :dokkaGeneratePublicationHtml javadocJars` builds the aggregate site and the four javadoc jars with no Dokka
warning (§4.1). A Dokka warning fails the documentation build: `failOnWarning` is set on the root aggregate and on
every library module (§2, U1 and U2).

**The tests of the build logic.** 115 tests in 17 classes. `:build-logic:test` runs the component and deterministic
sets, 43 tests. The three heavy tasks run the other sets, nine of their eleven classes against a copy of the real
build, and start the 37 nested Gradle builds `plan-build-logic-tests.md` §9.2 counts; the methods of §2 start none of
their own.

| Set | Task | Classes, with their tests | Tests |
| --- | --- | --- | --- |
| component | `:build-logic:test` | `CatalogTest` 6, `ConfigureTestSetsTest` 4, `VerifyDokkaSourceSetsTest` 2 | 12 |
| deterministic | `:build-logic:test` | `BomCoverageProblemsTest` 18, `KotlinFloorTest` 4, `TestSetsTest` 9 | 31 |
| integration | `:build-logic:integrationTest` | `AbiGuardTest` 9, `BomCoverageGuardTest` 3, `CompilerContractTest` 3, `DokkaSourceSetGuardTest` 8, `ExplicitApiTest` 3, `PublishedMetadataTest` 10, `RepositoryContractTest` 15, `TestSetFilterTest` 5, `VerifyBomCoverageTest` 5 | 61 |
| e2e | `:build-logic:e2eTest` | `CompositeConsumerFloorTest` 6 | 6 |
| nonfunctional | `:build-logic:nonfunctionalTest` | `ConfigurationCacheTest` 5 | 5 |

**The hoist's negative controls.** The root `plugins {}` block puts the Kotlin, Dokka and vanniktech plugins in one
classloader. Four runs against a copy of the real build guard it, and M1 measured the same two failures on the real
working tree (§4.3):

- `DokkaSourceSetGuardTest` D3 removes the root script's two `apply false` Kotlin aliases and runs
  `:graphics-core:verifyDokkaSourceSets`. Configuration fails where the `graphics-core` script applies
  `spartangraphics.kmp-library`: vanniktech's `MavenPublishBasePlugin` is "not able to access Kotlin plugin classes".
  No task of the module runs, and Dokka prints no warning.
- D4 removes those two aliases and the vanniktech one and runs the `verifyDokkaSourceSets` task of both library
  modules with `--continue`. Dokka prints `warning: Dokka could not load KotlinBasePlugin in project` for each module,
  and each guard fails with `Dokka has no source set to document in <module>`.
- `ConfigurationCacheTest` G3 and G4 make D4's change to the copy, delete its configuration cache and run
  `:graphics-core:verifyDokkaSourceSets --configuration-cache` twice. G3 stores an entry, prints Dokka's warning for
  `:graphics-core` and fails. G4 reuses the entry, so configuration does not run and Dokka prints nothing, and the
  guard fails again.

---

## 2. Deviations

### All stages

Two. The first is in layout only. Every built file is wrapped at the 120 columns `.editorconfig` sets
(`max_line_length` under `[*]`); where a plan block gives a file lines longer than that, the built file wraps them.
Kotlin follows the official code style: call arguments and parameters one per line with a trailing comma, long call
chains broken before a `.`, string concatenations broken at `+`, and comments and KDoc wrapped at word boundaries, with
a trailing comment moved onto its own line above the code it describes; the TOML catalog wraps only a comment. Every
joined string and value is the one the plan gives. Lines are left longer only where a wrap would change a value or
cannot be made: the generated wrapper scripts `gradlew` and `gradlew.bat`, the `resolved` URLs of the Yarn lock the
build writes, Markdown table rows in the module READMEs, two lines of the build scripts `ConsumerFixture` writes, and
the probe line in `compiler-options.probe` that prints the toolchain contract.

The second is in the comments and KDoc of 36 files: the root and module build scripts, `build-logic/build.gradle.kts`,
the three convention scripts, the seven helper files, the 17 test classes, the support classes `ConsumerFixture`,
`ModuleMetadata` and `RealBuildWorkspace`, and `.github/workflows/ci.yml`. The file blocks of the plans
(`plan-build-definition.md` §3, `plan-build-logic-conventions.md` §5, `plan-modules-and-bom.md` §5,
`plan-build-logic-tests.md` §6 and `plan-ci-and-release.md` §5.1) give these comments in an earlier form. The built
ones follow the organisation's documentation levels (R-11, level 1). KDoc states each contract, with `@param`,
`@return` and `@throws`, and no longer explains how the code works: such a reason stands in a line comment beside the
code, or is gone where the code needs none. Each module's build script, and `build-logic/build.gradle.kts`, opens with
a comment that says what it builds. Imports stand in the organisation's import groups, each inside `//region` markers,
and `build-logic/build.gradle.kts` keeps its parts in regions as well. Regular expressions carry `//language=RegExp`
hints, and the build scripts the tests hold as strings carry `//language=kotlin`. Where a stage below says that its
files hold the content their plan gives, that holds for their code and no longer for their comments.

### U1 Build definition

One. The `dokka {}` block of the root `build.gradle.kts` sets
`dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md`
§3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka
configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning
and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's
KDoc fails through the module's own setting (U2), as §4.2 measures. The research left `failOnWarning` at its default
`false` for G1, whose modules have nothing to document yet
([`dokka-multi-module.md` §8](research/dokka-multi-module.md#8-gaps)).

The Gradle wrapper, `settings.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`, `.gitignore`,
`.gitattributes`, `.editorconfig` and the rest of the root `build.gradle.kts` hold the content
`plan-build-definition.md` §3 gives them.

### U2 Convention layer and build helpers

One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every
library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both
of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves
`failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a
broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its
`dokkaGenerateModuleHtml` (§4.2). No module declares anything in G1, so the setting changes no outcome of the build
yet: Dokka prints no warning (§4.1).

`build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts`, the three convention scripts, the seven helper files
under `com.spartanlabs.graphics.build` (`Docs.kt` but for that line) and the
`pluginManagement { includeBuild("build-logic") }` block at the top of `settings.gradle.kts` hold the content
`plan-build-logic-conventions.md` §5 gives them; the code compiled as written.

### U3 Modules and the BOM

None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the
root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the
three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.

One fact differs from what the plan expects of the tools:

- **Dokka's source sets in `graphics-core`** (§7.1, C10). `verifyDokkaSourceSets` documents `commonMain`, `jsMain`,
  `jvmMain` and `webMain`: the Kotlin Gradle plugin's default hierarchy adds the shared `webMain` source set above
  `jsMain`. C10 names the first three, as the research expected them (`dokka-multi-module.md`
  [§6.6](research/dokka-multi-module.md#66-what-the-implementation-must-run-the-wiring-was-not-executed), step 1);
  `graphics-desktop` documents `main`, as expected.

### U4a Build-logic tests: in-process tests and test wiring

Four. The first two are in `build-logic/build.gradle.kts` (`plan-build-logic-tests.md` §6.1). The test wiring block is
appended after the `plugin(...)` helper as §6.1 gives it, except for the heavy test tasks' timeout: the file opens with
`import java.time.Duration` and the block sets `timeout.set(Duration.ofMinutes(30))`. §6.1 asks for no import and the
fully qualified `java.time.Duration`, but in a build script with the `java` plugin applied, `java` resolves to the
`java` extension accessor, so `java.time.Duration` does not compile ("Unresolved reference 'time' on receiver of type
'JavaPluginExtension'"). The import uses only the JDK, so the block still uses only Gradle API that exists in Gradle
9.0.0, and it declares no top-level name.

The second is the order of the heavy suites. The test wiring ends with
`tasks.named("e2eTest") { mustRunAfter("integrationTest") }` and
`tasks.named("nonfunctionalTest") { mustRunAfter("integrationTest", "e2eTest") }`, and the comment above the two lines
says why. §6.1 orders `nonfunctionalTest` after `e2eTest` alone, and §5.1 describes the three tasks as one chain, each
ordered after the one before it, as the research sketched the wiring
([`testing-build-logic.md` §6.4](research/testing-build-logic.md#64-build-logicbuildgradlekts-test-wiring)). An order
through a task that is not in the run does not hold, and this repository runs tasks in parallel
(`org.gradle.parallel=true` beside `org.gradle.configuration-cache=true` in `gradle.properties`). With §6.1's line,
`:build-logic:integrationTest` and `:build-logic:nonfunctionalTest` each pass alone, but run together without
`e2eTest` nothing orders them, and they ran at the same time on the one shared copy of the build. Two such runs failed,
the first in `integrationTest` with 9 failing tests and the second in `nonfunctionalTest` with 3, each failure showing
the other suite's changes to the copy. With the built line the same run passed twice. The commands `CONTRIBUTING.md`
documents run the three heavy tasks together or `integrationTest` alone, and the TestKit job of `ci.yml` runs all
three, so neither line changes their outcome.

The third is in `BomCoverageProblemsTest` (§6.7), which holds six methods and four assertions beyond those the plan
gives it. Two of the methods follow `a block comment opener inside a line comment hides no code`. Each passes one
unlisted module, `extra`, with both lists empty, and requires exactly one problem, naming `extra` and `jvmModules`:

- `a line comment opener inside a block comment hides no code`: the script holds a `/* */` block with `//` inside it,
  the `spartangraphics.jvm-library` id, then another `/* */` block. Were line comments stripped before block comments,
  the first block would lose its `*/` and the id would be stripped with it.
- `a url in a string hides no code`: the script holds a string with `https://` in it and the id on the same line. A
  line comment opens only at a line start or after whitespace, so the id is code.

The other four methods pin more of what the function's KDoc promises:

- `problems come by module name, directory side first`, the class's last method: two unlisted multiplatform modules,
  `zeta` and `beta`, and two listed names with no directory, `yak` and `ant`, each pair given out of name order. The
  first quoted names of the problems are `beta`, `zeta`, `ant` and `yak`, in that order.
- `an unlisted module applying both library ids is reported once`: with both lists empty, a script applying both ids
  gives the one problem that names `'both'` and `exactly one library convention`, and no missing-module problem beside
  it.
- `a jvm module listed in the kmp list is reported once`: exactly one problem, naming `'desktop'`, `kmpModules` and
  `move it to the other list`. The plan's wrong-kind method covers the other direction only.
- `a convention id at the end of a longer id does not classify a script`: `x.spartangraphics.kmp-library` is another
  id, so an unlisted module applying it is no problem.

Two of the assertions cover the repair a message gives: `a listed module with no directory is reported once` also
requires `remove it or create the module`, and `a module listed under the wrong kind is reported once` also requires
`move it to the other list`. The other two require the module's name with its quotes: `'android'` in
`an unknown library convention id is reported with the new-kind repair` and `'both'` in
`a module applying both library ids is reported once`. The bare words also stand elsewhere in those two messages, in
`spartangraphics.android-library` and in "applies both".

The fourth is in `CatalogTest` and `ConfigureTestSetsTest` (§6.8).
`kotlinFloor with an invalid floor fails naming the catalog key` and
`an unknown set fails with a message naming the property` also require the exception to have a cause, which the KDoc of
`kotlinFloor` and of `configureTestSets` promises.

`BomCoverageProblemsTest` holds 18 methods where §9.2 counts 12, so the deterministic set holds 31 (§9.2: 25) and
`:build-logic:test` runs 43 (37). With the three methods the integration set gains (U4b), the whole suite holds 115
(106), in the same 17 classes; the counts of the component, e2e and nonfunctional sets are those of §9.2.

The other three classes of the component and deterministic sets, `VerifyDokkaSourceSetsTest`, `TestSetsTest` and
`KotlinFloorTest`, hold the methods and assertions the plan gives them (§6.7 and §6.8), and all six run in
`:build-logic:test`.

### U4b Build-logic tests: TestKit suites

Seven. The first is in `ConfigurationCacheTest` (`plan-build-logic-tests.md` §6.6). Before G1, and inside the mutation
before G3, the class deletes the copy's configuration cache with `deleteOutput(".gradle/configuration-cache")`. §6.6
lists this step under G5 only. The cache is build output, so it survives syncs and restores, and on a second run of the
class on the same copy G1 and G3 would reuse the entries the first run stored: G1 would print
`Reusing configuration cache.` instead of `Configuration cache entry stored`, G3 would print no Dokka warning, and the
class would fail. The two methods that require a run without problems also refuse the text `problem was found`, where
§6.6 names `problems were found` and `Configuration cache problems`: when problems only warn, Gradle reports a single
one as `1 problem was found` and prints neither of the other texts.

The second is in `CompositeConsumerFloorTest` (§6.5) and `ConsumerFixture` (§6.3). The consumer compiles against a class
of the library: C1 runs inside `mutating`, which first writes `graphics-desktop/src/main/kotlin/Probe.kt` with
`public class Probe`, and the consumer's `Consumer.kt` is `fun main() = println(Probe())` where §6.3 gives
`println("consumer")`. The modules declare nothing yet, so without the probe the Kotlin 2.1.20 compiler would read no
Kotlin metadata of the library, and a library compiled above the floor would pass. The first paragraph of the
`ConsumerFixture` KDoc has one more sentence, which says that the consumer compiles only while the workspace holds the
probe. C2 to C4 never compile the consumer and are as planned. `the stdlib resolves to the floor` requires a line of the
`dependencyInsight` section to end with `org.jetbrains.kotlin:kotlin-stdlib:2.2.0`; §6.5 asks only that the section
contain that text. The text also stands in `org.jetbrains.kotlin:kotlin-stdlib:2.2.0 -> 2.2.21`, the line Gradle prints
when a newer version overrides the floor, and the line end rules that out.

The third is in `TestSetFilterTest` (§6.4). `with no set selected every set runs on both targets` and
`the component set runs only the component package` also require a result file of `ProbeJvmComponentTest` in
`graphics-core`. It is the one probe of that module written against JUnit 5; without `useJUnitPlatform()` in the
multiplatform convention the `kotlin.test` probes still run and only this one does not.

The fourth is in `DokkaSourceSetGuardTest` (§6.4), which holds one more method,
`the javadoc jars are built from the html publication, not the dokkaGenerate lifecycle task`. For `:graphics-core` in
D2 and `:graphics-desktop` in D5 it requires the line `<module>:dokkaGeneratePublicationHtml SKIPPED` and refuses the
line `<module>:dokkaGenerate SKIPPED`: the lifecycle task has no outputs, so a javadoc jar built from it would be
empty. The class KDoc names the Dokka task the javadoc jars are built from among what the class guards.

The fifth is in `RepositoryContractTest` (§6.4), which holds two more methods and a wider rename check:

- `gitignore keeps the wrapper jar and the package directories named build` requires each of three negations in
  `.gitignore` below the last line of the rule it negates: `!gradle/wrapper/gradle-wrapper.jar` below `*.jar`, and
  `!**/src/main/**/build/` and `!**/src/test/**/build/` below `build/`. The class KDoc names these exceptions.
- `settings renames no project` also refuses `findProject(...)`, and a `?` or `!!` before the dot; §6.4 names
  `project(...)` alone. Its message names both calls.
- `the rename check detects every form of a project rename` is the negative control of that pattern: it matches a name
  and a directory set through `project(...)`, `findProject(...)?` and `findProject(...)!!`, and matches neither an
  `include(...)` nor `rootProject.name`.

The sixth is in the procedure of M6 (§8), the deprecation check. It ran as
`./gradlew build --warning-mode all --no-configuration-cache --rerun-tasks`, where §8 gives
`./gradlew build --warning-mode all -Dorg.gradle.deprecation.trace=true`. With the configuration cache on
(`gradle.properties`), §8's command reuses a stored entry, so no build script is configured, and tasks that are up to
date do not run: such a run prints nothing either would raise. The trace property only adds a stack trace to each
deprecation printed. The run printed none (§4.3).

The seventh is in where the outcomes of the manual checks are kept (§8). §8 has them recorded in the pull request's
description and says that no file of the repository records them; §4.3 of this record holds them, since the
acceptance of §3 rests on them.

`DokkaSourceSetGuardTest` holds 8 methods where §9.2 counts 7 and `RepositoryContractTest` 15 where it counts 13, so
the integration set holds 61 (§9.2: 58); U4a gives the total of the suite.

The probes (§6.2), the support classes `RealBuildWorkspace` and `ModuleMetadata` (§6.3) and the other six
integration-set classes (§6.4: `AbiGuardTest`, `BomCoverageGuardTest`, `CompilerContractTest`, `ExplicitApiTest`,
`PublishedMetadataTest` and `VerifyBomCoverageTest`) hold the content the plan gives them, and the classes named above
otherwise do; the hoist's negative controls D3 and D4 of `DokkaSourceSetGuardTest` and G3 and G4 of
`ConfigurationCacheTest` are those of §6.4 and §6.6 (§1). Assumptions T1 (`groovy.json.JsonSlurper`) and T2
(`org.slf4j.LoggerFactory`) hold: both are on the test classpath through `gradleApi()`.

Two facts differ from what the plan expects of the tools:

- **The line ends of the empty dumps** (§8, M8). Git shows a file that holds no line end as `i/none w/none`, so the
  three dumps, at 0 bytes, show that, where M8 expects `i/lf w/lf` of them as of `gradlew`. `.gitattributes` gives
  them `eol=lf`, so their first line will be stored and checked out with LF.
- **The Java 17 consumer of `CompositeConsumerFloorTest`** (§6.5, C2). Gradle 9.0.0 fails while it determines the
  dependencies of `:compileKotlin` (`Could not determine the dependencies of task ':compileKotlin'`, then the variant
  mismatch naming Java 21 and Java 17), so the task never runs and has no outcome in the result. The method asserts
  that the failure names task `:compileKotlin` and that the task has no outcome.

### U5 CI workflow

One, in a check; none in the files. `.github/workflows/ci.yml` holds the content `plan-ci-and-release.md` §5.1 gives
it, and the repository has no release workflow (§5.2).

§7.1 item 2 runs the three Gradle command lines of `ci.yml` as dry runs, to show that their task names resolve. Their
tasks ran for real instead: `build`, `:dokkaGeneratePublicationHtml`, `javadocJars` and the three heavy test tasks in
the runs of §4.1, and `:build-logic:check` and `assemble testClasses jvmTestClasses jsTestClasses` in the clone of M8
(§4.3). A real run resolves the same names and also runs the tasks.

### U6 Repository documents

Three. The first is in layout only, under the 120-column rule of "All stages". `README.md`, `CONTRIBUTING.md` and
`CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation,
with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split
across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the "Build
and test" block continues on a second comment line, which opens with its own `#` aligned under the first, and the
comment that closes the Maven XML block continues on a second line inside the same `<!-- -->`.

Lines left longer than 120 columns, beyond those "All stages" lists:

- the Markdown table rows of `README.md` and `CONTRIBUTING.md`;
- the CI badge line of `README.md`, a single inline image link that a line break would break;
- the four `gh api` command lines under "Later changes" in `CONTRIBUTING.md`, one line each, so that like every
  command of `plan-main-protection.md` (§5.3) each stays valid in Git Bash and in PowerShell, where a `\` continuation
  is not.

The second is in what the documents say:

- `README.md` (§5.1) and `CONTRIBUTING.md` (§5.2) put every `-PtestSet` argument that names more than one set in
  quotes, and `CONTRIBUTING.md` says why below its command table: Windows PowerShell breaks an unquoted `-P` argument
  that has a comma or a dot in it, and with the comma the command stops before Gradle starts. The quotes work in Git
  Bash as well.
- `CONTRIBUTING.md` (§5.2), in the command table of "Running the build and tests":
  - the rows of `:dokkaGeneratePublicationHtml` and `javadocJars` also say that a Dokka warning fails the command, the
    first with a KDoc link to a name that does not exist as its example, which follows from the `failOnWarning`
    settings of U1 and U2;
  - the row of `:build-logic:check` names the component and deterministic sets alone, where §5.2 calls them
    `build-logic`'s in-process tests: two classes of the integration set, `RepositoryContractTest` and
    `VerifyBomCoverageTest`, start no nested build either;
  - the row of the heavy suites also says that on Windows a deep checkout path can take the nested builds over the path
    length limit, and that `-Pspartangraphics.testkitRoot=<short absolute path>` moves their workspaces and the TestKit
    home from `build-logic/build/testkit/`. `plan-build-logic-tests.md` §14 asks `CONTRIBUTING.md` for this property
    and that folder, and §5.2 gives neither.
- `CONTRIBUTING.md` (§5.2), in the table of the CI jobs: the row of `Build (windows-latest)` says that the job runs
  every test of the modules that opens no GL context, and of `build-logic`'s tests the component and deterministic
  sets. §5.2 says that it runs every test that opens no GL context, but the heavy suites run in the
  `build-logic (TestKit)` job.
- `CHANGELOG.md` (§5.3): the Dokka entry under `## [Unreleased]` also says that a Dokka warning, such as a KDoc link to
  a name that does not exist, fails the documentation build.

The third came after the merge: `CONTRIBUTING.md`, "CI and branch protection", names three required checks instead of
four and says why `Compile (macos-latest)` is not one (U7). §5.2 of the plan is brought to the same text.

### U7 Repository settings and protection

Six. The payloads, the order of the writes and every read-back are otherwise those of `plan-main-protection.md` §6.

- **Three required checks instead of four.** `Compile (macos-latest)` runs on every pull request that changes code and
  is not required. In the first three runs GitHub had a macOS machine once, after a wait of 10 minutes, and cancelled
  the job twice after 15 minutes without a machine. Other repositories report the same since about late October 2026
  ([1](https://github.com/orgs/community/discussions/211885), [2](https://github.com/orgs/community/discussions/212069),
  [3](https://github.com/orgs/community/discussions/214701)). As a required check it would block every pull request that
  changes code until a machine is free, and today it compiles the same tasks as `Compile (ubuntu-latest)`. The payload
  of Procedure 2 is the planned one without that entry, and the plans of this folder are brought to three checks.
- **The protection followed a run on `main` that was not green as a whole** (§6.4, §6.5). Its one job without a success
  was `Compile (macos-latest)`, for lack of a machine; the three required checks were green.
- **The subject and the body of the merge commit** (§6.3). GitHub adds the pull request's number to the title,
  `build: add the G1 build skeleton (#14)`, and wraps the body at 72 columns, which splits the rows of its tables over
  several lines. The text is otherwise the description's; the tables read well on the pull request itself.
- **The proof pull request changes more than this record** (§6.6): the documents and the comments of `ci.yml` that named
  four required checks. A change of `ci.yml` counts as a change of code, so all its jobs run. The skip of a
  documentation-only pull request (`plan-ci-and-release.md` §7.1 item 9) is therefore not shown by it.
- **GitHub refused the direct push for the checks alone** (§6.6, P3). The plan expected a line that says changes must be
  made through a pull request as well. The answer names only the required checks (§4.5), so the test shows that they
  bind on a direct push, and does not show the pull-request rule by itself. That rule is read back as set.
- **Where the outcomes are** (§6.7). The first runs, the settings before and after, and the check names are in the
  description of pull request #14. This record has them in §4.4 and §4.5, added after the merge and not before it.

---

## 3. Acceptance

The requirements of [`architecture.md`](architecture.md) §1, each with its outcome on this host and, where it
reads them, in the runs on GitHub (§4.4) and the settings of U7 (§4.5).

| Requirement | Outcome |
| --- | --- |
| R1, the three projects | Met. `./gradlew build` is green, and neither library module holds a Kotlin file (§4.1). |
| R2, identity and substitution | Met. A consumer's `includeBuild` substitutes `io.github.spartanlaboratories:graphics-desktop`, and with it `graphics-core` and `graphics-bom`, by projects of the included build, with no substitution rule: `CompositeConsumerFloorTest`, and the game client in M3 and M4 (§4.3). |
| R3, one version | Met. `version=0.1.0-SNAPSHOT` is set in `gradle.properties` and in no build script; `PublishedMetadataTest` reads it there and requires every constraint of the BOM at it. |
| R4, nothing of later stages | Met. No dependency, plugin or module brings LWJGL, GeneralTools, kotlinx.coroutines or `graphics-gl`. Outside `docs/`, LWJGL, GeneralTools and `graphics-gl` are named only in prose: the READMEs of the two library modules, the CHANGELOG and the published description of `graphics-desktop`; kotlinx.coroutines is not named. |
| R5, the wrapper | Met. The build runs on Gradle 9.9.4, B1, B4 and B5 hold (§4.3), and every job of CI that builds validates the wrapper (§4.4). |
| R6, the catalog and `build-logic` | Met. Every version, library and plugin entry of `gradle/libs.versions.toml` is used. The one plugin or library version the build names outside it is the foojay resolver's in `settings.gradle.kts`, since settings plugins cannot read a catalog; the consumer that `CompositeConsumerFloorTest` writes names its own floor versions. The root classpath carries the catalog's plugin versions (B6), and `build-logic` holds the three convention plugins. |
| R7, the floor | Met. `PublishedMetadataTest` requires `org.gradle.jvm.version` 21 and `kotlin-stdlib` `requires 2.2.0` on every JVM variant of both library modules; `CompilerContractTest` requires the 2.2 language and API versions on every compile task and JVM 21 bytecode from a 21 toolchain. |
| R8, the composite floor | Met. `CONTRIBUTING.md` states Gradle 9.0.0 under "Floor", `CompositeConsumerFloorTest` builds a Kotlin 2.1.20 consumer on Gradle 9.0.0 that includes a copy of this build, and `build-logic` assembles on Gradle 9.0.0 (M2). |
| R9, the public-API guard | Met. `ExplicitApiTest` fails a declaration with no visibility modifier in both library modules. `AbiGuardTest` finds the ABI check of both under `check`, and none of the BOM; it fails an unrecorded public declaration and accepts a dump with CRLF line ends. The three dumps are committed at 0 bytes (C2), and the BOM has no `api` directory (`RepositoryContractTest`). In a clone with `core.autocrlf=true`, `updateKotlinAbi check` leaves the tree clean (M8). |
| R10, Dokka | Met. The javadoc jars are built from `dokkaGeneratePublicationHtml`; a module with no source passes the guard, and a module whose Dokka cannot see the Kotlin plugin fails it (`DokkaSourceSetGuardTest`, `ConfigurationCacheTest`); the root aggregates one site with Dokka's default theme and the footer (M9). No GitHub Pages site exists. CI builds the site and uploads it as `api-docs-html` (§4.4). |
| R11, the test sets | Met. `-PtestSet` takes the six set names and filters every test task, and with no set selected every set runs (`TestSetsTest`, `ConfigureTestSetsTest`, `TestSetFilterTest`); no source set holds a `testing.gating` package (`RepositoryContractTest`). The conventions declare the test dependencies, so the probes run with none added (T10). |
| R12, the tested build logic | Met. 115 tests in the five sets (§1). No test task of `build-logic` is loaded from the build cache: in the clone of M8, which shared the local build cache, 19 tasks were loaded from it, none of them a test task, and `:build-logic:test` ran. |
| R13, publishing | Met for G1. `spartangraphics.publishing` applies vanniktech 0.37.0 (B6), the `graphics-desktop` POM names `graphics-core-jvm` and imports the BOM (`PublishedMetadataTest`), `ci.yml` publishes nothing, and the version does not move. The first release is G7's. |
| R14, CI | Met, with one observation open. GitHub parses `ci.yml` and runs its five jobs under the planned names, each within its time limit when it has a machine (§4.4); items 2 and 12 of `plan-ci-and-release.md` §7.1 hold (§4.3). Item 9, the four jobs skipped on a documentation-only pull request, is seen on the first such pull request; the detection's own script gives the right answer for it (item 12). |
| R15, the protection and the settings | Met, with three required checks (§2, U7). Every setting and every field of the protection reads back from GitHub as written (§4.5). |
| R16, the repository files | Met. The files of U1, U3 and U6 exist, and no `.aiassistant/`, `dependabot.yml` or `CODEOWNERS` is in the tree. |

---

## 4. Measurements

### 4.1 The build and the tests

From 18:48Z to 18:53Z, on the final text, one run after the other:

- `./gradlew build --rerun-tasks`: green in 10 s, 37 tasks executed;
- `./gradlew :dokkaGeneratePublicationHtml javadocJars --rerun-tasks`: green in 14 s, 24 tasks executed, with no Dokka
  warning;
- the four test tasks, `:build-logic:test`, `:build-logic:integrationTest`, `:build-logic:e2eTest` and
  `:build-logic:nonfunctionalTest`, in one run with `--rerun-tasks --continue`: green in 4 min 8 s, 115 tests, none
  failed or skipped.

None of the three runs printed a deprecation. On the code-landing commit `4915039` the same 115 tests passed from
17:00:24Z to 17:05:20Z, the heavy tasks in 4 min 51 s.

47 deliberate breaks were each seen to turn their test red for their reason, and then restored: the 24 rows of
`plan-build-logic-tests.md` §9.1, and 23 for the methods and assertions the deviations of U4a and U4b add.

### 4.2 The Dokka warning setting

In a copy of the build outside the checkout, with a KDoc link to a name that does not exist in a class of
`graphics-desktop`, each case run as `:graphics-desktop:dokkaGeneratePublicationHtml` and as the aggregate
`:dokkaGeneratePublicationHtml`:

| `failOnWarning` set on | KDoc link | Module task | Aggregate run |
| --- | --- | --- | --- |
| the module only | broken | fails, `warningCount=2` | fails in `:graphics-desktop:dokkaGenerateModuleHtml`, `warningCount=2` |
| the root only | broken | passes | passes |
| neither | broken | passes | passes |
| both, as built | valid | passes | passes |

### 4.3 The manual checks

| Check | Procedure | Outcome |
| --- | --- | --- |
| M1 (a), the hoist without the Kotlin aliases | On the working tree, the root script's two `apply false` Kotlin aliases deleted, then `./gradlew :graphics-core:verifyDokkaSourceSets :graphics-desktop:verifyDokkaSourceSets --no-configuration-cache`; the file restored and compared byte for byte | Fails at `graphics-core/build.gradle.kts` line 1, "An exception occurred applying plugin request [id: 'spartangraphics.kmp-library']", then "Failed to apply plugin class 'com.vanniktech.maven.publish.MavenPublishBasePlugin'", whose message says the Kotlin plugin was detected but its classes could not be accessed; no Dokka warning |
| M1 (b), without the Kotlin and vanniktech aliases | The same with the vanniktech alias deleted too, and `--continue` | `warning: Dokka could not load KotlinBasePlugin in project ':graphics-core'`, and the same for `':graphics-desktop'`; both guards fail with "Dokka has no source set to document in :graphics-core, so its site and javadoc jar would be empty", and the same for `:graphics-desktop` |
| M2, `build-logic` on Gradle 9.0.0 | In a copy outside the checkout, the wrapper set to 9.0.0 with its checksum, then `./gradlew -p build-logic assemble` | Green in 46 s |
| M3, the game client on its own wrapper | A copy of the game client (`GameGraphics`, from MyGameClient: Gradle 9.0.0, `kotlin("jvm")` 2.1.20) beside the checkout, with `includeBuild("../SpartanGraphics")` and a dependency on `graphics-desktop`: `./gradlew clean build`, then `dependencyInsight --dependency graphics-core --configuration compileClasspath` | Builds, with no deprecation; `project :SpartanGraphics:graphics-core (by constraint)` is selected through the platform `project :SpartanGraphics:graphics-bom` |
| M4, the same copy on this build's wrapper | The copy's wrapper replaced by this build's | Builds, with the same selection. Gradle 9.9.4 prints 22 deprecations, none with a frame from this repository: 8 for the multi-string dependency notation of the client's own `build.gradle.kts` (lines 43 to 51) and 2 for a Usage attribute with a legacy value from its Kotlin Gradle plugin 2.1.20, both to fail in Gradle 10, and 12 for `Configuration.setVisible(boolean)` from the same plugin, to be removed in Gradle 11 |
| M5, Isolated Projects | `./gradlew build --isolated-projects` | Fails with one problem, from the Kotlin Gradle plugin's `js` target (KT-80311): "Plugin class 'org.jetbrains.kotlin.gradle.targets.js.npm.NpmResolverPlugin': Project ':graphics-core' cannot access 'Project.plugins' functionality on another project ':'". Gradle reports it at line 1 of `graphics-core/build.gradle.kts`, where the script applies `spartangraphics.kmp-library` and with it the Kotlin plugin. It is the only problem, and the class that raises it is the Kotlin plugin's, not code of this repository |
| M6, deprecations | `./gradlew build --warning-mode all --no-configuration-cache --rerun-tasks` (§2, U4b) | 37 tasks executed; no deprecation and no `Ignoring <n> plugin descriptor(s)` message |
| M8, `core.autocrlf=true` | `git -c core.autocrlf=true clone --branch feature/3-g1-build-skeleton` of `4915039`, then every command the three repository documents gave at that commit, `updateKotlinAbi check` first | `git status` is clean after each command. `git ls-files --eol`, read in the working tree of this checkout, where Git's system configuration also sets `core.autocrlf=true`: `gradlew` is `i/lf w/lf`, and the three dumps, at 0 bytes, hold no line end (`i/none w/none`). `assemble testClasses jvmTestClasses jsTestClasses` runs `kotlinKotlinNpmCachesSetup`, and neither `kotlinNodeJsSetup` nor `kotlinNpmInstall` |
| M9, the site | `build/dokka/html/index.html` opened in a browser | As intended (2026-12-22, 02:15Z), on the build as it stood with Gradle 9.9.2 and Dokka 2.3.0 |
| M10 and B12, the IDE import | The repository, then the copy of the game client from M3 (on Gradle 9.0.0, with a clone of `4915039` included), imported into IntelliJ IDEA 2026.2.3 | Clean (2026-12-23, 01:46Z and 01:52Z), with Gradle 9.9.4 and Dokka 2.3.1 in the repository: both syncs finish without an error; the `libs` accessors resolve in the root script and in `build-logic`; no import is red in the `build-logic` files opened, two of its main and two of its test sources; EditorConfig support is on. The client's import lists both builds, `GameGraphics` and `SpartanGraphics` |
| B1, B4, B5 | The wrapper jar's checksum; the published `-bin` checksum; a third `wrapper` run | `621008af…daf8`; equal to `distributionSha256Sum`, `b2e94884…9f9b`; no file changes |
| B2, B3, B14, D7 | `git ls-files -s` and `git ls-files --eol` on the committed tree | `gradlew` is `100755`, `i/lf w/lf`; `gradlew.bat` is `i/lf w/crlf`; the jar and the other files of U1 are `100644`; `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` are `i/lf` |
| B6 | `./gradlew buildEnvironment` | `kotlin-gradle-plugin` 2.4.21, `dokka-gradle-plugin` 2.3.1, `gradle-maven-publish-plugin` 0.37.0 |
| B7, B8, B11 | `git check-ignore`, `git check-attr` and `git ls-files --eol` on the paths of U1's table | The four paths that must be kept are not ignored, and the six others are; the five paths have `text: set` and `eol: lf`; every text file of U1 is `w/lf`, with no BOM and no trailing whitespace, and ends with a newline |
| B9 | `./gradlew help --warning-mode all`, storing a new configuration-cache entry | No deprecation |
| B10 | `./gradlew help --isolated-projects` | No problem from the root script, on Gradle 9.9.2; M5 repeats it on 9.9.4 |
| C2, C6 | The dumps and the Yarn lock on the committed tree | The three dumps are blob `e69de29`, 0 bytes. `kotlin-js-store/yarn.lock` is stored with LF line ends (`i/lf`, `eol: lf`); the build on Windows writes it with CRLF (`w/crlf`), and `git status` reports no change |
| C10, Dokka's source sets | `verifyDokkaSourceSets` of both library modules at `--info` | `Dokka documents [commonMain, jsMain, jvmMain, webMain] in :graphics-core` and `[main] in :graphics-desktop`, with no Dokka warning |
| D1, the documented commands | Every command `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` gave at `4915039`, in the clone of M8, from Git Bash; then the arguments of every command the documents give, as Windows PowerShell 5.1 passes them on | Each as the documents describe; every argument arrives whole, with the quotes the documents now have (§2, U6). `-Pspartangraphics.testkitRoot`, documented since, moved the nested builds of three integration-set classes and of `nonfunctionalTest` to a short path, where they passed |
| D3, the links | Every link of the three documents | Each resolves; the CI workflow page and the badge since `ci.yml` is on `main` (2026-12-23) |
| D10, the rendering | `README.md` and `CONTRIBUTING.md` in a Markdown preview: tables, nested fences and the badge | As intended (2026-12-22, 02:15Z) |
| D11, the protection commands | The eight `gh api` commands of `CONTRIBUTING.md`, the escape hatch and the later changes, read against GitHub's REST reference for branch protection, API version 2026-03-10 | The same paths, methods and fields |
| `plan-ci-and-release.md` §7.1 item 2 | The tasks of the three Gradle command lines of `ci.yml`, run for real (§2, U5); `grep -hE '^    name: ' .github/workflows/ci.yml`; `git ls-files -s gradlew` | Every task name resolves; the four required job names and `Detect build-relevant changes`; `100755` |
| `plan-ci-and-release.md` §7.1 item 12 | The `diff` step's script, cut from the built `ci.yml`, run with bash as item 12 gives it, with `HEAD` at `4915039` (18:56Z) | The five outcomes item 12 gives: `exit=128 []` after git's `fatal:` line for the unreachable base; `relevant=true` for the empty diff, the missing base and `6706d9b`; `relevant=false` for the change under `docs/` alone. The same five held at `6c71ecb` (2026-11-23, 01:49Z) |

### 4.4 The runs on GitHub

Three runs of `ci.yml`, each on a change that builds, so the change detection reports `relevant=true` and every job
runs. Every check is reported by GitHub Actions (app 15368), under the `name:` its job has in `ci.yml`.

| Check | [`d1e726d`](https://github.com/SpartanLaboratories/SpartanGraphics/actions/runs/51153474621), pull request, 2026-12-22 19:48Z | [`4595088`](https://github.com/SpartanLaboratories/SpartanGraphics/actions/runs/51222986629), pull request, 2026-12-23 01:55Z | [`15d77ee`](https://github.com/SpartanLaboratories/SpartanGraphics/actions/runs/51227780751), `main`, 2026-12-23 02:24Z |
| --- | --- | --- | --- |
| `Detect build-relevant changes` | 5 s | 5 s | 3 s |
| `Build (windows-latest)` | 3 min 15 s | 2 min 14 s | 3 min 35 s |
| `Compile (ubuntu-latest)` | 1 min 53 s | 1 min 52 s | 1 min 59 s |
| `Compile (macos-latest)` | no machine: cancelled after 15 min | 2 min 8 s, after a wait of 10 min | no machine: cancelled after 15 min |
| `build-logic (TestKit)` | 8 min 14 s | 7 min 54 s, on its second attempt | 7 min 58 s |

A time without a remark is that of a success. The first attempt of `build-logic (TestKit)` on `4595088` ended after
32 s, before any test, because the download of Gradle timed out.

- **Node.js on the compile jobs** (A9): neither runs `kotlinNodeJsSetup` or `kotlinNpmInstall`. `Build` runs both.
- **The build cache:** no task of `:build-logic` is `FROM-CACHE` in any run. The only tasks that are, three Dokka
  javadoc jars in `Build`, come from the same run.
- **The wrapper:** `setup-gradle` validates it in every job that builds.
- **Deprecations:** none in any run.
- **The documentation artifact:** `api-docs-html` is 494163 bytes; the one of `4595088` was downloaded, and its
  `index.html` is not empty.
- **The Gradle cache:** a pull request only reads it. On `main`, `Compile (ubuntu-latest)` saved its entry. The two
  Windows jobs did not: the Gradle daemon still held its lock files when the cache was packed
  ([#15](https://github.com/SpartanLaboratories/SpartanGraphics/issues/15)).
- **The read-only token:** the run on `main` is the first under it, and no job failed for a missing permission.

### 4.5 The settings and the protection of `main`

| Step | Outcome, read from GitHub |
| --- | --- |
| Before (§6.1.1) | Merge, squash and rebase merges allowed; branches kept after a merge; `MERGE_MESSAGE` and `PR_TITLE`; auto-merge off; the workflow token can write; `main` not protected; no ruleset |
| Procedure 1 (§6.2), 2026-12-23 02:22Z | `{"allow_auto_merge":false,"allow_merge_commit":true,"allow_rebase_merge":false,"allow_squash_merge":false,"delete_branch_on_merge":true,"merge_commit_message":"PR_BODY","merge_commit_title":"PR_TITLE"}` and `{"default_workflow_permissions":"read","can_approve_pull_request_reviews":false}` |
| The merge (§6.3), 02:24:46Z | `15d77ee`, with two parents; #3 closed; the head branch answers `404 Branch not found` |
| The run on `main` (§6.4), 02:24Z to 02:40Z | The three required checks green; `Compile (macos-latest)` cancelled (§4.4) |
| Procedure 2 (§6.5), 13:11Z | `{"allow_deletions":false,"allow_force_pushes":false,"approvals":0,"block_creations":false,"checks":[{"app_id":15368,"context":"Build (windows-latest)"},{"app_id":15368,"context":"Compile (ubuntu-latest)"},{"app_id":15368,"context":"build-logic (TestKit)"}],"code_owner_reviews":false,"conversation_resolution":true,"dismiss_stale_reviews":true,"enforce_admins":true,"last_push_approval":false,"linear_history":false,"lock_branch":false,"restrictions":null,"strict":true}`. GitHub took the payload with `checks` and no `contexts` (A7), so the fallback body was not used |

**The proof** (Procedure 3, §6.6) ran on pull request
[#16](https://github.com/SpartanLaboratories/SpartanGraphics/pull/16), which adds this section, at its first commit
`79bdeef`, from 13:23Z to 13:25Z on 2026-12-23, while its checks ran:

| Test | Outcome |
| --- | --- |
| P1, the required checks | `gh pr checks 16 --required` lists `Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)`, and nothing else; `Compile (macos-latest)` runs beside them. The merge state is `BLOCKED` |
| P2, an administrator merge | Refused with two required checks pending: `GraphQL: 2 of 3 required status checks are in progress. (mergePullRequest)`. The pull request stays open |
| P3, a direct push to `main` | Refused: `remote: error: GH006: Protected branch update failed for refs/heads/main.`, then `remote: - 2 of 3 required status checks are in progress.` and `! [remote rejected] HEAD -> main (protected branch hook declined)`. The head of `main` stays `15d77ee` |

The last test, that a pull request with green checks merges, is the merge of that pull request itself.
