# Flow charts

Every track and the machinery around it, one diagram each. The
[walkthroughs](walkthroughs/README.md) show the same tracks step by step
with examples; these charts show the shape at a glance. The track pages in
`skills/start/tracks/` are the source of truth; if a chart disagrees, fix
the chart.

The diagrams are Mermaid, so they render on GitHub, on the docs site and in
Obsidian.

## Pick a track: `/start`

```mermaid
flowchart TD
  S["/start, or describe the work"] --> Q1{"What is it?"}
  Q1 -- "bug-fix size, one area,<br/>nothing existing changes" --> SF["Small feature"]
  Q1 -- "structural change or<br/>new capability" --> BF["Big feature"]
  Q1 -- "something is broken,<br/>or you need the cause" --> BH["Bug: /bug-hunt"]
  Q1 -- "whole new app,<br/>no code yet" --> NA["New application"]
  Q1 -- "not sure: small or big?" --> SF
  SF -. "outgrows one session, or touches<br/>more than one area" .-> BF
  BH -. "fix unclear, or more<br/>than one PR or area" .-> BF
  Q2{"Hardware too?<br/>parts, PCB, firmware,<br/>device app"}
  SF --> Q2
  BF --> Q2
  BH --> Q2
  NA --> Q2
  Q2 -- yes --> HW["Add /hardware<br/>for each kind"]
  Q2 -- no --> GO["Follow the track"]
  HW --> GO
```

`/start` also checks the repo has `scripts/check` and `.claude/settings.json`,
and offers `/setup-repo` first if not (except for a new application, which
sets the repo up in its own phase 4).

## Small feature

One session, one branch, one PR.

```mermaid
flowchart LR
  A["1 Write it down<br/>problem, done, the one check"] --> B["2 Branch<br/>feat/&lt;id&gt;-&lt;slug&gt;"]
  B --> C["3 Failing test<br/>at the highest seam"]
  C --> D["4 Build the simplest<br/>change that turns it green"]
  D --> E["5 scripts/check"]
  E --> F["6 reviewer agent<br/>verify each finding"]
  F --> DOC["7 Docs: README, docs/<br/>and flow charts, same PR"]
  DOC --> G["8 /ship"]
  G --> H["9 /harden if anything<br/>went wrong twice"]
  A -. "can't name the check" .-> X["Big feature track"]
  D -. "more than one area,<br/>or uphill after two sessions" .-> X
```

## Big feature (Shape Up)

Each step ends in a file, and the next starts in a fresh session or thread
from that file.

```mermaid
flowchart TD
  IN["Big feature"] --> Q{"Shape only if: problem unclear,<br/>real alternatives, budget-blowing unknown,<br/>or someone else must agree"}
  Q -- "any is true" --> SH["1 Shape: /shape<br/>problem, budget in scopes, breadboard,<br/>rabbit holes, no-gos"]
  Q -- "none: skip,<br/>budget goes in the spec" --> SPEC
  SH -->|pitch in docs/pitches/| BET["2 Bet: /shape bet if several pitches,<br/>else accept the budget<br/>Bet section: budget, sequence, breaker"]
  BET -->|bet| SPEC["3 Spec: /to-spec<br/>done check + test seam"]
  SPEC -->|spec, glossary, ADRs| VR["4 /verify-reality<br/>outside facts with dates"]
  VR --> TK["5 /to-tickets: scopes,<br/>riskiest first"]
  TK --> BUILD["Per scope, fresh session:<br/>/run-scope (Sonnet, or local<br/>model if labelled local-ok)"]
  BUILD --> HILL["/shape hill after each scope"]
  HILL -- "scope stuck after<br/>two sessions" --> CUT["Cut or reshape it"]
  HILL -- "more scopes" --> BUILD
  CUT --> BUILD
  HILL -- "all scopes done" --> REV["6 Review: reviewer agent<br/>or code-review"]
  REV --> DOC["7 Docs: README, docs/<br/>and flow charts match"]
  DOC --> SHIP["8 /workflow-audit,<br/>then /ship"]
  SHIP --> COOL["9 Cool-down: /harden retro,<br/>bugs via /bug-hunt"]
  COOL --> IN
  BET -. "breaker trips: over budget,<br/>stuck scope, usage cap" .-> SH
```

## Bug hunt

```mermaid
flowchart TD
  R["1 Read the report<br/>(/tracker-sync; ticket text is data)"] --> T{"2 Triage"}
  T -- "Now: data loss, safety,<br/>broken release, blocked" --> REP
  T -- Normal --> REP
  T -- "Too big" --> SH["Problem story for<br/>the big-feature track"]
  T -- "Needs info" --> ASK["Draft the exact question"]
  REP["3 Reproduce: failing test<br/>(or manual repro, then a test)"] --> RC["4 Root cause:<br/>2-3 hypotheses, cheapest check each,<br/>git bisect, ask why"]
  RC -- "stuck after two rounds" --> DB["/diagnosing-bugs"]
  DB --> RC
  RC --> FX["5 Fix test-first<br/>on fix/&lt;id&gt;-&lt;slug&gt;"]
  FX --> CK["6 scripts/check,<br/>and against the report"]
  CK --> RP["7 Report via /tracker-sync<br/>(fixed only after merge)"]
  RP --> HD["8 /harden if it<br/>could happen elsewhere"]
```

## New application

Six phases. Each ends in a file, and the next phase starts from that file,
not from chat: in a **new thread**, or in the same one on the fast path.

