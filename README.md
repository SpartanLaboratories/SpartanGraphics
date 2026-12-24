# SpartanGraphics

A Kotlin Multiplatform 2D graphics library for Spartan Laboratories projects, with its asset-loading and audio
artifacts. It has no knowledge of GameTools or of any game.

[![CI](https://github.com/SpartanLaboratories/SpartanGraphics/actions/workflows/ci.yml/badge.svg)](https://github.com/SpartanLaboratories/SpartanGraphics/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/License-Apache%202.0-brightgreen.svg)](LICENSE)

**Status: pre-release, `0.1.0-SNAPSHOT`.** The build, its checks and its publishing setup are in place, and the
modules hold no Kotlin source yet. The basic types, the camera, shapes, input, the desktop renderer and audio arrive
in the Phase 1 stages of the [roadmap](docs/roadmap/vision-and-roadmap.md). Every version bump that reaches `main` is
released to Maven Central automatically; the first release, `0.1.0`, comes at the end of Phase 1. Nothing is on Maven
Central yet.

The [project site](https://spartanlaboratories.github.io/SpartanGraphics/) presents the library. The
[API reference](https://spartanlaboratories.github.io/SpartanGraphics/api/) on it is still empty: the modules have no
public declarations yet.

## Modules

Every artifact is published under the group `io.github.spartanlaboratories` and shares one version.

| Module | Kind | Gradle coordinates | Maven artifacts | Depends on |
|---|---|---|---|---|
| [`graphics-core`](graphics-core/README.md) | Kotlin Multiplatform: `jvm` and `js` (Node) | `io.github.spartanlaboratories:graphics-core` | `graphics-core-jvm`, `graphics-core-js` | `graphics-bom` |
| [`graphics-desktop`](graphics-desktop/README.md) | Kotlin/JVM | `io.github.spartanlaboratories:graphics-desktop` | `graphics-desktop` | `graphics-core` (`api`), `graphics-bom` |
| [`graphics-bom`](graphics-bom/README.md) | Bill of materials (`java-platform`) | `io.github.spartanlaboratories:graphics-bom` | `graphics-bom` | constrains the modules above |

Gradle reads the Gradle module metadata of the root coordinate `graphics-core` and selects the variant for your
target. Maven does not read it, so a Maven build names `graphics-core-jvm`. The BOM keeps every artifact of this
repository on one version in a consumer's dependency graph: a build that holds `graphics-core` 0.2.0 and
`graphics-desktop` 0.1.0 resolves both to 0.2.0.

## What a consumer needs

- **JVM:** Java 21 or newer at run time (the JVM variants declare `org.gradle.jvm.version` 21, so Gradle fails at
  resolution on an older JVM) and Kotlin 2.1.20 or newer to compile. The libraries are compiled with language and API
  version 2.2 and depend on `kotlin-stdlib` 2.2.0.
- **`js`:** Kotlin 2.4 or newer. Web klibs follow the compiler.
- **Including this build as a composite:** Gradle 9.0.0 or newer. See
  [Using this build from another build](CONTRIBUTING.md#using-this-build-from-another-build).

## Build and test

Gradle starts on JDK 17 or newer and downloads the JDK 21 toolchain the build compiles and tests with. The wrapper
pins Gradle 9.9.4.

```sh
./gradlew build                                                       # compile, test, check the public API, assemble
./gradlew check :build-logic:test "-PtestSet=component,deterministic" # the pre-commit run (the gating set)
./gradlew updateKotlinAbi                                             # after an intended public-API change; commit
                                                                      # the dump diff
./gradlew :dokkaGeneratePublicationHtml                               # the API site, in build/dokka/html/; each push
                                                                      # to main publishes it with the project site
```

Tests live in `com.spartanlabs.testing.<set>.<production package>`, one package segment per set: `component`,
`integration`, `deterministic`, `e2e`, `nonfunctional` and `uat`. `-PtestSet=<set>[,<set>]` runs only the named
sets on every target; left unset, `check` runs every set. The gating set, the pre-commit run, is a process rather than a
package. The sets, every command and the checks that guard the build are in
[CONTRIBUTING.md](CONTRIBUTING.md#running-the-build-and-tests).

## Using it from another build

Nothing is on Maven Central yet. Until `0.1.0`, include this repository as a composite build. In the consuming
build's `settings.gradle.kts`:

```kotlin
includeBuild("../SpartanGraphics")
```

and depend on the root coordinates; Gradle substitutes the projects by group and name, and the version is ignored
while the build is included:

```kotlin
dependencies {
    implementation(platform("io.github.spartanlaboratories:graphics-bom:0.1.0-SNAPSHOT"))
    implementation("io.github.spartanlaboratories:graphics-desktop:0.1.0-SNAPSHOT")
}
```

A Kotlin Multiplatform consumer declares `io.github.spartanlaboratories:graphics-core` in `commonMain` with an explicit
version. After the release, a Maven build imports the BOM and names the JVM artifacts:

```xml
<dependencyManagement><dependencies><dependency>
  <groupId>io.github.spartanlaboratories</groupId><artifactId>graphics-bom</artifactId>
  <version>0.1.0</version><type>pom</type><scope>import</scope>
</dependency></dependencies></dependencyManagement>
<!-- dependencies: graphics-desktop, and graphics-core-jvm where the code uses core directly; neither needs a
     version -->
```

## Roadmap and contributing

The target architecture and the phases are in
[`docs/roadmap/vision-and-roadmap.md`](docs/roadmap/vision-and-roadmap.md); the plans for each stage are under
[`docs/plans/`](docs/plans/). What each system is and does, as built, is on the dashboards under
[`docs/dashboards/`](docs/dashboards/). Contributions follow [CONTRIBUTING.md](CONTRIBUTING.md), which supplements the
[Spartan Labs contributing guide](https://github.com/SpartanLaboratories/.github/blob/main/CONTRIBUTING.md). The changes
of each release are in [CHANGELOG.md](CHANGELOG.md).

## License

Apache License 2.0, see [LICENSE](LICENSE).
