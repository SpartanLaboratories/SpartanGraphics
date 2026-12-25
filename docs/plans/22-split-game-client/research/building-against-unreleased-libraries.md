# Building against SpartanGraphics and SpartanUI before they are released

Findings as of 2026-12-25. Gradle current release 9.9.4, Kotlin 2.5.0, build framework 1.0.0.

## 1. Question

How do SpartanUI and MyGameClient build against SpartanGraphics, and MyGameClient against SpartanUI, before those
libraries have a release: on a development machine, in a git worktree (no sibling checkout beside it) and in GitHub
Actions?

An answer has to work for:

- MyGameClient, a JVM application on Gradle 9.0.0 and Kotlin 2.1.20 today, which publishes nothing and has no CI;
- SpartanUI's `ui-core`, Kotlin Multiplatform (`jvm`, `js { nodejs() }`) with `api(graphics-core)` in common code,
  whose first build uses the build framework;
- two included builds of which one includes the other;
- builds that apply the build framework at the same or different versions, beside one that does not;
- a later publication of `ui-core` whose POM and module metadata name a published `graphics-core`.

**Evidence words used below.** *Tested* means the producer of the tool runs a test of it. *Documented* means official
documentation states it. *Source* means it follows from reading the code at a pinned tag, with no test found.
*Practice* means comparable projects visibly do it. *Not shown* means nobody was found to have run it.

## 2. Bottom line

- **Use a composite build.** Each consumer includes the sibling's directory, taken from a Gradle property and
  defaulting to `../<Name>`, when a settings file is there. No snapshot, file repository or `mavenLocal()` is needed
  before SpartanGraphics `0.1.0`.
- **Gradle handles the diamond** (the client includes SpartanUI and SpartanGraphics, and SpartanUI includes
  SpartanGraphics): one directory is one build, tested in Gradle at 9.0.0 and 9.9.4. The condition is that every
  settings file reaches it by the same path. Kotlin tests the multiplatform case (`jvm` and `js { nodejs() }` against
  an included multiplatform build). The exact shape here, both at once, is not shown.
- **In CI, check out both repositories side by side**, the sibling at a pinned commit of its default branch. In a
  worktree, set one environment variable, `ORG_GRADLE_PROJECT_spartanGraphicsDir`.
