# GeneralTools' move onto the build framework inside `3.0.0`

## Question

Where the move of GeneralTools' build onto the build framework
([SpartanLaboratories/GeneralTools#41](https://github.com/SpartanLaboratories/GeneralTools/issues/41)) stands among what
is left of `3.0.0`, and what of that work it takes over.

An answer has to meet these requirements:

- `3.0.0` is released with its build on the framework, so SpartanLaboratories/GeneralTools#31 follows #41.
- `3.0.0` is built in `feat/issue-7-kotlin-multiplatform`; `master` stays at `2.2.0` until the release merges it.
- A part the framework's plugins bring is not built by hand just before them.
- The review covers the build that is released.
- The framework artifacts the move applies are on Maven Central when it starts.
- `3.0.0` keeps its promised consumers, or the change to them is stated.

Baseline, 2026-12-25: GeneralTools `56d93e989e`, framework `f7a472684f` (published code equal to tag `1.0.0`),
SpartanGraphics `209dc49920`.

Bare numbers: #7, #17, #19, #21, #23, #24, #25, #26, #30, #31, #40 and #41 are GeneralTools' issues; #15, #20, #68 and #70
are the framework's. GeneralTools' own #20 and every other framework issue are written with the repository's name.

## Bottom line

- **#41 takes over** all of #23, then #17 (only if the framework's #15 carries the root-POM rewrite), #40 and the
  javadoc-jar half of #19 (already built on the branch by #25). It takes over none of #21's module layout, #30's review
  or #31's release steps. Most of the branch's `build-logic` is deleted under every order.
- **Recommended order:** #21 first, cut down to what only GeneralTools can build, with no Java-floor work and no POM
  rewrite; then #41; then #30; then #31. #21 can then run beside the framework work, at the cost of one short-lived
  JVM-library convention. **If #68, #15 and #20 are released before work on #21 starts, move first** and split on the
  framework's plugins: then nothing at all is written twice.
- **#41 lands in `feat/issue-7-kotlin-multiplatform`.** The build it moves exists only there.
- **On Maven Central before #41 starts:** one framework release that holds #68 and #15's multiplatform plugin, and a
  `markers-core` release with `js` and `wasmJs`. Neither exists today. SpartanLaboratories/.github#36 is a need of the
  release (#31) more than of the move.
- **#41 changes what `3.0.0` promises its consumers.** JVM: Kotlin 2.1.20 is dropped, the floor becomes 2.2.0 (the
  marker). Web: `js` and `wasmJs` consumers need Kotlin 2.5, not 2.4 (the framework's compiler). The second change is
  stated in no GeneralTools or SpartanGraphics document, nor in #41.
- **The framework's roadmap does not contradict this.** Its positions for #68, #15 and #20 are orders, not needs, and
  it names the case in which #15 moves forward: a date for `3.0.0` that the JVM moves would delay.

## Findings

Evidence marks: **[repo]** read from a repository or its issues at the baseline; **[established]**, **[practice]**,
**[one source]** as for outside claims.

### F1. What the integration branch's build is today [repo]

One Kotlin Multiplatform module at the root with `jvm`, `js { nodejs() }` and `wasmJs { nodejs() }`
([`build.gradle.kts`](https://github.com/SpartanLaboratories/GeneralTools/blob/56d93e989e/build.gradle.kts),
[`build-logic/`](https://github.com/SpartanLaboratories/GeneralTools/tree/56d93e989e/build-logic)):

- Source sets `commonMain`, `jvmMain`, `commonTest`, `jvmTest`. No `-core`, `-desktop` or umbrella module.
- Three convention plugins (`generaltools.kotlin-multiplatform-library`, `-published-library`, `-test-sets`) with tests
  of their own; the catalog `gradle/libs.versions.toml`; Gradle 9.0.0; Kotlin 2.4.21.
- Language and API 2.2, `kotlin-stdlib` 2.2.0 in common code, the compiler's stdlib on the web targets.
- Java: `jvmToolchain(17)` and a hand-set `TargetJvmVersion` 17. The output is already 17. There is no
  `-Xjdk-release` and no guard.
- The Kotlin plugin's `abiValidation()`, with `api/GeneralTools.api` and `.klib.api`.
- vanniktech 0.37.0 with Dokka javadoc jars and a file rehearsal repository; `-PtestLevel`; CI on Temurin 17.

### F2. What each remaining issue consists of [repo]

Sources: the issues, and
[`architecture.md`](https://github.com/SpartanLaboratories/GeneralTools/blob/56d93e989e/docs/plans/7-kotlin-multiplatform/architecture.md)
§6 (S12 to S16), §11.2 and §11.4.

| Issue | Build logic | Module layout and sources | Review | Release steps |
|---|---|---|---|---|
| #23 | All of it: one floor constant, `jvmTarget` with `-Xjdk-release`, the attribute, `verifyJavaFloor`, no toolchain | None | — | — |
| #21 | JVM-library convention; root aggregator with its Dokka aggregate and two page-count checks; release set; component-set assertion; floor on the new modules | Three modules; sources and tests moved unchanged; desktop's own `logback-test.xml` and capture helper; folded umbrella jars; constraint; `Automatic-Module-Name`; root project renamed; per-module dumps | — | README coordinates and migration rows |
| #17 | All of it: one dependency in the root POM | None | — | — |
| #30 | (`build-logic`'s tests, per `docs/plans/7-kotlin-multiplatform/25-convention-plugins/consequences.md`) | Fixes it finds | Tests, code and KDoc of the seven built units; their CHANGELOG entries | — |
| #31 | — | — | — | MyGameTools trial, rehearsal, smoke matrix, documents, merge to `master`, release |

Already landed and not to be redone: #26, GeneralTools #20, #24, #25. #19's javadoc jars are built; its CI job and site are not.

### F3. What the framework gives once #68, #15 and #20 are released

| Ask | Given? | Basis |
|---|---|---|
| #23 Java floor | **Whole.** `spartanBuild.javaFloor = 17` sets the compile release and the attribute; `verifyJavaFloor` passes a source-less jar with zero classes, so the switch S13 designs for the umbrella is not needed | [repo] [README, "The JVM library plugin"](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md); [`VerifyJavaFloor`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/VerifyJavaFloor.kt). #15 has to apply the same to a `jvm` target |
| #17 plain Maven | **Planned, not written into #15.** The roadmap §7.5 says #15 gives it; the framework does the rewrite for its own markers ([`dependOnJvmPublication`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-logic/src/main/kotlin/com/spartanlabs/buildlogic/PublicationDefaults.kt)). #15's issue text does not name it | [repo] |
| #19 javadoc jar | Whole; `check` also generates the reference, which covers #19's CI job too (for JVM modules today). The site stays GeneralTools' | [repo] [`configureApiDocs`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/ApiDocs.kt) |
| #40 POM `scm` | Whole: the connection is derived from the `https` address | [repo] roadmap §7.2, "Settles" |
| Kotlin floor | #68: the published stdlib follows a setting. The web stdlib has to stay the compiler's | [repo] #68; S1 of GeneralTools' design |
| `markers-core` in shared code | #20 | [repo] #20 |
| Desktop module | **Available at `1.0.0`** (`build-jvm-library`, `build-publishing`), but for the floor of #68 | [repo] README |

**Not covered, so still GeneralTools' own:**

- The module layout itself: a module per device family beside the core.
- Building an umbrella. The publishing plugin refuses a module without the Kotlin JVM plugin, so the designed
  `java-library` umbrella either applies `build-jvm-library` (and commits an empty dump) or stays hand-written.
- **Checking an umbrella over a multiplatform module.** `verifyUmbrellaSourcesJar` and `verifyUmbrellaJavadocJar` take
  their expectation from `<module>/src/main/kotlin` alone
  ([`UmbrellaJarScan`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt)).
  `GeneralTools-core`'s `commonMain` and `jvmMain` are invisible to it: listing that module would report its folded
  sources as belonging to no module. Neither #15's text nor the roadmap names this; unit `library-root`
  (framework #17) is where umbrella construction sits, in a later stage.
- `wasmJs`: #20 names Wasm for the markers; #15 names no targets.
- ABI validation of klibs: #15's design picks the tool (roadmap §6). The framework's JVM plugin uses the
  binary-compatibility validator; the branch uses the Kotlin plugin's, which is still Experimental in 2.5.0.
- Dokka over several modules: a root script written by hand (framework #17 is later).
- `-PtestLevel`: the framework's design (`docs/plans/1-jvm-build-framework/architecture.md` §8.4) says it gives way to seven tasks per set. How that works on web targets is
  open; GeneralTools' design §10 records that web test tasks cannot be registered by hand.
- The release set, the rehearsal repository, the component-set assertion, the constraint on `GeneralTools`, the two
  `Automatic-Module-Name` entries, the CI workflow.
- Given already or needing no framework work: explicit API mode (on in the JVM plugin), the library's own opt-in marker,
  the one shared version (`gradle.properties`).

**Arrives with the move whether wanted or not** [repo, framework README]:

- Kotlin 2.5.0, Dokka 2.3.1, Gradle 9.7.1 as the tested wrapper (the branch is on 9.0.0).
- A JDK 21 toolchain, so S13's "no build script requests a toolchain" falls and CI's JDK 17 has to change.
- detekt 2.0.0-alpha.7 on `check`.
- Dokka with `reportUndocumented` as well as `failOnWarning`: a public declaration without KDoc fails `check`.

### F4. The orders compared [repo]

"Written, then thrown away" counts only work not yet written. The three conventions and most of their tests already
exist and go under every order.

| | A. Move, then split | B. Split as designed (floor, split, then move) | B′. Split cut down, then move |
|---|---|---|---|
| Sequence | framework releases → #41 → #21 → #30 → #31 | #23 → #21 with #17 → framework releases → #41 → #30 → #31 | #21 → #41 → #30 → #31, with the framework work beside #21 |
| Written, then thrown away | Nothing | The whole floor mechanism, guard and tests (#23); the JVM-library convention; the root-POM rewrite; toolchain-resolver removal | The JVM-library convention |
| #23's proposed fix | Met by #41 | Met by hand, then replaced | Met by #41 |
| #21's proofs (§11.2 row 6) | Hold, against the post-move build | Hold as written | Hold, less "root POM rewritten" and "`verifyJavaFloor` passes", which move to #41 |
| Start | Nothing starts until #68, #15 and #20 are released | #23 and #21 start now | #21 starts now |
| Main risk | A framework gap found at the split (the umbrella checks) needs a framework fix release in mid-issue | The floor and the POM rewrite are built twice | #41 moves three modules of two kinds at once |
| What it gives the framework | #15 meets a one-module library first | A finished layout to design against | A finished layout, umbrella included, to design #15 against |

In every order **#30 comes after both #21 and #41**: the move can change sources (detekt findings, KDoc, the marker's
import), and auditing `build-logic`'s tests before #41 deletes them is wasted. **#31 comes after #30**, and its own
"done when" changes with #41 in any order: its smoke matrix names a Kotlin 2.1.20 JVM project and a Kotlin 2.4
multiplatform project (F5).

The reasons §11.2 of the design gives for its order:

| Reason | With #41 in the release |
|---|---|
| The version first; the source change before files move | Done (#26, GeneralTools #20) |
| Each build step changes one thing, checkable only while the layout holds still | **Holds.** Move and split stay separate landings |
| Floor before split, so new modules are made at the floor and never need a toolchain a later unit removes | **Falls.** `jvmToolchain(17)` already yields 17 for a split made now; the framework brings the floor, and its own toolchain, at the move |
| Split last among the build units, so its comparison shows the split alone | "Last" **falls**; the comparison still shows the split alone |
| Review after the split, at the paths that ship | **Holds**, and extends to after the move |
| Release after the review | **Holds** |

Requirement 15 (published output identical except where meant) cannot be shown by byte comparison for #41: the compiler,
every jar and klib, the web stdlib, a new dependency, the POM and the javadoc theme all change. The roadmap §7 proves a
move by naming each difference between what is published before and after.

The "API jars" parts: the javadoc jars exist on the branch already and the move replaces their producer; the plain-Maven
rewrite (#17) is cheaper left to the move, provided #15 carries it.

### F5. The marker and the compiler, and who can still read `3.0.0`

- `markers-core` 1.0.0's JVM variant requires `kotlin-stdlib` 2.3.0 and is JVM-only
  ([module file](https://repo1.maven.org/maven2/io/github/spartanlaboratories/markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.module),
  2026-12-24). **[established]** Kotlin 2.1.20 reads metadata up to 2.2, so it cannot use that stdlib. It is the stdlib
  requirement, not the annotation, that shuts the consumer out. Kotlin 2.2.0 can.
- The annotation is on public API (`com.spartanlabs.geometry.arithmetic`), so the dependency is `api`
  ([framework README, "The markers"](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md#the-markers)) [repo].
- **[established]** A klib written by Kotlin 2.5.0 carries ABI 2.5.0, and a 2.4 compiler refuses it; forward
  compatibility is not guaranteed, and 2.5.0 has no usable option to write the older ABI. Once the whole build compiles
  with the framework's 2.5.0, every web artifact of GeneralTools needs 2.5 consumers, whatever happens to the marker.

| Consumer | Promised today | After #41 |
|---|---|---|
| JVM, compiler | 2.2.0 compiles; 2.1.20 reads (design §2, requirement 3); README: "build with Kotlin 2.1 or newer" | **2.2.0 or later** |
| JVM, Java | 17 | 17 |
| `js`, `wasmJs` | Kotlin 2.4 or newer | **Kotlin 2.5 or newer** |

Keeping GeneralTools' own copy of the marker would keep Kotlin 2.1.20 (at language 2.2, deprecated in 2.5.0) and would
remove the need for #20. It contradicts #41's scope and roadmap §7.5, and it cannot be undone cheaply: moving to
`markers-core` after `3.0.0` changes a released package, a major release.

With the marker in, 2.1.20 is gone, so the reason to stay at language 2.2 goes with it. `3.0.0` can take the markers'
own floor (language and API 2.3, stdlib 2.3.0, read by 2.2.0) and avoid building a new major on a deprecated version.

**Documents that promise otherwise** [repo]:

- GeneralTools [`README.md`](https://github.com/SpartanLaboratories/GeneralTools/blob/56d93e989e/README.md): the target
  table (2.1; 2.4 twice) and two rows of "3.0.0 migration notes".
- GeneralTools design §2 requirement 3, §8.3, §11.3 ("The Kotlin floor"), §11.4 step 3, assumption A3; `impact.md` §1
  and §3.4; the body of #31.
- SpartanGraphics [`README.md`, "What a consumer needs"](https://github.com/SpartanLaboratories/SpartanGraphics/blob/209dc49920/README.md)
  (2.1.20; `js` 2.4), `graphics-core/README.md` (the same), the `[Unreleased]` entry of `CHANGELOG.md`.
- SpartanGraphics `CONTRIBUTING.md` names 2.1.20 only as the consumer of `CompositeConsumerFloorTest`. That test
  compiles a 2.1.20 consumer and asserts the stdlib floor 2.2.0, so it fails once `graphics-core` depends on
  `GeneralTools-core` with the marker.

**For SpartanGraphics and SpartanUI:** a `js` target that takes `GeneralTools-core` has to compile with Kotlin 2.5.0.
That is a compiler bump, not a move onto the framework; SpartanGraphics is on 2.4.21.

### F6. Which artifact a consumer names [repo, design S14 and §8.3]

None is on Maven Central yet; the newest GeneralTools there is 2.2.0.

| Consumer | Coordinate | Note |
|---|---|---|
| Common (multiplatform) code | `io.github.spartanlaboratories:GeneralTools-core` | The only route to `js` and `wasmJs` |
| JVM library | `io.github.spartanlaboratories:GeneralTools-core` | Gradle selects `-jvm`; Maven reaches it through the rewritten root POM |
| JVM application | `io.github.spartanlaboratories:GeneralTools` | The umbrella: core plus desktop, the 2.x coordinate |
| Code that needs `UserActions` only | `io.github.spartanlaboratories:GeneralTools-desktop` | Brings core |

The design gives the umbrella to all JVM consumers. Naming core for a JVM *library* is advice added here: a library that
passes on the umbrella passes AWT automation to everyone downstream.

### F7. The framework's roadmap: needs and orders [repo]

[Roadmap](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/f7a472684f/docs/plans/65-roadmap-after-1-0-0/architecture.md)
§10.1: "'After' in the last column is order, for the reason section 6 gives; every other entry is a need."

| Item | Kind | Stated reason |
|---|---|---|
| #41 needs #68, #15, #20, .github#36 | Need | §7.5; §6 |
| #68 (unit 7) | Needs nothing; its stage is order | "The floor before the multiplatform plugin, and before a released library moves" |
| #15 (unit 12) "After 7" | Order | The plugin it serves "is designed with it in place". §9 names the case for moving it up: "`#15` then follows unit 2 at once, and designs the floor inside itself" |
| #20 (unit 13) "After 3" | Order | Until framework #57, a markers release depends on naming each task by hand |
| Framework #46 and #23 before library moves | Order | The framework meets a fault of its own release before a library does (A1) |
| Unit 14 after the KotlinBottools, WebTools and MyGameTools moves | Order | Landing order as numbered |
| framework #70 (Gradle) | No need for GeneralTools | SpartanGraphics' wrapper only |

The one text that reads against #41 landing before the release is a fallback, not an order: A5 and §9 say that if
`3.0.0` is wanted before #15 can be released, it ships on its own conventions. That fallback is not available here, so
the dependence runs the other way: `3.0.0`, and what waits for it, waits for #68, #15 and #20. §7.5 itself says the
move is made with `3.0.0`, and §10.5 that it is the release the branch already builds. §7.5 also reads as expecting the
split first ("splits the build into a core module and device-family modules before `3.0.0` … so the move meets both
kinds of module"), though the table records no need between #21 and #41.

## How comparable projects do it

- **The framework's markers** (tag `1.0.0`): a multiplatform module with a pinned stdlib, a hand-set
  `TargetJvmVersion` and `dependOnJvmPublication()` for Maven, in
  [`buildframework.multiplatform-library`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-logic/src/main/kotlin/buildframework.multiplatform-library.gradle.kts).
  It is the nearest existing model of what #15 has to give.
- **WebTools** (roadmap §7.3) takes the opposite order to B′ for its own split: "A split made on the framework's plugin
  shapes the modules once." That is the case for order A, and it fits there because WebTools is not waiting to release.
  The same section records that a build has one Kotlin plugin, so a partial move moves every module's compiler.
- **MyGameTools** (roadmap §7.4) treats the build move and the marker replacement as two parts with two version effects,
  and puts the marker in a major release because it drops a 2.1 consumer. `3.0.0` is that major release here.
- **Public libraries on Kotlin 2.5.0** [one source each]:
  [compose-preview-contracts#261](https://github.com/yschimke/compose-preview-contracts/pull/261) (2026-12-14) went back
  to 2.4.21 to keep 2.4 Wasm consumers; [kggml#246](https://github.com/donfuldauer/kggml/issues/246) (2026-12-04) met
  the same for Native and set out to state a minimum consumer version. The first choice is not open to a library on the
  framework.

## Pitfalls

- **Treating #41 as a build-only change.** It moves two consumer floors (F5) and a public annotation's package.
- **Byte-identity proof on the move.** It cannot pass. Write the list of intended differences first.
- **The ABI tool changing under the dumps.** If #15 picks the validator, the dumps and the break-ledger baseline are
  restated again; the two tools list `protected` members of sealed and enum classes differently (design §3.4). The
  validator's original record of tag `2.2.0` is in the branch's history.
- **New gates late.** detekt and `reportUndocumented` arrive with #41. Their findings belong in #41 as far as needed to
  pass, and #30 reviews the result.
- **Being the first upload through the publishing plugin.** The roadmap §11 warns that the first library to upload "may
  meet a refusal that needs a fix release", and §7.2 expects KotlinBottools or WebTools to be first. If #41 and #31 run
  ahead of those moves, an irreversible six-component release is the first one. GeneralTools' design §10 rejects a
  staged upload before the release; being first is a reason to weigh it again.
- **An umbrella check that fails for a structural reason** (F3). Either #15 teaches it multiplatform source sets, or
  `umbrellaJars.modules` leaves core out and GeneralTools keeps its own source-count check.

## Recommendation for this repo

Order B′, with the condition that flips it stated.

1. **#21 now, cut down.** Three modules, the moved sources and tests, the umbrella and its count check, the constraint,
   the module names, the dumps, the release set, the rehearsal repository and component-set assertion. A minimal
   JVM-library convention on the existing `jvmToolchain(17)`, declaring `kotlin-stdlib` 2.2.0 (A17). No
   `-Xjdk-release`, no guard, no POM rewrite, no toolchain-resolver removal.
2. **Put into #15's design** what GeneralTools needs and its issue text does not say: the root-POM rewrite, `wasmJs`,
   the klib dump, test sets on web targets, and the umbrella checks over multiplatform sources. The finished layout from
   step 1 is the concrete case to design them against.
3. **#41 into the integration branch**, closing #23, #17 and #40, with the floor change stated in README, design and
   CHANGELOG.
4. **#30, then #31**, the smoke matrix rewritten for Kotlin 2.2.0 (with 2.1.20 as a recorded negative control) and a
   Kotlin 2.5 multiplatform project.

**Why not move first, the order with no waste:** it puts every part of GeneralTools behind #68, #15 and #20, none of
which is released, while #21 needs none of them; everything that waits for `3.0.0` then waits for the two in series.
What it saves is one short convention. **The choice turns on timing alone:** if the three are released before #21
starts, take order A. Order B, the split as designed, is the one to reject: it hand-builds #23 and #17 just before the
plugins that bring them.

**Links that follow** (B′): #41 becomes a sub-issue of #7, blocked by #21; #30 and #31 blocked by #41; #23 closed by
#41 and its blocks on #21 and #31 removed; #17 moved from under #21 to #41. For order A: #21 blocked by #41 in place of
#23, #30 and #31 also blocked by #41, and #17 re-checked after the split. The link from #41 to .github#36 is a release
need: nothing is published from the integration branch, so it could sit on #31.

**On Maven Central before #41 starts:**

- One framework version holding #68 and #15: `build-base`, `build-publishing`, `build-jvm-library`, `build-catalog`,
  the new multiplatform plugin module (#15 names it `build-multiplatform-library`) and their plugin markers. Plugins of
  different framework versions do not work together.
- A markers release with #20: `markers-core`, `-jvm`, `-js`, `-wasm-js`.
- Any fix release the framework needs for the items in step 2 that the first release lacks.

## Load-bearing claims

1. Forward compatibility of klibs is not guaranteed.
   "Forward compatibility is not guaranteed. For example, the 2.0.x compiler is not guaranteed to read binaries produced
   by the 2.1.x compiler."
   [Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html), read 2026-12-25.
2. A 2.4 compiler refuses 2.5.0 web klibs.
   "A 2.5 build writes Wasm klibs at ABI 2.5.0, and a Kotlin 2.4 compiler refuses them"
   [compose-preview-contracts#261](https://github.com/yschimke/compose-preview-contracts/pull/261), 2026-12-14.
3. The same, from a second project.
   "The current Kotlin compiler can consume libraries having ABI version <= 2.4.0"
   [kggml#246](https://github.com/donfuldauer/kggml/issues/246), 2026-12-04.
4. The custom ABI version flag does not help.
   "This option does not affect KLIB ABI. Neither allows it making a KLIB backward-compatible with older ABI versions."
   [`CommonKlibBasedCompilerArguments.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/compiler/arguments/src/org/jetbrains/kotlin/arguments/description/CommonKlibBasedCompilerArguments.kt),
   v2.5.0.
5. Exporting an older klib ABI is not a released feature.
   "ExportKlibToOlderAbiVersion(sinceVersion = null, forcesPreReleaseBinaries = true, issue = \"KT-76131\","
   [`LanguageVersionSettings.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/core/language.version-settings/src/org/jetbrains/kotlin/config/LanguageVersionSettings.kt),
   v2.5.0 (2026-12-02).
6. The marker requires stdlib 2.3.0 on the JVM.
   "\"module\": \"kotlin-stdlib\", \"version\": { \"requires\": \"2.3.0\" }" (line breaks removed)
   [`markers-core-jvm-1.0.0.module`](https://repo1.maven.org/maven2/io/github/spartanlaboratories/markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.module).
7. A 2.1.20 compiler reads metadata up to 2.2.
   "Compiler of deployVersion X (INSTANCE) with LV Y (metadataVersionFromLanguageVersion) * can read metadata with
   version <= max(X+1, Y)" and "val INSTANCE = MetadataVersion(2, 1, 0)"
   [`MetadataVersion.kt`](https://github.com/JetBrains/kotlin/blob/v2.1.20/core/metadata/src/org/jetbrains/kotlin/metadata/deserialization/MetadataVersion.kt),
   v2.1.20.
8. JVM and other platforms differ in who can read a library.
   "On the JVM, consumers can use any compiler version from the previous language version onwards." and "On other
   platforms, consumers can use a compiler version the same as the library's configured language version or any later
   version."
   [Kotlin API guidelines, backward compatibility](https://kotlinlang.org/docs/api-guidelines-backward-compatibility.html),
   read 2026-12-25.
9. Kotlin 2.5.0 deprecates language 2.2.
   "Kotlin 2.5.0 starts the deprecation cycle for the `-language-version=2.2` compiler option."
   [Compatibility guide for Kotlin 2.5](https://kotlinlang.org/docs/compatibility-guide-25.html).
10. The Kotlin plugin's ABI validation is Experimental in 2.5.0.
    "The ABI Validation DSL is experimental and may be changed or removed in any future release."
    [`ExperimentalAbiValidation.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin-api/src/common/kotlin/org/jetbrains/kotlin/gradle/dsl/abi/ExperimentalAbiValidation.kt),
    v2.5.0.
11. Framework 1.0.0 publishes Kotlin/JVM libraries only.
    "**What the plugin does not publish** is any module that is not a Kotlin/JVM library: a Kotlin Multiplatform module,
    a Gradle plugin, a version catalog, a platform, and a module without the Kotlin JVM plugin."
    [README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md), tag `1.0.0`.
12. Its umbrella checks read `src/main/kotlin` only.
    "What a jar must hold is taken from the modules' own source files, the Kotlin files under each module's
    `src/main/kotlin`."
    [`UmbrellaJarScan`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/build-publishing/src/main/kotlin/com/spartanlabs/build/publishing/UmbrellaJarScan.kt),
    tag `1.0.0`.
13. Its API reference fails on undocumented public declarations.
    "A warning fails it, such as one for a public declaration without KDoc or for a link that leads nowhere."
    [README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/README.md), tag `1.0.0`.
14. `markers-core` has no web target yet.
    "One target, the JVM, published as `io.github.spartanlaboratories:markers-core-jvm`."
    [`markers-core/CHANGELOG.md`](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/1.0.0/markers-core/CHANGELOG.md),
    1.0.0, 2026-12-24.
15. Framework 1.0.0 is the only published version, and there is no multiplatform plugin module.
    "<latest>1.0.0</latest>"
    [`build-publishing` metadata](https://repo1.maven.org/maven2/io/github/spartanlaboratories/build-publishing/maven-metadata.xml),
    read 2026-12-25; `build-multiplatform-library` has no metadata there.

## Gaps

- **#15 and #68 have no design.** Which targets #15 supports (`wasmJs` above all), its ABI tool, whether it rewrites the
  root POM, how test sets work on web targets, and how #68 treats the web stdlib and a dependency that raises the JVM
  stdlib above the stated floor are all open. F3 rests on issue texts and the roadmap for these.
- **No build was run.** The number of detekt and undocumented-declaration findings on GeneralTools' sources is unknown,
  so the size of #41 is too.
- **A Kotlin 2.2.0 consumer of the combined set** (2.2 or 2.3 classes, stdlib 2.3.0) rests on the compiler's reading
  rule; #31's smoke matrix is the proof.
- **Signing.** The framework's README names in-memory key properties; GeneralTools' release steps use a key-ring file.
  Whether the key-ring file still works through the publishing plugin was not established.
- **No durations** for the framework work, which is what the choice between A and B′ turns on.
- **No outside convention** for "move the build before or after a module split" was established. The order here rests
  on these repositories' facts.