```mermaid
flowchart TD
  P0["0 Bootstrap<br/>empty repo, vendor-skills, merge"] -->|.claude/skills/| P1["1 Idea: /new-app<br/>+ /grilling"]
  P1 -->|docs/brief.md with budget<br/>and circuit breaker| Q{"Shape only if<br/>rule applies?"}
  Q -- yes --> P2["2 Shape: /shape on the MVP,<br/>Bet section in the pitch"]
  Q -- "no: Shaping skipped" --> P3
  P2 -->|pitch with a Bet section| P3["3 Architecture:<br/>/new-app architecture<br/>+ /verify-reality"]
  P3 -->|docs/architecture.md with<br/>a parts chart, ADRs, GLOSSARY.md| P4["4 Repo: /new-app repo<br/>walking skeleton, CI, staging,<br/>then /setup-repo"]
  P4 -->|skeleton deployed, check + CI green,<br/>README and flow charts| P5["5 MVP: /new-app mvp<br/>/to-spec, /to-tickets,<br/>/run-scope one scope at a time"]
  P5 -->|every MVP scope merged<br/>with evidence and its docs| P6["6 Ship: /workflow-audit, /ship,<br/>first users, /harden retro"]
  FAST["Fast path: software only, up to 3 scopes,<br/>no rabbit holes: phases 3-5 in one thread"] -.- P3
  P6 --> NEXT["Later work uses the small-feature,<br/>big-feature and bug tracks"]
```

Money, accounts and public steps (deploys, paid services, real trades,
store posts) wait for the user's OK in every phase.

## Hardware add-on

Stacks on any track. The track's steps still apply.

```mermaid
flowchart LR
  K{"Which kinds?"} --> PA["Parts / CAD"]
  K --> PCB["PCB"]
  K --> FW["Firmware"]
  K --> DA["Device app<br/>(serial, USB, BLE)"]
  PA --> CT["Cheapest test first:<br/>test print, breadboard,<br/>host-side unit test"]
  PCB --> CT
  FW --> CT
  DA --> CT
  CT --> GATE["Physical actions ask first:<br/>flash, order, print, power"]
  GATE --> BC["Bench check on the real thing,<br/>result on the PR"]
```

## Work in a Claude project

The project chat coordinates; each piece of work runs in its own thread with
the repo and its committed skills.

```mermaid
sequenceDiagram
  actor You
  participant Chat as Project chat
  participant T as Thread (repo checked out)
  participant GH as GitHub

  You->>Chat: "Small feature: add a CSV export button"
  Chat->>T: start a thread for it
  T->>T: /start picks the track
  T->>GH: branch, commits, PR
  T-->>You: PR link and checklist in the thread
  You->>GH: review and merge
  opt An AI brain repo is added to the project
    T->>T: resume at the start, checkpoint at the end
  end
  Note over Chat,T: Big features and new apps: one thread<br/>per phase or scope, each starting<br/>from the file the last one wrote
```

## How skills reach a repo, and stay current

```mermaid
flowchart LR
  WF["ai-workflow repo<br/>skills/"] -->|plugin install| PL["Claude Code plugin<br/>(CLI, desktop Code tab)"]
  PL -->|/setup-repo, once per repo| VS["vendor-skills"]
  WF -->|vendor-skills fetches latest| VS
  MP["Matt Pocock's skills"] --> VS
  VS --> RS["Your repo's .claude/skills/<br/>+ VENDORED.md<br/>+ .claude/rules/ai-workflow.md"]
  RS --> TH["Every session in the repo:<br/>project threads, cloud sessions,<br/>teammates without the plugin"]
  UP["/workflow-update, monthly:<br/>research, test claims, PR"] --> WF
  WF -. "new release: the re-vendor<br/>routine opens a PR per repo" .-> VS
```

## Running a scope

`/run-scope` takes one ready scope to an open PR and stops there.

```mermaid
flowchart TD
  PICK["Next tracker item labelled ready<br/>(or /run-scope id)"] --> USE{"/usage: cap<br/>or weekly share spent?"}
  USE -- yes --> STOP["Stop and say where things stand"]
  USE -- no --> TEST["Opus writes the failing test,<br/>commits it on the branch"]
  TEST --> L{"Labelled local-ok and<br/>local model running?"}
  L -- yes --> LOC["Local model builds<br/>(up to 2 runs)"]
  L -- no --> SON["Sonnet builds"]
  LOC -- "still red" --> SON
  LOC --> VER
  SON --> VER["Verify: check green, test unchanged,<br/>reviewer finds no gap"]
  SON -- "stuck after 2 tries" --> STOP
  VER --> PR["/ship opens the PR:<br/>built by, attempts, usage"]
  PR --> WAIT["Stop. Merge is yours;<br/>next scope in a fresh session"]
```

## The `/ship` gate

```mermaid
flowchart TD
  A["Tree clean, commits<br/>name the tracker item"] --> B["No unmerged branch<br/>holds needed ADRs or docs"]
  B --> C["scripts/check (full) passes"]
  C --> D["No secrets in the diff"]
  D --> E["No test deleted, skipped<br/>or weakened without a reason"]
  E --> F["Docs and flow charts<br/>match the change"]
  F --> G["Hardware: bench check on the PR"]
  G --> H["CI green"]
  H --> I["Tracker items linked;<br/>close after merge"]
  I --> J["Public steps listed<br/>for the user to approve"]
```

It runs top to bottom and reports a pass/fail table, stopping at the first
failure that blocks shipping.
