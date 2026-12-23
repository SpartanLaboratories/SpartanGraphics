# graphics-bom

The bill of materials of SpartanGraphics. It constrains every artifact this repository publishes, and only
those, to one version, so a mixed-version set cannot resolve silently (a mix such as `graphics-core` 0.2.0
beside `graphics-desktop` 0.1.0 fails at run time with `AbstractMethodError`). A `java-platform` project
with no code, published with the rest.

**Status:** complete for the current modules. It is published with the other artifacts at the first
release.

## Contents

Four constraints, all at the shared version, no `strictly` and no forced version:

| Constraint | Why |
| --- | --- |
| `graphics-core` | the root coordinate Gradle resolves |
| `graphics-core-jvm` | the artifact Maven consumers name, and the one Gradle writes into POMs |
| `graphics-core-js` | for a Gradle consumer that names the `js` artifact directly |
| `graphics-desktop` | |

## Coordinates and use

Group `io.github.spartanlaboratories`, artifact `graphics-bom`, version `0.1.0-SNAPSHOT` on `main` (the
first release is `0.1.0`).

- **Gradle:** nothing to do. Every library module depends on the BOM through `api(platform(...))`, so
  Gradle aligns the family and the highest requested version wins. Do not use `enforcedPlatform` on it in a
  library: the forced versions would propagate to your consumers. An application may.
- **Maven:** import it, then name artifacts without versions.

  ```xml
  <dependencyManagement>
    <dependencies>
      <dependency>
        <groupId>io.github.spartanlaboratories</groupId>
        <artifactId>graphics-bom</artifactId>
        <version>0.1.0</version>
        <type>pom</type>
        <scope>import</scope>
      </dependency>
    </dependencies>
  </dependencyManagement>
  ```

  Then depend on `graphics-desktop`, and on `graphics-core-jvm` when your code uses the core directly.
- **Composite build:** `includeBuild("../SpartanGraphics")` substitutes the modules and the BOM by
  `group:name`; depend on the root coordinates (`graphics-core`, `graphics-desktop`).

## Keeping it complete

The two lists in [`build.gradle.kts`](build.gradle.kts), `kmpModules` and `jvmModules`, name every library
module. The `verifyBomCoverage` task, part of `check`, fails when a module on disk is missing from them or
a listed module does not exist. A new target on a Kotlin Multiplatform module (for example `wasmJs`, which
publishes `-wasm-js`) needs one more string constraint. The steps for a new module are in
[`CONTRIBUTING.md`](../CONTRIBUTING.md#adding-a-module), "Adding a module".

The BOM has no Kotlin source, no API dump and no documentation of its own. The platform of the family is
described in the [roadmap](../docs/roadmap/vision-and-roadmap.md) (module layout, §2.1).
