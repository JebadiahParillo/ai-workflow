# Flows: one request, the whole track

Type `feature:`, `bug:` or `project:` and what you want. The
[`flow`](../skills/flow/SKILL.md) skill runs the matching track from start
to finish: it calls each skill itself, keeps going between steps, and
stops only where you're needed. You never type the next skill. Each step
runs in its own thread.

```mermaid
flowchart TD
  M["feature: / bug: / project:"] --> R["Resume from the brain<br/>read last lessons"]
  R --> K{"Which flow?"}
  K -- feature --> F["Size, write it down"]
  F -- big --> P(["Stop: plan"])
  F -- small --> B
  P --> B["Each scope: failing test, build,<br/>check, review, docs, PR"]
  K -- bug --> T["Triage, reproduce,<br/>root cause, fix test-first"]
  T --> B2["Check, review, docs, PR"]
  K -- project --> Q(["Stop: brief questions"])
  Q --> A(["Stop: bet and architecture"])
  A --> S["Skeleton, then each MVP scope<br/>runs the feature flow"]
  B --> MG(["Stop: merge"])
  B2 --> MG
  S --> MG
  MG --> H{"Machine or site?"}
  H -- yes --> BF(["Stop: bench or field"])
  H -- no --> D["Deploy steps, checkpoint"]
  BF --> D
  D --> RT["Retro: 3 lines"]
  RT -. "same lesson twice" .-> PR["PR to ai-workflow"]
```

## Where it stops

| Stop | When |
| ---- | ---- |
| Plan | Big feature; a new project's bet and architecture, with every money, account and public step listed up front |
| Questions | A new project's brief, or a bug that needs info: all questions in one batch |
| Merge | Every PR, unless the repo merges itself |
| Safety | Code that moves machines or guards people |
| Bench or field | A change only real hardware or a site can prove |
| Release or ship | Tags, installers, deploys to users, public posts |

Everything else runs: sizing, spec, tests, builds, review, docs, the PR,
and checkpoints. Anything not reversible is a stop even if the table
misses it.

## A new thread for each step

Long threads get slower and less careful, so a step ends by writing its
file, and the next step starts in a new thread from that file
([handoff](../skills/flow/handoff.md)).

| Flow | Threads |
| ---- | ------- |
| Small feature, bug | One, from request to merge, unless it fills up |
| Big feature | Shape (if needed), spec and scopes, one per scope, ship and retro |
| New project | Brief, shape (if needed), architecture, skeleton, MVP spec and scopes, one per scope, ship and retro |

```mermaid
flowchart LR
  T1["Thread: one step"] --> F["Writes its file or PR,<br/>with any yes you gave"]
  F --> ST(["Its stop, if it has one"])
  ST --> CP["Checkpoint"]
  CP --> Q{"In a Claude project?"}
  Q -- yes --> C["The project's main chat<br/>starts the next thread"]
  Q -- no --> L["You paste the handoff<br/>into a new session"]
  C --> T2["New thread: next step,<br/>starting from the file"]
  L --> T2
```

Inside a step, [two rules](../skills/flow/context.md) keep the thread
small. Bulk work (reading many files, test logs, builds) goes to subagents
that return short answers. And at 150,000 tokens in context, the step
writes down where it stands and continues in a new thread. The limit is a
fixed number, not a share of the window, because quality drops at about
the same size however big the window is.

In a Claude project you do nothing between threads. In the CLI or a single
session, the step ends with a short handoff to paste into a new one.

## Many items at once

A research report with fifty ideas, or a pile of field reports, goes
through [intake](../skills/flow/intake.md) first: one tracker item drafted
for each, one reply from you to keep or drop them, and each kept item runs
its own flow when you start it.

## It gets better each run

Every run ends with a three-line [retro](../skills/flow/retro.md): where it
stopped, what broke, and one lesson with a short tag. A lesson seen twice
becomes a PR to this repo for you to merge. Course or article notes go in
the same log, tried on the next run and kept only if they helped.

With an [AI brain](ai-brain.md), the log is `claude/flows/runs.md` and
each stop and PR checkpoints the project by itself. Without one, the log
is `docs/flow-runs.md` in the repo.

## When a session ends mid-step

Waiting on a merge with nothing to wake the session: it checkpoints and
leaves one line to send later, `/flow resume <project>`, which picks up at
the next step.

## The tracks are still the source

The flow orders the [tracks](../skills/start/tracks/) and the skills; it
doesn't replace them. `/start` and the separate skills still work when you
want to run one step by hand.
