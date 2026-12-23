# Plan: U5 `ci-and-release`, the CI workflow

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage 1 of Phase 1,
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1)).
- **Architecture:** [`architecture.md`](architecture.md), unit **U5 `ci-and-release`** (§10.1), system **S10 CI workflow** (§5).
  Detail source: [`research/ci-release-and-branch-protection.md`](research/ci-release-and-branch-protection.md)
  §6.1–§6.3, §6.6, §6.8, F1–F16.
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb` (shared by U1–U6; one pull request closing #3).
- **What this plans:** `.github/workflows/ci.yml` (a change-detection job and four jobs, three of them required checks), the manual checks
  that prove it, and the seams it has with the other six units. Releases need no workflow in this repository (§5.2).
- **Status:** planning only; nothing is built or run.
- **Target:** G1, version `0.1.0-SNAPSHOT`; nothing is released or published by this unit.

---

## 1. Scope and non-goals

### 1.1 Requirements (architecture R14, R15's check names, S10)

- R-a. `ci.yml` runs on every pull request and every push to `main`. Four plain jobs have fixed `name:` strings: `Build (windows-latest)`,
  `Compile (ubuntu-latest)`, `Compile (macos-latest)`, `build-logic (TestKit)`. All but `Compile (macos-latest)` are required checks. A
  fifth job, `Detect build-relevant changes`, is not a required check and its name is none of the four.
- R-b. `Build (windows-latest)` runs `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace`
  and uploads `build/dokka/html` as a workflow artifact. `windows-latest` is the one runner that runs every non-GL test (none exist in G1).
- R-c. The two compile jobs run `./gradlew assemble testClasses jvmTestClasses jsTestClasses` after a check that `gradlew` is committed
  executable; the failure message names the repair `git update-index --chmod=+x gradlew`.
- R-d. `build-logic (TestKit)` runs `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest --continue
  --no-build-cache --stacktrace` on `windows-latest` on **every** pull request that changes anything other than documentation, and
  uploads `build-logic/build/reports/tests/` on failure.
- R-e. Every job that builds runs on Temurin JDK 21 through `actions/setup-java@v6` and sets up Gradle through
  `gradle/actions/setup-gradle@v6` with `cache-provider: basic` (which also validates the wrapper). Actions are pinned by major tag:
  `actions/checkout@v7`, `actions/setup-java@v6`, `gradle/actions/setup-gradle@v6`, `actions/upload-artifact@v7`. One `JAVA_VERSION`
  value per workflow equals `SpartanBuild.JVM_LEVEL`.
- R-f. Triggers: `pull_request` (no branch or path filter), `push` to `main`, `workflow_dispatch`. Concurrency group `ci-${{ github.ref }}`
  cancels only pull-request runs. Workflow-level `permissions: contents: read`.
- R-g. A pull request that changes only files under `docs/` and Markdown files skips the four jobs from inside the workflow
  (§6.4); a skipped job reports success, so the three required checks still report. Any other change, and a pull request whose diff
  lists no file, runs all four. A failed or cancelled change detection never skips a job.
- R-h. Releases need no workflow here: every version bump is released automatically from the merged default branch with
  `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the CHANGELOG.
  Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases nothing; the first release is G7's
  `0.1.0`, whose tag style is settled then (the repository has no tags yet). The CI gate on `main` (the three required checks, §6.1) is
  what a release relies on.
- R-i. The job names of `ci.yml` are unique across the repository's workflows, which hold no other workflow in G1.

### 1.2 Non-goals

- No branch protection, no repository settings: those are U7's procedures, which consume the names above.
- No `dependabot.yml`, no `CODEOWNERS`, no build scans, no Develocity, no SHA-pinning requirement or pin-bump procedure, no workflow-level
  `paths:` or `branches:` filter, no `merge_group` trigger, no `schedule`.
