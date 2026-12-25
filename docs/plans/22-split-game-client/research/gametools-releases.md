# GameTools' next two major releases

Read on 2026-12-25 at SpartanLabsGaming/MyGameTools `30e3109177`, MyGameClient `02974acd8f`, MyGameServer
`ac3135eede`, and SpartanLaboratories/GeneralTools `56d93e989e` (branch `feat/issue-7-kotlin-multiplatform`).
Nothing was built or run.

## 1. Question

What does GameTools' major release on GeneralTools 3 change for GameTools, the game client and the game server,
what does the major release with the new wire format need after it, and what does each consumer need at each step?

An answer has to meet these requirements:

- a breaking change is a major release, except to an Experimental seam
  ([versioning](https://github.com/SpartanLaboratories/.github/blob/main/policy/public-surface/versioning.md));
- the GeneralTools 3 release is a major of its own and comes first;
- the game client's GeneralTools and GameTools' GeneralTools are one major version;
- where a client and a server released apart stop understanding each other, the break is stated;
- the server moves to the new wire format.

Below, **6.0.0** names the GeneralTools 3 release and **7.0.0** the release with the new wire format (what
GameTools' milestone and documents still call `6.0.0`).

## 2. Bottom line

- **6.0.0 can be released as soon as GeneralTools 3.0.0 is on Maven Central.** No half-built work is on
  `master`. It also carries everything unreleased on `master`, which already breaks the published `5.1.0`, so
  there is no `5.x` release left to cut from `master`.
- **MyGameTools#124 has no technical need for physics, vision or combat.** It goes directly after 6.0.0, as
  7.0.0, with MyGameTools#132 in the same major. Its "after the last 5.x feature release" is a release-order
  condition only. Its plan (pull request #126) is stale and needs revising before it is executed.
- **Over the present wire format a 6.0.0 peer and a 5.0.0 peer understand each other both ways**: no
  GeneralTools type crosses the wire. **With #124 every old/new pair fails at the handshake**, in both
  directions, with no downgrade path.
- **The server goes straight from 5.0.0 to 7.0.0**, in one issue that needs MyGameServer#15 landed and
  `gametools-net` 7.0.0 published. It meets no GeneralTools 3 compile break, but one behaviour change (`Stop`)
  that fails one of its tests.
- **The client takes 6.0.0 in C1** after MyGameClient#9 (Kotlin 2.2.0 or later). Its networking files compile
  unchanged. Later it replaces `gametools` with a new client-safe artifact, `gametools-protocol`.
- **Put two cheap changes in 6.0.0:** depend on `GeneralTools-core`, not the umbrella, and use `markers-core`
  in place of GameTools' own unreleased marker. Leave the other planned breaks for 7.0.0 or later.

## 3. Findings

"Read" means read in code, documents or published artifacts. "Inferred" means reasoned from them and not run.

### 3.1 GameTools' modules and their GeneralTools use (read, `30e3109177`)

Group `io.github.spartanlabsgaming`, all four at `5.1.0` in the build files. `build-logic` convention
`gametools.kotlin-library` gives every module `api` on `io.github.spartanlaboratories:GeneralTools:2.2.0`,
`kotlinx-serialization-json:1.7.3` and `slf4j-api:2.0.16`. Kotlin 2.2.0, Gradle 9.7.1, `jvmToolchain(23)` with no
separate Java floor, so consumers need JDK 23.

| Artifact | Depends on | GeneralTools types in its public API |
|---|---|---|
| `gametools-core` | (convention only) | `Square`, `Point`, `Dimensions`, `Color`, `TwoDoubles` |
| `gametools-world` | `api` core | `Square`, `Point`, `Dimensions`, `CenteredBox` |
| `gametools-net` | `api` core, `api` `WebTools:2.0.0c` | none of its own; `Point` only inside `StandardCommandApplier` |
| `gametools` | `api` all three | re-export |

- `Square`: `VisibleObject.area` and `VisibleObject(area: Square, ...)`, `Space.bounds`, `TiledMap.bounds`,
  `Zone(name, bounds, column, row)`.
- `Point` / `Dimensions`: `GameObject.location`; constructors of `VisibleObject`, `Actor`, `Alive` and the
  projectiles; `VisibleObject.dimensions`; `Actor.destination`; `Alive.respawn`; `Move.destination`;
  `Space.contains` / `isWalkable`; `TiledMap.tileAt` / `terrainAt`; `ZoneGrid.zoneAt`; `SpawnPoint.position`;
  `UnzonedPointException.point`.
- `CenteredBox`: `StaticGeometry(obstacles)`. `Color`: `VisibleObject.color`, `ColorSnapshot.from`.
- The wire classes (`PointSnapshot`, `DimensionsSnapshot`, `ColorSnapshot`, the `DrawableSnapshot` family) are
  GameTools' own plain numbers. Only their `from(...)` factories take GeneralTools types.

### 3.2 What GeneralTools 3.0.0 breaks in GameTools (read)

Source: GeneralTools `README.md` "3.0.0 migration notes" and
`docs/plans/7-kotlin-multiplatform/architecture.md` §8.3, on the branch.

- `Square` is `Rectangle` (no alias): 18 lines in 6 main files and 23 lines in 8 test files name
  `Square`.
- `Rectangle.location` and `.dimensions` are `val`. `VisibleObject.dimensions`'s setter
  (`area.dimensions = value`) becomes `area.dimensions.setTo(value)`, which copies instead of adopting the
  instance: a silent behaviour change.
- `Point` mutation and every `Color(...)` call still compile. `Color` now throws on a channel outside `0..255`.
- Every GeneralTools type GameTools uses is in the common code, so in `GeneralTools-core`. `GeneralTools-desktop`
  holds `UserActions`, which GameTools does not use.
- A consumer of GameTools changes code only where it names these members: it implements `Space`, builds a
  `VisibleObject` from an `area` or a `Zone` from `bounds`, or reads `area` / `bounds`. The client and the server
  do none of these.
- A published `gametools` 5.x cannot run beside GeneralTools 3.0.0 (`NoClassDefFoundError` for `Square`;
  inferred by GeneralTools' design, not executed).

GeneralTools 3.0.0's planned build move (SpartanLaboratories/GeneralTools#41) puts `markers-core` in its API, which
depends on `kotlin-stdlib` 2.3.0 (L8). **So, with that move in 3.0.0, 6.0.0 raises GameTools' consumer floor
to Kotlin 2.2.0 whatever GameTools does itself** (inferred; the same figure is in SpartanLabsBuildFramework
`docs/plans/65-roadmap-after-1-0-0/architecture.md` §2.4).

### 3.3 The unreleased work, and whether anything stops a release

**The published `5.1.0` is not the `v5.1.0` tag (inferred from the artifacts, L9).** The tag is on the
2026-09-07 release commit. The jars on Maven Central, uploaded 2026-09-16, already hold the intent layer, the
spatial index, `TiledMap` and the zone package, which landed after the tag. So the content of the `5.2.0`
milestone is already published, and `CHANGELOG.md` `[Unreleased]` describes much that consumers already have.

Against the published `5.1.0`, `master` changes 20 main source files (+1118 / −68). These break it (read):

| Break | Symbol |
|---|---|
| removed | `ZoneIndex.refresh(World)` (now `step()` through `World.installSystem`) |
| return type | `ZoneIndex.zoneOf`: `Zone?` to `Result<Zone>` |
| return type | `TiledMap.spawnPoint`: `SpawnPoint?` to `Result<SpawnPoint>` |
| return type | `TiledMap.terrainAt`: `TerrainType?` to `Result<TerrainType>` |
| now opt-in | `ZoneIndex` requires `ExperimentalGameToolsApi` |
| behaviour | `Zone` equality ignores `bounds` |
| dependency | `gametools-core` and `gametools-world` no longer bring `WebTools` |

Additions include the World Systems core (#76, #77; Experimental), `ExperienceReceiver`, and the tier markers.
Measured from the tag instead, it is 115 commits and 38 main files (+2400 / −126).

Nothing blocks a release technically. Nothing is half built: unproven seams are Experimental; the combat package
(#71) is one unmerged commit on `feature/71-combat-package`, 76 commits behind; physics (#49) has plans and no
code; vision (#50) has neither. #78 and #79 are not started on `master`. What to fix with the release:

- `CHANGELOG.md` and the migration notes have to be written against the published artifacts, not the tag.
- `WebTools:2.0.0c` asks for `GeneralTools:2.0.1` (L10). Its jar references no GeneralTools class (read), and
  GeneralTools 3.0.0's design publishes a constraint that lifts that request to 3.0.0 (architecture §S14; untested
  until published).
- Open defects that exist already (#81, #82, #150 to #153, #157) are not created by the release.

### 3.4 The breaking changes that wait for a major

| Item | Breaks | Belongs with | Met twice if split? |
|---|---|---|---|
| Replace GameTools' `SupportedExtension` with `markers-core` (part of #162) | the Kotlin floor, and a public class once it has been released | **GeneralTools 3**: the floor rises there anyway, and no published artifact holds the copy yet | Yes if 6.0.0 ships the copy: removing it later is a break |
| The rest of #162 (build move) | nothing in the API | neither; blocked by #127, SpartanLabsBuildFramework#68 and SpartanLaboratories/.github#36 | no |
| #124 wire format and `GameServer`'s supertype package | wire and source | network | no |
| #132 as the roadmap places it (`gametools-protocol`) | artifact, and some factory signatures (3.6) | network | see #71 |
| #71 combat package | imports of `Alive`, `AliveSnapshot`, `CombinedStatSnapshot`, `BuffSnapshot` and more | neither; but it moves wire types that `gametools-protocol` also moves | **Yes**: snapshot imports change twice if #71 and the module split land in different majors with different packages |
| `Movement`, `Player`, `EventBus` openings (`docs/api-openness-decisions-6.0.0.md`) | `Movement` subclassers and `when`; `EventBus` binary shape | neither; the `Movement` change is to be made once with physics' delta refactor (#49) | no for the client and server, which use none of these |
| #78 `ExperienceSystem` | nothing: a new class | neither; needs #71's package | no |
| #79 graduate `WorldSystem` | nothing: an opt-in requirement is removed | neither; needs #78 | no |

#78 and #79 sit in the `6.0.0` milestone but need no major. The openness document also asks for a review of
`gametools-net` and `gametools-world` surfaces before the major is planned; no issue holds it, and #126 moves the
`gametools-net` half to #103.

### 3.5 MyGameTools#124 (pull request #126, head `4a305175`; read)

**What it changes.** `gametools-net` only: `WebTools:2.0.0c` becomes `webtools-udp`; `GameServer` moves to package
`com.spartanlabs.webtools.udp` and the channel API; refusal (full, blank name, not ready) happens at the handshake
in `admit()`; the test harness is rebuilt. The `STATE` / `INPUT` / `COMMAND` text and JSON do not change.

**What it needs.** Only `webtools-udp` from Maven Central: `2.0.0`, `2.0.1`, `2.0.1a` and, since 2026-12-25, `2.1.0`
are all published (L2). `2.1.0` holds the fix of `2.0.1a`, changes nothing on the wire, and asks for Java 11 and
`kotlin-stdlib` 2.2.0 as `2.0.1a` does. `webtools-udp` has no GeneralTools dependency.

**What breaks between old and new** (L3): handshake reply `REGISTERED` becomes `REGISTERED 2`; later datagrams are
framed; unframed ones are dropped. Source: consumers that import `com.spartanlabs.webtools.*` through
`gametools-net` (the client does) stop compiling.

**Why its text waits for 5.x.** The issue says "Rides the Phase 2 Major, 6.0.0 — merge after the last 5.x feature
release"; the plan says the branch is cut after that release is tagged, and its precondition names the pending
`WorldSystem` work. The reason that holds technically is that GameTools is trunk-based with one release line
([branching model](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md#branching-model)):
once a break is on `master`, nothing but a major can be released from it. Nothing in #124 uses physics, vision or
combat code; its files and theirs are in different modules. #49 is reopened and being re-planned, #50 is not
planned, and neither has a `blocked by` link to or from #124. With 3.3, the condition is already met: the last
`5.x` release is the published `5.1.0`. What is left is **after 6.0.0 is published**, or 6.0.0 would carry the
wire break.

**What is stale in the plan:** it pins `2.0.0` (two newer releases exist and its own precondition 5 says to stop
for that); it assumes GeneralTools 2.2.0; it says no client ships, against the roadmap's amendment of 2026-10-08;
its file and line citations are from `e2192b0` (2026-09-26). The issue's comment asks whether `2.0.0` carries the
rejoin fix: it does (L5).

### 3.6 MyGameTools#132, the client-side session (read)

**Where it lands.** The title says `gametools-net`. The roadmap document (§2.1, §3 Phase 3 note, §5) and the
issue's comment of 2026-10-09 put `GameClient` in a **new module `gametools-protocol`**, with the shared wire
types and no server dependencies, shipping in the same major as #124, right after it. The title, the body's
"Timing" paragraph and the missing milestone are out of date.

**What it needs.** #124 landed (`MultiConnectionUDPClient` cannot talk to a 2.0.0c server, L3), and the module
split, which the issue's body does not describe and no other issue holds:

- the snapshot classes live in `gametools-core`, and `ClientCommand`, `ClientCommandCodec` and `MouseAction` in
  `gametools-net`; `EntityId` in core;
- the snapshots' `companion` `from(domainObject)` functions take core types, so they have to become extensions in
  core (a binary break; source needs an import);
- `ActorSnapshot.intent` defaults to core's `Idle.label`.

**Same major as #124: yes.** It needs #124 merged, not #124 released. The wire JSON survives a package move,
because every subtype and command has an explicit `@SerialName`.

**Design points for the issue** (inferred from `NetworkClient` and MyGameServer's `Main.kt`): the server answers
`PING` with a raw `PONG` through `GameServer.push`, so `GameClient` needs a raw-message callback that mirrors
`onPlayerMessage`; and `webtools-udp`'s keepalive is opt-in, so `GameClient` must start it (L11).

### 3.7 Compatibility at each step (read in code; not run)

What decides it over the present format: `GameServer.broadcast` encodes with the default `Json` (discriminator
`type`, defaults omitted); `NetworkClient` decodes with `Json { ignoreUnknownKeys = true }`; subtypes are
`visibleObject` / `actor` / `alive`; `EntityIdSerializer` writes a bare `Long`; `ClientCommandCodec` uses
`ignoreUnknownKeys` and the six `gametools.*` names; `INPUT` is a default-`Json` `MouseAction`. The only field
added since `5.0.0` is `ActorSnapshot.intent`, defaulted (L7).

| Client \ Server | 5.0.0 | 6.0.0 | 7.0.0 |
|---|---|---|---|
| 5.0.0 | works (today) | works; `intent` ignored | fails: `Expected 'REGISTERED' but got: REGISTERED 2` |
| 6.0.0, own `NetworkClient` | works; `intent` defaults to `idle` | works | fails, same |
| `GameClient` (7.0.0) | fails: `IncompatibleProtocolException` | fails | works |

- In each failing pair the server has registered the peer before the client rejects the reply. `GameServer` has no
  liveness timeout, so MyGameServer would keep a ghost player with units in one of its four slots (inferred).
- **Same messages, different behaviour.** `Stop` at `5.0.0` pins `destination` to `location`. Since `5.1.0` on
  Central it is `clearIntent()`, and `Idle` clears nothing: an actor walking because `destination` was assigned
  directly, not through an `Intent`, is **not stopped**. `CHANGELOG.md` says a moving unit still halts.
  MyGameServer's `connectPlayer` assigns `destination` directly, and its test
  `Stop pins an owned unit's destination to its current location` would fail on 6.0.0 or later.

### 3.8 The server (read, `ac3135eede`)

- `implementation("io.github.spartanlabsgaming:gametools:5.0.0")`; declares Kotlin 1.9.24 beside `kotlin-dsl`
  (a local build output carries metadata `2.2.0`, so the effective compiler differs from the declared one);
  Gradle 9.7.1; CI on JDK 23. It names no `WebTools` type and no `Square`.
- Uses `GameServer`'s constructor, `playerNames`, `push`, `broadcast`, `shutDown`, plus `ClientCommandCodec`,
  `applyTo`, `Alive`, `Player`, `World`.
- For 7.0.0: the dependency version, and the `Stop` behaviour. #124 needs no source change from a server that
  names no `WebTools` type (its plan's `CHANGELOG` text, and the imports here).
- **6.0.0 first is not needed**: it keeps working against 6.0.0 clients as it is.
- **In the way:** #15 (compiler; a need). Not in the way: #7 (same file, order only; drop `kotlin-dsl` with #15),
  #13 (needs #15), #12, #16, #18. #17 must choose a floor of **23 or more** while GameTools publishes 23, not the
  organization's minimum of 11.
- **Every push to `master` deploys** (`.github/workflows/deploy.yml`), so merging the move changes the live wire
  format.

### 3.9 The client (read, `origin/master` `02974acd8f`)

`api("io.github.spartanlabsgaming:gametools:5.0.0")`, Kotlin 2.1.20, Gradle 9.0.0, toolchain 23.

**At 6.0.0 (C1):**

- MyGameClient#9 first: a 2.1.20 compiler cannot be relied on to read 2.3 metadata (L6).
- `build.gradle.kts`: the `gametools` version. It must leave no `gametools` 5.x in the graph.
- `Square` to `Rectangle`: 27 lines in 9 files (`Main.kt`, `UiRenderer.kt`, `Button.kt`, `Portrait.kt`, `UI.kt`,
  `Viewport.kt`, `ButtonTest`, `StatBarTest`, `UiTest`). These are the client's own geometry, and most are in
  code C1 deletes.
- `UI.kt`'s `Color.lightened` extension is shadowed by GeneralTools' rounding member (`UiTest` expects 177, would
  get 178), for as long as `UI.kt` stays.
- `Portrait`'s binding builds a `Color` from network values; use `Color.of`, which clamps.
- `NetworkClient`, `ProtocolParsing`, `ClientCommands`, `DrawableSnapshots`, `EntityLookup` compile unchanged.

**At 7.0.0:** `GameClient` replaces `NetworkClient`, `ProtocolParsing` and `ClientCommands` (tests
`ClientCommandsTest`, `ProtocolParsingTest` go); `DrawableSnapshots` and `EntityLookup` stay. The import
`com.spartanlabs.webtools.MultiConnectionUDPServer` (used for `COMMON_LISTEN_PORT`) goes. The client cannot take
`gametools` 7.0.0 while it still has its own socket code without porting it.

### 3.10 Artifacts each consumer names

| Step | Client | Server |
|---|---|---|
| Today | `io.github.spartanlabsgaming:gametools:5.0.0` (`api`) | `io.github.spartanlabsgaming:gametools:5.0.0` |
| 6.0.0 | `io.github.spartanlabsgaming:gametools:6.0.0` | unchanged |
| 7.0.0 | `io.github.spartanlabsgaming:gametools-protocol:7.0.0` (name from the roadmap; not yet a module) | `io.github.spartanlabsgaming:gametools:7.0.0`, or the narrower `gametools-net:7.0.0` |

GameTools itself names `io.github.spartanlaboratories:GeneralTools-core:3.0.0` (6.0.0), then also
`io.github.spartanlaboratories:webtools-udp` (7.0.0). Neither consumer needs to name GeneralTools.

## 4. How comparable projects do it

- **A wire version is checked at connect time and a mismatch is refused, not negotiated.** `webtools-udp` 2.x
  asserts `REGISTERED 2` with no downgrade (L3). [netcode 1.03](https://github.com/mas-bandwidth/netcode/blob/main/STANDARD.md)
  has both a version string and an application **protocol id**, and ignores a request that mismatches either
  (L12). Common practice for game transports; two sources.
- **GameTools has only the transport's half.** Its JSON protocol carries no version, although the roadmap §6 says
  the protocol "carries an explicit version". A transport major says nothing about the game messages' schema.
- **Additive fields with defaults plus `ignoreUnknownKeys`** is how GameTools has stayed wire-compatible (L7):
  idiomatic kotlinx.serialization, and it needs `ignoreUnknownKeys` on every reader.
- **A dependency major is its consumers' major when the dependency's types are in the public API** (semver rule 8,
  L13), which is the case here: `Square` is in GameTools' signatures.

## 5. Pitfalls and regrets

- **A `5.x` hotfix branched from the `v5.1.0` tag, as the branching model says, would drop what the published
  `5.1.0` already holds.** The base would have to be the commit the artifacts came from.
- **Kotlin bumps.** The open Dependabot pull requests (#138, #140, #141) move GameTools to Kotlin 2.4.21. Merged
  without a language-version floor, the release would carry metadata the client and server cannot read. The same
  holds for #162's move to the framework's Kotlin.
- **The umbrella `GeneralTools` in `api`** hands every server the desktop module (mouse, keyboard, screen).
  Narrowing it after 6.0.0 is another break.
- **Lettered versions:** `webtools-udp:2.0.1a` sorts below `2.0.1`, so it must be pinned `strictly` or a graph
  silently takes the unfixed one (L4). `2.1.0` sorts above both and needs no strict pin.
- **The origin screening of `2.0.1a` and later** drops a server's datagrams when its replies leave from another
  address than the client sent to (L4): check on the deployed VM.
- **A release order enforced only by prose.** #124's "after 5.x" text outlived the facts; a `blocked by` link to
  the 6.0.0 release issue states it better.
- **Two majors in a row is two migrations for the client.** Its cost is small here, because the first touches
  only a version and a compiler once C1 has removed the library code.

## 6. Recommendation for this repo

Release GameTools in two majors, 6.0.0 (GeneralTools 3) then 7.0.0 (#124 and #132), and do not put physics or
vision in front of the second: they are additive and ship as minors afterwards. Do not pull #71 or the openness
changes into 6.0.0; they would hold it behind unstarted or stale work that no consumer is waiting for. Move the
server once.

| Unit | Repository | Needs | Order only |
|---|---|---|---|
| **New: move to GeneralTools 3.0.0, release 6.0.0.** `Rectangle`; `GeneralTools-core`; exclude `GeneralTools` from the `WebTools` dependency (or prove the constraint lifts it); `markers-core` for the marker; notes against the published `5.1.0`; renumber the milestone and documents | MyGameTools | `GeneralTools-core:3.0.0` **published** | — |
| #9: compiler | MyGameClient | — | before C1's bump |
| C1 | MyGameClient | `gametools:6.0.0` **published**; #9 landed | — |
| #124, plan revised to `webtools-udp:2.1.0` | MyGameTools | `webtools-udp:2.1.0` published (it is) | merged after 6.0.0 is released |
| #71, if it is to be in 7.0.0 (recommended, so snapshot imports move once) | MyGameTools | — | before the module split |
| **New or part of #132: `gametools-protocol` module** | MyGameTools | — | after #71 |
| #132 `GameClient`, retitled, in the 7.0.0 milestone | MyGameTools | #124 and the module **landed** | then release 7.0.0 |
| #15: Kotlin 2 (2.2.0 or later, matching what GameTools publishes) | MyGameServer | — | — |
| **New: move to 7.0.0**, with the `Stop` fix or test | MyGameServer | `gametools-net:7.0.0` **published**; #15 landed | merged when the client's replacement is ready |
| Replace the client's networking with `GameClient` | MyGameClient | `gametools-protocol:7.0.0` **published** | lands with the server's move; neither runs against the other alone |

Where #124 stands turns on two things only: that 6.0.0 is released first, and whether #71 is to share its major.
If #71 is not ready when #124 and #132 are, release 7.0.0 without it and give #71 the next major, keeping the
snapshot classes' packages fixed by the module split so the client's imports do not move again.

Decide in #132 how the game protocol states its version before the first `GameClient` ships: adding a mandatory
check afterwards is another wire break. `webtools-udp`'s one pre-accept field, the `Iam` credential, is what
#124's plan sets aside for the `AuthProvider` of #102.

One effect outside GameTools: with `markers-core` in `graphics-core`'s dependencies through GeneralTools 3.0.0, a
Kotlin 2.1.20 floor for SpartanGraphics' JVM consumers no longer holds (inferred, L6 and L8).

## 7. Load-bearing claims

- **L1.** GeneralTools 3.0.0 is not yet published. "`<latest>2.2.0</latest>`"
  ([maven-metadata](https://repo1.maven.org/maven2/io/github/spartanlaboratories/GeneralTools/maven-metadata.xml),
  2026-12-25; `GeneralTools-core` has no metadata there).
- **L2.** "`<latest>2.1.0</latest>`", with versions `1.0.0`, `1.1.0`, `2.0.0`, `2.0.1`, `2.0.1a`, `2.1.0`
  ([maven-metadata](https://repo1.maven.org/maven2/io/github/spartanlaboratories/webtools-udp/maven-metadata.xml),
  last updated 2026-12-25). Of `2.1.0`: "there is no wire change"
  ([WebTools#132](https://github.com/SpartanLaboratories/WebTools/pull/132)).
- **L3.** "A `2.x` server answers an accepted `Iam` with `REGISTERED 2` ... This is a one-way **version
  assertion**, not a negotiation: there is no downgrade path." Table rows: `2.0` client, `1.x` server:
  "`Result.failure(IncompatibleProtocolException(remote = 1, local = 2))`"; `1.x` client, `2.0` server:
  "`Result.failure(IllegalStateException("Expected 'REGISTERED' but got 'REGISTERED 2'"))`"
  ([HandshakeWireFormat.kt at `webtools-udp-2.0.1a`](https://github.com/SpartanLaboratories/WebTools/blob/webtools-udp-2.0.1a/webtools-udp/src/main/kotlin/com/spartanlabs/webtools/udp/HandshakeWireFormat.kt)).
- **L4.** "the client accepts a datagram only from the server endpoint it handshook with, on every receive
  branch." "A server whose replies leave from another address than the one the client sent to loses its inbound
  keepalive, probe and unreliable datagrams to this". "Gradle orders `2.0.1a` below `2.0.1`, so a dependency graph
  that also asks for `2.0.1` resolves to the unfixed `2.0.1` unless `2.0.1a` is requested `strictly`."
  ([CHANGELOG at `webtools-udp-2.0.1a`](https://github.com/SpartanLaboratories/WebTools/blob/webtools-udp-2.0.1a/CHANGELOG.md),
  `[2.0.1a]`, 2026-11-21.)
- **L5.** `webtools-udp` 2.0.0's `UDPConnection.terminate()` is "`runCatching { clientChannel.deregister(peer) }`",
  and `HandshakeCoordinator.deregister` removes the registration ("`registrations.removeByOrigin(peer)`")
  ([2.0.0 sources jar](https://repo1.maven.org/maven2/io/github/spartanlaboratories/webtools-udp/2.0.0/webtools-udp-2.0.0-sources.jar),
  2026-09-26).
- **L6.** "Preferably (but we can't guarantee it), the binary format is mostly forwards compatible with the next
  language release, but not later ones (in the cases when new features are not used, for example, 1.9 can
  understand most binaries from 2.0, but not 2.1)."
  ([Kotlin evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html), read 2026-12-25.)
- **L7.** "By default, the JSON encoder omits default property values because they are automatically applied to
  missing properties during decoding." and "By default, unknown keys (the property names in the JSON input) result
  in an error during deserialization."
  ([kotlinx.serialization JSON configuration](https://kotlinlang.org/docs/serialization-json-configuration.html),
  read 2026-12-25.)
- **L8.** `markers-core-jvm` 1.0.0 declares "`<artifactId>kotlin-stdlib</artifactId> <version>2.3.0</version>
  <scope>compile</scope>`"
  ([POM](https://repo1.maven.org/maven2/io/github/spartanlaboratories/markers-core-jvm/1.0.0/markers-core-jvm-1.0.0.pom),
  2026-12-24).
- **L9.** The published `5.1.0` world jar has
  "`public final void refresh(com.spartanlabs.gaming.gameobjects.World);`",
  "`public final com.spartanlabs.gaming.world.map.SpawnPoint spawnPoint(java.lang.String);`" (`javap`), and its
  core jar has `Intent`, `UniformGrid` and `Space`
  ([gametools-world 5.1.0](https://repo1.maven.org/maven2/io/github/spartanlabsgaming/gametools-world/5.1.0/),
  files dated 2026-09-16; [`v5.1.0`](https://github.com/SpartanLabsGaming/MyGameTools/releases/tag/v5.1.0)).
- **L10.** `WebTools` 2.0.0c declares "`<artifactId>GeneralTools</artifactId> <version>2.0.1</version>`"
  ([POM](https://repo1.maven.org/maven2/io/github/spartanlaboratories/WebTools/2.0.0c/WebTools-2.0.0c.pom)).
- **L11.** The keepalive is started by a call:
  "`fun startKeepAlive(intervalMillis: Long = TransportWireFormat.DEFAULT_KEEPALIVE_INTERVAL_MILLIS): Result<Unit>`"
  ([MultiConnectionUDPClient.kt at `webtools-udp-2.0.1a`](https://github.com/SpartanLaboratories/WebTools/blob/webtools-udp-2.0.1a/webtools-udp/src/main/kotlin/com/spartanlabs/webtools/udp/MultiConnectionUDPClient.kt)).
- **L12.** "If the version info in the packet doesn't match \"NETCODE 1.03\" (13 bytes, with null terminator),
  ignore the packet." and "If the protocol id in the packet doesn't match the expected protocol id of the
  dedicated server, ignore the packet."
  ([netcode STANDARD.md](https://github.com/mas-bandwidth/netcode/blob/main/STANDARD.md), read 2026-12-25.)
- **L13.** "Major version X (X.y.z | X > 0) MUST be incremented if any backward incompatible changes are
  introduced to the public API." ([Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html), rule 8.)

## 8. Gaps

- Nothing was compiled or run. Compile breaks, the compatibility table, the `Stop` behaviour and the ghost player
  are read from code; the test expected to fail was not run.
- That the published `5.1.0` came from the post-zone commit is inferred from its classes and file dates.
- GeneralTools 3.0.0 is unpublished: the constraint that lifts `WebTools`' `GeneralTools:2.0.1`, and Kotlin 2.2.0
  reading `markers-core` (language version 2.3) from GameTools, the server or the client, are untested. L6 makes
  the latter best effort, not a guarantee.
- No document says which packages the wire types take in `gametools-protocol`, or how `applyTo` and the
  `from(...)` factories divide. The module split needs a design of its own.
- The openness review of the `gametools-world` surfaces is asked for "before `6.0.0` is planned" and has no issue.
- MyGameServer's latest deployment ([run 49088244904](https://github.com/SpartanLabsGaming/MyGameServer/actions/runs/49088244904),
  2026-12-13) failed in the step that deploys to its machine, after 15 seconds and without a message. That fits the
  step's first command on the network, an SSH key scan that waits 15 seconds for an answer and discards its errors
  (`deploy.yml`). Whether a live server is running is unknown.
- Whether anything outside these repositories consumes `gametools` is unknown.
