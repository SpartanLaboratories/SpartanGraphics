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
