# What each stage of SpartanUI and the game client needs

## 1. Question

Which stage of SpartanGraphics, and which other work, does each of U1 to U6 (SpartanUI) and C1 to C5
(the game client) need, and which statements of the
[split plan](../../spartan-libraries-split.md) still hold for those stages?

An answer has to respect:

- the scope of G4 to G7 as SpartanGraphics#4 to #9 state it now;
- SpartanUI depends on `graphics-core` and never on a backend;
- the client keeps its own networking through C5, and takes a GameTools release built on
  GeneralTools 3 in C1, after its compiler moves (MyGameClient#9);
- SpartanGraphics `0.1.0` (#9) is released only after C1, and SpartanUI's `0.1.0` (U6) needs a
  published `graphics-core`;
- SpartanUI's first build uses the organization's build framework once its multiplatform plugin is
  released;
- no stage waits, directly or through others, for itself.

## 2. Bottom line

- **No U stage needs a backend or a published SpartanGraphics before U6.** U1 needs G1 and the
  framework's multiplatform plugin, U2 needs G3, U3 needs G4; U4 and U5 need nothing newer. U6
  needs published `io.github.spartanlaboratories:graphics-core:0.1.0`, and so waits, through G7,
  for C1.
- **Two needs in the split plan are wrong and one is missing on the client side.** C1 needs no
  `ui-core` (C2 does). C3 needs C2 as well as C1, because click markers and the outline hang off the
  viewport's clicks and selection. C1 also needs a GameTools major on GeneralTools 3 (published) and
  MyGameClient#9.
- **The stage graph has no cycle, but whole tracking issues make one.** Nothing that C1 depends on
  may name SpartanGraphics#1 or SpartanUI's tracking issue as a need: #1 holds G7, which waits for
  C1. Name stages.
- **Two things SpartanGraphics#5 to #7 do not assign block real stages:** how a shape gets a texture
  from an asset name with a fallback (C1, U2, U4), and a text measurer for `Font.Default` that works
  without a backend (U2 to U4 tests, on `js` too).
- **C1 should take the camera controls** (wheel zoom, edge panning, Escape). Zoom and Escape are on
  no stage today, and C1 is the only consumer check before `0.1.0` is released.

## 3. Findings

Repository facts are marked **[read]** (in code, a document or an issue) or **[inferred]**.
"Roadmap" is [`docs/roadmap/vision-and-roadmap.md`](../../../roadmap/vision-and-roadmap.md) and
"consequences" is G1's
[`consequences.md`](../../1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md). Client
code is read at
[MyGameClient `02974acd8f`](https://github.com/SpartanLabsGaming/MyGameClient/tree/02974acd8f);
issues as they stand on 2026-12-25.

### 3.1 What SpartanGraphics#4 to #9 bring now

[read] SpartanGraphics#4 to #9, #1's stage list and its scope-change comments (2026-10-11,
2026-10-19, 2026-10-20), and roadmap §2.1 and §3.

| Stage | Brings | Artifact |
|---|---|---|
| G2 (#4) | GeneralTools 3 colour, point, size and rectangle types used directly; `Matrix4`; `Camera2D` behind `Camera`; `CameraTest` from `NdcConverterTest` | `graphics-core` |
| G3 (#5) | shapes (textured rectangle with source rectangle, `Text` with `TextStyle` and `Font`, outlined rectangle); ordered layers with camera, clip and viewport; order key; culling; nested intersecting clips; `PickHit`; outlines; `RenderFrame`; picking and outline tests ported | `graphics-core` |
| G4 (#6) | W3C-shaped pointer input, `KeyboardEvent.code` keys; surface, `RenderBackend`, text measurement, frame and clock, input source; `AssetSource`; fakes (recording backend, scripted input, manual clock, fixed surface) and conformance suites | `graphics-core`, `assets-core`, `graphics-test` |
| G5 (#7) | GLFW window, batched GL 3.3 renderer, textures, bitmap-font text, classpath assets, frame loop, GLFW input | `graphics-desktop` |
| G6 (#8) | sound contract and MP3 playback through `assets-core`; `play` returns a `Voice` | `audio-core`, `audio-desktop` |
| G7 (#9) | `0.1.0` of every artifact | all, with `graphics-bom` |

### 3.2 Needs per stage

"Landing" means met when the needed work is on its default branch; "published" means met only by a
version on Maven Central. Only direct needs are listed. [inferred] from 3.1, 3.3 to 3.6.

| Stage | Met by landing | Met by a published version | Brings |
|---|---|---|---|
| **U1** skeleton | G1 (landed) | the framework release that holds the multiplatform library plugin and multiplatform publishing (SpartanLabsBuildFramework#15) | build, CI, `ui-core` (`jvm`, `js { nodejs() }`) with `api(graphics-core)` through a composite build |
| **U2** element tree | U1, G3 | none of its own (GeneralTools 3.0.0 arrives through G2) | `Box`, `Image`, `Text`, `Group` with add, remove and clip; fractional positions; aspect lock; conversion to screen-layer shapes |
| **U3** dispatch | U2, G4 | none | pointer routing, hover, triggers, guards, callbacks with handles, unhandled-input sink, `Scene`, `Stage`, key tables |
| **U4** built-ins | U3 | none | `Label`, `Panel`, `Button` with `shortcut`, `StatBar`, the `Image` element |
| **U5** scrolling | U2, U3, G4 | none | opt-in scrolling on `Group` |
| **U6** release | U1 to U5, SpartanUI#2's API-jar part | `io.github.spartanlaboratories:graphics-core:0.1.0` (G7) | `io.github.spartanlaboratories:ui-core:0.1.0` |
| **C1** cut-over | G5, MyGameClient#9 | `io.github.spartanlabsgaming:gametools` (the major on GeneralTools 3); `io.github.spartanlaboratories:GeneralTools` `3.0.0` (or its `-core`) | the client's own renderer, window and input replaced; world drawn from `STATE` |
| **C2** game UI | C1, U4 | none | inspector, menu, viewport, orders, key bindings on SpartanUI |
| **C3** game visuals | C1, **C2** | none | click markers, selected-unit outline, camera follow or its retirement (edge panning, if not moved to C1) |
| **C4** audio | C1, G6 | none | `audio-desktop` in place of `SoundPlayer` |
| **C5** documents | C1 to C4 | none | README, CHANGELOG, superseded plans marked |

### 3.3 The U stages against the present G stages

- **U1** [read, split plan "PR sequence"; consequences §2, §3.3]. G1 is enough to include and
  resolve. The build framework replaces the split plan's `build-logic`. Two floors come with
  `graphics-core`: `js` consumers need Kotlin 2.4, and JVM variants require Java 21, while the
  framework's `javaFloor` defaults to 11
  ([framework README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework#readme)), so
  `ui-core` sets 21. [inferred] GeneralTools 3.0.0 is itself built on the framework
  (GeneralTools#41; [`README.md`](README.md), "What the roadmap holds"), so the multiplatform plugin
  is released no later than the point at which G2 can start.
- **U2 does not need text measurement** [inferred from the split plan's `ui-core` "Positioning"].
  Positions and sizes are fractions of the parent with an aspect lock; no element is sized by its
  text. It needs shapes, the screen layer, outlines and nested clips, all in G3. Its layout tests
  assert resolved rectangles or emitted shapes, which are values: no `graphics-test`.
- **U3** [read #6] needs the input model. Events are values; the scripted input source in
  `graphics-test` lands with G4 itself, so it adds no need.
- **U4** [read #5, #6; roadmap §2.7]. Caption centring is alignment inside a `Text` shape, or a call
  to the measurer. Either way G4 is already behind it through U3. What is not assigned is where
  `Font.Default` is measured: #6 lists no measurer among the fakes, and #7 puts "bitmap-font text" in
  `graphics-desktop`, which `ui-core` may not depend on. See 3.9.
- **U5** needs clips (G3, through U2), wheel events (G4) and routing (U3). It does not need U4.
- **U6** [read #9, #20]. `ui-core`'s metadata must name a published `graphics-core`. Behind that
  stand G7, C1 and SpartanGraphics#20 (the build moves onto the framework before `0.1.0`).
- **Overlap** [inferred]. G3 already brings the geometry of U2's clipping and borders, nested clip
  intersection and picking against a layer; G4 brings the input vocabulary under U3. U2 and U3 expose
  and route these; neither rebuilds them. No U stage covers any part of a G stage. Gestures for touch
  scrolling are a later SpartanGraphics phase (roadmap §3, "I1 at a glance").

**Elements beyond the split plan** [read,
[`docs/nomenclature/ui.md`](https://github.com/SpartanLaboratories/SpartanUI/blob/a461d4e988/docs/nomenclature/ui.md)];
listed, on no stage: the basic element `Line`; the specific elements `Card`, `TextBoard`, `Cell`,
`Row`, `Orbit`, `Tab`, `Disclosure`, `Tile`, `CodeBlock`, `Pill`, `Chip`, `Badge`, `Tag`,
`CodeLabel`, `DualStatePill`, `Bar`, `ShareBar`, `PartitionBar`, `SlotBar`, `StepBar`, `Timeline`,
`Ring`, `Pulse`, `RingPulse`, `FillPulse`, `FullPulse`, `Arrow`, `Tracer`, `Legend`, `Switch`,
`ToggleButton`. The vocabulary also gives basic elements rounded corners, dashed outlines, opacity
and focus, which the split plan's elements do not all carry.

### 3.4 The client's code against the "Code mapping"

[read] every file below at `02974acd8f`; destinations are [inferred] where they differ from the
split plan's table.

| File (main symbols) | Holds today | Goes to | Against the split plan |
|---|---|---|---|
| `Main.kt` (`main`, `runLoop`, `gameView`, `buildStage`, `bottomInfoPanel`, `statsPanel`) | composition, a `glfwGetTime` loop with an empty fixed tick, the `GameView` bridge, the whole UI, sound triggers, `GLFW_KEY_B` | stays; rewritten in C1 and C2 | holds. The loop becomes the platform's frame call (G4, G5). `healthBarRect` and `actionButtonRect` are replaced by U2's aspect lock |
| `audio/SoundPlayer.kt` | JLayer, one pool thread per play | G6; client switches in C4 | holds |
| `graphics/NdcConverter.kt` (`Camera`, `NdcConverter`, package `…networking`) | pan and zoom state; world, screen and GL-space conversions | G2 (`Camera2D`); GL-space maths into G3 and G5 internals | holds in part |
| `graphics/Picking.kt` | top-most quad under a pixel, rotated in GL device space | G3 | holds; rotation changes (section 5) |
| `graphics/SelectionOutline.kt` | four edge rectangles | G3 outlines | holds |
| `graphics/Shaders.kt` | compile and link | G5, inside the backend | "moves as-is" does not hold |
| `graphics/TextureCache.kt` | name to GL texture, classpath, white fallback logged once | G5 uploads; **name lookup and fallback unassigned** | does not hold as written |
| `graphics/Window.kt` | window, context, callbacks, pan, zoom, edge panning, click markers, outline, picking, scene routing, sub-object recursion | G5 (window, input, frames, drawing), G2 (camera), G3 (outline), U3 (routing), client (panning, markers, policy) | two behaviours are on no stage: **wheel zoom** (step 0.1, 0.1 to 5.0) and **Escape to quit** a borderless window that has no close button |
| `graphics/UiRenderer.kt` | UI quads and STBEasyFont text | G5 renderer, G3 text shapes, U4 padding and alignment | holds |
| `graphics/ui/UI.kt` (`Element`, `Label`, `Panel`, `StatBar`, `flatten`, `dispatchMouse`, `dispatchKey`, `lightened`) | the toolkit | U2 (tree, layout), U3 (dispatch), U4 (built-ins) | holds. The stats panel and `StatBar`'s two layers have no heading, so under SpartanUI's definition they are `Group`s, not `Panel`s |
| `graphics/ui/Button.kt` | hover, press, key, click | U4 | holds |
| `graphics/ui/KeyAction.kt` | GLFW key events | G4 input | holds |
| `graphics/ui/Portrait.kt` | snapshot colour and texture, live | U4 `Image`; binding in C2 | holds |
| `graphics/ui/Viewport.kt`, `GameView.kt` | selection, click states, `M` / `A` / `S` | client, rewritten in C2 | holds; neither compiles once the sealed `Element` is gone |
| `networking/NetworkClient.kt`, `ProtocolParsing.kt`, `ClientCommands.kt` | UDP, grammar, commands | stay | holds |
| `networking/DrawableSnapshots.kt` | `drawableCore()` | stays, feeds the snapshot adapter (C1) | holds; the adapter also flattens sub-objects in draw order and tags only top-level shapes |
| `networking/EntityLookup.kt` | lookup by id, attack target, nearest enemy | stays | holds |
| `src/main/resources/**` (one MP3, thirteen textures) | assets, some names with spaces | stays, read through the desktop `AssetSource` | holds |

### 3.5 C1, C3 and C4

**What C1 needs to draw the world from `STATE`** [inferred]:

- `graphics-desktop` (window, frame loop, renderer, textures, classpath assets, input), with
  `graphics-core` (camera, world layer, tinted and rotated textured rectangles, list order as draw
  order) and `assets-core` under it;
- the LWJGL natives, declared by the client, since the library declares only the Java APIs;
- a coroutine at the edge, because `AssetSource` is `suspend`;
- texture by server-supplied name with a fallback (unassigned, 3.9);
- input at least for Escape, which G5 holds.

It does **not** need audio (nothing left in C1 plays a sound) or `ui-core`. It needs no text: `STATE`
carries none. SoundPlayer can stay, unused, until C4.

**C3** [read `Viewport.commandSelectedActor`, `Window.onSelection`]. A marker is dropped by the
viewport's right click and the outline follows the viewport's selection; both arrive with C2.
`camera-follow-selection.md` also reads the selection. Only edge panning needs C1 alone.

**C4** [read `gameView`, `beepButtonListener`]. Every sound today is triggered by an order or a
button, all of which return with C2. C4 itself needs only C1 and G6, with a temporary trigger;
whichever of C2 and C4 lands second connects the two. Sound is restored when both have landed.

**What the game lacks between C1 and C3** [inferred]:

| After | Works | Missing |
|---|---|---|
| C1 (as the split plan scopes it) | connect, draw the world | all UI, selection, orders, `M`/`A`/`S`/`B`, scene toggle, markers, outline, edge panning, zoom, sound. The camera sits at the origin and the player's unit cannot be commanded |
| C2 | selection, inspector, menu, orders | markers, outline (selection shows only in the inspector), edge panning, sound until C4 |
| C3 | everything on screen | sound until C4 |

**Client tests** [read: 158 `@Test` functions at `02974acd8f`].

| Tests | Count | At C1 | Successor |
|---|---|---|---|
| `EntityLookupTest`, `ClientCommandsTest`, `ProtocolParsingTest`, `DrawableSnapshotsTest`, `TextureResourcesTest`, `SoundResourcesTest` (with `TestSnapshots.kt`) | 34 | stay | adapter tests are added beside them |
| `NdcConverterTest`: offset, panning, screen-to-world | 14 | leave | G2 `CameraTest` |
| `NdcConverterTest`: half-size, top-left, pixel-to-device, angle | 15 | leave | none as ports: the vertex maths they test is replaced |
| `PickingTest`, `SelectionOutlineTest` | 19 | leave | G3 |
| `UiTest`: flatten (4), dispatch, hover, key (10), label (3), colour (3) | 20 | leave | U2, U3, U4; the two `Color.normalized` cases test GeneralTools, and broadcast-key cases describe behaviour U3 removes |
| `ButtonTest`, `StatBarTest`, `PortraitTest` | 27 | leave | U4; the portrait binding in C2 |
| `ViewportTest` | 29 | leave | C2 |

So 124 tests leave at C1, and the click-state rules in `ViewportTest` are unchecked until C2. U2 to U4
port from the pinned pre-C1 commit.

### 3.6 The graph, and why it has no cycle

[inferred] from 3.2. Besides the stages, the graph holds the releases they wait for, MyGameClient#9
and SpartanGraphics#20.

```mermaid
flowchart LR
  FW[framework multiplatform plugin release] --> GT3[GeneralTools 3.0.0]
  GT3 --> G2 --> G3 --> G4
  G4 --> G5
  G4 --> G6
  GT3 --> GM[GameTools major]
  GM --> C1
  CK[MyGameClient#9] --> C1
  G5 --> C1
  G5 --> G7
  G6 --> G7
  C1 --> G7
  FW --> S20[SpartanGraphics#20] --> G7
  FW --> U1
  U1 --> U2
  G3 --> U2
  U2 --> U3
  G4 --> U3
  U3 --> U4
  U3 --> U5
  U4 --> U6
  U5 --> U6
  G7 --> U6
  C1 --> C2
  U4 --> C2
  C2 --> C3
  C1 --> C4
  G6 --> C4
  C2 --> C5
  C3 --> C5
  C4 --> C5
```

Arrows point from what is needed to what needs it. Every edge goes forward in this order, so there is
no cycle: framework plugin, GeneralTools 3.0.0, G2, G3, G4, G5, G6, GameTools major, MyGameClient#9,
#20, C1, G7, U1, U2, U3, U4, U5, U6, C2, C3, C4, C5. The longest chain to U6 runs through
G2 to G5, C1 and G7.

**Needs that must stay on a stage:**

| If written as | Effect |
|---|---|
| C1 (or the client's tracking issue) waits for SpartanGraphics#1 | **cycle**: #1 closes with G7, which waits for C1. Name #7 (C1) and #8 (C4) |
| the client's tracking issue waits for SpartanUI's tracking issue | **cycle**: C1 waits for U6, U6 for G7, G7 for C1. Name U4, on C2 |
| SpartanUI's tracking issue (or U1) waits for #1, while C1 keeps the split plan's `ui-core` need | **cycle**: C1, U1, #1 (G7), C1 |
| SpartanUI's tracking issue waits for #1, without that need | no cycle, but U1 to U5 stall until `0.1.0`. Name #3, #5, #6, and #9 for U6 only |
| #9 waits for the client's tracking issue | no cycle, but `0.1.0` and U6 wait for all of C1 to C5. Name C1 |
| C2 waits for SpartanUI's tracking issue | no cycle, but C2 waits for U6. Name U4 |

[inferred] G5's verification "through the game client" (#7) is an order, never a condition of G5
landing: C1 needs G5. G5 lands on its software-rasteriser check; what C1 finds is a follow-up.

### 3.7 Open issues and the open pull request

| Item [read] | Relation [inferred] |
|---|---|
| MyGameClient#9, compiler | **Before C1** (a need) |
| MyGameClient#3 (pull request), host and name from the environment | **Before C1** (an order). It edits `Main.kt`, which C1 rewrites; it merges cleanly today. C1 keeps the two variables. Its default server is a remote host, not today's loopback |
| MyGameClient#6, kotlin-logging | **After C1.** Of its eight files C1 removes `Window`, `UiRenderer`, `TextureCache`, `Button`; C4 removes `SoundPlayer`; C2 rewrites `Viewport`. New files use kotlin-logging from the start |
| MyGameClient#7, Java floor | Independent of the stages' code. Its value cannot be below what the GameTools jars need (MyGameTools#147), so set it **after C1** |
| MyGameClient#8, import order | **After C4.** Earlier, it formats files the stages delete or rewrite |
| MyGameClient#4, Dokka and site | **After C5.** Earlier, it documents removed code; its CI job would be the client's first and needs the sibling libraries |
| MyGameClient#10, state board | **Independent**; later stages keep it current |
| SpartanUI#2, Dokka and site | API reference and its CI job **with or after U1**; the javadoc jar **before U6**, which Maven Central requires (claim 1); the framework's publishing plugin builds one for JVM libraries today (claim 5), and its multiplatform support doing the same is [inferred]. The site is independent |

**SpartanLaboratories/.dashboards** [read #33, #34 and section 8.4 of its
[design](https://github.com/SpartanLaboratories/.dashboards/blob/main/docs/plans/1-contract-and-dashboards-js/architecture.md)]:

- **#33** waits for U2 and for the framework's application convention (now filed as
  SpartanLabsBuildFramework#67). Its Layout names no SpartanUI type, so the U2 wait is a deliberate hold,
  so that no code waits unused, not a build need.
- **#34** waits for U1 to U5 and G1 to G5, by landing (composite), **and** for SpartanUI stages for
  `Line` and each specific element its four boards use, which do not exist. U1 to U6 alone do not
  release it. Its design expects rounded Boxes and lines to need SpartanGraphics shapes that come
  after its `1.0`, unless SpartanUI builds them from what `0.1.0` has.

### 3.8 Statements of the split plan that no longer hold

[read] for each "written" source; the split plan is the copy in this repository.

| Split plan says | Holds instead | Written in |
|---|---|---|
| Status "planned"; rename "any time" | G1 has landed; the repository is `MyGameClient` | SpartanGraphics#3; GitHub |
| Releases "by hand" ("Publishing", "Build conventions", G7, U6) | every version bump on the default branch is released automatically | [`CONTRIBUTING.md`](../../../../CONTRIBUTING.md) "Releasing"; consequences §1, §5.2. SpartanGraphics#9 and roadmap §6 still say "by hand" |
| `build-logic` convention plugins in each repository | SpartanUI uses the build framework; SpartanGraphics moves to it before `0.1.0` | #20 |
| `.aiassistant/rules` copied into each repository | `CONTRIBUTING.md` points to the organization's policy | consequences §5.2 |
| Branches `<type>/<pr-id>-<slug>` | `feature/<issue#>-<slug>` | consequences §5.2 |
| macOS job compiles (as a gate) | it runs and does not block | consequences §3.2 |
| Test levels | six selectable sets; no gating package | consequences §5.2 (roadmap §6 says seven) |
| `Camera`; a tag from picking; library key names (`Key.A`) | `Camera2D` behind `Camera`; `PickHit`; `KeyboardEvent.code` | #4, #5, #6 |
| `TextureCache` and `Shaders` "move here as-is" | textures and pipelines are created through `RenderBackend` from decoded pixels and descriptors | #6, #7; roadmap §2.1 [inferred consequence] |
| Artifacts list | also `graphics-bom`, `graphics-test`; `audio-test` later | #1 (already noted in the plan) |
| G5 "verified through C1" | software rasteriser in CI and the client | #7 |
| G7 depends on G1 to G6 | also on C1 and on #20 | #20; [`README.md`](README.md) "What the roadmap holds" (roadmap §3 lists neither) |
| C1 depends on `graphics-desktop` and `ui-core` | `ui-core` is first used in C2 | 3.5 |
| C1 depends on G5 | also MyGameClient#9 and a GameTools major on GeneralTools 3 | #9; [`README.md`](README.md) |
| C3 depends on C1 | on C1 and C2 | 3.5 |
| "Sound by C4", feature set "restored by C3" | restored with C2 and C3, sound with C2 and C4; zoom and Escape are on no stage | 3.4, 3.5 |
| GameTools `6.0.0` carries the new wire format; the client may stay on 5.x | the GeneralTools 3 major comes first and C1 takes it; the wire-format release takes a later number | [`README.md`](README.md) "What the roadmap holds" |
| Composite build, "otherwise published versions" | nothing is published until G7 and U6, so only the included path exists until then; no stage switches the client to published versions | [inferred]; see [`README.md`](README.md) question 1 |

**Still holding:** the module split of SpartanUI (`ui-core` only, never a backend); separate versions
from `0.1.0`; packages `com.spartanlabs.ui` and `.graphics`; U2, U3, U5's needs; C4's and C5's needs;
client networking stays; client on JDK 23; C3 implements or retires `camera-follow-selection.md`, and
the client's two implemented plans stay as history.

**SpartanUI's copy** [read, a `diff` at `a461d4e988`] is **newer** in one respect: element names come
from the shared vocabulary; `Label` is the plain Label; **`Panel` is a `Group` with a heading**, not
with a background; `Portrait` becomes `Image`'s implementation in U4. It is **older** in the rest: its
own basic types, a shape-level `Renderer`, U5 depending on U2 only, C1 with GeneralTools adapters, no
`graphics-test`, by-hand releases. Its "set is closed" (four basic elements) also predates `Line` in
the vocabulary.

### 3.9 Two unassigned library parts

- **Texture by name.** [read] #5 gives shapes a textured rectangle, #6 creates textures from decoded
  pixels, #7 says "textures, … classpath assets". Roadmap §2.1 puts the fallback "in the layer above
  the source"; its asset manager and loaders are post-1.0. [inferred] No 0.1.0 stage says how a
  shape refers to a texture, or who loads `"zombie.png"` once, caches it and draws white when it is
  missing. It has to be reachable from `graphics-core`, since `ui-core`'s `Image` cannot use a
  backend.
- **Measuring `Font.Default` without a backend.** [read #6, #7; roadmap §2.7] SpartanUI uses text
  measurement and tests against `graphics-test`, whose listed fakes include no measurer. [inferred]
  Either `graphics-core` holds the bitmap font's metrics in common code, or `graphics-test` ships a
  measurer. The first also serves `js` and keeps test and screen results equal.

### 3.10 What shows each stage done

[inferred]. SpartanUI has CI and no window; the client has no CI (no workflow at `02974acd8f`), so its
stages are shown by `./gradlew build` on a developer machine plus a recorded run against a local
server.

| Stage | Done when |
|---|---|
| U1 | CI green on the framework build; `jvm` and `js` compile against `graphics-core` from a sibling checkout |
| U2 | layout tests on both targets: the four ported flatten cases, aspect lock both ways, nested clips, add and remove, emitted shapes with outlines |
| U3 | dispatch tests with synthetic events: front-most consumption, pass-through, hover enter and leave, guard veto, several callbacks and handle removal, sink, key tables with scene over stage and a `Result` failure on a double binding |
| U4 | ported `ButtonTest`, `StatBarTest`, `PortraitTest` (as `ImageTest`) and label cases; captions measured with no backend. First pixels are seen in C2 |
| U5 | tests: wheel moves and clamps the offset; hit-testing and clips follow it. No consumer in this repository set exercises it |
| U6 | with no sibling checkout, `ui-core` builds and tests against published `graphics-core:0.1.0`; a scratch consumer resolves `ui-core:0.1.0` |
| C1 | build and remaining tests pass; no `org.lwjgl` import left in client sources; run shows floor, backdrops, units and health bars textured, tinted, in list order, sprites upright; missing texture draws white; resize works; Escape quits and frees the port; (recommended) zoom, edge panning, and a click logging the picked id |
| C2 | ported viewport tests pass headless with `graphics-test`; run: select, inspector, every order reaches the server, toggle, `B` |
| C3 | run: marker fades over 1 s at the clicked world point; outline tracks pan and zoom and vanishes with the unit; camera-follow plan implemented or marked |
| C4 | run: each trigger plays; overlapping plays do not stall frames; a missing sound logs and does not throw |
| C5 | README matches controls, requirements and test count; superseded plans marked; CHANGELOG entry |

## 4. How comparable projects do it

- **libGDX keeps text layout in its platform-independent core** (read at tag `1.14.0`; latest release
  `1.14.2`, 2026-06-05). Its UI `Label` measures with
  [`GlyphLayout`](https://github.com/libgdx/libgdx/blob/1.14.0/gdx/src/com/badlogic/gdx/graphics/g2d/GlyphLayout.java)
  from the core `g2d` package
  ([`Label`](https://github.com/libgdx/libgdx/blob/1.14.0/gdx/src/com/badlogic/gdx/scenes/scene2d/ui/Label.java),
  `computePrefSize`), not through a backend. Evidence: common practice, one library read. This is the
  shape 3.9 recommends for `Font.Default`.
- **Moving onto a replacement behind a seam** is Martin Fowler's
  [Branch by Abstraction](https://martinfowler.com/bliki/BranchByAbstraction.html) (2014-01-07) and
  [Strangler Fig](https://martinfowler.com/bliki/StranglerFigApplication.html) (2024-08-22): keep the
  system releasable and accept transitional code. Evidence: one author's opinion, widely repeated.

## 5. Pitfalls

- **Package collision at C1 and C4** [read; roadmap §2.1]. The client's code lives in
  `com.spartanlabs.graphics`, `…graphics.ui` and `com.spartanlabs.audio`, which are also the
  libraries' packages. Move client code to its own package in C1.
- **Rotation will not look identical** [read `Window`'s vertex shader, `Picking.contains`]. Today a
  quad is rotated after scaling to device coordinates, so on a non-square window it shears. A
  world-space renderer rotates rigidly. Do not accept C1 by pixel comparison with the old client, and
  expect different expected values in the ported picking tests.
- **`0.1.0` is released on thin consumer proof** [inferred]. As scoped, C1 uses no picking, outline,
  clip, screen layer or text, and no audio. An API fault found by C2 to C4 then costs a breaking
  `0.2.0`, which also moves SpartanUI (roadmap §2.7). Each thing C1 or C4 can exercise before #9 is
  cheaper.
- **SpartanUI has no screen of its own** [inferred]. `0.1.0` can be released with every test green and
  nothing ever drawn, unless C2 comes first.
- **Unplayable for a long stretch** [inferred]. C1 to C2 spans U1 to U4. The last playable client is
  the pre-C1 commit against a GameTools 5 server; tag it.
- **UI tests leave before their successors exist** (3.5). Port from the pinned commit, not from
  memory.

## 6. Recommendation for this repository

1. **Use the table in 3.2 as the two tracking issues' needs**, naming stage issues (#5, #6, #7, #8,
   #9, U4, C1), never SpartanGraphics#1 or a whole tracking issue (3.6). Until a stage has an issue,
   write the need in text.
2. **Cut the client over in one step at C1, as the split plan does**, after tagging the last playable
   commit. A seam is possible (have the old toolkit emit screen-layer shapes until C2) and would keep
   the game playable and prove more of G3 and G4 before `0.1.0`. It is not recommended: the client
   has no CI and no releases, its breakage is accepted, and the shim is written only to be deleted.
3. **Move edge panning into C1 and add wheel zoom and Escape there**, with a click that logs the
   picked id. All use only G5, and make C1 a real check of camera, input and picking. C3 keeps
   markers, outline and camera follow.
4. **Order C2 before U6**, as C1 is before G7: it is SpartanUI's only look at a screen. It adds no
   cycle (C2 needs U4, not U6).
5. **Settle 3.9 in the designs of G3 and G4**, before G5 and U2 build on them: a texture-by-name path
   with a fallback in common code, and `Font.Default` metrics in common code.
6. **In SpartanUI's design, start from its own copy's element definitions** and this repository's
   copy for everything else, and correct that copy at U1.

## 7. Load-bearing claims

1. Maven Central requires sources and javadoc jars.
   > "Projects with packaging other than pom have to supply JAR files that contain Javadoc and
   > sources."

   [Central requirements](https://central.sonatype.org/publish/requirements/), read 2026-12-25.
2. libGDX's UI label measures text with a layout class of the core library.
   > "private final GlyphLayout layout = new GlyphLayout();"

   [`Label.java`](https://github.com/libgdx/libgdx/blob/1.14.0/gdx/src/com/badlogic/gdx/scenes/scene2d/ui/Label.java),
   tag `1.14.0`, in package `com.badlogic.gdx.scenes.scene2d.ui` of the `gdx` core module.
3. Branch by Abstraction is for keeping a system releasable during a large change.
   > "“Branch by Abstraction” is a technique for making a large-scale change to a software system in
   > gradual way that allows you to release the system regularly while the change is still
   > in-progress."

   [Fowler](https://martinfowler.com/bliki/BranchByAbstraction.html), 2014-01-07.
4. Its cost is transitional code, which its advocates judge worth it.
   > "While this may appear to be a waste, the reduced risk and earlier value from the gradual
   > approach outweigh its costs."

   [Fowler](https://martinfowler.com/bliki/StranglerFigApplication.html), 2024-08-22.
5. The build framework's JVM libraries default to Java floor 11 and publish an API-reference jar.
   > "| `javaFloor` | `11` | the oldest Java release the library runs on;"

   > "**What is published** is the library's jar, its sources jar, its API reference as the javadoc
   > jar,"

   [Framework README](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework#readme),
   default branch, read 2026-12-25 (framework `1.0.0`).

## 8. Gaps

- **Framework coordinates.** The release and artifact that will hold the multiplatform plugin
  (SpartanLabsBuildFramework#15) are not fixed; U1's need cannot name a version.
- **GameTools and GeneralTools API.** The number of the GameTools major, and what GeneralTools 3
  changes for the types the client uses (`Color`, `Square`, `Point`, `Dimensions`,
  `Color.normalized`), were not checked here; see [`gametools-releases.md`](gametools-releases.md).
- **Server compatibility at C1.** Whether a client on the new GameTools major runs against a server
  still on 5.x was not checked here.
- **No build was run.** That a multiplatform `ui-core` resolves `graphics-core` from an included build
  is question 1's subject; the split plan names it a risk for U1.
- **Picking and UI.** Whether SpartanUI hit-tests with G3's picking or its own rectangles is its
  design's to settle; no need changes either way.
- **The client's uncommitted work** in its checkout was not read. Sounds or features in it are not in
  3.4.
- **Weak evidence:** the comparable-project finding rests on one library, and nothing outside this
  organization was found to decide how to stage a toolkit over a renderer; the U order is judged from
  its own dependencies.
