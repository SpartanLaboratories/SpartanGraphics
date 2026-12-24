/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanGraphics",
  "issue": 3,
  "slug": "3-g1-build-skeleton",
  "folder": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton",
  "kind": "issue",
  "title": "Build skeleton",
  "issueTitle": "G1: Build skeleton",
  "function": "Phase 1's first stage asks for the build skeleton every later stage adds modules and code to. This run builds, with no Kotlin source, a build that already behaves like the finished library build: three Gradle projects (`graphics-core`, `graphics-desktop`, `graphics-bom`), a private `build-logic` with convention plugins, strict explicit API with ABI validation, Dokka, test-set selection by package filter, publishing for the automatic release to Maven Central, a CI workflow, the protection of `main`, and the repository's documents, which point to the organisation's coding rules rather than copying them. It lands as one pull request on `feature/3-g1-build-skeleton`, built in the order U1 to U6, with U7's GitHub settings steps around the merge.",
  "status": "built",
  "parent": {
    "issue": 1,
    "board": null
  },
  "branch": "feature/3-g1-build-skeleton",
  "baseline": {
    "ref": "main",
    "sha": "765bf15",
    "date": "2026-10-20"
  },
  "asBuilt": {
    "sha": "15d77ee66e4487c54fd925a19132aad865ab1485",
    "merge": "15d77ee66e4487c54fd925a19132aad865ab1485",
    "pr": 14,
    "date": "2026-12-23",
    "at": "2026-12-23T02:24:46Z",
    "footprint": {
      "computed": {
        "base": "d90f9e4",
        "merge": "15d77ee",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 113,
        "add": 67808,
        "del": 25,
        "byKind": {
          "code": {
            "files": 1,
            "add": 571,
            "del": 0
          },
          "tests": {
            "files": 22,
            "add": 3152,
            "del": 0
          },
          "dump": {
            "files": 3,
            "add": 0,
            "del": 0
          },
          "build": {
            "files": 27,
            "add": 1868,
            "del": 22
          },
          "documents": {
            "files": 17,
            "add": 9564,
            "del": 3
          },
          "boards": {
            "files": 43,
            "add": 52653,
            "del": 0
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 54,
          "add": 61618,
          "del": 2,
          "kinds": {
            "documents": 8967,
            "boards": 52653
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 17,
              "add": 31611,
              "del": 2,
              "kinds": {
                "documents": 8967,
                "boards": 22646
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/1-phase-1-spartangraphics/",
                  "files": 14,
                  "add": 28488,
                  "del": 2,
                  "kinds": {
                    "documents": 8967,
                    "boards": 19523
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/",
                      "files": 14,
                      "add": 28488,
                      "del": 2,
                      "kinds": {
                        "documents": 8967,
                        "boards": 19523
                      },
                      "system": null
                    }
                  ]
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 37,
              "add": 30007,
              "del": 0,
              "kinds": {
                "boards": 30007
              },
              "system": null,
              "children": [
                {
                  "path": "docs/dashboards/build-definition/",
                  "files": 3,
                  "add": 2461,
                  "del": 0,
                  "kinds": {
                    "boards": 2461
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/build-logic-test-suite/",
                  "files": 3,
                  "add": 2458,
                  "del": 0,
                  "kinds": {
                    "boards": 2458
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/convention-layer/",
                  "files": 3,
                  "add": 2458,
                  "del": 0,
                  "kinds": {
                    "boards": 2458
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/ci-workflow/",
                  "files": 3,
                  "add": 2443,
                  "del": 0,
                  "kinds": {
                    "boards": 2443
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/repository-docs-and-rules/",
                  "files": 3,
                  "add": 2441,
                  "del": 0,
                  "kinds": {
                    "boards": 2441
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/documentation-pipeline/",
                  "files": 3,
                  "add": 2440,
                  "del": 0,
                  "kinds": {
                    "boards": 2440
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/publishing/",
                  "files": 3,
                  "add": 2437,
                  "del": 0,
                  "kinds": {
                    "boards": 2437
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/bill-of-materials/",
                  "files": 3,
                  "add": 2431,
                  "del": 0,
                  "kinds": {
                    "boards": 2431
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/public-api-guard/",
                  "files": 3,
                  "add": 2430,
                  "del": 0,
                  "kinds": {
                    "boards": 2430
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/library-module-skeletons/",
                  "files": 3,
                  "add": 2424,
                  "del": 0,
                  "kinds": {
                    "boards": 2424
                  },
                  "system": null
                },
                {
                  "path": "docs/dashboards/test-set-selection/",
                  "files": 3,
                  "add": 2418,
                  "del": 0,
                  "kinds": {
                    "boards": 2418
                  },
                  "system": null
                }
              ]
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 34,
          "add": 4105,
          "del": 0,
          "kinds": {
            "tests": 3152,
            "build": 953
          },
          "system": null,
          "systems": 7,
          "children": [
            {
              "path": "build-logic/src/",
              "files": 32,
              "add": 3974,
              "del": 0,
              "kinds": {
                "tests": 3152,
                "build": 822
              },
              "system": null,
              "systems": 7,
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 22,
                  "add": 3152,
                  "del": 0,
                  "kinds": {
                    "tests": 3152
                  },
                  "system": "build-logic-test-suite",
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 20,
                      "add": 3117,
                      "del": 0,
                      "kinds": {
                        "tests": 3117
                      },
                      "system": "build-logic-test-suite"
                    },
                    {
                      "path": "build-logic/src/test/resources/",
                      "files": 2,
                      "add": 35,
                      "del": 0,
                      "kinds": {
                        "tests": 35
                      },
                      "system": "build-logic-test-suite"
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 10,
                  "add": 822,
                  "del": 0,
                  "kinds": {
                    "build": 822
                  },
                  "system": null,
                  "systems": 6,
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 10,
                      "add": 822,
                      "del": 0,
                      "kinds": {
                        "build": 822
                      },
                      "system": null,
                      "systems": 6
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "kotlin-js-store/",
          "files": 1,
          "add": 571,
          "del": 0,
          "kinds": {
            "code": 571
          },
          "system": "library-module-skeletons"
        },
        {
          "path": ".github/",
          "files": 1,
          "add": 201,
          "del": 0,
          "kinds": {
            "build": 201
          },
          "system": "ci-workflow",
          "children": [
            {
              "path": ".github/workflows/",
              "files": 1,
              "add": 201,
              "del": 0,
              "kinds": {
                "build": 201
              },
              "system": "ci-workflow"
            }
          ]
        },
        {
          "path": "graphics-bom/",
          "files": 2,
          "add": 122,
          "del": 0,
          "kinds": {
            "build": 63,
            "documents": 59
          },
          "system": "bill-of-materials"
        },
        {
          "path": "graphics-core/",
          "files": 4,
          "add": 62,
          "del": 0,
          "kinds": {
            "dump": 0,
            "build": 16,
            "documents": 46
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "graphics-core/api/",
              "files": 2,
              "add": 0,
              "del": 0,
              "kinds": {
                "dump": 0
              },
              "system": "public-api-guard"
            }
          ]
        },
        {
          "path": "graphics-desktop/",
          "files": 3,
          "add": 61,
          "del": 0,
          "kinds": {
            "dump": 0,
            "build": 20,
            "documents": 41
          },
          "system": null,
          "systems": 2,
          "children": [
            {
              "path": "graphics-desktop/api/",
              "files": 1,
              "add": 0,
              "del": 0,
              "kinds": {
                "dump": 0
              },
              "system": "public-api-guard"
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 3,
          "add": 41,
          "del": 0,
          "kinds": {
            "build": 41
          },
          "system": "build-definition",
          "children": [
            {
              "path": "gradle/wrapper/",
              "files": 2,
              "add": 10,
              "del": 0,
              "kinds": {
                "build": 10
              },
              "system": "build-definition"
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/dashboard.html",
          "add": 10272,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan.js",
          "add": 4627,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan.json",
          "add": 4624,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 3058,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/build-definition/index.html",
          "add": 2363,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/build-logic-test-suite/index.html",
          "add": 2362,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/convention-layer/index.html",
          "add": 2360,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/ci-workflow/index.html",
          "add": 2355,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/documentation-pipeline/index.html",
          "add": 2353,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/repository-docs-and-rules/index.html",
          "add": 2350,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/publishing/index.html",
          "add": 2348,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/bill-of-materials/index.html",
          "add": 2344,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/public-api-guard/index.html",
          "add": 2343,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/library-module-skeletons/index.html",
          "add": 2342,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/test-set-selection/index.html",
          "add": 2337,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 2296,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-build-logic-tests.md",
          "add": 1796,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-build-logic-conventions.md",
          "add": 1373,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/architecture.md",
          "add": 1000,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-modules-and-bom.md",
          "add": 930,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-repository-docs-and-rules.md",
          "add": 867,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-build-definition.md",
          "add": 803,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-main-protection.md",
          "add": 782,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/plan-ci-and-release.md",
          "add": 718,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/RealBuildWorkspace.kt",
          "add": 585,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "kotlin-js-store/yarn.lock",
          "add": 571,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "library-module-skeletons"
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/final-implementation.md",
          "add": 419,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 415,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 412,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "CONTRIBUTING.md",
          "add": 306,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        },
        {
          "path": "docs/plans/1-phase-1-spartangraphics/3-g1-build-skeleton/consequences.md",
          "add": 250,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "gradlew",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/PublishedMetadataTest.kt",
          "add": 235,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt",
          "add": 226,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/BomCoverageProblemsTest.kt",
          "add": 221,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/DokkaSourceSetGuardTest.kt",
          "add": 208,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": ".github/workflows/ci.yml",
          "add": 201,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "ci-workflow"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/VerifyBomCoverage.kt",
          "add": 180,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "bill-of-materials"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/AbiGuardTest.kt",
          "add": 174,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/TestSetFilterTest.kt",
          "add": 159,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/graphics/build/CompositeConsumerFloorTest.kt",
          "add": 146,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ConfigurationCacheTest.kt",
          "add": 142,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt",
          "add": 134,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "documentation-pipeline"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/VerifyBomCoverageTest.kt",
          "add": 127,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/support/ModuleMetadata.kt",
          "add": 123,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 117,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "convention-layer"
        },
        {
          "path": "gradlew.bat",
          "add": 112,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/CatalogTest.kt",
          "add": 109,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/BomCoverageGuardTest.kt",
          "add": 102,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "build-logic-test-suite"
        },
        {
          "path": "README.md",
          "add": 100,
          "del": 1,
          "bin": false,
          "kind": "documents",
          "system": "repository-docs-and-rules"
        }
      ],
      "rest": {
        "files": 63,
        "add": 2783,
        "del": 24
      }
    }
  },
  "systems": [
    {
      "slug": "build-definition",
      "name": "S1 Build definition",
      "slot": 1,
      "top": "Build definition",
      "status": "built",
      "page": "docs/dashboards/build-definition/index.html"
    },
    {
      "slug": "convention-layer",
      "name": "S2 Convention layer",
      "slot": 2,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/convention-layer/index.html"
    },
    {
      "slug": "public-api-guard",
      "name": "S3 Public-API guard",
      "slot": 3,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/public-api-guard/index.html"
    },
    {
      "slug": "documentation-pipeline",
      "name": "S4 Documentation pipeline",
      "slot": 4,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/documentation-pipeline/index.html"
    },
    {
      "slug": "test-set-selection",
      "name": "S5 Test-set selection",
      "slot": 5,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/test-set-selection/index.html"
    },
    {
      "slug": "bill-of-materials",
      "name": "S6 Bill of materials",
      "slot": 6,
      "top": "Published projects",
      "status": "built",
      "page": "docs/dashboards/bill-of-materials/index.html"
    },
    {
      "slug": "library-module-skeletons",
      "name": "S7 Library module skeletons",
      "slot": 7,
      "top": "Published projects",
      "status": "built",
      "page": "docs/dashboards/library-module-skeletons/index.html"
    },
    {
      "slug": "build-logic-test-suite",
      "name": "S8 Build-logic test suite",
      "slot": 2,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/build-logic-test-suite/index.html"
    },
    {
      "slug": "publishing",
      "name": "S9 Publishing",
      "slot": 8,
      "top": "build-logic included build",
      "status": "built",
      "page": "docs/dashboards/publishing/index.html"
    },
    {
      "slug": "ci-workflow",
      "name": "S10 CI workflow",
      "slot": 9,
      "top": "GitHub",
      "status": "built",
      "page": "docs/dashboards/ci-workflow/index.html"
    },
    {
      "slug": "release-workflow",
      "name": "S11 Release",
      "slot": 10,
      "top": "GitHub",
      "status": "planned",
      "page": null
    },
    {
      "slug": "repository-governance",
      "name": "S12 Repository governance",
      "slot": 11,
      "top": "GitHub",
      "status": "built",
      "page": "docs/dashboards/repository-governance/index.html"
    },
    {
      "slug": "repository-docs-and-rules",
      "name": "S13 Repository documentation",
      "slot": 12,
      "top": "Repository documentation",
      "status": "built",
      "page": "docs/dashboards/repository-docs-and-rules/index.html"
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-23T13:50:55Z",
    "updated": "2026-12-23T13:50:55Z",
    "detail": "Landed in PR #14.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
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
    "next": null,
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
        "route": "on-the-spot"
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-22T02:57:29Z"
    },
    "blockers": {
      "waitsOn": [],
      "blocks": [
        {
          "issue": 4
        },
        {
          "issue": 9
        }
      ]
    },
    "landing": null,
    "event": {
      "name": "landed",
      "at": "2026-12-23T13:50:55Z"
    },
    "waits": [
      {
        "step": "plan",
        "since": "2026-10-25T07:03:00Z",
        "ended": "2026-11-14T07:47:38Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-11-22T02:44:20Z",
        "ended": "2026-11-22T03:03:15Z",
        "by": "halted"
      },
      {
        "step": "plan",
        "since": "2026-11-22T03:43:57Z",
        "ended": "2026-11-22T03:45:26Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-11-22T04:25:04Z",
        "ended": "2026-11-22T22:52:57Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-11-22T23:09:41Z",
        "ended": "2026-11-23T00:41:12Z",
        "by": "halted"
      },
      {
        "step": "implementation",
        "since": "2026-11-23T02:21:54Z",
        "ended": "2026-12-22T02:15:03Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-22T05:14:32Z",
        "ended": "2026-12-22T14:35:41Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-22T16:16:36Z",
        "ended": "2026-12-22T16:18:45Z",
        "by": "halted"
      }
    ],
    "history": {
      "plan": [
        {
          "since": "2026-11-14T07:47:38Z",
          "ended": "2026-11-14T07:57:59Z",
          "endedBy": "run-restarted",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-11-14T07:47:38Z"
          },
          "detail": "Verification verdict accepted: every recommended edit is applied as recommended. Decisions: one code-landing commit of the whole skeleton (the units remain the stages and the order of building); the release flow aligns with the organization's automatic release at the landing that sets version 0.1.0, so release.yml is dropped; the repository settings and the protection of main are applied through the repository's administration service by procedure, settings before the merge and protection after it; each CI job skips its Gradle work for a documentation-only change while still reporting its check; the post-merge protection-proof pull request stays (Refs #3, closes nothing). The documents are also brought up to the current conventions: test sets named instead of numbered levels, impact.md becomes consequences.md and takes the architecture's known gaps, no commit or PR placeholders, version facts re-checked. Next: the edited plans, then the branch confirmed and implementation of U1.",
          "plan": {
            "state": "re-pass",
            "from": "existing",
            "against": "main"
          },
          "outage": "The run stopped during the plan step's edit pass, before the pass changed any document, and was taken up again from where it stood."
        },
        {
          "since": "2026-11-22T02:16:28Z",
          "ended": "2026-11-22T02:44:20Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-11-14T07:47:38Z"
          },
          "detail": "Verification verdict accepted: every recommended edit is applied as recommended. Decisions: one code-landing commit of the whole skeleton (the units remain the stages and the order of building); the release flow aligns with the organization's automatic release at the landing that sets version 0.1.0, so release.yml is dropped; the repository settings and the protection of main are applied through the repository's administration service by procedure, settings before the merge and protection after it; each CI job skips its Gradle work for a documentation-only change while still reporting its check; the post-merge protection-proof pull request stays (Refs #3, closes nothing). The documents are also brought up to the current conventions: test sets named instead of numbered levels, impact.md becomes consequences.md and takes the architecture's known gaps, no commit or PR placeholders, version facts re-checked. Next: the edited plans, then the branch confirmed and implementation of U1.",
          "plan": {
            "state": "re-pass",
            "from": "existing",
            "against": "main"
          },
          "held": true,
          "asked": [
            {
              "text": "Which Gradle version does the wrapper pin, and what is the fallback?",
              "options": [
                "Pin 9.9.2, keep 9.7.1 as the fallback with its open advisories stated",
                "Pin 9.9.2 with no lower fallback; fix forward",
                "Keep 9.8.2 with its seven open advisories stated",
                "Pin 9.7.1, inside the Kotlin plugin's documented range, with its ten open advisories stated"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            },
            {
              "text": "Which Dokka version?",
              "options": [
                "2.3.0",
                "Keep 2.2.0 and state the FreeMarker CVE it ships as a known risk"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            },
            {
              "text": "Take the patch releases of MockK 1.14.12, logback 1.6.8 and kotlin-logging 8.0.7?",
              "options": [
                "Bump all three",
                "Keep 1.14.11, 1.6.5 and 8.0.4"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            },
            {
              "text": "gradle/actions moved to 6.4.1, a security fix within v6: how is it pinned?",
              "options": [
                "Keep setup-gradle@v6, which already gives 6.4.1",
                "Pin @v6.4.1 or its commit"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            },
            {
              "text": "setup-java 6.3.0 turns off the Java problem matcher by default: turn it back on?",
              "options": [
                "Add no input and record the change",
                "Add problem-matcher: true to the four setup-java steps"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            },
            {
              "text": "Rename the build's test-selection code names (-PtestLevel, TEST_LEVELS, TestLevels.kt and the rest) to test-set names, or change only the prose?",
              "options": [
                "Prose only; the code names stay as they are",
                "Rename the code names too (-PtestSet, TEST_SETS, TestSets.kt and the rest)"
              ],
              "answer": null,
              "asked": "2026-11-22T02:44:20Z",
              "answered": "2026-11-22T03:03:15Z"
            }
          ]
        },
        {
          "since": "2026-11-22T03:03:15Z",
          "ended": "2026-11-22T03:43:57Z",
          "endedBy": "halted",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-11-22T03:03:15Z"
          },
          "detail": "Answered: the wrapper pins Gradle 9.9.2 with 9.7.1 as the fallback; Dokka 2.3.0; MockK 1.14.12, logback 1.6.8 and kotlin-logging 8.0.7; setup-gradle stays on v6; no problem-matcher input; the test-selection code names are renamed to test-set names.",
          "plan": {
            "state": "re-pass",
            "from": "existing",
            "against": "main"
          },
          "held": true,
          "asked": [
            {
              "text": "Does this repository keep copies of the coding rules, now that the other repositories removed theirs on 2026-11-16 and the rules live only in the organisation repository?",
              "options": [
                "No copies: CONTRIBUTING points to the organisation's Policy and Design Manifesto and keeps only this repository's facts",
                "Copies as designed, from MyGameTools' last version"
              ],
              "answer": null,
              "asked": "2026-11-22T03:43:57Z",
              "answered": "2026-11-22T03:45:26Z"
            }
          ]
        },
        {
          "since": "2026-11-22T03:45:26Z",
          "ended": "2026-11-22T03:52:08Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "resumed",
            "at": "2026-11-22T03:45:26Z"
          },
          "detail": "Answered: the repository keeps no copies of the coding rules; CONTRIBUTING points to the organisation's Policy and Design Manifesto and keeps only this repository's facts.",
          "plan": {
            "state": "re-pass",
            "from": "existing",
            "against": "main"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-11-22T03:52:08Z",
          "ended": "2026-11-22T03:56:24Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-11-22T03:52:08Z"
          },
          "detail": "The architecture and its seven unit plans are accepted, brought up to Gradle 9.9.2, Dokka 2.3.0 and the current library releases, with test sets named by set, no release workflow and no copy of the coding rules.",
          "branch": "feature/3-g1-build-skeleton"
        }
      ],
      "implementation": [
        {
          "since": "2026-11-22T03:56:24Z",
          "ended": "2026-11-22T04:25:04Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-11-22T04:24:13Z",
            "note": "U4a reported done; U4b current"
          },
          "detail": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted.",
          "stages": [
            {
              "id": "U1",
              "name": "Build definition",
              "state": "done",
              "rows": [
                "build-definition"
              ],
              "started": "2026-11-22T03:56:24Z",
              "finished": "2026-11-22T04:00:31Z",
              "report": "The Gradle 9.9.2 wrapper (bin distribution, checksum pinned), settings, gradle.properties, the version catalog, the root build with the plugin hoist and the Dokka aggregate block, and the .gitignore, .gitattributes and .editorconfig rules are in place, each as the plan writes it. The module-less build runs help, tasks, build, check and dokkaGeneratePublicationHtml green and reuses its configuration cache; the wrapper jar matches the published 9.9.2 checksum and regenerates unchanged; the root classpath holds Kotlin 2.4.21, Dokka 2.3.0 and the publish plugin 0.37.0; the only deprecation is Dokka's Configuration.setVisible; isolated projects report no problem. The Dokka aggregate succeeds with no module and writes an empty site. No deviation from the plan. The index checks (gradlew mode 100755, line-ending attributes, file modes) run on the committed tree."
            },
            {
              "id": "U2",
              "name": "Convention layer and build helpers",
              "state": "done",
              "rows": [
                "build-logic-conventions"
              ],
              "started": "2026-11-22T04:00:31Z",
              "finished": "2026-11-22T04:07:27Z",
              "report": "Added the build-logic included build: the spartangraphics.kmp-library, spartangraphics.jvm-library and spartangraphics.publishing convention plugins and their helpers in com.spartanlabs.graphics.build (catalog lookups, consumer floor, public-API guard, test-set selection, Dokka wiring with its source-set guard, the BOM coverage task), included from the root settings through pluginManagement. :build-logic:check, run both as an included build and standalone, is green under --warning-mode all with no warning from build-logic; build-logic also assembles on Gradle 9.0.0; exactly three plugin descriptors are generated; help reuses the configuration cache on its second run; build output stays ignored. No deviations from the plan."
            },
            {
              "id": "U3",
              "name": "Modules and the BOM",
              "state": "done",
              "rows": [
                "modules-and-bom"
              ],
              "started": "2026-11-22T04:07:27Z",
              "finished": "2026-11-22T04:15:26Z",
              "report": "graphics-core (Kotlin Multiplatform), graphics-desktop (JVM) and graphics-bom (platform) are built with their scripts, READMEs, settings include and root Dokka list; the three ABI dumps are empty and kotlin-js-store/yarn.lock is generated. ./gradlew build is green twice with the configuration cache reused, and the pre-commit run check :build-logic:test -PtestSet=component,deterministic is green. The BOM publishes four constraints at 0.1.0-SNAPSHOT; every library variant carries the BOM as a platform, the JVM 21 attribute and kotlin-stdlib 2.2.0. The three negative controls behave as planned. The fresh-clone and composite-consumer checks wait for the change-set commit."
            },
            {
              "id": "U4a",
              "name": "Build-logic tests: in-process tests and test wiring",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check.",
              "kind": "work",
              "started": "2026-11-22T04:15:26Z",
              "finished": "2026-11-22T04:24:13Z",
              "report": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted."
            },
            {
              "id": "U4b",
              "name": "Build-logic tests: TestKit suites",
              "state": "current",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The integration, e2e and nonfunctional suites run against a copy of the real build.",
              "kind": "work",
              "started": "2026-11-22T04:24:13Z"
            },
            {
              "id": "U5",
              "name": "CI workflow",
              "state": "todo",
              "rows": [
                "ci-and-release"
              ]
            },
            {
              "id": "U6",
              "name": "Repository documents",
              "state": "todo",
              "rows": [
                "repository-docs-and-rules"
              ]
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Manual check M1 does not reproduce the expected empty-site failure: removing the hoisted Kotlin plugins fails earlier, in the publishing plugin. How do the TestKit suites handle it?",
              "options": [
                "Follow the plan's rule for this case: drop the negative-control method and the hoist half of ConfigurationCacheTest, and record it",
                "Re-plan the negative control to pin the publishing plugin's failure instead"
              ],
              "answer": null,
              "asked": "2026-11-22T04:25:04Z",
              "answered": "2026-11-22T22:52:57Z"
            },
            {
              "text": "When are the manual IDE and browser checks (M9, M10 and the IDE check of the build definition) done?",
              "options": [
                "All at once after U6, before the review",
                "Now, for the stages built so far"
              ],
              "answer": null,
              "asked": "2026-11-22T04:25:04Z",
              "answered": "2026-11-22T22:52:57Z"
            }
          ]
        },
        {
          "since": "2026-11-22T22:52:57Z",
          "ended": "2026-11-22T23:09:41Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "resumed",
            "at": "2026-11-22T22:52:57Z"
          },
          "detail": "Answered: the negative control is re-planned to pin the failure manual check M1 found, the publishing plugin's \"Make sure the Kotlin version 2.2.0 or newer is applied\", in place of Dokka's empty site. The TestKit plan is revised before the TestKit stage is built. The timing of the manual IDE and browser checks is still open.",
          "stages": [
            {
              "id": "U1",
              "name": "Build definition",
              "state": "done",
              "rows": [
                "build-definition"
              ],
              "started": "2026-11-22T03:56:24Z",
              "finished": "2026-11-22T04:00:31Z",
              "report": "The Gradle 9.9.2 wrapper (bin distribution, checksum pinned), settings, gradle.properties, the version catalog, the root build with the plugin hoist and the Dokka aggregate block, and the .gitignore, .gitattributes and .editorconfig rules are in place, each as the plan writes it. The module-less build runs help, tasks, build, check and dokkaGeneratePublicationHtml green and reuses its configuration cache; the wrapper jar matches the published 9.9.2 checksum and regenerates unchanged; the root classpath holds Kotlin 2.4.21, Dokka 2.3.0 and the publish plugin 0.37.0; the only deprecation is Dokka's Configuration.setVisible; isolated projects report no problem. The Dokka aggregate succeeds with no module and writes an empty site. No deviation from the plan. The index checks (gradlew mode 100755, line-ending attributes, file modes) run on the committed tree."
            },
            {
              "id": "U2",
              "name": "Convention layer and build helpers",
              "state": "done",
              "rows": [
                "build-logic-conventions"
              ],
              "started": "2026-11-22T04:00:31Z",
              "finished": "2026-11-22T04:07:27Z",
              "report": "Added the build-logic included build: the spartangraphics.kmp-library, spartangraphics.jvm-library and spartangraphics.publishing convention plugins and their helpers in com.spartanlabs.graphics.build (catalog lookups, consumer floor, public-API guard, test-set selection, Dokka wiring with its source-set guard, the BOM coverage task), included from the root settings through pluginManagement. :build-logic:check, run both as an included build and standalone, is green under --warning-mode all with no warning from build-logic; build-logic also assembles on Gradle 9.0.0; exactly three plugin descriptors are generated; help reuses the configuration cache on its second run; build output stays ignored. No deviations from the plan."
            },
            {
              "id": "U3",
              "name": "Modules and the BOM",
              "state": "done",
              "rows": [
                "modules-and-bom"
              ],
              "started": "2026-11-22T04:07:27Z",
              "finished": "2026-11-22T04:15:26Z",
              "report": "graphics-core (Kotlin Multiplatform), graphics-desktop (JVM) and graphics-bom (platform) are built with their scripts, READMEs, settings include and root Dokka list; the three ABI dumps are empty and kotlin-js-store/yarn.lock is generated. ./gradlew build is green twice with the configuration cache reused, and the pre-commit run check :build-logic:test -PtestSet=component,deterministic is green. The BOM publishes four constraints at 0.1.0-SNAPSHOT; every library variant carries the BOM as a platform, the JVM 21 attribute and kotlin-stdlib 2.2.0. The three negative controls behave as planned. The fresh-clone and composite-consumer checks wait for the change-set commit."
            },
            {
              "id": "U4a",
              "name": "Build-logic tests: in-process tests and test wiring",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check.",
              "kind": "work",
              "started": "2026-11-22T04:15:26Z",
              "finished": "2026-11-22T04:24:13Z",
              "report": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted."
            },
            {
              "id": "U4b",
              "name": "Build-logic tests: TestKit suites",
              "state": "current",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The integration, e2e and nonfunctional suites run against a copy of the real build.",
              "kind": "work",
              "started": "2026-11-22T04:24:13Z"
            },
            {
              "id": "U5",
              "name": "CI workflow",
              "state": "todo",
              "rows": [
                "ci-and-release"
              ]
            },
            {
              "id": "U6",
              "name": "Repository documents",
              "state": "todo",
              "rows": [
                "repository-docs-and-rules"
              ]
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "The revised plan adds a second negative control that removes the Kotlin and publishing aliases, so Dokka documents nothing and verifyDokkaSourceSets fails, and the configuration-cache test uses the same removal. Does it stay?",
              "options": [
                "Keep both controls: the publishing plugin's failure and the Dokka guard's failure, with the configuration-cache test on the second",
                "Pin only the publishing plugin's failure: drop the second control and the hoist half of the configuration-cache test"
              ],
              "answer": null,
              "asked": "2026-11-22T23:09:41Z",
              "answered": "2026-11-23T00:41:12Z"
            },
            {
              "text": "When are the manual IDE and browser checks (M9, M10 and the IDE check of the build definition) done?",
              "options": [
                "All at once after U6, before the review",
                "Now, for the stages built so far"
              ],
              "answer": null,
              "asked": "2026-11-22T23:09:41Z",
              "answered": "2026-11-23T00:41:12Z"
            }
          ]
        },
        {
          "since": "2026-11-23T00:41:12Z",
          "ended": "2026-11-23T02:21:54Z",
          "endedBy": "halted",
          "to": "implementation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-11-23T02:13:44Z",
            "note": "U6 reported done; Quality Review next"
          },
          "detail": "README.md now describes the library, its three modules, how to build, test and consume it; CONTRIBUTING.md supplements the organisation's contributing guide with this repository's coding-rules pointer, module layout, commit scopes, commands, test sets, public API guard, the six steps for adding a module, CI and branch protection, versioning, the composite-consumer floor and releasing; CHANGELOG.md records the build skeleton under [Unreleased]. Every relative link and in-file anchor resolves, the names the documents state match the build files, and the release task publishAndReleaseToMavenCentral exists in all three modules. The CI documentation-only skip now fails open, and every built file is wrapped at 120 columns, table rows and the few lines a wrap would break aside. The e2e composite-consumer fixture now starts the consumer without build output.",
          "open": [
            {
              "text": "CONTRIBUTING.md, \"Adding a module\", step 1 creates the module folder but does not name its README.md, which step 1 of the module path in plan-modules-and-bom.md §4.6 includes. The other five steps match in action and order.",
              "raised": "implementation-stage U6",
              "shownOpen": "2026-11-23T02:13:44Z"
            }
          ],
          "stages": [
            {
              "id": "U1",
              "name": "Build definition",
              "state": "done",
              "rows": [
                "build-definition"
              ],
              "started": "2026-11-22T03:56:24Z",
              "finished": "2026-11-22T04:00:31Z",
              "report": "The Gradle 9.9.2 wrapper (bin distribution, checksum pinned), settings, gradle.properties, the version catalog, the root build with the plugin hoist and the Dokka aggregate block, and the .gitignore, .gitattributes and .editorconfig rules are in place, each as the plan writes it. The module-less build runs help, tasks, build, check and dokkaGeneratePublicationHtml green and reuses its configuration cache; the wrapper jar matches the published 9.9.2 checksum and regenerates unchanged; the root classpath holds Kotlin 2.4.21, Dokka 2.3.0 and the publish plugin 0.37.0; the only deprecation is Dokka's Configuration.setVisible; isolated projects report no problem. The Dokka aggregate succeeds with no module and writes an empty site. No deviation from the plan. The index checks (gradlew mode 100755, line-ending attributes, file modes) run on the committed tree."
            },
            {
              "id": "U2",
              "name": "Convention layer and build helpers",
              "state": "done",
              "rows": [
                "build-logic-conventions"
              ],
              "started": "2026-11-22T04:00:31Z",
              "finished": "2026-11-22T04:07:27Z",
              "report": "Added the build-logic included build: the spartangraphics.kmp-library, spartangraphics.jvm-library and spartangraphics.publishing convention plugins and their helpers in com.spartanlabs.graphics.build (catalog lookups, consumer floor, public-API guard, test-set selection, Dokka wiring with its source-set guard, the BOM coverage task), included from the root settings through pluginManagement. :build-logic:check, run both as an included build and standalone, is green under --warning-mode all with no warning from build-logic; build-logic also assembles on Gradle 9.0.0; exactly three plugin descriptors are generated; help reuses the configuration cache on its second run; build output stays ignored. No deviations from the plan."
            },
            {
              "id": "U3",
              "name": "Modules and the BOM",
              "state": "done",
              "rows": [
                "modules-and-bom"
              ],
              "started": "2026-11-22T04:07:27Z",
              "finished": "2026-11-22T04:15:26Z",
              "report": "graphics-core (Kotlin Multiplatform), graphics-desktop (JVM) and graphics-bom (platform) are built with their scripts, READMEs, settings include and root Dokka list; the three ABI dumps are empty and kotlin-js-store/yarn.lock is generated. ./gradlew build is green twice with the configuration cache reused, and the pre-commit run check :build-logic:test -PtestSet=component,deterministic is green. The BOM publishes four constraints at 0.1.0-SNAPSHOT; every library variant carries the BOM as a platform, the JVM 21 attribute and kotlin-stdlib 2.2.0. The three negative controls behave as planned. The fresh-clone and composite-consumer checks wait for the change-set commit."
            },
            {
              "id": "U4a",
              "name": "Build-logic tests: in-process tests and test wiring",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check.",
              "kind": "work",
              "started": "2026-11-22T04:15:26Z",
              "finished": "2026-11-22T04:24:13Z",
              "report": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted."
            },
            {
              "id": "U4b",
              "name": "Build-logic tests: TestKit suites",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The integration, e2e and nonfunctional suites run against a copy of the real build.",
              "kind": "work",
              "started": "2026-11-22T04:24:13Z",
              "finished": "2026-11-23T01:09:45Z",
              "report": "The integration, e2e and nonfunctional suites now run against a copy of the real build: ten classes and 59 tests, all green (integration 49, e2e 6, nonfunctional 4). The root build's plugin comment and the Dokka guard's message now state the measured failures of the root hoist, and both hoist checks gave the measured outcomes. Each of the nine deliberate breaks turned its tests red and was reverted."
            },
            {
              "id": "U5",
              "name": "CI workflow",
              "state": "done",
              "rows": [
                "ci-and-release"
              ],
              "started": "2026-11-23T01:09:45Z",
              "finished": "2026-11-23T01:25:47Z",
              "report": "Added .github/workflows/ci.yml as planned: the change-detection job and the four required jobs Build (windows-latest), Compile (ubuntu-latest), Compile (macos-latest) and build-logic (TestKit); there is no release workflow. The file parses as YAML, its job names match the protection's four check names exactly, and the three Gradle command lines resolve in dry runs; the Windows job's command runs green locally. The e2e fixture now starts the consumer without build output, so a repeated run of CompositeConsumerFloorTest on the same TestKit root is green. One gap is open: the documentation-only skip writes relevant=false when git diff itself fails, so it does not fail open as planned. Every check that needs a pushed branch or a pull request waits for the commit."
            },
            {
              "id": "U6",
              "name": "Repository documents",
              "state": "done",
              "rows": [
                "repository-docs-and-rules"
              ],
              "started": "2026-11-23T01:25:47Z",
              "finished": "2026-11-23T02:13:44Z",
              "report": "README.md now describes the library, its three modules, how to build, test and consume it; CONTRIBUTING.md supplements the organisation's contributing guide with this repository's coding-rules pointer, module layout, commit scopes, commands, test sets, public API guard, the six steps for adding a module, CI and branch protection, versioning, the composite-consumer floor and releasing; CHANGELOG.md records the build skeleton under [Unreleased]. Every relative link and in-file anchor resolves, the names the documents state match the build files, and the release task publishAndReleaseToMavenCentral exists in all three modules. The CI documentation-only skip now fails open, and every built file is wrapped at 120 columns, table rows and the few lines a wrap would break aside. The e2e composite-consumer fixture now starts the consumer without build output."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "How did the manual checks go: IntelliJ IDEA import (catalog accessors resolve in the root and build-logic scripts, .editorconfig read, no red imports in build-logic), the rendered Dokka site (module names and footer), and the Markdown preview of README.md and CONTRIBUTING.md?",
              "options": [
                "All clean",
                "A problem was found"
              ],
              "answer": null,
              "asked": "2026-11-23T02:21:54Z",
              "answered": "2026-12-22T02:15:03Z"
            }
          ]
        },
        {
          "since": "2026-12-22T02:15:03Z",
          "ended": "2026-12-22T02:22:38Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T02:15:03Z"
          },
          "detail": "The manual checks are all clean: the IntelliJ IDEA import of the root build, the rendered Dokka site, and the Markdown preview of README.md and CONTRIBUTING.md. The composite import is checked later, once the change set is committed.",
          "stages": [
            {
              "id": "U1",
              "name": "Build definition",
              "state": "done",
              "rows": [
                "build-definition"
              ],
              "started": "2026-11-22T03:56:24Z",
              "finished": "2026-11-22T04:00:31Z",
              "report": "The Gradle 9.9.2 wrapper (bin distribution, checksum pinned), settings, gradle.properties, the version catalog, the root build with the plugin hoist and the Dokka aggregate block, and the .gitignore, .gitattributes and .editorconfig rules are in place, each as the plan writes it. The module-less build runs help, tasks, build, check and dokkaGeneratePublicationHtml green and reuses its configuration cache; the wrapper jar matches the published 9.9.2 checksum and regenerates unchanged; the root classpath holds Kotlin 2.4.21, Dokka 2.3.0 and the publish plugin 0.37.0; the only deprecation is Dokka's Configuration.setVisible; isolated projects report no problem. The Dokka aggregate succeeds with no module and writes an empty site. No deviation from the plan. The index checks (gradlew mode 100755, line-ending attributes, file modes) run on the committed tree."
            },
            {
              "id": "U2",
              "name": "Convention layer and build helpers",
              "state": "done",
              "rows": [
                "build-logic-conventions"
              ],
              "started": "2026-11-22T04:00:31Z",
              "finished": "2026-11-22T04:07:27Z",
              "report": "Added the build-logic included build: the spartangraphics.kmp-library, spartangraphics.jvm-library and spartangraphics.publishing convention plugins and their helpers in com.spartanlabs.graphics.build (catalog lookups, consumer floor, public-API guard, test-set selection, Dokka wiring with its source-set guard, the BOM coverage task), included from the root settings through pluginManagement. :build-logic:check, run both as an included build and standalone, is green under --warning-mode all with no warning from build-logic; build-logic also assembles on Gradle 9.0.0; exactly three plugin descriptors are generated; help reuses the configuration cache on its second run; build output stays ignored. No deviations from the plan."
            },
            {
              "id": "U3",
              "name": "Modules and the BOM",
              "state": "done",
              "rows": [
                "modules-and-bom"
              ],
              "started": "2026-11-22T04:07:27Z",
              "finished": "2026-11-22T04:15:26Z",
              "report": "graphics-core (Kotlin Multiplatform), graphics-desktop (JVM) and graphics-bom (platform) are built with their scripts, READMEs, settings include and root Dokka list; the three ABI dumps are empty and kotlin-js-store/yarn.lock is generated. ./gradlew build is green twice with the configuration cache reused, and the pre-commit run check :build-logic:test -PtestSet=component,deterministic is green. The BOM publishes four constraints at 0.1.0-SNAPSHOT; every library variant carries the BOM as a platform, the JVM 21 attribute and kotlin-stdlib 2.2.0. The three negative controls behave as planned. The fresh-clone and composite-consumer checks wait for the change-set commit."
            },
            {
              "id": "U4a",
              "name": "Build-logic tests: in-process tests and test wiring",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check.",
              "kind": "work",
              "started": "2026-11-22T04:15:26Z",
              "finished": "2026-11-22T04:24:13Z",
              "report": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted."
            },
            {
              "id": "U4b",
              "name": "Build-logic tests: TestKit suites",
              "state": "done",
              "rows": [
                "build-logic-tests"
              ],
              "brief": "The integration, e2e and nonfunctional suites run against a copy of the real build.",
              "kind": "work",
              "started": "2026-11-22T04:24:13Z",
              "finished": "2026-11-23T01:09:45Z",
              "report": "The integration, e2e and nonfunctional suites now run against a copy of the real build: ten classes and 59 tests, all green (integration 49, e2e 6, nonfunctional 4). The root build's plugin comment and the Dokka guard's message now state the measured failures of the root hoist, and both hoist checks gave the measured outcomes. Each of the nine deliberate breaks turned its tests red and was reverted."
            },
            {
              "id": "U5",
              "name": "CI workflow",
              "state": "done",
              "rows": [
                "ci-and-release"
              ],
              "started": "2026-11-23T01:09:45Z",
              "finished": "2026-11-23T01:25:47Z",
              "report": "Added .github/workflows/ci.yml as planned: the change-detection job and the four required jobs Build (windows-latest), Compile (ubuntu-latest), Compile (macos-latest) and build-logic (TestKit); there is no release workflow. The file parses as YAML, its job names match the protection's four check names exactly, and the three Gradle command lines resolve in dry runs; the Windows job's command runs green locally. The e2e fixture now starts the consumer without build output, so a repeated run of CompositeConsumerFloorTest on the same TestKit root is green. One gap is open: the documentation-only skip writes relevant=false when git diff itself fails, so it does not fail open as planned. Every check that needs a pushed branch or a pull request waits for the commit."
            },
            {
              "id": "U6",
              "name": "Repository documents",
              "state": "done",
              "rows": [
                "repository-docs-and-rules"
              ],
              "started": "2026-11-23T01:25:47Z",
              "finished": "2026-11-23T02:13:44Z",
              "report": "README.md now describes the library, its three modules, how to build, test and consume it; CONTRIBUTING.md supplements the organisation's contributing guide with this repository's coding-rules pointer, module layout, commit scopes, commands, test sets, public API guard, the six steps for adding a module, CI and branch protection, versioning, the composite-consumer floor and releasing; CHANGELOG.md records the build skeleton under [Unreleased]. Every relative link and in-file anchor resolves, the names the documents state match the build files, and the release task publishAndReleaseToMavenCentral exists in all three modules. The CI documentation-only skip now fails open, and every built file is wrapped at 120 columns, table rows and the few lines a wrap would break aside. The e2e composite-consumer fixture now starts the consumer without build output."
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-22T02:22:38Z",
          "ended": "2026-12-22T02:57:29Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T02:22:38Z",
            "note": "Quality Review 1: running"
          },
          "detail": "The first review pass checks the whole build skeleton: its tests by set, and the build code against the plan.",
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
            }
          ]
        },
        {
          "since": "2026-12-22T14:58:45Z",
          "ended": "2026-12-22T15:24:53Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T14:58:45Z",
            "note": "Quality Review 2: running"
          },
          "detail": "The second review pass checks the whole build skeleton again, on Gradle 9.9.4 with Dokka 2.3.1: its tests by set, the build code against the plan, and each fix the first pass asked for.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-22T15:33:25Z",
          "ended": "2026-12-22T16:16:05Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T15:33:25Z",
            "note": "Quality Review 3: running"
          },
          "detail": "The third review pass checks the whole build skeleton once more: its tests by set, the build code against the plan, and the three test gaps the second pass found.",
          "qa": [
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
              "note": "108 of 108 tests pass, the code check finds nothing, and the three findings of Quality Review 2 are fixed. The 8 test findings, all in the build-logic tests, are new: one medium, `TestSetFilterTest` does not check that its JUnit 5 probe of `graphics-core` ran, so a lost JUnit Platform setting would go unnoticed on CI; seven low, each an assertion looser than what it stands for: the Kotlin 2.1.20 consumer reads no library class, and parts of the BOM coverage contract, the javadoc jar's source task, a single configuration cache problem, the `.gitignore` exceptions, one form of project rename and the cause of two exceptions go unasserted. This was the last review pass: what becomes of the eight waits on you."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-22T02:57:29Z",
          "ended": "2026-12-22T05:14:32Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T05:14:22Z",
            "note": "2 current in parallel"
          },
          "detail": "The build runs on Gradle 9.9.4 with Dokka 2.3.1, and all 105 tests pass: component 16, deterministic 25, integration 53, e2e 6 and nonfunctional 5. The BOM coverage guard now reads both comment forms in one pass, and a heavy test task that selects no test fails. The new tests cover the wiring of the guards into `check`, the sources and javadoc jars, the logging libraries' scope and the JDK 21 toolchain. Each of the 14 new guards was broken once on purpose and its test failed. The build prints no deprecation. `VerifyBomCoverageTest` is unchanged until its test set is decided, so the unreadable-script failure of `verifyBomCoverage` has no test yet.",
          "open": [
            {
              "text": "`VerifyBomCoverageTest` writes and reads real files while it sits in the component set, which the testing rule describes as free of external side effects. Its test set is to be decided; the recommendation is to move the class to the integration set.",
              "raised": "implementation-stage",
              "ref": "plan-build-logic-tests.md#15-considerations",
              "shownOpen": "2026-12-22T04:30:46Z"
            }
          ],
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "current",
                "started": "2026-12-22T04:30:46Z"
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "current",
                "started": "2026-12-22T04:30:46Z"
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "todo"
              }
            ]
          },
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
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Which test set should VerifyBomCoverageTest go in? It writes and reads real files, while the component set is described as free of external side effects.",
              "options": [
                "Move to integration",
                "Keep in component"
              ],
              "answer": null,
              "asked": "2026-12-22T05:14:32Z",
              "answered": "2026-12-22T14:35:41Z"
            }
          ]
        },
        {
          "since": "2026-12-22T14:35:41Z",
          "ended": "2026-12-22T14:58:45Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T14:58:36Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "Every fix the first review asked for is built, on Gradle 9.9.4 with Dokka 2.3.1. `VerifyBomCoverageTest` is in the integration set and has its fifth test, which failed when the cause it guards was dropped on purpose. All 106 tests pass in 17 classes: component 12, deterministic 25, integration 58, e2e 6 and nonfunctional 5.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-22T04:30:46Z",
                "finished": "2026-12-22T14:53:17Z",
                "report": "The plan now places `VerifyBomCoverageTest` in the integration set, because it checks the BOM coverage task's reading of module scripts from disk. No decision is open. The class is being moved and its fifth test, for a script that cannot be read, is being written; the suite then holds 106 tests."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-22T04:30:46Z",
                "finished": "2026-12-22T14:58:36Z",
                "report": "Every fix the first review asked for is built, on Gradle 9.9.4 with Dokka 2.3.1. `VerifyBomCoverageTest` is in the integration set and has its fifth test, which failed when the cause it guards was dropped on purpose. All 106 tests pass in 17 classes: component 12, deterministic 25, integration 58, e2e 6 and nonfunctional 5."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-22T14:58:36Z"
              }
            ]
          },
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
            }
          ]
        },
        {
          "since": "2026-12-22T15:24:53Z",
          "ended": "2026-12-22T15:33:25Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T15:33:21Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The three test gaps of the second review pass are closed, in test code only. The e2e test of the stdlib floor now rejects a raised version, the BOM coverage guard's comment pattern has a test for each case it promises, and the repair advice of two of its messages is asserted. Each was seen to fail when the behaviour it guards was broken on purpose. All 108 tests pass in 17 classes: component 12, deterministic 27, integration 58, e2e 6 and nonfunctional 5.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "finished": "2026-12-22T15:33:21Z",
                "report": "The three test gaps of the second review pass are closed, in test code only. The e2e test of the stdlib floor now rejects a raised version, the BOM coverage guard's comment pattern has a test for each case it promises, and the repair advice of two of its messages is asserted. Each was seen to fail when the behaviour it guards was broken on purpose. All 108 tests pass in 17 classes: component 12, deterministic 27, integration 58, e2e 6 and nonfunctional 5."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-22T15:33:21Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-22T16:16:05Z",
          "ended": "2026-12-22T16:16:36Z",
          "endedBy": "halted",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-22T16:16:05Z",
            "note": "Quality Review 3: changes-requested"
          },
          "detail": "All 108 tests pass, the code has no finding, and the three gaps of the second pass are fixed. Eight test gaps are new, one medium and seven low. The medium one: `TestSetFilterTest` does not check that its JUnit 5 probe of `graphics-core` ran, so a lost JUnit Platform setting would go unnoticed on CI. The low ones are assertions looser than what they stand for: the Kotlin 2.1.20 consumer reads no library class, and parts of the BOM coverage contract, the javadoc jar's source task, a single configuration cache problem, the `.gitignore` exceptions, one form of project rename and the cause of two exceptions are not asserted.",
          "remediation": {
            "pass": 3
          },
          "qa": [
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
              "note": "108 of 108 tests pass, the code check finds nothing, and the three findings of Quality Review 2 are fixed. The 8 test findings, all in the build-logic tests, are new: one medium, `TestSetFilterTest` does not check that its JUnit 5 probe of `graphics-core` ran, so a lost JUnit Platform setting would go unnoticed on CI; seven low, each an assertion looser than what it stands for: the Kotlin 2.1.20 consumer reads no library class, and parts of the BOM coverage contract, the javadoc jar's source task, a single configuration cache problem, the `.gitignore` exceptions, one form of project rename and the cause of two exceptions go unasserted. This was the last review pass: what becomes of the eight waits on you."
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Fix all eight test gaps now, or fix the medium one and record the other seven as known gaps?",
              "options": [
                "Fix all eight",
                "Fix the medium one only"
              ],
              "answer": null,
              "asked": "2026-12-22T16:16:36Z",
              "answered": "2026-12-22T16:18:45Z"
            }
          ]
        },
        {
          "since": "2026-12-22T16:18:45Z",
          "ended": "2026-12-22T16:56:58Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T16:56:42Z",
            "note": "1 of 1 stage done"
          },
          "detail": "All eight test gaps of the third review pass are fixed, in test code only. Each fix was seen to fail when the behaviour it guards was broken on purpose. All 115 tests pass in 17 classes, in one uninterrupted run: component 12, deterministic 31, integration 61, e2e 6 and nonfunctional 5.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "finished": "2026-12-22T16:56:42Z",
                "report": "All eight test gaps of the third review pass are fixed, in test code only. Each fix was seen to fail when the behaviour it guards was broken on purpose. All 115 tests pass in 17 classes, in one uninterrupted run: component 12, deterministic 31, integration 61, e2e 6 and nonfunctional 5."
              }
            ]
          },
          "qa": [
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
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T16:56:58Z",
          "ended": "2026-12-22T19:48:13Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-22T19:43:45Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T17:05:32Z",
                "finished": "2026-12-22T17:19:31Z",
                "report": "The first documentation check found 72 points, most of them missing or inaccurate comments. They are being fixed, and Dokka will fail on warnings from now on. The logo and the stylesheet of the API site stay with #12. The game client builds with this library on Gradle 9.0.0 and on Gradle 9.9.4."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T17:19:31Z",
                "finished": "2026-12-22T18:10:02Z",
                "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T18:10:02Z",
                "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T18:10:02Z",
                "finished": "2026-12-22T19:17:21Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T19:17:21Z",
                "finished": "2026-12-22T19:22:08Z",
                "report": "A Dokka warning now fails the documentation build, and the nonfunctional tests wait for the integration tests in every run. All 115 tests pass with both. The README, the contributing guide and the changelog say so, and their commands now also work in Windows PowerShell."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T19:23:03Z",
                "finished": "2026-12-22T19:39:16Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T19:39:16Z",
                "finished": "2026-12-22T19:43:45Z"
              }
            ]
          }
        },
        {
          "since": "2026-12-23T13:35:25Z",
          "ended": "2026-12-23T13:50:55Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "document",
            "at": "2026-12-23T13:35:25Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T17:05:32Z",
                "finished": "2026-12-22T17:19:31Z",
                "report": "The first documentation check found 72 points, most of them missing or inaccurate comments. They are being fixed, and Dokka will fail on warnings from now on. The logo and the stylesheet of the API site stay with #12. The game client builds with this library on Gradle 9.0.0 and on Gradle 9.9.4."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T17:19:31Z",
                "finished": "2026-12-22T18:10:02Z",
                "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T18:10:02Z",
                "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T18:10:02Z",
                "finished": "2026-12-22T19:17:21Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T19:17:21Z",
                "finished": "2026-12-22T19:22:08Z",
                "report": "A Dokka warning now fails the documentation build, and the nonfunctional tests wait for the integration tests in every run. All 115 tests pass with both. The README, the contributing guide and the changelog say so, and their commands now also work in Windows PowerShell."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T19:23:03Z",
                "finished": "2026-12-22T19:39:16Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-22T19:39:16Z",
                "finished": "2026-12-22T19:43:45Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T19:48:13Z",
          "ended": "2026-12-22T19:48:27Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T19:48:13Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        },
        {
          "since": "2026-12-23T02:04:46Z",
          "ended": "2026-12-23T02:25:36Z",
          "endedBy": "landed",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-23T02:04:46Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T19:48:27Z",
          "ended": "2026-12-23T02:04:46Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "merge",
            "at": "2026-12-22T19:48:27Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        },
        {
          "since": "2026-12-23T02:25:36Z",
          "ended": "2026-12-23T13:35:25Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "landed",
            "at": "2026-12-23T02:25:36Z"
          },
          "detail": "Landed in PR #14."
        }
      ]
    },
    "outages": [
      {
        "step": "plan",
        "since": "2026-11-14T07:57:59Z",
        "ended": "2026-11-22T02:16:28Z",
        "reason": "The run stopped during the plan step's edit pass, before the pass changed any document, and was taken up again from where it stood."
      }
    ],
    "asked": [
      {
        "step": "plan",
        "text": "Which Gradle version does the wrapper pin, and what is the fallback?",
        "options": [
          "Pin 9.9.2, keep 9.7.1 as the fallback with its open advisories stated",
          "Pin 9.9.2 with no lower fallback; fix forward",
          "Keep 9.8.2 with its seven open advisories stated",
          "Pin 9.7.1, inside the Kotlin plugin's documented range, with its ten open advisories stated"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "Which Dokka version?",
        "options": [
          "2.3.0",
          "Keep 2.2.0 and state the FreeMarker CVE it ships as a known risk"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "Take the patch releases of MockK 1.14.12, logback 1.6.8 and kotlin-logging 8.0.7?",
        "options": [
          "Bump all three",
          "Keep 1.14.11, 1.6.5 and 8.0.4"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "gradle/actions moved to 6.4.1, a security fix within v6: how is it pinned?",
        "options": [
          "Keep setup-gradle@v6, which already gives 6.4.1",
          "Pin @v6.4.1 or its commit"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "setup-java 6.3.0 turns off the Java problem matcher by default: turn it back on?",
        "options": [
          "Add no input and record the change",
          "Add problem-matcher: true to the four setup-java steps"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "Rename the build's test-selection code names (-PtestLevel, TEST_LEVELS, TestLevels.kt and the rest) to test-set names, or change only the prose?",
        "options": [
          "Prose only; the code names stay as they are",
          "Rename the code names too (-PtestSet, TEST_SETS, TestSets.kt and the rest)"
        ],
        "answer": null,
        "asked": "2026-11-22T02:44:20Z",
        "answered": "2026-11-22T03:03:15Z"
      },
      {
        "step": "plan",
        "text": "Does this repository keep copies of the coding rules, now that the other repositories removed theirs on 2026-11-16 and the rules live only in the organisation repository?",
        "options": [
          "No copies: CONTRIBUTING points to the organisation's Policy and Design Manifesto and keeps only this repository's facts",
          "Copies as designed, from MyGameTools' last version"
        ],
        "answer": null,
        "asked": "2026-11-22T03:43:57Z",
        "answered": "2026-11-22T03:45:26Z"
      },
      {
        "step": "implementation",
        "text": "Manual check M1 does not reproduce the expected empty-site failure: removing the hoisted Kotlin plugins fails earlier, in the publishing plugin. How do the TestKit suites handle it?",
        "options": [
          "Follow the plan's rule for this case: drop the negative-control method and the hoist half of ConfigurationCacheTest, and record it",
          "Re-plan the negative control to pin the publishing plugin's failure instead"
        ],
        "answer": null,
        "asked": "2026-11-22T04:25:04Z",
        "answered": "2026-11-22T22:52:57Z"
      },
      {
        "step": "implementation",
        "text": "When are the manual IDE and browser checks (M9, M10 and the IDE check of the build definition) done?",
        "options": [
          "All at once after U6, before the review",
          "Now, for the stages built so far"
        ],
        "answer": null,
        "asked": "2026-11-22T04:25:04Z",
        "answered": "2026-11-22T22:52:57Z"
      },
      {
        "step": "implementation",
        "text": "The revised plan adds a second negative control that removes the Kotlin and publishing aliases, so Dokka documents nothing and verifyDokkaSourceSets fails, and the configuration-cache test uses the same removal. Does it stay?",
        "options": [
          "Keep both controls: the publishing plugin's failure and the Dokka guard's failure, with the configuration-cache test on the second",
          "Pin only the publishing plugin's failure: drop the second control and the hoist half of the configuration-cache test"
        ],
        "answer": null,
        "asked": "2026-11-22T23:09:41Z",
        "answered": "2026-11-23T00:41:12Z"
      },
      {
        "step": "implementation",
        "text": "When are the manual IDE and browser checks (M9, M10 and the IDE check of the build definition) done?",
        "options": [
          "All at once after U6, before the review",
          "Now, for the stages built so far"
        ],
        "answer": null,
        "asked": "2026-11-22T23:09:41Z",
        "answered": "2026-11-23T00:41:12Z"
      },
      {
        "step": "implementation",
        "text": "How did the manual checks go: IntelliJ IDEA import (catalog accessors resolve in the root and build-logic scripts, .editorconfig read, no red imports in build-logic), the rendered Dokka site (module names and footer), and the Markdown preview of README.md and CONTRIBUTING.md?",
        "options": [
          "All clean",
          "A problem was found"
        ],
        "answer": null,
        "asked": "2026-11-23T02:21:54Z",
        "answered": "2026-12-22T02:15:03Z"
      },
      {
        "step": "remediation",
        "text": "Which test set should VerifyBomCoverageTest go in? It writes and reads real files, while the component set is described as free of external side effects.",
        "options": [
          "Move to integration",
          "Keep in component"
        ],
        "answer": null,
        "asked": "2026-12-22T05:14:32Z",
        "answered": "2026-12-22T14:35:41Z"
      },
      {
        "step": "remediation",
        "text": "Fix all eight test gaps now, or fix the medium one and record the other seven as known gaps?",
        "options": [
          "Fix all eight",
          "Fix the medium one only"
        ],
        "answer": null,
        "asked": "2026-12-22T16:16:36Z",
        "answered": "2026-12-22T16:18:45Z"
      }
    ],
    "questions": [],
    "research": null,
    "stages": [
      {
        "id": "U1",
        "name": "Build definition",
        "state": "done",
        "rows": [
          "build-definition"
        ],
        "started": "2026-11-22T03:56:24Z",
        "finished": "2026-11-22T04:00:31Z",
        "report": "The Gradle 9.9.2 wrapper (bin distribution, checksum pinned), settings, gradle.properties, the version catalog, the root build with the plugin hoist and the Dokka aggregate block, and the .gitignore, .gitattributes and .editorconfig rules are in place, each as the plan writes it. The module-less build runs help, tasks, build, check and dokkaGeneratePublicationHtml green and reuses its configuration cache; the wrapper jar matches the published 9.9.2 checksum and regenerates unchanged; the root classpath holds Kotlin 2.4.21, Dokka 2.3.0 and the publish plugin 0.37.0; the only deprecation is Dokka's Configuration.setVisible; isolated projects report no problem. The Dokka aggregate succeeds with no module and writes an empty site. No deviation from the plan. The index checks (gradlew mode 100755, line-ending attributes, file modes) run on the committed tree."
      },
      {
        "id": "U2",
        "name": "Convention layer and build helpers",
        "state": "done",
        "rows": [
          "build-logic-conventions"
        ],
        "started": "2026-11-22T04:00:31Z",
        "finished": "2026-11-22T04:07:27Z",
        "report": "Added the build-logic included build: the spartangraphics.kmp-library, spartangraphics.jvm-library and spartangraphics.publishing convention plugins and their helpers in com.spartanlabs.graphics.build (catalog lookups, consumer floor, public-API guard, test-set selection, Dokka wiring with its source-set guard, the BOM coverage task), included from the root settings through pluginManagement. :build-logic:check, run both as an included build and standalone, is green under --warning-mode all with no warning from build-logic; build-logic also assembles on Gradle 9.0.0; exactly three plugin descriptors are generated; help reuses the configuration cache on its second run; build output stays ignored. No deviations from the plan."
      },
      {
        "id": "U3",
        "name": "Modules and the BOM",
        "state": "done",
        "rows": [
          "modules-and-bom"
        ],
        "started": "2026-11-22T04:07:27Z",
        "finished": "2026-11-22T04:15:26Z",
        "report": "graphics-core (Kotlin Multiplatform), graphics-desktop (JVM) and graphics-bom (platform) are built with their scripts, READMEs, settings include and root Dokka list; the three ABI dumps are empty and kotlin-js-store/yarn.lock is generated. ./gradlew build is green twice with the configuration cache reused, and the pre-commit run check :build-logic:test -PtestSet=component,deterministic is green. The BOM publishes four constraints at 0.1.0-SNAPSHOT; every library variant carries the BOM as a platform, the JVM 21 attribute and kotlin-stdlib 2.2.0. The three negative controls behave as planned. The fresh-clone and composite-consumer checks wait for the change-set commit."
      },
      {
        "id": "U4a",
        "name": "Build-logic tests: in-process tests and test wiring",
        "state": "done",
        "rows": [
          "build-logic-tests"
        ],
        "brief": "The component and deterministic classes run in :build-logic:test, and the heavy test tasks are wired off check.",
        "kind": "work",
        "started": "2026-11-22T04:15:26Z",
        "finished": "2026-11-22T04:24:13Z",
        "report": "The build-logic test wiring is appended to build-logic/build.gradle.kts: JUnit 5 and MockK on the test classpath, every test task kept out of the build cache, :build-logic:test running the component and deterministic sets, and integrationTest, e2eTest and nonfunctionalTest registered off check, never up to date. The seven in-process classes (38 tests) pass, as do ./gradlew check :build-logic:test -PtestSet=component,deterministic, :build-logic:check and ./gradlew build. Reordering the test sets turns TestSetsTest red, and ignoring an unknown set turns ConfigureTestSetsTest red; both breaks were reverted."
      },
      {
        "id": "U4b",
        "name": "Build-logic tests: TestKit suites",
        "state": "done",
        "rows": [
          "build-logic-tests"
        ],
        "brief": "The integration, e2e and nonfunctional suites run against a copy of the real build.",
        "kind": "work",
        "started": "2026-11-22T04:24:13Z",
        "finished": "2026-11-23T01:09:45Z",
        "report": "The integration, e2e and nonfunctional suites now run against a copy of the real build: ten classes and 59 tests, all green (integration 49, e2e 6, nonfunctional 4). The root build's plugin comment and the Dokka guard's message now state the measured failures of the root hoist, and both hoist checks gave the measured outcomes. Each of the nine deliberate breaks turned its tests red and was reverted."
      },
      {
        "id": "U5",
        "name": "CI workflow",
        "state": "done",
        "rows": [
          "ci-and-release"
        ],
        "started": "2026-11-23T01:09:45Z",
        "finished": "2026-11-23T01:25:47Z",
        "report": "Added .github/workflows/ci.yml as planned: the change-detection job and the four required jobs Build (windows-latest), Compile (ubuntu-latest), Compile (macos-latest) and build-logic (TestKit); there is no release workflow. The file parses as YAML, its job names match the protection's four check names exactly, and the three Gradle command lines resolve in dry runs; the Windows job's command runs green locally. The e2e fixture now starts the consumer without build output, so a repeated run of CompositeConsumerFloorTest on the same TestKit root is green. One gap is open: the documentation-only skip writes relevant=false when git diff itself fails, so it does not fail open as planned. Every check that needs a pushed branch or a pull request waits for the commit."
      },
      {
        "id": "U6",
        "name": "Repository documents",
        "state": "done",
        "rows": [
          "repository-docs-and-rules"
        ],
        "started": "2026-11-23T01:25:47Z",
        "finished": "2026-11-23T02:13:44Z",
        "report": "README.md now describes the library, its three modules, how to build, test and consume it; CONTRIBUTING.md supplements the organisation's contributing guide with this repository's coding-rules pointer, module layout, commit scopes, commands, test sets, public API guard, the six steps for adding a module, CI and branch protection, versioning, the composite-consumer floor and releasing; CHANGELOG.md records the build skeleton under [Unreleased]. Every relative link and in-file anchor resolves, the names the documents state match the build files, and the release task publishAndReleaseToMavenCentral exists in all three modules. The CI documentation-only skip now fails open, and every built file is wrapped at 120 columns, table rows and the few lines a wrap would break aside. The e2e composite-consumer fixture now starts the consumer without build output."
      }
    ],
    "open": [
      {
        "text": "CompositeConsumerFloorTest fails when run again on the same TestKit root. The consumer's build output survives, so :compileKotlin is UP_TO_DATE where the class expects SUCCESS, and the plan names no step that clears it. The class is green on a TestKit root without that output.",
        "raised": "implementation-stage U4b",
        "shownOpen": "2026-11-23T01:09:45Z",
        "resolved": "2026-11-23T01:22:40Z"
      },
      {
        "text": "CompositeConsumerFloorTest fails when run again on the same TestKit root",
        "raised": "implementation-stage U5",
        "shownOpen": "2026-11-23T01:25:47Z",
        "resolved": "2026-11-23T01:22:40Z"
      },
      {
        "text": "The documentation-only skip of ci.yml writes relevant=false when git diff fails (no pipefail), so a failed detection skips the four required jobs instead of running them",
        "raised": "implementation-stage U5",
        "shownOpen": "2026-11-23T01:25:47Z",
        "resolved": "2026-11-23T01:49:49Z"
      },
      {
        "text": "CONTRIBUTING.md, \"Adding a module\", step 1 creates the module folder but does not name its README.md, which step 1 of the module path in plan-modules-and-bom.md §4.6 includes. The other five steps match in action and order.",
        "raised": "implementation-stage U6",
        "shownOpen": "2026-11-23T02:13:44Z",
        "resolved": "2026-11-23T02:20:27Z"
      },
      {
        "text": "Two Gradle advisories of 2026-12-10 affect the pinned Gradle 9.9.2: GHSA-586q-8676-p43g (critical, precompiled script plugins with third-party jars on their classpath, which build-logic has) and GHSA-882j-w269-vr32 (high, includeModule filters, which this build does not use). Both are fixed in 9.9.4. Dokka 2.3.0 bundles a Jackson version CVE-2026-110879 affects, fixed in Dokka 2.3.1. The wrapper moves to Gradle 9.9.4 and the catalog to Dokka 2.3.1.",
        "raised": "Quality Review 1",
        "shownOpen": "2026-12-22T02:57:29Z",
        "resolved": "2026-12-22T05:14:22Z"
      },
      {
        "text": "`VerifyBomCoverageTest` writes and reads real files while it sits in the component set, which the testing rule describes as free of external side effects. Its test set is to be decided; the recommendation is to move the class to the integration set.",
        "raised": "implementation-stage",
        "ref": "plan-build-logic-tests.md#15-considerations",
        "shownOpen": "2026-12-22T04:30:46Z",
        "resolved": "2026-12-22T14:35:41Z"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "finished": "2026-12-22T16:56:42Z",
          "report": "All eight test gaps of the third review pass are fixed, in test code only. Each fix was seen to fail when the behaviour it guards was broken on purpose. All 115 tests pass in 17 classes, in one uninterrupted run: component 12, deterministic 31, integration 61, e2e 6 and nonfunctional 5."
        }
      ]
    },
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-22T17:05:32Z",
          "finished": "2026-12-22T17:19:31Z",
          "report": "The first documentation check found 72 points, most of them missing or inaccurate comments. They are being fixed, and Dokka will fail on warnings from now on. The logo and the stylesheet of the API site stay with #12. The game client builds with this library on Gradle 9.0.0 and on Gradle 9.9.4."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-22T17:19:31Z",
          "finished": "2026-12-22T18:10:02Z",
          "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-22T18:10:02Z",
          "report": "The comments are corrected in 36 files after two documentation checks. The build and the API documentation finish without a warning, and a broken link in a comment now fails the documentation build. All 115 tests pass on the final text. The plan is being brought in line with what was built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-22T18:10:02Z",
          "finished": "2026-12-22T19:17:21Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-22T19:17:21Z",
          "finished": "2026-12-22T19:22:08Z",
          "report": "A Dokka warning now fails the documentation build, and the nonfunctional tests wait for the integration tests in every run. All 115 tests pass with both. The README, the contributing guide and the changelog say so, and their commands now also work in Windows PowerShell."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T19:23:03Z",
          "finished": "2026-12-22T19:39:16Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-22T19:39:16Z",
          "finished": "2026-12-22T19:43:45Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-10-20",
      "ref": "research/README.md",
      "note": "seven questions and seven findings files; 150 tier-A and 51 tier-B load-bearing claims re-opened at source, all hold; reconciled in 6706d9b and landed on `main` by PR #11 (merge 6c71ecb)"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-11-22",
      "ref": "architecture.md",
      "note": "26 options over the seven units, from `architecture.md` §9, one accepted for each unit"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-11-22",
      "ref": "architecture.md",
      "note": "the architecture and its seven unit plans, brought up to Gradle 9.9.2, Dokka 2.3.0 and the current library releases, with test sets named by set, no release workflow and no copy of the coding rules"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-23",
      "ref": "PR #14",
      "note": "merged as 15d77ee"
    }
  ],
  "trail": [
    {
      "date": "2026-10-20",
      "column": "gap",
      "label": "Issue #3 opened, the first stage of Phase 1 (#1)",
      "ref": "#3"
    },
    {
      "date": "2026-10-20",
      "column": "gap",
      "label": "Baseline: `main` at the merge of PR #10, the roadmap and its research",
      "ref": "765bf15"
    },
    {
      "date": "2026-10-20",
      "column": "gap",
      "label": "Research: seven findings files, then the questions, verification and summary",
      "ref": "66ee3b6"
    },
    {
      "date": "2026-10-20",
      "column": "gap",
      "label": "Research-halt decisions recorded in the research summary",
      "ref": "a9cd13b"
    },
    {
      "date": "2026-10-25",
      "label": "Sizing confirmed by the user: one pull request on `feature/3-g1-build-skeleton` with ordered commits U1 to U6, and U7 as confirmed GitHub settings steps around the merge",
      "ref": "#3"
    },
    {
      "date": "2026-10-25",
      "label": "Architecture §13, Consideration 1 resolved as (a): the research lands first as its own documentation pull request (Refs #3), and the feature branch starts from the updated `main`",
      "ref": "architecture.md#12-considerations"
    },
    {
      "date": "2026-10-25",
      "column": "gap",
      "label": "Research summary reconciled: Level 1 of the test levels defined as a process, and the Gradle Security Subscription correction to the wrapper finding",
      "ref": "6706d9b"
    },
    {
      "date": "2026-10-25",
      "column": "gap",
      "label": "Research landed on `main` by PR #11 (Refs #3); the plan is verified against this commit",
      "ref": "6c71ecb"
    },
    {
      "date": "2026-10-25",
      "label": "Branch `feature/3-g1-build-skeleton` cut from `main` at the merge of PR #11, in the main checkout and not pushed yet; the plan is still under the plan's verification",
      "ref": "6c71ecb"
    },
    {
      "date": "2026-10-25",
      "label": "Halted in the plan's verification: verdict sound with 13 deltas; waiting on you to accept them and to decide considerations C1 to C3",
      "ref": "#3"
    },
    {
      "date": "2026-11-14",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (Answers to six questions on versions and test-set naming)"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Resumed at the plan"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Halted at the plan: waiting on you (An answer on whether this repository keeps copies of the coding rules)"
    },
    {
      "date": "2026-11-22",
      "column": "verdict",
      "label": "Plan accepted"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Branch `feature/3-g1-build-skeleton` cut; implementation starts at U1"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "U1 done; U2 current: Convention layer and build helpers"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "U2 done; U3 current: Modules and the BOM"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "U3 done; U4a current: Build-logic tests: in-process tests and test wiring"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "U4a done; U4b current: Build-logic tests: TestKit suites"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Halted at implementation: waiting on you (How the TestKit suites handle the M1 result, and when the manual IDE and browser checks are done)"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-11-22",
      "column": "built",
      "label": "Halted at implementation: waiting on you (Whether the second negative control stays, and when the manual IDE and browser checks are done)"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "U4b done; U5 current: CI workflow"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "U5 done; U6 current: Repository documents"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Open point resolved: CompositeConsumerFloorTest fails when run again on the same TestKit root"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Implementation done (7 stages); Quality Review next"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Open point resolved: CompositeConsumerFloorTest fails when run again on the same TestKit root. The consumer's build output survives, so :compileKotlin is UP_TO_DATE where the class expects SUCCESS, and the plan names no step that clears it. The class is green on a TestKit root without that output."
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Open point resolved: The documentation-only skip of ci.yml writes relevant=false when git diff fails (no pipefail), so a failed detection skips the four required jobs instead of running them"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Halted at implementation: waiting on you (The manual IDE, Dokka site and Markdown preview checks)"
    },
    {
      "date": "2026-11-23",
      "column": "built",
      "label": "Open point resolved: CONTRIBUTING.md, \"Adding a module\", step 1 creates the module folder but does not name its README.md, which step 1 of the module path in plan-modules-and-bom.md §4.6 includes. The other five steps match in action and order."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at implementation"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 1: changes requested, 17 findings (1 minor, 16 other; 15 test, 2 code)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution: 2 stages current in parallel: Plan re-pass for Quality Review 1's findings | Fixes for Quality Review 1's findings"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: Two Gradle advisories of 2026-12-10 affect the pinned Gradle 9.9.2: GHSA-586q-8676-p43g (critical, precompiled script plugins with third-party jars on their classpath, which build-logic has) and GHSA-882j-w269-vr32 (high, includeModule filters, which this build does not use). Both are fixed in 9.9.4. Dokka 2.3.0 bundles a Jackson version CVE-2026-110879 affects, fixed in Dokka 2.3.1. The wrapper moves to Gradle 9.9.4 and the catalog to Dokka 2.3.1."
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (The test set of `VerifyBomCoverageTest`)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Resolution"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Open point resolved: `VerifyBomCoverageTest` writes and reads real files while it sits in the component set, which the testing rule describes as free of external side effects. Its test set is to be decided; the recommendation is to move the class to the integration set.",
      "ref": "plan-build-logic-tests.md#15-considerations"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 2: changes requested, 3 findings (2 minor, 1 other; 3 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Quality Review 3: changes requested, 8 findings (4 minor, 4 other; 8 test)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at Correction: waiting on you (What to do with the eight test gaps of the third review pass)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Landed in PR #14, merge 15d77ee",
      "ref": "PR #14"
    },
    {
      "date": "2026-12-23",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "build-definition",
      "group": "Code",
      "name": "U1 · Build definition",
      "system": "build-definition",
      "where": "`settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `gradle/`, `.gitignore`, `.gitattributes`, `.editorconfig`",
      "gap": {
        "kind": "missing",
        "summary": "The repository has no build at the baseline: no Gradle wrapper, settings, root build script, properties or version catalog, so nothing pins the toolchain, names the projects or loads a plugin. The existing `.gitignore` ignores every `*.jar`, which would leave the wrapper jar uncommitted.",
        "detail": "Where the plugins load matters: in MyGameTools, while the Kotlin plugin lived only in per-module classloaders, the root's Dokka could not load `KotlinBasePlugin` and each module rendered an empty site.",
        "evidence": [
          ".gitignore:14 — `*.jar`, which would drop `gradle/wrapper/gradle-wrapper.jar` (re-checked in the research's verification)",
          "765bf15 — the tree holds `README.md`, `LICENSE`, `.gitignore` and `docs/` only: no `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties` or `gradle/`",
          "`research/README.md`, Summary — the MyGameTools empty-site failure and its root `plugins {}` precedent"
        ],
        "source": "research/README.md §Summary, Build structure; Toolchain, versions and the consumer floor",
        "link": "research/README.md#build-structure-build-logic-the-catalog-and-plugin-loading"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The wrapper pins Gradle 9.9.2, the -bin distribution, with its published checksum.",
            "ref": "plan-build-definition.md#31-the-gradle-wrapper",
            "excerpt": {
              "ref": "plan-build-definition.md#31-the-gradle-wrapper",
              "heading": "3.1 The Gradle wrapper",
              "paragraph": "The wrapper pins Gradle 9.9.4, the `-bin` distribution, with its published checksum.",
              "hash": "0542fe416f0b"
            }
          },
          {
            "text": "Gradle 9.7.1 is the two-line fallback, used only if 9.9.2 shows an incompatibility, and it carries ten open Gradle advisories.",
            "ref": "plan-build-definition.md#31-the-gradle-wrapper",
            "excerpt": {
              "ref": "plan-build-definition.md#31-the-gradle-wrapper",
              "heading": "3.1 The Gradle wrapper",
              "paragraph": "The wrapper pins Gradle 9.9.4, the `-bin` distribution, with its published checksum.",
              "hash": "0542fe416f0b"
            }
          },
          {
            "text": "One version catalog holds every version the build uses, except the foojay resolver's in the settings script.",
            "ref": "plan-build-definition.md#34-gradlelibsversionstoml",
            "excerpt": {
              "ref": "plan-build-definition.md#34-gradlelibsversionstoml",
              "heading": "3.4 `gradle/libs.versions.toml`",
              "paragraph": "The catalog:",
              "hash": "37b0381bc81c"
            }
          },
          {
            "text": "The root build applies the Kotlin, Dokka and vanniktech plugins once from the catalog's aliases, so every module shares one plugin classloader.",
            "ref": "plan-build-definition.md#35-root-buildgradlekts",
            "excerpt": {
              "ref": "plan-build-definition.md#35-root-buildgradlekts",
              "heading": "3.5 Root `build.gradle.kts`",
              "paragraph": "The root applies Dokka but no Kotlin plugin, so Dokka's adapter registers no source set at the root and prints no warning there. · There is no `dependencies { dokka(project(...)) }` block: U3 adds it between `plugins` and `dokka`, one entry per library module and never `graphics-bom`. · The text contains `©` (U+00A9). The file is UTF-8 without BOM, which `.editorconfig` (`charset = utf-8`) enforces.",
              "hash": "a4a19ed4852d"
            }
          },
          {
            "text": "The replacement `.gitignore` keeps the wrapper jar and every rule of the existing IDE and editor section.",
            "ref": "plan-build-definition.md#36-gitignore",
            "excerpt": {
              "ref": "plan-build-definition.md#36-gitignore",
              "heading": "3.6 `.gitignore`",
              "paragraph": "The file on `main` (GitHub's Java template plus an \"IDE and editor files\" section) is replaced by the Gradle, Kotlin and IDE set. The package-file rules of the template are kept so a stray build artefact is not committed, and the one repository-owned jar is un-ignored. BlueJ and J2ME entries (the template's first lines) are dropped: nothing in this toolchain produces them. Every rule of `main`'s \"IDE and editor files\" section stays: `.idea/`, `.vscode/`, `.fleet/`, `.settings/`, `.nbproject/`, `.project`, `.classpath`, `*.iml`, `*.iws`, `*.ipr`, `*.swp` and `*~` each appear below.",
              "hash": "81d164b9611a"
            }
          },
          {
            "text": "Line endings are LF in every checkout except batch files, and `gradlew` is committed with mode 100755.",
            "ref": "plan-build-definition.md#37-gitattributes",
            "excerpt": {
              "ref": "plan-build-definition.md#37-gitattributes",
              "heading": "3.7 `.gitattributes`",
              "paragraph": "The three explicit rules (`**/api/*.api`, `gradlew`, `kotlin-js-store/**/yarn.lock`) are redundant with the catch-all `* text=auto eol=lf` on purpose: they are the stated contract, survive a later change of the catch-all, and are the exact lines `RepositoryContractTest` (U4) looks for. Each must stay on its own line, spelled as above. · The comment above the `api` rule corrects GeneralTools' wording: the plugin compares line by line, not byte for byte (`abi-validation-across-modules.md` F5). The correction costs nothing there and is recorded in the architecture §7.3.",
              "hash": "41e191d92ad3"
            }
          }
        ],
        "defense": "Gradle 9.9.2 is the one wrapper that fixes all ten open Gradle advisories, at the cost of one known Dokka deprecation; 9.7.1 stays a two-line fallback for a measured incompatibility, and 9.8.2 is neither in the plugin's range nor fixed. One catalog and the root hoist give every module one version of each plugin in one classloader, the shape that stopped a sibling build rendering empty sites. The unit is the build definition alone, with no Kotlin, so its checks are the wrapper, the configuration and the IDE rather than a test of its own.",
        "steps": [
          {
            "id": "§8.4 step 1",
            "what": "Write the repository text rules first, the replacement `.gitignore`, `.gitattributes` and `.editorconfig` (§3.6 to §3.8), so the wrapper files are written under them.",
            "files": [
              ".gitignore",
              ".gitattributes",
              ".editorconfig"
            ],
            "check": "B7, B8 and B11: the wrapper jar, the `build-logic` sources and `yarn.lock` are not ignored, the dumps and `gradlew` are LF, and no file holds a CR or trailing whitespace.",
            "link": "plan-build-definition.md#84-order-of-work"
          },
          {
            "id": "§8.4 step 2",
            "what": "Write the version catalog, `gradle.properties`, `settings.gradle.kts` and the root `build.gradle.kts` with its plugin hoist (§3.2 to §3.5).",
            "files": [
              "gradle/libs.versions.toml",
              "gradle.properties",
              "settings.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "`./gradlew help` configures with the four plugins on the root classpath, and B6 shows the catalog's versions.",
            "link": "plan-build-definition.md#35-root-buildgradlekts"
          },
          {
            "id": "§8.4 step 3",
            "what": "Generate the Gradle 9.9.2 wrapper with its published checksum, a second time so no older Gradle's jar stays, and give `gradlew` mode 100755 (§3.1).",
            "files": [
              "gradle/wrapper/gradle-wrapper.properties",
              "gradle/wrapper/gradle-wrapper.jar",
              "gradlew",
              "gradlew.bat"
            ],
            "check": "`./gradlew --version` prints Gradle 9.9.2, and B1, B4 and B5 match the published checksums.",
            "link": "plan-build-definition.md#31-the-gradle-wrapper"
          },
          {
            "id": "§8.4 step 4",
            "what": "Run the module-less build and record its deprecations and the Isolated Projects baseline (§5.1).",
            "files": [],
            "check": "`./gradlew build`, `check` and `:dokkaGeneratePublicationHtml` succeed with no work; B9 shows at most Dokka's `setVisible` deprecation, and B10 attributes every problem to the Kotlin `js` target.",
            "link": "plan-build-definition.md#51-the-gating-set-a-process"
          },
          {
            "id": "§8.4 step 5",
            "what": "After the change-set commit, read the committed modes and line endings.",
            "files": [],
            "check": "B2, B3 and B14: `gradlew` is 100755 and LF, and the other files are 100644.",
            "link": "plan-build-definition.md#84-order-of-work"
          }
        ],
        "tests": [
          "gating — the module-less runs of §5.1 and the manual checks B1 to B14, outcomes in the gating record",
          "integration — `RepositoryContractTest` holds `gradle.properties` and the `.gitattributes` anchor; `DokkaSourceSetGuardTest` holds the hoist's negative control",
          "e2e — `CompositeConsumerFloorTest` evaluates the catalog, the root script and the substitution under Gradle 9.0.0",
          "nonfunctional — `ConfigurationCacheTest` stores and reuses the hoisted root's configuration",
          "uat — none: the unit ships nothing a downstream developer meets directly"
        ],
        "risks": [
          "Gradle 9.9.2 is two minors past the Kotlin Gradle plugin's documented range; B6 and B9 record the first load, and only a measured incompatibility moves the wrapper to 9.7.1, which carries ten open advisories.",
          "A jar left by an older Gradle, or a `*.jar` rule below its negation, would leave the wrapper wrong or untracked; the second generation run, B1 and B7 catch both.",
          "`gradlew` committed as 100644 fails on Linux and macOS; step 5 and B2 set and read the bit, and the CI compile jobs check it again.",
          "The 2 GB daemon heap is an estimate; the first CI runs read it, and it is a one-line change."
        ],
        "source": "plan-build-definition.md §3, §5, §7, §8.4",
        "link": "plan-build-definition.md#3-design"
      },
      "options": [
        {
          "id": "gradle-9-9-2",
          "name": "Gradle 9.9.2 as the wrapper",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The current Gradle release, two minors past the Kotlin Gradle plugin's documented range, and the first public release that fixes all ten open Gradle advisories; its only known cost is Dokka's `setVisible` deprecation.",
          "source": "architecture.md §9, §11"
        },
        {
          "id": "gradle-9-7-1",
          "name": "Gradle 9.7.1 as the wrapper",
          "why": "Inside the Kotlin Gradle plugin's documented range, but open to ten published Gradle advisories, one of them critical, that only 9.9.2 fixes publicly.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The newest release inside the Kotlin Gradle plugin's documented range.",
          "wins": "A measured incompatibility of 9.9.2 on the first run: 9.7.1 is then a two-line change, with its advisories open.",
          "source": "architecture.md §9"
        },
        {
          "id": "gradle-9-8-2",
          "name": "Gradle 9.8.2 as the wrapper",
          "why": "Outside the plugin's documented range all the same, and open to seven advisories, one of them critical.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "One minor past the plugin's documented range instead of two.",
          "wins": "Nothing: it is neither inside the range nor fixed.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "deviated",
        "statements": [
          {
            "text": "The wrapper was generated for Gradle 9.9.4, in place of 9.9.2, the `-bin` distribution, with its published checksum; the properties file holds the 9.9.4 checksum and the wrapper jar matches the published wrapper checksum.",
            "state": "deviated",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          },
          {
            "text": "Gradle 9.9.4 showed no incompatibility, so the 9.7.1 fallback was not taken; with Dokka 2.3.1 the build prints no deprecation.",
            "state": "amended",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          },
          {
            "text": "`gradle/libs.versions.toml` holds the build's versions as the plan writes it, Dokka at 2.3.1.",
            "state": "amended",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          },
          {
            "text": "The root `build.gradle.kts` holds the plugin hoist and the Dokka aggregate block, which also sets `failOnWarning`, so a Dokka warning of the aggregate task fails the site's build; the root classpath holds Kotlin 2.4.21, Dokka 2.3.1 and the publish plugin 0.37.0.",
            "state": "amended",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          },
          {
            "text": "The replacement `.gitignore` was written as the plan gives it.",
            "state": "as-planned",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          },
          {
            "text": "`.gitattributes` and `.editorconfig` were written as the plan gives them; on the committed tree `gradlew` has mode 100755 and LF line ends, and `gradlew.bat` is checked out with CRLF.",
            "state": "as-planned",
            "ref": "final-implementation.md#u1-build-definition",
            "excerpt": {
              "ref": "final-implementation.md#u1-build-definition",
              "heading": "U1 Build definition",
              "paragraph": "One. The `dokka {}` block of the root `build.gradle.kts` sets `dokkaPublications.configureEach { failOnWarning.set(true) }` after `moduleName`, where `plan-build-definition.md` §3.5 gives the block without it. The organisation's rule for Dokka and project sites (R-104) asks every Dokka configuration, the root aggregate and each module, to set it, since without it a broken KDoc link is only a warning and the build passes. On the root it covers the warnings of the aggregate task itself; a broken link in a module's KDoc fails through the module's own setting (U2), as §4.2 measures. The research …",
              "hash": "d226b0463c52"
            }
          }
        ],
        "files": [
          "gradle/wrapper/gradle-wrapper.properties",
          "gradle/wrapper/gradle-wrapper.jar",
          "gradlew",
          "gradlew.bat",
          "settings.gradle.kts",
          "gradle.properties",
          "gradle/libs.versions.toml",
          "build.gradle.kts",
          ".gitignore",
          ".gitattributes",
          ".editorconfig"
        ],
        "verified": "The module-less build runs `help`, `tasks`, `build`, `check` and `:dokkaGeneratePublicationHtml` green and reuses its configuration cache; the Dokka aggregate writes an empty site with no module, and Isolated Projects report no problem. On the finished build, `build --warning-mode all` prints no deprecation, and the aggregate site builds with no Dokka warning.",
        "link": "final-implementation.md#u1-build-definition",
        "changes": [
          {
            "what": "The stage's files are laid out at the 120 columns `.editorconfig` sets, Kotlin in the official code style: a plan line longer than that is wrapped, and the TOML catalog wraps only a comment; the generated `gradlew` and `gradlew.bat` stay as generated.",
            "why": "Layout only, under the 120-column rule every built file follows; every value is the one the plan gives.",
            "when": "all stages",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "The wrapper moves from Gradle 9.9.2 to 9.9.4, and the catalog from Dokka 2.3.0 to 2.3.1.",
            "why": "Two Gradle advisories of 2026-12-10 affect 9.9.2, one of them critical, for precompiled script plugins with third-party jars on their classpath, which `build-logic` has; 9.9.4 fixes both. Dokka 2.3.0 bundles a Jackson version CVE-2026-110879 affects, which 2.3.1 fixes; 2.3.1 also drops the `Configuration.setVisible` deprecation 2.3.0 printed.",
            "when": "Correction of Quality Review 1",
            "link": "plan-build-definition.md#31-the-gradle-wrapper"
          },
          {
            "what": "The root `dokka {}` block sets `failOnWarning` on every Dokka publication, where the plan gives the block without it.",
            "why": "The organisation's rule for Dokka and project sites asks it of the root aggregate and of every module: without it a broken KDoc link is only a warning and the build passes. The research left the setting at its default for G1, whose modules have nothing to document yet.",
            "when": "Document",
            "link": "final-implementation.md#u1-build-definition"
          },
          {
            "what": "The comments and KDoc of the root `build.gradle.kts` read differently from the plan's file blocks; one comment there is worded anew.",
            "why": "They follow the organisation's documentation levels: KDoc states each contract, and a reason stands in a line comment beside the code or is gone where the code needs none. No code differs by it.",
            "when": "Document",
            "link": "final-implementation.md#all-stages"
          }
        ]
      }
    },
    {
      "id": "build-logic-conventions",
      "group": "Code",
      "name": "U2 · Convention layer and build helpers",
      "system": "convention-layer",
      "where": "`build-logic/`; the `pluginManagement` block of `settings.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "No shared build logic exists, so nothing yet gives a library module its consumer floor (Kotlin 2.2 language and stdlib, JVM 21), strict explicit API with ABI validation, the `-PtestLevel` package filter, Dokka with a guard against an empty site, a check that the BOM lists every module, or the Maven Central publishing shape.",
        "detail": "The sibling builds hold these mechanisms in their own build scripts (GeneralTools) or `build-logic` (MyGameTools); this repository has neither. The unit covers systems S2 to S6 (the coverage task) and S9.",
        "evidence": [
          "765bf15 — no `build-logic/` and no build script anywhere in the tree",
          "`research/README.md`, Summary — the floor, ABI-validation and Dokka findings for a KMP and a JVM module with no source"
        ],
        "source": "research/README.md §Summary, Toolchain, versions and the consumer floor; Strict explicit API and ABI validation; Dokka",
        "link": "research/README.md#strict-explicit-api-and-abi-validation"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Three precompiled convention plugins in a pluginManagement build-logic build configure every module from one plugin id.",
            "ref": "plan-build-logic-conventions.md#41-shape",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#41-shape",
              "heading": "4.1 Shape",
              "paragraph": "Solid arrows are calls. `VerifyBomCoverage` is a task class that U3's `graphics-bom/build.gradle.kts` registers; no convention applies it.",
              "hash": "23d9bb3cd6bd"
            }
          },
          {
            "text": "The catalog is read by string in one file, `Catalog.kt`, which fails naming the alias and the table when an entry is missing.",
            "ref": "plan-build-logic-conventions.md#54-catalogkt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#54-catalogkt",
              "heading": "5.4 `.../Catalog.kt`",
              "paragraph": "Error design: the two lookups throw (a missing alias is a mistake in a build file, found on the first configuration, never a recoverable runtime state). `CatalogTest` pins the three message parts.",
              "hash": "792814bdfd9e"
            }
          },
          {
            "text": "The consumer floor is language and API version 2.2 with a kotlin-stdlib requirement of 2.2.0, derived from the catalog's kotlin-floor.",
            "ref": "plan-build-logic-conventions.md#55-floorkt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#55-floorkt",
              "heading": "5.5 `.../Floor.kt`",
              "paragraph": "`applyFloor` and `applyJvmShape` cannot fail (they assign properties). `parseKotlinFloor` never throws; `Catalog.kt` unwraps it. `KotlinFloorTest` asserts the seven inputs named in its KDoc.",
              "hash": "601f159b4cd3"
            }
          },
          {
            "text": "One helper turns on strict explicit API and ABI validation for both library kinds.",
            "ref": "plan-build-logic-conventions.md#56-publicapikt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#56-publicapikt",
              "heading": "5.6 `.../PublicApi.kt`",
              "paragraph": "The 2.4 names only (`filters`, `exclude`, `checkTaskProvider`, `updateTaskProvider`); the removed `enabled`, `klib {}`, `legacyDump {}`, `variants`, `excluded`/`included` are never used.",
              "hash": "789136fda578"
            }
          },
          {
            "text": "`-PtestSet` selects test sets by package filter on every test task, and `gating` is rejected with a message pointing to `CONTRIBUTING.md`.",
            "ref": "plan-build-logic-conventions.md#57-testsetskt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#57-testsetskt",
              "heading": "5.7 `.../TestSets.kt`",
              "paragraph": "Adopted from GeneralTools' `parseTestLevels`: same trimming, blank-skipping and de-duplication. What changed here: the set names (six, of this build), the `gating` message, the pattern function made separately testable (`testSetFilterPattern`), and the property renamed to `-PtestSet`.",
              "hash": "ab600eeb98a4"
            }
          },
          {
            "text": "`verifyDokkaSourceSets` fails the build when Dokka documents no source set.",
            "ref": "plan-build-logic-conventions.md#58-docskt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#58-docskt",
              "heading": "5.8 `.../Docs.kt`",
              "paragraph": "",
              "hash": "c569fab5600c"
            }
          },
          {
            "text": "`verifyBomCoverage` fails check when a library module is missing from the BOM's lists.",
            "ref": "plan-build-logic-conventions.md#59-verifybomcoveragekt",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#59-verifybomcoveragekt",
              "heading": "5.9 `.../VerifyBomCoverage.kt`",
              "paragraph": "Notes for the implementer.",
              "hash": "1362edc8cbb2"
            }
          },
          {
            "text": "The publishing convention selects the artifact shape by module kind and gives the BOM no Dokka.",
            "ref": "plan-build-logic-conventions.md#510-build-logicsrcmainkotlinspartangraphicspublishinggradlekts",
            "excerpt": {
              "ref": "plan-build-logic-conventions.md#510-build-logicsrcmainkotlinspartangraphicspublishinggradlekts",
              "heading": "5.10 `build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts`",
              "paragraph": "Notes.",
              "hash": "81fdefecc590"
            }
          }
        ],
        "defense": "Precompiled script plugins keep the typed `kotlin {}` accessors in the convention scripts, and the typed helpers give them the testability binary plugins would. Reading the catalog by string in one file avoids an internal Gradle class, and per-project conventions stay compatible with Isolated Projects, where `allprojects {}` is not. Every rule a later stage may change is one value in one place, the catalog or `SpartanBuild`; the unit is kept whole because its helpers share one package, one test harness and the conventions that call them.",
        "steps": [
          {
            "id": "§12 step 1a",
            "what": "Create `build-logic`'s settings and build script (`kotlin-dsl`, the catalog import, the plugin markers) and compile the empty build (§5.1, §5.2).",
            "files": [
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew -p build-logic check` is green.",
            "link": "plan-build-logic-conventions.md#51-build-logicsettingsgradlekts"
          },
          {
            "id": "§12 step 1b",
            "what": "Write the seven helper files, compiling after each (§5.3 to §5.9).",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/SpartanBuild.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Catalog.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Floor.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/PublicApi.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/TestSets.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/Docs.kt",
              "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/VerifyBomCoverage.kt"
            ],
            "check": "U2-1: `:build-logic:check --warning-mode all` is green with no warning from `build-logic`'s own sources.",
            "link": "plan-build-logic-conventions.md#53-build-logicsrcmainkotlincomspartanlabsgraphicsbuildspartanbuildkt"
          },
          {
            "id": "§12 step 1c",
            "what": "Write the three convention scripts: publishing, the Kotlin Multiplatform library and the JVM library (§5.10 to §5.12).",
            "files": [
              "build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts",
              "build-logic/src/main/kotlin/spartangraphics.kmp-library.gradle.kts",
              "build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts"
            ],
            "check": "U2-2: `build-logic/build/pluginDescriptors/` holds exactly the three ids.",
            "link": "plan-build-logic-conventions.md#510-build-logicsrcmainkotlinspartangraphicspublishinggradlekts"
          },
          {
            "id": "§12 step 1d",
            "what": "Add `pluginManagement { includeBuild(\"build-logic\") }` as the first statement of the root `settings.gradle.kts` (§5.13).",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "U2-3: `./gradlew help` runs twice, the second run reusing the configuration cache; M2 compiles `build-logic` on Gradle 9.0.0.",
            "link": "plan-build-logic-conventions.md#513-one-cross-unit-block-settingsgradlekts"
          },
          {
            "id": "§12 step 2",
            "what": "After U3, read the generated POMs, apply the publishing convention to a throwaway module and list the `js` compile classpath (§7.1).",
            "files": [],
            "check": "U2-5 to U2-7: the POM fields, the module-kind failure message, and `graphics-bom` on `jsCompileClasspath`.",
            "link": "plan-build-logic-conventions.md#71-the-gating-set-process-outcomes-recorded-in-the-pull-requests-description"
          }
        ],
        "tests": [
          "gating — U2-1 to U2-4 with M2 and M10 at this stage; U2-5 to U2-7 with M1, M5, M6 and M9 after U3",
          "deterministic — `TestSetsTest`, `BomCoverageProblemsTest` and `KotlinFloorTest` hold the parsers and the problem list",
          "component — `ConfigureTestSetsTest`, `VerifyDokkaSourceSetsTest`, `VerifyBomCoverageTest` and `CatalogTest` hold the helpers and the two task classes",
          "integration — `ExplicitApiTest`, `AbiGuardTest`, `TestSetFilterTest`, `CompilerContractTest`, `PublishedMetadataTest`, `DokkaSourceSetGuardTest` and `BomCoverageGuardTest` hold the conventions on a copy of the real build",
          "e2e — `CompositeConsumerFloorTest` applies the conventions under Gradle 9.0.0",
          "nonfunctional — `ConfigurationCacheTest` stores and reuses the guards and the test-set provider"
        ],
        "risks": [
          "None of §5's code has been compiled; the first `:build-logic:check` is the measurement, and its fixes stay in this unit's files.",
          "If the root hoist does not unify the classloaders, the typed Dokka and vanniktech references fail loudly with a class mismatch, never silently; M1 decides.",
          "A Gradle 9.0.0 composite consumer compiles `build-logic` with Kotlin 2.2, so its sources use no newer language feature; `CompositeConsumerFloorTest` and M2 hold it.",
          "`-PtestSet` is global in a composite invocation: a foreign unknown set fails this build with its own message, which `CompositeConsumerFloorTest` asserts."
        ],
        "source": "plan-build-logic-conventions.md §4, §5, §7, §10",
        "link": "plan-build-logic-conventions.md#4-design"
      },
      "options": [
        {
          "id": "precompiled-script-plugins",
          "name": "Precompiled script plugins with typed helpers",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Three precompiled convention scripts in a `pluginManagement` build-logic build, composing typed helpers in `com.spartanlabs.graphics.build`.",
          "source": "architecture.md §5 (S2), §9"
        },
        {
          "id": "binary-convention-plugins",
          "name": "Binary convention plugins through gradlePlugin {}",
          "why": "They lose the typed kotlin {} accessors in the convention scripts, and the helpers already give the same testability.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Convention plugins written as classes and registered through `gradlePlugin {}`.",
          "wins": "A convention that must be applied programmatically with parameters, or a need to publish the conventions.",
          "source": "architecture.md §9"
        },
        {
          "id": "generated-catalog-accessors",
          "name": "Generated catalog accessors on build-logic's classpath",
          "why": "They depend on an internal Gradle class and an open Gradle issue.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The `libs` accessors put on `build-logic`'s classpath through the generated-accessor workaround.",
          "wins": "Gradle supporting catalog accessors in precompiled script plugins.",
          "source": "architecture.md §9"
        },
        {
          "id": "allprojects-configuration",
          "name": "allprojects {} or subprojects {} configuration",
          "why": "Cross-project configuration, incompatible with Isolated Projects and with per-module typed accessors.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Every module configured from the root through `allprojects {}` or `subprojects {}`.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "The `build-logic` included build, attached through `pluginManagement` in the root settings, generates exactly three plugin descriptors: `spartangraphics.kmp-library`, `spartangraphics.jvm-library` and `spartangraphics.publishing`.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "`Catalog.kt` holds the catalog lookups as the plan writes it, and the code compiled as written.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "The consumer-floor helper was written as the plan gives it; `build-logic` also assembles on Gradle 9.0.0.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "The public-API guard helper was written as the plan gives it, for both library kinds; it first runs on modules in U3.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "The test-set selection was written as the plan gives it, its `gating` message pointing to `CONTRIBUTING.md`; its classes are tested in U4.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "The Dokka wiring and `verifyDokkaSourceSets` were written as the plan gives them, with one setting more: `configureDokka()` sets `failOnWarning` in every library module, so a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks.",
            "state": "amended",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "`verifyBomCoverage` reads both comment forms in one left-to-right pass, so a `/*` inside a line comment opens no block that could hide a script's code; it first checked a BOM in U3.",
            "state": "amended",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          },
          {
            "text": "The publishing convention was written as the plan gives it, selecting the artifact shape by module kind; its POMs are read after U3.",
            "state": "as-planned",
            "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
            "excerpt": {
              "ref": "final-implementation.md#u2-convention-layer-and-build-helpers",
              "heading": "U2 Convention layer and build helpers",
              "paragraph": "One. `configureDokka()` in `Docs.kt` sets `dokka.dokkaPublications.configureEach { failOnWarning.set(true) }` in every library module, and its KDoc says that a Dokka warning, such as a KDoc link to a name that does not exist, fails both of the module's HTML tasks. `plan-build-logic-conventions.md` §5.8 gives the function without it, and §12 item 3 leaves `failOnWarning` to G2. The reason, and the research the setting departs from, are those of U1. With the setting, a broken link in a module's KDoc fails the module's `dokkaGeneratePublicationHtml`, and in the aggregate run its …",
              "hash": "c4fbdb53965f"
            }
          }
        ],
        "files": [
          "build-logic/settings.gradle.kts",
          "build-logic/build.gradle.kts",
          "build-logic/src/main/kotlin/spartangraphics.kmp-library.gradle.kts",
          "build-logic/src/main/kotlin/spartangraphics.jvm-library.gradle.kts",
          "build-logic/src/main/kotlin/spartangraphics.publishing.gradle.kts",
          "build-logic/src/main/kotlin/com/spartanlabs/graphics/build/",
          "settings.gradle.kts"
        ],
        "verified": "`:build-logic:check`, as an included build and standalone, is green under `--warning-mode all` with no warning from `build-logic`; `build-logic` assembles on Gradle 9.0.0; `help` reuses the configuration cache on its second run; build output stays ignored. In a copy of the build, a broken KDoc link in `graphics-desktop` fails the module's own documentation task and the aggregate run through the module's setting, and passes both without it.",
        "link": "final-implementation.md#u2-convention-layer-and-build-helpers",
        "changes": [
          {
            "what": "The stage's files are laid out at the 120 columns `.editorconfig` sets, Kotlin in the official code style: a plan line longer than that is wrapped, call arguments one per line with a trailing comma, long call chains broken before a `.`, concatenations at `+`, comments and KDoc at word boundaries.",
            "why": "Layout only, under the 120-column rule every built file follows; every joined string and value is the one the plan gives.",
            "when": "all stages",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "`VerifyBomCoverage` strips line and block comments in one left-to-right pass, the comment that opens first winning, where it stripped block comments before line comments.",
            "why": "Quality Review 1 found that with block comments stripped first, a `/*` inside a `//` comment opened a block that could swallow code, so a module missing from the BOM could pass.",
            "when": "Correction of Quality Review 1",
            "link": "plan-build-logic-conventions.md#59-verifybomcoveragekt"
          },
          {
            "what": "`configureDokka()` in `Docs.kt` sets `failOnWarning` on every library module's Dokka publications, where the plan gives the function without it and leaves the setting to G2.",
            "why": "The organisation's rule for Dokka and project sites asks it of the root aggregate and of every module: without it a broken KDoc link is only a warning and the build passes. The research left the setting at its default for G1, whose modules have nothing to document yet.",
            "when": "Document",
            "link": "final-implementation.md#u2-convention-layer-and-build-helpers"
          },
          {
            "what": "The comments and KDoc of `build-logic/build.gradle.kts`, the three convention scripts and the seven helper files read differently from the plan's file blocks; KDoc names its `@param`, `@return` and `@throws`, and imports stand in the organisation's import groups inside `//region` markers.",
            "why": "They follow the organisation's documentation levels: KDoc states each contract, and a reason stands in a line comment beside the code or is gone where the code needs none. No code differs by it.",
            "when": "Document",
            "link": "final-implementation.md#all-stages"
          }
        ]
      }
    },
    {
      "id": "modules-and-bom",
      "group": "Code",
      "name": "U3 · Modules and the BOM",
      "system": "library-module-skeletons",
      "where": "`graphics-core/`, `graphics-desktop/`, `graphics-bom/`",
      "gap": {
        "kind": "missing",
        "summary": "None of the three Gradle projects exists: no `graphics-core` (Kotlin Multiplatform, `jvm` and `js`), no `graphics-desktop` (JVM) and no `graphics-bom`. Nothing keeps a consumer's graphics artifacts on one version, and a project constraint on a KMP project yields only its root coordinate, while Maven consumers name `graphics-core-jvm`.",
        "detail": "The unit covers systems S6 (the BOM project) and S7.",
        "evidence": [
          "765bf15 — no module folder in the tree",
          "`research/kmp-bom-alignment.md` F1–F3 — a KMP project constraint yields the root coordinate only; POMs name the per-target artifact"
        ],
        "source": "research/README.md §Summary, `graphics-bom`",
        "link": "research/README.md#graphics-bom"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "graphics-core is a Kotlin Multiplatform module for jvm and js on Node, and graphics-desktop a JVM module with api(graphics-core).",
            "ref": "plan-modules-and-bom.md#41-shape",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#41-shape",
              "heading": "4.1 Shape",
              "paragraph": "Solid arrows are declared dependencies or calls; dashed arrows are constraints or file reads that add no Gradle dependency.",
              "hash": "f7f47a26656f"
            }
          },
          {
            "text": "A module script holds only its convention id, its POM text and its inter-module edges.",
            "ref": "plan-modules-and-bom.md#42-the-module-scripts-hold-only-what-a-convention-cannot",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#42-the-module-scripts-hold-only-what-a-convention-cannot",
              "heading": "4.2 The module scripts hold only what a convention cannot",
              "paragraph": "Per architecture §6.2 (\"a module script contains nothing a convention can hold\"), each script reduces to one convention id, POM text and inter-module edges:",
              "hash": "ad746cf48bad"
            }
          },
          {
            "text": "graphics-bom is a java-platform listing every artifact, graphics-core-jvm and graphics-core-js included, as plain constraints at the shared version.",
            "ref": "plan-modules-and-bom.md#43-the-bom",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#43-the-bom",
              "heading": "4.3 The BOM",
              "paragraph": "Four constraints, all at the BOM project's own `version` (the one `gradle.properties` line): `graphics-core` and `graphics-desktop` by `project(...)` notation (published as root coordinates), and `graphics-core-jvm` and `graphics-core-js` by string. `bomGroup`/`bomVersion` are read from the BOM project at the top level of the script, because inside a task or POM block `group`/`name` resolve to the task's or POM's property. · The string constraints are the only entries a consumer's Maven resolution can use; the project constraints are what Gradle's resolution aligns. Both are needed …",
              "hash": "b2f9207ebbf1"
            }
          },
          {
            "text": "Each module is added through the six-step add-a-module path, each forgotten step failing a required check.",
            "ref": "plan-modules-and-bom.md#46-the-add-a-module-path-as-exercised-here",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#46-the-add-a-module-path-as-exercised-here",
              "heading": "4.6 The \"add a module\" path as exercised here",
              "paragraph": "This unit performs the six steps for each module; U6's `CONTRIBUTING.md` documents the same six steps. Each forgotten step fails a required check (architecture §8.3):",
              "hash": "bf10aea777d2"
            }
          },
          {
            "text": "The three empty ABI dumps are written by updateKotlinAbi and committed.",
            "ref": "plan-modules-and-bom.md#56-graphics-coreapigraphics-coreapi-new-0-bytes",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#56-graphics-coreapigraphics-coreapi-new-0-bytes",
              "heading": "5.6 `graphics-core/api/graphics-core.api` (new, 0 bytes)",
              "paragraph": "Produced by `./gradlew :graphics-core:updateKotlinAbi` (or the root `updateKotlinAbi`). Never created or edited by hand: producing it with the plugin proves the plugin writes exactly this name.",
              "hash": "94f54ae62c22"
            }
          },
          {
            "text": "`kotlin-js-store/yarn.lock` is committed so Kotlin/JS resolves the same npm packages everywhere.",
            "ref": "plan-modules-and-bom.md#512-kotlin-js-storeyarnlock-new-generated",
            "excerpt": {
              "ref": "plan-modules-and-bom.md#512-kotlin-js-storeyarnlock-new-generated",
              "heading": "5.12 `kotlin-js-store/yarn.lock` (new, generated)",
              "paragraph": "Written by the first build that resolves the `js` test tooling (`kotlinNpmInstall`, then `kotlinStoreYarnLock`, which copies `build/js/yarn.lock` into the store because none exists). It is the Mocha tooling closure of the `js` test task. Never edited by hand; a Kotlin Gradle plugin bump regenerates it with `./gradlew kotlinUpgradeYarnLock` (a fact U6 records in `CONTRIBUTING.md`).",
              "hash": "1250a3463d2f"
            }
          }
        ],
        "defense": "A hand-written `java-platform` BOM reads no other project's state and constrains exactly the published artifacts, with plain constraints that align a consumer without forcing a version into its graph, and declared in `commonMain` it reaches `js` consumers too. Module scripts that hold only a convention id, POM text and their edges leave every shared decision to the conventions. Adding each module through the six-step path is that path's first exercise, and each forgotten step fails a required check.",
        "steps": [
          {
            "id": "§6 step 1",
            "what": "Write the three module scripts and their READMEs (§5.3 to §5.5, §5.9 to §5.11).",
            "files": [
              "graphics-core/build.gradle.kts",
              "graphics-desktop/build.gradle.kts",
              "graphics-bom/build.gradle.kts",
              "graphics-core/README.md",
              "graphics-desktop/README.md",
              "graphics-bom/README.md"
            ],
            "check": "C1: `./gradlew projects` lists exactly the three projects.",
            "link": "plan-modules-and-bom.md#6-implementation-steps"
          },
          {
            "id": "§6 step 2",
            "what": "Add the `include(...)` line to `settings.gradle.kts` and the root `dokka(project(...))` block for the two library modules (§5.1, §5.2).",
            "files": [
              "settings.gradle.kts",
              "build.gradle.kts"
            ],
            "check": "C3: `./gradlew check --dry-run` lists the ABI checks and `verifyDokkaSourceSets` of the library modules and `verifyBomCoverage` of the BOM, and no guard on the BOM.",
            "link": "plan-modules-and-bom.md#51-settingsgradlekts-u1s-file-one-line-added"
          },
          {
            "id": "§6 step 3",
            "what": "Generate the three empty dumps with `updateKotlinAbi`, never by hand (§5.6 to §5.8).",
            "files": [
              "graphics-core/api/graphics-core.api",
              "graphics-core/api/graphics-core.klib.api",
              "graphics-desktop/api/graphics-desktop.api"
            ],
            "check": "C2 and C4: each dump is 0 bytes, none is under `graphics-bom`, and update and check pass in one invocation.",
            "link": "plan-modules-and-bom.md#6-implementation-steps"
          },
          {
            "id": "§6 step 5",
            "what": "Run the first full build twice, which writes `kotlin-js-store/yarn.lock` (§5.12).",
            "files": [
              "kotlin-js-store/yarn.lock"
            ],
            "check": "C5 and C6: both builds are green, the second reusing the configuration cache and leaving `git status` and the lock unchanged.",
            "link": "plan-modules-and-bom.md#512-kotlin-js-storeyarnlock-new-generated"
          },
          {
            "id": "§6 step 6",
            "what": "Read the published metadata of the BOM and the modules, the documentation guard and the CI compile set (§7.1).",
            "files": [],
            "check": "C7 to C11: four plain constraints, the BOM on the `js` and JVM classpaths, the floor in the metadata, Dokka with no classloader warning, and no Node.js setup in the compile set.",
            "link": "plan-modules-and-bom.md#71-the-gating-set-local-gating-a-process"
          },
          {
            "id": "§6 step 7",
            "what": "After the change-set commit, clone with `core.autocrlf=true` and build the game client's composite.",
            "files": [],
            "check": "C14 and C15: a clean tree after `updateKotlinAbi`, and `dependencyInsight` showing the BOM as the platform.",
            "link": "plan-modules-and-bom.md#71-the-gating-set-local-gating-a-process"
          }
        ],
        "tests": [
          "gating — the pre-commit run from this unit on, and C1 to C15, outcomes in the gating record",
          "integration — `RepositoryContractTest`, `AbiGuardTest`, `PublishedMetadataTest`, `DokkaSourceSetGuardTest` and `BomCoverageGuardTest` hold the modules, the dumps, the BOM and the aggregate list",
          "e2e — `CompositeConsumerFloorTest` substitutes `graphics-desktop`, `graphics-core` and `graphics-bom` in a generated consumer",
          "nonfunctional — `ConfigurationCacheTest` stores and reuses the guards on these modules",
          "uat — none: what a consumer meets here is packaging, decided mechanically"
        ],
        "risks": [
          "If the `commonMain` platform line does not reach `js` (C8), it moves to `jvmMain` as a recorded deviation, and `js` consumers stay unaligned.",
          "If Dokka 2.3.0 cannot handle the empty source sets (C10), the source sets that hold no Kotlin file are suppressed until the first declaration.",
          "A dump that is not 0 bytes, or no lock written while no test source exists, is kept as the build wrote it and recorded.",
          "A lock written on Windows may differ from one written on Linux; only the Windows job runs the Yarn tasks, and a Linux run would regenerate it."
        ],
        "source": "plan-modules-and-bom.md §4, §6, §7, §8",
        "link": "plan-modules-and-bom.md#6-implementation-steps"
      },
      "options": [
        {
          "id": "hand-written-platform-bom",
          "name": "A hand-written java-platform BOM with plain constraints",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "`graphics-bom` as a `java-platform` with plain project constraints at the shared version, every artifact listed, `graphics-core-jvm` and `graphics-core-js` included.",
          "source": "architecture.md §5 (S6), §9"
        },
        {
          "id": "generated-bom",
          "name": "A generated BOM",
          "why": "Every generator reads another project's state, and generated BOMs end up constraining tests and samples.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "A BOM generated from the modules by a plugin.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        },
        {
          "id": "enforced-or-strict-bom",
          "name": "enforcedPlatform or strictly in the BOM",
          "why": "Both propagate to every consumer's graph.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The version forced through `enforcedPlatform` or `strictly` constraints.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        },
        {
          "id": "bom-in-jvmmain-only",
          "name": "The BOM dependency in jvmMain only",
          "why": "It leaves js consumers unaligned; it stays the fallback if the BOM does not reach js.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The BOM dependency declared in `jvmMain` only, as Kotlin's own libraries do.",
          "wins": "Assumption A2 failing: it is the fallback.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`graphics-core` was built as a Kotlin Multiplatform module and `graphics-desktop` as a JVM module, each with the script the plan gives it; Dokka documents `graphics-core`'s `commonMain`, `jsMain` and `jvmMain`, and also `webMain`, the shared source set the Kotlin Gradle plugin's default hierarchy adds above `jsMain`.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          },
          {
            "text": "The three module scripts hold the content the plan gives them.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          },
          {
            "text": "`graphics-bom` publishes four plain constraints at `0.1.0-SNAPSHOT`, and every library variant carries the BOM as a platform, the JVM 21 attribute and `kotlin-stdlib` 2.2.0.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          },
          {
            "text": "Each module was added with its `include(...)` entry, its BOM list entry and, for the two library modules, its root Dokka entry; the three negative controls fail as planned.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          },
          {
            "text": "`updateKotlinAbi` wrote the three dumps at 0 bytes; they are committed with the change set.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          },
          {
            "text": "The first build wrote `kotlin-js-store/yarn.lock`; it is committed with the change set.",
            "state": "as-planned",
            "ref": "final-implementation.md#u3-modules-and-the-bom",
            "excerpt": {
              "ref": "final-implementation.md#u3-modules-and-the-bom",
              "heading": "U3 Modules and the BOM",
              "paragraph": "None in the files. The three module scripts and READMEs, the `include(...)` line in `settings.gradle.kts` and the root `dependencies {}` block hold the content `plan-modules-and-bom.md` §5 gives them; `updateKotlinAbi` wrote the three dumps at 0 bytes (blob `e69de29`), and the first build wrote `kotlin-js-store/yarn.lock`.",
              "hash": "06cc5335de32"
            }
          }
        ],
        "files": [
          "graphics-core/build.gradle.kts",
          "graphics-desktop/build.gradle.kts",
          "graphics-bom/build.gradle.kts",
          "graphics-core/README.md",
          "graphics-desktop/README.md",
          "graphics-bom/README.md",
          "graphics-core/api/graphics-core.api",
          "graphics-core/api/graphics-core.klib.api",
          "graphics-desktop/api/graphics-desktop.api",
          "kotlin-js-store/yarn.lock",
          "settings.gradle.kts",
          "build.gradle.kts"
        ],
        "verified": "`./gradlew build` is green twice with the configuration cache reused, and the pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` is green; in a fresh clone of the change-set commit `updateKotlinAbi check` leaves the tree clean (C14), and a copy of the game client builds with this build included, on its own Gradle 9.0.0 wrapper and on this build's 9.9.4 (C15).",
        "link": "final-implementation.md#u3-modules-and-the-bom",
        "changes": [
          {
            "what": "The stage's files are laid out at the 120 columns `.editorconfig` sets, Kotlin in the official code style: a plan line longer than that is wrapped; the Markdown table rows of the module READMEs stay longer.",
            "why": "Layout only, under the 120-column rule every built file follows; every value and text is the one the plan gives.",
            "when": "all stages",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "The comments and KDoc of the three module build scripts read differently from the plan's file blocks; each script opens with a comment that says what it builds.",
            "why": "They follow the organisation's documentation levels: KDoc states each contract, and a reason stands in a line comment beside the code or is gone where the code needs none. No code differs by it.",
            "when": "Document",
            "link": "final-implementation.md#all-stages"
          }
        ]
      }
    },
    {
      "id": "build-logic-tests",
      "group": "Tests",
      "name": "U4 · Build-logic test suite",
      "system": "build-logic-test-suite",
      "where": "`build-logic/src/test/`; the test block of `build-logic/build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "A build with no product code has no tests at all, so nothing would prove what the conventions promise. TestKit's usual `withPluginClasspath()` loads every injected plugin into one classloader, so a suite built on it could never reproduce the plugin-loading failure it most needs to catch.",
        "evidence": [
          "765bf15 — no test source anywhere in the tree",
          "`research/testing-build-logic.md` F2 — `withPluginClasspath()` loads every injected plugin into one classloader"
        ],
        "source": "research/README.md §Summary, Testing the build logic",
        "link": "research/README.md#testing-the-build-logic"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Seventeen test classes cover the build logic across the component, integration, deterministic, e2e and nonfunctional sets.",
            "ref": "plan-build-logic-tests.md#51-shape",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#51-shape",
              "heading": "5.1 Shape",
              "paragraph": "Tasks (names are part of the CI contract):",
              "hash": "8f965c4a3997"
            }
          },
          {
            "text": "The integration suites run TestKit builds of a mutated copy of the real build, restored after each mutation.",
            "ref": "plan-build-logic-tests.md#52-the-copy-of-the-real-build-and-its-rules",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#52-the-copy-of-the-real-build-and-its-rules",
              "heading": "5.2 The copy of the real build and its rules",
              "paragraph": "`RealBuildWorkspace` keeps one copy of the real build under the TestKit root and runs every nested build in it. The copy contains exactly: `settings.gradle.kts`, `build.gradle.kts`, `gradle.properties`, `gradle/libs.versions.toml`, `.gitattributes`, `build-logic/settings.gradle.kts`, `build-logic/build.gradle.kts`, `build-logic/src/main/**`, `graphics-*/` and `kotlin-js-store/`. It omits `build-logic/src/test`, `docs`, `.git`, `.idea` and the wrapper (TestKit supplies the distribution). The copy therefore runs the same `settings.gradle.kts`, catalog, hoist and convention scripts a consumer …",
              "hash": "527b2a6b6146"
            }
          },
          {
            "text": "The heavy suites are separate test tasks off check and are never served from the build cache.",
            "ref": "plan-build-logic-tests.md#61-build-logicbuildgradlekts-modified-the-block-is-appended-after-u2s-main-part",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#61-build-logicbuildgradlekts-modified-the-block-is-appended-after-u2s-main-part",
              "heading": "6.1 `build-logic/build.gradle.kts` (modified: the block is appended after U2's main part)",
              "paragraph": "Constraints on the block: it uses only Gradle API that exists in Gradle 9.0.0, because the file is evaluated by a composite consumer's Gradle in `CompositeConsumerFloorTest`; it is appended after U2's `plugin(...)` helper and adds no `import` (U2's part has none), so `java.time.Duration` and the logging enum are fully qualified; it declares only the names `testRepoRoot`, `testKitRootPath` and `heavyTestSets`, so it cannot collide with U2's `plugin(...)` helper.",
              "hash": "2871f34867ef"
            }
          },
          {
            "text": "An e2e test proves the Gradle 9.0.0 composite-consumer floor with a Kotlin 2.1.20 consumer.",
            "ref": "plan-build-logic-tests.md#65-e2e-comspartanlabstestinge2egraphicsbuild",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#65-e2e-comspartanlabstestinge2egraphicsbuild",
              "heading": "6.5 e2e: `com.spartanlabs.testing.e2e.graphics.build`",
              "paragraph": "",
              "hash": "c8977af1b824"
            }
          },
          {
            "text": "The manual checks M1 to M10 are gating checks whose outcomes go in the gating record.",
            "ref": "plan-build-logic-tests.md#8-the-gating-set-the-pre-commit-run-and-the-manual-checks-m1-to-m10",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#8-the-gating-set-the-pre-commit-run-and-the-manual-checks-m1-to-m10",
              "heading": "8. The gating set: the pre-commit run and the manual checks M1 to M10",
              "paragraph": "The gating set is a process. At the end of each of this unit's stages (U4a and U4b), and at every later change to `build-logic`, run `./gradlew check :build-logic:test -PtestSet=component,deterministic`. On a cold machine `check` on `graphics-core` also runs the `js` test task's Node.js and Yarn setup once (not a nested-build cost). After a change to `build-logic/`, the root `settings.gradle.kts` or `build.gradle.kts`, `gradle/libs.versions.toml` or a module's build script, the three heavy tasks run too: `./gradlew :build-logic:integrationTest :build-logic:e2eTest …",
              "hash": "38166c01e5c0"
            }
          },
          {
            "text": "The suite is built in two stages: U4a with the in-process tests and the wiring, U4b with the TestKit suites.",
            "ref": "plan-build-logic-tests.md#13-sequencing-and-follow-ups",
            "excerpt": {
              "ref": "plan-build-logic-tests.md#13-sequencing-and-follow-ups",
              "heading": "13. Sequencing and follow-ups",
              "paragraph": "The unit is built as two stages, U4a and U4b, in the order of the series U1, U2, U3, U4a, U4b, U5, U6; each leaves the build green before the next starts (architecture §10.2).",
              "hash": "014b46ab572a"
            }
          }
        ],
        "defense": "TestKit on a mutated copy of the real build tests the files that ship and loads each plugin as the build does, so the hoist's negative control can fail; fixtures on an injected plugin classpath load everything from one classloader and could never show it. Keeping the heavy suites off `check` spares every `./gradlew build` minutes of nested builds, and the e2e consumer proves the Gradle 9.0.0 floor inside the suite, more than a CI job assembling `build-logic` would.",
        "steps": [
          {
            "id": "§13 step 1a",
            "what": "Append the test block to `build-logic/build.gradle.kts`: `test` without the heavy sets, the three heavy tasks off `check`, none of them cached (§6.1).",
            "files": [
              "build-logic/build.gradle.kts"
            ],
            "check": "Check 3 of §9.1: `:build-logic:test` reports caching disabled, and a second `:build-logic:integrationTest` is not up to date.",
            "link": "plan-build-logic-tests.md#61-build-logicbuildgradlekts-modified-the-block-is-appended-after-u2s-main-part"
          },
          {
            "id": "§13 step 1b",
            "what": "Write and run the seven in-process classes of the component and deterministic sets, which completes stage U4a (§6.7, §6.8).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/"
            ],
            "check": "The pre-commit run `./gradlew check :build-logic:test -PtestSet=component,deterministic` is green.",
            "link": "plan-build-logic-tests.md#67-deterministic-comspartanlabstestingdeterministicgraphicsbuild"
          },
          {
            "id": "§13 steps 2 and 3",
            "what": "Run M1 and M2 first, then write the harness, the probes, `RepositoryContractTest` and the seven integration-set TestKit classes (§6.2 to §6.4).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/support/",
              "build-logic/src/test/resources/probes/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/"
            ],
            "check": "`:build-logic:integrationTest` is green locally.",
            "link": "plan-build-logic-tests.md#63-shared-support-build-logicsrctestkotlincomspartanlabstestingsupport"
          },
          {
            "id": "§13 step 4",
            "what": "Write `CompositeConsumerFloorTest` and `ConfigurationCacheTest` (§6.5, §6.6).",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/graphics/build/",
              "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/"
            ],
            "check": "`:build-logic:e2eTest` and `:build-logic:nonfunctionalTest` are green once each.",
            "link": "plan-build-logic-tests.md#65-e2e-comspartanlabstestinge2egraphicsbuild"
          },
          {
            "id": "§13 step 5",
            "what": "Break each of the nine guards once in the working tree and revert it, which completes stage U4b (§9.1).",
            "files": [],
            "check": "Each break turns its test red, and the outcomes go in the gating record.",
            "link": "plan-build-logic-tests.md#91-the-gating-set-for-this-unit"
          },
          {
            "id": "§13 step 6",
            "what": "Run M3 to M6 and M8 to M10 against the finished change set, M3, M4 and M8 after the change-set commit (§8).",
            "files": [],
            "check": "One line each in the gating record; M7 is deferred to G2.",
            "link": "plan-build-logic-tests.md#8-the-gating-set-the-pre-commit-run-and-the-manual-checks-m1-to-m10"
          }
        ],
        "tests": [
          "component — `ConfigureTestSetsTest`, `VerifyDokkaSourceSetsTest`, `VerifyBomCoverageTest` and `CatalogTest`, in `:build-logic:test`",
          "deterministic — `TestSetsTest`, `BomCoverageProblemsTest` and `KotlinFloorTest`, in `:build-logic:test`",
          "integration — `RepositoryContractTest` in process and seven TestKit classes with 25 nested runs, in `:build-logic:integrationTest`",
          "e2e — `CompositeConsumerFloorTest`, a Kotlin 2.1.20 consumer on Gradle 9.0.0, in `:build-logic:e2eTest`",
          "nonfunctional — `ConfigurationCacheTest`, store and reuse, in `:build-logic:nonfunctionalTest`",
          "gating — the pre-commit run, the nine deliberate breaks and M1 to M10",
          "uat — none: G1 ships no public API"
        ],
        "risks": [
          "If M1 does not reproduce the empty site with a `pluginManagement` build-logic, the hoist stays and the negative control is dropped from the two tests that use it.",
          "The TestKit job's 33 nested invocations may run past about 15 minutes on Windows; the first pull-request run measures it, and batching assertions is the first lever.",
          "If `build-logic` does not run under Gradle 9.0.0 through a composite, the floor becomes the wrapper line and the test moves with it.",
          "A failed restore could corrupt the shared workspace; a tainted flag, a full snapshot and a restore in `finally` guard it."
        ],
        "source": "plan-build-logic-tests.md §5, §6, §8 to §10, §13",
        "link": "plan-build-logic-tests.md#5-design"
      },
      "options": [
        {
          "id": "testkit-mutated-copy",
          "name": "TestKit on a mutated copy of the real build, off check",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "TestKit builds of a copy of the real build, each mutation restored after it, run by three test tasks off `check` and never served from the build cache.",
          "source": "architecture.md §5 (S8), §9"
        },
        {
          "id": "with-plugin-classpath",
          "name": "TestKit fixtures with withPluginClasspath()",
          "why": "Every injected plugin loads from one classloader, so the hoist's negative control could never fail.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "TestKit fixtures with the plugins injected through `withPluginClasspath()`.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        },
        {
          "id": "testkit-on-check",
          "name": "TestKit suites on check",
          "why": "Minutes of nested builds on every ./gradlew build.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "The TestKit suites run as part of `check`.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        },
        {
          "id": "gradle-9-0-0-ci-job",
          "name": "A permanent CI job assembling build-logic on Gradle 9.0.0",
          "why": "The e2e consumer test proves strictly more inside the suite.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "A CI job that assembles `build-logic` on Gradle 9.0.0.",
          "wins": "The heavy suite moving off the pull-request path.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "`build-logic/build.gradle.kts` opens with `import java.time.Duration`, and the heavy test tasks set `timeout.set(Duration.ofMinutes(30))`.",
            "why": "The plan asks for the fully qualified `java.time.Duration` and no import, but with the `java` plugin applied, `java` in a build script resolves to the `java` extension accessor, so the qualified name does not compile; the import uses only the JDK, so the block still uses only Gradle API that exists in Gradle 9.0.0.",
            "when": "stage U4a",
            "link": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring"
          },
          {
            "what": "`ConfigurationCacheTest` deletes the copy's `.gradle/configuration-cache` with `deleteOutput(...)` before its first run and, inside the mutation, before its failing-guard run.",
            "why": "The plan's §6.6 has no such step, but the cache is build output that survives syncs and restores, so a second run of the class on the same copy would reuse the stored entries, print no store line and no Dokka warning, and fail.",
            "when": "stage U4b",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "The stage's files are laid out at the 120 columns `.editorconfig` sets, Kotlin in the official code style: a plan line longer than that is wrapped; two lines of the build scripts `ConsumerFixture` writes and the probe line of `compiler-options.probe` that prints the toolchain contract stay longer.",
            "why": "Layout only, under the 120-column rule every built file follows; every joined string and value is the one the plan gives, and a line stays longer only where a wrap would change a value.",
            "when": "all stages",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "Eight test classes gain tests for what Quality Review 1 found unasserted: the guards' wiring into `check`, the sources and javadoc jars, the logging libraries' scope and the JDK 21 toolchain; the suite grows from 97 tests to 105.",
            "why": "Quality Review 1 found nothing proving that `check` runs the BOM and Dokka guards, parts of the published shape unasserted, and a JDK 21 toolchain test that could not fail on CI.",
            "when": "Correction of Quality Review 1"
          },
          {
            "what": "A heavy test task whose include pattern selects no test fails.",
            "why": "Quality Review 1 found the heavy test tasks passing when they select no test, so a wrong package prefix could pass with zero tests.",
            "when": "Correction of Quality Review 1",
            "link": "plan-build-logic-tests.md#61-build-logicbuildgradlekts-modified-the-block-is-appended-after-u2s-main-part"
          },
          {
            "what": "`VerifyBomCoverageTest` moves from the component set to the integration set, where `:build-logic:integrationTest` runs it, and gains the fifth method its table plans, an unreadable module script failing with its name and its cause kept; the suite grows from 105 tests to 106.",
            "why": "The plan's re-pass for Quality Review 1 places the class in the integration set: it checks the BOM coverage task's reading of module scripts from disk, a failed read included, an exchange with the file system, while the component set mocks every external call.",
            "when": "Correction of Quality Review 1",
            "link": "plan-build-logic-tests.md#15-considerations"
          },
          {
            "what": "`BomCoverageProblemsTest` gains two methods, a line comment opener inside a block comment and a URL in a string each hiding no code, and two of its methods also assert the repair their message gives; the class holds 14 tests where the plan counts 12, the deterministic set 27 and the suite 108.",
            "why": "Quality Review 2 found two of the three cases the comment pattern of `VerifyBomCoverage` promises without a test, and the repair advice of two of its messages unasserted.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring"
          },
          {
            "what": "`the stdlib resolves to the floor` in `CompositeConsumerFloorTest` requires a line of the `dependencyInsight` section to end with `org.jetbrains.kotlin:kotlin-stdlib:2.2.0`, where the plan asks only that the section contain it.",
            "why": "Quality Review 2 found the check passing when a later 2.2 patch overrides the floor: the same text stands in the line Gradle then prints, `kotlin-stdlib:2.2.0 -> 2.2.21`, and the line end rules that out.",
            "when": "Correction of Quality Review 2",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`BomCoverageProblemsTest` gains four methods on what the KDoc of `bomCoverageProblems` promises: problems come by module name, directory side first; an unlisted module applying both library ids is reported once; a JVM module listed in the KMP list is reported once; a convention id at the end of a longer id classifies no script. Two of its assertions also require the module's name with its quotes; the class holds 18 tests where the plan counts 12, the deterministic set 31 and the suite 115.",
            "why": "Quality Review 3 found parts of the BOM coverage contract unasserted.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring"
          },
          {
            "what": "`CatalogTest` and `ConfigureTestSetsTest` also require the exception of their failing case to have a cause.",
            "why": "Quality Review 3 found the cause of the two exceptions unasserted, which the KDoc of `kotlinFloor` and of `configureTestSets` promises.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring"
          },
          {
            "what": "`CompositeConsumerFloorTest`'s Kotlin 2.1.20 consumer compiles against `Probe`, a class the test writes into `graphics-desktop` for the run, where the plan's consumer uses no class of the library; the `ConsumerFixture` KDoc says the consumer compiles only while the workspace holds the probe.",
            "why": "Quality Review 3 found the consumer reading no library class: the modules declare nothing yet, so the 2.1.20 compiler would read no Kotlin metadata of the library, and a library compiled above the floor would pass.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`TestSetFilterTest` also requires a result file of `ProbeJvmComponentTest`, the JUnit 5 probe of `graphics-core`, with no set selected and with the component set.",
            "why": "Quality Review 3 found no check that this probe ran: without `useJUnitPlatform()` in the multiplatform convention the `kotlin.test` probes still run and only this one does not, so a lost JUnit Platform setting would go unnoticed on CI.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`DokkaSourceSetGuardTest` gains a method requiring the javadoc jars of `:graphics-core` and `:graphics-desktop` to be built from `dokkaGeneratePublicationHtml`, not from the `dokkaGenerate` lifecycle task; the class holds 8 tests where the plan counts 7.",
            "why": "Quality Review 3 found the javadoc jar's source task unasserted; the lifecycle task has no outputs, so a javadoc jar built from it would be empty.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`RepositoryContractTest` gains two methods, the `.gitignore` negations that keep the wrapper jar and the package directories named `build`, and a negative control of the rename check, which also refuses `findProject(...)` and a `?` or `!!` before the dot; the class holds 15 tests where the plan counts 13, and the integration set 61.",
            "why": "Quality Review 3 found the `.gitignore` exceptions and one form of project rename unasserted.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`ConfigurationCacheTest`'s two methods that require a run without problems also refuse the text `problem was found`.",
            "why": "Quality Review 3 found a single configuration cache problem unasserted: when problems only warn, Gradle reports one as `1 problem was found` and prints neither of the texts the plan names.",
            "when": "Correction of Quality Review 3",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "`nonfunctionalTest` is ordered after both `integrationTest` and `e2eTest`, where the plan orders it after `e2eTest` alone.",
            "why": "An order through a task that is not in the run does not hold, and this repository runs tasks in parallel: `integrationTest` and `nonfunctionalTest` run together without `e2eTest` changed the one shared copy of the build at the same time, and two such runs failed. With the built order the same run passed twice; the documented commands and CI are unaffected.",
            "when": "Document",
            "link": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring"
          },
          {
            "what": "M6, the deprecation check, runs as `./gradlew build --warning-mode all --no-configuration-cache --rerun-tasks`, where the plan gives it with the deprecation trace property.",
            "why": "With the configuration cache on, the plan's command reuses a stored entry and skips tasks that are up to date, so it prints nothing either would raise; the trace property only adds a stack trace.",
            "when": "Document",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "The outcomes of the manual checks are kept in the as-built record, where the plan keeps them in the pull request's description alone.",
            "why": "The acceptance of the architecture's requirements rests on them.",
            "when": "Document",
            "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites"
          },
          {
            "what": "The comments and KDoc of the 17 test classes and the support classes `ConsumerFixture`, `ModuleMetadata` and `RealBuildWorkspace` read differently from the plan's file blocks; imports stand in the organisation's import groups inside `//region` markers, and strings that hold build scripts or patterns carry language hints.",
            "why": "They follow the organisation's documentation levels: KDoc states each contract, and a reason stands in a line comment beside the code or is gone where the code needs none. No code differs by it.",
            "when": "Document",
            "link": "final-implementation.md#all-stages"
          }
        ],
        "files": [
          "build-logic/build.gradle.kts",
          "build-logic/src/test/resources/probes/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/support/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/graphics/build/",
          "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/"
        ],
        "verified": "The integration, e2e and nonfunctional suites are green against a copy of the real build, both hoist checks gave the measured outcomes, and each of the nine deliberate breaks turned its tests red and was reverted; after Quality Review 1 the whole suite of 106 tests is green on Gradle 9.9.4, each of the 14 guards its fixes added was broken once on purpose and its test failed, and so did `VerifyBomCoverageTest`'s fifth test when the cause it guards was dropped; after Quality Review 2 the whole suite of 108 tests is green, and each of its three test fixes failed when the behaviour it guards was broken on purpose; after Quality Review 3 the whole suite of 115 tests is green in one uninterrupted run, and each of its eight test fixes failed when the behaviour it guards was broken on purpose; on the final text all 115 pass again, in one run of the four test tasks.",
        "link": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
        "statements": [
          {
            "text": "Seventeen test classes were built and their 115 tests pass: the six of the component and deterministic sets run in `:build-logic:test`, `BomCoverageProblemsTest` with six tests beyond the twelve the plan counts, and the eleven of the integration, e2e and nonfunctional sets in the heavy tasks, `VerifyBomCoverageTest` among the nine integration classes with the five methods its table plans, `DokkaSourceSetGuardTest` with one test beyond the plan's seven and `RepositoryContractTest` with two beyond its thirteen; eight classes assert more than the plan gives them.",
            "state": "amended",
            "ref": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring",
            "excerpt": {
              "ref": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring",
              "heading": "U4a Build-logic tests: in-process tests and test wiring",
              "paragraph": "Four. The first two are in `build-logic/build.gradle.kts` (`plan-build-logic-tests.md` §6.1). The test wiring block is appended after the `plugin(...)` helper as §6.1 gives it, except for the heavy test tasks' timeout: the file opens with `import java.time.Duration` and the block sets `timeout.set(Duration.ofMinutes(30))`. §6.1 asks for no import and the fully qualified `java.time.Duration`, but in a build script with the `java` plugin applied, `java` resolves to the `java` extension accessor, so `java.time.Duration` does not compile (\"Unresolved reference 'time' on receiver of type …",
              "hash": "6927a3e81a02"
            }
          },
          {
            "text": "The TestKit suites run against a copy of the real build, restored after each mutation; `ConfigurationCacheTest` also deletes the copy's configuration cache before its first run and before its failing-guard runs, since that cache is build output that survives restores, and its runs without problems also refuse a single problem.",
            "state": "amended",
            "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
            "excerpt": {
              "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
              "heading": "U4b Build-logic tests: TestKit suites",
              "paragraph": "Seven. The first is in `ConfigurationCacheTest` (`plan-build-logic-tests.md` §6.6). Before G1, and inside the mutation before G3, the class deletes the copy's configuration cache with `deleteOutput(\".gradle/configuration-cache\")`. §6.6 lists this step under G5 only. The cache is build output, so it survives syncs and restores, and on a second run of the class on the same copy G1 and G3 would reuse the entries the first run stored: G1 would print `Reusing configuration cache.` instead of `Configuration cache entry stored`, G3 would print no Dokka warning, and the class would fail. The two …",
              "hash": "43c34c1a240c"
            }
          },
          {
            "text": "The three heavy suites are test tasks off `check`, never served from the build cache and never up to date, and each fails when its include pattern selects no test; each is ordered after every earlier one, so two never run at once on the one shared copy of the build, whichever of them a run names; their timeout is set through an import of `java.time.Duration`, because the fully qualified name does not compile in the build script.",
            "state": "amended",
            "ref": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring",
            "excerpt": {
              "ref": "final-implementation.md#u4a-build-logic-tests-in-process-tests-and-test-wiring",
              "heading": "U4a Build-logic tests: in-process tests and test wiring",
              "paragraph": "Four. The first two are in `build-logic/build.gradle.kts` (`plan-build-logic-tests.md` §6.1). The test wiring block is appended after the `plugin(...)` helper as §6.1 gives it, except for the heavy test tasks' timeout: the file opens with `import java.time.Duration` and the block sets `timeout.set(Duration.ofMinutes(30))`. §6.1 asks for no import and the fully qualified `java.time.Duration`, but in a build script with the `java` plugin applied, `java` resolves to the `java` extension accessor, so `java.time.Duration` does not compile (\"Unresolved reference 'time' on receiver of type …",
              "hash": "6927a3e81a02"
            }
          },
          {
            "text": "`CompositeConsumerFloorTest` proves the Gradle 9.0.0 consumer floor with a Kotlin 2.1.20 consumer that starts with no build output and compiles against a class of the library the test writes for the run; its Java 17 consumer fails while Gradle determines the dependencies of `:compileKotlin`, so the method asserts that failure and no task outcome; its stdlib floor check requires a line of the `dependencyInsight` section to end with the floor's coordinates, so a later 2.2 patch overriding the floor fails it.",
            "state": "amended",
            "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
            "excerpt": {
              "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
              "heading": "U4b Build-logic tests: TestKit suites",
              "paragraph": "Seven. The first is in `ConfigurationCacheTest` (`plan-build-logic-tests.md` §6.6). Before G1, and inside the mutation before G3, the class deletes the copy's configuration cache with `deleteOutput(\".gradle/configuration-cache\")`. §6.6 lists this step under G5 only. The cache is build output, so it survives syncs and restores, and on a second run of the class on the same copy G1 and G3 would reuse the entries the first run stored: G1 would print `Reusing configuration cache.` instead of `Configuration cache entry stored`, G3 would print no Dokka warning, and the class would fail. The two …",
              "hash": "43c34c1a240c"
            }
          },
          {
            "text": "M1's two hoist checks gave the measured outcomes, and the other manual checks G1 asks for ran against the finished change set, M3, M4 and M8 after its commit; M5 fails with one problem, of the Kotlin plugin's `js` target. M6 ran without the configuration cache and with every task rerun, and the outcomes are kept in the as-built record.",
            "state": "amended",
            "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
            "excerpt": {
              "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
              "heading": "U4b Build-logic tests: TestKit suites",
              "paragraph": "Seven. The first is in `ConfigurationCacheTest` (`plan-build-logic-tests.md` §6.6). Before G1, and inside the mutation before G3, the class deletes the copy's configuration cache with `deleteOutput(\".gradle/configuration-cache\")`. §6.6 lists this step under G5 only. The cache is build output, so it survives syncs and restores, and on a second run of the class on the same copy G1 and G3 would reuse the entries the first run stored: G1 would print `Reusing configuration cache.` instead of `Configuration cache entry stored`, G3 would print no Dokka warning, and the class would fail. The two …",
              "hash": "43c34c1a240c"
            }
          },
          {
            "text": "The suite was built in its two stages, U4a and U4b; each of the nine deliberate breaks turned its tests red and was reverted, each of the 14 guards Quality Review 1's fixes added was broken once on purpose and its test failed, as did `VerifyBomCoverageTest`'s fifth test when the cause it guards was dropped, and each of Quality Review 2's three test fixes and Quality Review 3's eight failed when the behaviour it guards was broken on purpose.",
            "state": "amended",
            "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
            "excerpt": {
              "ref": "final-implementation.md#u4b-build-logic-tests-testkit-suites",
              "heading": "U4b Build-logic tests: TestKit suites",
              "paragraph": "Seven. The first is in `ConfigurationCacheTest` (`plan-build-logic-tests.md` §6.6). Before G1, and inside the mutation before G3, the class deletes the copy's configuration cache with `deleteOutput(\".gradle/configuration-cache\")`. §6.6 lists this step under G5 only. The cache is build output, so it survives syncs and restores, and on a second run of the class on the same copy G1 and G3 would reuse the entries the first run stored: G1 would print `Reusing configuration cache.` instead of `Configuration cache entry stored`, G3 would print no Dokka warning, and the class would fail. The two …",
              "hash": "43c34c1a240c"
            }
          }
        ],
        "tests": "17 classes, 115 tests, all green on the final text: component 12 and deterministic 31 in `:build-logic:test`; integration 61, e2e 6 and nonfunctional 5 in the heavy tasks."
      }
    },
    {
      "id": "ci-and-release",
      "group": "Release",
      "name": "U5 · CI workflow",
      "system": "ci-workflow",
      "where": "`.github/workflows/`",
      "gap": {
        "kind": "missing",
        "summary": "No workflow exists: no pull request is built on any operating system, no check name exists for a branch protection to require, and nothing turns a pushed tag into a GitHub Release. A required check's name is the job's `name`, and a path-filtered workflow leaves a required check pending.",
        "detail": "The unit covers systems S10 and S11.",
        "evidence": [
          "765bf15 — no `.github/` in the tree",
          "`research/ci-release-and-branch-protection.md` F1–F3 — required-check names and path filters"
        ],
        "source": "research/README.md §Summary, CI, the release workflow and the protection of `main`",
        "link": "research/README.md#ci-the-release-workflow-and-the-protection-of-main"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Four plain jobs are the required checks: Build (windows-latest), Compile (ubuntu-latest), Compile (macos-latest) and build-logic (TestKit).",
            "ref": "plan-ci-and-release.md#51-githubworkflowsciyml-new",
            "excerpt": {
              "ref": "plan-ci-and-release.md#51-githubworkflowsciyml-new",
              "heading": "5.1 `.github/workflows/ci.yml` (new)",
              "paragraph": "Details the text above fixes:",
              "hash": "50c86738403f"
            }
          },
          {
            "text": "A pull request that changes only documentation skips the four jobs, which report success; any other change runs all four.",
            "ref": "plan-ci-and-release.md#64-the-documentation-only-skip",
            "excerpt": {
              "ref": "plan-ci-and-release.md#64-the-documentation-only-skip",
              "heading": "6.4 The documentation-only skip",
              "paragraph": "`changes` (`Detect build-relevant changes`, §5.1) lists the files a pull request changes (`git diff --name-only --no-renames \"$BASE\"...HEAD`, with `BASE` the pull request's base commit; `--no-renames` lists a moved file under its old path as well as its new one) and writes `relevant=false` only when the list holds at least one file and every one of them is under `docs/` or ends in `.md`; otherwise it writes `relevant=true`. An empty list is no evidence of a documentation-only change, so it gives `relevant=true`. The list is taken in a plain assignment, never inside a condition, so a `git …",
              "hash": "ef9ccacefdff"
            }
          },
          {
            "text": "Only an explicit documentation-only answer skips a job, so a failed or cancelled detection runs everything.",
            "ref": "plan-ci-and-release.md#64-the-documentation-only-skip",
            "excerpt": {
              "ref": "plan-ci-and-release.md#64-the-documentation-only-skip",
              "heading": "6.4 The documentation-only skip",
              "paragraph": "`changes` (`Detect build-relevant changes`, §5.1) lists the files a pull request changes (`git diff --name-only --no-renames \"$BASE\"...HEAD`, with `BASE` the pull request's base commit; `--no-renames` lists a moved file under its old path as well as its new one) and writes `relevant=false` only when the list holds at least one file and every one of them is under `docs/` or ends in `.md`; otherwise it writes `relevant=true`. An empty list is no evidence of a documentation-only change, so it gives `relevant=true`. The list is taken in a plain assignment, never inside a condition, so a `git …",
              "hash": "ef9ccacefdff"
            }
          },
          {
            "text": "Actions are pinned by major tag.",
            "ref": "plan-ci-and-release.md#51-githubworkflowsciyml-new",
            "excerpt": {
              "ref": "plan-ci-and-release.md#51-githubworkflowsciyml-new",
              "heading": "5.1 `.github/workflows/ci.yml` (new)",
              "paragraph": "Details the text above fixes:",
              "hash": "50c86738403f"
            }
          },
          {
            "text": "There is no release workflow: every version bump is released automatically from the merged default branch.",
            "ref": "plan-ci-and-release.md#52-no-release-workflow",
            "excerpt": {
              "ref": "plan-ci-and-release.md#52-no-release-workflow",
              "heading": "5.2 No release workflow",
              "paragraph": "This repository gets no `release.yml`, no tag trigger and no workflow that publishes or creates a release. Every version bump is released automatically from the merged default branch with `publishAndReleaseToMavenCentral`, then tagged in the repository's existing style and given a GitHub release from the CHANGELOG. Signing keys and Central Portal credentials never enter CI. G1 moves no version and releases nothing; the first release is G7's `0.1.0`, whose tag style is settled then (the repository has no tags yet). The CI gate on `main` (the three required checks of §6.1, plus the `push` run …",
              "hash": "cf96d4bdc8f9"
            }
          }
        ],
        "defense": "Plain jobs with literal names bind the required checks safely and let the compile jobs diverge later, where a matrix's expression names are unproven. A job-internal documentation-only skip saves the runs a path filter would while every required check still reports, and it fails open. No release workflow is written, because the release from the merged default branch creates the tag and the GitHub release itself; actions pinned by major tag stay current, and every job holds a read-only token and no secret.",
        "steps": [
          {
            "id": "§12 step 1",
            "what": "Write `.github/workflows/ci.yml`: the change-detection job and the four required jobs, each carrying the documentation-only condition (§5.1, §6.4).",
            "files": [
              ".github/workflows/ci.yml"
            ],
            "check": "§7.1 item 1: `actionlint`, or a YAML parse, finds no error.",
            "link": "plan-ci-and-release.md#51-githubworkflowsciyml-new"
          },
          {
            "id": "§7.1 item 2",
            "what": "Run the jobs' Gradle command lines as dry runs from the finished tree.",
            "files": [],
            "check": "Every task resolves, and the job names are the four required ones and `Detect build-relevant changes`.",
            "link": "plan-ci-and-release.md#71-the-gating-set-process-outcomes-recorded-in-the-pull-requests-description"
          },
          {
            "id": "§12 step 2",
            "what": "Read the first pull-request run (§7.1 items 3 to 8 and 10).",
            "files": [],
            "check": "Exactly the five check names; durations set against the 15-minute threshold; no `FROM-CACHE` on the `build-logic` tasks; the wrapper validated; `api-docs-html` downloadable.",
            "link": "plan-ci-and-release.md#71-the-gating-set-process-outcomes-recorded-in-the-pull-requests-description"
          },
          {
            "id": "§12 step 4",
            "what": "After the merge, read the `push` run on `main` and watch the skip on the proof pull request (§7.1 items 6, 7 and 9).",
            "files": [],
            "check": "The cache saved with no heavy task served from it, and the four jobs skipped on a documentation-only pull request with their checks reporting success.",
            "link": "plan-ci-and-release.md#12-sequencing-and-follow-ups"
          }
        ],
        "tests": [
          "gating — §7.1 items 1 to 11, outcomes in the gating record and, after the merge, in `final-implementation.md`",
          "component, deterministic, integration, e2e, nonfunctional — none of its own: the jobs run the build-logic classes and make them required",
          "uat — none: the workflow is internal to the repository"
        ],
        "risks": [
          "The TestKit job gates every pull request that changes code; it runs under a 40-minute timeout, and past about 15 minutes the heavy suite moves off the pull-request path.",
          "A documentation-only skip could hide a code change; a file moved into `docs/` still counts under its old path, and the `push` run on `main` runs every job.",
          "A moved runner label or major tag can change a build without a commit; the check names are literal, so pinning `runs-on:` renames no check.",
          "If `assemble` or the test-class tasks pull Node.js, the compile jobs take the fallback task list of §6.5."
        ],
        "source": "plan-ci-and-release.md §4 to §7, §9",
        "link": "plan-ci-and-release.md#4-design"
      },
      "options": [
        {
          "id": "plain-jobs-internal-skip",
          "name": "Plain required jobs with a job-internal documentation-only skip",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Four plain jobs with literal names, each depending only on a change-detection job and skipping itself on a documentation-only pull request.",
          "source": "architecture.md §5 (S10), §9"
        },
        {
          "id": "workflow-path-filters",
          "name": "Workflow-level path filters",
          "why": "A filtered workflow leaves the required checks pending.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Documentation pull requests skipped by `paths:` filters on the workflow.",
          "wins": "Nothing: the job-internal skip gives the same saving with the checks still reporting.",
          "source": "architecture.md §9"
        },
        {
          "id": "tag-release-workflow",
          "name": "A release workflow on pushed v tags",
          "why": "The release from the merged default branch creates the tag and the GitHub release itself, so a tag-triggered workflow would race it.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "A workflow on pushed `v` tags that creates the GitHub release.",
          "wins": "A release that must be gated on a CI run of the tagged commit.",
          "source": "architecture.md §9"
        },
        {
          "id": "compile-matrix",
          "name": "A matrix for the compile jobs",
          "why": "Required-check names with expressions are not proven, and the Linux job will diverge when it hosts GL tests.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "One compile job as a matrix over the operating systems.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        },
        {
          "id": "sha-pinned-actions",
          "name": "Actions pinned by full SHA",
          "why": "Pins go stale with nothing to bump them, and no job runs an action with a write token or a secret.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Every action pinned by its full commit SHA.",
          "wins": "A `dependabot.yml`, or a job holding a write token that runs an action.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "deviated",
        "statements": [
          {
            "text": "`.github/workflows/ci.yml` holds the change-detection job and four plain jobs. Three are the required checks of `main`: `Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)`. `Compile (macos-latest)` runs beside them and blocks no merge.",
            "state": "deviated",
            "ref": "final-implementation.md#u7-repository-settings-and-protection",
            "excerpt": {
              "ref": "final-implementation.md#u7-repository-settings-and-protection",
              "heading": "U7 Repository settings and protection",
              "paragraph": "Six. The payloads, the order of the writes and every read-back are otherwise those of `plan-main-protection.md` §6.",
              "hash": "2e336a997d7b"
            }
          },
          {
            "text": "Each of the four jobs carries the documentation-only condition as the plan writes it. No pull request has shown the skip yet: the first one that changes only documentation will.",
            "state": "as-planned",
            "ref": "final-implementation.md#u5-ci-workflow",
            "excerpt": {
              "ref": "final-implementation.md#u5-ci-workflow",
              "heading": "U5 CI workflow",
              "paragraph": "One, in a check; none in the files. `.github/workflows/ci.yml` holds the content `plan-ci-and-release.md` §5.1 gives it, and the repository has no release workflow (§5.2).",
              "hash": "a49eaa3ac84c"
            }
          },
          {
            "text": "The detection step holds the plan's content: it takes the file list in a plain assignment, so a failing `git diff` fails the step before it writes an output and the four jobs run, and an empty list reports `relevant=true`.",
            "state": "as-planned",
            "ref": "final-implementation.md#u5-ci-workflow",
            "excerpt": {
              "ref": "final-implementation.md#u5-ci-workflow",
              "heading": "U5 CI workflow",
              "paragraph": "One, in a check; none in the files. `.github/workflows/ci.yml` holds the content `plan-ci-and-release.md` §5.1 gives it, and the repository has no release workflow (§5.2).",
              "hash": "a49eaa3ac84c"
            }
          },
          {
            "text": "The actions are pinned by major tag, as the plan gives them.",
            "state": "as-planned",
            "ref": "final-implementation.md#u5-ci-workflow",
            "excerpt": {
              "ref": "final-implementation.md#u5-ci-workflow",
              "heading": "U5 CI workflow",
              "paragraph": "One, in a check; none in the files. `.github/workflows/ci.yml` holds the content `plan-ci-and-release.md` §5.1 gives it, and the repository has no release workflow (§5.2).",
              "hash": "a49eaa3ac84c"
            }
          },
          {
            "text": "The repository has no release workflow.",
            "state": "as-planned",
            "ref": "final-implementation.md#u5-ci-workflow",
            "excerpt": {
              "ref": "final-implementation.md#u5-ci-workflow",
              "heading": "U5 CI workflow",
              "paragraph": "One, in a check; none in the files. `.github/workflows/ci.yml` holds the content `plan-ci-and-release.md` §5.1 gives it, and the repository has no release workflow (§5.2).",
              "hash": "a49eaa3ac84c"
            }
          }
        ],
        "files": [
          ".github/workflows/ci.yml"
        ],
        "verified": "The workflow ran three times on GitHub before the protection was applied: on two heads of pull request #14 and on `main` at the merge. `Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)` are green in each, the last on a second attempt once, after a download timed out; `Compile (macos-latest)` is green in one and was cancelled in two for lack of a machine. The heavy job takes about 8 minutes.",
        "link": "final-implementation.md#u5-ci-workflow",
        "changes": [
          {
            "what": "`.github/workflows/ci.yml` is laid out at the 120 columns `.editorconfig` sets: a plan line longer than that is wrapped.",
            "why": "Layout only, under the 120-column rule every built file follows; every value is the one the plan gives.",
            "when": "all stages",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "The three Gradle command lines of `ci.yml` were checked by running their tasks for real, where the plan asks for dry runs.",
            "why": "A real run resolves the same task names and also runs the tasks.",
            "when": "Document",
            "link": "final-implementation.md#u5-ci-workflow"
          },
          {
            "what": "The comments and KDoc of `.github/workflows/ci.yml` read differently from the plan's file blocks; one comment is added, on why the checkout fetches the whole history.",
            "why": "They follow the organisation's documentation levels: KDoc states each contract, and a reason stands in a line comment beside the code or is gone where the code needs none. No code differs by it.",
            "when": "Document",
            "link": "final-implementation.md#all-stages"
          },
          {
            "what": "Three of the four jobs are required checks of `main`, not all four: `Compile (macos-latest)` runs and does not block a merge. The comments of `ci.yml` say so; its jobs and commands are unchanged.",
            "why": "GitHub had a macOS machine for one of the first three runs, after a wait of 10 minutes, and cancelled the job twice after 15 minutes without one. As a required check it would block every pull request that changes code. Today it compiles the same tasks as `Compile (ubuntu-latest)`.",
            "when": "after the merge",
            "ref": "PR #16",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          }
        ]
      }
    },
    {
      "id": "repository-docs-and-rules",
      "group": "Documents",
      "name": "U6 · Repository documents",
      "system": "repository-docs-and-rules",
      "where": "`README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`",
      "gap": {
        "kind": "missing",
        "summary": "The README is one heading, and there is no `CONTRIBUTING.md`, `CHANGELOG.md` or coding-rules folder, so nothing tells a reader what the library is, where the version lives, how to build, test or release it, or which coding rules apply.",
        "evidence": [
          "`README.md:1` — `# SpartanGraphics`, the whole file",
          "765bf15 — no `CONTRIBUTING.md`, `CHANGELOG.md` or `.aiassistant/` in the tree"
        ],
        "source": "research/README.md §What G1 builds",
        "link": "research/README.md#what-g1-builds"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The root README describes the library, its modules and coordinates, the build and its use from a composite build.",
            "ref": "plan-repository-docs-and-rules.md#51-readmemd-replaced",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#51-readmemd-replaced",
              "heading": "5.1 `README.md` (replaced)",
              "paragraph": "",
              "hash": "b3923291d318"
            }
          },
          {
            "text": "`CONTRIBUTING.md` supplements the organisation's guide with this repository's own facts and links back to it.",
            "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
              "heading": "5.2 `CONTRIBUTING.md` (new)",
              "paragraph": "",
              "hash": "34a504c7587b"
            }
          },
          {
            "text": "The coding rules are not copied: `CONTRIBUTING.md`'s Coding rules section points to the organisation's Policy and Design Manifesto and states only this repository's facts.",
            "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
              "heading": "5.2 `CONTRIBUTING.md` (new)",
              "paragraph": "",
              "hash": "34a504c7587b"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s Test sets section defines the six set packages, the gating set as the pre-commit run and the selective uat set.",
            "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
              "heading": "5.2 `CONTRIBUTING.md` (new)",
              "paragraph": "",
              "hash": "34a504c7587b"
            }
          },
          {
            "text": "`CONTRIBUTING.md`'s Releasing section describes the automatic release from the merged default branch.",
            "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#52-contributingmd-new",
              "heading": "5.2 `CONTRIBUTING.md` (new)",
              "paragraph": "",
              "hash": "34a504c7587b"
            }
          },
          {
            "text": "The CHANGELOG records G1 under Unreleased.",
            "ref": "plan-repository-docs-and-rules.md#53-changelogmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#53-changelogmd-new",
              "heading": "5.3 `CHANGELOG.md` (new)",
              "paragraph": "",
              "hash": "7f743b6671e5"
            }
          },
          {
            "text": "The CHANGELOG's version-scheme sentence links the organisation's Versioning page.",
            "ref": "plan-repository-docs-and-rules.md#53-changelogmd-new",
            "excerpt": {
              "ref": "plan-repository-docs-and-rules.md#53-changelogmd-new",
              "heading": "5.3 `CHANGELOG.md` (new)",
              "paragraph": "",
              "hash": "7f743b6671e5"
            }
          }
        ],
        "defense": "A pointer to the organisation's Policy and Design Manifesto keeps the coding rules in one place; a copy would drift from them, and no repository of the organisation keeps one. Each fact has one home: `CONTRIBUTING.md` holds the commands, the set definitions, the floor, the add-a-module steps, the release statement and the escape hatch, and the README and CHANGELOG link to it. The unit is docs only, built last so that its text is walked against the files it documents.",
        "steps": [
          {
            "id": "§5.1",
            "what": "Replace `README.md` with the library, its modules and coordinates, the build, and its use from a composite build.",
            "files": [
              "README.md"
            ],
            "check": "D3: every relative link and anchor resolves; D10: it renders as intended.",
            "link": "plan-repository-docs-and-rules.md#51-readmemd-replaced"
          },
          {
            "id": "§5.2",
            "what": "Write `CONTRIBUTING.md` as a supplement to the organisation's guide: coding rules as a pointer, the test sets, the public-API guard, adding a module, CI and protection, versioning and releasing.",
            "files": [
              "CONTRIBUTING.md"
            ],
            "check": "D5: no copy of the rules; D9: the six add-a-module steps match U3's; D11: the escape-hatch commands match GitHub's reference and U7's procedures.",
            "link": "plan-repository-docs-and-rules.md#52-contributingmd-new"
          },
          {
            "id": "§5.3",
            "what": "Write `CHANGELOG.md` with G1 under Unreleased and the version-scheme sentence linking the organisation's Versioning page.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "D8: none of the barred commands, links or recommendations appears.",
            "link": "plan-repository-docs-and-rules.md#53-changelogmd-new"
          },
          {
            "id": "§7",
            "what": "Walk the seams table against the built U1 to U5 files, and after the change-set commit run every documented command on a clean checkout (§6, §7).",
            "files": [],
            "check": "D4: no mismatch; D1: each command exits as documented; D2: `publishAndReleaseToMavenCentral` exists; D7: the three files are LF in the index.",
            "link": "plan-repository-docs-and-rules.md#7-test-plan"
          }
        ],
        "tests": [
          "gating — D1 to D5 and D7 to D11, outcomes in the gating record",
          "component, deterministic, integration — none of its own: `ConfigureTestSetsTest`, `TestSetsTest`, `TestSetFilterTest` and `RepositoryContractTest` back the documented test-set behaviour from the build side",
          "uat — none: G1 ships no public API"
        ],
        "risks": [
          "The documents can drift from the build; the seams table, D1 and D4 hold them on the finished tree, and a later rename changes `ci.yml`, the build and the text together.",
          "`CONTRIBUTING.md` describes the protection before it is applied, for at most the seven days U7 has after a green run.",
          "The release text stays untested until G7's first automatic release, which corrects it.",
          "Anchors into the organisation's documents can change; D3 opens each."
        ],
        "source": "plan-repository-docs-and-rules.md §4, §5, §7, §9",
        "link": "plan-repository-docs-and-rules.md#4-design"
      },
      "options": [
        {
          "id": "pointer-to-organisation-rules",
          "name": "A pointer to the organisation's coding rules",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "`CONTRIBUTING.md`'s Coding rules section links the organisation's Policy and Design Manifesto and states only this repository's facts.",
          "source": "architecture.md §5 (S13), §9"
        },
        {
          "id": "coding-rules-copies",
          "name": "Copies of the coding rules in .aiassistant/rules/",
          "why": "The rules are the organisation's Policy and Design Manifesto; a copy keeps them in two places that can drift apart, and no repository of the organisation keeps one.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "A copy of the coding rules kept in `.aiassistant/rules/`, as an older planning document once said.",
          "wins": "Nothing.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`README.md` describes the library, its three modules and their coordinates, how to build and test it on the Gradle 9.9.4 wrapper, and its use from another build, in the plan's text re-wrapped at 120 columns, two comments in its code blocks included, with the pre-commit command's `-PtestSet` argument in quotes.",
            "state": "amended",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "`CONTRIBUTING.md` supplements the organisation's contributing guide with this repository's own facts, the Gradle 9.9.4 wrapper and the three required checks among them, and links back to it, in the plan's text re-wrapped at 120 columns, with a few rows of its command and CI tables saying more; its table rows and the four `gh api` command lines under \"Later changes\" stay longer.",
            "state": "amended",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "The Coding rules section links the organisation's Policy and Design Manifesto and states only this repository's facts; the repository holds no `.aiassistant/` folder.",
            "state": "as-planned",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "The Test sets section defines the six set packages, the gating set as the pre-commit run and the selective uat set.",
            "state": "as-planned",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "The Releasing section describes the automatic release from the merged default branch with `publishAndReleaseToMavenCentral`, a task that exists in all three modules.",
            "state": "as-planned",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "`CHANGELOG.md` records the build skeleton, with its Gradle 9.9.4 wrapper, under `[Unreleased]`, in the plan's text re-wrapped at 120 columns; its Dokka entry also says that a Dokka warning fails the documentation build.",
            "state": "amended",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          },
          {
            "text": "The CHANGELOG's version-scheme sentence links the organisation's Versioning page.",
            "state": "as-planned",
            "ref": "final-implementation.md#u6-repository-documents",
            "excerpt": {
              "ref": "final-implementation.md#u6-repository-documents",
              "heading": "U6 Repository documents",
              "paragraph": "Three. The first is in layout only, under the 120-column rule of \"All stages\". `README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the text `plan-repository-docs-and-rules.md` §5.1 to §5.3 gives them, but for the second deviation, with each paragraph and list item that held a longer line re-wrapped at 120 columns; no link text or code span is split across lines. Inside code blocks, two comments of `README.md` are wrapped: the `updateKotlinAbi` comment of the \"Build and test\" block continues on a second comment line, which opens with its own `#` aligned under the first, and the comment that …",
              "hash": "9be23b9ef9d2"
            }
          }
        ],
        "changes": [
          {
            "what": "`README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` hold the plan's text re-wrapped at 120 columns, with two comments in `README.md`'s code blocks continued on a second line; table rows, the README's CI badge line and the four `gh api` command lines under \"Later changes\" stay longer.",
            "why": "Layout only, under the 120-column rule every built file follows; no link text or code span is split, the badge line would break if wrapped, and each `gh api` command stays on one line so that it runs in Git Bash and in PowerShell alike.",
            "when": "stage U6",
            "link": "final-implementation.md#u6-repository-documents"
          },
          {
            "what": "`README.md`, `CONTRIBUTING.md` and `CHANGELOG.md` name the wrapper's Gradle 9.9.4.",
            "why": "The plan's text for them follows the wrapper, which moved from 9.9.2 to 9.9.4 for the two Gradle advisories of 2026-12-10 that affect 9.9.2.",
            "when": "Correction of Quality Review 1",
            "link": "plan-repository-docs-and-rules.md#51-readmemd-replaced"
          },
          {
            "what": "`README.md` and `CONTRIBUTING.md` put every `-PtestSet` argument that names more than one set in quotes, and `CONTRIBUTING.md` says why.",
            "why": "Windows PowerShell breaks an unquoted `-P` argument that has a comma or a dot in it, so the documented command stopped before Gradle started; the quotes work in Git Bash as well.",
            "when": "Document",
            "link": "final-implementation.md#u6-repository-documents"
          },
          {
            "what": "`CONTRIBUTING.md`'s command and CI tables say more than the plan's: a Dokka warning fails the two documentation commands, a deep checkout path on Windows can be moved with `-Pspartangraphics.testkitRoot`, `:build-logic:check` runs the component and deterministic sets, and the Windows build job runs those sets of `build-logic` and not its heavy suites.",
            "why": "Each row states what the build does: the Dokka setting came with the documentation step, the path property was asked for by the test plan and given by no document, and two of the plan's rows did not match the tasks.",
            "when": "Document",
            "link": "final-implementation.md#u6-repository-documents"
          },
          {
            "what": "`CHANGELOG.md`'s Dokka entry also says that a Dokka warning, such as a KDoc link to a name that does not exist, fails the documentation build.",
            "why": "It follows from `failOnWarning`, set on the aggregate and on every library module.",
            "when": "Document",
            "link": "final-implementation.md#u6-repository-documents"
          },
          {
            "what": "`CONTRIBUTING.md`, \"CI and branch protection\", names three required checks where the plan names four, and says why `Compile (macos-latest)` is not one.",
            "why": "It describes the protection of `main` as it was applied after the merge.",
            "when": "after the merge",
            "ref": "PR #16",
            "link": "final-implementation.md#u6-repository-documents"
          }
        ],
        "files": [
          "README.md",
          "CONTRIBUTING.md",
          "CHANGELOG.md"
        ],
        "verified": "Every link resolves but the CI workflow page and its badge, which exist once `ci.yml` is on `main`, the names the documents state match the build files, and `publishAndReleaseToMavenCentral` exists in all three modules; in a clean clone every command the three documents give does what they describe, and the committed files have LF line ends.",
        "link": "final-implementation.md#u6-repository-documents"
      }
    },
    {
      "id": "main-protection",
      "group": "Release",
      "name": "U7 · Protection of `main`",
      "system": "repository-governance",
      "where": "GitHub repository settings (no file)",
      "gap": {
        "kind": "risk",
        "summary": "`main` is unprotected: no branch protection and no ruleset, all three merge methods enabled, head branches kept on merge and a write-scoped default workflow token, so a direct, unchecked commit can reach the default branch.",
        "evidence": [
          "GitHub API, read 2026-10-20 — no protection or ruleset on `main`; squash and rebase merges allowed; `delete_branch_on_merge: false`; `default_workflow_permissions: write` (`research/ci-release-and-branch-protection.md`)",
          "`research/README.md`, Verification results — the repository claims re-checked against the GitHub API"
        ],
        "source": "research/README.md §Verification results",
        "link": "research/README.md#verification-results"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The repository settings are applied before the merge by a written procedure that reads each write back from GitHub.",
            "ref": "plan-main-protection.md#62-procedure-1-repository-settings-before-the-merge",
            "excerpt": {
              "ref": "plan-main-protection.md#62-procedure-1-repository-settings-before-the-merge",
              "heading": "6.2 Procedure 1: repository settings, before the merge",
              "paragraph": "Inputs: the two payloads below (write B, write C), and the state captured in §6.1.1 (the rollbacks restore it).",
              "hash": "72876576005e"
            }
          },
          {
            "text": "The G1 pull request merges with a merge commit once its four checks are green and the settings are verified.",
            "ref": "plan-main-protection.md#63-the-merge",
            "excerpt": {
              "ref": "plan-main-protection.md#63-the-merge",
              "heading": "6.3 The merge",
              "paragraph": "The G1 pull request is opened and merged by the landing, with a merge commit, once its four checks are green and Procedure 1 is verified. No other merge method and no rewrite of the branch takes part.",
              "hash": "236463bf3174"
            }
          },
          {
            "text": "Classic protection of main, administrators included, is applied after the merge and read back field by field.",
            "ref": "plan-main-protection.md#65-procedure-2-protection-of-main-after-the-merge",
            "excerpt": {
              "ref": "plan-main-protection.md#65-procedure-2-protection-of-main-after-the-merge",
              "heading": "6.5 Procedure 2: protection of `main`, after the merge",
              "paragraph": "Input: the payload file `<scratch>/protection-main.json`, outside the repository, with exactly this content:",
              "hash": "e2e16732121f"
            }
          },
          {
            "text": "A proof pull request shows the protection holds and records it in `final-implementation.md`.",
            "ref": "plan-main-protection.md#66-procedure-3-the-proof",
            "excerpt": {
              "ref": "plan-main-protection.md#66-procedure-3-the-proof",
              "heading": "6.6 Procedure 3: the proof",
              "paragraph": "Inputs: Procedure 2's read-back; the proof pull request `<proof>`.",
              "hash": "52b24e286f87"
            }
          }
        ],
        "defense": "Classic protection is what the organisation's baseline names, and including administrators makes it binding with one maintainer, where an exemption would leave it advisory; four separate required checks keep each guarantee visible, which one aggregate check would hide. Every write is read back from GitHub before the next step, and nothing irreversible comes before a green run: the settings follow the first green run and precede the merge, and the protection follows the merge and a second green run. The unit changes GitHub settings only, no file.",
        "steps": [
          {
            "id": "§6.1",
            "what": "Before anything, read the preconditions and compare the first pull-request run's four check names and their app with the payload.",
            "files": [],
            "check": "U7-1 to U7-3: the four names exactly, app 15368, all successful, and the first-run observations recorded.",
            "link": "plan-main-protection.md#61-reads-before-anything"
          },
          {
            "id": "§6.2",
            "what": "Procedure 1: set merge commits only, branch deletion and the merge-commit text, then the read-only workflow token, each read back.",
            "files": [],
            "check": "U7-4 and U7-5: the read-backs show the written values.",
            "link": "plan-main-protection.md#62-procedure-1-repository-settings-before-the-merge"
          },
          {
            "id": "§6.3, §6.4",
            "what": "Merge the G1 pull request with a merge commit once its four checks are green, then read the `push` run on `main`.",
            "files": [],
            "check": "U7-6 and U7-7: two parents, the pull request's title as the subject, the head branch deleted, and a second green run with the four names.",
            "link": "plan-main-protection.md#63-the-merge"
          },
          {
            "id": "§6.5",
            "what": "Procedure 2: apply classic protection of `main`, administrators included, within seven days of a green run, and read it back field by field.",
            "files": [],
            "check": "U7-8: `enforce_admins` and `strict` true, and four checks bound to app 15368.",
            "link": "plan-main-protection.md#65-procedure-2-protection-of-main-after-the-merge"
          },
          {
            "id": "§6.6, §6.7",
            "what": "Procedure 3: open the proof pull request, try an administrator merge and a direct push, merge it once green, and record the outcomes.",
            "files": [],
            "check": "U7-9 to U7-12: the checks block, the administrator merge and the push are refused, and the green pull request merges.",
            "link": "plan-main-protection.md#66-procedure-3-the-proof"
          }
        ],
        "tests": [
          "gating — U7-1 to U7-12, the read-backs and the proofs P1 to P4, recorded in the gating record and, after the merge, in `final-implementation.md`",
          "component, deterministic, integration, e2e, nonfunctional — none: no code is written, and the proof is the end-to-end check, run by hand",
          "uat — none: a repository setting is no system a downstream developer meets"
        ],
        "risks": [
          "The protection API may reject a body without `contexts`, or an `app_id` for a check that did not report recently; the fallback body or a re-run applies, and the `PUT` leaves no partial rule.",
          "A renamed or added job leaves a required check pending that even the maintainer cannot pass; the check list changes in the same step, and the escape hatch is two API calls.",
          "The protection must be applied within seven days of a green run; the `push` run restarts the clock, and a slip re-runs the checks first.",
          "An organisation policy could refuse a settings write; the setting is then left as it is and the outcome recorded."
        ],
        "source": "plan-main-protection.md §5, §6, §9, §11",
        "link": "plan-main-protection.md#6-the-procedures"
      },
      "options": [
        {
          "id": "classic-protection-admins-included",
          "name": "Classic branch protection with administrators included",
          "verdict": "accepted",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Classic branch protection of `main`: four required checks bound to the GitHub Actions app, `strict`, a pull request with 0 approvals, conversations resolved, administrators included.",
          "source": "architecture.md §5 (S12), §9"
        },
        {
          "id": "repository-ruleset",
          "name": "A repository ruleset instead of classic protection",
          "why": "It works equally, but classic is what the organisation's baseline names, and the ruleset's one advantage is a weaker administrator bypass.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "A repository ruleset in place of classic protection.",
          "wins": "The organisation adopting rulesets.",
          "source": "architecture.md §9"
        },
        {
          "id": "admins-exempt",
          "name": "Administrators exempt from the protection",
          "why": "With one maintainer the rule would be advisory.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "Classic protection with administrators exempt.",
          "wins": "A second maintainer and a wanted emergency override.",
          "source": "architecture.md §9"
        },
        {
          "id": "aggregate-required-check",
          "name": "One aggregate CI passed required check",
          "why": "It hides which guarantee failed.",
          "verdict": "declined",
          "link": "architecture.md#9-alternatives-considered",
          "summary": "One aggregate \"CI passed\" job as the only required check.",
          "wins": "The job count growing past what a protection list reads well with.",
          "source": "architecture.md §9"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "text": "The repository settings were applied before the merge and read back: merge commits only, titled and described from the pull request; head branches deleted on merge; a read-only default workflow token.",
            "state": "as-planned",
            "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
            "excerpt": {
              "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
              "heading": "4.5 The settings and the protection of `main`",
              "paragraph": "The proof (Procedure 3, §6.6) ran on pull request #16, which adds this section, at its first commit `79bdeef`, from 13:23Z to 13:25Z on 2026-12-23, while its checks ran:",
              "hash": "9dbcc9d48f9b"
            }
          },
          {
            "text": "Pull request #14 merged with a merge commit, `15d77ee`, once the settings were read back and its four checks were green. GitHub added the pull request's number to the subject and wrapped the body at 72 columns.",
            "state": "amended",
            "ref": "final-implementation.md#u7-repository-settings-and-protection",
            "excerpt": {
              "ref": "final-implementation.md#u7-repository-settings-and-protection",
              "heading": "U7 Repository settings and protection",
              "paragraph": "Six. The payloads, the order of the writes and every read-back are otherwise those of `plan-main-protection.md` §6.",
              "hash": "2e336a997d7b"
            }
          },
          {
            "text": "Classic protection of `main`, administrators included, was applied after the merge and read back field by field. It requires three checks: `Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)`.",
            "state": "amended",
            "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
            "excerpt": {
              "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
              "heading": "4.5 The settings and the protection of `main`",
              "paragraph": "The proof (Procedure 3, §6.6) ran on pull request #16, which adds this section, at its first commit `79bdeef`, from 13:23Z to 13:25Z on 2026-12-23, while its checks ran:",
              "hash": "9dbcc9d48f9b"
            }
          },
          {
            "text": "Pull request #16 proved the protection and recorded it: with its checks running it was blocked, and GitHub refused an administrator merge and a direct push to `main`. It merged as `2573266` once the three required checks were green.",
            "state": "amended",
            "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
            "excerpt": {
              "ref": "final-implementation.md#45-the-settings-and-the-protection-of-main",
              "heading": "4.5 The settings and the protection of `main`",
              "paragraph": "The proof (Procedure 3, §6.6) ran on pull request #16, which adds this section, at its first commit `79bdeef`, from 13:23Z to 13:25Z on 2026-12-23, while its checks ran:",
              "hash": "9dbcc9d48f9b"
            }
          }
        ],
        "verified": "Each setting and every field of the protection was read back from GitHub. On pull request #16 the merge state was blocked with exactly the three required checks; the administrator merge was refused with two of them in progress, the direct push was refused (GH006), and `main` stayed at `15d77ee`. The normal merge went through once they were green.",
        "link": "final-implementation.md#u7-repository-settings-and-protection",
        "changes": [
          {
            "what": "`main` requires three checks where the accepted option has four: `Compile (macos-latest)` runs and does not block a merge.",
            "why": "GitHub had a macOS machine for one of the first three runs, after a wait of 10 minutes, and cancelled the job twice after 15 minutes without one. As a required check it would block every pull request that changes code. Today it compiles the same tasks as `Compile (ubuntu-latest)`.",
            "when": "after the merge",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          },
          {
            "what": "The protection followed a run on `main` that was not green as a whole: `Compile (macos-latest)` was cancelled.",
            "why": "It had no machine; the three required checks were green.",
            "when": "after the merge",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          },
          {
            "what": "The merge commit's subject carries the pull request's number, and its body is wrapped at 72 columns.",
            "why": "GitHub does both; the text is otherwise the description's.",
            "when": "the merge",
            "ref": "15d77ee",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          },
          {
            "what": "The proof pull request also brings the documents and the comments of `ci.yml` to three required checks.",
            "why": "They named four. A change of `ci.yml` counts as code, so all its jobs ran, and the skip of a documentation-only pull request is not shown by it.",
            "when": "after the merge",
            "ref": "PR #16",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          },
          {
            "what": "The direct push was refused for the pending checks alone, where the plan expects GitHub to name the pull-request rule as well.",
            "why": "The answer names only the required checks. The pull-request rule is read back as set, and no test has shown it refusing a push by itself.",
            "when": "after the merge",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          },
          {
            "what": "The outcomes of the first runs and of the settings reached the as-built record after the merge, not before it.",
            "why": "They were in the description of pull request #14 until the pull request that followed it.",
            "when": "after the merge",
            "ref": "PR #16",
            "link": "final-implementation.md#u7-repository-settings-and-protection"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "G1 publishes nothing and moves no version: `0.1.0-SNAPSHOT` stays, and the first release is G7's `0.1.0`. It fixes the coordinates, the published shape and the automatic release that release will use, and lets composite consumers include the build from Gradle 9.0.0 on JDK 17. `main` is protected: every later change to it arrives by pull request and passes three required checks.",
    "none": null,
    "release": {
      "bump": "none",
      "version": "0.1.0-SNAPSHOT",
      "note": "nothing is released; the CHANGELOG entry sits under Unreleased",
      "nothingPublished": true
    },
    "downstream": [
      {
        "who": "Composite consumers (the game client, SpartanUI)",
        "kind": "consumer",
        "system": "build-definition",
        "effect": "additive",
        "compat": "notable",
        "summary": "They can include this build from Gradle 9.0.0 or newer on JDK 17 or newer and depend on its root coordinates; `-PtestSet` given in their invocations reaches this build's test tasks. The game client builds with it included on Gradle 9.0.0 and on Gradle 9.9.4.",
        "link": "consequences.md#33-consumers"
      },
      {
        "who": "JVM and `js` consumers, from G7",
        "kind": "consumer",
        "system": "publishing",
        "effect": "none",
        "compat": "notable",
        "summary": "None exist yet. From G7's release a JVM consumer compiles with Kotlin 2.1.20 or newer and runs on Java 21 or newer, which resolution enforces; a `js` consumer needs Kotlin 2.4; a Maven consumer imports `graphics-bom` and names `graphics-core-jvm`.",
        "link": "consequences.md#33-consumers"
      },
      {
        "who": "The maintainer",
        "kind": "operator",
        "system": "repository-governance",
        "effect": "behaviour",
        "summary": "Every change reaches `main` through a pull request whose three required checks are green, administrators included. `Compile (macos-latest)` runs and does not block, so a pull request can merge although it does not compile on macOS. Pull requests merge with a merge commit only, their branches are deleted on merge, and workflows hold a read-only token by default. A pull request that changes only documentation skips the four jobs, which still report success.",
        "link": "consequences.md#32-github-state-u7"
      },
      {
        "who": "The later stages of Phase 1 (G2 to G7)",
        "kind": "system",
        "system": "library-module-skeletons",
        "effect": "additive",
        "summary": "They add modules through the guarded add-a-module path, fill the empty API dumps from G2, add each new required CI job to the protection's check list in the same pull request, and make the first version bump, and so the first automatic release, at G7. From their first declarations a Dokka warning, such as a KDoc link to a name that does not exist, fails the documentation build.",
        "link": "consequences.md#4-sibling-units-the-later-stages-of-phase-1"
      },
      {
        "who": "GeneralTools",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "Its multiplatform build selects test sets with `-PtestLevel` and this build with `-PtestSet`, so a composite of both that selects sets in both passes both properties; nothing in G1 requires a change there.",
        "link": "consequences.md#51-other-repositories"
      },
      {
        "who": "SpartanUI's skeleton",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "The first repository to adopt this build's shape; its own plan decides what it copies.",
        "link": "consequences.md#2-adoption"
      }
    ],
    "adaptation": [
      {
        "who": "Composite consumers",
        "system": "build-definition",
        "need": "required",
        "summary": "Include the build with Gradle 9.0.0 or newer on JDK 17 or newer, depend on the root coordinates, and never name a project `SpartanGraphics` without renaming the include.",
        "link": "consequences.md#33-consumers"
      },
      {
        "who": "Contributors and the maintainer",
        "system": "repository-governance",
        "need": "required",
        "summary": "Change `main` only through a pull request that is up to date with it and whose three required checks pass, and read the result of `Compile (macos-latest)` before merging. Renaming or adding a required CI job changes the protection's check list in the same pull request.",
        "link": "consequences.md#32-github-state-u7"
      },
      {
        "who": "GeneralTools",
        "system": null,
        "need": "optional",
        "summary": "Renaming its `-PtestLevel` to `-PtestSet` lets one property select test sets across a composite of both builds.",
        "link": "consequences.md#51-other-repositories"
      }
    ],
    "api": [
      {
        "surface": "`io.github.spartanlaboratories:graphics-core`, `graphics-desktop`, `graphics-bom`",
        "system": "library-module-skeletons",
        "change": "added",
        "tier": null,
        "summary": "The published coordinates, all on one version and fixed for G7's first release; nothing is published in G1.",
        "link": "consequences.md#1-published-artifacts"
      },
      {
        "surface": "`-PtestSet=<set>[,<set>]`",
        "system": "test-set-selection",
        "change": "added",
        "tier": null,
        "summary": "Selects test sets by package on every test task, with six persistent set names; `gating` is rejected with a pointer to `CONTRIBUTING.md`. An argument that names more than one set is written in quotes, which Windows PowerShell needs.",
        "link": "architecture.md#82-public-surfaces-of-the-build-and-their-stability"
      },
      {
        "surface": "`spartangraphics.kmp-library`, `spartangraphics.jvm-library`, `spartangraphics.publishing`",
        "system": "convention-layer",
        "change": "added",
        "tier": null,
        "summary": "The three convention ids a module script names: an open set, each id fixed for the life of the build.",
        "link": "architecture.md#82-public-surfaces-of-the-build-and-their-stability"
      },
      {
        "surface": "The four CI job names",
        "system": "ci-workflow",
        "change": "added",
        "tier": null,
        "summary": "`Build (windows-latest)`, `Compile (ubuntu-latest)` and `build-logic (TestKit)` are the checks the protection of `main` requires; renaming one changes the protection's check list in the same pull request. `Compile (macos-latest)` is not required.",
        "link": "architecture.md#82-public-surfaces-of-the-build-and-their-stability"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#1-published-artifacts",
    "dump": {
      "computed": {
        "base": "d90f9e4",
        "merge": "15d77ee",
        "from": "git"
      },
      "dumps": [
        {
          "path": "graphics-core/api/graphics-core.api",
          "module": "graphics-core",
          "changed": false,
          "before": null,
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
          "before": null,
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
    },
    "changes": [
      {
        "what": "A Dokka warning fails the documentation build from G1 on, in the root aggregate and in every library module.",
        "why": "The plan left the setting to G2. The organisation's rule for Dokka asks every configuration to set it, since without it a broken KDoc link is only a warning and the build passes.",
        "when": "Document",
        "entry": "downstream.3",
        "system": "documentation-pipeline",
        "ref": "final-implementation.md#u2-convention-layer-and-build-helpers"
      },
      {
        "what": "A `-PtestSet` argument that names more than one set is documented in quotes.",
        "why": "Windows PowerShell breaks an unquoted `-P` argument that has a comma or a dot in it, and with the comma the command stops before Gradle starts. The quotes work in Git Bash as well.",
        "when": "Document",
        "entry": "api.1",
        "system": "test-set-selection",
        "ref": "final-implementation.md#u6-repository-documents"
      },
      {
        "what": "A pull request can merge although it does not compile on macOS: the protection requires three checks, and `Compile (macos-latest)` is not one.",
        "why": "GitHub had a macOS machine for one of the first three runs, after a wait of 10 minutes, and cancelled the job twice after 15 minutes without one. As a required check it would block every pull request that changes code.",
        "when": "after the merge",
        "entry": "downstream.2",
        "system": "repository-governance",
        "ref": "final-implementation.md#u7-repository-settings-and-protection"
      },
      {
        "what": "A change needs three green checks, not four, and the result of `Compile (macos-latest)` is read before a merge.",
        "why": "The macOS check blocks nothing, so only a reader sees that it failed.",
        "when": "after the merge",
        "entry": "adaptation.1",
        "system": "repository-governance",
        "ref": "final-implementation.md#u7-repository-settings-and-protection"
      },
      {
        "what": "Three of the four CI job names are bound to the protection's check list, not all four.",
        "why": "`Compile (macos-latest)` is not on the list, so renaming it changes nothing there.",
        "when": "after the merge",
        "entry": "api.3",
        "system": "ci-workflow",
        "ref": "final-implementation.md#u7-repository-settings-and-protection"
      }
    ]
  },
  "roadmap": {
    "issue": 1,
    "title": "Phase 1: SpartanGraphics (tracking)",
    "asOf": "2026-10-25T06:47:08Z",
    "items": [
      {
        "issue": 3,
        "title": "G1: Build skeleton",
        "state": "open"
      },
      {
        "issue": 4,
        "title": "G2: Basic types and the camera",
        "state": "open"
      },
      {
        "issue": 5,
        "title": "G3: Shapes, layers and the draw model",
        "state": "open"
      },
      {
        "issue": 6,
        "title": "G4: Input and the platform contracts",
        "state": "open"
      },
      {
        "issue": 7,
        "title": "G5: The desktop backend (graphics-desktop)",
        "state": "open"
      },
      {
        "issue": 8,
        "title": "G6: Audio (audio-core and audio-desktop)",
        "state": "open"
      },
      {
        "issue": 9,
        "title": "G7: Release 0.1.0",
        "state": "open"
      }
    ]
  },
  "followUps": [],
  "documents": [
    {
      "label": "Issue #3",
      "path": "https://github.com/SpartanLaboratories/SpartanGraphics/issues/3",
      "note": "the stage as Phase 1 defines it"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the seven questions, the verification and the topic summary, on `main` since PR #11; findings in `build-logic-and-version-catalog.md`, `toolchain-versions-and-pins.md`, `abi-validation-across-modules.md`, `dokka-multi-module.md`, `kmp-bom-alignment.md`, `testing-build-logic.md`, `ci-release-and-branch-protection.md`"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "requirements, current state, the thirteen systems (§5), interactions, alternatives (§9), the decomposition into U1 to U7 (§10), risks and considerations; accepted"
    },
    {
      "label": "plan-build-definition.md",
      "path": "plan-build-definition.md",
      "note": "U1; accepted"
    },
    {
      "label": "plan-build-logic-conventions.md",
      "path": "plan-build-logic-conventions.md",
      "note": "U2; accepted"
    },
    {
      "label": "plan-modules-and-bom.md",
      "path": "plan-modules-and-bom.md",
      "note": "U3; accepted"
    },
    {
      "label": "plan-build-logic-tests.md",
      "path": "plan-build-logic-tests.md",
      "note": "U4, built in two stages, U4a and U4b; accepted"
    },
    {
      "label": "plan-ci-and-release.md",
      "path": "plan-ci-and-release.md",
      "note": "U5; accepted"
    },
    {
      "label": "plan-repository-docs-and-rules.md",
      "path": "plan-repository-docs-and-rules.md",
      "note": "U6; accepted"
    },
    {
      "label": "plan-main-protection.md",
      "path": "plan-main-protection.md",
      "note": "U7; accepted"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "published artifacts, adoption, blast radius, the later stages, neighbouring repositories, follow-ups and known gaps"
    }
  ],
  "notes": {
    "paths": "Paths are relative to the repository root; document links are relative to this folder. Evidence is on the baseline 765bf15, and holds unchanged on 6c71ecb, where PR #11 added the research and IDE entries below line 14 of `.gitignore`.",
    "systems": "The thirteen systems are `architecture.md` §5's inventory, S1 to S13. The registry, `docs/dashboards/systems.json`, holds them under the same slugs and gives them their colours; the build-logic test suite takes the convention layer's, whose folder it is in. Twelve have a system board; the release is planned there, since no file or release of it exists yet.",
    "rows": "One row per unit of `architecture.md` §10.1, U1 to U7, under its primary system; a unit spanning several systems names them in its gap's detail. The Considered and Verdict columns are written once the plans are accepted.",
    "corrections": [
      {
        "what": "The function, written before the plan was accepted, named a release workflow, Maven Central publishing by hand, copied coding rules and ordered commits; it now says what the accepted plan builds: publishing for the automatic release from the merged default branch, no copy of the coding rules, and one change set built in the order U1 to U6.",
        "when": "plan acceptance, 2026-11-22"
      },
      {
        "what": "Three system names follow `architecture.md` §5 as accepted: S5 Test-set selection, S11 Release and S13 Repository documentation. Units U5 and U6 take their stage names, CI workflow and Repository documents, and U6's place no longer names `.aiassistant/rules/`, which the plan does not create.",
        "when": "plan acceptance, 2026-11-22"
      },
      {
        "what": "The documents list names `consequences.md`, the folder's document, where it had named `impact.md`, which the folder does not hold, and marks the architecture and the seven plans accepted.",
        "when": "plan acceptance, 2026-11-22"
      },
      {
        "what": "The build-logic tests' fourth as-built statement no longer says `CompositeConsumerFloorTest` is green only on a TestKit root without the consumer's earlier build output: the as-built record's U4b section dropped that fact, and the plan's §6.5 now has the fixture start the consumer with no build output.",
        "when": "stage U5, 2026-11-23"
      },
      {
        "what": "The CI workflow's third as-built statement no longer says the detection step fails to fail open: the as-built record's U5 section dropped that gap, and the plan's §5.1 and §6.4 now have a failing `git diff` fail the step and an empty file list report `relevant=true`, which `ci.yml` holds.",
        "when": "stage U6, 2026-11-23"
      },
      {
        "what": "The return from the halt was recorded at 2026-12-22 02:22:28 UTC: The answer that ended the wait arrived at 02:15:03Z; the event was sent late because the app was restarted in between. It is recorded at 02:15:03 UTC; the visit it bounds (implementation), a wait on you and the questions' times move with it.",
        "when": "2026-12-22",
        "retime": {
          "event": "resumed",
          "from": "2026-12-22T02:22:28Z",
          "to": "2026-12-22T02:15:03Z"
        }
      },
      {
        "what": "The build-logic tests' As built no longer says `VerifyBomCoverageTest` holds four of its five planned methods while its test set is undecided: the plan's re-pass for Quality Review 1 placed it in the integration set, and the as-built record's U4a and U4b sections now list it there with the content the plan gives it. The change entry that said so is replaced by one recording the move.",
        "when": "Correction of Quality Review 1, 2026-12-22"
      },
      {
        "what": "The CI workflow's verified line no longer says the file was found to parse as YAML, or that its command lines were checked in dry runs: the as-built record says no YAML parser is installed on the host, so the first CI run's own parse decides, and that the tasks ran for real.",
        "when": "Document, 2026-12-22"
      },
      {
        "what": "Four units' layout changes no longer say that every comment text is the one the plan gives: the documentation check's fixes reworded the comments and KDoc of 36 files, which each unit now records as a change of its own. Values and joined strings are still the plan's.",
        "when": "Document, 2026-12-22"
      },
      {
        "what": "The slug of the test-set selection is `test-set-selection`, where it was `test-level-selection`: it follows the system's name, and no board or registry had used the old one.",
        "when": "Document, 2026-12-22"
      },
      {
        "what": "File paths in the units' evidence and verdict statements are set as code; no word of theirs changed.",
        "when": "Document, 2026-12-22"
      },
      {
        "what": "The link of the trail entry on Consideration 1 opens `architecture.md` §12, Considerations: the section was §13 when the entry was written and has been renumbered since. The entry keeps its words.",
        "when": "after the merge, 2026-12-23"
      },
      {
        "what": "The step history had lost the second Document visit, of 2026-12-23 13:35:25 UTC, and showed the Merge step running on to 13:50:55 UTC, because the landing was recorded on a copy of the board older than that visit. The visit is restored, from 13:35:25 to the landing recorded at 13:50:55 UTC, and the Merge visit before it ends at 13:35:25 UTC. That Merge visit is long because the board stayed at the merge after PR #14, merged at 02:24:46 UTC, until the protection of `main` was proven. The restored visit is the one the committed board holds, with the landing applied again at its own time; nothing else differed.",
        "when": "after the merge, 2026-12-23"
      }
    ]
  },
  "links": {
    "workBoard": "../../index.html",
    "repoBoard": "../../../dashboards/index.html",
    "boards": {
      "build-definition": "../../../dashboards/build-definition/index.html",
      "convention-layer": "../../../dashboards/convention-layer/index.html",
      "public-api-guard": "../../../dashboards/public-api-guard/index.html",
      "documentation-pipeline": "../../../dashboards/documentation-pipeline/index.html",
      "test-set-selection": "../../../dashboards/test-set-selection/index.html",
      "bill-of-materials": "../../../dashboards/bill-of-materials/index.html",
      "library-module-skeletons": "../../../dashboards/library-module-skeletons/index.html",
      "build-logic-test-suite": "../../../dashboards/build-logic-test-suite/index.html",
      "publishing": "../../../dashboards/publishing/index.html",
      "ci-workflow": "../../../dashboards/ci-workflow/index.html",
      "repository-governance": "../../../dashboards/repository-governance/index.html",
      "repository-docs-and-rules": "../../../dashboards/repository-docs-and-rules/index.html"
    }
  },
  "tests": {
    "base": "main",
    "updated": "2026-12-22T16:56:42Z",
    "added": [
      {
        "class": "com.spartanlabs.testing.component.graphics.build.ConfigureTestSetsTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/ConfigureTestSetsTest.kt",
        "tests": 4,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.graphics.build.VerifyDokkaSourceSetsTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/VerifyDokkaSourceSetsTest.kt",
        "tests": 2,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.component.graphics.build.CatalogTest",
        "module": "build-logic",
        "testSet": "component",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/component/graphics/build/CatalogTest.kt",
        "tests": 6,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.graphics.build.TestSetsTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/TestSetsTest.kt",
        "tests": 9,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.graphics.build.BomCoverageProblemsTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/BomCoverageProblemsTest.kt",
        "tests": 18,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 18,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.deterministic.graphics.build.KotlinFloorTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/deterministic/graphics/build/KotlinFloorTest.kt",
        "tests": 4,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "RepositoryContractTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/RepositoryContractTest.kt",
        "tests": 15,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "ExplicitApiTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/ExplicitApiTest.kt",
        "tests": 3,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "AbiGuardTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/AbiGuardTest.kt",
        "tests": 9,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "TestSetFilterTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/TestSetFilterTest.kt",
        "tests": 5,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "CompilerContractTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/CompilerContractTest.kt",
        "tests": 3,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "PublishedMetadataTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/PublishedMetadataTest.kt",
        "tests": 10,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "DokkaSourceSetGuardTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/DokkaSourceSetGuardTest.kt",
        "tests": 8,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "BomCoverageGuardTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/BomCoverageGuardTest.kt",
        "tests": 3,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "CompositeConsumerFloorTest",
        "module": "build-logic",
        "testSet": "e2e",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/e2e/graphics/build/CompositeConsumerFloorTest.kt",
        "tests": 6,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "ConfigurationCacheTest",
        "module": "build-logic",
        "testSet": "nonfunctional",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/nonfunctional/graphics/build/ConfigurationCacheTest.kt",
        "tests": 5,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4b",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      },
      {
        "class": "com.spartanlabs.testing.integration.graphics.build.VerifyBomCoverageTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlabs/testing/integration/graphics/build/VerifyBomCoverageTest.kt",
        "tests": 5,
        "rows": [
          "build-logic-tests"
        ],
        "stage": "U4a",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-22T16:56:42Z",
          "note": "From the run after the Correction of Quality Review 3: all 115 tests of the suite in one uninterrupted run."
        }
      }
    ],
    "amended": [],
    "relevant": []
  }
}
);
