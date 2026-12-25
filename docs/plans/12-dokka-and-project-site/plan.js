/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanGraphics",
  "issue": 12,
  "slug": "12-dokka-and-project-site",
  "folder": "docs/plans/12-dokka-and-project-site",
  "kind": "issue",
  "title": "Dokka and project site",
  "issueTitle": "Adopt the organization's Dokka and project site standard",
  "function": "The organization's standard gives every repository a project site on GitHub Pages, with a landing page, the API reference at `/api/` and the organization's branding. The build already renders that reference with Dokka, ships it in the javadoc jars, runs it in CI and fails on a Dokka warning, but nothing publishes it. This run adds what is missing: a landing page, the logo and a Dokka theme, a workflow that deploys the site on each push to `main`, and the GitHub Pages setting it needs.",
  "status": "built",
  "sized": "2026-12-24T00:24:00Z",
  "parent": null,
  "fixOf": null,
  "branch": "feature/12-dokka-and-project-site",
  "baseline": {
    "ref": "main",
    "sha": "25732663d71a3aca903bbec0800e7a8702d0d04a",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "54c1f627f9c7eb3c45f330145f63ed43daa189f1",
    "merge": "54c1f627f9c7eb3c45f330145f63ed43daa189f1",
    "pr": 17,
    "date": "2026-12-24",
    "at": "2026-12-24T14:35:25Z",
    "footprint": {
      "computed": {
        "base": "2573266",
        "merge": "54c1f62",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 66,
        "add": 22369,
        "del": 656,
        "byKind": {
          "tests": {
            "files": 5,
            "add": 764,
            "del": 2
          },
          "build": {
            "files": 6,
            "add": 165,
            "del": 19
          },
          "documents": {
            "files": 16,
            "add": 2653,
            "del": 16
          },
          "boards": {
            "files": 39,
            "add": 18787,
            "del": 619
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 44,
          "add": 20431,
          "del": 619,
          "kinds": {
            "documents": 1644,
            "boards": 19406
          },
          "system": null,
          "systems": 1,
          "children": [
            {
              "path": "docs/plans/",
              "files": 12,
              "add": 16505,
              "del": 170,
              "kinds": {
                "documents": 1396,
                "boards": 15279
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/12-dokka-and-project-site/",
                  "files": 6,
                  "add": 14940,
                  "del": 0,
                  "kinds": {
                    "documents": 1396,
                    "boards": 13544
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/1-phase-1-spartangraphics/",
                  "files": 3,
                  "add": 681,
                  "del": 93,
                  "kinds": {
                    "boards": 774
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/",
                      "files": 3,
                      "add": 681,
                      "del": 93,
                      "kinds": {
                        "boards": 774
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 30,
              "add": 3678,
              "del": 449,
              "kinds": {
                "boards": 4127
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/documentation-pipeline/",
                  "files": 3,
                  "add": 409,
                  "del": 94,
                  "kinds": {
                    "boards": 503
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ci-workflow/",
                  "files": 3,
                  "add": 300,
                  "del": 58,
                  "kinds": {
                    "boards": 358
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/build-logic-test-suite/",
                  "files": 3,
                  "add": 303,
                  "del": 51,
                  "kinds": {
                    "boards": 354
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-docs-and-rules/",
                  "files": 3,
                  "add": 295,
                  "del": 41,
                  "kinds": {
                    "boards": 336
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-governance/",
                  "files": 3,
                  "add": 284,
                  "del": 35,
                  "kinds": {
                    "boards": 319
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/build-definition/",
                  "files": 3,
                  "add": 277,
                  "del": 38,
                  "kinds": {
                    "boards": 315
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/convention-layer/",
                  "files": 3,
                  "add": 274,
                  "del": 35,
                  "kinds": {
                    "boards": 309
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/bill-of-materials/",
                  "files": 1,
                  "add": 244,
                  "del": 8,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/library-module-skeletons/",
                  "files": 1,
                  "add": 244,
                  "del": 8,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/public-api-guard/",
                  "files": 1,
                  "add": 244,
                  "del": 8,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing/",
                  "files": 1,
                  "add": 244,
                  "del": 8,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-set-selection/",
                  "files": 1,
                  "add": 244,
                  "del": 8,
                  "kinds": {
                    "boards": 252
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dokka/",
              "files": 1,
              "add": 248,
              "del": 0,
              "kinds": {
                "documents": 248
              },
              "system": "documentation-pipeline",
              "children": [
                {
                  "path": "docs/dokka/styles/",
                  "files": 1,
                  "add": 248,
                  "del": 0,
                  "kinds": {
                    "documents": 248
                  },
                  "system": "documentation-pipeline"
                }
              ]
            },
            {
              "path": "docs/brand/",
              "files": 1,
              "add": 0,
              "del": 0,
              "kinds": {
                "documents": 0
              },
              "system": "documentation-pipeline"
            }
          ]
        },
        {
          "path": "website/",
          "files": 8,
          "add": 937,
          "del": 0,
          "kinds": {
            "documents": 937
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "website/assets/",
              "files": 3,
              "add": 691,
              "del": 0,
              "kinds": {
                "documents": 691
              },
              "system": "documentation-pipeline"
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 7,
          "add": 781,
          "del": 8,
          "kinds": {
            "tests": 766,
            "build": 23
          },
          "system": null,
          "systems": 3,
          "children": [
            {
              "path": "build-logic/src/",
              "files": 7,
              "add": 781,
              "del": 8,
              "kinds": {
                "tests": 766,
                "build": 23
              },
              "system": null,
              "systems": 3,
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 5,
                  "add": 764,
                  "del": 2,
                  "kinds": {
                    "tests": 766
                  },
                  "system": "build-logic-test-suite",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 5,
                      "add": 764,
                      "del": 2,
                      "kinds": {
                        "tests": 766
                      },
                      "system": "build-logic-test-suite"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 2,
                  "add": 17,
                  "del": 6,
                  "kinds": {
                    "build": 23
                  },
                  "system": null,
                  "systems": 2,
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 2,
                      "add": 17,
                      "del": 6,
                      "kinds": {
                        "build": 23
                      },
                      "system": null,
                      "systems": 2
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": ".github/",
          "files": 3,
          "add": 141,
          "del": 9,
          "kinds": {
            "build": 150
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": ".github/workflows/",
              "files": 2,
              "add": 92,
              "del": 9,
              "kinds": {
                "build": 101
              },
              "system": null,
              "systems": 2
            },
            {
              "path": ".github/scripts/",
              "files": 1,
              "add": 49,
              "del": 0,
              "kinds": {
                "build": 49
              },
              "system": "documentation-pipeline"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/12-dokka-and-project-site/dashboard.html",
          "add": 8285,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-dokka-and-project-site/plan.js",
          "add": 2631,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-dokka-and-project-site/plan.json",
          "add": 2628,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-dokka-and-project-site/plan.md",
          "add": 1061,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/documentation-pipeline/index.html",
          "add": 368,
          "del": 78,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/assets/styles.css",
          "add": 415,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 292,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/build-logic-test-suite/index.html",
          "add": 287,
          "del": 41,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/ci-workflow/index.html",
          "add": 284,
          "del": 44,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 296,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 294,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 294,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-docs-and-rules/index.html",
          "add": 279,
          "del": 32,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-governance/index.html",
          "add": 273,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/build-definition/index.html",
          "add": 268,
          "del": 29,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/convention-layer/index.html",
          "add": 266,
          "del": 27,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/assets/site.js",
          "add": 265,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/dashboard.html",
          "add": 227,
          "del": 31,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan.js",
          "add": 227,
          "del": 31,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan.json",
          "add": 227,
          "del": 31,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/bill-of-materials/index.html",
          "add": 244,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/library-module-skeletons/index.html",
          "add": 244,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/public-api-guard/index.html",
          "add": 244,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing/index.html",
          "add": 244,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-set-selection/index.html",
          "add": 244,
          "del": 8,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ProjectSitePagesTest.kt",
          "add": 251,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "docs/dokka/styles/dokka-styles.css",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/PagesWorkflowTest.kt",
          "add": 196,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "docs/plans/12-dokka-and-project-site/consequences.md",
          "add": 187,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/ProjectSiteLinksTest.kt",
          "add": 160,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "docs/plans/12-dokka-and-project-site/final-implementation.md",
          "add": 148,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/ProjectSite.kt",
          "add": 145,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "website/index.html",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": ".github/workflows/pages.yml",
          "add": 74,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "documentation-pipeline"
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 56,
          "del": 9,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        },
        {
          "path": "website/README.md",
          "add": 64,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        },
        {
          "path": ".github/scripts/assemble-site.sh",
          "add": 49,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "documentation-pipeline"
        },
        {
          "path": "docs/dashboards/documentation-pipeline/workspace.dsl",
          "add": 37,
          "del": 12,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/404.html",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 18,
          "del": 9,
          "bin": false,
          "kind": "build",
          "system": "ci-workflow"
        },
        {
          "path": "docs/dashboards/ci-workflow/workspace.dsl",
          "add": 12,
          "del": 10,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/build-logic-test-suite/workspace.dsl",
          "add": 12,
          "del": 6,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 9,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-docs-and-rules/workspace.dsl",
          "add": 12,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt",
          "add": 12,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 11,
          "del": 3,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "website/sitemap.xml",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "documentation-pipeline"
        },
        {
          "path": "CHANGELOG.md",
          "add": 8,
          "del": 4,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt",
          "add": 8,
          "del": 4,
          "bin": false,
          "kind": "build",
          "system": "documentation-pipeline"
        },
        {
          "path": "README.md",
          "add": 8,
          "del": 3,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        }
      ],
      "rest": {
        "files": 16,
        "add": 79,
        "del": 49
      }
    }
  },
  "systems": [
    {
      "slug": "documentation-pipeline",
      "name": "documentation-pipeline",
      "slot": 4,
      "top": "documentation-pipeline",
      "status": "built",
      "board": "docs/dashboards/documentation-pipeline/index.html"
    },
    {
      "slug": "repository-governance",
      "name": "repository-governance",
      "status": "built",
      "board": "docs/dashboards/repository-governance/index.html",
      "slot": 11
    },
    {
      "slug": "repository-docs-and-rules",
      "name": "repository-docs-and-rules",
      "status": "built",
      "board": "docs/dashboards/repository-docs-and-rules/index.html",
      "slot": 12
    },
    {
      "slug": "build-definition",
      "name": "build-definition",
      "slot": 1,
      "top": "build-definition",
      "status": "built",
      "board": "docs/dashboards/build-definition/index.html"
    },
    {
      "slug": "convention-layer",
      "name": "convention-layer",
      "slot": 2,
      "top": "convention-layer",
      "status": "built",
      "board": "docs/dashboards/convention-layer/index.html"
    },
    {
      "slug": "build-logic-test-suite",
      "name": "build-logic-test-suite",
      "slot": 2,
      "top": "convention-layer",
      "status": "built",
      "board": "docs/dashboards/build-logic-test-suite/index.html"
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
  "wip": {
    "step": "landed",
    "since": "2026-12-24T14:43:49Z",
    "updated": "2026-12-24T14:43:49Z",
    "detail": "Landed in PR #17.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "CI already runs Dokka on every build. Does that count as the \"CI job that runs the Dokka task\", or is a separate job wanted?",
        "options": [
          "It counts: no new job, and the Windows build job also assembles the site",
          "A separate Linux job that is not required",
          "A separate Linux job that is required"
        ],
        "answer": "It counts: no new job. The Windows build job's Dokka run is the CI job, and that job also assembles the site.",
        "asked": "2026-12-24T00:39:59Z",
        "answered": "2026-12-24T01:02:25Z"
      },
      {
        "text": "How many automated checks should the site have?",
        "options": [
          "Only the workflow's failure on a missing API reference",
          "A focused set of integration and nonfunctional tests",
          "Everything the build framework's site has"
        ],
        "answer": "A focused set of integration and nonfunctional tests.",
        "asked": "2026-12-24T00:39:59Z",
        "answered": "2026-12-24T01:02:25Z"
      },
      {
        "text": "What should the landing page say while the library has no code?",
        "options": [
          "What exists, plus one sentence on what is coming",
          "The same, plus a section on Phase 1",
          "The same, plus the later phases"
        ],
        "answer": "What exists, plus one sentence on what is coming.",
        "asked": "2026-12-24T00:39:59Z",
        "answered": "2026-12-24T01:02:25Z"
      }
    ],
    "plan": null,
    "stages": [
      {
        "id": "theme",
        "name": "Theme",
        "state": "done",
        "rows": [
          "site-branding"
        ],
        "brief": "The logo and the stylesheet are on every page of the API reference",
        "kind": "work",
        "steps": [
          {
            "id": "brand-files",
            "name": "Brand files",
            "state": "done",
            "finished": "2026-12-24T02:00:05Z"
          },
          {
            "id": "aggregate-pages",
            "name": "Aggregate pages",
            "state": "done",
            "finished": "2026-12-24T02:00:51Z"
          },
          {
            "id": "module-pages",
            "name": "Module pages",
            "state": "done",
            "finished": "2026-12-24T02:00:51Z"
          }
        ],
        "started": "2026-12-24T01:58:27Z",
        "finished": "2026-12-24T02:01:10Z",
        "report": "The logo and the Dokka stylesheet lie in docs/brand/ and docs/dokka/styles/, and the root script and Docs.kt load both. A render of the API reference links the stylesheet after Dokka's own and holds the logo."
      },
      {
        "id": "site",
        "name": "Website",
        "state": "done",
        "rows": [
          "landing-page"
        ],
        "brief": "The project site's pages are written",
        "kind": "work",
        "steps": [
          {
            "id": "taken-files",
            "name": "Files taken over",
            "state": "done",
            "finished": "2026-12-24T02:01:38Z"
          },
          {
            "id": "landing-page",
            "name": "Landing page",
            "state": "done",
            "finished": "2026-12-24T02:01:38Z"
          },
          {
            "id": "folder-readme",
            "name": "The folder's README",
            "state": "done",
            "finished": "2026-12-24T02:02:02Z"
          }
        ],
        "started": "2026-12-24T02:01:10Z",
        "finished": "2026-12-24T02:02:02Z",
        "report": "website/ holds the landing page, the 404 page, robots.txt, the sitemap, the stylesheet, the script and the icon, taken over from the build framework's site with this project's content, and a README that says what each file is and which wording will go out of date."
      },
      {
        "id": "workflows",
        "name": "Workflows",
        "state": "done",
        "rows": [
          "pages-workflow"
        ],
        "brief": "The site is assembled before a merge and published after it",
        "kind": "work",
        "steps": [
          {
            "id": "script",
            "name": "Assembly script",
            "state": "done",
            "finished": "2026-12-24T02:02:18Z"
          },
          {
            "id": "ci-step",
            "name": "CI step and change filter",
            "state": "done",
            "finished": "2026-12-24T02:02:26Z"
          },
          {
            "id": "pages-workflow",
            "name": "Pages workflow",
            "state": "done",
            "finished": "2026-12-24T02:02:26Z"
          }
        ],
        "started": "2026-12-24T02:02:02Z",
        "finished": "2026-12-24T02:02:26Z",
        "report": "The assembly script builds the site from a render, and its api/ folder equals that render. ci.yml runs the script in the Windows build job and counts the logo and the stylesheet as relevant to the build. pages.yml renders, assembles and deploys on each push to main; it has not run yet, since it starts with the first merge."
      },
      {
        "id": "checks",
        "name": "Tests",
        "state": "done",
        "rows": [
          "landing-page",
          "pages-workflow",
          "site-branding"
        ],
        "brief": "Tests hold the site's links, pages, workflow and theme files",
        "kind": "work",
        "steps": [
          {
            "id": "reader",
            "name": "Shared reader",
            "state": "done",
            "finished": "2026-12-24T02:05:16Z"
          },
          {
            "id": "links",
            "name": "Links",
            "state": "done",
            "finished": "2026-12-24T02:05:16Z"
          },
          {
            "id": "workflow",
            "name": "Workflow",
            "state": "done",
            "finished": "2026-12-24T02:05:16Z"
          },
          {
            "id": "pages",
            "name": "Site pages",
            "state": "done",
            "finished": "2026-12-24T02:05:28Z"
          },
          {
            "id": "theme-files",
            "name": "Theme files",
            "state": "done",
            "finished": "2026-12-24T02:05:16Z"
          }
        ],
        "started": "2026-12-24T02:02:26Z",
        "finished": "2026-12-24T02:05:49Z",
        "report": "Three new test classes and one new test in RepositoryContractTest hold the site's local links, the accessibility basics of its pages, the absence of code and styles from other sites, the deployment's permissions and the two theme paths. Each scan has a negative control. All 33 tests of the four classes pass."
      },
      {
        "id": "documents",
        "name": "Contributing guide",
        "state": "done",
        "rows": [
          "site-in-the-documents"
        ],
        "brief": "The contributing guide describes the project site",
        "kind": "work",
        "started": "2026-12-24T02:05:49Z",
        "finished": "2026-12-24T02:06:44Z",
        "report": "CONTRIBUTING.md has a new section, Project site, on how the site is published, the GitHub Pages setting and what to do when a deployment fails. The layout, the commands, the checks before a pull request, the steps for a new module, the CI section and the release notes name the site too. README.md and CHANGELOG.md are brought up to date separately."
      },
      {
        "id": "verification",
        "name": "Verification",
        "state": "done",
        "rows": [
          "landing-page",
          "site-branding",
          "pages-workflow"
        ],
        "brief": "The site renders, assembles, passes its tests and works in a browser",
        "kind": "check",
        "steps": [
          {
            "id": "render",
            "name": "Render and assemble",
            "state": "done",
            "finished": "2026-12-24T02:06:58Z"
          },
          {
            "id": "suites",
            "name": "The suites",
            "state": "done",
            "finished": "2026-12-24T02:14:02Z"
          },
          {
            "id": "by-hand",
            "name": "Checks by hand",
            "state": "done",
            "finished": "2026-12-24T02:16:21Z"
          }
        ],
        "ref": "plan.md#verification",
        "started": "2026-12-24T02:06:44Z",
        "finished": "2026-12-24T02:16:39Z",
        "report": "The reference renders, the site assembles, and every test suite passes. By hand: the assembly script stops with the missing page's name, a module's page and its javadoc jars carry the theme, and the change filter sorts the sample paths as planned. In a browser, at a desktop's and a phone's width and in both themes, the menu and the theme button work, a reload keeps the theme, and the logo's lettering can be read on both headers. The deployment itself has not run yet.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes",
          "state": "done",
          "finished": "2026-12-24T03:36:49Z",
          "report": "A test name and three KDoc sentences now say what the tests do; no rule changed. The 36 tests that exercise the change passed again."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-24T14:43:49Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-24T00:24:00Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-24T00:24:00Z",
          "ended": "2026-12-24T00:39:59Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-24T00:24:00Z"
          },
          "detail": "The Dokka javadoc jars, the Dokka run in CI and the failure on Dokka warnings are already in place. The landing page, the GitHub Pages workflow, the branding and the Pages setting are still missing.",
          "interview": [
            {
              "text": "CI already runs Dokka on every build. Does that count as the \"CI job that runs the Dokka task\", or is a separate job wanted?",
              "options": [
                "It counts: no new job, and the Windows build job also assembles the site",
                "A separate Linux job that is not required",
                "A separate Linux job that is required"
              ],
              "answer": "It counts: no new job. The Windows build job's Dokka run is the CI job, and that job also assembles the site.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            },
            {
              "text": "How many automated checks should the site have?",
              "options": [
                "Only the workflow's failure on a missing API reference",
                "A focused set of integration and nonfunctional tests",
                "Everything the build framework's site has"
              ],
              "answer": "A focused set of integration and nonfunctional tests.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            },
            {
              "text": "What should the landing page say while the library has no code?",
              "options": [
                "What exists, plus one sentence on what is coming",
                "The same, plus a section on Phase 1",
                "The same, plus the later phases"
              ],
              "answer": "What exists, plus one sentence on what is coming.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-24T01:02:25Z",
          "ended": "2026-12-24T01:09:54Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-24T01:02:25Z"
          },
          "detail": "The Windows build job's Dokka run counts as the CI job, and that job also assembles the site. The site gets a focused set of integration and nonfunctional tests. The landing page says what exists, with one sentence on what is coming.",
          "interview": [
            {
              "text": "CI already runs Dokka on every build. Does that count as the \"CI job that runs the Dokka task\", or is a separate job wanted?",
              "options": [
                "It counts: no new job, and the Windows build job also assembles the site",
                "A separate Linux job that is not required",
                "A separate Linux job that is required"
              ],
              "answer": "It counts: no new job. The Windows build job's Dokka run is the CI job, and that job also assembles the site.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            },
            {
              "text": "How many automated checks should the site have?",
              "options": [
                "Only the workflow's failure on a missing API reference",
                "A focused set of integration and nonfunctional tests",
                "Everything the build framework's site has"
              ],
              "answer": "A focused set of integration and nonfunctional tests.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            },
            {
              "text": "What should the landing page say while the library has no code?",
              "options": [
                "What exists, plus one sentence on what is coming",
                "The same, plus a section on Phase 1",
                "The same, plus the later phases"
              ],
              "answer": "What exists, plus one sentence on what is coming.",
              "asked": "2026-12-24T00:39:59Z",
              "answered": "2026-12-24T01:02:25Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-24T01:09:54Z",
          "ended": "2026-12-24T01:57:07Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-24T01:55:03Z"
          },
          "detail": "The consequences record what changes for contributors, for GitHub and for the neighbouring issues, the statements in earlier documents that are no longer current, four follow-ups beside those issues, and eight known gaps.",
          "plan": {
            "state": "writing",
            "since": "2026-12-24T01:09:54Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-24T01:09:54Z",
                "finished": "2026-12-24T01:34:34Z",
                "report": "The plan is drafted as one unit in six stages: the logo and the Dokka theme, the landing page, one assembly script that CI and the Pages workflow both run, the site's tests, the contributing guide and the verification."
              },
              {
                "id": "check",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-24T01:34:34Z",
                    "finished": "2026-12-24T01:41:11Z",
                    "report": "The check found the plan complete and its cited lines, commands and quoted files right, and made four small corrections in place: when each line of the landing page goes out of date, which dashboards cover the changed files, the README's comment on the Dokka command, and where the results of the checks are recorded.",
                    "result": "accepted"
                  }
                ],
                "started": "2026-12-24T01:47:49Z",
                "reopened": "The organization's logo has been redrawn, so the plan takes another file, and the figures and the header styles that rest on it are checked again.",
                "finished": "2026-12-24T01:52:34Z",
                "report": "The plan takes the redrawn logo, gives the sizes measured with it, and adds an outline to both stylesheets, because the logo's navy lettering could not be read on the dark header.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "rounds": [
                  {
                    "started": "2026-12-24T01:41:11Z",
                    "finished": "2026-12-24T01:47:49Z",
                    "report": "The consequences are drafted and follow the plan once the new logo is in it."
                  }
                ],
                "started": "2026-12-24T01:52:34Z",
                "finished": "2026-12-24T01:55:03Z",
                "report": "The consequences record what changes for contributors, for GitHub and for the neighbouring issues, the statements in earlier documents that are no longer current, four follow-ups beside those issues, and eight known gaps."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-24T01:55:03Z",
                "finished": "2026-12-24T01:57:07Z",
                "report": "The plan is accepted with no open decision: one script assembles the site before a merge and for the deployment, and the reference carries the organization's current logo and stylesheet."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-24T01:57:07Z",
          "ended": "2026-12-24T01:58:27Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-24T01:57:07Z"
          },
          "detail": "The plan is accepted with no open decision: one script assembles the site before a merge and for the deployment, and the reference carries the organization's current logo and stylesheet.",
          "branch": "feature/12-dokka-and-project-site"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-24T01:58:27Z",
          "ended": "2026-12-24T02:17:19Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:16:39Z",
            "note": "verification reported done; Quality Review next"
          },
          "detail": "The reference renders, the site assembles, and every test suite passes. By hand: the assembly script stops with the missing page's name, a module's page and its javadoc jars carry the theme, and the change filter sorts the sample paths as planned. In a browser, at a desktop's and a phone's width and in both themes, the menu and the theme button work, a reload keeps the theme, and the logo's lettering can be read on both headers. The deployment itself has not run yet.",
          "stages": [
            {
              "id": "theme",
              "name": "Theme",
              "state": "done",
              "rows": [
                "site-branding"
              ],
              "brief": "The logo and the stylesheet are on every page of the API reference",
              "kind": "work",
              "steps": [
                {
                  "id": "brand-files",
                  "name": "Brand files",
                  "state": "done",
                  "finished": "2026-12-24T02:00:05Z"
                },
                {
                  "id": "aggregate-pages",
                  "name": "Aggregate pages",
                  "state": "done",
                  "finished": "2026-12-24T02:00:51Z"
                },
                {
                  "id": "module-pages",
                  "name": "Module pages",
                  "state": "done",
                  "finished": "2026-12-24T02:00:51Z"
                }
              ],
              "started": "2026-12-24T01:58:27Z",
              "finished": "2026-12-24T02:01:10Z",
              "report": "The logo and the Dokka stylesheet lie in docs/brand/ and docs/dokka/styles/, and the root script and Docs.kt load both. A render of the API reference links the stylesheet after Dokka's own and holds the logo."
            },
            {
              "id": "site",
              "name": "Website",
              "state": "done",
              "rows": [
                "landing-page"
              ],
              "brief": "The project site's pages are written",
              "kind": "work",
              "steps": [
                {
                  "id": "taken-files",
                  "name": "Files taken over",
                  "state": "done",
                  "finished": "2026-12-24T02:01:38Z"
                },
                {
                  "id": "landing-page",
                  "name": "Landing page",
                  "state": "done",
                  "finished": "2026-12-24T02:01:38Z"
                },
                {
                  "id": "folder-readme",
                  "name": "The folder's README",
                  "state": "done",
                  "finished": "2026-12-24T02:02:02Z"
                }
              ],
              "started": "2026-12-24T02:01:10Z",
              "finished": "2026-12-24T02:02:02Z",
              "report": "website/ holds the landing page, the 404 page, robots.txt, the sitemap, the stylesheet, the script and the icon, taken over from the build framework's site with this project's content, and a README that says what each file is and which wording will go out of date."
            },
            {
              "id": "workflows",
              "name": "Workflows",
              "state": "done",
              "rows": [
                "pages-workflow"
              ],
              "brief": "The site is assembled before a merge and published after it",
              "kind": "work",
              "steps": [
                {
                  "id": "script",
                  "name": "Assembly script",
                  "state": "done",
                  "finished": "2026-12-24T02:02:18Z"
                },
                {
                  "id": "ci-step",
                  "name": "CI step and change filter",
                  "state": "done",
                  "finished": "2026-12-24T02:02:26Z"
                },
                {
                  "id": "pages-workflow",
                  "name": "Pages workflow",
                  "state": "done",
                  "finished": "2026-12-24T02:02:26Z"
                }
              ],
              "started": "2026-12-24T02:02:02Z",
              "finished": "2026-12-24T02:02:26Z",
              "report": "The assembly script builds the site from a render, and its api/ folder equals that render. ci.yml runs the script in the Windows build job and counts the logo and the stylesheet as relevant to the build. pages.yml renders, assembles and deploys on each push to main; it has not run yet, since it starts with the first merge."
            },
            {
              "id": "checks",
              "name": "Tests",
              "state": "done",
              "rows": [
                "landing-page",
                "pages-workflow",
                "site-branding"
              ],
              "brief": "Tests hold the site's links, pages, workflow and theme files",
              "kind": "work",
              "steps": [
                {
                  "id": "reader",
                  "name": "Shared reader",
                  "state": "done",
                  "finished": "2026-12-24T02:05:16Z"
                },
                {
                  "id": "links",
                  "name": "Links",
                  "state": "done",
                  "finished": "2026-12-24T02:05:16Z"
                },
                {
                  "id": "workflow",
                  "name": "Workflow",
                  "state": "done",
                  "finished": "2026-12-24T02:05:16Z"
                },
                {
                  "id": "pages",
                  "name": "Site pages",
                  "state": "done",
                  "finished": "2026-12-24T02:05:28Z"
                },
                {
                  "id": "theme-files",
                  "name": "Theme files",
                  "state": "done",
                  "finished": "2026-12-24T02:05:16Z"
                }
              ],
              "started": "2026-12-24T02:02:26Z",
              "finished": "2026-12-24T02:05:49Z",
              "report": "Three new test classes and one new test in RepositoryContractTest hold the site's local links, the accessibility basics of its pages, the absence of code and styles from other sites, the deployment's permissions and the two theme paths. Each scan has a negative control. All 33 tests of the four classes pass."
            },
            {
              "id": "documents",
              "name": "Contributing guide",
              "state": "done",
              "rows": [
                "site-in-the-documents"
              ],
              "brief": "The contributing guide describes the project site",
              "kind": "work",
              "started": "2026-12-24T02:05:49Z",
              "finished": "2026-12-24T02:06:44Z",
              "report": "CONTRIBUTING.md has a new section, Project site, on how the site is published, the GitHub Pages setting and what to do when a deployment fails. The layout, the commands, the checks before a pull request, the steps for a new module, the CI section and the release notes name the site too. README.md and CHANGELOG.md are brought up to date separately."
            },
            {
              "id": "verification",
              "name": "Verification",
              "state": "done",
              "rows": [
                "landing-page",
                "site-branding",
                "pages-workflow"
              ],
              "brief": "The site renders, assembles, passes its tests and works in a browser",
              "kind": "check",
              "steps": [
                {
                  "id": "render",
                  "name": "Render and assemble",
                  "state": "done",
                  "finished": "2026-12-24T02:06:58Z"
                },
                {
                  "id": "suites",
                  "name": "The suites",
                  "state": "done",
                  "finished": "2026-12-24T02:14:02Z"
                },
                {
                  "id": "by-hand",
                  "name": "Checks by hand",
                  "state": "done",
                  "finished": "2026-12-24T02:16:21Z"
                }
              ],
              "ref": "plan.md#verification",
              "started": "2026-12-24T02:06:44Z",
              "finished": "2026-12-24T02:16:39Z",
              "report": "The reference renders, the site assembles, and every test suite passes. By hand: the assembly script stops with the missing page's name, a module's page and its javadoc jars carry the theme, and the change filter sorts the sample paths as planned. In a browser, at a desktop's and a phone's width and in both themes, the menu and the theme button work, a reload keeps the theme, and the logo's lettering can be read on both headers. The deployment itself has not run yet.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-24T02:17:19Z",
          "ended": "2026-12-24T02:38:59Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T02:17:19Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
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
            }
          ]
        },
        {
          "since": "2026-12-24T02:52:06Z",
          "ended": "2026-12-24T03:14:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T02:52:06Z",
            "note": "Quality Review 2: running"
          },
          "detail": "The fixes are being checked, with the whole change.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-24T03:17:42Z",
          "ended": "2026-12-24T03:35:54Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T03:17:42Z",
            "note": "Quality Review 3: running"
          },
          "detail": "The last four fixes are being checked, with the whole change.",
          "qa": [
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
              "note": "The four points of the second review are closed: 36 of 36 tests pass in the four classes that exercise the change, the code has no findings, and no defect was found in behaviour. The 2 test findings are wording, both minor. In `ProjectSitePagesTest`, a test name and its KDoc promise a name for every image, where the rule rightly asks for an `alt` attribute, which may be empty. In `PagesWorkflowTest`, the KDoc says that no YAML parser is on the test classpath, where Gradle's own API jar holds an internal one."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-24T02:38:59Z",
          "ended": "2026-12-24T02:52:06Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T02:51:43Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The workflow test now sees a permission in every ordinary spelling and accepts the deploy job's conditions on the job alone. The link and page rules have the negative controls that were missing, and the comment on the Gradle cache in ci.yml is true again. The browser tab's icon is now this project's own, a square and a circle. The integration and nonfunctional tests of build-logic pass.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "finished": "2026-12-24T02:51:43Z",
                "report": "The workflow test now sees a permission in every ordinary spelling and accepts the deploy job's conditions on the job alone. The link and page rules have the negative controls that were missing, and the comment on the Gradle cache in ci.yml is true again. The browser tab's icon is now this project's own, a square and a circle. The integration and nonfunctional tests of build-logic pass."
              },
              {
                "id": "review",
                "name": "Review",
                "state": "current",
                "started": "2026-12-24T02:51:43Z"
              }
            ]
          },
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
            }
          ]
        },
        {
          "since": "2026-12-24T03:14:40Z",
          "ended": "2026-12-24T03:17:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T03:17:29Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The workflow test now has a negative control for a job after the deploy job. The second comment in ci.yml on the Gradle cache and the comment in pages.yml on when the site is assembled are true, and the as-built record says which rules have no control. The tests of the site pass.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "finished": "2026-12-24T03:17:29Z",
                "report": "The workflow test now has a negative control for a job after the deploy job. The second comment in ci.yml on the Gradle cache and the comment in pages.yml on when the site is assembled are true, and the as-built record says which rules have no control. The tests of the site pass."
              },
              {
                "id": "review",
                "name": "Review",
                "state": "current",
                "started": "2026-12-24T03:17:29Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-24T03:35:54Z",
          "ended": "2026-12-24T03:37:02Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T03:36:49Z",
            "note": "1 of 1 stage done"
          },
          "detail": "A test name and three KDoc sentences now say what the tests do; no rule changed. The 36 tests that exercise the change passed again.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "finished": "2026-12-24T03:36:49Z",
                "report": "A test name and three KDoc sentences now say what the tests do; no rule changed. The 36 tests that exercise the change passed again."
              }
            ]
          },
          "qa": [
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
              "note": "The four points of the second review are closed: 36 of 36 tests pass in the four classes that exercise the change, the code has no findings, and no defect was found in behaviour. The 2 test findings are wording, both minor. In `ProjectSitePagesTest`, a test name and its KDoc promise a name for every image, where the rule rightly asks for an `alt` attribute, which may be empty. In `PagesWorkflowTest`, the KDoc says that no YAML parser is on the test classpath, where Gradle's own API jar holds an internal one."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-24T03:37:02Z",
          "ended": "2026-12-24T14:15:42Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-24T05:09:11Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-24T03:39:35Z",
                "finished": "2026-12-24T03:57:40Z",
                "report": "The review found small points in comments, KDoc and the website folder's README, among them three statements that are not quite true: what the assembly script leaves behind when it fails, how many things are added to the published files, and a Linux job said to host tests that do not exist yet. They are being corrected. The Dokka configuration needs no change."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-24T03:57:40Z",
                "finished": "2026-12-24T04:22:03Z",
                "report": "The comments, the KDoc and the website folder's README are corrected, with no change in behaviour, and the tests that exercise the change pass. The API reference renders for the root and both modules without a warning. The plan and its follow-ups are being brought in line with the build."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-24T04:22:03Z",
                "report": "The comments, the KDoc and the website folder's README are corrected, with no change in behaviour, and the tests that exercise the change pass. The API reference renders for the root and both modules without a warning. The plan and its follow-ups are being brought in line with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-24T04:22:03Z",
                "finished": "2026-12-24T04:50:54Z",
                "report": "The as-built record holds nine deviations, none of them in a command, a step or a setting. The consequences name what is checked after the merge, the follow-ups and the known gaps. All 136 tests of the build logic pass. README.md and CHANGELOG.md are being brought up to date."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-24T04:50:54Z",
                "finished": "2026-12-24T04:53:11Z",
                "report": "README.md links the project site and the API reference, and CHANGELOG.md has the site, the logo and the stylesheet under Unreleased. Both now say that nothing is on Maven Central yet, where they said that nothing is published. The state boards are next."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-24T04:53:11Z",
                "finished": "2026-12-24T05:02:39Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-24T05:02:39Z",
                "finished": "2026-12-24T05:09:11Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-24T14:15:42Z",
          "ended": "2026-12-24T14:16:50Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-24T14:15:42Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-24T14:16:50Z",
          "ended": "2026-12-24T14:43:49Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-24T14:39:06Z"
          },
          "detail": "Landed in PR #17."
        }
      ]
    },
    "next": null,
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
        "note": "The four points of the second review are closed: 36 of 36 tests pass in the four classes that exercise the change, the code has no findings, and no defect was found in behaviour. The 2 test findings are wording, both minor. In `ProjectSitePagesTest`, a test name and its KDoc promise a name for every image, where the rule rightly asks for an `alt` attribute, which may be empty. In `PagesWorkflowTest`, the KDoc says that no YAML parser is on the test classpath, where Gradle's own API jar holds an internal one."
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-24T00:39:59Z",
        "ended": "2026-12-24T01:02:25Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-24T03:39:35Z",
          "finished": "2026-12-24T03:57:40Z",
          "report": "The review found small points in comments, KDoc and the website folder's README, among them three statements that are not quite true: what the assembly script leaves behind when it fails, how many things are added to the published files, and a Linux job said to host tests that do not exist yet. They are being corrected. The Dokka configuration needs no change."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-24T03:57:40Z",
          "finished": "2026-12-24T04:22:03Z",
          "report": "The comments, the KDoc and the website folder's README are corrected, with no change in behaviour, and the tests that exercise the change pass. The API reference renders for the root and both modules without a warning. The plan and its follow-ups are being brought in line with the build."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-24T04:22:03Z",
          "report": "The comments, the KDoc and the website folder's README are corrected, with no change in behaviour, and the tests that exercise the change pass. The API reference renders for the root and both modules without a warning. The plan and its follow-ups are being brought in line with the build."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-24T04:22:03Z",
          "finished": "2026-12-24T04:50:54Z",
          "report": "The as-built record holds nine deviations, none of them in a command, a step or a setting. The consequences name what is checked after the merge, the follow-ups and the known gaps. All 136 tests of the build logic pass. README.md and CHANGELOG.md are being brought up to date."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-24T04:50:54Z",
          "finished": "2026-12-24T04:53:11Z",
          "report": "README.md links the project site and the API reference, and CHANGELOG.md has the site, the logo and the stylesheet under Unreleased. Both now say that nothing is on Maven Central yet, where they said that nothing is published. The state boards are next."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-24T04:53:11Z",
          "finished": "2026-12-24T05:02:39Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-24T05:02:39Z",
          "finished": "2026-12-24T05:09:11Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps read at the baseline",
      "date": "2026-12-24",
      "ref": "plan.md#2-current-state",
      "note": "read in the repository at 2573266 and on GitHub; the run had nothing to research"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "18 options over the five rows, one accepted for each; three questions of the interview settled the CI job, the tests and the page's content"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "one unit in six stages, from the theme to the verification, with no open decision and no version moved"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-24",
      "ref": "PR #17",
      "note": "merged as 54c1f62"
    }
  ],
  "trail": [
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (the answers to three questions about the project site)"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted as one unit in six stages: the logo and the Dokka theme, the landing page, one assembly script that CI and the Pages workflow both run, the site's tests, the contributing guide and the verification."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check found the plan complete and its cited lines, commands and quoted files right, and made four small corrections in place: when each line of the landing page goes out of date, which dashboards cover the changed files, the README's comment on the Dokka command, and where the results of the checks are recorded."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage reopened: check/accept, round 2 · write consequences: done — The consequences are drafted and follow the plan once the new logo is in it."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: write consequences, round 2 · check/accept: accepted — The plan takes the redrawn logo, gives the sizes measured with it, and adds an outline to both stylesheets, because the logo's navy lettering could not be read on the dark header."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences record what changes for contributors, for GitHub and for the neighbouring issues, the statements in earlier documents that are no longer current, four follow-ups beside those issues, and eight known gaps."
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Branch `feature/12-dokka-and-project-site` cut; implementation starts at theme"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "theme done; site current: Website"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "site done; workflows current: Workflows"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "workflows done; checks current: Tests"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "checks done; documents current: Contributing guide"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "documents done; verification current: Verification"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation done (6 stages); Quality Review next"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: changes requested, 6 findings (4 minor, 2 other; 5 test, 1 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction: 1 stage done; Review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: changes requested, 6 findings (5 minor, 1 other; 4 test, 2 code)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 3: changes requested, 2 findings (2 minor; 2 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landed in PR #17, merge 54c1f62",
      "ref": "PR #17"
    }
  ],
  "rows": [
    {
      "id": "landing-page",
      "group": "Code",
      "name": "Landing page",
      "system": "documentation-pipeline",
      "where": "`website/`",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no landing page. The standard keeps a hand-written one in `website/`, which becomes the site's root; there is no such folder, so a reader's only entry point is the README on GitHub.",
        "detail": "The modules hold no Kotlin source yet and nothing is on Maven Central, so the page has a pre-release library to present.",
        "evidence": [
          "2573266 — the tree has no `website/` folder and no hand-written HTML: its only `.html` files are the boards under `docs/`",
          "`README.md:9` — the library is pre-release, `0.1.0-SNAPSHOT`, and its modules hold no Kotlin source yet"
        ],
        "source": "The issue's proposed change; the organization's Dokka and project site standard, \"The site\"",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/documentation/dokka.md#the-site"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`website/index.html` is SpartanLabsBuildFramework's page with this project's content.",
            "ref": "plan.md#52-the-landing-page",
            "excerpt": {
              "ref": "plan.md#52-the-landing-page",
              "heading": "5.2 The landing page",
              "paragraph": "`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this project's content. Top to bottom it holds:",
              "hash": "fe0db77af176"
            }
          },
          {
            "text": "The page presents what exists today: a pre-release library of three modules, with nothing published yet.",
            "ref": "plan.md#52-the-landing-page",
            "excerpt": {
              "ref": "plan.md#52-the-landing-page",
              "heading": "5.2 The landing page",
              "paragraph": "`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this project's content. Top to bottom it holds:",
              "hash": "fe0db77af176"
            }
          },
          {
            "text": "One sentence names what the Phase 1 stages bring and links the roadmap.",
            "ref": "plan.md#52-the-landing-page",
            "excerpt": {
              "ref": "plan.md#52-the-landing-page",
              "heading": "5.2 The landing page",
              "paragraph": "`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this project's content. Top to bottom it holds:",
              "hash": "fe0db77af176"
            }
          },
          {
            "text": "Each module has a card with its planned coordinates.",
            "ref": "plan.md#52-the-landing-page",
            "excerpt": {
              "ref": "plan.md#52-the-landing-page",
              "heading": "5.2 The landing page",
              "paragraph": "`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this project's content. Top to bottom it holds:",
              "hash": "fe0db77af176"
            }
          },
          {
            "text": "The section on the API reference says that the reference is still empty.",
            "ref": "plan.md#52-the-landing-page",
            "excerpt": {
              "ref": "plan.md#52-the-landing-page",
              "heading": "5.2 The landing page",
              "paragraph": "`website/index.html` is the framework's page (its markup, header, stylesheet, script, icons and footer) with this project's content. Top to bottom it holds:",
              "hash": "fe0db77af176"
            }
          },
          {
            "text": "An integration test fails on a local link that leads to nothing on the site.",
            "ref": "plan.md#integration-set",
            "excerpt": {
              "ref": "plan.md#integration-set",
              "heading": "Integration set",
              "paragraph": "`integration/graphics/build/ProjectSiteLinksTest.kt`",
              "hash": "c17e7219983e"
            }
          },
          {
            "text": "A nonfunctional test holds the pages' accessibility basics.",
            "ref": "plan.md#nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#nonfunctional-set",
              "heading": "Nonfunctional set",
              "paragraph": "`nonfunctional/graphics/build/ProjectSitePagesTest.kt` runs over `ProjectSite.pages`, after asserting that `index.html` and `404.html` are among them. Each group is a private function from a text to a list of problems.",
              "hash": "43b70f64d7cf"
            }
          },
          {
            "text": "The same test fails on a script or a style loaded from another site.",
            "ref": "plan.md#nonfunctional-set",
            "excerpt": {
              "ref": "plan.md#nonfunctional-set",
              "heading": "Nonfunctional set",
              "paragraph": "`nonfunctional/graphics/build/ProjectSitePagesTest.kt` runs over `ProjectSite.pages`, after asserting that `index.html` and `404.html` are among them. Each group is a private function from a text to a list of problems.",
              "hash": "43b70f64d7cf"
            }
          }
        ],
        "defense": "Starting from SpartanLabsBuildFramework's page keeps the organization's sites alike and leaves only the content to write. Saying what exists, with one sentence on what is coming, keeps the wording that goes out of date small and in known places, and the cards keep each module's coordinates readable at a phone's width. The tests hold what a reader would hit first: a dead link, a missing accessibility basic, or a script or style from another site.",
        "steps": [
          {
            "id": "5.9 site",
            "what": "Take over the framework's page files at the named commit, make their listed edits, and write this project's content into `website/index.html` (§5.2, §6.1).",
            "files": [
              "website/index.html",
              "website/404.html",
              "website/robots.txt",
              "website/sitemap.xml",
              "website/assets/styles.css",
              "website/assets/site.js",
              "website/assets/favicon.svg"
            ],
            "check": "Each fetched file's blob matches the plan's table before it is edited.",
            "link": "plan.md#61-files-taken-from-spartanlabsbuildframework"
          },
          {
            "id": "5.9 checks",
            "what": "Write the shared reader of the site's pages and the two tests that run over it (§8).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/ProjectSite.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/ProjectSiteLinksTest.kt",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ProjectSitePagesTest.kt"
            ],
            "check": "`ProjectSiteLinksTest` and `ProjectSitePagesTest` pass, their negative controls included.",
            "link": "plan.md#integration-set"
          },
          {
            "id": "5.9 verification",
            "what": "Look at the assembled page in a browser at a desktop's and a phone's width (§8).",
            "files": [],
            "check": "The menu button opens and closes the menu, the theme button switches the theme and a reload keeps it.",
            "link": "plan.md#verification"
          }
        ],
        "tests": [
          "integration — `ProjectSiteLinksTest`: every local link on the pages, in `robots.txt` and in `sitemap.xml` leads to something on the site, in the exact case",
          "nonfunctional — `ProjectSitePagesTest`: the pages' structure and names, and no script, style or frame from another site"
        ],
        "risks": [
          "The \"still empty\" and pre-release wording goes out of date, and no test reads it; `website/README.md` lists the wording and the plan names the issue that replaces each part.",
          "The page loads the 726 KB logo for a mark of 56 pixels; accepted, because the organization keeps one identical file, and the logo's fixed box keeps the text from moving.",
          "No test runs `site.js`, and links to other sites are not checked; the buttons are checked by hand."
        ],
        "source": "plan.md §5.2, §6.1, §8, §9",
        "link": "plan.md#52-the-landing-page"
      },
      "options": [
        {
          "id": "what-exists",
          "name": "What exists, and one sentence on what is coming",
          "verdict": "accepted",
          "link": "plan.md#52-the-landing-page",
          "summary": "The purpose, the pre-release state, the three modules with their planned coordinates and the empty API reference, with one sentence that names what the Phase 1 stages bring and links the roadmap.",
          "source": "plan.md §5.2; the interview"
        },
        {
          "id": "section-on-phase-1",
          "name": "A section on the stages of Phase 1",
          "why": "Each stage that lands would put it out of date, and the roadmap already has them.",
          "verdict": "declined",
          "link": "plan.md#52-the-landing-page",
          "summary": "The same page with a section that lists what each stage of Phase 1 adds.",
          "source": "plan.md §5.2; the interview"
        },
        {
          "id": "later-phases",
          "name": "The later phases as well",
          "why": "The page would say more about plans than about what exists.",
          "verdict": "declined",
          "link": "plan.md#52-the-landing-page",
          "summary": "The same page, going on to the phases after the first release.",
          "source": "plan.md §5.2; the interview"
        },
        {
          "id": "module-table",
          "name": "The framework's table for the modules",
          "summary": "In place of one card per module.",
          "why": "At a phone's width it hides the coordinates and the description behind a sideways scroll.",
          "verdict": "declined",
          "link": "plan.md#52-the-landing-page",
          "source": "plan.md §5.2"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The browser tab's icon is this site's own, a square and a circle on the navy and bronze badge, in place of the icon of SpartanLabsBuildFramework's site.",
            "why": "The plan takes over an icon that shows the W of WebTools, which stands for nothing in a 2D graphics library.",
            "when": "Correction of Quality Review 1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The link and page tests have more negative controls than the plan lists: the addresses of `robots.txt` and the sitemap, more dead and good links, a page titled only inside an `svg`, a blank language, a second viewport and a `frame`.",
            "why": "The review found link and page rules that no control covered, so a rule could stop working without a test failing.",
            "when": "Correction of Quality Review 1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The site's test code, the shared reader and the three new test classes, `PagesWorkflowTest` among them, has about 720 lines, where the plan estimates about 300.",
            "why": "The negative controls take about half of the difference; the KDoc on the shared reader and the import regions are part of the rest.",
            "when": "stage Tests, then the Corrections of Quality Review 1 and 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Some narrower conditions of the link and page tests have no negative control, where the plan asks for one beside each scan: among them that an API dump is a file ending in `.api`, and the two rules that refuse a path with a `..` segment and an absolute path outside `/SpartanGraphics/`.",
            "why": "The two path rules change nothing when they are taken out, because the lookup in the exact letter case refuses the same paths again; the main rules all have a control.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          }
        ],
        "statements": [
          {
            "text": "`website/index.html` was built from SpartanLabsBuildFramework's page, with this project's own title, hero, module cards and API reference section; the 404 page, `robots.txt`, the sitemap, the stylesheet and the script came with it. The browser tab's icon is this project's own: a square and a circle.",
            "state": "amended"
          },
          {
            "text": "The page presents a pre-release library of three modules that hold no Kotlin source yet and says that nothing is published, so it has no install instructions.",
            "state": "as-planned"
          },
          {
            "text": "One sentence of the lede names what the Phase 1 stages bring, from the basic types to audio, and links the roadmap.",
            "state": "as-planned"
          },
          {
            "text": "`graphics-core`, `graphics-desktop` and `graphics-bom` each got a card with its coordinates, under a line that says the coordinates are planned.",
            "state": "as-planned"
          },
          {
            "text": "The section on the API reference says that the reference is still empty, because the modules have no public declarations yet, and links it.",
            "state": "as-planned"
          },
          {
            "text": "`ProjectSiteLinksTest` fails on a local link of a page, or an address in `robots.txt` or the sitemap, that leads to nothing on the site, a wrong letter case included. Both checks have negative controls for their main rules, that of the addresses beyond the plan's list; some narrower conditions have none. Its six tests pass.",
            "state": "amended"
          },
          {
            "text": "`ProjectSitePagesTest` holds each page's language, title, single main element and heading, zoomable viewport, an `alt` attribute on every image and a name for every button. A blank language, a second viewport and a page titled only inside an `svg` have controls beyond the plan's list; its seven tests pass. In a browser, at a desktop's and a phone's width, the menu and the theme button worked and a reload kept the theme.",
            "state": "amended"
          },
          {
            "text": "The same test fails when a page or one of the site's two stylesheets loads a script, a style or an embedded document from another site; its negative control covers each kind of load, a `frame` added in review.",
            "state": "amended"
          }
        ]
      }
    },
    {
      "id": "site-branding",
      "group": "Code",
      "name": "Logo and Dokka theme",
      "system": "documentation-pipeline",
      "where": "`docs/brand/`, `docs/dokka/styles/`, `build.gradle.kts`, `build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt`",
      "gap": {
        "kind": "missing",
        "summary": "The API pages carry no organization branding. They use Dokka's default theme with only a footer: the repository holds no logo and no stylesheet, and neither Dokka configuration names one.",
        "detail": "The theme has two places to go. The root block styles only the aggregate's own pages, and each module renders its pages with its own configuration in `Docs.kt`. CI also counts every file under `docs/` as documentation, so a pull request that changes only a logo or stylesheet there skips the job that renders the API site.",
        "evidence": [
          "2573266 — the tree has no `docs/brand/`, no `docs/dokka/` and no image or stylesheet file",
          "`build.gradle.kts:36-41` — the aggregate's HTML configuration sets a footer message and nothing else",
          "`build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt:103-106` — each module's own HTML configuration sets the same footer and nothing else",
          "`.github/workflows/ci.yml:64` — `docs/*` counts as documentation only when a pull request decides whether the four jobs run"
        ],
        "source": "The issue's proposed change; the organization's Dokka and project site standard, \"Branding\"",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/documentation/dokka.md#branding"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The organization's current logo is committed unchanged in `docs/brand/`.",
            "ref": "plan.md#61-files-taken-from-spartanlabsbuildframework",
            "excerpt": {
              "ref": "plan.md#61-files-taken-from-spartanlabsbuildframework",
              "heading": "6.1 Files taken from SpartanLabsBuildFramework",
              "paragraph": "Each of them but the logo comes from SpartanLabsBuildFramework's `main` at `c52685fd29fd5b9b512c3f2d9253ab9e242e9b18`, at the same path as here. Fetch a file byte for byte (Git Bash), then check that `git hash-object --no-filters <path>` prints its blob before making the listed edits:",
              "hash": "64cf2e5d321f"
            }
          },
          {
            "text": "SpartanLabsBuildFramework's Dokka stylesheet is taken over into `docs/dokka/styles/`.",
            "ref": "plan.md#61-files-taken-from-spartanlabsbuildframework",
            "excerpt": {
              "ref": "plan.md#61-files-taken-from-spartanlabsbuildframework",
              "heading": "6.1 Files taken from SpartanLabsBuildFramework",
              "paragraph": "Each of them but the logo comes from SpartanLabsBuildFramework's `main` at `c52685fd29fd5b9b512c3f2d9253ab9e242e9b18`, at the same path as here. Fetch a file byte for byte (Git Bash), then check that `git hash-object --no-filters <path>` prints its blob before making the listed edits:",
              "hash": "64cf2e5d321f"
            }
          },
          {
            "text": "The root script sets the theme for the aggregate's pages.",
            "ref": "plan.md#53-the-logo-and-the-dokka-theme",
            "excerpt": {
              "ref": "plan.md#53-the-logo-and-the-dokka-theme",
              "heading": "5.3 The logo and the Dokka theme",
              "paragraph": "The logo and the stylesheet are set twice: the root block styles the aggregate's pages, and each module renders its own pages with its own HTML configuration.",
              "hash": "259bd8c8c7e9"
            }
          },
          {
            "text": "`Docs.kt` sets it for each module's pages, which are also its javadoc jar.",
            "ref": "plan.md#53-the-logo-and-the-dokka-theme",
            "excerpt": {
              "ref": "plan.md#53-the-logo-and-the-dokka-theme",
              "heading": "5.3 The logo and the Dokka theme",
              "paragraph": "The logo and the stylesheet are set twice: the root block styles the aggregate's pages, and each module renders its own pages with its own HTML configuration.",
              "hash": "259bd8c8c7e9"
            }
          },
          {
            "text": "A cream outline around the logo keeps its navy lettering readable on the dark header.",
            "ref": "plan.md#53-the-logo-and-the-dokka-theme",
            "excerpt": {
              "ref": "plan.md#53-the-logo-and-the-dokka-theme",
              "heading": "5.3 The logo and the Dokka theme",
              "paragraph": "The logo and the stylesheet are set twice: the root block styles the aggregate's pages, and each module renders its own pages with its own HTML configuration.",
              "hash": "259bd8c8c7e9"
            }
          },
          {
            "text": "A pull request that changes only the logo or the stylesheet runs CI.",
            "ref": "plan.md#55-the-check-before-the-merge",
            "excerpt": {
              "ref": "plan.md#55-the-check-before-the-merge",
              "heading": "5.5 The check before the merge",
              "paragraph": "`ci.yml`'s job `Build (windows-latest)` gets a step \"Assemble the project site\" after the upload of the rendered API docs, so the docs can be inspected when the assembly fails, and before the upload of failure reports. It sets `shell: bash`, because the job's default shell is PowerShell. The assembled folder is thrown away. The `changes` filter counts `docs/brand/*` and `docs/dokka/*` as relevant; the new `case` line stands before `docs/*`, because the first match wins. Every change to `.github/workflows/ci.yml`:",
              "hash": "957418a510a7"
            }
          },
          {
            "text": "A test holds that the root script names the two theme files the modules use.",
            "ref": "plan.md#integration-set",
            "excerpt": {
              "ref": "plan.md#integration-set",
              "heading": "Integration set",
              "paragraph": "`integration/graphics/build/ProjectSiteLinksTest.kt`",
              "hash": "c17e7219983e"
            }
          }
        ],
        "defense": "Each module renders its own pages with its own configuration, so a theme set only at the root would never reach a module's pages or its javadoc jar. The two files are copies until the framework ships a shared theme, and they lie where its plugin looks. With the glow alone the word \"SPARTAN\" has a contrast of 1.0 to 1.3 on the dark header; the outline brings it to about 3 to 4.5 and follows whatever shape the logo has.",
        "steps": [
          {
            "id": "5.9 theme",
            "what": "Commit the logo and the stylesheet, and load both in the root script and, through two constants of `SpartanBuild`, in `Docs.kt` (§5.3, §6.1).",
            "files": [
              "docs/brand/spartan-laboratories-logo.png",
              "docs/dokka/styles/dokka-styles.css",
              "build.gradle.kts",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/SpartanBuild.kt"
            ],
            "check": "The render succeeds, and the aggregate's page links `styles/dokka-styles.css` and holds the logo.",
            "link": "plan.md#53-the-logo-and-the-dokka-theme"
          },
          {
            "id": "5.9 workflows",
            "what": "Count `docs/brand/` and `docs/dokka/` as relevant in the `changes` filter of `ci.yml` (§5.5).",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "The filter's `case` lines, run on sample paths, call the logo and the stylesheet relevant and a plan document not.",
            "link": "plan.md#55-the-check-before-the-merge"
          },
          {
            "id": "5.9 checks",
            "what": "Add the theme files' test to `RepositoryContractTest` (§8).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt"
            ],
            "check": "The test passes: both files exist and the root script names the same two paths.",
            "link": "plan.md#integration-set"
          },
          {
            "id": "5.9 verification",
            "what": "Render a throwaway copy with one declaration in `graphics-core`, and look at both headers in a browser (§8).",
            "files": [],
            "check": "The module's page links the stylesheet, the `graphics-core-jvm` javadoc jar holds both files, and \"SPARTAN\" can be read in the light and the dark theme.",
            "link": "plan.md#verification"
          }
        ],
        "tests": [
          "integration — `RepositoryContractTest`: the two theme files exist and the root script names the paths `SpartanBuild` holds",
          "nonfunctional — `ProjectSitePagesTest`: neither stylesheet loads anything from another site"
        ],
        "risks": [
          "No test holds that `Docs.kt` gives a module's pages the theme: no module has a page yet, so it is checked by hand until #4 adds the first declaration.",
          "The stylesheet overrides Dokka's own rules; the reference is looked at again at every Dokka version bump.",
          "Each javadoc jar grows by the logo's 726 KB once its module has a declaration; accepted, as the standard brands the reference."
        ],
        "source": "plan.md §5.3, §5.5, §6.1, §8, §9",
        "link": "plan.md#53-the-logo-and-the-dokka-theme"
      },
      "options": [
        {
          "id": "root-and-modules",
          "name": "The theme at the root and in each module",
          "verdict": "accepted",
          "link": "plan.md#53-the-logo-and-the-dokka-theme",
          "summary": "The root block styles the aggregate's pages and `Docs.kt` each module's, both naming the same two files.",
          "source": "plan.md §5.3"
        },
        {
          "id": "root-only",
          "name": "The theme only at the root",
          "why": "The module pages and the javadoc jars would keep Dokka's look.",
          "verdict": "declined",
          "link": "plan.md#53-the-logo-and-the-dokka-theme",
          "summary": "One place to set the logo and the stylesheet, the aggregate's own configuration.",
          "source": "plan.md §5.3"
        },
        {
          "id": "shared-theme",
          "name": "Waiting for SpartanLabsBuildFramework's shared theme",
          "why": "It comes after that framework's first release, and until then the reference would have no theme.",
          "verdict": "deferred",
          "link": "plan.md#53-the-logo-and-the-dokka-theme",
          "summary": "The theme arrives with the framework's publishing plugin, and this repository keeps no copy.",
          "wins": "Once the framework's first release ships it: the files lie at the paths its plugin looks in, so the later move changes no path.",
          "source": "plan.md §5.3"
        },
        {
          "id": "brighter-glow",
          "name": "A brighter or wider glow behind the logo's lettering",
          "summary": "In place of the outline around the logo.",
          "why": "It shows as a lit plate on the header, and its place and size would have to follow each new drawing of the logo.",
          "verdict": "declined",
          "link": "plan.md#53-the-logo-and-the-dokka-theme",
          "source": "plan.md §5.3"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "text": "`docs/brand/spartan-laboratories-logo.png` was committed byte for byte: its blob is the one the plan names.",
            "state": "as-planned"
          },
          {
            "text": "`docs/dokka/styles/dokka-styles.css` was taken over from SpartanLabsBuildFramework, with its header comment and the rule of the logo changed as the plan lists.",
            "state": "as-planned"
          },
          {
            "text": "The HTML configuration in the root `build.gradle.kts` loads the stylesheet and the logo; the rendered reference links the stylesheet after Dokka's own and holds the logo.",
            "state": "as-planned"
          },
          {
            "text": "`Docs.kt` loads both for each module through two new constants of `SpartanBuild`. No module has a page of its own yet, so this was checked by hand: a module's page and its javadoc jars carried the theme.",
            "state": "as-planned"
          },
          {
            "text": "Both stylesheets draw a cream outline around the logo's shape. In a browser, in the light and the dark theme, the lettering could be read on the landing page's header and on the reference's.",
            "state": "as-planned"
          },
          {
            "text": "The `changes` job of `ci.yml` counts `docs/brand/` and `docs/dokka/` as relevant to the build; run by hand on sample paths, the filter sorted them as planned.",
            "state": "as-planned"
          },
          {
            "text": "A new test in `RepositoryContractTest` holds that both theme files exist and that the root script names the two paths `SpartanBuild` holds; it passes.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "pages-workflow",
      "group": "Release",
      "name": "Pages workflow",
      "system": "documentation-pipeline",
      "where": "`.github/workflows/pages.yml`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing deploys the API site. CI renders it on each build and keeps it only as a downloadable artifact for 14 days; no workflow puts a landing page and the reference together and publishes them on a push to `main`.",
        "detail": "The standard sets the workflow's shape: `website/` at the root, `build/dokka/html` at `/api/`, a failure when that output is missing, a `.nojekyll` file, the deploy permissions on the deploy job only, and no deployment cancelling another.",
        "evidence": [
          "2573266 — `.github/workflows/` holds `ci.yml` alone",
          "`.github/workflows/ci.yml:97-105` — the Windows job runs `:dokkaGeneratePublicationHtml` and uploads `build/dokka/html` as the artifact `api-docs-html`, kept 14 days",
          "`.github/workflows/ci.yml:27-28` — the workflow's only permission is `contents: read`, so no job in it can deploy to GitHub Pages"
        ],
        "source": "The issue's proposed change; the organization's Dokka and project site standard, \"The site\"",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/documentation/dokka.md#the-site"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`pages.yml` publishes the site on each push to `main`.",
            "ref": "plan.md#56-publishing-the-site",
            "excerpt": {
              "ref": "plan.md#56-publishing-the-site",
              "heading": "5.6 Publishing the site",
              "paragraph": "`.github/workflows/pages.yml`:",
              "hash": "f918d1572f30"
            }
          },
          {
            "text": "Both workflows assemble the site with one script, `.github/scripts/assemble-site.sh`.",
            "ref": "plan.md#54-assembling-the-site",
            "excerpt": {
              "ref": "plan.md#54-assembling-the-site",
              "heading": "5.4 Assembling the site",
              "paragraph": "One script, `.github/scripts/assemble-site.sh`, run by both workflows and by hand:",
              "hash": "5e9061c675ac"
            }
          },
          {
            "text": "The script fails and names the page when the reference lacks one it should have.",
            "ref": "plan.md#54-assembling-the-site",
            "excerpt": {
              "ref": "plan.md#54-assembling-the-site",
              "heading": "5.4 Assembling the site",
              "paragraph": "One script, `.github/scripts/assemble-site.sh`, run by both workflows and by hand:",
              "hash": "5e9061c675ac"
            }
          },
          {
            "text": "`Build (windows-latest)` runs the script on the reference it renders, so a site that cannot be assembled stops the merge.",
            "ref": "plan.md#55-the-check-before-the-merge",
            "excerpt": {
              "ref": "plan.md#55-the-check-before-the-merge",
              "heading": "5.5 The check before the merge",
              "paragraph": "`ci.yml`'s job `Build (windows-latest)` gets a step \"Assemble the project site\" after the upload of the rendered API docs, so the docs can be inspected when the assembly fails, and before the upload of failure reports. It sets `shell: bash`, because the job's default shell is PowerShell. The assembled folder is thrown away. The `changes` filter counts `docs/brand/*` and `docs/dokka/*` as relevant; the new `case` line stands before `docs/*`, because the first match wins. Every change to `.github/workflows/ci.yml`:",
              "hash": "957418a510a7"
            }
          },
          {
            "text": "The list of `main`'s required checks stays as it is.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The standard is the organization's Dokka and project sites page.",
              "hash": "55597e4859b3"
            }
          },
          {
            "text": "Only the deploy job holds the permissions to deploy.",
            "ref": "plan.md#56-publishing-the-site",
            "excerpt": {
              "ref": "plan.md#56-publishing-the-site",
              "heading": "5.6 Publishing the site",
              "paragraph": "`.github/workflows/pages.yml`:",
              "hash": "f918d1572f30"
            }
          },
          {
            "text": "Only `main` is ever deployed.",
            "ref": "plan.md#56-publishing-the-site",
            "excerpt": {
              "ref": "plan.md#56-publishing-the-site",
              "heading": "5.6 Publishing the site",
              "paragraph": "`.github/workflows/pages.yml`:",
              "hash": "f918d1572f30"
            }
          },
          {
            "text": "A deployment that has started is never cancelled.",
            "ref": "plan.md#56-publishing-the-site",
            "excerpt": {
              "ref": "plan.md#56-publishing-the-site",
              "heading": "5.6 Publishing the site",
              "paragraph": "`.github/workflows/pages.yml`:",
              "hash": "f918d1572f30"
            }
          },
          {
            "text": "An integration test holds the workflow's permissions and its concurrency.",
            "ref": "plan.md#integration-set",
            "excerpt": {
              "ref": "plan.md#integration-set",
              "heading": "Integration set",
              "paragraph": "`integration/graphics/build/ProjectSiteLinksTest.kt`",
              "hash": "c17e7219983e"
            }
          }
        ],
        "defense": "One script means the check before the merge tests exactly what the deployment runs. The Windows job already renders the reference and is already required, so assembling there stops a broken site with no new job, no second render and no change to `main`'s protection. With the write permissions on the deploy job alone, the job that runs Gradle holds no token that can deploy.",
        "steps": [
          {
            "id": "5.9 workflows",
            "what": "Write the assembly script, the \"Assemble the project site\" step in `Build (windows-latest)`, and `pages.yml` (§5.4 to §5.6).",
            "files": [
              ".github/scripts/assemble-site.sh",
              ".github/workflows/ci.yml",
              ".github/workflows/pages.yml"
            ],
            "check": "The script assembles `build/site/` from a render, with the reference under `api/` and without `website/README.md`.",
            "link": "plan.md#54-assembling-the-site"
          },
          {
            "id": "5.9 checks",
            "what": "Write `PagesWorkflowTest` over every workflow file (§8).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/PagesWorkflowTest.kt"
            ],
            "check": "The test passes, and its negative control finds a deploy permission on a build job.",
            "link": "plan.md#integration-set"
          },
          {
            "id": "5.9 verification",
            "what": "Run the script's two failure paths in a folder outside the repository (§8).",
            "files": [],
            "check": "Each exits 1, names the missing page and leaves no `build/site/`.",
            "link": "plan.md#verification"
          }
        ],
        "tests": [
          "integration — `PagesWorkflowTest`: the two deploy permissions stand once each, in the deploy job; deployments never cancel one another; only `main` deploys; both workflows run the script"
        ],
        "risks": [
          "The first render on Linux comes with the first deployment, after the merge; a failure there publishes nothing and leaves `main` as it is, and SpartanLabsBuildFramework renders on Linux with the same Dokka version.",
          "The script finds the modules by the pattern of the root script's `dokka(project(...))` lines; a comment there says they stay one per line as written.",
          "A module whose only public declarations are hidden from Dokka fails the assembly; the required check says so before the merge and names the page.",
          "No test runs the script's failure paths; they are checked by hand."
        ],
        "source": "plan.md §3, §5.4, §5.5, §5.6, §8, §9",
        "link": "plan.md#56-publishing-the-site"
      },
      "options": [
        {
          "id": "one-script",
          "name": "One script that both workflows run",
          "verdict": "accepted",
          "link": "plan.md#54-assembling-the-site",
          "summary": "`ci.yml` on Windows, `pages.yml` on Linux and a developer by hand all run `.github/scripts/assemble-site.sh`.",
          "source": "plan.md §5.4"
        },
        {
          "id": "inline-commands",
          "name": "The commands inline in each workflow",
          "why": "Two copies drift apart, and the check before the merge would test another text than the one that publishes.",
          "verdict": "declined",
          "link": "plan.md#54-assembling-the-site",
          "summary": "Each workflow carries the copy commands in its own step, as SpartanLabsBuildFramework's does.",
          "source": "plan.md §5.4"
        },
        {
          "id": "gradle-task",
          "name": "A Gradle task",
          "why": "It is build logic for what the standard has the workflow do, in the area the framework's publishing plugin is to take over.",
          "verdict": "declined",
          "link": "plan.md#54-assembling-the-site",
          "summary": "The build assembles the site itself.",
          "source": "plan.md §5.4"
        },
        {
          "id": "composite-action",
          "name": "A composite action",
          "why": "It cannot be run on a developer's machine.",
          "verdict": "declined",
          "link": "plan.md#54-assembling-the-site",
          "summary": "The commands in a GitHub action of this repository that both workflows call.",
          "source": "plan.md §5.4"
        },
        {
          "id": "separate-linux-job",
          "name": "A separate Linux job for the check before the merge",
          "summary": "In place of a step in the Windows job.",
          "why": "Not required, it lets a broken site be merged; required, it changes the list of required checks and renders the reference a second time.",
          "verdict": "declined",
          "link": "plan.md#55-the-check-before-the-merge",
          "source": "plan.md §5.5; the interview"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`.github/workflows/pages.yml` renders the reference, assembles the site and deploys it on each push to `main`. One comment in it differs from the plan's: `ci.yml` assembles the site on every pull request that changes more than documentation. Its first run, which the merge started, built and deployed the site in under two and a half minutes.",
            "state": "amended"
          },
          {
            "text": "`.github/scripts/assemble-site.sh` was written as the plan gives it, and `ci.yml` and `pages.yml` both run it.",
            "state": "as-planned"
          },
          {
            "text": "The script stops and names the page when the reference has no index page, or no page for a module with a public declaration. No test runs this; it was checked by hand.",
            "state": "as-planned"
          },
          {
            "text": "`Build (windows-latest)` got the step \"Assemble the project site\" after the upload of the rendered reference, so a site that cannot be assembled fails a required check. The two comments on the Gradle cache in `ci.yml` were reworded, because `pages.yml` writes the cache too.",
            "state": "amended"
          },
          {
            "text": "The change adds a step to an existing job and no job to `ci.yml`, so the list of `main`'s required checks stayed as it was.",
            "state": "as-planned"
          },
          {
            "text": "The workflow itself can only read the repository; `pages: write` and `id-token: write` stand on the deploy job alone.",
            "state": "as-planned"
          },
          {
            "text": "The deploy job runs only for `main`. Started by hand on another branch, the workflow builds that branch's site and publishes nothing.",
            "state": "as-planned"
          },
          {
            "text": "The runs for one branch wait for one another, with `cancel-in-progress: false`, so a deployment that has started is never cancelled.",
            "state": "as-planned"
          },
          {
            "text": "`PagesWorkflowTest` holds the permissions across every workflow file, the concurrency, the deploy job's conditions and the shared script. It finds a permission in every ordinary spelling, quoted or inside braces, and counts the conditions only on the deploy job itself. Both rules have a negative control, a job after the deploy job included; the checks that compare a file as it stands have none. Its seven tests pass.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "The permission rule of `PagesWorkflowTest` also reads a scope with its key or value in quotes, with more spaces around the colon, or inside braces, where the plan names the text `pages: write`.",
            "why": "The review found that a deploy permission written in quotes on another job would not be seen.",
            "when": "Correction of Quality Review 1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The deploy job's conditions, `needs:` and `if:`, count only as keys of the job itself and have a negative control of their own.",
            "why": "The rule accepted a condition at any depth of the job; on a step it skips that step alone, and the job still runs.",
            "when": "Correction of Quality Review 1",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The two comments on the Gradle cache in `ci.yml`, which the plan leaves as they were, are reworded.",
            "why": "They called the push to `main` in `ci.yml` the only place the cache is written, and that run the cache's writer; the same push starts `pages.yml`, which writes it too.",
            "when": "Corrections of Quality Review 1 and 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The comment in `pages.yml` on the assembly script says that `ci.yml` runs it on every pull request that changes more than documentation, where the plan's text says every pull request.",
            "why": "A pull request that changes only documentation skips the job that runs the script.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The negative controls of the permission rule and of the deploy job's conditions also hold that a job after the deploy job does not count as part of it.",
            "why": "The review found no control for where the deploy job ends, so the test could have taken a later job's lines for the deploy job's.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The checks of `PagesWorkflowTest` that compare a file as it stands have no negative control: the `contents: read` of `pages.yml`, its concurrency group and the assembly script's line in both workflows. Nor has the condition that a scope's key is read whole.",
            "why": "The controls cover the main rules, the deployment's scopes and the deploy job's conditions; the as-built record now names what has none.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "pages-setting",
      "group": "Release",
      "name": "GitHub Pages setting",
      "system": "repository-governance",
      "where": "GitHub repository settings (no file)",
      "gap": {
        "kind": "missing",
        "summary": "GitHub Pages is not enabled for the repository. A deploy workflow has nowhere to publish until GitHub Pages is on with GitHub Actions as its source, and that is a repository setting no file in the tree can make.",
        "evidence": [
          "GitHub's API answers 404 for the repository's GitHub Pages site (`repos/SpartanLaboratories/SpartanGraphics/pages`, read 2026-12-24 UTC)",
          "The repository's homepage field on GitHub is empty (read at the same time)"
        ],
        "source": "The issue's proposed change; the organization's Dokka and project site standard, \"The site\"",
        "link": "https://github.com/SpartanLaboratories/.github/blob/main/documentation/dokka.md#the-site"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "GitHub Pages is turned on with GitHub Actions as its source.",
            "ref": "plan.md#57-turning-github-pages-on",
            "excerpt": {
              "ref": "plan.md#57-turning-github-pages-on",
              "heading": "5.7 Turning GitHub Pages on",
              "paragraph": "Pages is a repository setting, made outside the tree: source \"GitHub Actions\" (`build_type=workflow`), no source branch, no custom domain.",
              "hash": "e365db92d471"
            }
          },
          {
            "text": "It is turned on just before the merge, whose push to `main` starts the first deployment.",
            "ref": "plan.md#57-turning-github-pages-on",
            "excerpt": {
              "ref": "plan.md#57-turning-github-pages-on",
              "heading": "5.7 Turning GitHub Pages on",
              "paragraph": "Pages is a repository setting, made outside the tree: source \"GitHub Actions\" (`build_type=workflow`), no source branch, no custom domain.",
              "hash": "e365db92d471"
            }
          },
          {
            "text": "The procedure writes nothing when GitHub Pages is already on.",
            "ref": "plan.md#57-turning-github-pages-on",
            "excerpt": {
              "ref": "plan.md#57-turning-github-pages-on",
              "heading": "5.7 Turning GitHub Pages on",
              "paragraph": "Pages is a repository setting, made outside the tree: source \"GitHub Actions\" (`build_type=workflow`), no source branch, no custom domain.",
              "hash": "e365db92d471"
            }
          }
        ],
        "defense": "The merge's push to `main` starts the first deployment, which fails while GitHub Pages is off, as SpartanLabsBuildFramework's first one did. Turning it on just before the merge lets the first deployment succeed and needs no stored secret. The procedure stops before its one write when the repository is not the expected one or GitHub Pages is already on.",
        "steps": [
          {
            "id": "5.7 before the merge",
            "what": "Run the guarded procedure that sets GitHub Actions as the source (§5.7).",
            "files": [],
            "check": "Its last line prints `workflow https://spartanlaboratories.github.io/SpartanGraphics/`.",
            "link": "plan.md#57-turning-github-pages-on"
          },
          {
            "id": "5.7 after the merge",
            "what": "Read the first deployment and the published addresses (§5.7).",
            "files": [],
            "check": "The `pages.yml` run on `main` succeeds; the root, `/api/` and the logo answer 200, and `/README.md` answers 404.",
            "link": "plan.md#57-turning-github-pages-on"
          }
        ],
        "tests": [
          "none: a repository setting has no test; the procedure's last line and the addresses after the merge are its check"
        ],
        "risks": [
          "GitHub is expected to create the `github-pages` environment with a rule that lets `main` deploy, as in the organization's other sites; if it does not, §5.8 names the rule to set and the run to start again.",
          "The procedure needs a GitHub login with administrator rights on the repository."
        ],
        "source": "plan.md §3, §5.7, §5.8",
        "link": "plan.md#57-turning-github-pages-on"
      },
      "options": [
        {
          "id": "before-the-merge",
          "name": "Turned on just before the merge",
          "verdict": "accepted",
          "link": "plan.md#57-turning-github-pages-on",
          "summary": "One guarded write through GitHub's API once the change is built and verified; the setting alone publishes nothing.",
          "source": "plan.md §5.7"
        },
        {
          "id": "after-the-merge",
          "name": "Turned on after the merge",
          "why": "The first deployment fails and has to be run again.",
          "verdict": "declined",
          "link": "plan.md#57-turning-github-pages-on",
          "source": "plan.md §5.7"
        },
        {
          "id": "by-the-workflow",
          "name": "Turned on by the workflow with `actions/configure-pages`",
          "why": "It needs a token other than `GITHUB_TOKEN`, a stored secret this repository does not have.",
          "verdict": "declined",
          "link": "plan.md#57-turning-github-pages-on",
          "summary": "The workflow turns the setting on itself at its first run.",
          "source": "plan.md §5.7"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "GitHub Pages was turned on for the repository with GitHub Actions as its source; GitHub's API answers `workflow` as the site's build type.",
            "state": "as-planned"
          },
          {
            "text": "It was turned on just before the merge, once the required checks had passed. The merge's push to `main` started the first deployment, which succeeded: the root, `/api/` and the logo answer 200 and `/README.md` answers 404, as planned, and GitHub made the `github-pages` environment with a rule that lets `main` deploy.",
            "state": "as-planned",
            "ref": "consequences.md#61-after-the-merge",
            "excerpt": {
              "ref": "consequences.md#61-after-the-merge",
              "heading": "6.1 After the merge",
              "paragraph": "The merge's push to `main` starts the first deployment, which also settles the first two assumptions of plan 3. Until a deployment has succeeded, the site's address answers 404. The third assumption held: the framework's files were taken at the commit plan 6.1 names.",
              "hash": "d810660ceea2"
            }
          },
          {
            "text": "The procedure ran once, as the plan gives it. It found GitHub Pages off, so it made its one write; had GitHub Pages been on already, it would have stopped before that write.",
            "state": "as-planned"
          }
        ]
      }
    },
    {
      "id": "site-in-the-documents",
      "group": "Documents",
      "name": "The site in the repository's documents",
      "system": "repository-docs-and-rules",
      "where": "`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The repository's documents know the API site only as a local build output. The README and `CONTRIBUTING.md` give the command that writes it to `build/dokka/html/`; none of them links a published site or says how one is deployed.",
        "evidence": [
          "`README.md:49` — the API site is a command's output in `build/dokka/html/`",
          "`CONTRIBUTING.md:96` — the same command, described as the aggregated API site in `build/dokka/html/`",
          "`CHANGELOG.md:29-31` — the unreleased entry lists the javadoc jars and the local API site, no published one"
        ],
        "source": "The repository's documents at the baseline"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`README.md` links the site and its API reference.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Levels. Level 1: KDoc and line comments in `Docs.kt`, `SpartanBuild.kt` and the root script, the comments of the two workflows and of the script, and the test classes' KDoc. Level 2: the generated API reference gets its theme; its content does not change. Level 3: the documents below and the landing page. Level 4: the dashboards under `docs/dashboards/`, refreshed from the built state. `documentation-pipeline` gains the project site, its script and its workflow; `build-definition`, `convention-layer`, `build-logic-test-suite`, `ci-workflow` and `repository-docs-and-rules` each cover a file …",
              "hash": "d8e70706a547"
            }
          },
          {
            "text": "`CONTRIBUTING.md` gets a section on publishing the site, with what to do when a deployment fails.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Levels. Level 1: KDoc and line comments in `Docs.kt`, `SpartanBuild.kt` and the root script, the comments of the two workflows and of the script, and the test classes' KDoc. Level 2: the generated API reference gets its theme; its content does not change. Level 3: the documents below and the landing page. Level 4: the dashboards under `docs/dashboards/`, refreshed from the built state. `documentation-pipeline` gains the project site, its script and its workflow; `build-definition`, `convention-layer`, `build-logic-test-suite`, `ci-workflow` and `repository-docs-and-rules` each cover a file …",
              "hash": "d8e70706a547"
            }
          },
          {
            "text": "`website/README.md` describes the page's files and the wording that will go out of date.",
            "ref": "plan.md#62-new-files",
            "excerpt": {
              "ref": "plan.md#62-new-files",
              "heading": "6.2 New files",
              "paragraph": "`.github/scripts/assemble-site.sh`: verbatim in 5.4. · `.github/workflows/pages.yml`: verbatim in 5.6. · `website/README.md`: rewritten, with these sections. · *Project website* (the title and lead): the source of the site at its address; a static landing page with no build step and no site generator; the files are published as they are, with the two additions of the table; this README is not published. A table of the files: `index.html` (its content, as 5.2 lists it); `assets/styles.css`, `assets/site.js` and `assets/favicon.svg` (taken from SpartanLabsBuildFramework's site so that the …",
              "hash": "6307cb271063"
            }
          },
          {
            "text": "`CHANGELOG.md` gets the site and the theme under \"Unreleased\".",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Levels. Level 1: KDoc and line comments in `Docs.kt`, `SpartanBuild.kt` and the root script, the comments of the two workflows and of the script, and the test classes' KDoc. Level 2: the generated API reference gets its theme; its content does not change. Level 3: the documents below and the landing page. Level 4: the dashboards under `docs/dashboards/`, refreshed from the built state. `documentation-pipeline` gains the project site, its script and its workflow; `build-definition`, `convention-layer`, `build-logic-test-suite`, `ci-workflow` and `repository-docs-and-rules` each cover a file …",
              "hash": "d8e70706a547"
            }
          }
        ],
        "defense": "`CONTRIBUTING.md` already holds the CI and branch protection rules, so the GitHub Pages setting and the steps for a failed deployment stand beside what they belong to, in one place. `website/README.md` stays with the page: its files, its checks, and the wording that later work has to replace.",
        "steps": [
          {
            "id": "5.9 site",
            "what": "Rewrite `website/README.md`: the page's files, the wording that goes out of date, its checks, and how to look at it locally (§6.2).",
            "files": [
              "website/README.md"
            ],
            "check": "It links `CONTRIBUTING.md`'s \"Project site\" section, and the assembled site does not hold it.",
            "link": "plan.md#62-new-files"
          },
          {
            "id": "5.9 documents",
            "what": "Bring `CONTRIBUTING.md` up to date: the new \"Project site\" section, the commands, the CI rules, and the card a new module gets (§7).",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "The commands it quotes are those the workflows and the tests run.",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "5.9 last",
            "what": "After the stages, link the site in `README.md` and enter it in `CHANGELOG.md` (§7).",
            "files": [
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "Both are written from the built state.",
            "link": "plan.md#7-documentation-impact"
          }
        ],
        "tests": [
          "none of its own: the documents are read against the built workflows and tests"
        ],
        "risks": [
          "`README.md`'s line and the page both say the reference is still empty; #4 replaces both with the first declaration.",
          "The page's sentence on what is coming follows `README.md`'s status paragraph; the two change together, and no test holds them equal."
        ],
        "source": "plan.md §6.2, §7",
        "link": "plan.md#7-documentation-impact"
      },
      "options": [
        {
          "id": "publishing-in-contributing",
          "name": "Publishing described in `CONTRIBUTING.md`",
          "verdict": "accepted",
          "link": "plan.md#62-new-files",
          "summary": "A \"Project site\" section beside the CI rules, with `website/README.md` describing only the page; the two link each other.",
          "source": "plan.md §6.2"
        },
        {
          "id": "publishing-in-website-readme",
          "name": "Publishing described in `website/README.md`, as SpartanLabsBuildFramework has it",
          "why": "The setting and the steps for a failed deployment would stand apart from the CI rules they belong to.",
          "verdict": "declined",
          "link": "plan.md#62-new-files",
          "source": "plan.md §6.2"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "`README.md` links the site and its API reference under the status paragraph and says that the reference is still empty; the comment on the Dokka command says that each push to `main` publishes it. The status paragraph now says that nothing is on Maven Central yet, in place of nothing being published.",
            "state": "amended"
          },
          {
            "text": "`CONTRIBUTING.md` got the section \"Project site\": how the site is published, the GitHub Pages setting, and a table of what to do when a deployment fails. Its layout, commands, checks, module steps, CI rules and release notes name the site too. The step for the organization's page in \"Releasing\" also links the repository that holds the page's source.",
            "state": "amended"
          },
          {
            "text": "`website/README.md` was rewritten: what each file of the page is, which wording will go out of date and when, what the site's checks hold and how to look at it locally. It names three additions to the published files, where the plan has two.",
            "state": "amended"
          },
          {
            "text": "`CHANGELOG.md` lists the site, with the API reference under `/api/`, and the logo and the stylesheet under \"Unreleased\", and says that a change to `docs/brand/` or `docs/dokka/` does not count as documentation. It adds that a module's javadoc jars stay empty until it has a public declaration.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`README.md` and `CHANGELOG.md` say that nothing is on Maven Central yet, where they said that nothing is published yet. The changelog's entry on the logo and the stylesheet adds that a module's javadoc jars stay empty until it has a public declaration, and its entry on the site names the API reference under `/api/`.",
            "why": "The merge publishes the site, so the older words would no longer be true, and the javadoc jars hold no page today.",
            "when": "Document step",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The step for the organization's page in `CONTRIBUTING.md`, \"Releasing\", also links the repository that holds the page's source.",
            "why": "A reader could not tell where that page is kept.",
            "when": "Document step",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`website/README.md` names three additions to the published files, where the plan has two: the logo, the API reference and the empty `.nojekyll`.",
            "why": "The assembly script makes all three.",
            "when": "Document step",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Every push to `main` publishes a new, public project site with the API reference of `main`. Nothing goes to Maven Central and no version moves; the javadoc jars carry the theme from the first release on. CI now stops a merge that would leave the site impossible to assemble, break one of its links or give another job the right to deploy.",
    "none": null,
    "release": {
      "bump": "none",
      "version": "0.1.0-SNAPSHOT",
      "note": "nothing is published to a registry; the first release, `0.1.0`, is the first to carry the theme",
      "nothingPublished": true
    },
    "downstream": [
      {
        "who": "Readers of the project site",
        "kind": "consumer",
        "system": "documentation-pipeline",
        "effect": "additive",
        "summary": "The landing page and the API reference are new at `https://spartanlaboratories.github.io/SpartanGraphics/`, and each push to `main` replaces them. The reference is that of `main`, so once a version is released it can be ahead of it.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "The javadoc jars",
        "kind": "artifact",
        "system": "documentation-pipeline",
        "effect": "additive",
        "summary": "Each gains the logo and the stylesheet as soon as its module has a declaration, about 1.2 MB with a single class, of which the logo is 726 KB. `graphics-core` has three; the jar of a module without source stays empty.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "who": "Contributors",
        "kind": "operator",
        "system": "ci-workflow",
        "effect": "behaviour",
        "summary": "A pull request that changes only the logo or the stylesheet now runs all four CI jobs. One that leaves the site impossible to assemble, breaks a local link or an accessibility basic, or gives another workflow a deploy permission fails a required check.",
        "link": "consequences.md#31-in-the-repository"
      },
      {
        "who": "The maintainer",
        "kind": "operator",
        "system": "repository-governance",
        "effect": "additive",
        "compat": "notable",
        "summary": "GitHub Pages is on and GitHub adds the `github-pages` environment. Each push to `main` starts a second workflow run beside CI; it is no required check, so its failure shows on the commit and stops nothing. The protection of `main` is unchanged.",
        "link": "consequences.md#32-on-github"
      },
      {
        "who": "The later stages of Phase 1 (G2 to G7)",
        "kind": "system",
        "system": "documentation-pipeline",
        "effect": "additive",
        "compat": "notable",
        "summary": "The page describes a library without code or a release, so each stage that lands makes some of its wording out of date. New modules get a card, and #4's first declarations bring the reference's first pages.",
        "link": "consequences.md#51-issues"
      },
      {
        "who": "Consumers of the library",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "None exist: nothing is published to a registry and the site has no install instructions. A build that includes this one is not affected, as the theme is read only when Dokka renders.",
        "link": "consequences.md#33-consumers"
      },
      {
        "who": "SpartanLabsBuildFramework",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "The site's pages, script and stylesheets are copies of its own at one commit, so a change in either repository reaches nothing in the other. Its multiplatform plugin and its shared theme take over this repository's theme lines and files later.",
        "link": "consequences.md#2-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "Contributors",
        "system": "documentation-pipeline",
        "need": "required",
        "summary": "Keep each `dokka(project(...))` line of the root script on a line of its own as written, give a new module a card on the landing page, and name a new workflow that needs a deploy permission in `PagesWorkflowTest`'s rule.",
        "link": "consequences.md#31-in-the-repository"
      },
      {
        "who": "The later stages of Phase 1 (G2 to G7)",
        "system": "documentation-pipeline",
        "need": "required",
        "summary": "Take what a stage adds out of the page's sentence on what is coming, with the same sentence in `README.md`. #4 also replaces the \"still empty\" note, and #9 the pre-release wording.",
        "link": "consequences.md#51-issues"
      },
      {
        "who": "The organization's other sites",
        "system": null,
        "need": "optional",
        "summary": "A site that takes the current logo needs its outline as well, or the logo's navy lettering cannot be read on the site's dark header. SpartanLabsBuildFramework's site and API reference have the outline; those of WebTools and KotlinBottools do not have it yet.",
        "link": "consequences.md#62-issues-in-other-repositories"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "entry": "adaptation.2",
        "what": "SpartanLabsBuildFramework's site and API reference have the logo's outline already; WebTools and KotlinBottools are the two that still need it.",
        "why": "The unreadable lettering was reported in all three repositories while this change was built, and SpartanLabsBuildFramework fixed its own before this one landed.",
        "when": "At the landing, from the reconciled documents",
        "link": "consequences.md#62-issues-in-other-repositories"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "2573266",
        "merge": "54c1f62",
        "from": "git"
      },
      "dumps": [
        {
          "path": "graphics-core/api/graphics-core.api",
          "module": "graphics-core",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        },
        {
          "path": "graphics-desktop/api/graphics-desktop.api",
          "module": "graphics-desktop",
          "changed": false,
          "before": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "after": {
            "lines": 0,
            "classes": 0,
            "members": 0
          },
          "classes": {
            "added": [],
            "removed": []
          },
          "members": {
            "added": 0,
            "removed": []
          },
          "addedKinds": {},
          "seams": []
        }
      ]
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-24T03:36:49Z",
    "added": [
      {
        "class": "ProjectSiteLinksTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/ProjectSiteLinksTest.kt",
        "tests": 6,
        "rows": [
          "landing-page",
          "site-branding"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T03:35:54Z"
        }
      },
      {
        "class": "PagesWorkflowTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/PagesWorkflowTest.kt",
        "tests": 7,
        "rows": [
          "pages-workflow"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T03:35:54Z"
        }
      },
      {
        "class": "ProjectSitePagesTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ProjectSitePagesTest.kt",
        "tests": 7,
        "rows": [
          "landing-page",
          "site-branding"
        ],
        "stage": "Quality Review 3 fixes",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T03:35:54Z"
        }
      }
    ],
    "amended": [
      {
        "class": "RepositoryContractTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt",
        "tests": 16,
        "rows": [
          "site-branding"
        ],
        "stage": "checks",
        "result": {
          "state": "passed",
          "passed": 16,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-24T03:35:54Z"
        }
      }
    ],
    "relevant": [],
    "other": {
      "byModule": {
        "build-logic": {
          "component": {
            "classes": 3,
            "tests": 12
          },
          "integration": {
            "classes": 8,
            "tests": 46
          },
          "deterministic": {
            "classes": 3,
            "tests": 31
          },
          "e2e": {
            "classes": 1,
            "tests": 6
          },
          "nonfunctional": {
            "classes": 1,
            "tests": 5
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 4,
      "title": "G2: Basic types and the camera",
      "note": "adds the first declaration: it replaces the \"still empty\" note on the page and in `README.md`, may link the modules' pages, and adds the test of Dokka's source and JDK links"
    },
    {
      "issue": 6,
      "title": "G4: Input and the platform contracts",
      "note": "gives each module it adds a card on the landing page"
    },
    {
      "issue": 8,
      "title": "G6: Audio (audio-core and audio-desktop)",
      "note": "gives each module it adds a card on the landing page"
    },
    {
      "issue": 9,
      "title": "G7: Release 0.1.0",
      "note": "replaces the page's pre-release wording, says which version the page and the reference describe, and adds the card on the organization's page"
    },
    {
      "issue": 15,
      "title": "CI: the Windows jobs never save their Gradle cache, because the Gradle daemon still holds its lock files",
      "note": "a last step it adds to the Windows build job goes after the step that assembles the site"
    },
    {
      "issue": 15,
      "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
      "title": "The multiplatform library plugin",
      "note": "takes over the theme lines of `Docs.kt` and the two constants"
    },
    {
      "issue": 22,
      "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
      "title": "The organization's Dokka theme shipped with the framework",
      "note": "takes over the two theme files; the framework's stylesheets need the logo's outline first"
    },
    {
      "name": "look-at-the-reference-at-each-dokka-bump",
      "note": "the stylesheet overrides Dokka's own rules, so the reference is looked at at every Dokka version bump, and the Linux render after its merge"
    },
    {
      "issue": 124,
      "repo": "SpartanLaboratories/WebTools",
      "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
      "note": "its stylesheets take the logo's outline; nothing changes here"
    },
    {
      "issue": 83,
      "repo": "SpartanLaboratories/KotlinBottools",
      "title": "The word \"SPARTAN\" in the current logo cannot be read on the site's and the API reference's dark headers",
      "note": "its stylesheets take the logo's outline; nothing changes here"
    },
    {
      "name": "version-row-on-narrow-screens",
      "note": "the API reference's header has a black row with the version on a narrow screen; SpartanLabsBuildFramework has fixed the rule in its own stylesheet, and `docs/dokka/styles/dokka-styles.css`, a copy of it, takes the same rule"
    }
  ],
  "documents": [
    {
      "label": "As built",
      "path": "final-implementation.md",
      "note": "where the build departs from the plan: the browser tab's icon, three comments in the two workflows, more negative controls, the size of the test code, and what has no negative control"
    }
  ],
  "notes": {},
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "documentation-pipeline": "../../dashboards/documentation-pipeline/index.html",
      "repository-governance": "../../dashboards/repository-governance/index.html",
      "repository-docs-and-rules": "../../dashboards/repository-docs-and-rules/index.html",
      "build-definition": "../../dashboards/build-definition/index.html",
      "convention-layer": "../../dashboards/convention-layer/index.html",
      "build-logic-test-suite": "../../dashboards/build-logic-test-suite/index.html",
      "ci-workflow": "../../dashboards/ci-workflow/index.html"
    }
  }
}
);