- **Everything before a release is met by landing on the default branch.** A published version is needed only for what
  comes from Maven Central anyway (GeneralTools `3.0.0`, the framework's plugins) and for any publication of
  `ui-core`, which has to follow a published `graphics-core`.
- **One order follows from the code:** MyGameClient's compiler move lands before the client's first stage on the
  libraries, and SpartanUI's first build lands before that stage if it uses `ui-core`. No order is forced between
  SpartanGraphics' move onto the framework and SpartanUI's first build. That move does change what a consumer's Gradle
  has to run.
- **Publishing from a composed build is unsafe for a multiplatform library.** By the Kotlin Gradle plugin's source,
  the per-target POM takes the included checkout's version while the module metadata keeps the declared one. Publish
  with the sibling switched off.

## 3. Findings

### F1. One directory is one build, and the first include of it wins (tested; the rest source)

- A build included by the root and again by another included build is one build. Gradle tests "a build can be included
  by multiple other builds" and "a nested included build is substituted into all other builds"
  ([`CompositeBuildNestingIntegrationTest`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/integTest/groovy/org/gradle/integtests/composite/CompositeBuildNestingIntegrationTest.groovy),
  the same tests at `v9.0.0`). Include cycles are tested too.
- The registry keys included builds by root directory. A second `includeBuild` of the same directory returns the
  registered build, so **its `name` and its `dependencySubstitution` block are silently ignored**
  ([`DefaultIncludedBuildRegistry.registerBuild`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/main/java/org/gradle/composite/internal/DefaultIncludedBuildRegistry.java),
  source; the code carries `TODO: verify that the build definition is the same`). An included build's settings are
  loaded as soon as it is included, so the order of the root's `includeBuild` lines decides whose definition is first.
- "Same directory" is a lexical comparison. Gradle makes the path absolute and removes `..`; it does not resolve
  symbolic links or junctions
  ([`AbstractFileResolver`](https://github.com/gradle/gradle/blob/v9.9.4/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/AbstractFileResolver.java),
  source). Two different paths to one library are two builds. With equal directory names that fails as "has build
  path ... which is the same as included build ..."; with different names it fails when a module is requested, "not
  unique in composite".
- The build name defaults to the **directory name**, not `rootProject.name`
  ([`DefaultConfigurableIncludedBuild`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/core/src/main/java/org/gradle/internal/composite/DefaultConfigurableIncludedBuild.java)).
  A worktree in a directory named after its branch gets that as its build path. Coordinates do not change, because
  SpartanGraphics' modules are subprojects with their own names and the root sets `rootProject.name`. SpartanUI needs
  to set `rootProject.name` too.
- `--include-build` on the command line is appended after the settings' includes
  ([`DefaultSettingsPreparer.loadBuild`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettingsPreparer.java),
  source). It adds a build; it does not replace one the settings include. Pointed at a second copy of a library, it
  produces the conflict above.
- A plugin build (`pluginManagement { includeBuild("build-logic") }`) inside an included build is tested: "a build that
  applies an included settings plugin can be included in another build"
  ([`PluginBuildsIntegrationTest`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/integTest/groovy/org/gradle/integtests/composite/plugins/PluginBuildsIntegrationTest.groovy),
  also at `v9.0.0`). This closes the gap recorded in
  `docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/research/build-logic-and-version-catalog.md` §7. Its build
  path follows the directory hierarchy (that file, F6), so two `build-logic` builds coexist.
- **Substitution** (documented, and F6 of the same file): default rules match `group:name` in the whole build tree,
  whatever version is requested. The builds need no rules here. If one is ever declared, it belongs to the first
  include of that directory.
- `if (dir.exists())` is ordinary Kotlin. With the configuration cache, "Gradle tracks file system interactions,
  including checks such as `File.exists()` or `File.isFile()`, as configuration inputs", so a sibling that appears or
  disappears invalidates the entry (documented).

### F2. Where a path override is visible (documented)

- "`gradle.properties` files defined in the root build are not visible to included builds." A property in the client's
  own `gradle.properties` is therefore not seen by SpartanUI's settings.
- `-P` arguments, `ORG_GRADLE_PROJECT_<name>` environment variables and the `gradle.properties` of the Gradle user home
  are build-level sources that `providers.gradleProperty` reads
  ([build environment](https://docs.gradle.org/current/userguide/build_environment.html)). `-P` reaches included builds.
- A **relative** value would be resolved against each build's own directory and could name two places. The override
  has to be absolute.
- SpartanGraphics' `CONTRIBUTING.md` asks for the user-level `gradle.properties` to hold credentials only, which leaves the environment
  variable as the standing per-machine form.

### F3. A multiplatform module taking a multiplatform module of another build (tested by Kotlin, in part)

- Supported in Gradle builds since Kotlin Gradle plugin 1.8.20, announced then as a preview of the improved support
  ([What's new in 1.8.20](https://kotlinlang.org/docs/whatsnew1820.html)).
- [`MppCompositeBuildIT`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/mpp/MppCompositeBuildIT.kt)
  "sample1" is this shape: a root with `jvm()` and `js { nodejs() }` whose `commonMain` depends on an included build
  with the same targets. It asserts `compileCommonMainKotlinMetadata`, `compileKotlinJvm`, `compileKotlinJs`,
  `jvmTest`, `jsTest` and IDE dependency resolution. The test class runs with the configuration cache and isolated
  projects switched off (KT-81095, out of memory with the configuration cache).
- A three-level Kotlin/JS composite (root includes `lib`, which includes `base`) is tested as `testJsCompositeBuild`
  in [`Kotlin2JsGradlePluginIT`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/Kotlin2JsGradlePluginIT.kt).
- **Older issues:** KT-30285 (now KTIJ-13435) is closed as obsolete; KTIJ-18903 (broken imports in the IDE) is fixed
  in IDE 2023.2; KT-56161 (per-target coordinates are not substituted) is "As Designed"; KT-52172 (composite support)
  is fixed in 1.8.20.
- **Open ones that bear on this:**
  - [KT-88960](https://youtrack.jetbrains.com/issue/KT-88960) (submitted 2026-08, reported on 1.9.25 and 2.4.10): a
    Kotlin/JS compilation fails when an included build gets a substituted dependency from a build that it does not
    include **itself**. So each settings file must include everything its own modules depend on, also when the build
    is itself included. Guarding a nested include with `gradle.parent == null` would trigger this.
  - [KT-60864](https://youtrack.jetbrains.com/issue/KT-60864): IDE navigation from `commonMain` into an included
    library fails on old Kotlin versions; awaiting the reporter's retest.
  - [KT-90495](https://youtrack.jetbrains.com/issue/KT-90495): with two copies of the plugin in one daemon, one can
    release the other's lock on a shared tool directory, Node.js installs among them.
- **Versions of the two builds.** No documentation requires the same Kotlin Gradle plugin version. The test with a
  different version has the *included* build older (1.7.21) and is limited to Gradle 8.14. What is certain is the
  binary rule: klib binaries are backwards compatible and "Forward compatibility is not guaranteed"
  ([Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html)). The common metadata
  and `js` klibs of `graphics-core` are compiled by SpartanGraphics' compiler, so **SpartanUI's compiler has to be at
  least SpartanGraphics'** (2.5.0 against 2.4.21 satisfies this).
- A JVM consumer of the included KMP module is already shown: a copy of the client on Kotlin 2.1.20 builds with
  SpartanGraphics included, on Gradle 9.0.0 and 9.9.4, and imports cleanly into the IDE
  (`docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md` §4.3, M3, M4, M10). A
  *multiplatform* consumer of SpartanGraphics has no test (`consequences.md` §7 there).

### F4. Two included builds that apply the framework

- **Isolation** (documented): each included build resolves its own plugins from its own settings. Shared build
  services are registered per build: Gradle creates one registry for each build
  ([`BuildScopeServices.createSharedServiceRegistry`](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/core/src/main/java/org/gradle/internal/service/scopes/BuildScopeServices.java),
  source). So the Kotlin, Dokka and vanniktech services of two builds do not meet by name. Gradle's open
  [gradle#17559](https://github.com/gradle/gradle/issues/17559) is about projects inside one build.
- **Class loading:** each distinct plugin classpath gets its own class loader, so an included build whose plugins
  differ by even one entry has its own copy of the Kotlin plugin (KT-90495, the Kotlin team's own issue text).
- **The framework's "One framework version" rule** compares a plugin module with the `build-base` on the class path it
  was applied with. By F1 and the isolation above, two builds pinning different framework versions resolve two separate
  class paths and do not trip it (source and documented isolation; **not shown**, the framework's own assumption A9 in
  its `docs/plans/65-roadmap-after-1-0-0/architecture.md` §3 says nothing has tried it).
- **One build on the framework beside one that is not** (SpartanUI on it, SpartanGraphics on its own conventions) is
  the same isolation case. Not shown.
- **One Gradle for all of them: the root's.** This is the sharp edge. The framework "is built and tested on Gradle
  9.7.1" and "An older Gradle is not tested". Its Kotlin plugin 2.5.0 documents Gradle 8.14 to 9.8.1
  ([compatibility table](https://kotlinlang.org/docs/gradle-configure-project.html)). A client on 9.0.0 that includes
  a framework-based build runs those plugins inside the second range and outside the first.
  - The framework's published jars carry Kotlin metadata 2.4.0 (read from their `.kotlin_module` headers), newer than
    9.0.0's embedded Kotlin 2.2.0 covers. Build scripts still compile, because Gradle's script compiler skips the
    metadata check by default (`skipMetadataVersionCheck` is true at `v9.0.0` and `v9.9.4`). A `build-logic` compiled
    with `kotlin-dsl` has no such skip (`toolchain-versions-and-pins.md` F5), so one that SpartanGraphics keeps for its
    BOM must not put those jars on its compile class path.
  - At run time plugins use the Kotlin standard library that Gradle ships. Whether the framework's plugins run on
    9.0.0 is **not shown**.
- `-P` properties such as `-PtestSet` reach every included build (`consequences.md` §3.3).

### F5. Two settings that a consumer cannot override

- **Kotlin the consumer can read.** The framework's `kotlinLanguageVersion` defaults to `"2.5"`, which compilers read
  from 2.4. In a composite the consumer's compiler reads classes the library's build just produced, so a SpartanUI on
  that default cannot be compiled against by a client below 2.4. The published standard library matters in the same
  way; the framework has no setting for it yet
  ([BuildFramework#68](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68), open).
- **Java floor.** The framework's `javaFloor` defaults to 11. `graphics-core` declares Java 21 on its variants, so
  `ui-core` needs a floor of at least 21 for Gradle to resolve it (inference from Gradle's variant attributes and
  SpartanGraphics' documented Java 21 requirement; not shown for the framework's multiplatform plugin, which does not
  exist yet).

### F6. CI and worktrees

- `actions/checkout` (v7, latest `v7.0.1`) takes `repository`, `ref` and `path`. `path` is a "Relative path under
  `$GITHUB_WORKSPACE`", so the sibling layout is made by checking **both** repositories into subdirectories and
  running Gradle from the consumer's. Without `ref`, another repository is taken at its default branch. The default
  token is scoped to the current repository, which matters only for a private sibling; these are public.

| Sibling `ref` | Reproducible | A breaking change in the sibling | Who notices |
| --- | --- | --- | --- |
| default branch | no: the same consumer commit can pass and later fail | reaches every consumer run at once, unrelated pull requests included | the next consumer run |
| pinned commit | yes | cannot reach the consumer until the pin moves | the pull request that moves the pin |

- A scheduled run against the default branch gives early notice, but in a public repository GitHub disables scheduled
  workflows after 60 days without activity (documented).
- A pinned commit has to be one on the sibling's default branch: a branch commit can become unreachable after a merge.
- A git submodule is a pin that Dependabot can move (`gitsubmodule` ecosystem), but it sits inside the consumer, so the
  client would hold two SpartanGraphics directories (its own and SpartanUI's), which F1 turns into a conflict.
- A worktree has no sibling at `../`. The property of F1 and F2 is the whole mechanism; a standing environment variable
  points every worktree at the usual checkout, and `-PspartanGraphicsDir=<absolute path>` pairs two worktrees for one
  change.

### F7. Snapshots and repositories

- **Central Portal snapshots** (documented,
  [Sonatype](https://central.sonatype.org/publish/publish-portal-snapshots/)): enabled per namespace in the Portal;
  published to `https://central.sonatype.com/repository/maven-snapshots/`; no validation; "cleaned up after a period of
  time (currently 90 days)". The [limits page](https://central.sonatype.org/publish/maven-central-publishing-limits/)
  says limits are evaluated per organization and says nothing about snapshots. The framework's README states that a
  snapshot upload "is not part of the deployment".
- A consumer declares that repository (narrowed with `mavenContent { snapshotsOnly() }` and a content filter). A
  snapshot is a changing module, which Gradle caches for 24 hours unless `--refresh-dependencies` is given.
- **No repository of the organization publishes a snapshot today.** No workflow in SpartanGraphics, WebTools,
  GeneralTools, the framework or MyGameServer publishes, MyGameTools' release workflow leaves publishing to a person,
  SpartanUI has no workflow, and no snapshot metadata exists for `graphics-core` on the snapshot repository. The
  organization's `CONTRIBUTING.md` ("Deployment environments") names a default-branch snapshot as the staging analogue,
  while SpartanGraphics' says Portal credentials never enter CI. Both together mean a snapshot would be published by
  hand.
- **Why not here:** a change needs a publish before a consumer can see it, the consumer's commit does not record what it
  built against, and a version can vanish. **When it would help:** a consumer that cannot check out the source.
- **`mavenLocal()`:** "As a general rule, you should avoid adding `mavenLocal()`"
  ([Gradle](https://docs.gradle.org/current/userguide/supported_repository_types.html)); it needs a publish per change
  and, in CI, a checkout anyway. A committed file repository adds binaries to git for the same result.

### F8. Publishing from a composed build (source; not shown)

- Gradle publishes declared versions by default: "the versions that are defined by the build script author with the
  dependency declarations in the `dependencies` block". The module metadata of `ui-core` names the declared
  `graphics-core` version.
- The Kotlin plugin then rewrites each **per-target POM** (`ui-core-jvm`, `ui-core-js`). For a dependency that resolved
  to a project, a substituted included build among them, it replaces the declared coordinates with the target's publication
  coordinates, **version included**
  ([`DefaultPomDependenciesRewriter`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/mpp/publishing/DefaultPomDependenciesRewriter.kt),
  the same branch at 2.1.20 and 2.4.21). With SpartanGraphics included at `0.1.0-SNAPSHOT` and `ui-core` declaring
  `0.1.0`, the POM would name `graphics-core-jvm:0.1.0-SNAPSHOT` and the `.module` would name `0.1.0`. Maven reads the
  first, Gradle the second. No test or tracker issue for this was found.
- The framework's `verifyReleasableMetadata` check reads the module metadata, not the POM, so it would not see this.
- **Guards in use** (practice): release plugins fail on snapshot dependencies
  ([`researchgate/gradle-release`](https://github.com/researchgate/gradle-release), `failOnSnapshotDependencies`, on by
  default). Here the stronger guard is to publish with no sibling included: the version then has to resolve from Maven
  Central, or the build fails.

## 4. How comparable projects do it

| Project | What it does |
| --- | --- |
| [`vitorpamplona/amethyst` @ `d157c98`](https://github.com/vitorpamplona/amethyst/blob/d157c9833885d0164bf6ae31e4bf9f7ae97b726c/settings.gradle.kts) | `providers.gradleProperty("quartzDir").orNull?.let { includeBuild(it) { ... } }` for each library in its own repository; published artifacts otherwise |
| [`yschimke/compose-ai-tools` @ `2904e63`](https://github.com/yschimke/compose-ai-tools/blob/2904e63f158c7158ed713b27274797aeb93535ca/.github/workflows/ci.yml) | an opt-in directory property in settings; in CI a second checkout pinned to the release tag the version catalog names, with the stated reason that an unpinned checkout "fails unrelated pull requests when external `main` moves" |
| [`jspecify/jspecify-reference-checker` @ `30a614e`](https://github.com/jspecify/jspecify-reference-checker/blob/30a614ef3e1041954dc29e9950e8b995b9152e28/.github/workflows/build.yml) | checks both repositories out side by side, the sibling at its default branch, and builds with `--include-build ../jspecify` |
| [`MetrolistGroup/Metrolist` @ `0ebb0ce`](https://github.com/MetrolistGroup/Metrolist/blob/0ebb0cef87e66d1112726d72b1823b971cbf3f45/settings.gradle.kts) | a flag property switches `includeBuild("../innertubex")` on |

These default to the published artifact and opt in to the source. Before a first release the default here has to be the
other way round. Both CI forms (default branch and pinned) are in use.

## 5. Pitfalls and regrets

- A second `includeBuild` of a directory silently loses its `name` and substitutions (F1). Write the include the same
  way in every settings file.
- Two paths to one library (a path override in one settings file and a hard-coded `../` in another, a junction, a
  submodule, `--include-build` on top) end in a build-path or "not unique" error.
- A nested include switched off when the build is not the root breaks Kotlin/JS (KT-88960).
- Gradle properties in a root `gradle.properties` do not reach included builds; runtime flags in an included build's
  `gradle.properties` are ignored.
- After a move to the framework, a library's composite consumers need a Gradle that runs the framework's plugins.
  SpartanGraphics' `CompositeConsumerFloorTest` (Gradle 9.0.0, Kotlin 2.1.20) is the check that would turn red, and it
  builds a JVM consumer only.
- A composite hides the version numbers: nothing fails when a consumer needs an API that exists only on a local branch,
  until CI or another machine builds it.
- The per-target POM of a multiplatform library published from a composed build (F8).

## 6. Recommendation

**Composite build, everywhere, until the first releases.** It is the only option where a change in a library reaches a
consumer with no publication, and Gradle and Kotlin both test its parts. Reject snapshots and `mavenLocal()` for now.

The same block in each consumer's `settings.gradle.kts` (illustrative, not run):

```kotlin
/** Includes a sibling library's build: from the Gradle property when it is set, else the directory beside this one. */
fun includeSibling(sibling: String, property: String) {
    if (providers.gradleProperty("siblingBuilds").orNull == "false") return
    val override = providers.gradleProperty(property).orNull
    require(override == null || File(override).isAbsolute) { "$property must be an absolute path: $override" }
    val directory = file(override ?: "../$sibling")
    if (directory.resolve("settings.gradle.kts").isFile) {
        includeBuild(directory) { name = sibling }
    } else {
        require(override == null) { "$property names $directory, which holds no Gradle build" }
    }
}

includeSibling("SpartanGraphics", "spartanGraphicsDir") // the client lists this first
includeSibling("SpartanUI", "spartanUiDir")             // the client only
```

- One property name per library, used by every settings file.
- `siblingBuilds=false` is what a publication runs with, so a standing path variable cannot leak into a release.
- Consumers depend on root coordinates and declare the version they expect to be released (`0.1.0-SNAPSHOT` before
  it). The composite ignores it; a build without the sibling then fails loudly.

**CI (SpartanUI's first build):**

```yaml
- uses: actions/checkout@v7
  with: { path: SpartanUI }
- id: pin
  run: echo "ref=$(cat SpartanUI/.github/spartangraphics.ref)" >> "$GITHUB_OUTPUT"
- uses: actions/checkout@v7
  with:
    repository: SpartanLaboratories/SpartanGraphics
    ref: ${{ steps.pin.outputs.ref }}
    path: SpartanGraphics
- run: ./gradlew build
  working-directory: SpartanUI
```

Pin the commit: with a composite the pin is the only record of what a consumer commit was built against, and required
checks should not turn red because another repository merged. Add a non-required run against the default branch if
early notice is wanted.

**What each need waits for:**

| Need | Met by |
| --- | --- |
| SpartanUI builds against `graphics-core` | the SpartanGraphics stage landing |
| The client builds against `graphics-desktop` and `ui-core` | those stages landing, SpartanUI's first build among them |
| SpartanUI's first build uses the framework's multiplatform plugin | a published framework release |
| A consumer Kotlin floor in SpartanUI | a published framework release with BuildFramework#68, or a hand-written setting meanwhile |
| SpartanGraphics moves onto the framework (#20) | published framework releases; no consumer needs the move |
| The client compiles against GeneralTools `3.0.0` types | MyGameClient#9 landed and GeneralTools `3.0.0` published |
| A released `ui-core` | a released `graphics-core` |

**Order among the four pieces:**

- MyGameClient#9 before the client's first stage on the libraries: from SpartanGraphics' next stage on, `graphics-core`
  exposes types that no compiler before 2.2.0 reads, composite or not.
- SpartanUI's first build before that stage, if the stage takes `ui-core`.
- SpartanGraphics#20 and SpartanUI's first build: either way round. The client has to run the framework's plugins as
  soon as it includes a framework-built SpartanUI. If it includes only SpartanGraphics when #20 lands, #20 is what
  changes its build requirements, and has to keep it building.
- To remove the untested combination, have #9 move the client to Kotlin 2.4 or later (2.5.0 reads the framework's
  default) and its wrapper to the Gradle the framework is tested on (9.7.1 today;
  [BuildFramework#70](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70) moves it). Kotlin
  2.5.0 documents that range. The client on 9.9.4 with Kotlin 2.1.20 already built (M4), with deprecations.

**What only a trial build settles, and where it happens first:**

| Open point | First stage that proves it |
| --- | --- |
| Multiplatform consumer of SpartanGraphics: metadata, `jvm`, `js`, IDE import; a framework build beside a non-framework one | SpartanUI's first build |
| `ui-core`'s generated POMs and module metadata with and without the sibling (generate, do not publish) | SpartanUI's first build |
| The CI two-checkout layout | SpartanUI's first build |
| The diamond (client, SpartanUI, SpartanGraphics) and the client's Gradle running framework plugins | the client's first stage on the libraries, or earlier if SpartanUI's first build adds a composite-consumer test like SpartanGraphics' |
| Two builds on different framework versions | the first time the two pins differ, after SpartanGraphics#20 |

## 7. Load-bearing claims

1. Gradle composite substitution is by `group:name`. "Gradle will inspect the group and name for the projects in the
   included build and substitute project dependencies for any external dependency matching
   `${project.group}:${project.name}`."
   [composite_builds.adoc](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/structuring-builds/composite_builds.adoc),
   v9.9.4.
2. A build included by several builds works: `def "a build can be included by multiple other builds"()`.
   [CompositeBuildNestingIntegrationTest](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/integTest/groovy/org/gradle/integtests/composite/CompositeBuildNestingIntegrationTest.groovy),
   v9.9.4 and v9.0.0.
3. Registration is by directory: `IncludedBuildState includedBuild = includedBuildsByRootDir.get(buildDir);` and, for an
   existing one, `// TODO: verify that the build definition is the same`.
   [DefaultIncludedBuildRegistry](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/main/java/org/gradle/composite/internal/DefaultIncludedBuildRegistry.java),
   v9.9.4 (the same lines at v9.0.0).
4. Paths are normalised lexically: `file = FileUtils.normalize(file);`.
   [AbstractFileResolver](https://github.com/gradle/gradle/blob/v9.9.4/platforms/core-configuration/file-collections/src/main/java/org/gradle/api/internal/file/AbstractFileResolver.java),
   v9.9.4. `FileUtils.normalize`: "Normalizes the given file, removing redundant segments like /../."
5. Command-line includes come after the settings': `// Add all included builds from the command-line` followed by
   `settings.includeBuild(includedBuildRootDir);`.
   [DefaultSettingsPreparer](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/core/src/main/java/org/gradle/initialization/DefaultSettingsPreparer.java),
   v9.9.4.
6. "`gradle.properties` files defined in the root build are not visible to included builds. Each included build must
   define its own properties or properties must be passed via the CLI." composite_builds.adoc, v9.9.4.
7. "The provider resolves the property from the build-level sources listed above: command-line `-P` arguments, [...]
   `ORG_GRADLE_PROJECT_*` environment variables, and `gradle.properties` files in the Gradle User Home, build root, and
   Gradle installation directories." [build_environment](https://docs.gradle.org/current/userguide/build_environment.html),
   Gradle 9.9.4.
8. "Gradle tracks file system interactions, including checks such as `File.exists()` or `File.isFile()`, as
   configuration inputs."
   [configuration_cache_enabling.adoc](https://github.com/gradle/gradle/blob/v9.9.4/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache_enabling.adoc),
   v9.9.4.
9. A plugin build inside an included build is tested: `def "a build that applies an included settings plugin can be
   included in another build"()`.
   [PluginBuildsIntegrationTest](https://github.com/gradle/gradle/blob/v9.9.4/subprojects/composite-builds/src/integTest/groovy/org/gradle/integtests/composite/plugins/PluginBuildsIntegrationTest.groovy),
   v9.9.4 and v9.0.0.
10. "Starting with 1.8.20, Kotlin Multiplatform supports Gradle composite builds."
    [What's new in 1.8.20](https://kotlinlang.org/docs/whatsnew1820.html).
11. The tested shape: `test - sample1 - assemble and execute` asserts
    `assertTasksExecuted(":compileCommonMainKotlinMetadata")`, `":compileKotlinJvm"` and `":compileKotlinJs"` for a root
    depending on `implementation("included-build:included")`.
    [MppCompositeBuildIT](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-integration-tests/src/test/kotlin/org/jetbrains/kotlin/gradle/mpp/MppCompositeBuildIT.kt),
    v2.5.0.
12. "If I have two included gradle builds, and included build 1 depends on an artifact provided by included build 2,
    Kotlin/JS compilation fails." The report adds that `child1` does not explicitly include `child2`.
    [KT-88960](https://youtrack.jetbrains.com/issue/KT-88960), open, updated 2026-10-19.
13. "Gradle gives each distinct plugin classpath its own classloader." and "Composite builds where an included build's
    root plugin classpath differs from the main build's. One extra plugin is enough".
    [KT-90495](https://youtrack.jetbrains.com/issue/KT-90495), 2026-10.
14. "klib binaries are backwards compatible starting with Kotlin 1.9.20. [...] Forward compatibility is not
    guaranteed." [Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html).
15. KGP 2.5.0 supports Gradle "8.14–9.8.1", 2.4.20–2.4.21 "7.6.3–9.7.0".
    [Configure a Gradle project](https://kotlinlang.org/docs/gradle-configure-project.html), read 2026-12-25.
16. "The framework is built and tested on Gradle 9.7.1. Later releases of Gradle 9 are expected to work [...] An older
    Gradle is not tested." [Framework README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/f7a472684f5a/README.md).
17. "**One framework version.** The plugins of the framework work together at one version only. A build that applies
    this plugin with a `build-base` of another version fails when the plugin is applied". Same README.
18. The framework's defaults: `kotlinLanguageVersion` is `"2.5"`, and the publishing plugin does not publish "any module
    that is not a Kotlin/JVM library". Same README.
19. Gradle skips the script compiler's metadata check by default: `get() = explicitSkipMetadataVersionCheck ?: true`
    ([KotlinCompilerOptions.kt](https://github.com/gradle/gradle/blob/v9.9.4/platforms/core-configuration/kotlin-dsl/src/main/kotlin/org/gradle/kotlin/dsl/support/KotlinCompilerOptions.kt),
    v9.9.4); `val skipMetadataVersionCheck: Boolean = true` (the same file at v9.0.0).
20. "Relative path under $GITHUB_WORKSPACE to place the repository"; "`${{ github.token }}` is scoped to the current
    repository". [actions/checkout README](https://github.com/actions/checkout/blob/v7/README.md), v7.
21. "In a public repository, scheduled workflows are automatically disabled when no repository activity has occurred in
    60 days." [GitHub docs](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows),
    2026-12.
22. "-SNAPSHOT releases are cleaned up after a period of time (currently 90 days)." and "no validation is performed."
    [Sonatype](https://central.sonatype.org/publish/publish-portal-snapshots/), read 2026-12-25.
23. "By default, Gradle caches these dependencies (including dynamic versions and changing modules) for 24 hours".
    [Dependency caching](https://docs.gradle.org/current/userguide/dependency_caching.html), Gradle 9.9.4.
24. "Declared versions (default): This strategy publishes the versions that are defined by the build script author with
    the dependency declarations in the `dependencies` block."
    [publishing_maven](https://docs.gradle.org/current/userguide/publishing_maven.html), Gradle 9.9.4.
25. The POM rewrite: under `// Project dependencies + Included Build`,
    `to = projectCoordinates.targetPublicationCoordinates.moduleCoordinates`.
    [DefaultPomDependenciesRewriter](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/mpp/publishing/DefaultPomDependenciesRewriter.kt),
    v2.5.0.

## 8. Gaps

- **Nothing was built.** The diamond with multiplatform modules and `js`, a framework build beside a non-framework one,
  two framework versions, and the framework's plugins on Gradle 9.0.0 are all not shown. §6 names where each is first
  proven.
- The POM and module-metadata mismatch of F8 is read from source. Generating both files settles it.
- Whether the Kotlin plugin rewrites the POM the same way when the two builds carry different plugin versions was not
  established.
- The class metadata of the framework jars was read from module headers only; whether any class needs a standard
  library newer than Gradle 9.0.0 ships was not checked.
- Sonatype does not say whether snapshot uploads count toward the publishing limits or how much may be stored.
- IDE import of a multiplatform composite that is nested, or of a worktree with an overridden path, has no evidence.
- The comparable projects were found by code search; it is a sample, not a survey.
