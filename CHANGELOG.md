# Changelog

All notable changes to **SpartanGraphics** are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow the organisation's
[versioning scheme](https://github.com/SpartanLaboratories/.github/blob/main/policy/version/README.md),
`Major.Feature.MinorChange`, with a trailing letter for a bug-fix release. Every artifact (`graphics-core`,
`graphics-desktop`, `graphics-bom`) is released together on one version. Every version bump that reaches `main` is
released to Maven Central automatically and tagged; nothing is on Maven Central yet.

## [Unreleased]

### Added
- The build skeleton (#3): a Gradle 9.9.4 wrapper (`-bin`, with its checksum), a version catalog
  (`gradle/libs.versions.toml`) and a private `build-logic` included build whose convention plugins
  `spartangraphics.kmp-library`, `spartangraphics.jvm-library` and `spartangraphics.publishing` configure every module.
  One shared version, `0.1.0-SNAPSHOT`, set by the `version=` line of `gradle.properties`, under the group
  `io.github.spartanlaboratories`.
- Three modules with no Kotlin source yet: `graphics-core` (Kotlin Multiplatform, targets `jvm` and `js` on Node),
  `graphics-desktop` (Kotlin/JVM, `api(graphics-core)`) and `graphics-bom` (a `java-platform` that keeps every artifact
  on one version, including the per-target `graphics-core-jvm` and `graphics-core-js`). Each library module takes
  `api(platform(graphics-bom))`.
- The consumer floor: language and API version 2.2 and a `kotlin-stdlib` requirement of 2.2.0, so a JVM consumer on
  Kotlin 2.1.20 or newer compiles against the libraries; JVM 21 bytecode with `org.gradle.jvm.version` 21 declared on
  every JVM variant. A composite build including this one needs Gradle 9.0.0 or newer.
- Strict `explicitApi()` and the Kotlin Gradle plugin's ABI validation on both library modules, with the (empty)
  `.api` and `.klib.api` dumps committed; `check` fails on an unrecorded public-API change. `./gradlew updateKotlinAbi`
  rewrites the dumps.
- Dokka: a javadoc jar for each library module and one aggregated API site (`./gradlew :dokkaGeneratePublicationHtml`,
  in `build/dokka/html/`), with a check that fails the build when Dokka would document nothing. A Dokka warning, such as
  a KDoc link to a name that does not exist, fails the documentation build.
- Test sets selected by package filter: `-PtestSet=<set>[,<set>]` over `com.spartanlabs.testing.<set>.*` for
  `component`, `integration`, `deterministic`, `e2e`, `nonfunctional` and `uat`. The gating set is the pre-commit run
  defined in `CONTRIBUTING.md`.
- Tests for the build logic itself, in the component, integration, deterministic, e2e and nonfunctional sets: Gradle
  TestKit builds of a mutated copy of this build, and a Gradle 9.0.0 consumer of the composite.
- Publishing set up with the vanniktech Maven publish plugin for the Central Portal, with signing, in the shape of
  GeneralTools'. Every version bump that reaches `main` is released automatically with
  `publishAndReleaseToMavenCentral`; signing keys and Central Portal credentials never enter CI. Nothing is on Maven
  Central yet.
- GitHub Actions: `Build (windows-latest)`, `Compile (ubuntu-latest)`, `Compile (macos-latest)` and
  `build-logic (TestKit)` on every pull request; a pull request that changes only documentation has all four jobs
  skipped, and they report success. A change to `docs/brand/` or `docs/dokka/` does not count as documentation (#12).
- Repository documents: the root `README.md`, a `README.md` per module, `CONTRIBUTING.md` (supplementing the
  organisation's guide and pointing to its coding rules) and this changelog.
- The project site (#12), <https://spartanlaboratories.github.io/SpartanGraphics/>: a landing page, with the API
  reference under `/api/`. Each push to `main` publishes it to GitHub Pages.
- The Spartan Laboratories logo and stylesheet (#12) on the API reference and in the javadoc jars. A module's javadoc
  jars stay empty until it has a public declaration.

[Unreleased]: https://github.com/SpartanLaboratories/SpartanGraphics/commits/main
