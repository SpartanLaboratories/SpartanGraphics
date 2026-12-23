# graphics-desktop

The SpartanGraphics backend for the JVM desktop: a GLFW window and input, a GL 3.3 renderer implementing
the `graphics-core` backend contracts on LWJGL, and the classpath and directory asset sources. A plain
Kotlin/JVM library (`java-library`).

**Status:** the module holds no Kotlin source yet and no LWJGL dependency. Its build, public-API guard,
documentation and publishing setup are complete and exercised by CI.

## Coordinates

Group `io.github.spartanlaboratories`, artifact `graphics-desktop`, version `0.1.0-SNAPSHOT` on `main`
(the first release is `0.1.0`).

| You are | Depend on |
| --- | --- |
| A Gradle build, including a composite build (`includeBuild("../SpartanGraphics")`) | `io.github.spartanlaboratories:graphics-desktop`. It brings [`graphics-core`](../graphics-core/README.md) through `api` |
| A Maven build | `io.github.spartanlaboratories:graphics-desktop`, with [`graphics-bom`](../graphics-bom/README.md) imported; its POM names `graphics-core-jvm` |

Bytecode is JVM 21, declared in the published metadata: a consumer on an older JVM fails at resolution,
not at run time.

## What lands here, and when

| Stage | Adds to `graphics-desktop` |
| --- | --- |
| G5 | the GLFW window, the batched GL 3.3 renderer implementing `RenderBackend`, textures, bitmap-font text, classpath assets, the frame loop, GLFW input, macOS and Linux handling |
| Later | the roadmap recommends moving the GL renderer into a pure-common `graphics-gl` module at the start of Phase 3, with no public API change; the stage is not yet settled (roadmap §2.1, "Where the shared GL renderer lives") |

The authoritative list is in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1;
Phase 1, §3).

## How it is built

- The build script holds one convention plugin id, `api(project(":graphics-core"))` and the POM text;
  everything else comes from `build-logic`, shared with `graphics-core`.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation guard the public API. The reference
  dump is `api/graphics-desktop.api`, empty until the first declaration. After an intended public-API change
  run `./gradlew updateKotlinAbi`, review the dump diff and commit it with the code.
- The module depends on [`graphics-bom`](../graphics-bom/README.md), so a `graphics-core` and a
  `graphics-desktop` of different versions cannot resolve silently in a Gradle build.
