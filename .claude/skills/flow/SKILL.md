---
name: flow
description: Run a whole feature, bug fix or new project from one request, start to merge, stopping only where the person is needed. Use when a message starts with "feature:", "bug:" or "project:", or asks to build, fix or start one.
---

# Flow

One request in, the whole track run for you, one thread per step. The
person says what kind of work it is and what they want. Each thread runs
one step, calls the skills itself, then starts the next step's thread
(`${CLAUDE_SKILL_DIR}/handoff.md`). The flow stops only at the stops listed
below, and the person never has to type the next skill.

## 1. Which flow

- **`feature: <what>`**: new or changed behaviour in an existing repo.
  Read `${CLAUDE_SKILL_DIR}/feature.md`.
- **`bug: <what>`**: something is broken, or the cause is unknown.
  Read `${CLAUDE_SKILL_DIR}/bug.md`.
- **`project: <what>`**: a whole new app, tool or build with no repo yet.
  Read `${CLAUDE_SKILL_DIR}/project.md`.
- **Many items at once** (a list, a research report, a backlog of
  reports): read `${CLAUDE_SKILL_DIR}/intake.md` first; each item then runs
  its own flow later.
- No prefix: pick the flow from the words and say which in one line. Ask
  only if two fit equally well.
- **Not code and not a build** (a chore, a repair, tuning a PC): say it
  isn't one of the flows and just help; no flow paperwork.

Read only the page you need. Hardware involved (a printed or machined
part, a PCB, firmware, a machine)? Also read `${CLAUDE_SKILL_DIR}/../hardware/SKILL.md`.

## 2. Before the first step

1. **Resume.** If an AI brain tracks this project, resume it now (no
   offer): its State page is where the work stands. Read the last
   lessons for this flow from its runs log (see `${CLAUDE_SKILL_DIR}/retro.md`)
   and apply the accepted ones.
2. **Repo ready?** No `scripts/check` or `.claude/settings.json`: run
   `/setup-repo` as part of the flow (new projects do this in their own
   step). Its questions are a stop.
3. **Usage.** Read `/usage`. If the week's share for this project is
   spent, stop and say where things stand.
4. Tell the person, in one line, the flow and where you'll stop for them.

## 3. Running the steps

- **Call each skill yourself.** Skills marked user-run (`/shape`,
  `/new-app`, `/run-scope`, `/ship`, `/setup-repo`, `/workflow-audit`) can't
  be called as a tool: read their `SKILL.md` (next to this skill's folder)
  and follow it here. Each step still writes its file (pitch, spec, PR), so
  the next step and `/workflow-audit` can see it.
- **A new thread per step.** Read `${CLAUDE_SKILL_DIR}/handoff.md` before
  the first step: it lists what counts as a step and how one thread starts
  the next. Never run the next step in this thread, and don't use a
  subagent in place of a new thread.
- **Keep the thread small.** Read `${CLAUDE_SKILL_DIR}/context.md` too:
  bulk reading, test logs and builds go to subagents that return short
  answers, and a step that fills the thread continues in a new one.
- **Keep going between stops.** Don't ask "shall I continue?"; hand over
  to the next thread. Small choices are yours: pick the safer one and say which in the PR.
- **Escalate by the track's rules**: a small feature that outgrows one
  area becomes big; a bug that is too big becomes a feature.
- **Watch the PR.** Where the session gets PR events (CI, reviews, merge),
  subscribe and carry on when they arrive: fix CI and review comments,
  then hand over after the merge. Otherwise end with the restart line (5).

## 4. Stops

The only places a flow waits for the person. Everything else runs.

| Stop | When | Ask |
| ---- | ---- | --- |
| Plan | Big feature, or a new project's bet and architecture | One message: scopes, done check, budget in scopes, and every money, account or public step it will need (parts, paid services, deploys) |
| Questions | A new project's brief, or a bug that needs info | All questions in one batch, each with your suggested answer |
| Merge | Every PR, unless the repo merges itself | The PR link, the check's summary line, what changed for users |
| Safety | Code that moves machines or guards people (motion, limits, interlocks, drive parameters) | Their safety review before a build reaches hardware |
| Bench or field | A change that only real hardware or a site can prove | What to try and what passing looks like; no hardware to hand: say so with the sim or test evidence |
| Release or ship | Tags, installers, deploys to real users, app-store or public posts | What goes out and where |

Anything not reversible (merge, release, money, a public post, deleting
data) is a stop even if the table misses it. At every stop: checkpoint
first (if a brain tracks the project), then ask once, in one message, with
your suggested answer.

## 5. Ending a session mid-step

Between steps, hand over (`${CLAUDE_SKILL_DIR}/handoff.md`). If the session
has to end inside a step (waiting on a merge with no PR events), checkpoint and end with one line the person
can send to carry on, such as `/flow resume plc-diff`. `/flow resume
<project>` reads the brain's State page (or the open PR and tracker item
without one), picks up at the next step and runs that step only.

## 6. Checkpoints and retro

- **Checkpoint by itself** (no offer) when a brain tracks the project: at
  each stop, when a PR opens and when it merges.
- **Retro after every run**, in the last step's thread, whatever the
  outcome: `${CLAUDE_SKILL_DIR}/retro.md`.
  This is how the flows improve; don't skip it on short runs.
