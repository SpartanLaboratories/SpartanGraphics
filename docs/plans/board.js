/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanGraphics",
  "generated": "2026-12-25T17:28:54Z",
  "asOf": "2026-12-25",
  "tree": {
    "ref": "docs/issue-22-split-game-client",
    "sha": "209dc49"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
  },
  "systems": [
    {
      "slug": "build-definition",
      "name": "build-definition",
      "slot": 1,
      "top": "build-definition",
      "status": "built",
      "board": "docs/dashboards/build-definition/index.html"
    },
    {
      "slug": "documentation-pipeline",
      "name": "documentation-pipeline",
      "slot": 4,
      "top": "documentation-pipeline",
      "status": "built",
      "board": "docs/dashboards/documentation-pipeline/index.html"
    },
    {
      "slug": "ci-workflow",
      "name": "ci-workflow",
      "slot": 9,
      "top": "ci-workflow",
      "status": "built",
      "board": "docs/dashboards/ci-workflow/index.html"
    }
  ],
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "Phase 1: SpartanGraphics (tracking)",
      "board": null
    },
    {
      "key": "22",
      "issue": 22,
      "title": "Roadmap: split the game client into SpartanGraphics, SpartanUI and MyGameClient",
      "board": "22-split-game-client/dashboard.html"
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 3,
      "title": "G1: Build skeleton",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-10-20",
      "parent": 1,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 34,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 9,
          "state": "OPEN",
          "hold": "enables"
        },
        {
          "issue": 4,
          "state": "OPEN",
          "hold": "enables"
        }
      ],
      "board": "1-phase-1-spartangraphics/3-g1-build-skeleton/dashboard.html",
      "folder": "1-phase-1-spartangraphics/3-g1-build-skeleton/",
      "branch": null,
      "system": "build-definition",
      "step": "landed",
      "detail": "Landed in PR #14.",
      "since": "2026-12-23T13:50:55Z",
      "updated": "2026-12-23T13:50:55Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T02:57:29Z",
          "findings": {
            "documentation": 0,
            "test": 15,
            "code": 2
          },
          "severity": {
            "minor": 1,
            "other": 16
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-phase-1-spartangraphics/3-g1-build-skeleton/ca070e8d/tests/index.html",
          "note": "97 of 97 tests pass and the built files match the plan. Of the 15 test findings, seven are to fix first: nothing proves `check` runs the BOM and Dokka guards, the heavy test tasks pass when they select no test, the JDK 21 toolchain test cannot fail on CI, parts of the published shape (the sources jars, the desktop javadoc jar, the logging libraries' scope) go unasserted, and three guard branches are untested; eight are low, to fix or accept. The 2 code findings: `VerifyBomCoverage` strips block comments before line comments, so a `/*` inside a `//` comment can let a module missing from the BOM pass, and the as-built record says the Yarn lock is written with LF where it is CRLF (minor)."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T15:24:53Z",
          "findings": {
            "documentation": 0,
            "test": 3,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-phase-1-spartangraphics/3-g1-build-skeleton/949b5d33/tests/index.html",
          "note": "106 of 106 tests pass, the code check finds nothing, and every finding of Quality Review 1 is fixed or recorded as a known gap. The 3 test findings, all in the build-logic tests: `CompositeConsumerFloorTest`'s stdlib floor check also passes when a later 2.2 patch overrides `kotlin-stdlib:2.2.0`; two of the three cases the comment pattern of `VerifyBomCoverage` promises (a line comment opener inside a block comment, and a URL in a string) have no test; and the repair advice of two of its messages goes unasserted. The fixes change test code only."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-22",
          "at": "2026-12-22T16:16:05Z",
          "findings": {
            "documentation": 0,
            "test": 8,
            "code": 0
          },
          "severity": {
            "minor": 4,
            "other": 4
          },
          "report": "build/reports/tests/index.html",
          "reportCopy": "1-phase-1-spartangraphics/3-g1-build-skeleton/dda89436/tests/index.html",
          "note": "108 of 108 tests pass, the code check finds nothing, and the three findings of Quality Review 2 are fixed. The 8 test findings, all in the build-logic tests, are new: one medium, `TestSetFilterTest` does not check that its JUnit 5 probe of `graphics-core` ran, so a lost JUnit Platform setting would go unnoticed on CI; seven low, each an assertion looser than what it stands for: the Kotlin 2.1.20 consumer reads no library class, and parts of the BOM coverage contract, the javadoc jar's source task, a single configuration cache problem, the `.gitignore` exceptions, one form of project rename and the cause of two exceptions go unasserted. This was the last review pass: what becomes of the eight waits on you.",
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 14,
        "merge": "15d77ee66e4487c54fd925a19132aad865ab1485",
        "version": null,
        "date": "2026-12-23"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "build-definition",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-14T07:47:38Z",
            "to": "2026-11-14T07:57:59Z",
            "ms": 621000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-22T02:16:28Z",
            "to": "2026-11-22T02:44:20Z",
            "ms": 1672000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-22T03:03:15Z",
            "to": "2026-11-22T03:43:57Z",
            "ms": 2442000
          },
          {
            "step": "plan",
            "label": "Plan · visit 4",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-22T03:45:26Z",
            "to": "2026-11-22T03:52:08Z",
            "ms": 402000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-22T03:52:08Z",
            "to": "2026-11-22T03:56:24Z",
            "ms": 256000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-11-22T03:56:24Z",
            "to": "2026-11-22T04:25:04Z",
            "ms": 1720000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-11-22T22:52:57Z",
            "to": "2026-11-22T23:09:41Z",
            "ms": 1004000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 3",
            "family": "build",
            "shade": 100,
            "from": "2026-11-23T00:41:12Z",
            "to": "2026-11-23T02:21:54Z",
            "ms": 6042000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 4",
            "family": "build",
            "shade": 100,
            "from": "2026-12-22T02:15:03Z",
            "to": "2026-12-22T02:22:38Z",
            "ms": 455000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T02:22:38Z",
            "to": "2026-12-22T02:57:29Z",
            "ms": 2091000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T02:57:29Z",
            "to": "2026-12-22T05:14:32Z",
            "ms": 8223000
          },
          {
            "step": "remediation",
            "label": "Resolution · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T14:35:41Z",
            "to": "2026-12-22T14:58:45Z",
            "ms": 1384000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T14:58:45Z",
            "to": "2026-12-22T15:24:53Z",
            "ms": 1568000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T15:24:53Z",
            "to": "2026-12-22T15:33:25Z",
            "ms": 512000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-22T15:33:25Z",
            "to": "2026-12-22T16:16:05Z",
            "ms": 2560000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 1",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T16:16:05Z",
            "to": "2026-12-22T16:16:36Z",
            "ms": 31000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3 · visit 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T16:18:45Z",
            "to": "2026-12-22T16:56:58Z",
            "ms": 2293000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T16:56:58Z",
            "to": "2026-12-22T19:48:13Z",
            "ms": 10275000
          },
          {
            "step": "landing",
            "label": "Landing · visit 1",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-22T19:48:13Z",
            "to": "2026-12-22T19:48:27Z",
            "ms": 14000
          },
          {
            "step": "merge",
            "label": "Merge · visit 1",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-22T19:48:27Z",
            "to": "2026-12-23T02:04:46Z",
            "ms": 22579000
          },
          {
            "step": "landing",
            "label": "Landing · visit 2",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-23T02:04:46Z",
            "to": "2026-12-23T02:25:36Z",
            "ms": 1250000
          },
          {
            "step": "merge",
            "label": "Merge · visit 2",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-23T02:25:36Z",
            "to": "2026-12-23T13:35:25Z",
            "ms": 40189000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-23T13:35:25Z",
            "to": "2026-12-23T13:50:55Z",
            "ms": 930000
          }
        ],
        "activeMs": 108513000,
        "untimed": 3,
        "rows": 7,
        "asBuilt": {
          "deviated": 2,
          "amended": 4,
          "as-planned": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-22T02:57:29Z",
            "findings": {
              "documentation": 0,
              "test": 15,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-22T15:24:53Z",
            "findings": {
              "documentation": 0,
              "test": 3,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-22T16:16:05Z",
            "findings": {
              "documentation": 0,
              "test": 8,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": null,
        "merged": "2026-12-23T02:24:46Z"
      },
      "group": "1",
      "order": 1
    },
    {
      "issue": 22,
      "title": "Roadmap: split the game client into SpartanGraphics, SpartanUI and MyGameClient",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "spans": "repositories",
      "waitsOn": [],
      "blocks": [],
      "board": "22-split-game-client/dashboard.html",
      "folder": "22-split-game-client/",
      "branch": null,
      "system": null,
      "step": "interview",
      "detail": "One roadmap for the whole split of the game client, across the repositories it touches: which open issues it takes in, what is still to be filed, and what waits for what.",
      "since": "2026-12-25T17:28:03Z",
      "updated": "2026-12-25T17:28:03Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
      "fixOf": null,
      "landed": null,
      "reconciliation": null,
      "active": false,
      "chain": {
        "total": 0,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": true,
        "done": false,
        "current": [],
        "next": null,
        "units": []
      },
      "systemName": "",
      "run": null,
      "group": "22",
      "order": 0
    },
    {
      "issue": 12,
      "title": "Adopt the organization's Dokka and project site standard",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "12-dokka-and-project-site/dashboard.html",
      "folder": "12-dokka-and-project-site/",
      "branch": null,
      "system": "documentation-pipeline",
      "step": "landed",
      "detail": "Landed in PR #17.",
      "since": "2026-12-24T14:43:49Z",
      "updated": "2026-12-24T14:43:49Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T02:38:59Z",
          "findings": {
            "test": 5,
            "code": 1
          },
          "severity": {
            "minor": 4,
            "other": 2
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "12-dokka-and-project-site/ca070e8d/tests/index.html",
          "note": "33 of 33 tests pass in the four classes that exercise the change, and no defect was found in the site, the assembly script, the workflows or the theme. The 5 test findings are about what the new tests would miss: `PagesWorkflowTest` does not see a deploy permission written in quotes (`pages: \"write\"`), it accepts the deploy job's condition at any depth of the job, a step's included, and several of the link and page rules have no negative control. The 1 code finding: a comment in `ci.yml` calls its runs on `main` the only place the Gradle cache is written, which `pages.yml` now does too."
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T03:14:40Z",
          "findings": {
            "test": 4,
            "code": 2
          },
          "severity": {
            "minor": 5,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "reportCopy": "12-dokka-and-project-site/949b5d33/tests/index.html",
          "note": "The six findings of the first review are closed: 36 of 36 tests pass in the four classes that exercise the change, and no defect was found in the site, the assembly script, the workflows or the theme. The 6 findings come to four things, as the 2 code findings are also among the 4 test findings. More than minor: `PagesWorkflowTest` has no negative control for where the deploy job ends. Minor: a second comment in `ci.yml` still calls its run the only writer of the Gradle cache; a comment in `pages.yml` says the site is assembled on every pull request, though one that changes only documentation skips it; and the as-built record says that every rule but one has a control."
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-12-24",
          "at": "2026-12-24T03:35:54Z",
          "findings": {
            "test": 2,
            "code": 0
          },
          "severity": {
            "minor": 2,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "12-dokka-and-project-site/dda89436/tests/index.html",
          "note": "The four points of the second review are closed: 36 of 36 tests pass in the four classes that exercise the change, the code has no findings, and no defect was found in behaviour. The 2 test findings are wording, both minor. In `ProjectSitePagesTest`, a test name and its KDoc promise a name for every image, where the rule rightly asks for an `alt` attribute, which may be empty. In `PagesWorkflowTest`, the KDoc says that no YAML parser is on the test classpath, where Gradle's own API jar holds an internal one.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 17,
        "merge": "54c1f627f9c7eb3c45f330145f63ed43daa189f1",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "documentation-pipeline",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-24T00:24:00Z",
            "to": "2026-12-24T00:39:59Z",
            "ms": 959000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-24T01:02:25Z",
            "to": "2026-12-24T01:09:54Z",
            "ms": 449000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-24T01:09:54Z",
            "to": "2026-12-24T01:09:54Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-24T01:09:54Z",
            "to": "2026-12-24T01:57:07Z",
            "ms": 2833000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-24T01:57:07Z",
            "to": "2026-12-24T01:58:27Z",
            "ms": 80000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-24T01:58:27Z",
            "to": "2026-12-24T02:17:19Z",
            "ms": 1132000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T02:17:19Z",
            "to": "2026-12-24T02:38:59Z",
            "ms": 1300000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T02:38:59Z",
            "to": "2026-12-24T02:52:06Z",
            "ms": 787000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T02:52:06Z",
            "to": "2026-12-24T03:14:40Z",
            "ms": 1354000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T03:14:40Z",
            "to": "2026-12-24T03:17:42Z",
            "ms": 182000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T03:17:42Z",
            "to": "2026-12-24T03:35:54Z",
            "ms": 1092000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T03:35:54Z",
            "to": "2026-12-24T03:37:02Z",
            "ms": 68000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-24T03:37:02Z",
            "to": "2026-12-24T14:15:42Z",
            "ms": 38320000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-24T14:15:42Z",
            "to": "2026-12-24T14:16:50Z",
            "ms": 68000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-24T14:16:50Z",
            "to": "2026-12-24T14:35:25Z",
            "ms": 1115000
          }
        ],
        "activeMs": 49739000,
        "untimed": 1,
        "rows": 5,
        "asBuilt": {
          "amended": 3,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-24T02:38:59Z",
            "findings": {
              "test": 5,
              "code": 1
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-24T03:14:40Z",
            "findings": {
              "test": 4,
              "code": 2
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-24T03:35:54Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-24T00:24:00Z",
        "merged": "2026-12-24T14:35:25Z"
      },
      "group": "other",
      "order": 0
    }
  ],
  "roadmap": [
    {
      "issue": 1,
      "title": "Phase 1: SpartanGraphics (tracking)",
      "state": "OPEN",
      "board": null,
      "items": [
        {
          "issue": 3,
          "title": "G1: Build skeleton",
          "state": "CLOSED",
          "stateReason": "COMPLETED"
        },
        {
          "issue": 4,
          "title": "G2: Basic types and the camera",
          "state": "OPEN"
        },
        {
          "issue": 5,
          "title": "G3: Shapes, layers and the draw model",
          "state": "OPEN"
        },
        {
          "issue": 6,
          "title": "G4: Input and the platform contracts",
          "state": "OPEN"
        },
        {
          "issue": 7,
          "title": "G5: The desktop backend (graphics-desktop)",
          "state": "OPEN"
        },
        {
          "issue": 8,
          "title": "G6: Audio (audio-core and audio-desktop)",
          "state": "OPEN"
        },
        {
          "issue": 9,
          "title": "G7: Release 0.1.0",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 2,
      "title": "Phase 2: Real fonts, text input and the audio engine (tracking)",
      "state": "OPEN",
      "board": null,
      "items": []
    },
    {
      "issue": 22,
      "title": "Roadmap: split the game client into SpartanGraphics, SpartanUI and MyGameClient",
      "state": "OPEN",
      "spans": "repositories",
      "board": "22-split-game-client/dashboard.html",
      "items": []
    }
  ],
  "unscheduled": [
    {
      "issue": 21,
      "title": "The state board records the adoption state of the build",
      "labels": [],
      "created": "2026-12-25",
      "system": null
    },
    {
      "issue": 20,
      "title": "Move the build onto the build framework",
      "labels": [],
      "created": "2026-12-25",
      "system": null
    },
    {
      "issue": 18,
      "title": "The Dokka theme leaves the version row black in the API reference's header on narrow screens",
      "labels": [],
      "created": "2026-12-24",
      "system": null
    },
    {
      "issue": 15,
      "title": "CI: the Windows jobs never save their Gradle cache, because the Gradle daemon still holds its lock files",
      "labels": [],
      "created": "2026-12-23",
      "system": "ci-workflow"
    }
  ]
}
);