- No release workflow, no tag trigger, no publishing and no GitHub-release creation from this repository's workflows (§5.2).
- No Gradle 9.0.0 job (the e2e set's `CompositeConsumerFloorTest` of U4 covers the composite-consumer floor).
- No GL test job (a later stage adds a plain Linux job and adds its name to the protection's checks in the same step).
- No `compileAll` lifecycle task in the conventions; the compile jobs name the Kotlin Gradle plugin's task names directly.
- No Node/Yarn caching, no Pages deployment, no release assets.
- No change to any sibling repository.

---

## 2. Current state

**Baseline.** `main` @ `6c71ecb`; `feature/3-g1-build-skeleton` is cut from it. This issue's research reached `main` through its own
documentation pull request #11 (`Refs #3`). (`main` has since moved to `d90f9e4`, pull request #13, which rewords roadmap documents
only and touches no file of this change.) The repository has no `.github/` directory and no build file. This unit adds the first files
under `.github/`.

**Repository Actions state** (GET requests against `SpartanLaboratories/SpartanGraphics`, read 2026-10-20):

| Read | Value |
| --- | --- |
| `GET repos/.../actions/permissions` | `enabled: true`, `allowed_actions: all`, `sha_pinning_required: false` |
| `GET repos/.../actions/permissions/workflow` | `default_workflow_permissions: write`, `can_approve_pull_request_reviews: false` |
| `GET repos/.../actions/workflows` | `total_count: 0` |
| `GET repos/.../branches/main` | `protected: false` |
| `GET repos/...` | public; default branch `main`; merge commit, squash and rebase all allowed; `delete_branch_on_merge: false` |

Consequences for this unit: Actions is enabled and any action may run, so the four major-tag actions need no allow-listing, and no
SHA-pinning policy blocks them. The default token is `write` today; the workflow declares `permissions:` explicitly so it does not depend on
it (U7 lowers the default later).

**Action versions** (current releases; the major tags `v7` and `v6` exist in each repository): `actions/checkout` v7.0.1,
`actions/setup-java` v6.3.0, `gradle/actions` v6.4.1 (`setup-gradle`), `actions/upload-artifact` v7.0.2. Pinning by major tag lets patch
releases arrive without edits. The exposure of a moved tag is small: every job holds a read-only token and no secret (F8).

- `gradle/actions` v6.4.1 fixes GHSA-chpw-2mqm-95cc (high) in the dependency-graph `download-and-submit` mode, which this build does not
  use; the `@v6` tag already resolves to it.
- From `setup-java` v6.3.0 the Java problem matcher is off unless `problem-matcher: true` is set. Its patterns match javac and Maven
  output and "Exception in thread" lines, which this Kotlin build does not produce, so no `problem-matcher` input is added.

**Verified facts the workflow rests on** (`ci-release-and-branch-protection.md`):

- A required-check name is the job's `name:`; the workflow name, matrix values and trigger are not part of it (F1). Job names must be
  unique across workflows (F1).
- A workflow skipped by `paths:` or `branches:` filtering leaves its required checks pending; a job skipped by a conditional reports success
  (F2). `workflow_dispatch` runs satisfy no required check (F2).
- `setup-gradle@v6` validates the wrapper itself (against Gradle's published checksums, fetching unknown ones at run time), so wrapper 9.9.4
  validates (its JAR checksum is `621008af…daf8`); `cache-provider: basic` is the MIT provider and avoids the terms acceptance that the
  default provider's proprietary component needs. It writes the cache only from jobs on `main`, keeps no configuration-cache entry without
  an encryption key, and does not save Node.js or Yarn (F9, F10).
- `windows-latest`' default shell is PowerShell, which runs `./gradlew` as is; a file added from Windows is committed `100644` and then
  fails on Linux and macOS with "Permission denied" (F12). Both line-ending-sensitive comparisons the build makes (ABI dump, `yarn.lock`)
  ignore line endings (F12).

---

## 3. Assumptions

| Assumption | If false |
| --- | --- |
| A6 (architecture). `build-logic (TestKit)` finishes in about 15 minutes or less on `windows-latest` | Documentation-only pull requests already skip the job (§6.4). Beyond that, the relief is moving the heavy suite off the pull-request path (a follow-up, §12); the job name does not change |
| A9 (architecture). `assemble`, `testClasses`, `jvmTestClasses`, `jsTestClasses` do not run `kotlinNodeJsSetup` or `kotlinNpmInstall` | Seconds and network, not correctness. The fallback task list (§6.5) narrows the compile jobs to compile tasks |
| W1. `./gradlew` resolves to `gradlew.bat` in PowerShell on `windows-latest` | The Windows steps change to `.\gradlew.bat ...` (same arguments). Okio runs `./gradlew build` in the default shell on the same runner label |
| W2. The two Windows jobs on `main` compute the same `setup-gradle` basic cache key (the key is `setup-java-{RUNNER_OS}-{arch}-gradle-{hash of build files}`, F9), so one of them fails to save on a `push` run | A harmless "cache already reserved" warning; the cache content of the TestKit job (the nested builds' Gradle distribution) may then not be saved. Measured on the first `main` run; relief is a `cache-read-only`/key adjustment in a later change, not a G1 blocker |
| W3. `gradlew` is committed `100755` by U1 and `.gitattributes` keeps it LF | The compile jobs fail in seconds with the repair message; the Windows jobs are unaffected |
| W4. The root build can run `:build-logic:check`, `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest` by path although `build-logic` is attached through `pluginManagement { includeBuild }`. Gradle documents calling a task in an included build "using a fully qualified path" (`:<included-build>:<project>:<task>`; [Composite builds, "Executing Tasks"](https://docs.gradle.org/9.9.4/userguide/composite_builds.html)), and `android/nowinandroid` runs `./gradlew :build-logic:convention:check` in its CI with `pluginManagement { includeBuild("build-logic") }` | The task paths in the workflow and in `CONTRIBUTING.md` change together; U1/U4 own the cause. Confirmed by the local `--dry-run` of §7.1 item 2 before CI runs |
| W6. Whether the Windows runner checks out CRLF is not established; nothing in the workflow depends on it | Nothing changes: the ABI check and `yarn.lock` comparison ignore line endings and `gradlew` is held LF by `.gitattributes` |
| W7. Windows long-path behaviour of the TestKit workspace and `node_modules` is not measured | The TestKit job fails on its first run with a path-too-long error; relief is a shorter workspace root in U4's `RealBuildWorkspace` or a long-path setting on the runner; the job name does not change |

---

## 4. Design

### 4.1 Shape

```mermaid
flowchart LR
  subgraph ci[ci.yml: pull_request, push to main, workflow_dispatch]
    chg["Detect build-relevant changes<br/>not a required check<br/>relevant=false only for docs/ and Markdown"]
    b["Build (windows-latest)<br/>build, :build-logic:check, Dokka site, javadocJars<br/>uploads api-docs-html"]
    cu["Compile (ubuntu-latest)<br/>exec-bit check, then compile"]
    cm["Compile (macos-latest)<br/>exec-bit check, then compile"]
    t["build-logic (TestKit)<br/>integrationTest, e2eTest, nonfunctionalTest<br/>--no-build-cache"]
    chg -->|needs| b
    chg -->|needs| cu
    chg -->|needs| cm
    chg -->|needs| t
  end
  ci -->|three required job names| prot[U7: required checks]
```

The four jobs depend only on `changes`; there is no `needs:` between them: each is its own check and a failure in one does not hide the
others. They are **plain jobs, not a matrix**: a required-check name is the job's `name:`, a literal is the safest
binding, and the two compile jobs will diverge (the Linux job later hosts the GL tests, and `Compile (<os>)` then differs in steps and
name). Job `name:` is independent of `runs-on:`, so a `-latest` label that moves can be pinned (for example `runs-on: windows-2025`)
without renaming the check.

**Why there is no path filter.** A workflow skipped by `paths:`/`branches:` leaves its required checks "Pending" and blocks the merge
(F2). Documentation pull requests are frequent here (every plan is committed), so the workflow always starts and each of the four jobs
skips itself with a job condition inside it (§6.4): a pull request that changes only files under `docs/` and Markdown files skips the four
jobs, and a skipped job reports success, so the three required checks still report. Any other change runs all four. Only an explicit
`relevant == 'false'` skips, so a failed or cancelled detection runs everything.

**Why `push: branches: [main]` exists.** `setup-gradle` writes the cache only from `main`; pull-request runs read what the last `main` run
stored. A push to `main` must not cancel the previous push's run (it is the cache writer), hence `cancel-in-progress` only for pull
requests. A push run has no base commit, so the detection reports `relevant=true` and every job runs on `main`.

### 4.2 Error handling and logging (shell steps)

The workflow contains no Kotlin; "error handling" is how a step fails.

- Every expected failure in a script step (a non-executable `gradlew`) stops the job with a single `::error::` annotation that names the
  cause and the repair, and `exit 1`. Nothing is retried.
- The detection is built to fail open: it writes `relevant=false` only when it has positively found a documentation-only change (at least
  one changed file, every one under `docs/` or a Markdown file), and each job skips only on an explicit `false`, so any failure of the
  `changes` job leaves the four jobs running. Its file list is taken in a plain assignment, where bash's `-e` stops the step on a
  failing `git diff` before any output is written; it is never taken inside an `if` or `||` condition, because there a failing command
  only makes the condition false and the script runs on.
- Programmer error (a wrong task name) surfaces as Gradle's own task-selection failure; `--stacktrace` is on every Gradle invocation of
  the Windows and TestKit jobs.
- Failed Gradle runs upload their test reports as artifacts; there is no retry loop around a Node.js/npm download failure (the run is
  re-run by hand).
- Logged events that make a run legible: the `setup-gradle` job summary (wrapper validation, cache hit/save), the `::error` annotations
  above, the four jobs shown as skipped in the checks list of a documentation-only pull request, a failed detection shown as a failed
  `Detect build-relevant changes` run carrying git's `fatal:` line while the four jobs run, and the artifacts `api-docs-html`,
  `build-reports`, `build-logic-testkit-reports`.

---

## 5. File-by-file changes

One new file. Nothing existing changes.

### 5.1 `.github/workflows/ci.yml` (new)

```yaml
name: CI

# Every job `name:` below except `Detect build-relevant changes` and `Compile (macos-latest)` is a REQUIRED STATUS
# CHECK of main's branch protection (CONTRIBUTING.md, "CI and branch protection"). Rename or add a required job only
# together with the protection's check list, in the same step; a renamed job leaves the old name "Expected - waiting
# for status" forever.
#
# Why no `paths:` / `branches:` filter on pull_request: a workflow that is skipped by a filter leaves its required
# checks pending and blocks the merge. Documentation-only pull requests are skipped inside the workflow instead: the
# `changes` job reports relevant=false when a pull request changes only files under docs/ and Markdown files, and
# each of the four jobs then skips itself (a skipped job reports success, so a required check still reports). Any
# other change runs all four jobs. Only an explicit `false` skips, so a failed or cancelled detection runs
# everything. See docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md, section 6.4.

on:
  push:
    # Also the only place the Gradle cache is written (setup-gradle writes from the default branch only).
    branches: [main]
  pull_request:
  workflow_dispatch: # manual convenience only: its runs satisfy no required check

concurrency:
  group: ci-${{ github.ref }}
  # Cancel superseded pull-request runs; never cancel a push to main (that run is the cache writer).
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

permissions:
  contents: read

env:
  # Keep equal to SpartanBuild.JVM_LEVEL in build-logic; a mismatch makes the toolchain provision a JDK
  # instead of failing.
  JAVA_VERSION: "21"

jobs:
  # Not a required check. Reports relevant=false only for a pull request that changes at least one file and nothing
  # but files under docs/ and Markdown files. A push, a manual run, an empty diff or any other change reports
  # relevant=true. A failed detection reports nothing, which runs the four jobs too.
  changes:
    name: Detect build-relevant changes
    runs-on: ubuntu-latest
    timeout-minutes: 5
    outputs:
      relevant: ${{ steps.diff.outputs.relevant }}
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      # git diff runs in a plain assignment, not inside a condition (where -e does not stop the script), so a failing
      # git diff (an unreachable base commit, no merge base) fails this step before it writes an output, and the four
      # jobs run. An empty file list is no evidence of a documentation-only change, so it reports relevant=true.
      - id: diff
        shell: bash # bash --noprofile --norc -eo pipefail {0}: the script relies on -e and on bash's <<<
        env:
          BASE: ${{ github.event.pull_request.base.sha }} # empty outside pull requests: then everything is relevant
        run: |
          relevant=true
          if [ -n "$BASE" ]; then
            changed="$(git diff --name-only --no-renames "$BASE"...HEAD)"
            if [ -n "$changed" ]; then
              relevant=false
              while IFS= read -r file; do
                case "$file" in
                  docs/* | *.md) ;;
                  *) relevant=true ;;
                esac
              done <<< "$changed"
            fi
          fi
          echo "relevant=$relevant" >> "$GITHUB_OUTPUT"

  # Plain jobs, not a matrix: a required-check name is the job's `name:`, so each name is a literal, and the Linux
  # job will later diverge (it hosts the GL tests). Each of the four skips itself only on an explicit
  # relevant == 'false'; `!cancelled()` lets it run even when `changes` failed (a failed `needs` job would otherwise
  # skip it without a blocking status).
  build:
    name: Build (windows-latest)
    needs: changes
    if: ${{ !cancelled() && needs.changes.outputs.relevant != 'false' }}
    runs-on: windows-latest
    timeout-minutes: 30
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: ${{ env.JAVA_VERSION }}
      - uses: gradle/actions/setup-gradle@v6
        with:
          # The MIT-licensed provider on the standard Actions cache. The default provider is proprietary and needs
          # acceptance of Gradle's terms of use. setup-gradle also validates the wrapper jar and distribution
          # checksum.
          cache-provider: basic
      # Default shell here is PowerShell, which runs ./gradlew as is. Every test of every set on every target runs
      # through `build` (`check` includes checkKotlinAbi, verifyDokkaSourceSets, verifyBomCoverage); --continue
      # reports ABI, test and Dokka failures together.
      - name: Build, check the API dumps, build the API docs
        run: ./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --continue --stacktrace
      - name: Upload the rendered API docs
        uses: actions/upload-artifact@v7
        with:
          name: api-docs-html
          path: build/dokka/html
          if-no-files-found: error
          retention-days: 14
      - name: Upload reports of a failed build
        if: failure()
        uses: actions/upload-artifact@v7
        with:
          name: build-reports
          path: |
            build/reports/
            graphics-*/build/reports/
            build-logic/build/reports/
          if-no-files-found: ignore

  compile-ubuntu:
    name: Compile (ubuntu-latest)
    needs: changes
    if: ${{ !cancelled() && needs.changes.outputs.relevant != 'false' }}
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v7
      # A file added from Windows is committed 100644 and then fails here with "Permission denied". Fail in seconds,
      # naming the repair.
      - name: Check that the wrapper script is executable
        run: |
          if [ ! -x ./gradlew ]; then
            echo "::error file=gradlew::gradlew is not executable in git." \
              "Run 'git update-index --chmod=+x gradlew' and commit."
            exit 1
          fi
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: ${{ env.JAVA_VERSION }}
      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-provider: basic
      # Main and test sources of every module and target, plus the jars. Not `check`/`build`: those run the
      # Node-backed js test task, the ABI check and the Dokka guard, which the Windows job owns. Add each new
      # target's `<target>TestClasses` here.
      - name: Compile
        run: ./gradlew assemble testClasses jvmTestClasses jsTestClasses

  # Not a required check: a pull request shows its result, and can merge without it.
  compile-macos:
    name: Compile (macos-latest)
    needs: changes
    if: ${{ !cancelled() && needs.changes.outputs.relevant != 'false' }}
    runs-on: macos-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v7
      - name: Check that the wrapper script is executable
        run: |
          if [ ! -x ./gradlew ]; then
            echo "::error file=gradlew::gradlew is not executable in git." \
              "Run 'git update-index --chmod=+x gradlew' and commit."
            exit 1
          fi
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: ${{ env.JAVA_VERSION }}
      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-provider: basic
      - name: Compile
        run: ./gradlew assemble testClasses jvmTestClasses jsTestClasses

  build-logic-testkit:
    name: build-logic (TestKit)
    needs: changes
    if: ${{ !cancelled() && needs.changes.outputs.relevant != 'false' }}
    runs-on: windows-latest
    timeout-minutes: 40
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-java@v6
        with:
          distribution: temurin
          java-version: ${{ env.JAVA_VERSION }}
      - uses: gradle/actions/setup-gradle@v6
        with:
          cache-provider: basic
      # The runner sets CI=true, which makes the nested builds share this runner's Gradle user home (locally they
      # keep TestKit's isolated home). Do not set CI here.
      # --no-build-cache: the nested suites drive builds that are not declared task inputs, so a cached result would
      # prove nothing.
      # --continue: one run reports every failing suite.
      - name: Nested build-logic suites
        run: >-
          ./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest
          --continue --no-build-cache --stacktrace
      - name: Upload reports of a failed run
        if: failure()
        uses: actions/upload-artifact@v7
        with:
          name: build-logic-testkit-reports
          path: build-logic/build/reports/tests/
          if-no-files-found: ignore
```

Details the text above fixes:

- `${{ env.JAVA_VERSION }}` in `with:` reads the workflow-level `env`; it is the only place the workflow names the JDK level.
- `actions/checkout` takes no `persist-credentials` override, and no `fetch-depth` override except in `changes`, which diffs against the
  pull request's base commit and so needs history; nothing in the build reads history and none of these jobs pushes.
- The `changes` job runs no Java and no Gradle; `ubuntu-latest` runs it in seconds. Its name and id are none of the four jobs' names.
- The `diff` step runs under `shell: bash`, which GitHub runs as `bash --noprofile --norc -eo pipefail {0}` (the default on Linux is
  `bash -e {0}`; the script needs bash for `<<<` either way). Under `-e` a command substitution that fails in a plain assignment stops
  the script, while a command that fails inside an `if` or `||` condition only makes the condition false. The file list is therefore
  taken in an assignment and never inside a condition, so a failing `git diff` ends the step before `relevant` is written (§6.4).
- Every line is within the repository's 120 columns (`.editorconfig`). The TestKit command is a folded scalar (`run: >-`), whose lines
  YAML joins with single spaces into the same one-line command that PowerShell receives; the `::error` message is two `echo` arguments,
  which `echo` joins with one space into the same single line.
- The two compile jobs have no `setup-java` before the executable-bit check so a wrapper problem fails in seconds. The Windows jobs need
  no such check: they run `gradlew.bat`.
- `build` and the reports/docs uploads use `if-no-files-found: error` for the site (its absence means the Dokka task did not produce what
  the job promises) and `ignore` for failure reports (whatever exists is useful).
- The job id (`changes`, `build`, `compile-ubuntu`, `compile-macos`, `build-logic-testkit`) is not the check name; only `name:` is.

### 5.2 No release workflow

This repository gets no `release.yml`, no tag trigger and no workflow that publishes or creates a release. Every version bump is released
automatically from the merged default branch with `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and
given a GitHub release from the CHANGELOG. Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases
nothing; the first release is G7's `0.1.0`, whose tag style is settled then (the repository has no tags yet). The CI gate on `main` (the
three required checks of §6.1, plus the `push` run on `main`) is what a release relies on, which is why every one of them must stay
required.

---

## 6. Seams

### 6.1 Provided to U7 `main-protection` and U6

Job names, character for character (each is the `name:` string and nothing else):

| Workflow | Job id | `name:` | Required check |
| --- | --- | --- | --- |
| `ci.yml` | `build` | `Build (windows-latest)` | yes |
| `ci.yml` | `compile-ubuntu` | `Compile (ubuntu-latest)` | yes |
| `ci.yml` | `compile-macos` | `Compile (macos-latest)` | no |
| `ci.yml` | `build-logic-testkit` | `build-logic (TestKit)` | yes |
| `ci.yml` | `changes` | `Detect build-relevant changes` | no |

The two jobs that are not required checks appear in the checks list of every run as well. `Compile (macos-latest)` was planned as a
required check and is not one, because GitHub does not always have a macOS machine free (`final-implementation.md` §2, U7). The workflow
`name:` value (`CI`) is not part of any check name. The GitHub Actions app id for the check binding is 15368 (U7's payload).

### 6.2 Consumed from U1–U4

| From | What the workflow needs | Names |
| --- | --- | --- |
| U1 `build-definition` | `gradlew` committed `100755` and LF; `gradle.properties` with a `version=` line (`0.1.0-SNAPSHOT` in G1); wrapper 9.9.4 with `distributionSha256Sum`; `.gitattributes` keeping `gradlew` `text eol=lf` | file names above |
| U2 `build-logic-conventions` | tasks registered in module projects: `verifyDokkaSourceSets` (inside `check`), `javadocJars` (an unqualified name that every library module registers); `SpartanBuild.JVM_LEVEL` = 21 | `javadocJars`, `verifyDokkaSourceSets` |
| U3 `modules-and-bom` | the root aggregate `:dokkaGeneratePublicationHtml` writing `build/dokka/html/`; `verifyBomCoverage` and the ABI tasks on `check`; the Kotlin Gradle plugin's lifecycle tasks | `:dokkaGeneratePublicationHtml`, `assemble`, `testClasses`, `jvmTestClasses`, `jsTestClasses` |
| U4 `build-logic-tests` | `:build-logic:check` (running `:build-logic:test`: the component and deterministic sets, and nothing heavy); the three heavy tasks off `check`, runnable from the root; nested runs read the `CI` environment variable to share the runner's Gradle user home; the heavy tasks never served from the build cache; test reports under `build-logic/build/reports/tests/` | `:build-logic:check`, `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest` |

The task names are part of the CI contract; renaming one is a change to `ci.yml` and `CONTRIBUTING.md` together (architecture §8.2).

### 6.3 What U6 `repository-docs-and-rules` documents

- **README / CONTRIBUTING, CI overview:** the four jobs and what each proves (Windows: every non-GL test, ABI check, Dokka site, javadoc
  jars, build-logic unit sets; Ubuntu and macOS: compile only; TestKit: the nested suites); that all but the macOS one are required checks
  on every pull request; where the Dokka site artifact is found (`api-docs-html`, 14 days); that `workflow_dispatch` runs do not satisfy a
  required check; that a rename of a job is a change to the protection's check list in the same step.
- **The documentation-only skip (§6.4):** a pull request that changes only files under `docs/` and Markdown files skips the four jobs and
  the three required checks still report; any other change runs all four; the `Detect build-relevant changes` job is not a required check.
- **What a release relies on:** the CI gate on `main` (§5.2); the release text itself is U6's.
- **The escape hatch:** the `enforce_admins` `DELETE`/`POST` pair (from U7's procedure).
- **The instruction to add each new target's `<target>TestClasses` to the compile jobs** (also a comment in `ci.yml`).
- **The pre-commit run:** `./gradlew check :build-logic:test -PtestSet=component,deterministic` plus manual checks recorded in the pull
  request.

### 6.4 The documentation-only skip

`changes` (`Detect build-relevant changes`, §5.1) lists the files a pull request changes (`git diff --name-only --no-renames
"$BASE"...HEAD`, with `BASE` the pull request's base commit; `--no-renames` lists a moved file under its old path as well as its new
one) and writes `relevant=false` only when the list holds at least one file and every one of them is under `docs/` or ends in `.md`;
otherwise it writes `relevant=true`. An empty list is no evidence of a documentation-only change, so it gives `relevant=true`. The list
is taken in a plain assignment, never inside a condition, so a `git diff` that fails (a base commit the clone cannot reach, no merge
base) fails the step before it writes any output (§5.1). Each of the four jobs carries:

```yaml
    needs: changes
    if: ${{ !cancelled() && needs.changes.outputs.relevant != 'false' }}
```

| Change | `relevant` | The four jobs |
| --- | --- | --- |
| a pull request changing only files under `docs/` and Markdown files | `false` | skipped; each reports success, so the three required checks still report |
| a pull request changing any other file (including `.github/` files and any non-Markdown file outside `docs/`) | `true` | all four run |
| a pull request whose diff against its base lists no file | `true` | all four run |
| a push to `main` or a manual run (no base commit) | `true` | all four run |
| the `changes` job fails (for example `git diff` cannot reach the base commit) or is cancelled | empty | all four run (only an explicit `false` skips) |

- `!cancelled()` is needed because a job whose `needs` job failed is skipped by default, and a skipped dependent of a failed job does not
  report a blocking status; with it, a failed detection runs the four jobs instead.
- The workflow always starts, so no required check is left pending (F2); this is the reason the skip is a job condition and not a
  `paths:` filter.
- The `changes` job is not a required check and its name is none of the four; it is never added to the protection's list.
- Every pull request that changes code still runs all four jobs, including `Build (windows-latest)`: ABI dumps and committed docs share
  paths with code reviews, and the Windows job is the gate a release relies on.
- Markdown files anywhere count as documentation; a Markdown file that a test reads as input would make a documentation-only pull request
  skip the test that reads it (§9).

### 6.5 The fallback compile task list (architecture A9)

If the first compile logs show `kotlinNodeJsSetup` / `kotlinNpmInstall` and the cost matters, replace the `Compile` command with
`./gradlew compileKotlinJvm compileKotlinJs compileTestKotlinJvm compileTestKotlinJs :graphics-desktop:compileKotlin :graphics-desktop:compileTestKotlin`
(which has the same uncertainty for `compileTestKotlinJs`); the job names do not change.

---

## 7. Test plan

### 7.1 The gating set: process (outcomes recorded in the pull request's description)

No automated test of this unit exists in any set (§7.2). The checks below run once for G1, with each outcome (pass, value, link to the
run) written into the pull request's description (the gating record). Items 1, 2 and 12 run on the finished tree before the change set
is committed, the rest read the pull request's runs.

1. **Syntax, before the change set is committed.** Run `actionlint .github/workflows/*.yml` where it is available (it is not on the
   planning machine's `PATH`; a release binary or the `rhysd/actionlint` container image both work). Without it, parse the file with any
   YAML parser, and rely on GitHub's own parse on the first run: an invalid workflow shows as an annotated failure on the pull request.
   Record which was used.
2. **Task names resolve.** From the finished tree, run the exact Gradle command lines as dry runs, to prove task selection (W4) before CI
   does: `./gradlew build :build-logic:check :dokkaGeneratePublicationHtml javadocJars --dry-run`,
   `./gradlew assemble testClasses jvmTestClasses jsTestClasses --dry-run`,
   `./gradlew :build-logic:integrationTest :build-logic:e2eTest :build-logic:nonfunctionalTest --dry-run`. Also the job-name strings are
   as §6.1 (`grep -hE '^    name: ' .github/workflows/ci.yml` prints the names of the four jobs and `Detect build-relevant changes`).
   After the change set is committed, `git ls-files -s gradlew` shows `100755`.
3. **The check names.** On the first pull-request run, the checks list shows exactly `Build (windows-latest)`, `Compile (ubuntu-latest)`,
   `Compile (macos-latest)` and `build-logic (TestKit)` plus `Detect build-relevant changes`, no more
   (`gh api repos/SpartanLaboratories/SpartanGraphics/commits/<head-sha>/check-runs --jq '.check_runs[].name'` is a GET). Compare the
   three required ones with U7's list character for character; the macOS job and the detection are not on it.
4. **Durations recorded.** The wall-clock time of each job on the first green run, and the cold/warm difference on the second. The
   TestKit duration is compared with the 15-minute threshold of A6. Within it, the job stays as written. Beyond it, the documentation-only
   skip already in place does not shorten a code pull request; the relief is moving the heavy suite off the pull-request path (a follow-up,
   §12), and the job name does not change.
5. **Node.js on the compile jobs (A9).** Search the logs of both compile jobs for `kotlinNodeJsSetup` and `kotlinNpmInstall`. Record
   present/absent; if present, record the added time and decide on §6.5.
6. **No cached heavy tasks.** Search the `Build` and TestKit logs for `FROM-CACHE` on `:build-logic:test`, `:build-logic:integrationTest`,
   `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest`; none must appear. The first pull-request run has no restored build cache (the
   cache is written from `main` only), so the check is repeated on the first `push` run on `main` after the merge and on U7's proof pull
   request, where a cache exists. Those outcomes go into `final-implementation.md` through U7's proof pull request (U7 §6.7).
7. **Wrapper validation and caching.** The `setup-gradle` job summary of one job reports the wrapper as validated; a `main` run reports the cache
   saved (and W2's duplicate-key warning, if any).
8. **Artifacts.** `api-docs-html` is downloadable and its `index.html` is non-empty; on a deliberately failing run (optional), the report
   artifacts upload.
9. **The documentation-only skip (§6.4).** The first pull-request run changes code and shows all four jobs running. The first pull
   request that changes only files under `docs/` and Markdown files shows `Detect build-relevant changes` green and the four jobs skipped,
   with the three required checks reporting success so the merge is not blocked. U7's proof pull request is not that one: it changes
   comments of `ci.yml`, so its jobs run.
10. **Cancellation.** A second push to the pull-request branch while the first run is in progress shows the first run as cancelled; a
    `push` run on `main` is never cancelled by a later one. Record when observed (not forced).
11. **Optional negative control.** A throwaway pull request that commits `gradlew` as `100644` shows both compile jobs failing in seconds with the
    repair message, and the Windows jobs green. Not required; costs one CI run.
12. **The detection fails open (§6.4), before the change set is committed.** From the root of the checkout, with bash (Git for
    Windows' bash on Windows), run the `diff` step's script from the finished `ci.yml` the way the runner does. It only reads history
    (`git diff` compares commits, so the uncommitted change set plays no part) and writes its output to a temporary directory. The
    expected outcomes hold while `HEAD` is `6c71ecb`, as it is until the change set is committed:

    ```bash
    out="$(mktemp -d)"
    awk '/^      - id: diff$/ {d = 1}
         d && /^        run: \|$/ {r = 1; next}
         r && /^          / {print substr($0, 11); next}
         r {exit}' .github/workflows/ci.yml > "$out/detect.sh"
    detect() {
      : > "$out/output"
      BASE="$1" GITHUB_OUTPUT="$out/output" bash --noprofile --norc -eo pipefail "$out/detect.sh"
      rc=$?; echo "exit=$rc [$(cat "$out/output")]"
    }
    detect 0000000000000000000000000000000000000001  # unreachable base: git's "fatal:" line, then exit=128 []
    detect "$(git rev-parse HEAD)"                    # empty diff: exit=0 [relevant=true]
    detect ""                                         # no base commit (a push, a manual run): exit=0 [relevant=true]
    detect 6706d9b                                    # .gitignore changed since: exit=0 [relevant=true]
    git clone -q . "$out/clone" && git -C "$out/clone" checkout -q --detach 6706d9b
    (cd "$out/clone" && detect 66ee3b6)               # one file under docs/, nothing else: exit=0 [relevant=false]
    ```

    The five outcomes are recorded. Any other outcome, above all a `relevant=` line on the first one, is a defect of the `diff` step,
    fixed in §5.1 and `ci.yml` before the change set is committed.

### 7.2 The automated sets: none for this unit

Workflow YAML and its inline shell are not production or build code in this repository, so there is nothing to put under
`testing.component`, `testing.integration`, `testing.deterministic`, `testing.e2e` or `testing.nonfunctional`, and no new test class or path
is created. What the jobs run are Gradle-level guarantees that belong to other units; the jobs make them required:

| Job | Gradle task | Set: the test classes it executes (U4; sets from architecture S8) |
| --- | --- | --- |
| `Build (windows-latest)` | `build` (`check` of every module: `checkKotlinAbi`, `verifyDokkaSourceSets`, `verifyBomCoverage`, library tests of every set on every target) | the library modules' tests (none in G1) |
| `Build (windows-latest)` | `:build-logic:check` -> `:build-logic:test` | component: `ConfigureTestSetsTest`, `VerifyDokkaSourceSetsTest`, `CatalogTest`; deterministic: `TestSetsTest`, `BomCoverageProblemsTest`, `KotlinFloorTest` |
| `build-logic (TestKit)` | `:build-logic:integrationTest` | integration: `RepositoryContractTest`, `VerifyBomCoverageTest`, `ExplicitApiTest`, `AbiGuardTest`, `TestSetFilterTest`, `CompilerContractTest`, `PublishedMetadataTest`, `DokkaSourceSetGuardTest`, `BomCoverageGuardTest` |
| `build-logic (TestKit)` | `:build-logic:e2eTest` | e2e: `CompositeConsumerFloorTest` (Gradle 9.0.0 consumer) |
| `build-logic (TestKit)` | `:build-logic:nonfunctionalTest` | nonfunctional: `ConfigurationCacheTest` |
| `Compile (ubuntu-latest)`, `Compile (macos-latest)` | `assemble testClasses jvmTestClasses jsTestClasses` | none (compilation gate on two more operating systems) |

The class names and sets are architecture S8's; the paths are U4's (`build-logic/src/test/kotlin/com/spartanlabs/testing/<set>/graphics/build/`).
If U4's plan renames a class, this table is the only place here that moves.

What cannot be tested automatically: the runner images, the Actions expression evaluation (including the `if:` of the documentation-only
skip), the cache behaviour. They are exercised by the gating checks above; the `diff` step's script, its failure path included, by
item 12.

### 7.3 The uat set: none

G1 ships no system that a downstream developer sees directly (no public API, no installable system, no lookup `Result`); the workflow
is repository-internal.

---

## 8. Documentation impact

- **Level 1 (inline documentation):** the comments in `ci.yml`: why no path filter, why the documentation-only skip is inside the jobs
  and fails open, how the `diff` step fails open and why an empty diff runs everything, why plain jobs, why `push` to `main`, why
  `cache-provider: basic`, why `JAVA_VERSION` is duplicated. No KDoc (no Kotlin).
- **Level 2 (the API reference Dokka generates):** none; the unit adds no KDoc and no Kotlin.
- **Level 3 (plans, READMEs, CHANGELOGs, `CONTRIBUTING.md`):** the workflow is the integration surface with GitHub; its job names are a
  contract with the branch protection. `CONTRIBUTING.md` (U6) documents the CI overview, the documentation-only skip, the rename rule and
  the escape hatch. `architecture.md` S10 and the §6.2 boundary rows describe this system, the documentation-only skip included.
- **README currency.** The pull request adds a CI workflow (a build/run step and a protocol). The root `README.md` and `CONTRIBUTING.md`
  that describe it come from U6, in the same pull request; this unit changes neither, so a reader of the merged `main` sees both
  together. The G1 `CHANGELOG.md` entry goes under `## [Unreleased]` and is U6's; this unit adds none of its own (nothing
  consumer-visible).
- **Level 4 (boards):** the issue board is generated; no unit writes it.

---

## 9. Risks and edge cases

| Risk | Handling |
| --- | --- |
| **TestKit job duration** (estimate 8-14 minutes cold on Linux-class I/O, up to about twice that on Windows; gates every pull request that changes code) | `timeout-minutes: 40`. The first runs measure it. Relief beyond the documentation-only skip: moving the heavy suite off the pull-request path, a follow-up (§12); never a workflow-level filter. Nested suites share the runner's Gradle user home on CI |
| **A documentation-only skip hides a code change** | The skip needs at least one changed file and every changed file under `docs/` or ending in `.md`; an empty file list runs every job. A file moved from code into `docs/` is listed under its old path too (`--no-renames`), so it counts as code. The `push` run on `main` has no base commit and runs every job in any case |
| **A test reads a Markdown file** | A documentation-only pull request skips that test; the `push` run on `main` runs it. A test that asserts the content of a Markdown file is named in §12 as a follow-up; none exists in G1 |
| **Failed change detection** | `git diff` runs in a plain assignment under `shell: bash`, never inside a condition, so its failure (a base commit the clone cannot reach, no merge base) fails the step before it writes an output. `relevant` stays empty and every job runs; only an explicit `false` skips, and `!cancelled()` keeps the four jobs from being skipped by a failed `needs` job. §7.1 item 12 runs this path before the change set is committed |
| **Node.js on the compile jobs** (A9) | Item 5 of §7.1; fallback task list in §6.5 |
| **Runner label moves** (`windows-latest` is Windows Server 2025, `macos-latest` is macOS 26 arm64, `ubuntu-latest` is 24.04) | A label change can alter a build without a commit; the macOS job is a compile gate that fails loudly. The check name is the literal `name:`, so pinning `runs-on:` (for example `windows-2025`) does not rename a required check |
| **Windows shell** | PowerShell runs `./gradlew` as is; the workflow passes no `-Dname=a.b` or comma list (PowerShell splits them). Bash steps (`shell: bash`, Git for Windows) are used only for scripts that need Unix tools. W1's fallback is `.\gradlew.bat` |
| **Line endings** | The ABI check and KGP's `yarn.lock` comparison ignore them. `gradlew` stays LF through U1's `.gitattributes` |
| **Executable bit** | The compile jobs check it first; the failure message names `git update-index --chmod=+x gradlew`. `git ls-files -s gradlew` is verified after the change set is committed (§7.1 item 2) |
| **macOS memory** (3 cores, 7 GB) | U1's `gradle.properties` sets `org.gradle.jvmargs=-Xmx2g -XX:MaxMetaspaceSize=1g -Dfile.encoding=UTF-8`, which the macOS job inherits. Relief: a smaller heap for that job through `GRADLE_OPTS`, or a change to U1's line |
| **Cache key shared by the two Windows jobs** (W2) | Harmless warning at worst; measured on the first `main` run |
| **Cache masking of build-logic tests** | `--no-build-cache` on the TestKit job, `doNotCacheIf` on the heavy tasks (U4), `FROM-CACHE` search (§7.1 item 6). `:build-logic:test` in the `Build` job relies on U4's `doNotCacheIf` too |
| **Node/npm download outage** | A red run caused by an outage is re-run, not "fixed" by a retry loop |
| **Token exposure** | No job holds a write token: the workflow declares `permissions: contents: read`, so the repository default (`write` until U7 lowers it) is irrelevant to it |
| **Major tags move** | Accepted: the actions are GitHub's and Gradle's own, every job holds a read-only token and no secret. Bumping to a new major is a deliberate edit of the workflow (and `JAVA_VERSION` if the JDK level changes) |
| **Gradle 9.9.4 / `setup-gradle` annotation** | `setup-gradle` raises no annotation for the current Gradle and validates the 9.9.4 wrapper JAR checksum. If U1's fallback to 9.7.1 is used (architecture A4), nothing in the workflow changes, but 9.7.1 carries all twelve open Gradle advisories that 9.9.4 fixes |
| **Cross-repository impact** | None; no sibling repository is touched |
| **Breaking changes** | None; first workflow, nothing published |

---

## 10. Version control

- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`. One pull request closing #3.
- **Commit shape (architecture §10.2):** the implementer commits nothing, and no unit is a commit of its own: once U1 to U6 are built
  and their checks pass, the whole change set is committed as one commit; the planning documents of this folder (this plan included)
  follow in a later commit, with the folder's generated board files (`dashboard.html`, `plan.json`, `plan.js`), which no unit writes. The
  pull request is opened and merged by the landing; its description carries the gating record of every unit (§7.1).
- **This unit's part of the change set:** `.github/workflows/ci.yml`; it adds no Gradle file, so it changes nothing the build reads. The
  workflow runs first on the pull request (a `pull_request` run uses the workflow files of the pull request's merge ref), not on a branch
  push (`push` is filtered to `main`). The one check that needs a committed state is `git ls-files -s gradlew` (§7.1 item 2); it runs
  after the change-set commit.
- **No version bump; nothing published.** `gradle.properties` is untouched.
- Deviations are recorded in `final-implementation.md`.

---

## 11. Interfaces with sibling units

**Provides**

- To **U7 `main-protection`:** the three required-check names, exactly `Build (windows-latest)`, `Compile (ubuntu-latest)`,
  `build-logic (TestKit)`, and the name of the job that is not required, `Compile (macos-latest)` (§6.1); the fact that they are created
  by the first pull-request run (so the protection is applied after it, and the repository settings before the merge); the fifth check
  run, `Detect build-relevant changes`, which appears in every run's checks list, is never a required check and is none of the four names;
  the documentation-only skip (§6.4): on a documentation-only pull request the three required checks report success although the jobs are
  skipped.
- To **U6 `repository-docs-and-rules`:** the CI overview, the documentation-only skip (§6.4), the task list, the artifact names, the
  rename rule, the compile-job target-list rule, and what a release relies on, the CI gate on `main` (§5.2, §6.3).

**Expects**

- From **U1:** `gradlew` committed `100755` with LF; `gradle.properties` with a `version=` line; wrapper 9.9.4 with checksum; `.gitattributes`.
- From **U2:** `javadocJars` and `verifyDokkaSourceSets` registered by the conventions; `SpartanBuild.JVM_LEVEL` = 21.
- From **U3:** the root aggregate `:dokkaGeneratePublicationHtml` writing `build/dokka/html/`; `jvmTestClasses` and `jsTestClasses` in
  `graphics-core`, `testClasses` in `graphics-desktop`.
- From **U4:** `:build-logic:check`, `:build-logic:integrationTest`, `:build-logic:e2eTest`, `:build-logic:nonfunctionalTest` runnable from
  the root by those paths; the heavy tasks off `check` and not cached; reading `CI` to share the Gradle user home; reports under
  `build-logic/build/reports/tests/`.

---

## 12. Sequencing and follow-ups

Order of work:

1. After U1, U2, U3, U4a and U4b are built: write `ci.yml`; run §7.1 items 1, 2 and 12. Then U6 is built; each stage leaves the build
   green.
2. The first pull-request run: §7.1 items 3-8, 10; fix forward on the branch (any change to a job name is a change to U7's check list in
   the same step).
3. U7's procedures follow: the repository settings before the merge (U7 §6.2), the protection after it (U7 §6.5).
4. After the merge: the `main` push run's outcomes (items 6-7) are recorded in `final-implementation.md` through U7's proof pull request
   (U7 §6.7); item 9 is observed on the first pull request that changes only documentation.

Follow-ups deliberately left:

- The Linux GL job (G5) and the Phase 3 nightly emulator: new plain jobs with literal names, added to the protection's check list in
  the same step, and to the `needs: changes` / `if:` pair of §6.4.
- Adding each new target's `<target>TestClasses` to the compile jobs, or a `compileAll` lifecycle task in the two library conventions
  (a `build-logic` change) so that the workflow names one task.
- An integration-set assertion in `RepositoryContractTest` that the four job names in `ci.yml` equal the list in `CONTRIBUTING.md` (guards
  rename drift); not in G1.
- Moving the heavy TestKit suites off the pull-request path (for example to the merge or a nightly trigger) if their measured duration
  exceeds about 15 minutes (§7.1 item 4); the required job name stays.
- A test that asserts the content of a Markdown file would need the Markdown rule of §6.4 revisited; none exists in G1.
- Node.js/Yarn caching for the Windows and compile jobs (GeneralTools tracks the same item).
- The first release is G7's `0.1.0` (§5.2); its tag style is settled then.

---

## 13. Considerations

None. Every call this unit touches (action pinning by major tag, administrators included, the TestKit job required on every pull request
that changes code, the documentation-only skip on all four jobs, the `build-logic` suites sharing the runner's Gradle user home, releases
from the merged default branch) is fixed by the architecture.
