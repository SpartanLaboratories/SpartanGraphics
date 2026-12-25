# Systems design: the split of the game client

Covers: [SpartanLaboratories/SpartanGraphics#22][sg22], "Roadmap: split the game client into SpartanGraphics, SpartanUI
and MyGameClient".

This document orders the work that turns the game client into two libraries and an application on them: SpartanGraphics
up to `0.1.0` and `0.2.0`, SpartanUI up to `0.1.0`, the game client on both, and what the three need first from
GeneralTools, the build framework, GameTools and the game server. It designs no unit: each unit has, or gets, an issue
of its own in the repository its work lands in, and its design or plan is written there.

Status: systems design — implementation plans to follow.

Related: the split plan, [`../spartan-libraries-split.md`](../spartan-libraries-split.md), whose stages G1 to G7
(SpartanGraphics), U1 to U6 (SpartanUI) and C1 to C5 (the game client) this roadmap orders; the findings it rests on,
[`research/README.md`](research/README.md); SpartanGraphics' roadmap document,
[`../../roadmap/vision-and-roadmap.md`](../../roadmap/vision-and-roadmap.md), sections 3 and 6; what G1 built, in
[`consequences.md`](../1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md) and
[`final-implementation.md`](../1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md) of its folder;
the build framework's roadmap, [its `architecture.md`][bf-roadmap]; GeneralTools' design of `3.0.0`,
[its `architecture.md`][gt-design]; and GameTools' roadmap document, [`docs/framework-vision-and-roadmap.md`][mgt-roadmap].
A path in another repository is given from that repository's root, in the row or paragraph that names the repository.

**Terms.** A *tracking issue* is an issue whose parts are its sub-issues; it closes with the last of them. A *unit* is
an issue or a tracking issue that this roadmap orders. A *stage* is a part of a tracking issue: G2, U1, C1. A unit
*needs* another when it cannot land without it. A need is met in one of two ways:

- **L**, by landing: the needed work is on its default branch;
- **P**, by a published version: Maven Central serves the version of a named artifact that the needed work's landing
  gave it.

Where a unit only comes *after* another, neither needs the other, and the entry says "after". A *sibling checkout* is
a library's repository checked out beside its consumer's and included in the consumer's build, which is how a consumer
builds against a library that has no release yet; Gradle calls the result a composite build. A library's *consumer
floor* is the oldest Kotlin, or Java, that a consumer can compile against it with.

## 1. Requirements

One ordered roadmap over the whole split:

- **One roadmap holds all of it.** SpartanGraphics ([#1][sg1] with its open stages, then [#2][sg2]), SpartanUI (U1 to
  U6), the game client (C1 to C5), and what they need from other repositories. An open issue that already covers a part
  is taken in, as it is or amended. The rest is new. Each unit is linked to what it needs.
- **One tracking issue for SpartanUI and one for the game client.** Each body lists its stages and what each waits
  for. A stage gets an issue of its own once its tracking issue has a design.
- **GameTools moves to GeneralTools 3 in a major release of its own**, as soon as GeneralTools `3.0.0` is out and ahead
  of GameTools' network change. The client takes that release in C1 and keeps its own networking until GameTools has a
  client-side session. The new wire format, planned for `6.0.0`, takes the next major number and does not wait for the
  combat package planned beside it ([#71][mgt71], with [#78][mgt78] and [#79][mgt79]).
- **GeneralTools `3.0.0` is released from a build on the build framework** ([GeneralTools#41][gt41]). It waits for the
  framework's multiplatform plugin ([#15][bf15]), its setting for a consumer floor ([#68][bf68]), the web targets of
  `markers-core`, which holds the organization's `@SupportedExtension` marker ([#20][bf20]), and the release process
  ([.github#36][gh36]). Released that way, `3.0.0` is read from Kotlin 2.2.0 on the JVM, where its documents promise
  2.1.20, and from Kotlin 2.5 on `js` and `wasmJs`, where they promise 2.4.
- **SpartanGraphics `0.1.0` ([#9][sg9]) is released once the client draws the game world on it**, which is C1. It does
  not wait for C2 to C5.
- **SpartanUI `0.1.0` is released once the client's interface runs on it**, which is C2. SpartanUI has no screen of its
  own to show its elements on first.
- **The game server moves to the new wire format inside this roadmap**, as one issue, and the client's networking is
  replaced by GameTools' client-side session after it.
- **The roadmap ends** with SpartanUI `0.1.0`, the client's C5, the client built on the published versions of both
  libraries, its switch to `GameClient`, and SpartanGraphics `0.2.0` ([#2][sg2]). SpartanUI `0.2` and the client on
  SpartanGraphics `0.2.0` are follow-ups. The client's open pull request [#3][mgc3], and work in that repository that
  is not committed yet, land or are dropped before C1.
- **A plan only.** This document changes no code in any repository.

**What the order holds to:**

- **A link is a need.** Between two units a *blocked by* link says that one cannot land without the other. An order
  that is no need gets no link: this document states it, and it holds the later unit back as a link does. The sequence
  of the list in section 10.1 holds nothing back by itself.
- **A link or an order holds until the issue it names is closed.** A tracking issue closes with its last sub-issue, so
  whatever waits for a tracking issue waits for its last stage.
- **A tracking issue is designed before its stages are worked**, as a piece of work of its own, with the sub-issues it
  already has as input. What holds the tracking issue back holds that design back too.
- **Every landing that moves a version is released by itself**, automatically, within seven releases a month for each
  Maven Central namespace. Several breaking changes are one major release only as sub-issues of one tracking issue,
  landed in its branch and merged into the default branch together.
- **An issue has one parent**, and can be a unit of more than one roadmap
  ([Planning large work][pol-planning]).

**Acceptance criteria:**

1. Every stage of the split plan and every open issue section 2 names has a place: a unit, a part of a unit, or a named
   follow-up with its order.
2. Every need is marked L or P, every P names its artifact, and every order that is no need is called one.
3. Worked one unit at a time or side by side, the order comes to no standstill, releases SpartanGraphics `0.1.0` never
   before C1, and releases SpartanUI `0.1.0` never before C2.
4. Every statement about a build names the file it was read in, at the commit section 2.1 gives, and every statement
   about an issue names the issue.
5. Work that has no issue is named as new, with the repository its issue belongs in.
6. No choice is left open. Where one could be reopened, section 9 says by what.
7. The document changes no code and files no issue.

## 2. Current state

The issue lists and links of every repository named here were read on 2026-12-25, and each repository at the commit
section 2.1 gives.

### 2.1 The repositories

| Repository | Read at | What is there | Open, and what it covers |
|---|---|---|---|
| SpartanLaboratories/SpartanGraphics | `main` `209dc49` | G1 has landed ([#3][sg3], closed 2026-12-23). Three modules, `graphics-bom`, `graphics-core` (`jvm`, `js`) and `graphics-desktop`, with no Kotlin source yet (`settings.gradle.kts`). Conventions of its own in `build-logic`. Kotlin 2.4.21 with a consumer floor of 2.2.0 (`gradle/libs.versions.toml`, `kotlin` and `kotlin-floor`), Gradle 9.9.4 (the wrapper's properties). Unreleased, at `0.1.0-SNAPSHOT` (`gradle.properties`) | [#1][sg1], tracking: G2 to G7 are [#4][sg4] to [#9][sg9]. [#2][sg2], tracking: `0.2.0`, no sub-issue yet. [#20][sg20]: the build's move onto the framework. Beside them [#15][sg15], [#18][sg18], [#21][sg21] |
| SpartanLaboratories/SpartanUI | `main` `a461d4e` | Documents only: a README, a copy of the split plan, and the element vocabulary `docs/nomenclature/ui.md`. No build | [#2][sui2]: the API reference and the project site |
| SpartanLaboratories/GeneralTools | `master` `c196d1a`; `feat/issue-7-kotlin-multiplatform` `56d93e9` | `master` is one JVM module, published as 2.2.0. The branch builds `3.0.0` as one multiplatform module (`jvm`, `js`, `wasmJs`) on conventions of its own: Kotlin 2.4.21 with a floor of 2.2.0 (`gradle/libs.versions.toml`), Gradle 9.0.0. Of [#7][gt7]'s eight sub-issues four have landed (#20, #24, #25, #26) | Under [#7][gt7]: [#23][gt23] the Java floor, [#21][gt21] the module split with [#17][gt17] below it, [#30][gt30] the review, [#31][gt31] the release. Outside it: [#41][gt41] the build's move, [#40][gt40] the POM's address, [#19][gt19] the API reference |
| SpartanLaboratories/SpartanLabsBuildFramework | `main` `988ddea` | `1.0.0` is on Maven Central: `build-base`, `build-jvm-library`, `build-publishing`, `build-catalog`, and `markers-core` with one target, the JVM (`settings.gradle.kts`; `README.md`, on the markers). It covers Kotlin/JVM modules only ([#15][bf15]). Built and tested on Gradle 9.7.1; defaults `javaFloor` 11 and `kotlinLanguageVersion` "2.5" (`README.md`). Its CI asks a mirror of Maven Central first, since [#46][bf46] closed on 2026-12-25 | [#15][bf15], [#20][bf20], [#57][bf57], [#68][bf68], [#70][bf70], which are units here. Its roadmap is [#65][bf65] |
| SpartanLaboratories/.github | `main` `5326169` | The organization's rules. The release process finds a published module by its `coordinates(...)` call, which a module on the framework's publishing plugin does not have ([#36][gh36]) | [#36][gh36] |
| SpartanLabsGaming/MyGameTools | `master` `30e3109` | Four modules at 5.1.0: `gametools-core`, `gametools-world`, `gametools-net` and the umbrella `gametools`, the artifact that brings the other three (`settings.gradle.kts`). Kotlin 2.2.0 (same file), toolchain 23 and `api` on `GeneralTools:2.2.0` (`build-logic`, `gametools.kotlin-library.gradle.kts`), and in `gametools-net` `api` on `WebTools:2.0.0c` (`gametools-net/build.gradle.kts`). `master` already breaks the published 5.1.0 | [#124][mgt124] the transport on `webtools-udp`, [#132][mgt132] the client-side session. [#71][mgt71], [#78][mgt78], [#79][mgt79]: combat and what builds on it. [#49][mgt49], [#50][mgt50]: physics and vision. [#162][mgt162] the build's move, behind [#127][mgt127]. Milestones `5.3.0` (#49, #50) and `6.0.0` (#71, #78, #79, #124) |
| SpartanLabsGaming/MyGameClient | `master` `02974ac` | One module (`build.gradle.kts`): Kotlin 2.1.20, toolchain 23, `gametools:5.0.0`, LWJGL, and its own renderer, interface, sound and networking. Gradle 9.0.0. No CI workflow. 158 tests | [#9][mgc9]: its compiler. [#4][mgc4], [#6][mgc6], [#7][mgc7], [#8][mgc8], [#10][mgc10]. Pull request [#3][mgc3] |
| SpartanLabsGaming/MyGameServer | `master` `ac3135e` | One module (`build.gradle.kts`): Kotlin 1.9.24, `gametools:5.0.0`, published as `io.github.spartanlabsgaming:MyGameServer` 2.0.0. Every push to `master` builds, tests and deploys it (`.github/workflows/deploy.yml`) | [#15][mgs15]: its compiler. [#7][mgs7], [#12][mgs12], [#13][mgs13], [#16][mgs16], [#17][mgs17], [#18][mgs18] |

### 2.2 The links that exist today

| Issue | Parent | Blocked by |
|---|---|---|
| SpartanGraphics [#4][sg4] | [#1][sg1] | [#3][sg3] (closed), [GeneralTools#7][gt7] |
| SpartanGraphics [#5][sg5], [#6][sg6], [#7][sg7], [#8][sg8] | [#1][sg1] | #4; #5; #6; #6 |
| SpartanGraphics [#9][sg9] | [#1][sg1] | #3 to #8 |
| SpartanGraphics [#20][sg20] | none | [#15][bf15], [#68][bf68] and [#70][bf70] of the framework, [.github#36][gh36] |
| SpartanGraphics [#1][sg1], [#2][sg2], [#22][sg22] | none | nothing |
| GeneralTools [#21][gt21] | [#7][gt7]; [#17][gt17] is its sub-issue | [#23][gt23], #20 (closed) |
| GeneralTools [#23][gt23] | [#7][gt7] | #25 (closed) |
| GeneralTools [#30][gt30] | [#7][gt7] | #21 |
| GeneralTools [#31][gt31] | [#7][gt7] | #30, #21, #23; #20, #24, #25 and #26 (closed) |
| GeneralTools [#41][gt41] | none | [#15][bf15], [#20][bf20] and [#68][bf68] of the framework, [.github#36][gh36] |
| GeneralTools [#19][gt19], [#40][gt40] | none | nothing |
| The framework's [#15][bf15], [#20][bf20], [#57][bf57], [#68][bf68], [#70][bf70]; [.github#36][gh36] | none | nothing open |
| MyGameTools [#124][mgt124], [#132][mgt132] | none | nothing; #124 has the milestone `6.0.0`, #132 none |
| MyGameTools [#71][mgt71]; [#78][mgt78], [#79][mgt79] | [#91][mgt91]; [#87][mgt87] | nothing; all three have the milestone `6.0.0` |
| MyGameTools [#162][mgt162] | none | [#127][mgt127], the framework's [#68][bf68], [.github#36][gh36] |
| MyGameClient [#9][mgc9], MyGameServer [#15][mgs15] | none | nothing |
| .dashboards [#34][dash34] | .dashboards#3 | SpartanGraphics #3 to #7, and issues of its own repository |

The framework's roadmap, [#65][bf65], is blocked by each of its units. Nine of those issues are units here as well:
section 7.1.

### 2.3 Outside facts the order rests on

| Fact | Established in |
|---|---|
| A web library (klib) written by Kotlin 2.5.0 carries that compiler's ABI version, the version of its binary format, and a Kotlin 2.4 compiler refuses it. No option that serves a release changes that, on the writer's side or the reader's | [`research/generaltools-build-move.md`](research/generaltools-build-move.md), F5; verified in [`research/README.md`](research/README.md), "Verification results" |
| `markers-core` 1.0.0 asks for `kotlin-stdlib` 2.3.0. A Kotlin 2.2.0 compiler reads it, and 2.1.20 does not | Same file, F5; the framework's `README.md`, on the markers |
| The framework compiles with Kotlin 2.5.0 and is tested on Gradle 9.7.1 alone. A composite build runs every included build on the including build's Gradle | [`research/building-against-unreleased-libraries.md`](research/building-against-unreleased-libraries.md), F4 |
| Gradle treats one directory as one build, so a client can include SpartanUI and SpartanGraphics while SpartanUI includes SpartanGraphics. A multiplatform module can take a multiplatform module of an included build | Same file, F1 and F3 |
| Published from a composed build, a multiplatform library's per-target POMs take the included checkout's version. A publication runs with the siblings switched off | Same file, F8 |
| The game client with SpartanGraphics included builds on Gradle 9.0.0 and on 9.9.4 | [`final-implementation.md`](../1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md), section 4.3 |
| Every version bump that reaches `main` is released automatically | [`CONTRIBUTING.md`](../../../CONTRIBUTING.md#releasing), "Releasing" |
| The jars published as `gametools` 5.1.0 hold more than the tag `v5.1.0`, and `master` breaks them. No release of the 5 line is left to wait for | [`research/gametools-releases.md`](research/gametools-releases.md), section 3.3 |
| `webtools-udp` 2.0.0, 2.0.1, 2.0.1a and 2.1.0 are published. 2.1.0 holds the fix of 2.0.1a and changes nothing on the wire | Same file, section 3.5 |
| Over the present wire format a client and a server on GameTools 5 and 6 understand each other. With the new format every pair of old and new fails at the handshake, after the server has registered the peer | Same file, section 3.7 |
| A release to Maven Central cannot be taken back | GeneralTools' design, section 12 |

No build was run for the findings. What only a first build can show is in sections 3 and 11.

## 3. Assumptions

| # | Assumption | If it is false |
|---|---|---|
| A1 | The client takes `graphics-desktop` in C1 and `ui-core` first in C2 ([`research/stage-needs.md`](research/stage-needs.md), section 3.5) | C1 needs U4 as well, and SpartanGraphics `0.1.0` then waits for U1 to U4 |
| A2 | The elements beyond the split plan's are no part of `ui-core` `0.1.0`: `Line` and the specific elements of SpartanUI's vocabulary (`docs/nomenclature/ui.md` in SpartanUI). SpartanUI's own design places them | Stages are added before U6, and `0.1.0` moves behind them |
| A3 | The framework's multiplatform plugin gives what the three libraries need of it (section 7.1). Unit 7 has no design yet | What it does not give is built in the library's own move ([GeneralTools#41][gt41], [#20][sg20], U1), or becomes a further unit of the framework ahead of that move |
| A4 | SpartanGraphics#1 has its design when SpartanUI's is written, and SpartanUI's stages have issues when the client's is written. No link says so. The needs give it: unit 10 waits for nothing, unit 11 for one release of the framework, and unit 13 for G5 (section 10.1) | SpartanUI's design rests on the text of the stage issues alone and is revised. The client's design waits for U4's issue, because C2 may not be linked to SpartanUI's tracking issue (section 10.4) |
| A5 | A composite build works in three cases that nothing has tried: a build on the framework that includes one on conventions of its own, two included builds that apply the framework at different versions, and an including build that applies none of it and runs its plugins on a Gradle of its own ([`research/building-against-unreleased-libraries.md`](research/building-against-unreleased-libraries.md), F4) | U1 pins a SpartanGraphics commit after unit 9. SpartanGraphics and SpartanUI keep one version of the framework while they are built together. The client's wrapper follows the framework's Gradle exactly |
| A6 | Unit 6 changes no published module, or lands before unit 7, whose release then carries its change | Unit 9's need of unit 6 is met only by the framework version that carries it: P, `io.github.spartanlaboratories:build-base` |
| A7 | `gametools` `6.0.0` resolves one GeneralTools, `3.0.0`, although `WebTools:2.0.0c` asks for `2.0.1`. That jar references no class of GeneralTools ([`research/gametools-releases.md`](research/gametools-releases.md), section 3.3) | Unit 8 excludes the older one from that dependency |
| A8 | Unit 15 reaches `master` as one release | Each of its breaking changes is a major release, and units 17 and 18 take the last |
| A9 | No release has a date this order has to meet | The stage that holds it moves, and what depends on it moves with it. For GeneralTools `3.0.0` that is the first alternative of section 9 |
| A10 | Nobody outside the organization plays against the deployed server from C1 to C3 or between units 17 and 18. Whether a deployed server runs at all could not be read: the server's latest deployment, of 2026-12-13, failed, and most likely never reached its machine ([`research/gametools-releases.md`](research/gametools-releases.md), section 8) | Units 17 and 18 are landed straight after each other, and a playable pair stays at hand: the client's tagged commit before C1 and the server's commit before unit 17 |

## 4. Non-goals and follow-ups

- **No unit's design.** Type names, module contents, task names and tests belong to each unit's own design or plan.
- **No stage issues yet for SpartanUI and the client.** Each tracking issue's design files them.
- **No dates.** `6.0.0` and `7.0.0` of GameTools are the numbers those releases take if nothing is released between;
  the [versioning policy][pol-versioning] gives each release its number from what it changes.
- **The rest of the framework's roadmap.** Its other units land by its own order (section 7.1).
- **GeneralTools' `master`.** The one-module build of the `2.x` line does not move.

**Follow-ups, by name.** None is a unit. Where one has an order against a stage, the last column gives it.

| Issue | What it is | Order against this roadmap |
|---|---|---|
| SpartanGraphics [#15][sg15] | The Windows CI jobs never save their Gradle cache | None |
| SpartanGraphics [#18][sg18] | A black row in the API reference's header on narrow screens | None. The framework's plugin and its shared theme later take over this repository's theme files ([`consequences.md`](../12-dokka-and-project-site/consequences.md) of the project site, section 5.1) |
| SpartanGraphics [#21][sg21] | The state board's record of the build | Its record changes with unit 9 |
| SpartanUI [#2][sui2] | The API reference and the project site | The API reference and its CI job with or after U1. The jar Maven Central asks for comes before U6, with the framework's publishing plugin. The site at any time |
| MyGameTools [#71][mgt71], [#78][mgt78], [#79][mgt79] | The combat package, the experience system, and `WorldSystem` out of Experimental | After unit 15, in a later major release (section 9). #78 needs #71's package, and #79 needs #78 |
| MyGameTools [#49][mgt49], [#50][mgt50] | Physics and vision | None against the wire format, which uses neither. They are released after unit 8, since no `5.x` release follows, and their own plans give the kind of release |
| MyGameTools [#127][mgt127], [#162][mgt162] | Unresolved KDoc links; the build's move onto the framework | #162 needs #127. The marker's replacement leaves it for unit 8, with #153 and #157 (section 7.3). If it lands before unit 17 and raises the Kotlin a consumer needs, the Kotlin 2.2.0 of unit 16 no longer reads `gametools` |
| MyGameTools [#145][mgt145] | The release workflow and the release process both make the GitHub release of a version's tag, and the second of them fails | Before unit 8's release, whose tag is the next one |
| MyGameTools [#103][mgt103] | The rework of `GameServer`, with the openness review of `GameServer`, `ClientCommandCodec` and `ApplyResult` | After unit 15, whose design places `ClientCommandCodec` when it moves it |
| MyGameTools [#164](https://github.com/SpartanLabsGaming/MyGameTools/issues/164) | The openness review of `gametools-world`'s surface, which `docs/api-openness-decisions-6.0.0.md` ("Follow-up") says is still due | Unit 8 does not wait for it. It comes before the major release that takes that document's openings is planned |
| .dashboards [#33][dash33] | The SpartanUI application's layout | It holds itself back until U2, with no build need of it, and waits for the framework's conventions for an application ([#67][bf67]) |
| .dashboards [#34][dash34] | The SpartanUI application's window | After U1 to U5 and G1 to G5, by landing, and after SpartanUI stages for `Line` and each specific element it uses, which no stage here holds (A2) |
| MyGameClient [#6][mgc6], [#7][mgc7] | Logging through kotlin-logging; a Java floor | After C1. Of #6's eight files the stages remove or rewrite six, and #7's floor cannot be below what the `gametools` jars of C1 need |
| MyGameClient [#8][mgc8] | Import order | After C4 |
| MyGameClient [#4][mgc4] | The API reference and the site | After C5. Its CI job would be the client's first, and needs the libraries |
| MyGameClient [#10][mgc10] | A state board | None |
| MyGameServer [#7][mgs7] | The game loop on GameTools' `SimulationLoop` | Not at once with unit 17: both change `Main.kt` |
| MyGameServer [#13][mgs13] | `println` replaced by a logger | Needs unit 16: the logging library is read by no Kotlin 1.9 compiler ([#15][mgs15]) |
| MyGameServer [#17][mgs17] | A Java floor | Any time. Its value is 23 or more while GameTools is compiled for 23 |
| MyGameServer [#12][mgs12], [#16][mgs16], [#18][mgs18] | The API reference; import order; a state board | None |
| GeneralTools [#19][gt19] | The API reference | Its jar comes with [#41][gt41]. Its CI job and site stay open beside `3.0.0` |
| No issue yet | SpartanUI `0.2`, the release that pairs with SpartanGraphics `0.2.0` | After unit 19 |
| No issue yet | The client on SpartanGraphics `0.2.0` | After unit 19 and SpartanUI `0.2` |

## 5. System inventory

The systems of this design are streams of work. Each has one responsibility, and each unit of section 10.1 belongs to
one.

| Stream | Responsibility | Units | Does not own |
|---|---|---|---|
| The framework and the release process | A multiplatform library builds and publishes through the framework, and the release process recognises what it publishes | 2 to 7 | A library's own build. The rest of the framework's roadmap |
| GeneralTools `3.0.0` | The basic types reach shared code from one published release | 1 | Any type of a consumer |
| SpartanGraphics | Drawing, input, assets and sound as a library, to `0.1.0` and then `0.2.0` | 9, 10, 19 | Interface elements. Anything of a game |
| SpartanUI | Interface elements on `graphics-core`, to `0.1.0` | 11 | A backend. A screen of its own |
| GameTools | A release on GeneralTools 3, then the new wire format with a client-side session | 8, 15 | Combat, physics and vision. Its build's move |
| The game client | The client on the libraries, then on their releases, then on `GameClient` | 12, 13, 14, 18 | Library code |
| The game server | The server reads the next GameTools and speaks the new wire format | 16, 17 | The wire format itself, which is GameTools' |

## 6. Interactions

A thin arrow reads "has to land before" (L). A thick arrow reads "has to be published before" (P). A dotted arrow
reads "lands before", an order that is no need. A number is a unit of section 10.1. Needs that another arrow already
implies are left out.

```mermaid
flowchart LR
  subgraph fw["The framework and the release process"]
    GH36["2: .github#36 release process"]
    BF57["3: #57 release guard"]
    BF68["4: #68 consumer floor"]
    BF20["5: #20 markers for js and wasmJs"]
    BF70["6: #70 Gradle"]
    BF15["7: #15 multiplatform plugin"]
  end

  subgraph gt["1: GeneralTools#7"]
    GT21["#21 module split"]
    GT41["#41 build on the framework"]
    GT30["#30 review"]
    GT31["#31 release 3.0.0"]
  end

  subgraph mgt["MyGameTools"]
    MGT6["8: on GeneralTools 3, 6.0.0"]
    MGT7["15: wire format and GameClient, 7.0.0"]
  end

  subgraph sg["SpartanGraphics"]
    SG20["9: #20 build on the framework"]
    subgraph sg1["10: SpartanGraphics#1"]
      G2["G2 #4"]
      G3["G3 #5"]
      G4["G4 #6"]
      G5["G5 #7"]
      G6["G6 #8"]
      G7["G7 #9, 0.1.0"]
    end
    SG2["19: #2, 0.2.0"]
  end

  subgraph sui["11: SpartanUI"]
    U1["U1"]
    U2["U2"]
    U3["U3"]
    U4["U4"]
    U5["U5"]
    U6["U6, 0.1.0"]
  end

  subgraph mgc["MyGameClient"]
    MGC9["12: #9 compiler and wrapper"]
    subgraph mgct["13: the client on the libraries"]
      C1["C1"]
      C2["C2"]
      C3["C3"]
      C4["C4"]
      C5["C5"]
    end
    CX["14: on the released libraries"]
    CN["18: networking replaced by GameClient"]
  end

  subgraph mgs["MyGameServer"]
    MGS15["16: #15 compiler"]
    SN["17: on the new wire format"]
  end

  BF57 -.-> BF20
  BF68 -.-> BF15
  GT21 --> GT41
  GH36 --> GT41
  BF68 ==> GT41
  BF20 ==> GT41
  BF15 ==> GT41
  GT41 --> GT30
  GT30 --> GT31
  GT31 ==> MGT6
  GT31 ==> G2
  GH36 --> SG20
  BF68 ==> SG20
  BF70 --> SG20
  BF15 ==> SG20
  SG20 --> G2
  G2 --> G3
  G3 --> G4
  G4 --> G5
  G4 --> G6
  G5 --> G7
  G6 --> G7
  C1 --> G7
  BF15 ==> U1
  U1 --> U2
  G3 --> U2
  U2 --> U3
  G4 --> U3
  U3 --> U4
  U3 --> U5
  U4 --> U6
  U5 --> U6
  G7 ==> U6
  C2 --> U6
  BF70 --> MGC9
  MGC9 --> C1
  G5 --> C1
  MGT6 ==> C1
  C1 --> C2
  U4 --> C2
  C2 --> C3
  C1 --> C4
  G6 --> C4
  C3 --> C5
  C4 --> C5
  C5 --> CX
  U6 ==> CX
  G7 ==> CX
  MGT6 ==> MGT7
  MGS15 --> SN
  MGT7 ==> SN
  C5 -.-> SN
  SN --> CN
  MGT7 ==> CN
  C5 --> CN
  G7 ==> SG2
```

What the arrows rest on:

- **The framework before the libraries that build on it.** A library takes the framework's plugins from Maven Central,
  so GeneralTools' move, SpartanGraphics' move and SpartanUI's first build each wait for a published version.
- **The module split before the move.** [#21][gt21] needs nothing that is missing today, so it runs beside the
  framework's work, and its three modules are a real case for the design of the framework's plugin. What it writes
  and the move then replaces is one short convention
  ([`research/generaltools-build-move.md`](research/generaltools-build-move.md), F4).
- **SpartanGraphics on the framework before G2.** G2 puts GeneralTools' types into `graphics-core`'s shared code, which
  has a `js` target. GeneralTools' web libraries are written by Kotlin 2.5.0, and SpartanGraphics' compiler, 2.4.21,
  refuses them (section 2.3). Unit 9 brings 2.5.0, and has three modules to move at that point where it would have
  seven before the release.
- **The Gradle before SpartanGraphics' move and before the client's wrapper.** SpartanGraphics' wrapper is past the
  Gradle the framework is tested on, and the client's Gradle runs the framework's plugins once it includes a library
  built on them.
- **GameTools on GeneralTools 3 before C1 and before its own network change.** From G2 on `graphics-core` shows
  GeneralTools 3 types, and no published `gametools` runs beside GeneralTools `3.0.0` (GeneralTools' design, section
  12, "Mixed graphs"). And `6.0.0` has to be on Maven Central before a break of the wire format reaches `master`, or
  one release carries both.
- **C1 before `0.1.0`, and C2 before SpartanUI's `0.1.0`.** A release cannot be taken back, and a break in what it
  published is a major release ([versioning policy][pol-versioning]). C1 is the first application that draws with
  `graphics-desktop`, and C2 the first screen that shows `ui-core`'s elements.
- **Stages of the libraries before the stages that use them, by landing.** Until a library has a release its consumers
  build against a sibling checkout, so U2 needs G3, U3 needs G4, C1 needs G5, C4 needs G6 and C2 needs U4 as landings.
- **`graphics-core` `0.1.0` before U6.** The metadata `ui-core` publishes has to name a published `graphics-core`
  (section 2.3).
- **The client's stages before the server's move** is an order. Each client stage is tried against a server on the
  present wire format, and a push to the server's `master` deploys it.
- **The server before the client's switch.** `GameClient` is shown working against a server that speaks the new
  format.
- **Two orders come from the framework's roadmap:** its release guard before the markers are released alone, and its
  consumer floor before the plugin that is designed with it in place (section 7.1).

**What crosses each boundary.** Between the framework and a library: the version of the framework's catalog in the
library's settings, and artifacts from Maven Central. Between GeneralTools or GameTools and what consumes them:
published artifacts alone. Between SpartanGraphics, SpartanUI and the client: source, through sibling checkouts at a
pinned commit, until each library's first release, and published artifacts after it. Between the server and the
client: the wire format, and nothing built.

## 7. Integration with what is already planned

### 7.1 The build framework's roadmap

[The framework's roadmap][bf-roadmap] ([#65][bf65]) orders the framework's open issues and each library's move.

**Shared issues.** Each is a unit here and stands in that roadmap's list too, where `consumer-compilers` is one unit
of two issues:

| Unit here | Issue | Its name there | What this roadmap adds |
|---|---|---|---|
| 2 | [.github#36][gh36] | `release-process` | Nothing |
| 3 | [#57][bf57] | `own-release-guard` | Nothing. It is a unit here because unit 5 comes after it |
| 4 | [#68][bf68] | `kotlin-consumer-floor` | Nothing |
| 5 | [#20][bf20] | `markers-web-targets` | Nothing |
| 6 | [#70][bf70] | `gradle-version` | A link from [MyGameClient#9][mgc9] |
| 7 | [#15][bf15] | `multiplatform-library-plugin` | Its body names what the three libraries need of it, below |
| 9 | [SpartanGraphics#20][sg20] | `move-spartangraphics` | It lands before G2, where that roadmap has it before the first release |
| 12, 16 | [MyGameClient#9][mgc9], [MyGameServer#15][mgs15] | `consumer-compilers` | For the client: the Kotlin and the wrapper it moves to, and the need of unit 6 |

[GeneralTools#41][gt41], `move-generaltools` there, is a sub-issue of unit 1 here.

**What unit 7 is asked for.** [#15][bf15] names the plugin, the publishing plugin's support and the target seam. Its
design has to say, for each line below, whether the plugin gives it or the library keeps it (A3):

| Needed by | What |
|---|---|
| GeneralTools | `wasmJs` beside `js`; the root POM rewritten for plain Maven ([#17][gt17]); the dump of the web API; the test sets on web targets; the umbrella checks over a multiplatform module's sources |
| SpartanGraphics | `jvm` and `js`; the consumer floor of 2.2 it holds; its API dump. `graphics-bom`, its coverage check and a publishing convention for that module stay its own ([#20][sg20]) |
| SpartanUI | `jvm` and `js`; a Java floor of 21, which `graphics-core` asks of its consumers; the API jar Maven Central asks for ([SpartanUI#2][sui2]) |

**What that roadmap says and no longer holds:**

- Its assumption A5 and its section 9 let GeneralTools `3.0.0` be released first on its own conventions, and moved
  afterwards. `3.0.0` is released from the framework's build (section 1).
- Its section 7.6 and [#20][sg20] place SpartanGraphics' move before its first release. It lands before G2.
- Its section 7.4 leaves open whether MyGameTools' marker comes with its next major release or with its build's move.
  It comes with unit 8. Its risk "A released copy of the marker" ends there: no `5.x` release comes first.

**When both roadmaps are worked on:**

- A shared unit is worked once, and its closing frees what waits for it in both.
- Needs are links, which both read. An order is written in a document only. This document repeats the two orders that
  roadmap holds on shared units, unit 5 after unit 3 and unit 7 after unit 4, and puts no order of its own on a shared
  unit.
- That roadmap's list has the multiplatform units in its fifth stage. Of what stands before them there, they come
  after two units alone, which are units 3 and 4 here. Worked from here they come early, so GeneralTools' move can be
  the first library on the publishing plugin (section 11).
- A library pins a version of the framework, not a unit: the release it waits for also carries whatever that roadmap
  landed before it.

### 7.2 GeneralTools' design of 3.0.0

[The design][gt-design] is in force on the integration branch. The order of its remaining work changes, and with it
these sections. Revising them there is the first step of [#21][gt21]'s own work, since its plan is cut from them.

| Section | Says | Under this order |
|---|---|---|
| 11.2, the remaining units | The Java floor ([#23][gt23]), the module split ([#21][gt21] with [#17][gt17]), the review ([#30][gt30]), the release ([#31][gt31]) | #21 cut down to the module layout, [#41][gt41], #30, #31. #23 and #17 are sub-issues of #41, which also closes [#40][gt40] |
| 2 (requirement 3), 8.3, 11.3 "The Kotlin floor" and "The web artifacts", assumption A3, section 12; `impact.md`, sections 1 and 3.4 | A Kotlin 2.1.20 compiler reads `3.0.0`; web consumers need Kotlin 2.4 | Kotlin 2.2.0 on the JVM, and 2.5 on `js` and `wasmJs` (section 2.3) |
| 2 (requirements 11 and 14), 6 (S12) | Convention plugins in an included `build-logic`; the wrapper stays at 9.0.0; tests selected by `-PtestLevel` | The framework's plugins, its Gradle and its test sets |
| 2 (requirement 4), 6 (S13) | A check of its own holds the Java floor of 17, and no script asks for a toolchain | The framework's `javaFloor = 17` and its check; the framework's toolchain |
| 6 (S14) | The root POM is rewritten for plain Maven by hand | By the framework's plugin, where unit 7 gives it. The three modules, the umbrella, the constraint and the `Automatic-Module-Name` entries stay GeneralTools' own |
| 6 (S15) | The API reference jars come from its conventions | From the publishing plugin |
| 6 (S16), 11.4 | Each build change is proved by an identical publication; the smoke matrix compiles Kotlin 2.2.0 and 2.1.20 projects and a Kotlin 2.4 multiplatform project | #41 lists the differences it intends in place of that proof. The matrix compiles Kotlin 2.2.0, keeps 2.1.20 as the recorded case that fails, and a Kotlin 2.5 multiplatform project. The release set, the rehearsal and the count of six components stay |

GeneralTools' `README.md` and the body of [#31][gt31] promise the older compilers too.

### 7.3 GameTools' roadmap and milestones

| What stands today | Under this order |
|---|---|
| The milestone `6.0.0`, "Phase 2 Major", holds [#71][mgt71], [#78][mgt78], [#79][mgt79] and [#124][mgt124] | `6.0.0` is the release on GeneralTools 3, unit 8. #124 moves to the milestone of the wire format, `7.0.0`. #71, #78 and #79 take the major release after it, and #71 leaves the wire types in the packages `gametools-protocol` gives them (section 9) |
| [#124][mgt124]: "Rides the Phase 2 Major, 6.0.0 — merge after the last 5.x feature release" | A sub-issue of unit 15, after `6.0.0` is published. Its plan, pull request [#126][mgt126], names `webtools-udp` 2.0.0 and GeneralTools 2.2.0 and says no client ships; unit 15's design replaces it |
| [The roadmap document][mgt-roadmap], section 3: `GameClient` ships in the same major release as #124 | Holds. Both are parts of unit 15 |
| The same document, section 2.1: a module `gametools-protocol`, which no issue holds | Holds. Unit 15's design files its issue |
| [#132][mgt132]'s title names `gametools-net`, and it has no milestone | `gametools-protocol`, and the milestone of unit 15 |
| The milestones `5.2.0` and `5.3.0` | No `5.x` release follows the published 5.1.0. What `master` holds is released with `6.0.0`, and the notes of that release are written against the published jars, not the tag (section 2.3) |
| [#162][mgt162]: the build's move, with its copy of `@SupportedExtension` replaced by `markers-core` in a major release | The replacement comes with unit 8: GeneralTools `3.0.0` already raises the Kotlin a consumer needs to 2.2.0, and no release holds the copy yet. #162 keeps the build's move and [#147][mgt147], the Java floor |
| `docs/api-openness-decisions-6.0.0.md`, named after the release it was written for | Its openings of `Movement`, `Player` and `EventBus` are in neither release here. They take a later major release, and the server and the client use none of them ([`research/gametools-releases.md`](research/gametools-releases.md), section 3.4). The review it says is still due stands in section 4 |
| [#153][mgt153]: the umbrella's POM description and both checks of its jars leave out `gametools-world`. [#157][mgt157]: every POM names an address GitHub no longer serves | Both land with unit 8. A published POM cannot be changed, and a fix that moved the version on its own before unit 8 would release a `master` that breaks the published 5.1.0 |

### 7.4 The split plan and SpartanGraphics' own documents

What this roadmap keeps of [the split plan](../spartan-libraries-split.md), and what it replaces
([`research/stage-needs.md`](research/stage-needs.md#38-statements-of-the-split-plan-that-no-longer-hold), section
3.8):

| The split plan says | Under this roadmap |
|---|---|
| The modules, with `ui-core` on `graphics-core` alone and never on a backend | Holds |
| The two libraries versioned separately, from `0.1.0`; the packages `com.spartanlabs.graphics` and `com.spartanlabs.ui` | Holds |
| What U2, U3, U5, C4 and C5 depend on | Holds |
| The client keeps its own networking until GameTools has a client-side session; the client stays on Java 23 | Holds. Unit 18 replaces the networking after C5 |
| Releases by hand ("Repositories, platforms and publishing", "Build conventions", G7, U6) | Every version bump on the default branch is released automatically. [#9][sg9], [#1][sg1] and sections 3 and 6 of the roadmap document still say "by hand" |
| `build-logic` convention plugins in each repository | SpartanUI builds on the framework from U1. SpartanGraphics moves onto it before G2 (unit 9) |
| The coding rules copied into each repository | Each `CONTRIBUTING.md` points to the organization's policy |
| Branches named `<type>/<pr-id>-<slug>` | `feature/<issue#>-<slug>` |
| Tests sorted into "levels", each a package | Named test sets. Six have a package and are selected with `-PtestSet`; the gating set is a process before a commit and has none. Section 6 of the roadmap document says seven |
| `Camera`; a tag from picking; library key names | `Camera2D` behind `Camera`; `PickHit`; `KeyboardEvent.code` ([#4][sg4], [#5][sg5], [#6][sg6]) |
| `TextureCache` and `Shaders` "move here as-is" | Textures and pipelines are created through `RenderBackend` ([#6][sg6], [#7][sg7]) |
| G5 "verified through C1" | G5 is shown by its tests on a software rasteriser in CI ([#7][sg7]). It cannot wait for C1, which needs it. What C1 finds is work of its own, and [#9][sg9] waits for C1 so that it can be done before the release |
| G7 needs G1 to G6 | Also C1, and through G2 unit 9 |
| U6 needs U1 to U5 and G7 | Also C2: the client's interface runs on `ui-core` before its release |
| C1 needs G5, and depends on `graphics-desktop` and `ui-core` | G5, unit 12 and the published `gametools` on GeneralTools 3. `ui-core` is first used in C2 |
| C3 needs C1, and holds edge panning | C1 and C2: the click markers and the outline follow the viewport's clicks and selection. Edge panning, wheel zoom and Escape are C1's |
| The feature set is restored by C3, and sound by C4 | Selection and orders with C2, markers and the outline with C3, sound once C2 and C4 have both landed |
| GameTools `6.0.0` carries the new wire format, and the client may stay on `5.x` | `6.0.0` is the release on GeneralTools 3, which C1 takes. The wire format is `7.0.0` |
| A composite build, "otherwise published versions" | Nothing is published until G7 and U6. No stage of the plan moves the client to the published versions: unit 14 does |
| The repository to be renamed; status "planned" | It is `MyGameClient`, and G1 has landed |

SpartanUI's copy of the plan is the newer one for element names: `Label` is the plain label, `Panel` is a `Group`
with a heading, and `Portrait` becomes the `Image` element in U4. It is the older one in everything else.

**Two library parts are on no stage**, and go into the design of [#1][sg1], with its stages G3 and G4
([`research/stage-needs.md`](research/stage-needs.md#39-two-unassigned-library-parts), section 3.9): a texture named
by its asset, with a fallback, reachable from shared code, which C1, U2 and U4 use; and the default font's metrics
without a backend, which the tests of U2 to U4 need, on `js` too.

**What SpartanGraphics promises a consumer changes.** `README.md` ("What a consumer needs"), `graphics-core/README.md`
and the `[Unreleased]` entry of `CHANGELOG.md` promise Kotlin 2.1.20 on the JVM and 2.4 on `js`. `js` consumers need
Kotlin 2.5 from unit 9 on, and JVM consumers Kotlin 2.2.0 from G2 on. `CompositeConsumerFloorTest` compiles a Kotlin
2.1.20 consumer ([`CONTRIBUTING.md`](../../../CONTRIBUTING.md#using-this-build-from-another-build), "Using this build
from another build"), so it fails at G2 until it names 2.2.0. Nothing of SpartanGraphics is released, so nothing
breaks. Each document and the test change with the unit that changes the fact.

## 8. Extension and stability

This roadmap adds no surface of its own. The contracts below cross repositories, and each has the tier its own
design gives it ([Stability tiers][pol-tiers]).

| Contract | Between | Tier |
|---|---|---|
| GeneralTools' basic types in `graphics-core`'s API: `Color` and the geometry types | GeneralTools; SpartanGraphics, SpartanUI and the client | Each type's tier in GeneralTools' design, section 9.1. The GeneralTools major that `graphics-core` shows changes only in a SpartanGraphics major (roadmap document, section 6) |
| `@SupportedExtension`, from `io.github.spartanlaboratories:markers-core` | The framework; every library | Stable Core of the markers line; its new targets too (the framework's roadmap, section 8). From G2 on the marker is on `js`, so a seam in shared code carries it from the first code |
| The multiplatform plugin's id and catalog alias; the consumer-floor setting | The framework; GeneralTools, SpartanGraphics, SpartanUI | Stable Core for the names and the setting. A setting the plugin adds for a target is Experimental until its first library has built against it (same section). Under this order that library is one of the three here |
| What SpartanUI and the client build on in SpartanGraphics: shapes and layers (G3), input and the platform contracts (G4), a texture by its asset's name, the default font's metrics, the fakes of `graphics-test` | SpartanGraphics; SpartanUI and the client | The design of [#1][sg1] places each. Until `0.1.0` nothing is published, and a change costs no version |
| `ui-core`'s elements and dispatch | SpartanUI; the client | The design of unit 11 places each |
| The wire format, and `GameClient` in `gametools-protocol` | GameTools; the server and the client | The design of unit 15 places each. How the protocol states its version is settled before the first `GameClient` is released, since a check added later is another break of the wire format ([`research/gametools-releases.md`](research/gametools-releases.md#6-recommendation-for-this-repo), section 6) |
| The properties that name a sibling checkout (`spartanGraphicsDir`, `spartanUiDir`) and the one that switches them off (`siblingBuilds`) | The three builds | None: a convention of the builds, and no published surface. One name for each library, the same in every settings file |

## 9. Alternatives considered

- **GeneralTools `3.0.0` on its own conventions first, its build moved afterwards.** It builds the Java floor, the
  POM rewrite and the API jars by hand just before the plugin that brings them, and the later move raises the compilers
  a consumer needs in a second major release. Raising them at once cuts off no known consumer: MyGameTools compiles
  with 2.2.0, the client moves with unit 12 before C1, SpartanGraphics takes 2.5.0 with unit 9 before G2, and no
  released GeneralTools has a web target. It wins if `3.0.0` cannot wait for unit 7, or if a consumer has to stay on
  Kotlin 2.1.20, or on a 2.4 compiler for the web, when it comes out. Unit 1 then waits for no unit of the
  framework, and unit 9 need not come before G2.
- **GeneralTools' remaining work as its design orders it:** the Java floor, the module split, then the move. The floor
  and the root POM's rewrite are built by hand just before the plugins that bring them. It wins nowhere once `3.0.0`
  is released from the framework's build.
- **The move before the module split.** Nothing is written twice, but nothing of GeneralTools could start until three
  units of the framework are released. It wins if units 4, 5 and 7 are released before [#21][gt21] starts.
- **SpartanGraphics' move last before its release**, as [#20][sg20] has it. G2 then needs Kotlin 2.5.0 by another
  route: raising the compiler alone inside G2 changes the same build twice, and the move has seven modules where it has
  three now. It wins if GeneralTools' web libraries are written by Kotlin 2.4, as under the first alternative above.
- **One GameTools major for GeneralTools 3 and the wire format.** C1 would have to take the new format with it: port
  the client's networking to a transport it is about to drop, or wait for `GameClient` and a moved server. It wins if
  the wire format's three parts are ready before G5 lands.
- **The new wire format released with the combat package.** [#71][mgt71], [#78][mgt78] and [#79][mgt79] share the
  milestone `6.0.0` with [#124][mgt124] today. They have other parents ([#91][mgt91], [#87][mgt87]), and one release
  takes several breaking changes only from one tracking issue's branch, so they would move under unit 15, and the
  server's move and the client's switch would wait for them. Released first, `gametools-protocol` gives the wire types
  their packages, and a client's imports move once. It wins if #71 cannot leave the wire types there: its package move
  then belongs in the same release.
- **Whole tracking issues as needs**: the client after [#1][sg1], SpartanUI after #1, the client after SpartanUI.
  #1 closes with [#9][sg9], which waits for C1, so the first is a circle. So is the third: U6 waits for G7, and G7
  for C1. The second holds all of SpartanUI behind SpartanGraphics' release
  ([`research/stage-needs.md`](research/stage-needs.md#36-the-graph-and-why-it-has-no-cycle), section 3.6). It wins
  nowhere here: every need is on a stage.
- **`0.1.0` as soon as G2 to G6 have landed**, as the split plan has it. The API would be frozen before any
  application has drawn with it. It wins if `graphics-core`'s published contracts were all Experimental.
- **SpartanUI `0.1.0` straight after SpartanGraphics `0.1.0`**, as the split plan has it. It would come earlier by the
  length of C2, on the tests of `ui-core` alone, before any screen has shown its elements. It wins with a screen of
  SpartanUI's own before C2, or if `ui-core`'s published contracts were all Experimental.
- **Stage issues filed now for SpartanUI and the client.** [#9][sg9] could then name C1 from the start. Their text would
  be written before the designs of [#1][sg1] and of each tracking issue exist, and rewritten after. It wins if those
  designs change nothing in the split plan's stages, and section 7.4 already changes what five of them depend on.
- **The units as sub-issues of [#22][sg22], or one branch for all.** An issue has one parent, and the units stand in
  eight repositories. It wins nowhere here.
- **SpartanUI's start held until G4.** U1 needs only G1 and the framework's plugin, and it is the first proof that a
  multiplatform consumer builds against SpartanGraphics. Held back, that proof arrives when three more stages rest on
  it. It wins if SpartanUI's design cannot be written before G4's contracts have landed.
- **The server's move before the client's stages.** The client's own networking could then not reach a server built
  from `master`, and C1 to C5 would be tried against an old commit. It wins if `GameClient` is ready before C1, which
  is the alternative above.
- **The client's move to the released libraries as a part of C5**, with no unit 14. C5 would then wait for SpartanUI
  `0.1.0`, and units 17 and 18 with it. A stand-in link that is not moved would be a standstill where it is now a delay:
  [#9][sg9] would wait for C5, C5 for U6, and U6 for #9. It wins if one unit fewer is worth both.
- **That move as a follow-up outside this roadmap.** The roadmap would end for the client with C5 and unit 18, and the
  client would still be built from three repositories. It wins if the roadmap is to hold only the stages the split plan
  names.
- **No link on [#9][sg9] until C1 has an issue.** Worked side by side, G2 to G6 can land before the client's design
  has filed C1, and `0.1.0` would be released with nothing holding it.
- **Unit 9's need of unit 6 as a published version.** Unit 6 can land without moving a version, and a unit held for
  a version that never comes stops with a question. It wins if assumption A6 is false.
- **Unit 15 after unit 8 as an order, with no need.** An order holds until unit 8 is closed, and a landing can wait
  unreleased when the month's releases are spent. The wire format could then reach `master` before `6.0.0` is out,
  and one release would carry both. It wins nowhere: only a published version says that `6.0.0` exists.
- **GeneralTools' release after KotlinBottools' move**, the first library on the framework's roadmap. `3.0.0` would
  not be the first upload through the publishing plugin. It adds [KotlinBottools#89][kb89] and what it waits for to
  the path of every unit here. It wins if that move lands first anyway.
- **Snapshots, a committed file repository or a local Maven repository in place of sibling checkouts.** Each change of
  a library would need a publication before a consumer sees it. It wins for a consumer that cannot check out the
  source. A git submodule fits no better: the client would hold two directories of SpartanGraphics, its own and
  SpartanUI's, and Gradle takes one directory as one build
  ([`research/building-against-unreleased-libraries.md`](research/building-against-unreleased-libraries.md), F6 and F7).

## 10. Decomposition

This document is the whole of [#22][sg22]. The units below are issues of their own, in the repository each row names,
and none is a part of #22.

### 10.1 The units, in order

In "Needs", a number is a unit, and L or P says how the need is met. "After" is an order that is no need. "Kept" means
the issue stands as it is; "amended" is explained in section 10.4.

| # | Slug | Repository | Issue | Scope | Needs | After |
|---|---|---|---|---|---|---|
| 1 | `generaltools-3` | GeneralTools | [#7][gt7], tracking, designed; amended | GeneralTools `3.0.0`: three modules, built on the framework, released as six components | None of its own. Its sub-issues carry them (section 10.3) | — |
| 2 | `release-process` | SpartanLaboratories/.github | [#36][gh36], kept | The release process recognises a module the publishing plugin publishes | — | — |
| 3 | `own-release-guard` | SpartanLabsBuildFramework | [#57][bf57], kept | The framework's build refuses a release of one module beside an upload of another | — | — |
| 4 | `kotlin-consumer-floor` | SpartanLabsBuildFramework | [#68][bf68], kept | A setting for the Kotlin a library promises its consumers, and a check that holds it | — | — |
| 5 | `markers-web-targets` | SpartanLabsBuildFramework | [#20][bf20], kept | `markers-core` for `js` and `wasmJs` | — | 3 |
| 6 | `gradle-version` | SpartanLabsBuildFramework | [#70][bf70], kept | The one Gradle the framework is tested on moves to SpartanGraphics' or past it | — | — |
| 7 | `multiplatform-library-plugin` | SpartanLabsBuildFramework | [#15][bf15], amended | The plugin, the publishing plugin's multiplatform module, and what the three libraries need of them | — | 4 |
| 8 | `gametools-on-generaltools-3` | MyGameTools | New | `6.0.0`: `GeneralTools-core` `3.0.0` in place of `GeneralTools` `2.2.0`; `markers-core` in place of its copy of the marker; everything `master` holds beyond the published 5.1.0; the two defects of its POMs, [#153][mgt153] and [#157][mgt157] | 1 (P `io.github.spartanlaboratories:GeneralTools-core`) | — |
| 9 | `move-spartangraphics` | SpartanGraphics | [#20][sg20], amended | The whole build on the framework, before G2 | 2 (L); 4 (P `io.github.spartanlaboratories:build-base`); 6 (L); 7 (P `io.github.spartanlaboratories:build-multiplatform-library`) | — |
| 10 | `spartangraphics-0-1-0` | SpartanGraphics | [#1][sg1], tracking, no design yet; amended | G2 to G7: the library's code and its first release | None of its own, so its design can start at once. Its stages carry them (section 10.3) | — |
| 11 | `spartanui-0-1-0` | SpartanUI | New, tracking | U1 to U6: `ui-core` on `graphics-core`, to `0.1.0` | 7 (P `io.github.spartanlaboratories:build-multiplatform-library`), which is what U1 needs | — |
| 12 | `client-compiler` | MyGameClient | [#9][mgc9], amended | Kotlin 2.5.0, the framework's, in place of 2.1.20, and the wrapper on the Gradle the framework is tested on | 6 (L) | — |
| 13 | `client-on-libraries` | MyGameClient | New, tracking | C1 to C5: the client's renderer, interface and sound replaced by the libraries | [SpartanGraphics#7][sg7] (L); 8 (P `io.github.spartanlabsgaming:gametools`); 12 (L). They are what C1 needs | Pull request [#3][mgc3] merged or closed |
| 14 | `client-on-released-libraries` | MyGameClient | New | The client names the published `0.1.0` of `graphics-desktop`, `audio-desktop` and `ui-core`, and builds with no sibling checkout unless one is asked for | 13 (L); 10 (P `io.github.spartanlaboratories:graphics-desktop`); 11 (P `io.github.spartanlaboratories:ui-core`) | — |
| 15 | `gametools-wire-format` | MyGameTools | New, tracking; takes in [#124][mgt124] and [#132][mgt132] | `7.0.0`: the transport on `webtools-udp`, the module `gametools-protocol`, and `GameClient` in it. Three breaking changes, one release | 8 (P `io.github.spartanlabsgaming:gametools`) | — |
| 16 | `server-compiler` | MyGameServer | [#15][mgs15], kept | Kotlin 2.2.0 in place of 1.9.24 | — | — |
| 17 | `server-wire-format` | MyGameServer | New | `gametools` `7.0.0` in place of `5.0.0`, in one step, with the `Stop` command's changed behaviour. Its landing deploys the new wire format | 15 (P `io.github.spartanlabsgaming:gametools`); 16 (L) | 13 |
| 18 | `client-gameclient` | MyGameClient | New | `GameClient` from `gametools-protocol` in place of the client's `NetworkClient`, `ProtocolParsing` and `ClientCommands` | 15 (P `io.github.spartanlabsgaming:gametools-protocol`); 17 (L); 13 (L) | — |
| 19 | `spartangraphics-0-2-0` | SpartanGraphics | [#2][sg2], tracking, no design yet; amended | The phase after `0.1.0`: the performance check, real fonts, text input, the audio engine | 10 (P `io.github.spartanlaboratories:graphics-core`) | — |

**Landing order:** as numbered, wherever needs leave a choice.

- **Unit 1 stands first** so that [#21][gt21], which needs nothing, is worked first. Its other sub-issues wait for
  units 2, 4, 5 and 7, and are taken up when those are met.
- **Unit 8 stands before unit 9** because GameTools' release follows GeneralTools `3.0.0` at once, and unit 9 can fill
  the wait for that version.
- **A new tracking issue carries what its first stage needs** (units 11, 13 and 15), since every later stage shares
  that need. Its design then starts when its first stage could. Where the tracking issue exists with its stages
  (units 1 and 10), their own links carry the needs, and it carries none.
- **Units 10, 11, 13, 15 and 19 have no design.** Each is designed first, before any of its stages. Unit 1 has a
  design, revised as section 7.2 says.
- **SpartanUI is not held for SpartanGraphics' stages as a whole.** U1 needs only G1, which has landed, and the
  framework's plugin, and it is the first proof that a multiplatform consumer builds against SpartanGraphics.
  SpartanUI's design rests on the design of SpartanGraphics#1, which nothing holds back, so that design is written
  first; the client's design follows both (A4).
- **Unit 13's last column names a pull request.** It is merged or closed before C1, which rewrites the file it edits.
  Work in that repository that is not committed is the owner's to commit or drop by then: no issue holds it.

Worked one unit at a time, or with every free unit at once, this order comes to no standstill.

### 10.2 The stages of the two new tracking issues

Each tracking issue's body holds its table. A need becomes a link when the stage has an issue.

**Unit 11, SpartanUI:**

| Stage | Brings | Needs | Shown done by |
|---|---|---|---|
| U1 | The build on the framework; CI with SpartanGraphics checked out beside it at a pinned commit; `ui-core` (`jvm`, `js`) on `graphics-core`, with a Java floor of 21 | G1, landed; 7 (P `io.github.spartanlaboratories:build-multiplatform-library`) | CI passes; `jvm` and `js` compile against `graphics-core` from the sibling checkout; the POMs and module metadata it would publish are read, with and without the sibling |
| U2 | The element tree: `Box`, `Image`, `Text`, `Group`; fractional positions, the aspect lock, conversion to shapes | U1 (L); G3, [#5][sg5] (L) | Layout tests on both targets |
| U3 | Dispatch: pointer routing, hover, triggers, guards, callbacks, the sink for unhandled input, `Scene`, `Stage`, key tables | U2 (L); G4, [#6][sg6] (L) | Dispatch tests on scripted input |
| U4 | The built-in elements: `Label`, `Panel`, `Button`, `StatBar`, the `Image` element | U3 (L) | The element tests ported from the client; captions measured with no backend |
| U5 | Scrolling on `Group`, where asked for | U2, U3 (L); G4 (L) | Tests of the wheel, the clamp and hit-testing |
| U6 | `ui-core` `0.1.0` | U1 to U5 (L); C2 (L); G7, [#9][sg9] (P `io.github.spartanlaboratories:graphics-core`) | With no sibling checkout `ui-core` builds and tests against the published `graphics-core`, and a consumer written for the check resolves `ui-core:0.1.0` |

**Unit 13, the game client:**

| Stage | Brings | Needs | Shown done by |
|---|---|---|---|
| C1 | The client's renderer, window and input replaced by `graphics-desktop`, and the world drawn from `STATE`; wheel zoom, edge panning, Escape, and a click that logs what it picked; `gametools` `6.0.0`; its remaining code out of the packages the libraries own. Its networking is untouched | G5, [#7][sg7] (L); 12 (L); 8 (P `io.github.spartanlabsgaming:gametools`) | The build and the remaining tests pass; no `org.lwjgl` import is left; started against a local server, the client shows the world textured, tinted and in list order, a missing texture white, and the camera controls working. The commit before C1 is tagged |
| C2 | The game's interface on `ui-core`: the viewport as the sink for unhandled input, the inspector, the menu, the orders, the key bindings | C1 (L); U4 (L) | The ported viewport tests pass with no window, on `graphics-test`; in play, a unit is selected, inspected and given each order |
| C3 | Click markers, the selected unit's outline, and camera follow built or retired | C1, C2 (L) | In play, a marker fades at the clicked point, and the outline follows pan and zoom |
| C4 | Sound through `audio-desktop` | C1 (L); G6, [#8][sg8] (L) | Each trigger plays, and a missing sound is logged. Whichever of C2 and C4 lands second connects the triggers |
| C5 | The README, the CHANGELOG, and the plans it replaces marked | C1 to C4 (L) | The documents match the controls, the requirements and the tests |

The client has no CI, so its stages are shown by a build on a developer's machine and a recording of the client in
play against a local server ([`research/stage-needs.md`](research/stage-needs.md#310-what-shows-each-stage-done),
section 3.10). From C1 to C3 it cannot be played in full. 124 of its 158 tests leave at C1, and U2 to U4 port theirs
from the tagged commit (same file, section 3.5).

### 10.3 The needs below the units

| Issue | Part of | Needs |
|---|---|---|
| GeneralTools [#21][gt21], the module split, cut down to the layout | 1 | Nothing open |
| GeneralTools [#41][gt41], the build on the framework | 1 | #21 (L); 2 (L); 4 (P `io.github.spartanlaboratories:build-base`); 5 (P `io.github.spartanlaboratories:markers-core`); 7 (P `io.github.spartanlaboratories:build-multiplatform-library`) |
| GeneralTools [#30][gt30], the review | 1 | #21, #41 (L) |
| GeneralTools [#31][gt31], the release | 1 | #30, #41 (L) |
| SpartanGraphics [#4][sg4], G2 | 10 | 9 (L); 1 (P `io.github.spartanlaboratories:GeneralTools-core`) |
| SpartanGraphics [#5][sg5], G3; [#6][sg6], G4 | 10 | #4 (L); #5 (L) |
| SpartanGraphics [#7][sg7], G5; [#8][sg8], G6 | 10 | #6 (L), each |
| SpartanGraphics [#9][sg9], G7 | 10 | #4 to #8 (L); C1 (L) |
| MyGameTools [#124][mgt124], the transport | 15 | Unit 15's own need, 8 (P `io.github.spartanlabsgaming:gametools`), with a link of its own (section 10.4). `webtools-udp` `2.1.0` is published. Gradle orders it above `2.0.1`, so it needs no strict pin, as `2.0.1a` would |
| MyGameTools, new: the module `gametools-protocol` | 15 | Unit 15's own need |
| MyGameTools [#132][mgt132], `GameClient` | 15 | #124 (L); the module (L) |

Unit 15's design states the order of #124 and the module, its review and how its branch reaches `master`.

### 10.4 What changes in the issues that exist

**Links added or removed:**

| Change | Why |
|---|---|
| [GeneralTools#41][gt41] becomes a sub-issue of [#7][gt7], and is blocked by [#21][gt21] | `3.0.0` is released from the framework's build, so the move is a part of it and lands in its branch, `feat/issue-7-kotlin-multiplatform`. It is written against the three modules the split leaves |
| [#30][gt30] and [#31][gt31] are blocked by #41 | The review covers the build that is released, and the release is cut from it |
| #21 is no longer blocked by [#23][gt23]; #31 is no longer blocked by #23 | Only #41 closes #23, and #41 waits for #21: the first link would be a circle. The second is met by #31's wait for #41 |
| #23 and [#17][gt17] become sub-issues of #41, as #17 is of #21 today; #41 also closes [#40][gt40] | The framework's plugins bring the Java floor and its check, the POM's address, and the root POM for plain Maven where unit 7 gives it. The two are parts of #41's own work, planned with it and closed by its landing. Left under #21, #17 would keep #21 open until the move that waits for #21 |
| [SpartanGraphics#4][sg4] is blocked by [#20][sg20] | G2 needs Kotlin 2.5.0 (section 6) |
| [SpartanGraphics#9][sg9] is blocked by the client's tracking issue, until C1 has an issue | A stand-in, below |
| [SpartanGraphics#2][sg2] is blocked by [#1][sg1] | Unit 19's need, P |
| [MyGameClient#9][mgc9] is blocked by the framework's [#70][bf70] | The wrapper it moves to is the one unit 6 settles. The link adds no wait to C1, which needs G5 and through it unit 9, and unit 9 needs unit 6 itself |
| [MyGameTools#124][mgt124] and [#132][mgt132] become sub-issues of unit 15's tracking issue; #132 is blocked by #124 and by the module's issue | Three breaking changes are one release only from one tracking issue's branch |
| [MyGameTools#124][mgt124] is also blocked by unit 8 itself | Until now only its text holds it back. The link holds it too when it is worked by itself, outside unit 15's order |
| Each new unit is blocked by what its row in section 10.1 names, and [#22][sg22] by all nineteen | The roadmap's own links |

The links that exist and stay: [#41][gt41]'s and [#20][sg20]'s four each, [#4][sg4]'s on [GeneralTools#7][gt7], those
between #4 and #9, and those of #30 and #31 on #21.

**Stand-in links.** A stage can wait for a stage that has no issue yet. The link then names that stage's tracking
issue, and moves to the stage's issue when it is filed. A stand-in on a tracking issue is safe only where nothing
inside that tracking issue waits for the issue that carries it: left in place, it then delays and stops nothing.

| Stand-in | Moves when | Left in place |
|---|---|---|
| [#9][sg9] is blocked by unit 13 | Unit 13's design files C1: #9 is then blocked by C1 | `0.1.0` comes after C5: late, never early |
| U6 is blocked by unit 13 | Unit 13's design files C2: U6 is then blocked by C2 | SpartanUI `0.1.0` comes after C5 |
| Never: C2 blocked by unit 11 | — | A circle: C2 would wait for U6, and U6 waits for C2. C2 names U4's issue (A4) |

No stage of the client waits for G7, for U6 or for [#1][sg1] as a whole. That is what keeps both stand-ins safe. The
bodies of #9 and of both tracking issues say which link moves, and unit 13's design moves both when it files its
stages.

**Texts amended:**

| Issue | What changes |
|---|---|
| [GeneralTools#7][gt7] | A comment gives the new order of its open sub-issues (section 7.2), in place of the list of 2026-11-23. Its body stays |
| [GeneralTools#21][gt21] | Cut down to the module layout: no Java floor and no rewritten root POM. Its first step revises the design (section 7.2) |
| [GeneralTools#41][gt41] | It is a part of `3.0.0`: it lands in #7's branch, after #21 and before #30. Which of its needs only a published version meets (section 10.3). It closes #23, #17 and #40, and brings the jar [#19][gt19] asks for |
| [GeneralTools#31][gt31] | The compilers its smoke matrix names (section 7.2) |
| The framework's [#15][bf15] | What the three libraries need of it (section 7.1) |
| The framework's [#65][bf65] | A comment names what section 7.1 lists. Its document changes in its own repository |
| [SpartanGraphics#20][sg20] | It lands before G2. `js` consumers need Kotlin 2.5 from then on |
| [SpartanGraphics#1][sg1] | G2 also waits for #20. `0.1.0` is released automatically, once C1 has landed. SpartanUI and the client have tracking issues, and wait for stages, not for the phase. Its design takes in the two parts of section 7.4. A comment records the change, as the issue asks |
| [SpartanGraphics#4][sg4] | It also needs #20, by landing, and `GeneralTools-core` `3.0.0` from Maven Central |
| [SpartanGraphics#9][sg9] | Released automatically. It also waits for C1 |
| [SpartanGraphics#2][sg2] | It waits for the published `0.1.0`. SpartanUI `0.2` is a follow-up. Its note that the roadmap document is on a branch is out of date |
| [MyGameClient#9][mgc9] | The Kotlin and the wrapper it moves to, and why: C1 builds with the libraries' checkouts included |
| [MyGameTools#124][mgt124], [#132][mgt132] | Their parent and milestone; the `webtools-udp` #124 takes; #132's module (section 7.3) |
| [MyGameTools#162][mgt162] | The marker's replacement, #153 and #157 leave it for unit 8 |

### 10.5 The releases the order implies

| Release | Unit | Kind | What it asks of a consumer |
|---|---|---|---|
| The framework line, with the consumer-floor setting | 4 | Feature release | Nothing: unset, a library publishes what it does today |
| The markers line, with `js` and `wasmJs` | 5 | Feature release of that line alone | Kotlin 2.5 or later on the new targets |
| The framework's Gradle | 6 | None where no published module changes (A6) | A library's wrapper at that Gradle when it moves |
| The framework line, with the multiplatform plugin | 7 | Feature release | — |
| GeneralTools `3.0.0` | 1, at [#31][gt31] | Major, six components in one release | Kotlin 2.2.0 or later and Java 17 on the JVM; Kotlin 2.5 or later on `js` and `wasmJs` |
| `gametools` `6.0.0` | 8 | Major | Kotlin 2.2.0 or later; `GeneralTools-core` `3.0.0` in place of `GeneralTools` `2.2.0` |
| SpartanGraphics `0.1.0` | 10, at [#9][sg9] | First release, every artifact with `graphics-bom` | Java 21 and Kotlin 2.2.0 or later on the JVM; Kotlin 2.5 or later on `js` |
| SpartanUI `0.1.0` | 11, at U6 | First release | As `graphics-core` `0.1.0`, which its metadata names |
| `gametools` `7.0.0` | 15 | Major, three breaking changes together | A server and a client that both speak the new format |
| `MyGameServer` | 16, 17 | Each plan says whether its published artifact's version moves. Unit 17 changes the wire format | A client on `GameClient` |
| SpartanGraphics `0.2.0` | 19 | Its design states it | SpartanUI `0.2` pairs with it |

MyGameClient publishes nothing. Nothing is released from a tracking issue's branch: GeneralTools `3.0.0` and
`gametools` `7.0.0` are each released when their branch reaches the default branch.

### 10.6 What is new

Each row is work with no issue. This document files none.

| Repository | New issue | Unit |
|---|---|---|
| SpartanUI | Tracking: SpartanUI `0.1.0`, with the stages U1 to U6 in its body | 11 |
| MyGameClient | Tracking: the client on SpartanGraphics and SpartanUI, with the stages C1 to C5 in its body | 13 |
| MyGameClient | The client on the released libraries | 14 |
| MyGameClient | The client's networking replaced by `GameClient` | 18 |
| MyGameTools | GameTools on GeneralTools 3 | 8 |
| MyGameTools | Tracking: the new wire format and the client-side session | 15 |
| MyGameServer | The server on the new wire format | 17 |
| SpartanUI, MyGameClient, MyGameTools | The stages U1 to U6 and C1 to C5, and the module `gametools-protocol` | Filed by the design of units 11, 13 and 15 |

### 10.7 Where the units land

Each unit lands in its own repository, so the units share no branch and this document gives them no common one. A unit
that is a tracking issue says in its own design how its stages reach the default branch, as unit 1 does with its
integration branch.

## 11. Risks at the systems level

- **Unit 7 has no design, and most of the roadmap waits for it.** GeneralTools' move, SpartanGraphics' move and
  SpartanUI's first build need its release, and through them every stage from G2 and U1 on. Only [#21][gt21], units
  2 to 6, 12 and 16, and the design of [#1][sg1] can go ahead of it.
- **The first upload through the framework's publishing plugin may be GeneralTools `3.0.0`:** six components, with
  artifact names that are new in the namespace, in a release that cannot be taken back (GeneralTools' design,
  assumption A22). The framework's own release ran none of that plugin's checks (the framework's roadmap, section 11).
  GeneralTools' design rehearses the release and counts its components before the landing (section 7.2). What no
  rehearsal reaches is the upload itself, and whether GeneralTools' way of signing works through the plugin is not
  established ([`research/generaltools-build-move.md`](research/generaltools-build-move.md), "Gaps"). Another library's
  release through the plugin, if one comes first, removes the risk.
- **The release budget.** `io.github.spartanlaboratories` takes at least seven releases from this roadmap: units 4, 5
  and 7, GeneralTools `3.0.0`, SpartanGraphics `0.1.0` and `0.2.0`, SpartanUI `0.1.0`. Fix releases and the framework's
  other units share the same seven a month. A landing made when the month is spent waits unreleased, and every unit
  with a P need of it waits too. `io.github.spartanlabsgaming` takes two for `gametools` and up to two for the server.
- **The client cannot be played in full from C1 to C3**, and has no sound until C2 and C4 have both landed. The commit
  before C1 is tagged, and the server stays on the present wire format through C5, so a playable pair exists
  throughout.
- **Unit 17's landing changes the deployed wire format.** From then until unit 18 lands, no client built from `master`
  reaches the deployed server, and a client on the old format that tries leaves a registered player behind, because
  the server registers a peer before the client refuses its reply and has no liveness timeout
  ([`research/gametools-releases.md`](research/gametools-releases.md), section 3.7). Unit 18 can only be started once
  unit 17 is closed, so that stretch is as long as unit 18's own work (A10).
- **From `2.0.1a` on, a client of `webtools-udp` takes datagrams only from the address it connected to.** A server whose
  replies leave from another address loses them ([`research/gametools-releases.md`](research/gametools-releases.md),
  section 7, L4). Whether the deployed server's do is first seen when unit 17 lands.
- **Two roadmaps share nine issues.** The order of one is not written in the other. This document repeats the two
  orders the framework's roadmap puts on shared units; that roadmap does not yet say what section 7.1 lists.
- **Stand-in links that are not moved** delay two first releases until C5 (section 10.4). A stand-in on the wrong side,
  C2 on SpartanUI's tracking issue, stops both repositories.
- **Work on a consumer builds against whatever its sibling checkout holds.** With units worked side by side, that can
  be another unit's unfinished branch, or a default branch that has moved past the commit the consumer was written
  against. After `0.1.0` it can be SpartanGraphics on its way to `0.2.0`. The designs of units 11 and 13 name the
  checkout such work builds against: one at the pinned commit, reached through the property of section 8.
- **Three builds are first composed in C1**, and two framework builds in U1 or U2, whichever first includes a
  SpartanGraphics commit after unit 9 (A5). `CompositeConsumerFloorTest` builds a JVM consumer only.
- **The compilers a consumer needs rise, and documents in two repositories still promise the older ones** (sections
  7.2 and 7.4). SpartanGraphics holds a floor of 2.2, which Kotlin 2.5.0 already deprecates (the framework's roadmap,
  section 7.6).
- **The web libraries follow the compiler.** A release of the framework that moves Kotlin moves what a `js` consumer
  of every library on it needs, and SpartanUI's compiler has to be at least SpartanGraphics'. The two libraries move
  their framework version together while one is built against the other.
- **Unit 6 may wait for a Kotlin release.** [#70][bf70] says whether the framework's Gradle moves outside the range
  its Kotlin plugin documents or with that plugin's next move. In the second case units 9 and 12, and every stage
  behind them, wait for that Kotlin.
- **GameTools' compiler.** Three open pull requests of MyGameTools would compile it with Kotlin 2.4.21. Merged before
  unit 17, they ask the server for a newer compiler than unit 16 gives it.
- **`gametools` `6.0.0` releases all that `master` holds** beyond the published jars, 20 main source files with seven
  breaks of their own, in the one release that also moves GeneralTools and the marker
  ([`research/gametools-releases.md`](research/gametools-releases.md), section 3.3). Its notes are written against the
  published jars, not the tag.
- **The framework's CI** failed at times because Maven Central refused its requests. Since [#46][bf46] closed it asks
  a mirror first. A mirror that refuses fails the job without Central being asked, and the framework's site workflow
  still resolves from Central alone ([#74][bf74]).
- **Breaking changes.** GeneralTools `3.0.0`, `gametools` `6.0.0` and `7.0.0`, and the server's wire format. Each is a
  major release of its own library; none is made in this repository.
- **Cross-repository.** Most of what sections 7 and 10.4 change is outside this repository: GeneralTools' design and
  the links and bodies of its issues, one issue and the roadmap document of the framework, MyGameTools' milestones and
  roadmap document. Seven issues are new, in SpartanUI, MyGameClient, MyGameTools and MyGameServer (section 10.6). The
  shared types are GeneralTools' basic types and `@SupportedExtension`; the one protocol is the wire format.

[sg1]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/1
[sg2]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/2
[sg3]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/3
[sg4]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/4
[sg5]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/5
[sg6]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/6
[sg7]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/7
[sg8]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/8
[sg9]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/9
[sg15]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/15
[sg18]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/18
[sg20]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/20
[sg21]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/21
[sg22]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/22
[sui2]: https://github.com/SpartanLaboratories/SpartanUI/issues/2
[gt7]: https://github.com/SpartanLaboratories/GeneralTools/issues/7
[gt17]: https://github.com/SpartanLaboratories/GeneralTools/issues/17
[gt19]: https://github.com/SpartanLaboratories/GeneralTools/issues/19
[gt21]: https://github.com/SpartanLaboratories/GeneralTools/issues/21
[gt23]: https://github.com/SpartanLaboratories/GeneralTools/issues/23
[gt30]: https://github.com/SpartanLaboratories/GeneralTools/issues/30
[gt31]: https://github.com/SpartanLaboratories/GeneralTools/issues/31
[gt40]: https://github.com/SpartanLaboratories/GeneralTools/issues/40
[gt41]: https://github.com/SpartanLaboratories/GeneralTools/issues/41
[bf15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[bf20]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/20
[bf46]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/46
[bf57]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/57
[bf65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[bf67]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67
[bf68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[bf70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[bf74]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/74
[gh36]: https://github.com/SpartanLaboratories/.github/issues/36
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[dash33]: https://github.com/SpartanLaboratories/.dashboards/issues/33
[dash34]: https://github.com/SpartanLaboratories/.dashboards/issues/34
[mgt49]: https://github.com/SpartanLabsGaming/MyGameTools/issues/49
[mgt50]: https://github.com/SpartanLabsGaming/MyGameTools/issues/50
[mgt71]: https://github.com/SpartanLabsGaming/MyGameTools/issues/71
[mgt78]: https://github.com/SpartanLabsGaming/MyGameTools/issues/78
[mgt79]: https://github.com/SpartanLabsGaming/MyGameTools/issues/79
[mgt87]: https://github.com/SpartanLabsGaming/MyGameTools/issues/87
[mgt91]: https://github.com/SpartanLabsGaming/MyGameTools/issues/91
[mgt103]: https://github.com/SpartanLabsGaming/MyGameTools/issues/103
[mgt124]: https://github.com/SpartanLabsGaming/MyGameTools/issues/124
[mgt126]: https://github.com/SpartanLabsGaming/MyGameTools/pull/126
[mgt127]: https://github.com/SpartanLabsGaming/MyGameTools/issues/127
[mgt132]: https://github.com/SpartanLabsGaming/MyGameTools/issues/132
[mgt145]: https://github.com/SpartanLabsGaming/MyGameTools/issues/145
[mgt147]: https://github.com/SpartanLabsGaming/MyGameTools/issues/147
[mgt153]: https://github.com/SpartanLabsGaming/MyGameTools/issues/153
[mgt157]: https://github.com/SpartanLabsGaming/MyGameTools/issues/157
[mgt162]: https://github.com/SpartanLabsGaming/MyGameTools/issues/162
[mgc3]: https://github.com/SpartanLabsGaming/MyGameClient/pull/3
[mgc4]: https://github.com/SpartanLabsGaming/MyGameClient/issues/4
[mgc6]: https://github.com/SpartanLabsGaming/MyGameClient/issues/6
[mgc7]: https://github.com/SpartanLabsGaming/MyGameClient/issues/7
[mgc8]: https://github.com/SpartanLabsGaming/MyGameClient/issues/8
[mgc9]: https://github.com/SpartanLabsGaming/MyGameClient/issues/9
[mgc10]: https://github.com/SpartanLabsGaming/MyGameClient/issues/10
[mgs7]: https://github.com/SpartanLabsGaming/MyGameServer/issues/7
[mgs12]: https://github.com/SpartanLabsGaming/MyGameServer/issues/12
[mgs13]: https://github.com/SpartanLabsGaming/MyGameServer/issues/13
[mgs15]: https://github.com/SpartanLabsGaming/MyGameServer/issues/15
[mgs16]: https://github.com/SpartanLabsGaming/MyGameServer/issues/16
[mgs17]: https://github.com/SpartanLabsGaming/MyGameServer/issues/17
[mgs18]: https://github.com/SpartanLabsGaming/MyGameServer/issues/18
[bf-roadmap]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md
[gt-design]: https://github.com/SpartanLaboratories/GeneralTools/blob/feat/issue-7-kotlin-multiplatform/docs/plans/7-kotlin-multiplatform/architecture.md
[mgt-roadmap]: https://github.com/SpartanLabsGaming/MyGameTools/blob/master/docs/framework-vision-and-roadmap.md
[pol-planning]: https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#planning-large-work
[pol-versioning]: https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md
[pol-tiers]: https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/stability-tiers.md
