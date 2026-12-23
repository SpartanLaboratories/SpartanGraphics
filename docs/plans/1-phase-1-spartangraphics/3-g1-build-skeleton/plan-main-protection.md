# Plan: U7 `main-protection`, the written procedures for the GitHub settings around the G1 merge

- **Covers:** [SpartanLaboratories/SpartanGraphics#3](https://github.com/SpartanLaboratories/SpartanGraphics/issues/3),
  "G1: Build skeleton" (stage 1 of Phase 1,
  [#1](https://github.com/SpartanLaboratories/SpartanGraphics/issues/1), "Phase 1: SpartanGraphics (tracking)").
- **Architecture:** [`architecture.md`](architecture.md), unit **U7 `main-protection`** (§10.1), system **S12 Repository
  governance** (§5), requirement **R15** (§1). Source of the payloads: `research/ci-release-and-branch-protection.md`
  §6.4–§6.7 and F1–F6.
- **Branch:** `feature/3-g1-build-skeleton`, cut from `main` @ `6c71ecb`. This unit changes no source, build or workflow
  file. Its plan document is committed with the change set's documents (architecture §10.2); the procedures below bracket
  the merge of that branch's single pull request.
- **What it plans:** the written procedures that align the repository's merge settings and workflow-token default before
  the G1 merge, protect `main` after it, administrators included, and prove the protection, each write verified by a read
  of GitHub.
- **Status:** applied on 2026-12-23, Procedure 1 before the merge and Procedure 2 after it. The outcomes are in
  [`final-implementation.md`](final-implementation.md) §4.4 and §4.5.
- **Changed after the merge (2026-12-23):** three checks are required, not four. `Compile (macos-latest)` runs on every pull
  request that changes code and does not block it, because GitHub does not always have a macOS machine free. §1, §2 and
  §6.5 to §11 describe three required checks. §6.1 to §6.4 ran before the change and describe all four jobs, as they ran.
- **Target:** the repository state in which `main` accepts changes only through pull requests whose three required CI
  checks pass. No release version is involved (`0.1.0-SNAPSHOT`).

---

## 1. Scope and non-goals

**In scope.** The procedure S12 describes: read the first run's check names, apply two repository-settings writes, merge,
apply classic branch protection, read it back, and prove it with a pull request and a rejected push. Also the text of the
escape hatch and later changes, which U6 documents in `CONTRIBUTING.md`.

**Non-goals.**

- No source or build file, and of the workflow only comments, in the proof pull request. The payload file is scratch,
  outside the repository, and never committed.
- No repository ruleset. Classic branch protection is the one mechanism; the two are not layered.
- No `sha_pinning_required`. With it, "all actions must be pinned to a full-length commit SHA", GitHub's own actions
  included, so every `uses:` line of `ci.yml` (pinned by major tag) would be rejected.
- No auto-merge change: `allow_auto_merge` stays `false`, `allow_update_branch` stays `false`.
- No other workflow, build or documentation change (U1 to U6 own those).
- No change to the organisation's settings or to any sibling repository.
- No required-approval count above 0 (one maintainer; the change for a second maintainer is documented, not applied).
- No exercise of the escape hatch against the live repository.

## 2. Requirements

Restated from R15 (architecture §1) and S12:

1. `main` is protected by classic branch protection with exactly: required status checks `Build (windows-latest)`,
   `Compile (ubuntu-latest)`, `build-logic (TestKit)`, each bound to the GitHub Actions app (`app_id` 15368); `strict: true`;
   a pull request required with 0 approvals and stale-review dismissal; conversations resolved; force pushes and deletion
   blocked; linear history off; **administrators included**.
2. Beside it: merge commits only, head branches deleted on merge, merge-commit title from the pull request's title and
   body from its description, and a read-only default workflow token.
3. Every write is verified by reading GitHub back, and the next step runs only after the read-back shows the written
   value. Reads (`GET`) change nothing.
4. Nothing irreversible precedes a green run: settings follow the G1 pull request's first green run and precede its merge;
   the protection follows the merge and a second green run.
5. The protection is proven once, in a small pull request: it shows the three checks as required and blocks until
   they pass, an administrator merge is refused while they are pending, a direct push of a new commit to `main` is
   rejected, and the pull request merges with a merge commit once the checks are green.

Acceptance: the read-backs of §6 match their expected output, and the proofs P1 to P4 of §6.6 behave as stated.

## 3. Current state

Baseline: `main` @ `6c71ecb`; this issue's research reached `main` through its own documentation pull request #11
(`Refs #3`); `feature/3-g1-build-skeleton` is cut from `6c71ecb`. `main` has since moved to `d90f9e4` (pull request #13),
which rewords roadmap documents only and touches no file of this change. The research's pull-request branch no longer
exists (it was deleted on merge). `main` holds no `.github/` folder and no
`final-implementation.md`.

Read on 2026-11-21 with read-only `gh api` requests as the repository administrator (`permissions.admin: true`):

| Setting | Value today | Source request |
| --- | --- | --- |
| Visibility, default branch | public, `main` | `GET repos/SpartanLaboratories/SpartanGraphics` |
| Branch protection on `main` | none (`404 Branch not protected`) | `GET .../branches/main/protection` |
| Rulesets | none (`0`) | `GET .../rulesets` |
| Merge methods | `allow_merge_commit: true`, `allow_squash_merge: true`, `allow_rebase_merge: true` | repository |
| Branch deletion | `delete_branch_on_merge: false` | repository |
| Merge-commit text | `merge_commit_title: MERGE_MESSAGE`, `merge_commit_message: PR_TITLE` | repository |
| Auto-merge, update branch | `allow_auto_merge: false`, `allow_update_branch: false` | repository |
| Actions | `enabled: true`, `allowed_actions: all`, `sha_pinning_required: false` | `GET .../actions/permissions` |
| Default workflow token | `default_workflow_permissions: write`, `can_approve_pull_request_reviews: false` | `GET .../actions/permissions/workflow` |
| Workflows on the default branch | none (`total_count: 0`) | `GET .../actions/workflows` |
| Branches | `main`, `docs/library-split-plan` | `GET .../branches` |
| Pull requests | three merged: #10 (the roadmap research; merge commit `765bf15`, subject in `MERGE_MESSAGE` form), #11 (this issue's research, `Refs #3`; merge commit `6c71ecb`) and #13 (merge commit `d90f9e4`) | `gh pr list --state all` |

The organisation-level default workflow permission could not be read: `GET orgs/SpartanLaboratories/actions/permissions/workflow`
needs the `admin:org` scope, which the current `gh` login lacks. An organisation policy can restrict a repository's setting
(§9 risk 8).

**Outside-world facts these procedures rest on** (research `ci-release-and-branch-protection.md`, F1 to F6, claims 1 to 14):

- A required-check name is the job's `name`; the workflow's `name:` and the matrix are not part of it. Job names must be
  unique across workflows.
- Workflows skipped by path or branch filtering leave required checks pending; `ci.yml` has no such filter. Its four jobs
  skip themselves, inside the job, on a pull request that changes only documentation; a skipped job reports success, so the
  required checks still report (U5).
- `app_id` 15368 is the GitHub Actions app; omitting `app_id` selects the app that "recently provided" the check, or any
  app if none did.
- A required check "must have completed successfully in the chosen repository during the past seven days".
- Administrators are exempt from classic protection unless `enforce_admins` is set.
- "Require linear history" forbids merge commits.
- The organisation baseline (`SpartanLaboratories/.github`, `CONTRIBUTING.md`, "Branching model", "Pull requests", "Merge
  strategy"): the default branch never receives direct commits; the pull-request title must be a Conventional Commit
  because it becomes the merge-commit subject; only "Create a merge commit" is enabled; the branch is deleted after the
  merge; a second approving review becomes required once a second person is on the repository.
- Every version bump is released automatically from the merged default branch with `publishAndReleaseToMavenCentral`, then
  tagged in the repository's existing style and given a GitHub release from the CHANGELOG. Signing keys and Central Portal
  credentials never enter CI. G1 moves no version and releases nothing; the first release is G7's `0.1.0`, whose tag style is
  settled then (the repository has no tags yet).

## 4. Assumptions

| Assumption | If false |
| --- | --- |
| **A7** (architecture §3). The protection API accepts `checks` with `app_id` and no `contexts`, and accepts an explicit `app_id` for a check that ran in the past seven days | Retry with `"contexts": []` added (the fallback body, §6.5); if `app_id` is rejected, run CI again and re-apply |
| The four checks created by the first pull-request run, and by the `push` run on `main`, are reported by app 15368 and carry exactly the `name:` strings of `ci.yml` | A different app id or a spelling difference found in §6.1.2 is corrected in `ci.yml` (U5) or in the payload before anything is applied |
| An organisation policy does not override the repository's workflow-token default or merge settings | The write is rejected (§9 risk 8); the setting is left as it is and the outcome is recorded |
| The `GET .../branches/main/protection` response carries `required_status_checks.checks[].app_id`, `enforce_admins.enabled`, `required_linear_history.enabled`, `allow_force_pushes.enabled`, `allow_deletions.enabled`, `block_creations.enabled`, `lock_branch.enabled`, `required_conversation_resolution.enabled` and `required_pull_request_reviews.*`, and no `restrictions` key | The projection in §6.5 returns `null` for a missing field; the full response is read instead and compared with the payload field by field |
| None of the writes has been run against this repository: the payloads, the read-back shapes and the refusal messages are from GitHub's documentation and the research's reads | A read-back that differs from the expected value stops the procedure and the stated rollback applies (§5.2); each write carries its fallback and rollback |
| The wording GitHub and `gh` print on a refused `--admin` merge (beyond the refusal) and on the rejected push (beyond `GH006`) is not known | P2 and P3 are judged on the refusal and on the `GH006` line only |
| After the proof pull request opens, its required checks stay pending long enough to run P1 and P2 (it changes comments of `ci.yml`, so its jobs run in full) | P2 cannot be observed on that pull request: the outcome is recorded as not observed, and Procedure 2's read-back (`enforce_admins: true`) stands as the evidence for administrator enforcement |

## 5. Design

### 5.1 Shape of the procedures

Three procedures around the merge, preceded by reads and followed by a recording step. Each procedure names its inputs, the
checks it must pass before it runs, its writes, and after each write a read of GitHub that must show the written value
before the next step.

```mermaid
flowchart TD
  R0[6.1.1 Preconditions and capture<br/>reads]
  R1[6.1.2 First run of the G1 PR<br/>compare the four check names]
  R2[6.1.3 First-run observations<br/>durations, Node.js, FROM-CACHE]
  PB[Procedure 1, write B<br/>merge methods and text<br/>read-back]
  PC[Procedure 1, write C<br/>read-only workflow token<br/>read-back]
  M[6.3 The merge<br/>merge commit, opened and merged by the landing]
  PU[6.4 Push run on main<br/>second green run, starts the seven days]
  P2[Procedure 2<br/>protection PUT, read-back]
  P3[Procedure 3<br/>the proof pull request, P1 to P4]
  RC[6.7 Recording]

  R0 --> R1 --> R2
  R2 -->|any change to the PR| R1
  R2 --> PB --> PC --> M --> PU --> P2 --> P3 --> RC
  P2 -.->|more than 7 days since a green run| PU
  R1 -.->|name differs| U5[amend ci.yml in the PR<br/>U5]
  U5 --> R1
```

Why this order:

- The first run creates the four check names, and the protection's `app_id` resolves against checks that "recently" ran, so
  the names are read before anything is configured, and the protection is applied last.
- B is applied before the merge so that the G1 merge commit already has the baseline's text (`PR_TITLE` subject,
  `PR_BODY` body) and the head branch is deleted by the merge. C is independent of B and of the protection; it goes before
  the merge so the `push` run on `main` is the first run under the read-only token and doubles as its check.
- `main` stays unprotected for exactly the one merge of the G1 pull request. The baseline's "every change through a pull
  request" holds for that merge, and nothing but that merge touches `main` in the window.
- The protection is last because a protected `main` with required checks that have never reported would block every pull
  request, including the one that fixes them.

### 5.2 The verification rule

Every write is followed by a read of GitHub (`gh api ... ` with the `GET` method) that must show the written value before
the next step runs. A read-back that differs stops the procedure and applies the stated rollback of that write. A write
that GitHub rejects stops the procedure too and is handled as its failure table says; no credential other than the current
login is substituted, and a rejected write is not retried with a changed body except by the fallback the procedure states.

### 5.3 Placeholders

| Placeholder | Meaning |
| --- | --- |
| `<pr>` | number of the pull request closing #3 |
| `<sha>` | the pull request's head commit, `gh pr view <pr> --json headRefOid --jq .headRefOid` |
| `<run>` | id of a workflow run, `gh run list --workflow ci.yml --branch <branch> --limit 1 --json databaseId --jq '.[0].databaseId'` |
| `<scratch>` | a directory outside the repository; holds the payload file |
| `<proof>` | number of the proof pull request |

Every command is one line, valid in Git Bash and, where it uses no shell features, in PowerShell. `gh api -F` types the
value (`true` becomes a boolean); `-f` sends a string. All filtering uses `gh`'s built-in `--jq`; no `jq` binary is needed
(none is installed on this machine). `gh` prints object keys in sorted order, which the expected outputs below follow.

## 6. The procedures

### 6.1 Reads before anything

#### 6.1.1 Preconditions and capture (reads)

Precondition: the G1 pull request `<pr>` is open, all of U1 to U6 are in it, and `ci.yml` is in the pull request.

```
gh auth status
gh api repos/SpartanLaboratories/SpartanGraphics --jq '{admin: .permissions.admin, allow_merge_commit, allow_squash_merge, allow_rebase_merge, delete_branch_on_merge, merge_commit_title, merge_commit_message, allow_auto_merge}'
gh api repos/SpartanLaboratories/SpartanGraphics/actions/permissions/workflow
gh api repos/SpartanLaboratories/SpartanGraphics/branches/main --jq '{protected}'
gh api repos/SpartanLaboratories/SpartanGraphics/rulesets --jq 'length'
```

Expected: logged in with the `repo` scope; `admin: true`; the values of §3 (`true, true, true, false, MERGE_MESSAGE,
PR_TITLE, false`); `{"default_workflow_permissions":"write","can_approve_pull_request_reviews":false}`;
`{"protected":false}`; `0`.

If a value differs from §3, a setting changed since the plan: stop, record the difference, and re-derive the rollback
commands of Procedure 1 from the values just read (they restore the captured state).

The captured values go into the gating record, section "Repository settings before".

#### 6.1.2 The first run: compare the four check names (reads)

Precondition: `ci.yml` has run on the pull request's head `<sha>`, and the change detection job and all four required jobs
have finished. The G1 pull request changes build files, so none of the four is skipped.

```
gh api repos/SpartanLaboratories/SpartanGraphics/commits/<sha>/check-runs --jq '[.check_runs[] | {name, app: .app.id, conclusion}] | sort_by(.name)'
```

Expected, exactly, with the spelling, spacing and capitalisation shown (the jobs' `name:` values; every name but
`Detect build-relevant changes` is a required-check name):

```
[{"app":15368,"conclusion":"success","name":"Build (windows-latest)"},
 {"app":15368,"conclusion":"success","name":"Compile (macos-latest)"},
 {"app":15368,"conclusion":"success","name":"Compile (ubuntu-latest)"},
 {"app":15368,"conclusion":"success","name":"Detect build-relevant changes"},
 {"app":15368,"conclusion":"success","name":"build-logic (TestKit)"}]
```

Also read the source of the names and compare them with the payload of Procedure 2 character for character:

```
gh pr checks <pr> --json name,state,workflow
```

and, in the checkout, the job-level `name:` lines of `.github/workflows/ci.yml` (job `name:` keys sit at four-space indent:
`grep -nE '^    name:' .github/workflows/*.yml`). `ci.yml` is the only workflow; no job name appears twice.

Outcomes:

| Observation | Action |
| --- | --- |
| The four names and `app: 15368` match; every conclusion is `success` | proceed to §6.1.3 |
| A name differs by even one character from the payload | do not apply anything. The correct side is `ci.yml` (architecture §6.2: the four names are fixed). `ci.yml` is amended in the pull request (U5); the new push starts the run again at §6.1.2 |
| A check run has another `app` id | stop; the payload's `app_id` cannot be 15368 for it. Record the id; Procedure 2 does not run until it is resolved |
| A job is red | the pull request is not green; fix it in the pull request and return to §6.1.2 on the new head |
| Fewer than the five check runs above, or extra ones | a workflow-level condition, a skipped required job or a duplicate job name exists; stop and fix in the pull request |

The table goes into the gating record, section "First run".

#### 6.1.3 The first run's observations (reads)

These are the observations U5's gating checks also need; they are read once and recorded once (§7.1).

```
gh run view <run> --json jobs --jq '.jobs[] | {name, conclusion, startedAt, completedAt}'
gh run view <run> --json jobs --jq '.jobs[] | {name, id: .databaseId}'
gh run view <run> --job <job-id> --log
```

For each job read:

| Observation | Where | Meaning |
| --- | --- | --- |
| Duration of each of the four jobs | `startedAt` and `completedAt` | A6 (architecture §3): the TestKit job at about 15 minutes or less. The duration is recorded; documentation-only pull requests skip their four jobs from G1 on (U5), so a longer duration costs only the pull requests that change code |
| `kotlinNodeJsSetup` or `kotlinNpmInstall` in the two compile jobs' logs (`... --log \| grep -c kotlinNodeJsSetup`) | log of `Compile (ubuntu-latest)` and `Compile (macos-latest)` | A9: if present it costs seconds and network, not correctness; U5 may narrow the compile task list |
| `FROM-CACHE` on `:build-logic:*` test tasks (`... --log \| grep -E 'build-logic:.*FROM-CACHE'`) | log of `Build (windows-latest)` and `build-logic (TestKit)` | build-cache masking: any such line means a heavy test task was served from the cache and U4's `doNotCacheIf` is not effective; fix before the merge |
| Result of wrapper validation | `Set up Gradle` step of each job | the wrapper jar and the 9.9.4 `distributionSha256Sum` validated by `setup-gradle` |
| The executable-bit step on the compile jobs | the `gradlew` check step | `gradlew` is `100755` in git |
| Whether any deprecation warning appears (none is expected with Dokka 2.3.1, which no longer prints Dokka 2.3.0's `Configuration.setVisible` deprecation) | `Build (windows-latest)` log | A4 |

Any observation that needs a change is a change to the pull request (U4 or U5 owns it). A new push restarts at §6.1.2: the
"first green run" is the run on the exact head that will be merged.

The durations and the three yes/no observations go into the gating record, section "First run".

### 6.2 Procedure 1: repository settings, before the merge

**Inputs:** the two payloads below (write B, write C), and the state captured in §6.1.1 (the rollbacks restore it).

**Checks before it runs:**

- §6.1.2 and §6.1.3 are recorded on the final head: the G1 pull request's first run is green and its four check names equal
  the expected four.
- The pull request's **title is a valid Conventional Commit** and its **description is what should become the merge-commit
  body** (it will, once B is applied: see §9 risk 5).
- The captured values of §6.1.1 equal §3, or the rollbacks were re-derived from them.

**Writes**, in this order, each followed by its read-back before the next.

#### Write B: merge methods, branch deletion, merge-commit text

```
gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics -F allow_merge_commit=true -F allow_squash_merge=false -F allow_rebase_merge=false -F delete_branch_on_merge=true -f merge_commit_title=PR_TITLE -f merge_commit_message=PR_BODY --jq '{allow_merge_commit, allow_squash_merge, allow_rebase_merge, delete_branch_on_merge, merge_commit_title, merge_commit_message}'
```

(`--jq` only trims the repository object that `PATCH` returns; it changes nothing in the request.)

Expected output:

```
{"allow_merge_commit":true,"allow_rebase_merge":false,"allow_squash_merge":false,"delete_branch_on_merge":true,"merge_commit_message":"PR_BODY","merge_commit_title":"PR_TITLE"}
```

Read-back (independent `GET`):

```
gh api repos/SpartanLaboratories/SpartanGraphics --jq '{allow_merge_commit, allow_squash_merge, allow_rebase_merge, delete_branch_on_merge, merge_commit_title, merge_commit_message, allow_auto_merge}'
```

Expected: the object above plus `"allow_auto_merge":false` (unchanged). A differing read-back stops the procedure and applies
the rollback.

If the write fails:

| Failure | Cause and action |
| --- | --- |
| `403` | the login lacks admin on the repository or the `repo` scope: `gh auth refresh -s repo`; no other credential is substituted |
| `422` naming `merge_commit_title`/`merge_commit_message` | the pair must be sent together and `allow_merge_commit` must be `true`; the command above does both. Read the message; no field is dropped silently |
| Any other error | nothing was applied (the request is one transaction); record the response and stop |

Rollback (restores the captured state of §6.1.1):

```
gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics -F allow_squash_merge=true -F allow_rebase_merge=true -F delete_branch_on_merge=false -f merge_commit_title=MERGE_MESSAGE -f merge_commit_message=PR_TITLE
```

#### Write C: read-only default workflow token

Independent of B; applied second. Hardening: every workflow of this repository declares `permissions:` explicitly
(`contents: read` at workflow level), so no workflow depends on the default. The change protects a future workflow that
forgets to declare one.

```
gh api --method PUT repos/SpartanLaboratories/SpartanGraphics/actions/permissions/workflow -f default_workflow_permissions=read -F can_approve_pull_request_reviews=false
```

Expected: no output (`204 No Content`). Read-back:

```
gh api repos/SpartanLaboratories/SpartanGraphics/actions/permissions/workflow
```

Expected: `{"default_workflow_permissions":"read","can_approve_pull_request_reviews":false}`. A differing read-back stops the
procedure and applies the rollback.

If the write fails: `409` or `422` with an organisation-policy message means an organisation setting governs this field:
the setting is left as it is, the organisation's value is recorded if readable, and the procedure completes (it is
hardening, not a precondition of the protection); the unchanged read is the recorded outcome. `403` as for B.

Rollback: `gh api --method PUT repos/SpartanLaboratories/SpartanGraphics/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=false`.

The `push` run on `main` after the merge (§6.4) is the first run under this setting. If a job fails there with a
`Resource not accessible by integration` error, the workflow needs an explicit `permissions:` entry (a U5 follow-up), and
the rollback above is available while it is fixed.

Procedure 1 is complete when both read-backs have matched. Both go into the gating record and `final-implementation.md`.

### 6.3 The merge

The G1 pull request is opened and merged by the landing, with a merge commit, once its four checks are green and
Procedure 1 is verified. No other merge method and no rewrite of the branch takes part.

Preconditions, all read:

```
gh pr view <pr> --json headRefOid,mergeable,mergeStateStatus,title,isDraft,statusCheckRollup
git fetch origin main feature/3-g1-build-skeleton
git merge-base --is-ancestor origin/main origin/feature/3-g1-build-skeleton && echo up-to-date
```

- `headRefOid` equals the `<sha>` of §6.1.2 and §6.1.3; every entry of `statusCheckRollup` for the four jobs is `SUCCESS`.
  A head that differs means the green run is not the run of the head being merged: return to §6.1.2 on the new head.
- `mergeable` is `MERGEABLE`; the pull request is not a draft.
- `up-to-date` is printed. `main` is unprotected, so GitHub does not enforce it; the baseline does. If `main` moved, the
  branch is brought up to date with it and the procedures return to §6.1.2 on the new head.
- The title is a Conventional Commit and the description is the intended merge-commit body.
- Both read-backs of Procedure 1 are as expected.

`delete_branch_on_merge=true` (write B) deletes the head branch; no flag is passed for it.

Expected: the pull request is merged; its merge commit subject is the pull-request title and its body the description.
Read-back:

```
gh pr view <pr> --json state,mergeCommit --jq '{state, merge: .mergeCommit.oid}'
gh api repos/SpartanLaboratories/SpartanGraphics/commits/main --jq '{sha, parents: (.parents | length), subject: (.commit.message | split("\n")[0])}'
gh api repos/SpartanLaboratories/SpartanGraphics/branches/feature%2F3-g1-build-skeleton
```

Expected: `state: MERGED`; the `main` commit has `parents: 2` and the title as `subject`; the last request fails with `404
Branch not found` (the head branch was deleted).

If it fails: `405 Merge commits are not allowed` means B did not stick: re-read the settings (Write B's read-back). Nothing
is half-merged.

### 6.4 The `push` run on `main`: the second green run (reads)

```
gh run list --workflow ci.yml --branch main --event push --limit 1 --json databaseId,conclusion,status,headSha,updatedAt
gh api repos/SpartanLaboratories/SpartanGraphics/commits/main/check-runs --jq '[.check_runs[] | {name, app: .app.id, conclusion}] | sort_by(.name)'
```

Wait until `status` is `completed`. Expected: `conclusion: success`, `headSha` equal to the merge commit of §6.3, and the
same four-entry list as §6.1.2 with `app: 15368`.

This run proves, together: the merged `ci.yml` runs on `push` to `main`, the build passes under the read-only token (write C),
and a green run of each of the four checks exists **now**. Its completion time is noted: the seven-day window of Procedure 2
starts here (the checks of §6.1.2 count too, until they are seven days old).

If it is red: the protection is not applied. A red `push` run is fixed by a normal pull request into the still-unprotected
`main`; the protection waits for the next green run. If the cause is the read-only token (the note under write C), the
workflow is fixed. A re-run to hide flakiness is not a fix: a flaky run is recorded in `final-implementation.md`.

### 6.5 Procedure 2: protection of `main`, after the merge

**Input:** the payload file `<scratch>/protection-main.json`, outside the repository, with exactly this content:

```json
{
  "required_status_checks": {
    "strict": true,
    "checks": [
      { "context": "Build (windows-latest)", "app_id": 15368 },
      { "context": "Compile (ubuntu-latest)", "app_id": 15368 },
      { "context": "build-logic (TestKit)", "app_id": 15368 }
    ]
  },
  "enforce_admins": true,
  "required_pull_request_reviews": {
    "required_approving_review_count": 0,
    "dismiss_stale_reviews": true,
    "require_code_owner_reviews": false,
    "require_last_push_approval": false
  },
  "restrictions": null,
  "required_linear_history": false,
  "allow_force_pushes": false,
  "allow_deletions": false,
  "block_creations": false,
  "required_conversation_resolution": true,
  "lock_branch": false
}
```

**Checks before it runs:**

- §6.4 is green in each of the three required checks, and a green run of each completed no more than **seven days** ago (the
  app binding resolves against checks that ran in that window). If more than seven days passed, re-run first:
  `gh run rerun <run-of-§6.4>` (all jobs), wait for green, and continue. Nothing else is needed.
- The payload file exists, and its three `context` values equal the three required names of §6.1.2 character for character.

Setting by setting:

| Field | Value | Reason |
| --- | --- | --- |
| `checks[].context` | the names of §6.1.2 without `Compile (macos-latest)` | the job `name:` values; no other workflow has a job of those names |
| `checks[].app_id` | 15368 | without it any person with write access could post a commit status of that name and satisfy the rule |
| `strict` | `true` | baseline "Branch must be up to date" |
| `enforce_admins` | `true` | with one maintainer, who is the administrator, an exempt administrator leaves "never receives direct commits" unenforced; the rule must bind the person who pushes |
| `required_approving_review_count` | `0` | one maintainer; the pull request itself is the check. Becomes 1 with a second maintainer (§7.2) |
| `dismiss_stale_reviews` | `true` | any approval a later push invalidates |
| `required_conversation_resolution` | `true` | review threads must be resolved before merging |
| `required_linear_history` | `false` | `true` would forbid merge commits, which the baseline mandates |
| `allow_force_pushes`, `allow_deletions` | `false` | `main` is never rewritten or removed |
| `restrictions`, `block_creations`, `lock_branch` | `null`, `false`, `false` | no push allow-list, no creation block, branch not read-only |

**Write** (idempotent: `PUT` replaces the whole rule, so repeating it is safe):

```
gh api --method PUT repos/SpartanLaboratories/SpartanGraphics/branches/main/protection --input <scratch>/protection-main.json
```

Expected: HTTP 200 and the protection object (full JSON).

**Read-back** (independent `GET`, projected so it can be compared line by line with the table above):

```
gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection --jq '{strict: .required_status_checks.strict, checks: ([.required_status_checks.checks[] | {context, app_id}] | sort_by(.context)), enforce_admins: .enforce_admins.enabled, approvals: .required_pull_request_reviews.required_approving_review_count, dismiss_stale_reviews: .required_pull_request_reviews.dismiss_stale_reviews, code_owner_reviews: .required_pull_request_reviews.require_code_owner_reviews, last_push_approval: .required_pull_request_reviews.require_last_push_approval, conversation_resolution: .required_conversation_resolution.enabled, linear_history: .required_linear_history.enabled, allow_force_pushes: .allow_force_pushes.enabled, allow_deletions: .allow_deletions.enabled, block_creations: .block_creations.enabled, lock_branch: .lock_branch.enabled, restrictions: .restrictions}'
```

Expected: every field of the payload, as:

```
{"allow_deletions":false,"allow_force_pushes":false,"approvals":0,"block_creations":false,
 "checks":[{"app_id":15368,"context":"Build (windows-latest)"},{"app_id":15368,"context":"Compile (ubuntu-latest)"},
           {"app_id":15368,"context":"build-logic (TestKit)"}],
 "code_owner_reviews":false,"conversation_resolution":true,"dismiss_stale_reviews":true,"enforce_admins":true,
 "last_push_approval":false,"linear_history":false,"lock_branch":false,"restrictions":null,"strict":true}
```

(Printed on one line by `gh`; wrapped here.) Any difference from this object, above all in `enforce_admins`, `strict`, an
`app_id` of `null`, or a missing or extra check, stops the procedure. Its rollback is: re-apply the write once after the
cause is fixed; if the read-back differs a second time, remove the protection (rollback below) and record the response.
Procedure 3 does not run on a protection that did not read back as expected.

**If the write fails:**

| Response | Cause and action |
| --- | --- |
| `422` complaining that `contexts` is required (the OpenAPI schema lists it beside `strict`; go-github says only one of `contexts`/`checks` may be populated) | **fallback body**: add `"contexts": []` to `required_status_checks` in the payload file and apply the same write. Read the full response: the three checks must still appear in `checks`; the read-back above follows as usual |
| `422` rejecting an `app_id` | a check did not report in the past seven days: re-run (the re-run of the checks above) and apply again. As a last resort, with a recorded reason, `app_id` may be omitted (the API then resolves the recent app); the read-back must still show 15368 |
| `403` | admin or scope missing (as for B) |
| `404` | wrong repository or branch: the `main` branch must exist; check the request URL |

**Rollback** (removes the protection entirely): `gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection`.

The payload file is deleted afterwards (`<scratch>` is outside the repository; nothing is committed).

### 6.6 Procedure 3: the proof

**Inputs:** Procedure 2's read-back; the proof pull request `<proof>`.

The **proof pull request** is a small pull request with `Refs #3` that closes nothing: documents, and comments of `ci.yml`.
It is opened from a branch off the updated `main`, named by the baseline's `docs/<slug>` prefix. Its change records the
protection as applied in the issue folder's `final-implementation.md`: the merge read-back of §6.3, the `push` run of §6.4,
Procedure 2's read-back (and the fallback body, if one was used), and, once observed, the outcomes of P1 to P3. It also
brings the documents and the comments of `ci.yml` to three required checks; the rest of the as-built reconciliation of the
documents landed with the G1 pull request. The comments of `ci.yml` count as a change of code, so its jobs run in full and P1
and P2 have minutes.

**Checks before it runs:** Procedure 2's read-back showed every field of the payload; the proof pull request changes
documents and comments only, and its three required checks are pending.

**P1. The pull request shows the three checks as required and blocks until they pass.** Right after the pull request is
opened, while the jobs run:

```
gh pr checks <proof> --required
gh pr view <proof> --json mergeStateStatus,mergeable --jq '{mergeStateStatus, mergeable}'
```

Expected: `--required` lists exactly the three names of §6.5; `mergeStateStatus` is `BLOCKED`. In the web merge box each of
the three reads "Required", and `Compile (macos-latest)` does not.

**P2. An administrator merge is refused while the checks are pending.** While the checks of P1 are still pending:

```
gh pr merge <proof> --merge --admin
```

Expected: refused (the base-branch policy prohibits the merge; the exact wording is GitHub's). Read after it:
`gh pr view <proof> --json state --jq .state` prints `OPEN`. This is the proof that administrators are included. If the
command **succeeds**, `enforce_admins` is not in effect: the proof pull request merged without its checks. The outcome is
recorded, Procedure 2's read-back is repeated and the write re-applied; the harm is one trivial documentation change on
`main`.

**P3. A direct push of a new commit to `main` is rejected.** From a checkout of the proof pull request's branch, with the
head of `main` read first (`gh api repos/SpartanLaboratories/SpartanGraphics/commits/main --jq .sha`); it does not matter
whether the checks of P1 are still pending:

```
git push origin HEAD:main
```

Expected: rejected, with output containing `GH006: Protected branch update failed for refs/heads/main` (and a line that
changes must be made through a pull request). `HEAD` is the proof commit; nothing reaches `main`: the head of `main` read
afterwards equals the one read before. If the push is **accepted**, the protection is not binding: the proof commit is now
on `main` (force pushes are blocked, so it cannot be removed; it is a documentation change), the failure is recorded and
Procedure 2's read-back is repeated.

**Record.** The outcomes of P1 to P3 (the `GH006` line verbatim) are added to the proof pull request's change to
`final-implementation.md`; the new push restarts its checks.

**P4. The happy path.** The proof pull request merges with a merge commit once its three required checks are green. This is
the first merge under the protection and shows that a green pull request is mergeable by the administrator. If `main` moved
first, `strict` requires an update: `gh pr update-branch <proof> --rebase`, then wait for green. P4's outcome is the merge
itself, read afterwards from `main` (`GET commits/main`: two parents, the proof pull request's title as subject); it is not
written into the file, because the file is part of what merges.

The proof deliberately does not exercise force-push blocking, deletion blocking or conversation resolution: they are read
back in Procedure 2 and are not repeated, because testing them is destructive or needs a second account.

### 6.7 Recording

| Where | What |
| --- | --- |
| The G1 pull request's description (the gating record) | §6.1.1 captured values; §6.1.2 table; §6.1.3 durations and observations; Procedure 1's two read-backs |
| `final-implementation.md` in the G1 pull request | the same reads and read-backs, and every deviation from these procedures with its reasoning |
| `final-implementation.md` through the proof pull request | the merge read-back (§6.3), the `push` run result (§6.4), Procedure 2's read-back and any fallback body used, the outcomes of P1 to P3 (the `GH006` line verbatim); P4's outcome is read from `main`'s history |

Nothing is added to the merged G1 pull request: its description is the merge-commit body.

## 7. Seams

### 7.1 From U5 `ci-and-release` (this unit consumes)

- **The four job names, character for character**, as the `name:` of the four jobs of `ci.yml` (architecture S10):
  `Build (windows-latest)`, `Compile (ubuntu-latest)`, `Compile (macos-latest)`, `build-logic (TestKit)`. This plan's payload
  and read-back repeat all but the macOS one; if U5 changes a name before the merge, the payload of Procedure 2 and the
  expected outputs of §6.1.2, §6.4 and §6.5 change in the same change set.
- **No workflow-level `paths:` or `branches:` filter on `pull_request`**, so all four jobs report on every pull request
  (otherwise a required check stays pending, architecture §8.3 "Later CI jobs"). The documentation-only skip is inside the
  jobs: a skipped job reports success, so a documentation-only pull request still shows its required checks
  reporting; a failed or cancelled change detection never skips a job.
- **`ci.yml` is the only workflow**, so no other workflow's job name can equal a CI name.
- **`ci.yml` triggers**: `pull_request`, `push` to `main` (the second green run), `workflow_dispatch` (satisfies no required
  check; used for nothing here).
- **First-run observations shared with U5's gating checks** (§6.1.3): per-job durations (A6, TestKit about 15 minutes),
  Node.js and Yarn in the compile jobs (A9), `FROM-CACHE` on `:build-logic:*` test tasks, wrapper validation, the
  executable-bit step. U5's plan owns the pass criteria and the fix when one fails; this unit owns the reading procedure and
  records the values once, in the gating record. U5's gating outcome table is the same table.

### 7.2 To U6 `repository-docs-and-rules` (this unit provides)

`CONTRIBUTING.md`, section "CI and branch protection", documents the branch protection, using the commands below verbatim
(with `<owner/repo>` written out as `SpartanLaboratories/SpartanGraphics`). The commands are the ones of
`ci-release-and-branch-protection.md` §6.4.3, with the rename procedure refined to avoid a deadlock:

| Situation | What the document says |
| --- | --- |
| What is protected | `main` is protected by classic branch protection: three required checks (all jobs but `Compile (macos-latest)`, with the reason), up to date with `main`, a pull request with 0 approvals and conversation resolution, no force push or deletion, merge commits only, **administrators included** |
| Escape hatch (a required check cannot pass: runner outage, a name that no longer reports) | Input: the pull request number `<pr>`. `gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins`, read back `gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins --jq .enabled` (`false`); merge the pull request as administrator (`gh pr merge <pr> --merge --admin`, or "Merge without waiting for requirements"); then restore at once: `gh api --method POST repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/enforce_admins`, read back the same `GET` (`true`). Note the override in the pull request. Prefer fixing the check |
| A second maintainer joins | `gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_pull_request_reviews -F required_approving_review_count=1 -F dismiss_stale_reviews=true` (the baseline requires the second approval at that point), read back `gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_pull_request_reviews --jq .required_approving_review_count` (`1`) |
| A required job is renamed or added | Input: the full new set of required job names. The job's first run on its pull request creates the new name. In that pull request, after that run and before the merge, replace the list (the new set, the old name removed, a new job added): `gh api --method PATCH repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --input <file>` with a body `{"strict": true, "checks": [{"context": "<name>", "app_id": 15368}, ...]}` listing all required names; read back `gh api repos/SpartanLaboratories/SpartanGraphics/branches/main/protection/required_status_checks --jq '[.checks[].context]'` (exactly the new set). Merge afterwards. Do this in the same step as the workflow change: a stale name stays "Expected" and blocks every pull request |
| Remove the protection entirely | `gh api --method DELETE repos/SpartanLaboratories/SpartanGraphics/branches/main/protection` |
| The seven-day rule | A required check must have completed successfully in the repository within the past seven days when it is added to the list; re-run CI first if it has not |
| Not to set | "Require linear history" (forbids merge commits), SHA-pinning enforcement (rejects the actions pinned by major tag) |

The merge settings and the token default are documented as one sentence each (merge commits only and branches deleted on
merge; the default workflow token is read-only and workflows declare `permissions:` explicitly). The document links to the
organisation's baseline and does not restate it.

### 7.3 With other units

U1 to U4: none. U1's `gradlew` mode `100755` is read through the green `Compile (ubuntu-latest)` run, not checked
separately.

The landing opens and merges the G1 pull request (architecture §10.2): Procedure 1 completes between the pull request's
first green run and its merge, and the merge waits for it. The pull request's description, which becomes the merge-commit
body, is the gating record of every unit.

## 8. File-by-file changes

No source, build, workflow or test file changes. The artifacts are:

- `<scratch>/protection-main.json`: scratch, outside the repository, deleted after Procedure 2.
- The recorded outcomes of §6.7: the G1 pull request's description (the gating record), and lines of the issue folder's
  `final-implementation.md`, in the G1 pull request and, for the post-merge outcomes, in the proof pull request.

Logging events: the procedures log by recording. Each write's output (or its absence) and each read-back is recorded with a
timestamp, in the places of §6.7, at these events: first-run comparison, write B applied and read back, write C applied and
read back, merge, second green run, protection applied, protection read back, each proof, each fallback used, each failure.

## 9. Risks and edge cases

1. **A7: the protection API rejects the body.** Two sub-cases: `checks` without `contexts` (fallback body `"contexts": []`,
   §6.5), and an explicit `app_id` for a check that did not report recently (re-run, §6.5; the order of operations
   already puts the application after two green runs). The `PUT` is atomic and idempotent, so a rejected request leaves no
   partial rule.
2. **A renamed or added job leaving a required check pending.** A renamed job reports a new name; the old name stays
   "Expected" and, with administrators included, even the maintainer cannot merge. The rule: change the check list in the
   same step as the workflow (§7.2 "A required job is renamed or added"). A list entry for a name that has never run is the
   same deadlock. The fallback is the escape hatch.
3. **Administrator enforcement blocking an emergency** (a runner outage, a check that cannot pass). For `macos-latest` it
   happened before the protection existed, which is why that check is not required. The cost is accepted; the recovery is two
   API calls (§7.2 "Escape hatch"), and the open window is the time between `DELETE` and `POST`. The escape hatch is not
   exercised against the live repository.
4. **The seven-day rule.** The rule concerns the moment a check is chosen as required: it must have completed successfully in
   the repository within seven days. Between the first green run and the application of the protection fewer than seven days
   must pass; the `push` run (§6.4) restarts the clock. If the application slips, the checks are re-run first (§6.5). After
   the protection exists the rule does not matter for ordinary pull requests, because every pull request runs the four jobs
   itself.
5. **PR description becomes the merge-commit body.** With `merge_commit_message=PR_BODY` the G1 pull request's description,
   which carries the gating record, is the merge-commit body. This is intended (and it carries `Closes #3`); a long body is
   the cost. Post-merge outcomes are recorded in `final-implementation.md` through the proof pull request, so they do not
   diverge from the commit.
6. **Documentation pull requests and the required checks.** `ci.yml` has no path filter (a filtered workflow leaves required
   checks pending). Instead each of its four jobs skips itself, inside the job, on a pull request that changes only
   documentation, and a skipped job reports success, so every later documentation pull request still shows the three required
   checks. Any other change runs all four jobs. On a documentation-only pull request the checks are pending for seconds; the
   proof pull request also changes comments of `ci.yml`, so P1 and P2 have minutes (§4, last row).
7. **Earlier pull requests ran before any setting.** The research reached `main` through its own documentation pull request
   #11 (`Refs #3`), merged while `main` was unprotected, no `ci.yml` existed, and none of B, C or the protection applied; its
   branch was deleted on merge. The G1 pull request carries no research commits, and every
   write here keeps its place.
8. **An organisation policy overriding the repository.** The organisation's default workflow permission could not be read
   (needs `admin:org`). If it is read-only and the repository was `write`, a repository setting cannot exceed it; write C
   lowers, so it is accepted. If an organisation policy forbids the lowering or a merge setting, the response says so; the
   setting is left and the outcome recorded.
9. **The release flow under protection.** Every version bump is released automatically from the merged default branch with
   `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the
   CHANGELOG. Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases nothing; the first
   release is G7's `0.1.0`, whose tag style is settled then (the repository has no tags yet). A tag is not a branch update,
   which classic branch protection governs, and the flow starts after the pull request that sets the version has merged.
10. **`strict: true` and a moving `main`.** A pull request must be up to date with `main` before merging; the baseline's
    "Update with rebase" is `gh pr update-branch <pr> --rebase` or the web control. Each update restarts the four jobs.
11. **The proof leaves a trace.** P3 on a failed protection would land a documentation commit on `main`, and P2 on a failed
    enforcement would merge the proof pull request early. Both are limited to a trivial change because the proof pull request
    changes documents and comments only.
12. **Cross-repository impact:** none. No sibling repository is changed or read for this unit, and no setting outside
    `SpartanLaboratories/SpartanGraphics` is touched.
13. **Breaking changes:** none; no consumer exists and nothing is published.
14. **Concurrency:** the procedures assume no other pull request is merged to `main` between §6.3 and Procedure 2. If one
    is, its `push` run is simply another green run of the same checks; the head is re-read before Procedure 2.

## 10. Documentation impact

Documentation levels (R-11): this unit touches level 3 only.

- **Levels 1 and 2:** nothing. No KDoc, no line comment and no Dokka output change (the unit has no file of that kind).
- **Level 3:** `CONTRIBUTING.md`'s "CI and branch protection" text (U6) and the issue folder's `final-implementation.md`.
  - `CONTRIBUTING.md` must say, and only this (§7.2): that `main` is protected and how; the job names, which of them are
    required checks, and that renaming or adding a required job is a change to the protection's check list in the same step;
    the escape hatch (remove and restore admin enforcement); the one-approval change for a second maintainer; replacing the
    check list; removing the protection; the seven-day rule; that linear history and SHA-pinning enforcement stay off and
    why; that merge commits are the only method, branches are deleted on merge and the default workflow token is read-only.
  - `final-implementation.md` receives the recorded outcomes of §6.7 and every deviation from these procedures with its
    reasoning, appended when it happens. Deviations are recorded in `final-implementation.md`.
  - README: the root `README.md` is not changed by this unit (no command, module, dependency or build step changes); the
    CHANGELOG has no entry from it (no user-visible change). The sentence in `CONTRIBUTING.md` is the only user-facing
    statement.
  - Architecture: none. The procedures realise S12 and R15 as written. The issue folder's `consequences.md` (follow-ups and
    blast radius) is updated with any fallback used.
- **Level 4:** none.

## 11. Test plan

The settings are GitHub state, not code in this repository; they cannot be unit-tested, nor exercised in a dry run (a
ruleset's `evaluate` mode is Enterprise-only, and the organisation is on the Free plan).

| Set | Package / path | Coverage |
| --- | --- | --- |
| **The gating set (process)** | none; the checks are in the procedures, outcomes recorded as stated | See the table below |
| component | none | no code is written |
| integration | none | no code is written; the contract between the job names and the protection is checked at runtime by the read-backs, not by a test |
| deterministic | none | no pure function is written |
| e2e | none | the proof of Procedure 3 is the end-to-end check, as a gating manual check |
| nonfunctional | none | nothing scales or performs; run durations are observed in §6.1.3 |
| **uat** | none | the uat set covers systems a downstream developer sees directly; a repository setting is not one. G1 has none |

**Gating checks** (the repository's definition of the gating set: the pre-commit run plus each plan's manual checks,
outcomes recorded in the gating record, or, for the procedures after the merge, in `final-implementation.md` through the
proof pull request):

| # | Check | Command (section) | Expected | Recorded in |
| --- | --- | --- | --- | --- |
| U7-1 | The four check names and their app | `check-runs` on `<sha>` (§6.1.2) | the four names exactly; `app` 15368; all `success` | the gating record |
| U7-2 | Job names against `ci.yml` | grep, `gh pr checks` (§6.1.2) | equal to the payload; no duplicate across workflows | the gating record |
| U7-3 | First-run observations | `gh run view` (§6.1.3) | durations; Node.js presence; no `FROM-CACHE` on `:build-logic:*`; wrapper validated | the gating record |
| U7-4 | Write B took effect | `GET` repository (§6.2) | `merge_commit` only, branch deletion on, `PR_TITLE`/`PR_BODY` | the gating record |
| U7-5 | Write C took effect | `GET` workflow permissions (§6.2) | `read`, `can_approve_pull_request_reviews:false` | the gating record |
| U7-6 | The merge used the baseline's shape | `GET commits/main`, branch `404` (§6.3) | two parents; subject = PR title; head branch deleted | `final-implementation.md` through the proof pull request |
| U7-7 | The second green run | `gh run list`, `check-runs` on `main` (§6.4) | each required check `success`; four names; `app` 15368 | `final-implementation.md` through the proof pull request |
| U7-8 | The protection as applied | projected `GET` (§6.5) | the object of §6.5, with `enforce_admins:true`, `strict:true`, three checks bound to 15368 | `final-implementation.md` through the proof pull request |
| U7-9 | P1: required checks block a pull request | `gh pr checks --required`, `mergeStateStatus` (§6.6) | three required names; `BLOCKED` while pending | `final-implementation.md` through the proof pull request |
| U7-10 | P2: administrators are included | `gh pr merge --admin` (§6.6) | refused; the pull request stays `OPEN` | `final-implementation.md` through the proof pull request |
| U7-11 | P3: a direct push is rejected | `git push origin HEAD:main` (§6.6) | `GH006: Protected branch update failed`; head of `main` unchanged | `final-implementation.md` through the proof pull request |
| U7-12 | P4: a green pull request merges | the proof pull request's merge (§6.6) | merged with a merge commit | read from `main`'s history |

**What cannot be automated:** all of it. The settings live in GitHub; there is no sandbox for the protection API, and a
rehearsal repository would test the API, not this repository's state. A scheduled automatic comparison of the live protection
with the payload is possible later (`gh api` in a workflow needs an administrator-scoped token, which this repository
deliberately has no secret for) and is not planned.

## 12. Version control

The implementer commits nothing, and no unit is a commit of its own (architecture §10.2): once U1 to U6 are built and their
checks pass, the whole change set is committed as one commit, and the planning documents of this folder, this plan included,
follow in a later commit with the folder's generated board files (`dashboard.html`, `plan.json`, `plan.js`), which no unit
writes.

- The procedures create no commit and no branch. They bracket the merge of the single pull request that closes #3: Procedure 1
  before it, Procedure 2 after it.
- The pull request is opened and merged by the landing, with a merge commit.
- The proof pull request (§6.6) is the only change after the merge: a small pull request of documents and comments, with
  `Refs #3`, that closes nothing.
- No version bump; nothing is published.
- Deviations are recorded in `final-implementation.md`.

## 13. Sequencing and follow-ups

- **Order:** U1 to U6 are built in order and the change set is committed; this unit starts when `ci.yml` has run on the
  final head of the G1 pull request and ends with the proof pull request merged. It is the 7th unit (architecture §10.1).
- **After the first green run only:** B and C. **After the merge and a second green run only:** the protection.
- **Follow-ups, not in this unit:**
  - When a stage adds a CI job (the Linux GL job of G5, the nightly emulator of Phase 3), the job is added to the protection's
    check list in the same step (§7.2).
  - When GitHub has macOS machines reliably again, `Compile (macos-latest)` can become a required check with the same write.
  - When a second maintainer joins: the one-approval `PATCH` (§7.2) and a reconsideration of `enforce_admins`.
  - A `compileAll` lifecycle task that would let the compile jobs name one task (research §6.10, optional) would not change the
    check names.

## 14. Considerations

None for this unit. Every call in it is determinate: the mechanism (classic protection), the payload, administrators
included, the two repository-settings writes and the two excluded ones, the order, and the proof.
