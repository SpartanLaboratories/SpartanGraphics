# graphics-core

The renderer-independent part of SpartanGraphics: the app-facing graphics model and the contracts every
platform backend implements. Kotlin Multiplatform, with a `jvm` and a `js` (Node.js) target. It has no
backend, no window and no GL code; those live in the device-family modules such as
[`graphics-desktop`](../graphics-desktop/README.md).

**Status:** the module holds no Kotlin source yet. Its build, public-API guard, documentation and
publishing setup are complete and exercised by CI.

## Coordinates

Group `io.github.spartanlaboratories`, version `0.1.0-SNAPSHOT` on `main` (the first release is `0.1.0`).

| You are | Depend on |
| --- | --- |
| A Gradle build, including a composite build (`includeBuild("../SpartanGraphics")`) | `io.github.spartanlaboratories:graphics-core`. This root coordinate resolves to the right target; a composite build substitutes only this one |
| A Maven build | `io.github.spartanlaboratories:graphics-core-jvm`, with [`graphics-bom`](../graphics-bom/README.md) imported |
| A Gradle build that skips the root | `graphics-core-js` for a `js` target |

Consumers keep every SpartanGraphics artifact on one version through
[`graphics-bom`](../graphics-bom/README.md); this module already depends on it.

## What lands here, and when

| Stage | Adds to `graphics-core` |
| --- | --- |
| G2 | basic types taken from multiplatform GeneralTools 3.x through `api`; a 4x4 matrix; `Camera2D` behind a `Camera` interface |
| G3 | shapes, layers, culling, picking, outlines, clips; the draw model that emits a `RenderFrame` |
| G4 | abstract input, the `RenderBackend` and the other platform contracts (guarded by an opt-in marker until 1.0) |

The authoritative list is in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1;
Phase 1, §3).

## How it is built

- The build script holds one convention plugin id and the POM text; everything else (targets, the
  Kotlin 2.2 language and API floor, the `kotlin-stdlib` 2.2.0 requirement, the JDK 21 toolchain and
  bytecode, logging and test dependencies, publishing) comes from `build-logic`.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation guard the public API. The
  reference dumps are `api/graphics-core.api` (JVM) and `api/graphics-core.klib.api` (klib); both are empty
  until the first declaration. After an intended public-API change run `./gradlew updateKotlinAbi`, review
  the dump diff and commit it with the code.
- A JVM consumer needs Kotlin 2.1.20 or later; a `js` consumer needs Kotlin 2.4, because the klib ABI
  follows the compiler. The composite-consumer floor for Gradle is stated in
  [`CONTRIBUTING.md`](../CONTRIBUTING.md).
