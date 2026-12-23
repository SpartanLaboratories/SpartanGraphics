/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/SpartanGraphics",
  "generated": "2026-12-23T13:33:04Z",
  "asOf": "2026-12-23",
  "tree": {
    "ref": "main",
    "sha": "79bdeef"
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
      "slug": "ci-workflow",
      "name": "ci-workflow",
      "slot": 9,
      "top": "ci-workflow",
      "status": "built",
      "board": "docs/dashboards/ci-workflow/index.html"
    },
    {
      "slug": "documentation-pipeline",
      "name": "documentation-pipeline",
      "slot": 4,
      "top": "documentation-pipeline",
      "status": "built",
      "board": "docs/dashboards/documentation-pipeline/index.html"
    }
  ],
  "groups": [
    {
      "key": "1",
      "issue": 1,
      "title": "Phase 1: SpartanGraphics (tracking)",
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
      "branch": "feature/3-g1-build-skeleton",
      "system": "build-definition",
      "step": "merge",
      "detail": "Landed in PR #14.",
      "since": "2026-12-23T02:25:36Z",
      "updated": "2026-12-23T02:25:36Z",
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
      "status": "building",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "partial",
        "landed": null,
        "total": null
      },
      "active": true,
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
            "label": "Document",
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
          }
        ],
        "activeMs": 67394000,
        "untimed": 3,
        "rows": 7,
        "asBuilt": {
          "deviated": 1,
          "amended": 3,
          "as-planned": 2,
          "partially-built": 1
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
    }
  ],
  "unscheduled": [
    {
      "issue": 15,
      "title": "CI: the Windows jobs never save their Gradle cache, because the Gradle daemon still holds its lock files",
      "labels": [],
      "created": "2026-12-23",
      "system": "ci-workflow"
    },
    {
      "issue": 12,
      "title": "Adopt the organization's Dokka and project site standard",
      "labels": [],
      "created": "2026-11-08",
      "system": "documentation-pipeline"
    }
  ]
}
);
