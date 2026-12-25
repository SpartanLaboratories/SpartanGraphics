# Consequences: the split of the game client

- **Covers:** [SpartanLaboratories/SpartanGraphics#22][sg22], "Roadmap: split the game client into SpartanGraphics,
  SpartanUI and MyGameClient".
- **Architecture:** [`architecture.md`](architecture.md). A section, a unit number, a stage or an assumption named below
  with no document beside it is from there.
- **Status:** written with the design. No unit has been worked under it yet.

What the roadmap does to its surroundings by being written, and what it leaves to be done. What a unit publishes or
changes stands in that unit's own documents. The baseline is the one of
[section 2.1](architecture.md#21-the-repositories): `main` at `209dc49` here, and a named commit of every other
repository.

## 1. Published artifacts

None. The roadmap is documents: no module, no published file and no version changes. The releases its units lead to are
in [section 10.5](architecture.md#105-the-releases-the-order-implies).

## 2. Blast radius

### 2.1 In this repository

- **Files.** This folder alone. No source, test, build script or workflow changes.
- **`README.md` and `CHANGELOG.md`** stay as they are, since nothing they describe changes.
- **The state boards.** The roadmap designs no system of this repository, so it gives them none.
- **What a consumer is promised** changes later, with units 9 and 10. Three documents promise older compilers, and
  `CompositeConsumerFloorTest`, with what `CONTRIBUTING.md` says of it, compiles with one
  ([section 7.4](architecture.md#74-the-split-plan-and-spartangraphics-own-documents)).

### 2.2 On GitHub

Filing the roadmap opens seven issues and a Project, sets the links, and amends open issues.
[Section 10.4](architecture.md#104-what-changes-in-the-issues-that-exist) names each change to an issue that exists, and
[section 10.6](architecture.md#106-what-is-new) what is new.

### 2.3 Documents of other repositories

Each changes in its own repository, with the work in the last column. No rule of the organization changes.

| Repository | What changes | With |
|---|---|---|
| GeneralTools | The design of `3.0.0`, its `impact.md` and the README ([section 7.2](architecture.md#72-generaltools-design-of-300)) | The first step of [GeneralTools#21][gt21] |
| SpartanLabsBuildFramework | Its roadmap: assumption A5 and sections 7.4, 7.6 and 9 ([section 7.1](architecture.md#71-the-build-frameworks-roadmap)) | No unit. A comment on [#65][bf65] names them |
| MyGameTools | The milestones, and the release numbers in its roadmap document ([section 7.3](architecture.md#73-gametools-roadmap-and-milestones)) | Unit 8 |
| SpartanUI | Its copy of the split plan ([section 7.4](architecture.md#74-the-split-plan-and-spartangraphics-own-documents)) | The design of unit 11 |

## 3. Adoption

No repository adopts anything by this document. What each takes from the others when its unit lands:

| Repository | Until then | Takes | With |
|---|---|---|---|
| GeneralTools | Conventions of its own on the branch for `3.0.0`, and its own copy of the marker | The framework's plugins, and `markers-core` | Unit 1, in [#41][gt41] |
| SpartanGraphics | Conventions of its own. No basic types, and no interim ones | The framework's plugins; then GeneralTools' types and the marker | Unit 9; G2 |
| SpartanUI | No build | The framework's plugins, with its first build; `graphics-core` from a sibling checkout, then from its release | U1; U6 |
| MyGameTools | `GeneralTools` `2.2.0`, its own copy of the marker, and `WebTools` `2.0.0c` | `GeneralTools-core` `3.0.0` and `markers-core`; then `webtools-udp` | Unit 8; unit 15 |
| MyGameClient | Its own renderer, interface, sound and networking, on `gametools` `5.0.0` | The libraries from sibling checkouts, with `gametools` `6.0.0`; then their releases; then `GameClient` | Units 13, 14 and 18 |
| MyGameServer | `gametools` `5.0.0` | `gametools` `7.0.0` in one step. It takes none of the libraries of this split | Unit 17 |

MyGameTools' build keeps conventions of its own: its move is no unit here
([section 4](architecture.md#4-non-goals-and-follow-ups)).

## 4. Consumers

- **The compiler a consumer needs rises**, to Kotlin 2.2.0 on the JVM and to 2.5 on the web targets, with GeneralTools
  `3.0.0` and everything built on it ([section 10.5](architecture.md#105-the-releases-the-order-implies)). No consumer
  in these repositories is cut off: the client and the server move their compilers first, with units 12 and 16.
- **The game cannot be played in full from C1 to C3**, and between units 17 and 18 no client built from `master` reaches
  the deployed server ([section 11](architecture.md#11-risks-at-the-systems-level)). A10 is what that rests on.
- **.dashboards** waits for U1 to U5 and G1 to G5 with an application's window ([.dashboards#34][dash34]). It can be
  linked to the stages of SpartanUI once the design of unit 11 has filed them.

## 5. Sibling units

None: [#22][sg22] has no parent issue and no sub-issue. Its units are issues of their own in eight repositories, and
each lands by itself. What the design of one owes another:

| The design of | Owes | To |
|---|---|---|
| Unit 7, the framework's [#15][bf15] | For each line of the table in [section 7.1](architecture.md#71-the-build-frameworks-roadmap), whether the plugin gives it or the library keeps it | [GeneralTools#41][gt41], unit 9 and U1 |
| Unit 10, [#1][sg1] | A stage for a texture named by its asset, and for the default font's metrics without a backend ([section 7.4](architecture.md#74-the-split-plan-and-spartangraphics-own-documents)) | U2 to U4 and C1 |
| Unit 11 | The issues of its stages, U4's above all, before the design of unit 13 is written (A4) | C2 |
| Unit 13 | The issues of its stages, and with them both stand-in links moved: [#9][sg9] to C1, and U6 to C2 ([section 10.4](architecture.md#104-what-changes-in-the-issues-that-exist)) | SpartanGraphics `0.1.0` and SpartanUI `0.1.0` |
| Unit 15 | The packages of the wire types, how the protocol states its version, and how three breaking changes reach `master` as one release ([section 8](architecture.md#8-extension-and-stability), A8) | Units 17 and 18, and [MyGameTools#71][mgt71] |

## 6. Neighbouring issues

[Section 4](architecture.md#4-non-goals-and-follow-ups) gives the open issues that the units touch a place, or says that
they have none. These touch the roadmap from outside it:

| Issue or pull request | How |
|---|---|
| The framework's roadmap, [#65][bf65] | It shares nine issues with this one ([section 7.1](architecture.md#71-the-build-frameworks-roadmap)) |
| [KotlinBottools#89][kb89] | The first library which that roadmap moves. Nothing here waits for it. Released first, it takes the first upload through the publishing plugin off GeneralTools `3.0.0` ([section 11](architecture.md#11-risks-at-the-systems-level)) |
| The framework's [#73][bf73] | Its check of the Java floor passes over the versioned classes of a multi-release jar. GeneralTools, SpartanGraphics and SpartanUI take that check with the framework, and none of them waits for the fix |
| Open pull requests [.github#38][gh38] and [GeneralTools#43][gt43] | A release rehearsed in CI, through a workflow the organization's libraries share. It publishes nothing. It reads what a build makes where the release process reads its `coordinates(...)` calls, so the plan of unit 2 starts from it once it has landed. It has run on one module, and unit 1 releases six components |
| MyGameTools [#150][mgt150], [#151][mgt151] | [#124][mgt124] replaces the transport under the test of the first and rewrites the refusal the second is about. The design of unit 15 says what is left of each |

## 7. Follow-ups

### 7.1 Issues and releases that come later

- **The stages of units 11 and 13, and the module `gametools-protocol`,** get their issues from the designs of units 11,
  13 and 15 ([section 10.6](architecture.md#106-what-is-new)).
- **SpartanUI `0.2`, and the client on SpartanGraphics `0.2.0`,** follow unit 19. The combat package and what builds on
  it follow unit 15 ([section 4](architecture.md#4-non-goals-and-follow-ups)).

### 7.2 Found on the way

None is a unit. The last column says what each has to come before, or what settles it.

| Repository | What | When |
|---|---|---|
| MyGameServer | The latest deployment failed, and most likely never reached its machine ([`research/gametools-releases.md`](research/gametools-releases.md), section 8) | Before unit 17, which needs it: landing that unit deploys |
| MyGameTools [#163](https://github.com/SpartanLabsGaming/MyGameTools/issues/163) | `Stop` no longer halts a unit that walks to a directly assigned destination, and the CHANGELOG says that a moving unit still halts (same file, section 3.7) | Before unit 8 writes the notes of `6.0.0` |
| MyGameTools [#164](https://github.com/SpartanLabsGaming/MyGameTools/issues/164) | The openness review of `gametools-world` is still due ([section 4](architecture.md#4-non-goals-and-follow-ups)) | Before the major release that takes its openings is planned |
| MyGameTools | Pull request [#126][mgt126] plans [#124][mgt124] for the order it had before ([section 7.3](architecture.md#73-gametools-roadmap-and-milestones)) | The design of unit 15 replaces it, and it is closed then |
| SpartanGraphics | The roadmap document says that releases are made by hand and that seven test sets have a package ([section 7.4](architecture.md#74-the-split-plan-and-spartangraphics-own-documents)) | The design of unit 10 corrects it |
| SpartanUI | Its copy of the split plan is out of date in all but the names of elements (same section) | The design of unit 11 says what of it holds |

## 8. Known gaps

What the roadmap could not establish. What it leaves out on purpose is in
[section 4](architecture.md#4-non-goals-and-follow-ups).

- **No build was run.** That the builds compose, that a composed multiplatform build publishes what its metadata says,
  and that `gametools` `6.0.0` resolves one GeneralTools are read from sources. U1, U2, C1 and unit 8 are the first to
  show them (A5, A7).
- **The framework's [#15][bf15] and [#68][bf68] have no design.** What the three libraries get from the framework, and
  how large GeneralTools' move is, are not known before they have one (A3).
- **Whether [#70][bf70] moves a published version, or waits for a Kotlin release,** which units 9 and 12 would then wait
  for too (A6, [section 11](architecture.md#11-risks-at-the-systems-level)).
- **Whether GeneralTools' way of signing works through the framework's publishing plugin**
  ([section 11](architecture.md#11-risks-at-the-systems-level)).
- **Which commit the published `gametools` `5.1.0` was built from.** It is not the tag `v5.1.0`
  ([`research/README.md`](research/README.md#verification-results), "Verification results").
- **Whether a game server is deployed and running,** and whether its replies leave from the address a client connects to
  (A10, [section 11](architecture.md#11-risks-at-the-systems-level)).
- **Who else compiles against `GeneralTools` and `gametools`.** Only the organization's own consumers are known.
- **What the uncommitted work in MyGameClient holds.** It was not read, and a feature in it is on no stage
  ([section 10.1](architecture.md#101-the-units-in-order)).
- **How long unit 7 takes.** Most of the roadmap waits for it, and nothing gives an estimate.

## 9. The plan's assumptions

The assumptions of [section 3](architecture.md#3-assumptions). Each row says what holds at the baseline, or what first
shows whether the assumption holds.

| Assumption | Outcome |
|---|---|
| A1: the client takes `graphics-desktop` in C1 and `ui-core` first in C2 | Open until the design of unit 13 |
| A2: the elements beyond the split plan's are no part of `ui-core` `0.1.0` | Open until the design of unit 11 |
| A3: the framework's multiplatform plugin gives what the three libraries need | Open until the design of unit 7 |
| A4: the designs of units 10, 11 and 13 are written in that order | Open. The first waits for nothing, and the second for the release of unit 7 |
| A5: a composite build works in three cases that nothing has tried | Open until U1 or U2 for the builds on the framework, and until C1 for the client's |
| A6: unit 6 changes no published module, or lands before unit 7 | Open until unit 6 lands |
| A7: `gametools` `6.0.0` resolves one GeneralTools | Open until unit 8 |
| A8: unit 15 reaches `master` as one release | Open until the design of unit 15 |
| A9: no release has a date this order has to meet | Holds at the baseline: no open milestone of these repositories has a date |
| A10: nobody outside the organization plays from C1 to C3 or between units 17 and 18 | Open. No repository shows it |

[sg1]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/1
[sg9]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/9
[sg22]: https://github.com/SpartanLaboratories/SpartanGraphics/issues/22
[gt21]: https://github.com/SpartanLaboratories/GeneralTools/issues/21
[gt41]: https://github.com/SpartanLaboratories/GeneralTools/issues/41
[gt43]: https://github.com/SpartanLaboratories/GeneralTools/pull/43
[gh38]: https://github.com/SpartanLaboratories/.github/pull/38
[bf15]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15
[bf65]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/65
[bf68]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/68
[bf70]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/70
[bf73]: https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73
[kb89]: https://github.com/SpartanLaboratories/KotlinBottools/issues/89
[dash34]: https://github.com/SpartanLaboratories/.dashboards/issues/34
[mgt71]: https://github.com/SpartanLabsGaming/MyGameTools/issues/71
[mgt124]: https://github.com/SpartanLabsGaming/MyGameTools/issues/124
[mgt126]: https://github.com/SpartanLabsGaming/MyGameTools/pull/126
[mgt150]: https://github.com/SpartanLabsGaming/MyGameTools/issues/150
[mgt151]: https://github.com/SpartanLabsGaming/MyGameTools/issues/151
