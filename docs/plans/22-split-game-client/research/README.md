# Research: the split of the game client

- **Issue:** [SpartanLaboratories/SpartanGraphics#22](https://github.com/SpartanLaboratories/SpartanGraphics/issues/22),
  "Roadmap: split the game client into SpartanGraphics, SpartanUI and MyGameClient".
- **Baseline**, the commits these findings read on 2026-12-25:

  | Repository | Branch | Commit |
  | --- | --- | --- |
  | SpartanLaboratories/SpartanGraphics | `main` | `209dc49920` |
  | SpartanLaboratories/SpartanUI | `main` | `a461d4e988` |
  | SpartanLaboratories/GeneralTools | `feat/issue-7-kotlin-multiplatform`, where `3.0.0` is built | `56d93e989e` |
  | SpartanLaboratories/GeneralTools | `master`, at `2.2.0` | `c196d1a80d` |
  | SpartanLaboratories/SpartanLabsBuildFramework | `main` | `f7a472684f` |
  | SpartanLaboratories/WebTools | `master` | `bf50b40a53` |
  | SpartanLabsGaming/MyGameClient | `master` | `02974acd8f` |
  | SpartanLabsGaming/MyGameTools | `master` | `30e3109177` |
  | SpartanLabsGaming/MyGameServer | `master` | `ac3135eede` |

- **Citations:** issues as `owner/repo#n`, documents by path and section, code by symbol; outside
  sources at a pinned tag, version or date.

This file holds the research questions behind the roadmap's design, then the verification of the
outside-world claims their answers rest on, then a topic-by-topic summary. Each question's findings
live in the file it names.

---

## What the roadmap holds

The source is the split plan,
[`docs/plans/spartan-libraries-split.md`](../../spartan-libraries-split.md), whose stages are named
G1 to G7 (SpartanGraphics), U1 to U6 (SpartanUI) and C1 to C5 (the game client).

- **SpartanGraphics.** The issue SpartanLaboratories/SpartanGraphics#1 holds G1 to G7, as its
  sub-issues #3 (landed) to #9; SpartanLaboratories/SpartanGraphics#2 holds the phase after it,
  `0.2.0`.
- **SpartanUI and the game client.** One tracking issue in each repository holds that repository's
  stages. A stage gets an issue of its own once its tracking issue has a design.
- **GeneralTools `3.0.0`**, the multiplatform release SpartanLaboratories/GeneralTools#7 leads to,
  goes out with GeneralTools' build on the organization's build framework
  (SpartanLaboratories/GeneralTools#41). The basic types of `graphics-core` come from it.
- **GameTools moves to GeneralTools 3 in a major release of its own,** as soon as `3.0.0` is out and
  ahead of its network change. The game client takes that release in C1 and keeps its own networking
  until GameTools has a client-side session (SpartanLabsGaming/MyGameTools#132). What GameTools
  planned as `6.0.0` takes the next major number.
- **SpartanGraphics `0.1.0`** (#9) is released after C1, when the game client draws the world with
  `graphics-desktop`.
- **The game server moves to the new wire format** in the same roadmap, so that client and server can
  run together after the client's networking is replaced.
- **Every need between two pieces of work is one of two kinds:** met when the needed work lands on
  its default branch, or met only when a version of a named artifact is on Maven Central. A plain
  order, where neither needs the other, is stated as an order.

---

## Sources reused

These findings answer parts of the questions below and are cited by path rather than researched
again.

| Topic | What it settles | Where |
| --- | --- | --- |
| Composite consumers of SpartanGraphics | Gradle substitutes by `group:name` alone, so a consumer names the root coordinates and needs no rule; the consumer floor is Gradle 9.0.0 | [`build-logic-and-version-catalog.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/research/build-logic-and-version-catalog.md) F6, [`README.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/research/README.md) "What composite consumers get" |
| The game client with SpartanGraphics included | A copy of the client builds with `includeBuild("../SpartanGraphics")`, on Gradle 9.0.0 and on 9.9.4, with Kotlin 2.1.20 | [`final-implementation.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md) §4.3, M3, M4 and M10 |
| Consumer floors of the libraries | JVM consumers on Kotlin 2.1.20 or later; `js` consumers on Kotlin 2.4 | [`toolchain-versions-and-pins.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/research/toolchain-versions-and-pins.md) F6 |
| Per-target coordinates and the BOM | Per-target coordinates are never substituted in a composite | [`kmp-bom-alignment.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/research/kmp-bom-alignment.md) |
| What the game client, SpartanUI and other consumers need of SpartanGraphics | The consumers' needs behind the phases of the roadmap document | [`docs/roadmap/research/consumer-needs-and-dependencies.md`](../../../roadmap/research/consumer-needs-and-dependencies.md) |

---

## Questions

### 1. Building against a library that has no release yet

**How do SpartanUI and the game client build against SpartanGraphics, and the client against
SpartanUI, before those libraries have a release: on a development machine, in a git worktree and in
continuous integration?**

- **Options**
  - a composite build that includes the sibling checkouts, with a path that can be overridden where
    there is no sibling;
  - the same composite in CI, from a second checkout in the workflow, of the default branch or of a
    pinned commit;
  - snapshot versions, on Maven Central's snapshot repository or on another;
  - a local or committed file repository that holds the unreleased artifacts.
- **An answer has to work for**
  - a JVM consumer, the game client: Gradle 9.0.0 and Kotlin 2.1.20 today, its compiler moving with
    SpartanLabsGaming/MyGameClient#9;
  - a multiplatform consumer, SpartanUI's `ui-core`, with `jvm` and `js { nodejs() }` targets and
    `api(graphics-core)` in its common code;
  - two included builds of which one includes the other: the client includes SpartanGraphics and
    SpartanUI, and SpartanUI includes SpartanGraphics;
  - builds that both apply the build framework, at the same version and at different ones, and a build
    on the framework beside one that is not;
  - a consumer that later publishes: the version of `graphics-core` in the POM and module metadata of
    `ui-core` has to be a published one.
- **What settles it:** Gradle's documentation and its own tests for nested and repeated inclusion and
  for plugin class loading; the Kotlin Gradle plugin's documentation, issue tracker and tests for a
  multiplatform module that takes a multiplatform module of another build; the build framework's
  documents; comparable multi-repository libraries; what Sonatype's Central Portal says of snapshots.
- **Findings:** [`building-against-unreleased-libraries.md`](building-against-unreleased-libraries.md)

### 2. GeneralTools' move onto the build framework inside `3.0.0`

**Where does the move of GeneralTools' build onto the build framework
(SpartanLaboratories/GeneralTools#41) stand among what is left of `3.0.0`, and what of that work does
it take over?**

- **What is left of `3.0.0`:** the Java floor (#23), the split into `GeneralTools-core`,
  `GeneralTools-desktop` and the umbrella `GeneralTools` (#21, with the API jars of #17), the review
  of the built units (#30) and the release (#31), all in GeneralTools' integration branch.
- **Options**
  - the move first, then the split on the framework's plugins;
  - the split first, on GeneralTools' own build, then the move of all modules;
  - the Java floor and the API jars taken over by the move, or finished before it.
- **An answer has to respect**
  - no work written twice: a part the framework's plugins bring is not built by hand just before;
  - the review covers the build that is released;
  - `master` stays at `2.2.0` until the release merges the integration branch;
  - the framework artifacts the move applies are on Maven Central when it starts;
  - `3.0.0` keeps its promised consumers, or the change to them is stated.
- **What settles it:** GeneralTools' design
  (`docs/plans/7-kotlin-multiplatform/architecture.md` on the integration branch), the state of that
  branch's build, the open issues of both repositories, and the framework's documents and planned
  multiplatform plugin (SpartanLaboratories/SpartanLabsBuildFramework#15, #20 and #68, and
  SpartanLaboratories/.github#36).
- **Findings:** [`generaltools-build-move.md`](generaltools-build-move.md)

### 3. GameTools' next two major releases

**What does GameTools' major release on GeneralTools 3 change for GameTools, the game client and the
game server, what does the major release with the new wire format need after it, and what does each
consumer need at each step?**

- **Options**
  - for GameTools' network change (SpartanLabsGaming/MyGameTools#124) and its client-side session
    (#132): directly after the GeneralTools 3 release, or after the physics and vision features its
    text puts before it;
  - for the other breaking changes that wait for a major release: with the GeneralTools 3 release, or
    with the one after it;
  - for the server: straight to the new wire format, or first to the GeneralTools 3 release.
- **An answer has to respect**
  - semantic versioning as the organization states it: a breaking change is a major release, except
    behind an experimental marker;
  - the GeneralTools 3 release stands alone and comes first;
  - a client and a server that are released apart still understand each other, or the break is stated;
  - the game client's GeneralTools and GameTools' GeneralTools are one major version.
- **What settles it:** the sources of GameTools, the client and the server at the baseline; GameTools'
  roadmap, milestones, open issues and pull requests, the plan for #124 among them; the published
  WebTools artifacts.
- **Findings:** [`gametools-releases.md`](gametools-releases.md)

### 4. What each stage of SpartanUI and the client needs

**Which stage of SpartanGraphics does each of U1 to U6 and C1 to C5 need, given what #4 to #9 now
bring and what the client's code holds today, and which statements of the split plan still hold?**

- **Options:** for each stage, the needs the split plan gives it, or fewer or more of them, each met by
  a landing or only by a published version.
- **An answer has to respect**
  - the scope of SpartanGraphics' stages as their issues state it now, which has grown since the split
    plan was written (text measurement, `assets-core` and `graphics-test` among it);
  - SpartanUI depends on `graphics-core` and never on a backend;
  - the client's open issues and its open pull request keep their own scope;
  - no stage waits, directly or through others, for itself.
- **What settles it:** the split plan's stages and code mapping, the open issues, the roadmap
  document's later decisions, SpartanUI's documents and vocabulary, and the client's sources and tests.
- **Findings:** [`stage-needs.md`](stage-needs.md)

---

## Verification results

The load-bearing claims of the four findings files are claims about the outside world: Kotlin, Gradle,
Maven Central, published artifacts and other projects. Each was checked against its source on
2026-12-25.

| Findings | Claims | Hold | Unclear | Fail |
| --- | --- | --- | --- | --- |
| [`building-against-unreleased-libraries.md`](building-against-unreleased-libraries.md) §7 | 1 to 25 | all | – | – |
| [`generaltools-build-move.md`](generaltools-build-move.md) "Load-bearing claims" | 1 to 15 | all | – | – |
| [`gametools-releases.md`](gametools-releases.md) §7 | L1 to L13 | 12 | L9 | – |
| [`stage-needs.md`](stage-needs.md) §7 | 1 to 5 | 4 | – | 4 |

- **Fails: `stage-needs.md`, claim 4.** The quoted sentence is about the transitional code of a
  Strangler Fig migration, not about Branch by Abstraction. What it supports is that one author judges
  a Strangler Fig migration's transitional code worth its cost. No recommendation rests on it.
- **Unclear: `gametools-releases.md`, L9.** The published jars were not opened for the check. What is
  certain is that the published `5.1.0` is not the `v5.1.0` tag: the tag has no `gametools-world`
  module and no `Intent`, `UniformGrid` or `Space`, and the files on Maven Central are dated
  2026-09-16, after it. Which commit was published stays an inference; the sources at `d14f987db9`
  match what the claim quotes. No recommendation rests on the commit.

**Claims that hold, but reach further or less far than their quote:**

| Claim | What to take from it |
| --- | --- |
| `generaltools-build-move.md` 2 and 3 | The refusal is in the compiler's own source as well: at Kotlin 2.4.21, the newest 2.4 release, the web libraries' loader accepts at most ABI version 2.4.0, and no option of the consumer lifts that. Claim 3 is about Native libraries. |
| `generaltools-build-move.md` 4 and 5 | There are two ways to write an older ABI and neither serves a release: one changes no web library, the other is experimental and marks its output as pre-release. Lowering the language version alone does not lower the ABI. |
| `generaltools-build-move.md` 7 | By the same rule Kotlin 2.2.0 reads metadata up to 2.3. A Kotlin 2.2.0 consumer of a 2.3.0 standard library is therefore covered, and `gametools-releases.md` L6, which calls it best effort, is too cautious there. |
| `generaltools-build-move.md` 11 | The statement is about the framework's publishing plugin. The framework's own build does publish a multiplatform module, `markers-core`. |
| `gametools-releases.md` L3 | The quoted table is about `webtools-udp` 1.x. GameTools' present `WebTools:2.0.0c` answers with the same bare `REGISTERED`, so the table carries over. |
| `gametools-releases.md` L4 | The same entry says that the reply to the handshake itself stays unscreened. |
| `gametools-releases.md` L13 | The rule says when a major release is due. That a dependency's major release is its consumers' major release, where its types are in their public API, is an inference from it. |
| `building-against-unreleased-libraries.md` 7 | That `ORG_GRADLE_PROJECT_*` variables reach included builds is inferred from the list of sources, not stated. |
| `building-against-unreleased-libraries.md` 12 | One open report. That each settings file has to include everything its own modules depend on is an inference from it. |
| `building-against-unreleased-libraries.md` 15 and 16 | Gradle 9.9.4, SpartanGraphics' wrapper, is above the documented range of Kotlin 2.4.21 and of 2.5.0. The framework expects later releases of Gradle 9 to work. |
| `building-against-unreleased-libraries.md` 25 | Read from source; no publication was made. |

The statements about these repositories' own code and issues that the summary rests on were read twice
at the baseline commits.

---

## Summary

### Building before the first releases

**Composite builds, until each library has a release.** Every consumer's settings file includes the
sibling library's directory, taken from a Gradle property (`spartanGraphicsDir`, `spartanUiDir`) and
defaulting to `../<Name>`; a publication runs with the siblings switched off. Gradle treats one
directory as one build, so the client can include both libraries while SpartanUI includes
SpartanGraphics, as long as all settings files reach it by the same path. In CI the two repositories
are checked out side by side, the sibling at a pinned commit of its default branch
([findings, §6](building-against-unreleased-libraries.md#6-recommendation)).

- **What it means for the order of work:** between SpartanGraphics, SpartanUI and the game client every
  need before a release is met by a landing. A published version is needed only for what comes from
  Maven Central in any case (GeneralTools, GameTools, the build framework) and for SpartanUI's own
  release, whose metadata has to name a published `graphics-core`.
- **SpartanUI's compiler** has to be at least as new as SpartanGraphics', because web libraries are
  compatible in one direction only.
- **First proven** by SpartanUI's first stage (a multiplatform consumer, the two-checkout workflow, the
  generated metadata) and by the client's first stage (three builds together, and the client's Gradle
  running the framework's plugins).
- **What does not fit:** snapshots, a committed file repository and `mavenLocal()` need a publication
  for every change; a git submodule gives the client two SpartanGraphics directories, which Gradle
  refuses.

### What each stage needs

The needs per stage, with the split plan's corrected
([findings, §3.2](stage-needs.md#32-needs-per-stage)):

| Stage | Met by landing | Met only by a published version |
| --- | --- | --- |
| U1 build skeleton | G1 (landed) | the build framework release with the multiplatform library plugin |
| U2 element tree | U1, G3 | – |
| U3 dispatch | U2, G4 | – |
| U4 built-in elements | U3 | – |
| U5 scrolling | U2, U3, G4 | – |
| U6 SpartanUI `0.1.0` | U1 to U5 | `io.github.spartanlaboratories:graphics-core` `0.1.0` (G7) |
| C1 the library code replaced | G5, SpartanLabsGaming/MyGameClient#9 | `io.github.spartanlabsgaming:gametools`, the major release on GeneralTools 3 |
| C2 game UI | C1, U4 | – |
| C3 game visuals | C1, C2 | – |
| C4 audio | C1, G6 | – |
| C5 documents | C1 to C4 | – |

- **C1 needs no `ui-core`;** C2 is the first stage that uses it. C3 needs C2, because the click markers
  and the outline follow the viewport's clicks and selection.
- **The stages have no circular wait, but whole tracking issues make one.** SpartanGraphics#1 closes
  with G7, which waits for C1, so nothing C1 depends on may wait for #1. The client's tracking issue may
  not wait for SpartanUI's: U6 waits for G7, G7 for C1
  ([findings, §3.6](stage-needs.md#36-the-graph-and-why-it-has-no-cycle)).
- **C1 takes the camera controls:** wheel zoom, edge panning, Escape, and a click that logs what it
  picked. Zoom and Escape are on no stage of the split plan, and C1 is what `0.1.0` is judged by.
- **C2 before U6.** SpartanUI has no screen of its own; C2 is where its elements are first seen.
- **The API jar Maven Central asks of U6** (the open half of SpartanLaboratories/SpartanUI#2) comes with
  the framework's publishing plugin, once that publishes multiplatform modules.
- **Two library parts are on no stage:** a texture named by its asset, with a fallback, reachable from
  common code (C1, U2 and U4 use it), and the default font's metrics without a backend (the tests of U2
  to U4, on `js` too). They belong in the designs of G3 and G4
  ([findings, §3.9](stage-needs.md#39-two-unassigned-library-parts)).
- **The client is unplayable from C1 to C3.** The last commit before C1 is tagged, so that a playable
  client stays at hand.

### GeneralTools `3.0.0` on the build framework

**The module split first, then the move, then the review and the release:** #21, #41, #30, #31, all in
GeneralTools' integration branch, where `3.0.0` is
([findings, "Recommendation for this repo"](generaltools-build-move.md#recommendation-for-this-repo)).

- **The split needs nothing that is missing today,** so it can run beside the framework's own work, and
  its finished layout is a real case for the design of the framework's multiplatform plugin. It leaves
  out the Java floor and the rewritten root POM, which the framework brings. What it writes and the move
  then replaces is one short convention for JVM libraries.
- **The move takes over** the Java floor (#23), the POM's `scm` address (#40), the API jars (the half of
  #19 that is about them) and, where the framework's plugin rewrites the root POM, the plain Maven
  consumer (#17).
- **Before the move starts, Maven Central has to hold** a framework release with
  SpartanLabsBuildFramework#15 and #68, and a release of `markers-core` with `js` and `wasmJs`
  (SpartanLabsBuildFramework#20).
- **SpartanLabsBuildFramework#15 does not say everything the move needs of it:** the root POM rewritten
  for plain Maven, `wasmJs` beside `js`, the dump of the web API, test sets on web targets, and the
  umbrella checks over a multiplatform module's sources.
- **The consumers of `3.0.0` change.** JVM consumers need Kotlin 2.2.0 in place of 2.1.20, because the
  framework's marker asks for the 2.3.0 standard library. `js` and `wasmJs` consumers need Kotlin 2.5 in
  place of 2.4, because the framework compiles with 2.5.0. GeneralTools' README, design and #31 and
  SpartanGraphics' README and changelog promise the older ones
  ([findings, F5](generaltools-build-move.md#f5-the-marker-and-the-compiler-and-who-can-still-read-300)).
- **What does not fit:** the split as designed, with the floor before it, builds the floor and the POM
  rewrite by hand just before the plugins that bring them. The move before the split writes nothing
  twice, but nothing of GeneralTools could then start until three framework issues are released; it is
  the better order only if they are released before the split starts.

### SpartanGraphics on the build framework before its basic types

**SpartanGraphics#20 comes before G2 (#4), as a need.** G2 puts GeneralTools' types into
`graphics-core`'s common code, which has a `js` target. GeneralTools' web libraries will be written by
Kotlin 2.5.0, and SpartanGraphics' compiler, Kotlin 2.4.21, refuses them. #20 brings the framework's
Kotlin 2.5.0.

- **The cost is small.** What #20 waits for, GeneralTools `3.0.0` waits for as well, but for
  SpartanLabsBuildFramework#70, so it can run beside GeneralTools' own move. Moved before G2, the build
  has three modules to change; moved last before the release it has seven.
- **What does not fit:** raising the compiler alone inside G2 changes the same build twice.
- **SpartanGraphics' promised consumers change:** `js` consumers need Kotlin 2.5 from #20 on, because
  every web library Kotlin 2.5.0 writes has its ABI version, and JVM consumers need Kotlin 2.2.0 from G2
  on. Nothing of SpartanGraphics is released, so nothing breaks.

### GameTools' two major releases

**`6.0.0` is the release on GeneralTools 3, `7.0.0` the one with the new wire format**
([findings, §6](gametools-releases.md#6-recommendation-for-this-repo)).

- **`6.0.0` can follow GeneralTools `3.0.0` at once.** Nothing half built is on `master`, and `master`
  already breaks the published `5.1.0`, so no release of the 5 line is left to wait for. It depends on
  `GeneralTools-core`, and it takes `markers-core` in place of GameTools' own marker before a release
  carries that one.
- **The new wire format needs no physics, vision or combat.** MyGameTools#124 needs `webtools-udp`,
  which is published, and `6.0.0` out before it.
- **`7.0.0` takes three breaking changes in one release:** the wire format (#124), a module
  `gametools-protocol` that holds the wire types without the server, and the client-side session
  `GameClient` (#132) in it. No issue holds the module. Each version-bumping landing on `master` is
  released by itself, so the three have to reach `master` together or they become several major releases.
- **Old and new do not mix from `7.0.0` on.** Over the present format a client and a server on 5 and 6
  understand each other. With `7.0.0` every pair of old and new fails at the handshake
  ([findings, §3.7](gametools-releases.md#37-compatibility-at-each-step-read-in-code-not-run)).
- **What does not fit:** the client on `7.0.0` with its own networking, which would have to be ported to
  a transport it is about to drop.

### The game server and the client's networking

- **The server goes from `5.0.0` to `7.0.0` in one step,** after its compiler
  (SpartanLabsGaming/MyGameServer#15). `6.0.0` gives it nothing. The `Stop` command no longer halts a
  unit whose destination was set directly, which one of its tests will show.
- **Every push to the server's `master` deploys it,** so that landing changes the live wire format. It
  belongs after the client's stages, which are tried against a server on the present format, and directly
  before the client's own switch.
- **The client then names `gametools-protocol`** in place of `gametools`, and drops its socket code.

### What still holds of the split plan

The module split, SpartanUI on `graphics-core` alone, separate versions from `0.1.0`, the packages, the
needs of U2, U3, U5, C4 and C5, and the client keeping its networking through C5 all hold. What does not
is listed statement by statement in [findings, §3.8](stage-needs.md#38-statements-of-the-split-plan-that-no-longer-hold):
releases by hand, `build-logic` and rule copies in each repository, branch names, test levels, several
type names, and the needs corrected above. For element names SpartanUI's copy of the plan is the newer
one.

### What stays open

- **The framework's multiplatform plugin has no design yet.** Its targets, its API dump and its test
  sets on web targets are open, and GeneralTools, SpartanGraphics and SpartanUI all wait for it.
- **No build was run for these findings.** The size of GeneralTools' move (new static checks and
  documentation checks over existing code) is unknown, and the three-build composite is first seen in the
  client.
- **The first upload through the framework's publishing plugin** could be GeneralTools `3.0.0`, an
  irreversible release of six components, unless another library releases through it first.
- **Whether the constraint in GeneralTools `3.0.0` lifts the older GeneralTools that `WebTools` asks
  for** is untested until it is published; GameTools excludes it or proves it.
- **How the game protocol states its version** is open, and has to be settled before the first
  `GameClient` is released.
