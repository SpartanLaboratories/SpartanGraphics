/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/SpartanGraphics",
  "issue": 22,
  "slug": "22-split-game-client",
  "folder": "docs/plans/22-split-game-client",
  "kind": "tracking",
  "title": "Split game client",
  "issueTitle": "Roadmap: split the game client into SpartanGraphics, SpartanUI and MyGameClient",
  "function": "The game client is one JVM program that holds a UI toolkit, an OpenGL renderer, windowing and input, networking, audio and the game's own logic together, so no other game can reuse any of it and none of it can run on Android or the web. A written plan splits it into a graphics library (SpartanGraphics), a UI library (SpartanUI) and the game client itself (MyGameClient), but no issue holds that split as a whole: #1 covers the SpartanGraphics part, and the plan's SpartanUI and game client parts have no issues yet. This work makes one roadmap of it: which open issues it takes in, what is still to be filed and in which repository, and what waits for what, work needed from elsewhere included: SpartanLaboratories/GeneralTools#7, which the basic types wait for, and SpartanLabsGaming/MyGameTools#132, which later replaces the client's own networking. It plans only and changes no code; each part is planned and built under its own issue, in its own repository.",
  "status": "planned",
  "sized": "2026-12-25T17:28:03Z",
  "parent": null,
  "fixOf": null,
  "branch": null,
  "baseline": {
    "ref": "main",
    "sha": "209dc49920a5a882db759196a5d532f5b7ae4655",
    "date": "2026-12-24"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "spartangraphics",
      "name": "SpartanGraphics",
      "status": "built",
      "board": "docs/dashboards/index.html"
    }
  ],
  "wip": {
    "step": "architecture",
    "since": "2026-12-25T21:18:39Z",
    "updated": "2026-12-25T21:18:39Z",
    "detail": "The design is approved as proposed: nineteen units in eight repositories, with SpartanGraphics 0.1.0 waiting for C1 and SpartanUI 0.1.0 waiting for C2.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [
      "considered"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "What is filed on GitHub now for the SpartanUI and game client parts?",
        "options": [
          "One tracking issue for each part, its stages filed once it has its own design",
          "Eleven stage issues now, with no tracking issue over them",
          "Both tracking issues, and the eleven stage issues under them now"
        ],
        "answer": "One tracking issue for each part; its stages are filed once that part has its own design.",
        "asked": "2026-12-25T18:02:59Z",
        "answered": "2026-12-25T18:33:11Z"
      },
      {
        "text": "Which GameTools release moves to GeneralTools 3?",
        "options": [
          "A major release of its own, as soon as GeneralTools 3.0.0 is out",
          "Inside the planned 6.0.0, after the last 5.x release",
          "6.0.0 brought forward with only GeneralTools 3, the new wire format and the client session"
        ],
        "answer": "A major release of its own, as soon as GeneralTools 3.0.0 is out.",
        "asked": "2026-12-25T18:02:59Z",
        "answered": "2026-12-25T18:33:11Z"
      },
      {
        "text": "Does GeneralTools 3.0.0 wait for its build to move onto the build framework?",
        "options": [
          "No",
          "Yes",
          "Only for the shared marker"
        ],
        "answer": "Yes: its build moves onto the build framework first.",
        "asked": "2026-12-25T18:02:59Z",
        "answered": "2026-12-25T18:33:11Z"
      },
      {
        "text": "Does SpartanGraphics 0.1.0 wait until the game client has run on it?",
        "options": [
          "No, it follows #4 to #8",
          "It waits for C1, the client drawing the game world",
          "It waits for the whole restored client, C1 to C4"
        ],
        "answer": "It waits for C1, the client drawing the game world.",
        "asked": "2026-12-25T18:02:59Z",
        "answered": "2026-12-25T18:33:11Z"
      },
      {
        "text": "Does the roadmap also hold the game server's move to the new wire format?",
        "options": [
          "Yes, one new MyGameServer issue",
          "No, it is a named follow-up",
          "No, and the client's switch stays out too"
        ],
        "answer": "Yes, as one new MyGameServer issue.",
        "asked": "2026-12-25T18:02:59Z",
        "answered": "2026-12-25T18:33:11Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [
      {
        "text": "Whether GameTools' release with the new wire format waits for the combat package",
        "raised": "plan-stage report",
        "ref": "architecture.md#12-considerations",
        "shownOpen": "2026-12-25T20:58:13Z"
      },
      {
        "text": "Whether SpartanUI's first release waits until the game client's interface runs on it",
        "raised": "plan-stage report",
        "ref": "architecture.md#12-considerations",
        "shownOpen": "2026-12-25T20:58:13Z"
      },
      {
        "text": "Where the game client moves to the released libraries: a unit of its own, its last stage, or a follow-up",
        "raised": "plan-stage report",
        "ref": "architecture.md#12-considerations",
        "shownOpen": "2026-12-25T20:58:13Z"
      }
    ],
    "event": {
      "name": "architecture-signed-off",
      "at": "2026-12-25T21:18:39Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T17:28:03Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T17:28:03Z",
          "ended": "2026-12-25T18:02:59Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T17:28:03Z"
          },
          "detail": "One roadmap for the whole split of the game client, across the repositories it touches: which open issues it takes in, what is still to be filed, and what waits for what.",
          "interview": [
            {
              "text": "What is filed on GitHub now for the SpartanUI and game client parts?",
              "options": [
                "One tracking issue for each part, its stages filed once it has its own design",
                "Eleven stage issues now, with no tracking issue over them",
                "Both tracking issues, and the eleven stage issues under them now"
              ],
              "answer": "One tracking issue for each part; its stages are filed once that part has its own design.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Which GameTools release moves to GeneralTools 3?",
              "options": [
                "A major release of its own, as soon as GeneralTools 3.0.0 is out",
                "Inside the planned 6.0.0, after the last 5.x release",
                "6.0.0 brought forward with only GeneralTools 3, the new wire format and the client session"
              ],
              "answer": "A major release of its own, as soon as GeneralTools 3.0.0 is out.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does GeneralTools 3.0.0 wait for its build to move onto the build framework?",
              "options": [
                "No",
                "Yes",
                "Only for the shared marker"
              ],
              "answer": "Yes: its build moves onto the build framework first.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does SpartanGraphics 0.1.0 wait until the game client has run on it?",
              "options": [
                "No, it follows #4 to #8",
                "It waits for C1, the client drawing the game world",
                "It waits for the whole restored client, C1 to C4"
              ],
              "answer": "It waits for C1, the client drawing the game world.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does the roadmap also hold the game server's move to the new wire format?",
              "options": [
                "Yes, one new MyGameServer issue",
                "No, it is a named follow-up",
                "No, and the client's switch stays out too"
              ],
              "answer": "Yes, as one new MyGameServer issue.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T18:33:11Z",
          "ended": "2026-12-25T18:40:51Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T18:33:11Z"
          },
          "detail": "One tracking issue each for SpartanUI and the game client, their stages filed once each has its own design; GameTools moves to GeneralTools 3 in a major release of its own; GeneralTools 3.0.0 waits for its build's move onto the build framework; SpartanGraphics 0.1.0 waits for C1, the client drawing the game world; the game server's move to the new wire format is part of the roadmap.",
          "interview": [
            {
              "text": "What is filed on GitHub now for the SpartanUI and game client parts?",
              "options": [
                "One tracking issue for each part, its stages filed once it has its own design",
                "Eleven stage issues now, with no tracking issue over them",
                "Both tracking issues, and the eleven stage issues under them now"
              ],
              "answer": "One tracking issue for each part; its stages are filed once that part has its own design.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Which GameTools release moves to GeneralTools 3?",
              "options": [
                "A major release of its own, as soon as GeneralTools 3.0.0 is out",
                "Inside the planned 6.0.0, after the last 5.x release",
                "6.0.0 brought forward with only GeneralTools 3, the new wire format and the client session"
              ],
              "answer": "A major release of its own, as soon as GeneralTools 3.0.0 is out.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does GeneralTools 3.0.0 wait for its build to move onto the build framework?",
              "options": [
                "No",
                "Yes",
                "Only for the shared marker"
              ],
              "answer": "Yes: its build moves onto the build framework first.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does SpartanGraphics 0.1.0 wait until the game client has run on it?",
              "options": [
                "No, it follows #4 to #8",
                "It waits for C1, the client drawing the game world",
                "It waits for the whole restored client, C1 to C4"
              ],
              "answer": "It waits for C1, the client drawing the game world.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            },
            {
              "text": "Does the roadmap also hold the game server's move to the new wire format?",
              "options": [
                "Yes, one new MyGameServer issue",
                "No, it is a named follow-up",
                "No, and the client's switch stays out too"
              ],
              "answer": "Yes, as one new MyGameServer issue.",
              "asked": "2026-12-25T18:02:59Z",
              "answered": "2026-12-25T18:33:11Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-25T18:40:51Z",
          "ended": "2026-12-25T19:31:27Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-25T19:06:56Z"
          },
          "detail": "Research: verifying 4 findings.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-25T18:40:51Z",
              "research": "2026-12-25T18:46:16Z",
              "verification": "2026-12-25T19:06:56Z",
              "complete": "2026-12-25T19:31:27Z"
            }
          },
          "questions": [
            {
              "question": "building-against-unreleased-libraries",
              "rows": [],
              "findings": "research/building-against-unreleased-libraries.md",
              "state": "complete",
              "started": "2026-12-25T18:46:16Z",
              "returned": "2026-12-25T19:04:11Z"
            },
            {
              "question": "generaltools-build-move",
              "rows": [],
              "findings": "research/generaltools-build-move.md",
              "state": "complete",
              "started": "2026-12-25T18:46:16Z",
              "returned": "2026-12-25T19:04:11Z"
            },
            {
              "question": "gametools-releases",
              "rows": [],
              "findings": "research/gametools-releases.md",
              "state": "complete",
              "started": "2026-12-25T18:46:16Z",
              "returned": "2026-12-25T19:04:11Z"
            },
            {
              "question": "stage-needs",
              "rows": [],
              "findings": "research/stage-needs.md",
              "state": "complete",
              "started": "2026-12-25T18:46:16Z",
              "returned": "2026-12-25T19:04:11Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-12-25T19:31:27Z",
          "ended": "2026-12-25T21:00:28Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T20:58:13Z"
          },
          "detail": "The check took one settled point out of the considerations, placed GameTools' two POM defects and the openness review it still owes, and added two texts and one link the draft had missed. The order runs through without a standstill, one unit at a time or side by side.",
          "open": [
            {
              "text": "Whether GameTools' release with the new wire format waits for the combat package",
              "raised": "plan-stage report",
              "ref": "architecture.md#12-considerations",
              "shownOpen": "2026-12-25T20:58:13Z"
            },
            {
              "text": "Whether SpartanUI's first release waits until the game client's interface runs on it",
              "raised": "plan-stage report",
              "ref": "architecture.md#12-considerations",
              "shownOpen": "2026-12-25T20:58:13Z"
            },
            {
              "text": "Where the game client moves to the released libraries: a unit of its own, its last stage, or a follow-up",
              "raised": "plan-stage report",
              "ref": "architecture.md#12-considerations",
              "shownOpen": "2026-12-25T20:58:13Z"
            }
          ],
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T19:31:27Z",
                "finished": "2026-12-25T20:34:24Z",
                "report": "The draft orders nineteen units in eight repositories, marks every need as met by a landing or by a published version, and holds both libraries' first releases until the client has used them."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T20:34:24Z",
                "finished": "2026-12-25T20:58:13Z",
                "report": "The check took one settled point out of the considerations, placed GameTools' two POM defects and the openness review it still owes, and added two texts and one link the draft had missed. The order runs through without a standstill, one unit at a time or side by side.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-25T20:58:13Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Does GameTools' release with the new wire format wait for the combat package?",
              "options": [
                "No, the combat package takes a later major release",
                "Yes, it joins that release"
              ],
              "answer": null,
              "asked": "2026-12-25T21:00:28Z",
              "answered": "2026-12-25T21:18:39Z"
            },
            {
              "text": "Does SpartanUI 0.1.0 wait until the game client's interface runs on it?",
              "options": [
                "Yes, it waits for C2",
                "No, it is released on its tests alone"
              ],
              "answer": null,
              "asked": "2026-12-25T21:00:28Z",
              "answered": "2026-12-25T21:18:39Z"
            },
            {
              "text": "Where does the game client move to the released libraries?",
              "options": [
                "A unit of its own in the roadmap",
                "Inside C5, its last stage",
                "A follow-up outside the roadmap"
              ],
              "answer": null,
              "asked": "2026-12-25T21:00:28Z",
              "answered": "2026-12-25T21:18:39Z"
            }
          ]
        }
      ]
    },
    "next": null,
    "qa": [],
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
        "since": "2026-12-25T18:02:59Z",
        "ended": "2026-12-25T18:33:11Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-25T21:00:28Z",
        "ended": "2026-12-25T21:18:39Z",
        "by": "halted"
      }
    ],
    "architecture": {
      "stages": [
        {
          "id": "write",
          "state": "done",
          "started": "2026-12-25T19:31:27Z",
          "finished": "2026-12-25T20:34:24Z",
          "report": "The draft orders nineteen units in eight repositories, marks every need as met by a landing or by a published version, and holds both libraries' first releases until the client has used them."
        },
        {
          "id": "check",
          "state": "done",
          "started": "2026-12-25T20:34:24Z",
          "finished": "2026-12-25T20:58:13Z",
          "report": "The check took one settled point out of the considerations, placed GameTools' two POM defects and the openness review it still owes, and added two texts and one link the draft had missed. The order runs through without a standstill, one unit at a time or side by side.",
          "result": "accepted"
        },
        {
          "id": "report",
          "state": "done",
          "started": "2026-12-25T20:58:13Z",
          "finished": "2026-12-25T21:18:39Z",
          "report": "The design is approved as proposed: nineteen units in eight repositories, with SpartanGraphics 0.1.0 waiting for C1 and SpartanUI 0.1.0 waiting for C2."
        },
        {
          "id": "consequences",
          "state": "current",
          "started": "2026-12-25T21:18:39Z"
        }
      ]
    },
    "asked": [
      {
        "step": "architecture",
        "text": "Does GameTools' release with the new wire format wait for the combat package?",
        "options": [
          "No, the combat package takes a later major release",
          "Yes, it joins that release"
        ],
        "answer": null,
        "asked": "2026-12-25T21:00:28Z",
        "answered": "2026-12-25T21:18:39Z"
      },
      {
        "step": "architecture",
        "text": "Does SpartanUI 0.1.0 wait until the game client's interface runs on it?",
        "options": [
          "Yes, it waits for C2",
          "No, it is released on its tests alone"
        ],
        "answer": null,
        "asked": "2026-12-25T21:00:28Z",
        "answered": "2026-12-25T21:18:39Z"
      },
      {
        "step": "architecture",
        "text": "Where does the game client move to the released libraries?",
        "options": [
          "A unit of its own in the roadmap",
          "Inside C5, its last stage",
          "A follow-up outside the roadmap"
        ],
        "answer": null,
        "asked": "2026-12-25T21:00:28Z",
        "answered": "2026-12-25T21:18:39Z"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-25",
      "ref": "research/README.md",
      "note": "four questions, each with its findings file; 58 claims about outside sources checked at their source: 56 hold, one is unclear and one fails, and no recommendation rests on those two"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (Answers to five questions about what the roadmap holds and what its releases wait for)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research started: `building-against-unreleased-libraries`, `generaltools-build-move`, `gametools-releases`, `stage-needs`"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research returned: `stage-needs`",
      "ref": "research/stage-needs.md"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research returned: `generaltools-build-move`",
      "ref": "research/generaltools-build-move.md"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research returned: `gametools-releases`",
      "ref": "research/gametools-releases.md"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research returned: `building-against-unreleased-libraries`",
      "ref": "research/building-against-unreleased-libraries.md"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Verification started: 4 findings"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The draft orders nineteen units in eight repositories, marks every need as met by a landing or by a published version, and holds both libraries' first releases until the client has used them."
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The check took one settled point out of the considerations, placed GameTools' two POM defects and the openness review it still owes, and added two texts and one link the draft had missed. The order runs through without a standstill, one unit at a time or side by side."
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (Answers to the design's three open choices)"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-25",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    }
  ],
  "rows": [],
  "impact": null,
  "tests": null,
  "roadmap": null,
  "followUps": [],
  "documents": [
    {
      "label": "Issue #22",
      "path": "https://github.com/SpartanLaboratories/SpartanGraphics/issues/22",
      "note": "the request: one roadmap that holds the whole split"
    },
    {
      "label": "Split plan",
      "path": "../spartan-libraries-split.md",
      "note": "the target architecture and the three phases: SpartanGraphics, SpartanUI and the game client; the research lists which of its statements no longer hold"
    },
    {
      "label": "SpartanGraphics roadmap",
      "path": "../../roadmap/vision-and-roadmap.md",
      "note": "this repository's own phases, which extend the split plan"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the four questions, the verification and the summary: what each SpartanUI and client stage needs, and the order of the releases they wait for"
    },
    {
      "label": "Findings: building before the first releases",
      "path": "research/building-against-unreleased-libraries.md",
      "note": "how SpartanUI and the game client build against libraries that have no release yet"
    },
    {
      "label": "Findings: GeneralTools' build move",
      "path": "research/generaltools-build-move.md",
      "note": "where the move onto the build framework stands inside GeneralTools `3.0.0`, and what it takes over"
    },
    {
      "label": "Findings: GameTools' releases",
      "path": "research/gametools-releases.md",
      "note": "what GameTools' next two major releases hold, and what the game client and server need of each"
    },
    {
      "label": "Findings: what each stage needs",
      "path": "research/stage-needs.md",
      "note": "the needs of every SpartanUI and client stage, each met by a landing or only by a published version"
    }
  ],
  "notes": {},
  "spans": "repositories",
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "spartangraphics": "../../dashboards/index.html"
    }
  }
}
);
