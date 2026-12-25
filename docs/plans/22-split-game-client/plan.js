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
  "branch": "docs/issue-22-split-game-client",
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
    },
    {
      "slug": "another-repository",
      "name": "Another repository",
      "slot": 0,
      "top": "Another repository",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-25T22:04:37Z",
    "updated": "2026-12-25T22:27:17Z",
    "detail": "Document: 3 of 3 stages done; every stage done.",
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
      "built"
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
        "shownOpen": "2026-12-25T20:58:13Z",
        "resolved": "2026-12-25T21:18:39Z"
      },
      {
        "text": "Whether SpartanUI's first release waits until the game client's interface runs on it",
        "raised": "plan-stage report",
        "ref": "architecture.md#12-considerations",
        "shownOpen": "2026-12-25T20:58:13Z",
        "resolved": "2026-12-25T21:18:39Z"
      },
      {
        "text": "Where the game client moves to the released libraries: a unit of its own, its last stage, or a follow-up",
        "raised": "plan-stage report",
        "ref": "architecture.md#12-considerations",
        "shownOpen": "2026-12-25T20:58:13Z",
        "resolved": "2026-12-25T21:18:39Z"
      }
    ],
    "event": {
      "name": "document",
      "at": "2026-12-25T22:27:17Z",
      "note": "3 of 3 stages done"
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
              "answer": "No, the combat package takes a later major release.",
              "asked": "2026-12-25T21:00:28Z",
              "answered": "2026-12-25T21:18:39Z"
            },
            {
              "text": "Does SpartanUI 0.1.0 wait until the game client's interface runs on it?",
              "options": [
                "Yes, it waits for C2",
                "No, it is released on its tests alone"
              ],
              "answer": "Yes, it waits for C2.",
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
              "answer": "A unit of its own in the roadmap.",
              "asked": "2026-12-25T21:00:28Z",
              "answered": "2026-12-25T21:18:39Z"
            }
          ]
        },
        {
          "since": "2026-12-25T21:18:39Z",
          "ended": "2026-12-25T22:04:37Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-25T21:18:39Z"
          },
          "detail": "The design is approved as proposed: nineteen units in eight repositories, with SpartanGraphics 0.1.0 waiting for C1 and SpartanUI 0.1.0 waiting for C2.",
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
                "state": "done",
                "started": "2026-12-25T20:58:13Z",
                "finished": "2026-12-25T21:18:39Z",
                "report": "The design is approved as proposed: nineteen units in eight repositories, with SpartanGraphics 0.1.0 waiting for C1 and SpartanUI 0.1.0 waiting for C2."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T21:18:39Z",
                "finished": "2026-12-25T22:04:37Z",
                "report": "The follow-ups are written down: what stays outside the nineteen units, and what each of the other roadmaps has to take in."
              }
            ]
          }
        }
      ]
    },
    "next": "release-process",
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
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "Does GameTools' release with the new wire format wait for the combat package?",
        "options": [
          "No, the combat package takes a later major release",
          "Yes, it joins that release"
        ],
        "answer": "No, the combat package takes a later major release.",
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
        "answer": "Yes, it waits for C2.",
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
        "answer": "A unit of its own in the roadmap.",
        "asked": "2026-12-25T21:00:28Z",
        "answered": "2026-12-25T21:18:39Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "The plan documents are final",
          "state": "done",
          "started": "2026-12-25T22:14:35Z",
          "finished": "2026-12-25T22:20:45Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T22:22:08Z",
          "finished": "2026-12-25T22:25:15Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T22:25:15Z",
          "finished": "2026-12-25T22:27:17Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-25",
      "ref": "research/README.md",
      "note": "four questions, each with its findings file; 58 claims about outside sources checked at their source: 56 hold, one is unclear and one fails, and no recommendation rests on those two"
    },
    {
      "column": "considered",
      "label": "Alternatives weighed",
      "date": "2026-12-25",
      "ref": "architecture.md#9-alternatives-considered",
      "note": "the orders and scopes weighed for the nineteen units, with what would make a declined one win"
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-25",
      "ref": "architecture.md",
      "note": "what is decided for each of the nineteen units in eight repositories, with what defends it and what it risks; seven units have no issue yet"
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
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Open point resolved: Whether GameTools' release with the new wire format waits for the combat package",
      "ref": "architecture.md#9-alternatives-considered"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Open point resolved: Whether SpartanUI's first release waits until the game client's interface runs on it",
      "ref": "architecture.md#9-alternatives-considered"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Open point resolved: Where the game client moves to the released libraries: a unit of its own, its last stage, or a follow-up",
      "ref": "architecture.md#9-alternatives-considered"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Planning branch `docs/issue-22-split-game-client` confirmed"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: The plan documents are final current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 1 of 3 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "generaltools-3",
      "group": "GeneralTools 3.0.0",
      "name": "GeneralTools `3.0.0`, multiplatform, built on the framework",
      "system": "another-repository",
      "where": "GeneralTools · three modules on its branch for `3.0.0`",
      "unit": {
        "n": 1,
        "slug": "generaltools-3",
        "title": "Make GeneralTools Kotlin Multiplatform (Color and geometry usable from common code)",
        "issue": "SpartanLaboratories/GeneralTools#7",
        "prior": "in-progress",
        "blockedBy": [],
        "versions": "GeneralTools `3.0.0`, a major release of six components",
        "reading": {
          "status": "building",
          "step": "implementation",
          "board": null,
          "asOf": "2026-12-20",
          "created": "2026-10-07",
          "chain": {
            "landed": 4,
            "total": 8,
            "started": true
          }
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No released GeneralTools has a web target, so no shared code can take its basic types. `3.0.0` is half built: four of the eight sub-issues have landed on its branch, on build conventions of its own, and the build's move onto the framework stands outside it, with no link to it.",
        "evidence": [
          "`architecture.md:105` — `master` is one JVM module, published as 2.2.0; four of the eight sub-issues have landed on the branch that builds `3.0.0`",
          "`architecture.md:125` — SpartanLaboratories/GeneralTools#41, the build's move, has no parent",
          "`architecture.md:534` — no released GeneralTools has a web target"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "split-then-move",
          "name": "The module split first, then the build's move onto the framework, the review and the release",
          "verdict": "accepted",
          "summary": "SpartanLaboratories/GeneralTools#21 is cut down to the module layout and needs nothing that is missing today. SpartanLaboratories/GeneralTools#41 joins `3.0.0` as a sub-issue and brings the Java floor and the root POM. The unit itself has no need; its sub-issues carry them.",
          "source": "architecture.md §7.2",
          "link": "architecture.md#72-generaltools-design-of-300"
        },
        {
          "id": "own-conventions-first",
          "name": "`3.0.0` on GeneralTools' own conventions first, its build moved afterwards",
          "verdict": "declined",
          "why": "It builds the Java floor, the POM rewrite and the API jars by hand just before the plugin that brings them, and the later move raises the compilers a consumer needs in a second major release.",
          "wins": "If `3.0.0` cannot wait for the framework's multiplatform plugin, or if a consumer has to stay on Kotlin 2.1.20, or on a 2.4 compiler for the web, when it comes out.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "floor-split-move",
          "name": "The remaining work as GeneralTools' design orders it: the Java floor, the module split, then the move",
          "verdict": "declined",
          "why": "The floor and the root POM's rewrite are built by hand just before the plugins that bring them.",
          "wins": "Nowhere, once `3.0.0` is released from the framework's build.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "move-before-split",
          "name": "The move before the module split",
          "verdict": "declined",
          "why": "Nothing is written twice, but nothing of GeneralTools could start until three units of the framework are released.",
          "wins": "If units 4, 5 and 7 are released before the module split starts.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "after-kotlinbottools",
          "name": "The release after KotlinBottools' move, the first library on the framework's roadmap",
          "verdict": "declined",
          "why": "`3.0.0` would not be the first upload through the publishing plugin, but SpartanLaboratories/KotlinBottools#89 and what it waits for join the path of every unit here.",
          "wins": "If that move lands first anyway.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "in-progress",
        "summary": "SpartanLaboratories/GeneralTools#7's run has started; it is not merged yet."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "GeneralTools 3.0.0 is released from a build on the build framework.",
            "ref": "architecture.md#72-generaltools-design-of-300",
            "excerpt": {
              "ref": "architecture.md#72-generaltools-design-of-300",
              "heading": "7.2 GeneralTools' design of 3.0.0",
              "paragraph": "[The design][gt-design] is in force on the integration branch. The order of its remaining work changes, and with it these sections. Revising them there is the first step of [#21][gt21]'s own work, since its plan is cut from them.",
              "hash": "8a379ce56b12"
            }
          },
          {
            "text": "The build's move, SpartanLaboratories/GeneralTools#41, becomes one of its sub-issues, after the module split.",
            "ref": "architecture.md#103-the-needs-below-the-units",
            "excerpt": {
              "ref": "architecture.md#103-the-needs-below-the-units",
              "heading": "10.3 The needs below the units",
              "paragraph": "Unit 15's design states the order of #124 and the module, its review and how its branch reaches `master`.",
              "hash": "8bc166e39f01"
            }
          }
        ],
        "defense": "One library's major release, built on its own branch. The module split needs nothing that is missing today, so it runs beside the framework's work, and its three modules are a real case for the design of the framework's plugin. Raising the compilers a consumer needs in the same release cuts off no known consumer.",
        "risks": [
          "It may be the first upload through the framework's publishing plugin: six components, in a release that cannot be taken back. The release is rehearsed and its components are counted before the landing. No rehearsal reaches the upload itself.",
          "Whether GeneralTools' way of signing works through the publishing plugin is not established."
        ],
        "source": "architecture.md §10.1, unit 1",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "release-process",
      "group": "The framework and the release process",
      "name": "The release process recognises the publishing plugin's modules",
      "system": "another-repository",
      "where": "SpartanLaboratories/.github · the organization's release process",
      "unit": {
        "n": 2,
        "slug": "release-process",
        "title": "The release process recognises a module the publishing plugin publishes",
        "issue": "SpartanLaboratories/.github#36",
        "blockedBy": [],
        "prior": "open",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The release process finds a published module by its `coordinates(...)` call, which a module on the framework's publishing plugin does not have. A library that moves onto the framework is not recognised as published.",
        "evidence": [
          "`architecture.md:107` — the release process looks for `coordinates(...)`, as SpartanLaboratories/.github#36 records"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "recognise-plugin-modules",
          "name": "The release process recognises a module the publishing plugin publishes",
          "verdict": "accepted",
          "summary": "The issue stands as it is. GeneralTools' move and unit 9 need it, by landing.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.github#36; its run has not started. It starts first."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The release process recognises a module on the framework's publishing plugin before the first of the three libraries moves onto it.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          }
        ],
        "defense": "The organization's release process, in one issue that stands as it is. Nothing holds it back, and GeneralTools' move and SpartanGraphics' move both need it by landing. Its plan starts from the rehearsed release of pull request SpartanLaboratories/.github#38 once that has landed.",
        "risks": [],
        "source": "architecture.md §10.1, unit 2",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "own-release-guard",
      "group": "The framework and the release process",
      "name": "The framework's own release guard",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · its own build",
      "unit": {
        "n": 3,
        "slug": "own-release-guard",
        "title": "The framework's own build does not refuse a release of one module beside an upload of another",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#57",
        "blockedBy": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-23"
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "The framework's own build does not refuse a release of one module beside an upload of another. SpartanLaboratories/SpartanLabsBuildFramework#20 releases the markers alone, which is such a release.",
        "evidence": [
          "`architecture.md:612` — the scope of SpartanLaboratories/SpartanLabsBuildFramework#57: the build refuses such a release",
          "`architecture.md:379` — the release guard comes before the markers are released alone"
        ],
        "source": "architecture.md §10.1",
        "link": "architecture.md#101-the-units-in-order"
      },
      "options": [
        {
          "id": "guard-first",
          "name": "The framework's build refuses a release of one module beside an upload of another",
          "verdict": "accepted",
          "summary": "The issue stands as it is. It is a unit here because unit 5 comes after it.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-the-build-frameworks-roadmap"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#57; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework's release guard lands before its markers are released alone.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "4c6637d65530"
            }
          }
        ],
        "defense": "The framework's own build, in one issue that stands as it is. It is a unit here because unit 5, which releases the markers alone, comes after it. The order is the framework's roadmap's own.",
        "risks": [],
        "source": "architecture.md §10.1, unit 3",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "kotlin-consumer-floor",
      "group": "The framework and the release process",
      "name": "The Kotlin a library promises its consumers",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a setting and a published-output check",
      "unit": {
        "n": 4,
        "slug": "kotlin-consumer-floor",
        "title": "The Kotlin a library promises its consumers",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#68",
        "blockedBy": [],
        "versions": "the framework line, a feature release",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework has no setting for the oldest Kotlin a library promises its consumers, and no check that holds it. SpartanGraphics and GeneralTools each hold a floor of 2.2.0, while the framework's language version defaults to 2.5.",
        "evidence": [
          "`architecture.md:106` — the framework's defaults: `javaFloor` 11 and `kotlinLanguageVersion` \"2.5\"",
          "`architecture.md:103` — SpartanGraphics: Kotlin 2.4.21 with a consumer floor of 2.2.0",
          "`architecture.md:105` — GeneralTools: Kotlin 2.4.21 with a floor of 2.2.0"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "floor-setting",
          "name": "A setting for the Kotlin a library promises, and a check that holds it",
          "verdict": "accepted",
          "summary": "The issue stands as it is. GeneralTools' move and unit 9 need its published version.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#68; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The setting for the Kotlin a library promises its consumers is released before the multiplatform plugin is built.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "4c6637d65530"
            }
          }
        ],
        "defense": "One setting and its check. The framework's roadmap orders it before the multiplatform plugin, which is designed with it in place. Unset, a library publishes what it does today, so its release asks nothing of a consumer.",
        "risks": [
          "SpartanGraphics holds a floor of 2.2, which Kotlin 2.5.0 already deprecates."
        ],
        "source": "architecture.md §10.1, unit 4",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "markers-web-targets",
      "group": "The framework and the release process",
      "name": "The markers for `js` and `wasmJs`",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · `markers-core`, on its own version line",
      "unit": {
        "n": 5,
        "slug": "markers-web-targets",
        "title": "JavaScript and Wasm targets for the markers",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#20",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/SpartanLabsBuildFramework#57"
        ],
        "versions": "the markers line alone, a feature release",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "`markers-core` has one target, the JVM. Shared code that also compiles for `js` or `wasmJs`, as GeneralTools' and `graphics-core`'s does, cannot take the organization's `@SupportedExtension` marker from it.",
        "evidence": [
          "`architecture.md:106` — `markers-core` with one target, the JVM",
          "`architecture.md:522` — from G2 on the marker is on `js`, so a seam in shared code carries it from the first code"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "web-targets",
          "name": "`markers-core` for `js` and `wasmJs`, after the release guard",
          "verdict": "accepted",
          "summary": "The issue stands as it is. That it comes after unit 3 is an order and no need. GeneralTools' move needs its published version.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#20; its run has not started. It starts once SpartanLaboratories/SpartanLabsBuildFramework#57 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "markers-core is released for js and wasmJs before GeneralTools' build moves.",
            "ref": "architecture.md#103-the-needs-below-the-units",
            "excerpt": {
              "ref": "architecture.md#103-the-needs-below-the-units",
              "heading": "10.3 The needs below the units",
              "paragraph": "Unit 15's design states the order of #124 and the module, its review and how its branch reaches `master`.",
              "hash": "8bc166e39f01"
            }
          }
        ],
        "defense": "New targets for one module, in a feature release of the markers' own version line. With them the marker is on `js` from G2 on, so a seam in shared code carries it from the first code.",
        "risks": [
          "The new targets ask a consumer for Kotlin 2.5 or later."
        ],
        "source": "architecture.md §10.1, unit 5",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "gradle-version",
      "group": "The framework and the release process",
      "name": "The Gradle the framework is tested on",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · the one tested Gradle",
      "unit": {
        "n": 6,
        "slug": "gradle-version",
        "title": "The Gradle the framework is built and tested on",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#70",
        "blockedBy": [],
        "versions": "none, where no published module changes",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "The framework is built and tested on Gradle 9.7.1 alone, and SpartanGraphics' wrapper, 9.9.4, is past it. A composite build runs every included build on the including build's Gradle, so the client's wrapper meets the same limit.",
        "evidence": [
          "`architecture.md:143` — tested on Gradle 9.7.1 alone; an included build runs on the including build's Gradle",
          "`architecture.md:103` — SpartanGraphics' wrapper is at Gradle 9.9.4"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "move-tested-gradle",
          "name": "The one Gradle the framework is tested on moves to SpartanGraphics' or past it",
          "verdict": "accepted",
          "summary": "The issue stands as it is. Units 9 and 12 need it, by landing.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#70; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The framework's Gradle moves to SpartanGraphics' or past it before SpartanGraphics and the game client take it.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A number is a unit of section 10.1. Needs that another arrow already implies are left out.",
              "hash": "92844b753478"
            }
          }
        ],
        "defense": "The framework's own build. SpartanGraphics' wrapper is past the Gradle the framework is tested on, and the client's Gradle runs the framework's plugins once it includes a library built on them.",
        "risks": [
          "It may wait for a Kotlin release. Units 9 and 12, and every stage behind them, would then wait for that Kotlin too.",
          "If it changes a published module and lands after unit 7, unit 9 waits for the framework version that carries the change (assumption A6)."
        ],
        "source": "architecture.md §10.1, unit 6",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "multiplatform-library-plugin",
      "group": "The framework and the release process",
      "name": "The multiplatform library plugin",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a new plugin and the publishing plugin",
      "unit": {
        "n": 7,
        "slug": "multiplatform-library-plugin",
        "title": "The multiplatform library plugin",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#15",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/SpartanLabsBuildFramework#68"
        ],
        "versions": "the framework line, a feature release",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The framework builds Kotlin/JVM modules only. GeneralTools, SpartanGraphics and SpartanUI's planned `ui-core` are multiplatform, and SpartanLaboratories/SpartanLabsBuildFramework#15 has no design and does not say what each of the three needs of the plugin.",
        "evidence": [
          "`architecture.md:106` — it covers Kotlin/JVM modules only",
          "`architecture.md:410` — what the plugin is asked for, by library",
          "`architecture.md:794` — no design yet, and most of the roadmap waits for it"
        ],
        "source": "architecture.md §7.1",
        "link": "architecture.md#71-the-build-frameworks-roadmap"
      },
      "options": [
        {
          "id": "plugin-for-three-libraries",
          "name": "The plugin and the publishing plugin's multiplatform module, designed for what the three libraries need",
          "verdict": "accepted",
          "summary": "The issue's text is amended with those needs, and its design says for each whether the plugin gives it or the library keeps it. That it comes after unit 4 is an order and no need.",
          "source": "architecture.md §7.1",
          "link": "architecture.md#71-the-build-frameworks-roadmap"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#15; its run has not started. It starts once SpartanLaboratories/SpartanLabsBuildFramework#68 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plugin's design answers each thing GeneralTools, SpartanGraphics and SpartanUI need of it.",
            "ref": "architecture.md#71-the-build-frameworks-roadmap",
            "excerpt": {
              "ref": "architecture.md#71-the-build-frameworks-roadmap",
              "heading": "7.1 The build framework's roadmap",
              "paragraph": "[The framework's roadmap][bf-roadmap] ([#65][bf65]) orders the framework's open issues and each library's move.",
              "hash": "4c6637d65530"
            }
          }
        ],
        "defense": "One plugin and the publishing plugin's support for it, designed for three libraries at once. GeneralTools' move, SpartanGraphics' move and SpartanUI's first build each take it from Maven Central, so each waits for its published version.",
        "risks": [
          "It has no design, and most of the roadmap waits for it. GeneralTools' module split, units 2 to 6, 12 and 16, and the design of #1 can go ahead of it.",
          "What it does not give is built in the library's own move, or becomes a further unit of the framework ahead of that move (assumption A3)."
        ],
        "source": "architecture.md §10.1, unit 7",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "gametools-on-generaltools-3",
      "group": "GameTools",
      "name": "GameTools on GeneralTools 3: release `6.0.0`",
      "system": "another-repository",
      "where": "MyGameTools · its four modules",
      "unit": {
        "n": 8,
        "slug": "gametools-on-generaltools-3",
        "blockedBy": [
          "SpartanLaboratories/GeneralTools#7"
        ],
        "needs": [
          {
            "from": "SpartanLaboratories/GeneralTools#7",
            "artifact": "io.github.spartanlaboratories:GeneralTools-core"
          }
        ],
        "versions": "`gametools` `6.0.0`, a major release"
      },
      "gap": {
        "kind": "debt",
        "summary": "No published `gametools` runs beside GeneralTools `3.0.0`, which SpartanGraphics shows from G2 on, so the client could not take both. GameTools exposes GeneralTools 2.2.0, and its `master` already breaks the published 5.1.0. No issue holds the move.",
        "evidence": [
          "`architecture.md:108` — `api` on `GeneralTools:2.2.0`; `master` already breaks the published 5.1.0",
          "`architecture.md:364` — no published `gametools` runs beside GeneralTools `3.0.0`",
          "`architecture.md:781` — the issue is new"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "own-major",
          "name": "A major release of its own, `6.0.0`, as soon as GeneralTools `3.0.0` is out",
          "verdict": "accepted",
          "summary": "It also takes `markers-core` in place of its own copy of the marker, everything `master` holds beyond 5.1.0, and the two defects of its POMs, SpartanLabsGaming/MyGameTools#153 and SpartanLabsGaming/MyGameTools#157.",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-gametools-roadmap-and-milestones"
        },
        {
          "id": "one-major-with-wire-format",
          "name": "One GameTools major for GeneralTools 3 and the wire format",
          "verdict": "declined",
          "why": "C1 would have to take the new format with it: port the client's networking to a transport it is about to drop, or wait for `GameClient` and a moved server.",
          "wins": "If the wire format's three parts are ready before G5 lands.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameTools`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "GameTools moves to GeneralTools 3 in a major release of its own, 6.0.0.",
            "ref": "architecture.md#73-gametools-roadmap-and-milestones",
            "excerpt": {
              "ref": "architecture.md#73-gametools-roadmap-and-milestones",
              "heading": "7.3 GameTools' roadmap and milestones",
              "paragraph": "",
              "hash": "b54f0733d662"
            }
          },
          {
            "text": "GameTools' copy of the marker is replaced in that release.",
            "ref": "architecture.md#73-gametools-roadmap-and-milestones",
            "excerpt": {
              "ref": "architecture.md#73-gametools-roadmap-and-milestones",
              "heading": "7.3 GameTools' roadmap and milestones",
              "paragraph": "",
              "hash": "b54f0733d662"
            }
          }
        ],
        "defense": "One major release of GameTools, ahead of its network change. From G2 on `graphics-core` shows GeneralTools 3 types, so C1 needs a `gametools` that runs beside them. The marker is replaced with it because GeneralTools `3.0.0` already raises the Kotlin a consumer needs, and no release holds the copy yet.",
        "risks": [
          "It releases all that `master` holds beyond the published 5.1.0, with seven breaks of its own. Its notes are written against the published jars, not the tag.",
          "That it resolves one GeneralTools is first shown here, since `WebTools` `2.0.0c` asks for `2.0.1`. If it does not, the unit excludes the older one from that dependency (assumption A7)."
        ],
        "source": "architecture.md §10.1, unit 8",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "move-spartangraphics",
      "group": "SpartanGraphics",
      "name": "SpartanGraphics' build on the framework, before G2",
      "system": "spartangraphics",
      "where": "the whole build: `build-logic` and the three modules",
      "unit": {
        "n": 9,
        "slug": "move-spartangraphics",
        "title": "Move the build onto the build framework",
        "issue": 20,
        "blockedBy": [
          "SpartanLaboratories/.github#36",
          "SpartanLaboratories/SpartanLabsBuildFramework#68",
          "SpartanLaboratories/SpartanLabsBuildFramework#70",
          "SpartanLaboratories/SpartanLabsBuildFramework#15"
        ],
        "needs": [
          {
            "from": "SpartanLaboratories/SpartanLabsBuildFramework#68",
            "artifact": "io.github.spartanlaboratories:build-base"
          },
          {
            "from": "SpartanLaboratories/SpartanLabsBuildFramework#15",
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          }
        ],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-12-25"
        },
        "dates": {
          "created": "2026-12-25",
          "landed": null
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "SpartanGraphics' compiler cannot read the basic types G2 brings. GeneralTools' web libraries are written by Kotlin 2.5.0, `graphics-core`'s shared code has a `js` target, and the build stands on conventions of its own with Kotlin 2.4.21, which refuses them.",
        "evidence": [
          "`architecture.md:103` — conventions of its own in `build-logic`; Kotlin 2.4.21",
          "`architecture.md:141` — a Kotlin 2.4 compiler refuses a web library written by Kotlin 2.5.0",
          "`architecture.md:357` — why the move comes before G2"
        ],
        "source": "architecture.md §6",
        "link": "architecture.md#6-interactions"
      },
      "options": [
        {
          "id": "before-g2",
          "name": "The whole build moves onto the framework before G2",
          "verdict": "accepted",
          "summary": "It brings Kotlin 2.5.0 while there are three modules to move. #20 is amended, and #4 becomes blocked by it.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "last-before-release",
          "name": "The move last before the release, as #20 has it",
          "verdict": "declined",
          "why": "G2 then needs Kotlin 2.5.0 by another route: raising the compiler alone inside G2 changes the same build twice, and the move has seven modules where it has three now.",
          "wins": "If GeneralTools' web libraries are written by Kotlin 2.4.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "gradle-as-published",
          "name": "The need of unit 6 as a published version",
          "verdict": "declined",
          "why": "Unit 6 can land without moving a version, and a unit held for a version that never comes stops with a question.",
          "wins": "If unit 6 changes a published module and lands after unit 7.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as #20; its run has not started. It is held for a published version."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanGraphics' build moves onto the framework before G2.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A number is a unit of section 10.1. Needs that another arrow already implies are left out.",
              "hash": "92844b753478"
            }
          }
        ],
        "defense": "One repository's build, moved while it has three modules and no Kotlin source. G2 brings GeneralTools' web libraries, which Kotlin 2.5.0 writes, and this unit brings the compiler that reads them. Nothing of SpartanGraphics is released, so nothing breaks.",
        "risks": [
          "`js` consumers need Kotlin 2.5 from this unit on, where the documents promise 2.4. Each document changes with the unit that changes the fact.",
          "The web libraries follow the compiler: a framework release that moves Kotlin moves what a `js` consumer needs. SpartanGraphics and SpartanUI move their framework version together while one is built against the other."
        ],
        "source": "architecture.md §10.1, unit 9",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "spartangraphics-0-1-0",
      "group": "SpartanGraphics",
      "name": "SpartanGraphics `0.1.0`: G2 to G7",
      "system": "spartangraphics",
      "where": "`graphics-core`, `graphics-desktop` and the library modules still to come",
      "unit": {
        "n": 10,
        "slug": "spartangraphics-0-1-0",
        "title": "Phase 1: SpartanGraphics (tracking)",
        "issue": 1,
        "blockedBy": [],
        "versions": "SpartanGraphics `0.1.0`, its first release, at #9",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-10-11"
        },
        "dates": {
          "created": "2026-10-11",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "SpartanGraphics has no library code. G1, the build, has landed with three modules and no Kotlin source; G2 to G7 are open as #4 to #9, #1 has no design, and nothing makes the release, #9, wait for an application that has drawn with it.",
        "evidence": [
          "`architecture.md:103` — three modules with no Kotlin source yet; G2 to G7 are #4 to #9",
          "`architecture.md:118` — #9 is blocked by #3 to #8 alone",
          "`architecture.md:619` — #1 has no design yet"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "release-after-c1",
          "name": "`0.1.0` once the client draws the game world on it (C1), with a stand-in link until C1 has an issue",
          "verdict": "accepted",
          "summary": "#9 becomes blocked by the client's tracking issue until C1 has an issue of its own. The unit itself has no need, so its design can start at once; its stages carry the needs.",
          "source": "architecture.md §1",
          "link": "architecture.md#1-requirements"
        },
        {
          "id": "release-after-g6",
          "name": "`0.1.0` as soon as G2 to G6 have landed, as the split plan has it",
          "verdict": "declined",
          "why": "The API would be frozen before any application has drawn with it.",
          "wins": "If `graphics-core`'s published contracts were all Experimental.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "no-stand-in",
          "name": "No link on #9 until C1 has an issue",
          "verdict": "declined",
          "why": "Worked side by side, G2 to G6 can land before the client's design has filed C1, and `0.1.0` would be released with nothing holding it.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as #1; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanGraphics 0.1.0 is released once the game client draws its world on it, which is C1.",
            "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
            "excerpt": {
              "ref": "architecture.md#104-what-changes-in-the-issues-that-exist",
              "heading": "10.4 What changes in the issues that exist",
              "paragraph": "Links added or removed:",
              "hash": "3a310c87095e"
            }
          }
        ],
        "defense": "A release cannot be taken back, and a break in what it published is a major release. C1 is the first application that draws with `graphics-desktop`, so what it finds can be done before the release. G5 does not wait for C1, which needs it: its own tests show it.",
        "risks": [
          "The link that holds #9 names the client's tracking issue until C1 has an issue. Left unmoved, `0.1.0` comes after C5: late, never early.",
          "It has no design yet, and SpartanUI's design rests on it. Nothing holds it back, so it is written first (assumption A4).",
          "If C1 needs `ui-core` too, `0.1.0` also waits for U1 to U4 (assumption A1)."
        ],
        "source": "architecture.md §10.1, unit 10",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "spartanui-0-1-0",
      "group": "SpartanUI",
      "name": "SpartanUI `0.1.0`: U1 to U6",
      "system": "another-repository",
      "where": "SpartanUI · `ui-core` on `graphics-core`",
      "unit": {
        "n": 11,
        "slug": "spartanui-0-1-0",
        "blockedBy": [
          "SpartanLaboratories/SpartanLabsBuildFramework#15"
        ],
        "needs": [
          {
            "from": "SpartanLaboratories/SpartanLabsBuildFramework#15",
            "artifact": "io.github.spartanlaboratories:build-multiplatform-library"
          }
        ],
        "versions": "SpartanUI `0.1.0`, its first release, at U6"
      },
      "gap": {
        "kind": "missing",
        "summary": "SpartanUI holds documents only. It has no build and no code, and no issue holds its stages U1 to U6.",
        "evidence": [
          "`architecture.md:104` — a README, a copy of the split plan and the element vocabulary; no build",
          "`architecture.md:777` — the tracking issue is new"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "release-after-c2",
          "name": "One tracking issue; it starts with the framework's plugin, and `0.1.0` waits until the client's interface runs on it (C2)",
          "verdict": "accepted",
          "summary": "U1 needs only G1, which has landed, and the plugin, so SpartanUI is not held for SpartanGraphics' stages as a whole. Until SpartanGraphics has a release it builds against a sibling checkout.",
          "source": "architecture.md §1",
          "link": "architecture.md#1-requirements"
        },
        {
          "id": "release-after-g7",
          "name": "`0.1.0` straight after SpartanGraphics `0.1.0`, as the split plan has it",
          "verdict": "declined",
          "why": "It would come earlier by the length of C2, on the tests of `ui-core` alone, before any screen has shown its elements.",
          "wins": "With a screen of SpartanUI's own before C2, or if `ui-core`'s published contracts were all Experimental.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "start-after-g4",
          "name": "The start held until G4",
          "verdict": "declined",
          "why": "U1 is the first proof that a multiplatform consumer builds against SpartanGraphics. Held back, that proof arrives when three more stages rest on it.",
          "wins": "If SpartanUI's design cannot be written before G4's contracts have landed.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "snapshots",
          "name": "Snapshots, a committed file repository or a local Maven repository in place of sibling checkouts",
          "verdict": "declined",
          "why": "Each change of a library would need a publication before a consumer sees it.",
          "wins": "For a consumer that cannot check out the source.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLaboratories/SpartanUI`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanUI gets one tracking issue, which lists the stages U1 to U6.",
            "ref": "architecture.md#102-the-stages-of-the-two-new-tracking-issues",
            "excerpt": {
              "ref": "architecture.md#102-the-stages-of-the-two-new-tracking-issues",
              "heading": "10.2 The stages of the two new tracking issues",
              "paragraph": "Each tracking issue's body holds its table. A need becomes a link when the stage has an issue.",
              "hash": "deac077cee56"
            }
          },
          {
            "text": "SpartanUI 0.1.0 is released once the game client's interface runs on it, which is C2.",
            "ref": "architecture.md#9-alternatives-considered",
            "excerpt": {
              "ref": "architecture.md#9-alternatives-considered",
              "heading": "9. Alternatives considered",
              "paragraph": "GeneralTools `3.0.0` on its own conventions first, its build moved afterwards. It builds the Java floor, the POM rewrite and the API jars by hand just before the plugin that brings them, and the later move raises the compilers a consumer needs in a second major release. Raising them at once cuts off no known consumer: MyGameTools compiles with 2.2.0, the client moves with unit 12 before C1, SpartanGraphics takes 2.5.0 with unit 9 before G2, and no released GeneralTools has a web target. It wins if `3.0.0` cannot wait for unit 7, or if a consumer has to stay on Kotlin 2.1.20, or on a 2.4 …",
              "hash": "380a0fa77bbc"
            }
          }
        ],
        "defense": "SpartanUI has no screen of its own, and C2 is the first screen that shows `ui-core`'s elements. Its stages get issues from its design, so their text is not written before the designs it rests on. It starts at U1 without waiting for SpartanGraphics' stages, as the first proof that a multiplatform consumer builds against SpartanGraphics.",
        "risks": [
          "The link that holds U6 names the client's tracking issue until C2 has an issue. Left unmoved, `0.1.0` comes after C5.",
          "C2 linked to SpartanUI's tracking issue would stop both repositories, since U6 waits for C2. C2 names U4's issue instead.",
          "A sibling checkout can hold another unit's unfinished branch. The design names the checkout it builds against, at a pinned commit.",
          "Elements added beyond the split plan's would move `0.1.0` behind further stages (assumption A2)."
        ],
        "source": "architecture.md §10.1, unit 11",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "client-compiler",
      "group": "The game client",
      "name": "The client's compiler and wrapper",
      "system": "another-repository",
      "where": "MyGameClient · its compiler and Gradle wrapper",
      "unit": {
        "n": 12,
        "slug": "client-compiler",
        "title": "The compiler moves to a Kotlin that reads the next gametools",
        "issue": "SpartanLabsGaming/MyGameClient#9",
        "blockedBy": [
          "SpartanLaboratories/SpartanLabsBuildFramework#70"
        ],
        "versions": "none: MyGameClient publishes nothing",
        "prior": "open",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The client's compiler, Kotlin 2.1.20, cannot read what C1 brings: `markers-core` needs 2.2.0. Its Gradle, 9.0.0, would run the framework's plugins once a library built on them is included, and the framework is tested on 9.7.1 alone.",
        "evidence": [
          "`architecture.md:109` — Kotlin 2.1.20 and Gradle 9.0.0",
          "`architecture.md:142` — a Kotlin 2.2.0 compiler reads `markers-core`, and 2.1.20 does not",
          "`architecture.md:361` — why the client's Gradle follows the framework's"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "framework-versions",
          "name": "Kotlin 2.5.0, the framework's, and the wrapper on the Gradle the framework is tested on",
          "verdict": "accepted",
          "summary": "The issue is amended with both versions and why: C1 builds with the libraries' checkouts included.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLabsGaming/MyGameClient#9; its run has not started. It starts once SpartanLaboratories/SpartanLabsBuildFramework#70 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The game client's compiler moves to the framework's Kotlin, 2.5.0.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          },
          {
            "text": "The game client's wrapper moves to the Gradle the framework is tested on.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          }
        ],
        "defense": "The client's build alone, in one amended issue. C1 builds with the libraries' checkouts included, and every included build runs on the client's Gradle. The need of unit 6 adds no wait to C1, which needs unit 6 through unit 9 as well.",
        "risks": [
          "If unit 6 waits for a Kotlin release, this unit waits with it."
        ],
        "source": "architecture.md §10.1, unit 12",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "client-on-libraries",
      "group": "The game client",
      "name": "The client on SpartanGraphics and SpartanUI: C1 to C5",
      "system": "another-repository",
      "where": "MyGameClient · renderer, interface, input and sound",
      "unit": {
        "n": 13,
        "slug": "client-on-libraries",
        "blockedBy": [
          7,
          {
            "unit": 8
          },
          "SpartanLabsGaming/MyGameClient#9"
        ],
        "needs": [
          {
            "from": {
              "unit": 8
            },
            "artifact": "io.github.spartanlabsgaming:gametools"
          }
        ],
        "versions": "none: MyGameClient publishes nothing"
      },
      "gap": {
        "kind": "debt",
        "summary": "The client holds its own renderer, interface, sound and networking in one module, so no other game can use any of it. No issue holds its move onto the libraries, stages C1 to C5.",
        "evidence": [
          "`architecture.md:109` — one module with its own renderer, interface, sound and networking",
          "`architecture.md:778` — the tracking issue is new"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "needs-on-stages",
          "name": "One tracking issue whose needs stand on stages: C1 on G5, the compiler and the published `gametools`",
          "verdict": "accepted",
          "summary": "Later stages need G6 and SpartanUI's U4. Its stages get issues from its design, which moves both stand-in links. Pull request 3 of `SpartanLabsGaming/MyGameClient` is merged or closed first, an order and no need.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "whole-tracking-issues",
          "name": "Whole tracking issues as needs: the client after #1, SpartanUI after #1, the client after SpartanUI",
          "verdict": "declined",
          "why": "#1 closes with #9, which waits for C1, so the first is a circle, and so is the third: U6 waits for G7, and G7 for C1. The second holds all of SpartanUI behind SpartanGraphics' release.",
          "wins": "Nowhere here: every need is on a stage.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "stage-issues-now",
          "name": "Stage issues filed now for SpartanUI and the client",
          "verdict": "declined",
          "why": "Their text would be written before the designs of #1 and of each tracking issue exist, and rewritten after.",
          "wins": "If those designs change nothing in the split plan's stages, and this roadmap already changes what five of them depend on.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "git-submodule",
          "name": "A git submodule in place of sibling checkouts",
          "verdict": "declined",
          "why": "The client would hold two directories of SpartanGraphics, its own and SpartanUI's, and Gradle takes one directory as one build.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameClient`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The game client gets one tracking issue, which lists the stages C1 to C5.",
            "ref": "architecture.md#102-the-stages-of-the-two-new-tracking-issues",
            "excerpt": {
              "ref": "architecture.md#102-the-stages-of-the-two-new-tracking-issues",
              "heading": "10.2 The stages of the two new tracking issues",
              "paragraph": "Each tracking issue's body holds its table. A need becomes a link when the stage has an issue.",
              "hash": "deac077cee56"
            }
          },
          {
            "text": "The game client keeps its own networking through C5.",
            "ref": "architecture.md#74-the-split-plan-and-spartangraphics-own-documents",
            "excerpt": {
              "ref": "architecture.md#74-the-split-plan-and-spartangraphics-own-documents",
              "heading": "7.4 The split plan and SpartanGraphics' own documents",
              "paragraph": "What this roadmap keeps of the split plan, and what it replaces (`research/stage-needs.md`, section 3.8):",
              "hash": "e48bf990b8a7"
            }
          }
        ],
        "defense": "One application, changed in five stages under one tracking issue. Its needs stand on stages, since whole tracking issues as needs would be a circle. GameTools has no client-side session before unit 15, so the client's networking stays as it is.",
        "risks": [
          "The client cannot be played in full from C1 to C3, and has no sound until C2 and C4 have both landed. The commit before C1 is tagged and the server stays on the present wire format through C5, so a playable pair exists throughout.",
          "Three builds are first composed in C1, which no build has tried (assumption A5).",
          "The client has no CI. Its stages are shown by a build on a developer's machine and a recording of the client in play.",
          "What the uncommitted work in the client's repository holds was not read, and a feature in it is on no stage."
        ],
        "source": "architecture.md §10.1, unit 13",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "client-on-released-libraries",
      "group": "The game client",
      "name": "The client on the released SpartanGraphics and SpartanUI",
      "system": "another-repository",
      "where": "MyGameClient · its dependencies and settings",
      "unit": {
        "n": 14,
        "slug": "client-on-released-libraries",
        "blockedBy": [
          {
            "unit": 13
          },
          1,
          {
            "unit": 11
          }
        ],
        "needs": [
          {
            "from": 1,
            "artifact": "io.github.spartanlaboratories:graphics-desktop"
          },
          {
            "from": {
              "unit": 11
            },
            "artifact": "io.github.spartanlaboratories:ui-core"
          }
        ],
        "versions": "none: MyGameClient publishes nothing"
      },
      "gap": {
        "kind": "missing",
        "summary": "No stage of the split plan moves the client to the published libraries. After C5 it would still be built from three repositories, its own and the two sibling checkouts.",
        "evidence": [
          "`architecture.md:496` — no stage of the plan moves the client to the published versions",
          "`architecture.md:779` — the issue is new"
        ],
        "source": "architecture.md §7.4",
        "link": "architecture.md#74-the-split-plan-and-spartangraphics-own-documents"
      },
      "options": [
        {
          "id": "own-unit",
          "name": "A unit of its own, after C5 and both first releases",
          "verdict": "accepted",
          "summary": "The client names the published `0.1.0` of `graphics-desktop`, `audio-desktop` and `ui-core`, and builds with no sibling checkout unless one is asked for.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "part-of-c5",
          "name": "A part of C5, with no unit of its own",
          "verdict": "declined",
          "why": "C5 would wait for SpartanUI `0.1.0`, and units 17 and 18 with it. A stand-in link that is not moved would be a standstill where it is now a delay.",
          "wins": "If one unit fewer is worth both.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "follow-up",
          "name": "A follow-up outside this roadmap",
          "verdict": "declined",
          "why": "The roadmap would end for the client with C5 and unit 18, and the client would still be built from three repositories.",
          "wins": "If the roadmap is to hold only the stages the split plan names.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameClient`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The game client's move to the released libraries is a unit of its own.",
            "ref": "architecture.md#9-alternatives-considered",
            "excerpt": {
              "ref": "architecture.md#9-alternatives-considered",
              "heading": "9. Alternatives considered",
              "paragraph": "GeneralTools `3.0.0` on its own conventions first, its build moved afterwards. It builds the Java floor, the POM rewrite and the API jars by hand just before the plugin that brings them, and the later move raises the compilers a consumer needs in a second major release. Raising them at once cuts off no known consumer: MyGameTools compiles with 2.2.0, the client moves with unit 12 before C1, SpartanGraphics takes 2.5.0 with unit 9 before G2, and no released GeneralTools has a web target. It wins if `3.0.0` cannot wait for unit 7, or if a consumer has to stay on Kotlin 2.1.20, or on a 2.4 …",
              "hash": "380a0fa77bbc"
            }
          }
        ],
        "defense": "The client's dependencies, in a unit after C5: no stage of the split plan moves the client to the published versions. Kept out of C5, the move leaves C5, and units 17 and 18 behind it, free of SpartanUI `0.1.0`.",
        "risks": [],
        "source": "architecture.md §10.1, unit 14",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "gametools-wire-format",
      "group": "GameTools",
      "name": "The new wire format and a client-side session: release `7.0.0`",
      "system": "another-repository",
      "where": "MyGameTools · the transport, `gametools-protocol` and `GameClient`",
      "unit": {
        "n": 15,
        "slug": "gametools-wire-format",
        "blockedBy": [
          {
            "unit": 8
          }
        ],
        "needs": [
          {
            "from": {
              "unit": 8
            },
            "artifact": "io.github.spartanlabsgaming:gametools"
          }
        ],
        "versions": "`gametools` `7.0.0`, a major release with three breaking changes"
      },
      "gap": {
        "kind": "missing",
        "summary": "GameTools has no client-side session, so the client carries its own networking. SpartanLabsGaming/MyGameTools#124 and SpartanLabsGaming/MyGameTools#132 hold two of the three parts with no parent, and no issue holds the module `gametools-protocol`. Landed apart, each breaking change would be a major release of its own.",
        "evidence": [
          "`architecture.md:128` — neither issue has a parent or a link",
          "`architecture.md:463` — no issue holds the module `gametools-protocol`",
          "`architecture.md:166` — each breaking change is a major release unless they reach `master` as one"
        ],
        "source": "architecture.md §7.3",
        "link": "architecture.md#73-gametools-roadmap-and-milestones"
      },
      "options": [
        {
          "id": "one-release-after-6",
          "name": "One tracking issue and one release, `7.0.0`, once `6.0.0` is published and without the combat package",
          "verdict": "accepted",
          "summary": "It takes in SpartanLabsGaming/MyGameTools#124 and SpartanLabsGaming/MyGameTools#132. The need is a published version, so a break of the wire format cannot reach `master` before `6.0.0` is out.",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-gametools-roadmap-and-milestones"
        },
        {
          "id": "with-combat",
          "name": "The new wire format released with the combat package",
          "verdict": "declined",
          "why": "The combat issues have other parents, and one release takes several breaking changes only from one tracking issue's branch. The server's move and the client's switch would wait for them.",
          "wins": "If SpartanLabsGaming/MyGameTools#71 cannot leave the wire types in the packages `gametools-protocol` gives them.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "order-only",
          "name": "After unit 8 as an order, with no need",
          "verdict": "declined",
          "why": "An order holds until unit 8 is closed, and a landing can wait unreleased when the month's releases are spent. The wire format could reach `master` before `6.0.0` is out, and one release would carry both.",
          "wins": "Nowhere: only a published version says that `6.0.0` exists.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameTools`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The new transport, the module gametools-protocol and GameClient are one major release, 7.0.0.",
            "ref": "architecture.md#73-gametools-roadmap-and-milestones",
            "excerpt": {
              "ref": "architecture.md#73-gametools-roadmap-and-milestones",
              "heading": "7.3 GameTools' roadmap and milestones",
              "paragraph": "",
              "hash": "b54f0733d662"
            }
          },
          {
            "text": "That release does not wait for the combat package.",
            "ref": "architecture.md#9-alternatives-considered",
            "excerpt": {
              "ref": "architecture.md#9-alternatives-considered",
              "heading": "9. Alternatives considered",
              "paragraph": "GeneralTools `3.0.0` on its own conventions first, its build moved afterwards. It builds the Java floor, the POM rewrite and the API jars by hand just before the plugin that brings them, and the later move raises the compilers a consumer needs in a second major release. Raising them at once cuts off no known consumer: MyGameTools compiles with 2.2.0, the client moves with unit 12 before C1, SpartanGraphics takes 2.5.0 with unit 9 before G2, and no released GeneralTools has a web target. It wins if `3.0.0` cannot wait for unit 7, or if a consumer has to stay on Kotlin 2.1.20, or on a 2.4 …",
              "hash": "380a0fa77bbc"
            }
          }
        ],
        "defense": "Three breaking changes are one major release only as sub-issues of one tracking issue, landed in its branch and merged together. Released without the combat package, `gametools-protocol` gives the wire types their packages, and a client's imports move once.",
        "risks": [
          "If its changes reach `master` one by one, each is a major release, and units 17 and 18 take the last (assumption A8).",
          "With the new format every pair of an old and a new client and server fails at the handshake.",
          "A version check added after the first `GameClient` would be another break of the wire format, so how the protocol states its version is settled before that release."
        ],
        "source": "architecture.md §10.1, unit 15",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "server-compiler",
      "group": "The game server",
      "name": "The server's compiler",
      "system": "another-repository",
      "where": "MyGameServer · its compiler",
      "unit": {
        "n": 16,
        "slug": "server-compiler",
        "title": "Move to Kotlin 2 so the server can log through kotlin-logging",
        "issue": "SpartanLabsGaming/MyGameServer#15",
        "blockedBy": [],
        "versions": "its plan says whether the server's published artifact moves",
        "prior": "open",
        "reading": {
          "unread": true
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The server compiles with Kotlin 1.9.24. From `6.0.0` on `gametools` asks a consumer for Kotlin 2.2.0 or later, so the server cannot take the new wire format before its compiler moves.",
        "evidence": [
          "`architecture.md:110` — Kotlin 1.9.24 and `gametools:5.0.0`",
          "`architecture.md:761` — `gametools` `6.0.0` asks for Kotlin 2.2.0 or later"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "kotlin-2-2",
          "name": "Kotlin 2.2.0 in place of 1.9.24",
          "verdict": "accepted",
          "summary": "The issue stands as it is. Unit 17 needs it, by landing.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLabsGaming/MyGameServer#15; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The game server's compiler moves to Kotlin 2.2.0.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          }
        ],
        "defense": "The server's compiler, in one issue that stands as it is. The next `gametools` releases ask for Kotlin 2.2.0 or later, and the server is on 1.9.24. Nothing holds it back.",
        "risks": [
          "Three open pull requests of MyGameTools would compile it with Kotlin 2.4.21. Merged before unit 17, they ask the server for a newer compiler than this unit gives it."
        ],
        "source": "architecture.md §10.1, unit 16",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "server-wire-format",
      "group": "The game server",
      "name": "The server on `gametools` `7.0.0` and its wire format",
      "system": "another-repository",
      "where": "MyGameServer · its `gametools` dependency and what it deploys",
      "unit": {
        "n": 17,
        "slug": "server-wire-format",
        "blockedBy": [
          {
            "unit": 15
          },
          "SpartanLabsGaming/MyGameServer#15"
        ],
        "needs": [
          {
            "from": {
              "unit": 15
            },
            "artifact": "io.github.spartanlabsgaming:gametools"
          }
        ],
        "after": [
          {
            "unit": 13
          }
        ],
        "versions": "its plan says whether the server's published artifact moves"
      },
      "gap": {
        "kind": "debt",
        "summary": "The server speaks the present wire format, on `gametools` 5.0.0. With the new format every pair of an old and a new side fails at the handshake, so a client on `GameClient` cannot reach it. No issue holds its move.",
        "evidence": [
          "`architecture.md:110` — `gametools:5.0.0`; every push to `master` deploys",
          "`architecture.md:150` — with the new format every pair of old and new fails at the handshake",
          "`architecture.md:783` — the issue is new"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "after-client-stages",
          "name": "From `5.0.0` to `7.0.0` in one step, after the client's stages",
          "verdict": "accepted",
          "summary": "That it comes after unit 13 is an order and no need: each client stage is tried against a server on the present format, and this landing deploys the new one.",
          "source": "architecture.md §10.1",
          "link": "architecture.md#101-the-units-in-order"
        },
        {
          "id": "before-client-stages",
          "name": "The server's move before the client's stages",
          "verdict": "declined",
          "why": "The client's own networking could then not reach a server built from `master`, and C1 to C5 would be tried against an old commit.",
          "wins": "If `GameClient` is ready before C1.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameServer`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The game server moves from gametools 5.0.0 to 7.0.0 in one step.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          },
          {
            "text": "Its move lands after the game client's stages.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A number is a unit of section 10.1. Needs that another arrow already implies are left out.",
              "hash": "92844b753478"
            }
          }
        ],
        "defense": "One dependency, moved in one step. Each client stage is tried against a server on the present wire format, and a push to the server's `master` deploys it, so the move comes after them.",
        "risks": [
          "From its landing until unit 18 lands, no client built from `master` reaches the deployed server, and an old client that tries leaves a registered player behind. If anyone outside the organization plays then, the two units land straight after each other (assumption A10).",
          "A client of `webtools-udp` takes datagrams only from the address it connected to. Whether the deployed server's replies leave from it is first seen at this landing.",
          "The server's latest deployment failed and most likely never reached its machine. This landing deploys, so that is settled before it."
        ],
        "source": "architecture.md §10.1, unit 17",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "client-gameclient",
      "group": "The game client",
      "name": "`GameClient` replaces the client's own networking",
      "system": "another-repository",
      "where": "MyGameClient · `NetworkClient`, `ProtocolParsing` and `ClientCommands`",
      "unit": {
        "n": 18,
        "slug": "client-gameclient",
        "blockedBy": [
          {
            "unit": 15
          },
          {
            "unit": 17
          },
          {
            "unit": 13
          }
        ],
        "needs": [
          {
            "from": {
              "unit": 15
            },
            "artifact": "io.github.spartanlabsgaming:gametools-protocol"
          }
        ],
        "versions": "none: MyGameClient publishes nothing"
      },
      "gap": {
        "kind": "debt",
        "summary": "The client keeps networking code of its own through C5, on the wire format GameTools leaves with `7.0.0`. From the server's move on, no client built from `master` reaches the deployed server until this lands. No issue holds the switch.",
        "evidence": [
          "`architecture.md:627` — what is replaced: `NetworkClient`, `ProtocolParsing` and `ClientCommands`",
          "`architecture.md:811` — the stretch between units 17 and 18",
          "`architecture.md:780` — the issue is new"
        ],
        "source": "architecture.md §10.1",
        "link": "architecture.md#101-the-units-in-order"
      },
      "options": [
        {
          "id": "after-server",
          "name": "`GameClient` from `gametools-protocol`, after the server's move and the client's C5",
          "verdict": "accepted",
          "summary": "`GameClient` is shown working against a server that speaks the new format.",
          "source": "architecture.md §6",
          "link": "architecture.md#6-interactions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet: its issue belongs in `SpartanLabsGaming/MyGameClient`."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "GameClient replaces the game client's own networking once the server speaks the new wire format.",
            "ref": "architecture.md#6-interactions",
            "excerpt": {
              "ref": "architecture.md#6-interactions",
              "heading": "6. Interactions",
              "paragraph": "A thin arrow reads \"has to land before\" (L). A thick arrow reads \"has to be published before\" (P). A dotted arrow reads \"lands before\", an order that is no need. A number is a unit of section 10.1. Needs that another arrow already implies are left out.",
              "hash": "92844b753478"
            }
          }
        ],
        "defense": "The client's networking alone. `GameClient` is shown working against a server that speaks the new format, so the server moves first.",
        "risks": [
          "It can only be started once unit 17 is closed, and until it lands no client built from `master` reaches the deployed server. That stretch is as long as this unit's own work."
        ],
        "source": "architecture.md §10.1, unit 18",
        "link": "architecture.md#101-the-units-in-order"
      }
    },
    {
      "id": "spartangraphics-0-2-0",
      "group": "SpartanGraphics",
      "name": "SpartanGraphics `0.2.0`: fonts, text input and the audio engine",
      "system": "spartangraphics",
      "where": "the libraries after `0.1.0`",
      "unit": {
        "n": 19,
        "slug": "spartangraphics-0-2-0",
        "title": "Phase 2: Real fonts, text input and the audio engine (tracking)",
        "issue": 2,
        "blockedBy": [
          1
        ],
        "needs": [
          {
            "from": 1,
            "artifact": "io.github.spartanlaboratories:graphics-core"
          }
        ],
        "versions": "SpartanGraphics `0.2.0`; its design states the kind of release",
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-25",
          "created": "2026-10-20"
        },
        "dates": {
          "created": "2026-10-20",
          "landed": null
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Real fonts, text input, the audio engine and the performance check are no part of `0.1.0`. #2 holds them with no design, no sub-issue and no link to #1.",
        "evidence": [
          "`architecture.md:103` — #2 is a tracking issue with no sub-issue yet",
          "`architecture.md:120` — #2 is blocked by nothing",
          "`architecture.md:628` — its scope, and no design yet"
        ],
        "source": "architecture.md §2.1",
        "link": "architecture.md#21-the-repositories"
      },
      "options": [
        {
          "id": "after-0-1-0",
          "name": "The phase after `0.1.0`, once that version is published",
          "verdict": "accepted",
          "summary": "#2 is amended and becomes blocked by #1. SpartanUI `0.2`, which pairs with it, is a follow-up.",
          "source": "architecture.md §10.4",
          "link": "architecture.md#104-what-changes-in-the-issues-that-exist"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as #2; its run has not started. It is held for a published version."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The phase after 0.1.0 starts once 0.1.0 is on Maven Central.",
            "ref": "architecture.md#101-the-units-in-order",
            "excerpt": {
              "ref": "architecture.md#101-the-units-in-order",
              "heading": "10.1 The units, in order",
              "paragraph": "In \"Needs\", a number is a unit, and L or P says how the need is met. \"After\" is an order that is no need. \"Kept\" means the issue stands as it is; \"amended\" is explained in section 10.4.",
              "hash": "f4d9d6d31413"
            }
          }
        ],
        "defense": "The phase after the first release, under the tracking issue that exists. It needs the published `graphics-core` `0.1.0`, so #2 is blocked by #1. SpartanUI `0.2` and the client on `0.2.0` follow it, outside this roadmap.",
        "risks": [],
        "source": "architecture.md §10.1, unit 19",
        "link": "architecture.md#101-the-units-in-order"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The roadmap is documents: by being written it changes no module, no published file and no version. What follows comes with its units. The Kotlin a consumer needs rises, the game cannot be played in full for a stretch, and the wire format changes. No consumer in these repositories is cut off, since the client and the server move their compilers first.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "documents alone; each unit's release is its own"
    },
    "downstream": [
      {
        "who": "Consumers of GeneralTools `3.0.0` and what is built on it",
        "kind": "consumer",
        "system": null,
        "effect": "breaking",
        "summary": "The compiler a consumer needs rises to Kotlin 2.2.0 on the JVM and to 2.5 on the web targets. No consumer in these repositories is cut off: units 12 and 16 move the client's and the server's compilers first.",
        "link": "consequences.md#4-consumers"
      },
      {
        "who": "Consumers of SpartanGraphics",
        "kind": "consumer",
        "system": "spartangraphics",
        "effect": "behaviour",
        "summary": "What a consumer is promised changes with units 9 and 10. Three documents and a consumer test still name older compilers. Nothing of SpartanGraphics is released, so nothing breaks.",
        "link": "consequences.md#21-in-this-repository"
      },
      {
        "who": "Players of the game",
        "kind": "consumer",
        "system": null,
        "effect": "behaviour",
        "summary": "The game cannot be played in full from C1 to C3. The order rests on nobody outside the organization playing then (assumption A10), which no repository shows.",
        "link": "consequences.md#4-consumers"
      },
      {
        "who": "Clients of the deployed game server",
        "kind": "consumer",
        "system": null,
        "effect": "breaking",
        "summary": "Unit 17 deploys the new wire format. Between units 17 and 18 no client built from `master` reaches the deployed server.",
        "link": "consequences.md#4-consumers"
      },
      {
        "who": "The repositories' issues",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Filing the roadmap opens seven issues and a Project, sets the links between the units, and amends open issues.",
        "link": "consequences.md#22-on-github"
      },
      {
        "who": "The build framework's roadmap",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "SpartanLaboratories/SpartanLabsBuildFramework#65 shares nine issues with this roadmap. Each is worked once, and its closing frees what waits for it in both.",
        "link": "consequences.md#6-neighbouring-issues"
      },
      {
        "who": ".dashboards",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "SpartanLaboratories/.dashboards#34, an application's window, waits for U1 to U5 and G1 to G5. It can be linked to SpartanUI's stages once the design of unit 11 has filed them.",
        "link": "consequences.md#4-consumers"
      }
    ],
    "adaptation": [
      {
        "who": "GeneralTools",
        "system": null,
        "need": "required",
        "summary": "Its build takes the framework's plugins and `markers-core`, in SpartanLaboratories/GeneralTools#41, a part of unit 1.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "SpartanGraphics",
        "system": "spartangraphics",
        "need": "required",
        "summary": "Its build takes the framework's plugins with unit 9, then GeneralTools' types and the marker in G2.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "SpartanUI",
        "system": null,
        "need": "required",
        "summary": "Its first build, U1, is on the framework. It takes `graphics-core` from a sibling checkout, and from its release at U6.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "MyGameTools",
        "system": null,
        "need": "required",
        "summary": "It takes `GeneralTools-core` `3.0.0` and `markers-core` with unit 8, then `webtools-udp` with unit 15. Its build keeps conventions of its own.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "MyGameClient",
        "system": null,
        "need": "required",
        "summary": "It moves its compiler with unit 12, then takes the libraries from sibling checkouts with `gametools` `6.0.0`, then their releases, then `GameClient`: units 13, 14 and 18.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "MyGameServer",
        "system": null,
        "need": "required",
        "summary": "It moves its compiler with unit 16, then from `gametools` `5.0.0` to `7.0.0` in one step with unit 17. It takes none of the libraries of this split.",
        "link": "consequences.md#3-adoption"
      },
      {
        "who": "The documents of four other repositories",
        "system": null,
        "need": "required",
        "summary": "GeneralTools' design of `3.0.0`, the framework's roadmap, GameTools' milestones and roadmap document, and SpartanUI's copy of the split plan are each revised in their own repository. No rule of the organization changes.",
        "link": "consequences.md#23-documents-of-other-repositories"
      }
    ],
    "api": [],
    "conversion": [],
    "units": [],
    "changes": [],
    "source": "consequences.md",
    "link": "consequences.md#2-blast-radius"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "issue": 15,
      "title": "CI: the Windows jobs never save their Gradle cache, because the Gradle daemon still holds its lock files",
      "note": "no order against this roadmap"
    },
    {
      "issue": 18,
      "title": "The Dokka theme leaves the version row black in the API reference's header on narrow screens",
      "note": "no order against this roadmap; the framework's plugin and its shared theme later take over this repository's theme files"
    },
    {
      "issue": 21,
      "title": "The state board records the adoption state of the build",
      "note": "its record changes with unit 9"
    },
    {
      "issue": 2,
      "repo": "SpartanLaboratories/SpartanUI",
      "title": "Adopt the organization's Dokka and project site standard",
      "note": "the API reference and its CI job with or after U1; the jar Maven Central asks for before U6, with the framework's publishing plugin; the site at any time"
    },
    {
      "issue": 71,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "Combat Package",
      "note": "with SpartanLabsGaming/MyGameTools#78, the experience system, and SpartanLabsGaming/MyGameTools#79, `WorldSystem` out of Experimental: after unit 15, in a later major release; the second needs the first's package, and the third needs the second"
    },
    {
      "issue": 49,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "Phase 1: physics — motion integration + collision resolution (push-out / slide)",
      "note": "with SpartanLabsGaming/MyGameTools#50, vision: no order against the wire format, which uses neither; released after unit 8, since no `5.x` release follows, and their own plans give the kind of release"
    },
    {
      "issue": 127,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "docs(kdoc): fix pre-existing unresolved KDoc links in gametools-core",
      "note": "with SpartanLabsGaming/MyGameTools#162, the build's move onto the framework, which needs it; if that move lands before unit 17 and raises the Kotlin a consumer needs, the Kotlin 2.2.0 of unit 16 no longer reads `gametools`"
    },
    {
      "issue": 145,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "release.yml creates a GitHub release on a pushed v* tag, colliding with the release made when a version is published",
      "note": "before unit 8's release, whose tag is the next one"
    },
    {
      "issue": 103,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "Phase 3: GameServer rework",
      "note": "with the openness review of `GameServer`, `ClientCommandCodec` and `ApplyResult`: after unit 15, whose design places `ClientCommandCodec` when it moves it"
    },
    {
      "issue": 164,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "Review the openness of gametools-world's public surface",
      "note": "unit 8 does not wait for it; it comes before the major release that takes the openings of `docs/api-openness-decisions-6.0.0.md` is planned"
    },
    {
      "issue": 33,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "The SpartanUI application: Layout",
      "note": "holds itself back until U2, with no build need of it, and waits for the framework's conventions for an application (SpartanLaboratories/SpartanLabsBuildFramework#67)"
    },
    {
      "issue": 34,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "The SpartanUI application: the window",
      "note": "after U1 to U5 and G1 to G5, by landing, and after SpartanUI stages for `Line` and each specific element it uses, which no stage here holds (A2)"
    },
    {
      "issue": 6,
      "repo": "SpartanLabsGaming/MyGameClient",
      "title": "Log through kotlin-logging instead of slf4j directly",
      "note": "with SpartanLabsGaming/MyGameClient#7, a Java floor: after C1; the stages remove or rewrite six of the eight files of the first, and the floor cannot be below what the `gametools` jars of C1 need"
    },
    {
      "issue": 8,
      "repo": "SpartanLabsGaming/MyGameClient",
      "title": "Group imports as the Commenting page sets out",
      "note": "after C4"
    },
    {
      "issue": 4,
      "repo": "SpartanLabsGaming/MyGameClient",
      "title": "Adopt the organization's Dokka and project site standard",
      "note": "after C5; its CI job would be the client's first, and needs the libraries"
    },
    {
      "issue": 10,
      "repo": "SpartanLabsGaming/MyGameClient",
      "title": "A state board for the repository",
      "note": "no order against this roadmap"
    },
    {
      "issue": 7,
      "repo": "SpartanLabsGaming/MyGameServer",
      "title": "Replace hand-rolled game loop with GameTools SimulationLoop",
      "note": "not at once with unit 17: both change `Main.kt`"
    },
    {
      "issue": 13,
      "repo": "SpartanLabsGaming/MyGameServer",
      "title": "Main.kt reports events and failures with println instead of a logger",
      "note": "needs unit 16: the logging library is read by no Kotlin 1.9 compiler (SpartanLabsGaming/MyGameServer#15)"
    },
    {
      "issue": 17,
      "repo": "SpartanLabsGaming/MyGameServer",
      "title": "Set a Java floor apart from the toolchain",
      "note": "any time; its value is 23 or more while GameTools is compiled for 23"
    },
    {
      "issue": 12,
      "repo": "SpartanLabsGaming/MyGameServer",
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "note": "with SpartanLabsGaming/MyGameServer#16, import order, and SpartanLabsGaming/MyGameServer#18, a state board: no order against this roadmap"
    },
    {
      "issue": 19,
      "repo": "SpartanLaboratories/GeneralTools",
      "title": "Generate API docs with Dokka: javadoc jar and GitHub Pages site",
      "note": "its jar comes with SpartanLaboratories/GeneralTools#41; its CI job and site stay open beside `3.0.0`"
    },
    {
      "name": "spartanui-0.2",
      "note": "SpartanUI `0.2`, the release that pairs with SpartanGraphics `0.2.0`: after unit 19"
    },
    {
      "name": "client-on-spartangraphics-0.2.0",
      "note": "the client on SpartanGraphics `0.2.0`: after unit 19 and SpartanUI `0.2`"
    },
    {
      "name": "mygameserver-failed-deployment",
      "note": "MyGameServer's latest deployment failed, and most likely never reached its machine: before unit 17, which needs it, since landing that unit deploys"
    },
    {
      "issue": 163,
      "repo": "SpartanLabsGaming/MyGameTools",
      "title": "Stop does not halt a unit whose destination was assigned directly",
      "note": "`Stop` no longer halts a unit that walks to a directly assigned destination, and the CHANGELOG says that a moving unit still halts: before unit 8 writes the notes of `6.0.0`"
    }
  ],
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
  "notes": {
    "corrections": [
      {
        "what": "The links of the three resolved open points in the trail named `architecture.md` section 12, Considerations, a section the final document no longer has. They now open section 9, Alternatives considered, which settles each point.",
        "when": "2026-12-25"
      },
      {
        "what": "The second verdict statement of unit 1 named the build's move as an issue number alone, which this board links to its own repository. It now names SpartanLaboratories/GeneralTools#41, the issue it means.",
        "when": "2026-12-25"
      }
    ]
  },
  "spans": "repositories",
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "spartangraphics": "../../dashboards/index.html"
    }
  },
  "issueBoards": {
    "3": "../1-phase-1-spartangraphics/3-g1-build-skeleton/dashboard.html"
  }
}
);
