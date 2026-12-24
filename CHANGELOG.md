# Changelog

## v5.1.0 (2026-12-24)

Each step of a flow runs in its own thread.

- **[Handoff](skills/flow/handoff.md).** `/flow` no longer keeps a whole run
  in one session with subagents. A step ends by writing its file, then
  starts the next step's thread: through the project's main chat in a Claude
  project, or with a short handoff to paste elsewhere. The page lists what
  counts as a step. A small feature or a bug fix is still one thread.
- **[Small threads](skills/flow/context.md).** Bulk reading, test logs and
  builds go to subagents that return short answers. At 150,000 tokens in
  context, a step writes down where it stands and continues in a new
  thread, small features and bugs included.
- **Approvals are written down.** A yes at a stop goes in the pitch or spec,
  since the next thread can't see the chat it was given in.
- **Fast path** for small new apps now only skips shaping. It no longer runs
  phases 3 to 5 in one thread.

To update a repo: re-run `vendor-skills` and commit.

## v5.0.0 (2026-12-23)

Flows: one request runs a whole feature, bug fix or new project, the same
way every time, and each run makes the next one better.

- **[`/flow`](skills/flow/SKILL.md)**, started by `feature:`, `bug:` or
  `project:`. It calls each skill itself (reading the user-run ones and
  following them), keeps going between steps and stops only for a plan,
  batched questions, merges, safety reviews, bench or field results and
  releases. See [Flows](docs/flows.md).
- **Built from real runs.** The stops and steps come from testing the
  tracks against 28 projects' history: money and parts steps listed at the
  plan stop, vendor rules checked before design, a release step for
  projects that ship builds, a bet-end check instead of a silent lapse,
  and an intake pass for many ideas at once.
- **Automatic checkpoints** with an AI brain: at every stop and when a PR
  opens or merges, without an offer.
- **Retro on every run**: three lines in a runs log; a lesson seen twice
  becomes a PR to this repo.
- `/start` and the tracks still work by hand and point to `/flow`.

To update a repo: re-run `vendor-skills` and commit.
## Unreleased

- **`/research-to-issues`.** Researches similar products, builds a parity matrix
  and files individual enhancement issues under one summary issue, for
  general and niche audiences, with generic searches and no time estimates.

## v4.4.0 (2026-12-23)

An optional AI brain: a private notes repo that keeps each project's state,
so a fresh thread can pick the project back up.

- **[Using an AI brain](docs/ai-brain.md).** What a brain needs to offer
  (resume, checkpoint, capture), how to connect it to a Claude project or
  a local session, where it fits in each track, and how to build your own
  on the new-application track.
- **`/start`** offers to resume from the brain when one is checked out
  and tracks the project.
- **Every track** has one line on when to offer a checkpoint: each step's
  or phase's thread for big features and new apps, the PR for small
  features and bugs.
- No brain, no change: both are skipped. The brain's own skills stay in
  its repo; `vendor-skills` doesn't copy them.

To update a repo: re-run `vendor-skills` and commit.


## v4.3.0 (2026-12-11)

Plan by priority and usage instead of time, let the workflow pick models,
and run one scope from tracker item to PR on its own, optionally on a local
model.

- **No time estimates.** A new always-on rules file,
  `.claude/rules/ai-workflow.md`, written into each repo by `vendor-skills`:
  no durations anywhere, usage is the budget, model by step, work only on
  Now items. `scripts/check` fails any budget, appetite or circuit breaker
  set in hours, days, weeks or months.
- **[Planning by priority and usage](docs/planning.md).** One
  Now/Next/Parked list with at most two Now items, the week's `/usage` split
  between them, and a restart from the top of Now when the limit resets.
- **`/run-scope`.** Takes the next `ready` scope to an open PR: checks
  usage, Opus writes and commits the failing test, Sonnet builds (or a local
  model, for `local-ok` scopes, with Sonnet as the fallback after two red
  runs), verifies the test wasn't touched, and records built-by, attempts
  and usage in the PR. It never merges. The big-feature and new-app build
  steps use it, one scope at a time.
- **Models picked for you.** `model` and `effort` in the frontmatter of
  the user-run skills (`/shape` Opus, `/ship` and `/workflow-audit` Haiku,
  `/setup-repo` and `/workflow-update` Sonnet); small features and bugs
  start on `opusplan`.
- **[Local model](docs/local-model.md).** What to label `local-ok`, which
  models fit a 16 GB card with Claude Code's 64K context, and the Ollama
  setup on Windows.
- **[Routines](docs/routines.md).** A nightly scope run, a daily "what
  needs you" digest, and re-vendoring the skills after each release.
- `/unattended-run` asks for a usage cap. The new-app MVP step builds one
  scope at a time instead of in parallel threads.

To update a repo: re-run `vendor-skills` and commit; it now also writes
`.claude/rules/ai-workflow.md`.

## v4.2.0 (2026-12-09)

Shaping is optional, budgets are in scopes instead of weeks, and a new page
on cutting the time work waits on you. Closes #10 and #11.

- **Shape only if.** `/shape` now starts with a rule: shape when the
  problem isn't pinned down, there are real alternatives, an unknown could
  blow the budget, or someone else must agree. Otherwise skip to the spec
  and write "Shaping skipped: <reason>"; `/workflow-audit` reports that as
  skipped, not missing. With one candidate pitch and one decider, the bet
  is accepted in the shaping session and `/shape bet` is skipped.
- **Budget, not dates.** Appetite is now a budget: up to 3 scopes (small
  batch) or 8 (big), 2 sessions per scope, and an optional usage cap. The
  circuit breaker is a done check ("tested on my phone") plus trip
  conditions (over budget, a scope stuck after two sessions, usage cap
  spent). Plans are a sequence, riskiest first. Real lead times (parts,
  fab, a device) are listed as dependencies with dates. Hill charts update
  after each scope, not weekly. Small features and bug triage escalate on
  sessions, PRs and areas instead of days.
- **Bet section in the pitch.** `templates/pitch.md` has a `## Bet`
  section, the record when there's no tracker yet (new-app phases 1 to 3).
  `/shape bet` hands off to the track's next step: `/to-spec` for a big
  feature, `/new-app architecture` for a new app.
- **New-app fast path.** A software-only MVP of up to 3 scopes with no
  rabbit holes skips phase 2 and runs phases 3 to 5 in one thread; each
  phase still writes its file.
- **[Working fast](docs/working-fast.md).** Five habits that cut waits on a
  person, and Claude Code beyond the desktop app: auto mode, agent view and
  background sessions, `claude -p`, `/goal`, cloud scheduled tasks, Remote
  Control and PR auto-fix. The retro now asks where work waited on a
  person.
- Tracker template drops cycle length and cool-down.

### Moving from v4.1

Nothing breaks. Re-run `vendor-skills` in each repo with committed skills.
Pitches and briefs with a time appetite still work; write new ones with a
budget.

## v4.1.0 (2026-11-30)

Docs are a step of every track, and a new audit checks that no phase was
skipped.

- **Docs step.** Every track now has one: README, `docs/` and **Mermaid
  flow charts** change in the same PR as the work. `/ship`'s docs page
  became "Docs and flow charts": what a repo keeps current, how to find and
  update the charts a change touches, and "Docs: no change needed" in the
  PR when nothing does. Small feature gains step 7 (Docs), big feature
  step 7 (Docs) before ship, and bug hunt fixes docs that described the
  bug.
- **New application.** Architecture draws the parts as a Mermaid chart (the
  template has a starter). Repo setup adds a README and `docs/` with the
  parts chart and the skeleton's flow. Each MVP scope updates its docs, and
  ship waits until the README and charts describe what ships.
- **`/workflow-audit`** (user-run, so it adds nothing to the always-loaded
  descriptions). Reads the repo's track and lists each phase's evidence
  (brief, pitch, bet, architecture and ADRs, check and CI, spec, scopes,
  hill updates, docs, ship, retro) as done, missing, skipped or not yet
  due, with the step that closes each gap. Read-only. Run it when a phase
  starts and before ship on the new-app and big-feature tracks.
- The tracks now name `GLOSSARY.md`, the file Matt's `domain-modeling`
  writes, instead of `CONTEXT.md`. The audit accepts either.
- Walkthroughs gain the docs slides and the audit.

### Moving from v4.0

Nothing breaks. Re-run `vendor-skills` in each repo with committed skills
so threads get `/workflow-audit` and the docs step.

## v4.0.0 (2026-11-30)

A fourth track, and the walkthroughs are back.

- **New application track.** `/start` now offers "new application": a whole
  app from an idea. Six phases, each ending in a file and starting in a
  fresh thread: bootstrap (empty repo with the skills committed), idea
  (`/new-app` writes `docs/brief.md`), shape (`/shape` and `/shape bet` on
  the MVP), architecture (`/new-app architecture`, with `/verify-reality`
  and ADRs), repo setup (`/new-app repo`: a walking skeleton, CI, staging,
  then `/setup-repo`), MVP in scopes (`/new-app mvp`), and ship.
- `/new-app` is user-run (`disable-model-invocation`), so it adds nothing to
  the always-loaded descriptions; it reads one phase page at a time.
- **Walkthroughs.** `docs/walkthroughs/` has a step-by-step slideshow for
  each track (small feature, big feature, bug hunt, new application) and the
  hardware add-on, rebuilt from the v2 "Idea to Shipped" deck for v4. On the
  docs site, arrow keys move between slides and Present shows one per
  screen.
- [Using a Claude project](docs/projects.md) adds how to start a new app in
  its own project, with paste-ready project instructions.
- `/workflow-update` now updates the walkthroughs instead of listing deck
  slides. `scripts/check` also lints commands named in `docs/` subfolders.

### Moving from v3

Nothing breaks. Update the plugin, then re-run `vendor-skills` in each repo
with committed skills (in a project: "Re-run vendor-skills and open a PR")
so threads get `/new-app` and the new `/start`.

## v3.2.0 (2026-11-29)

- Skills are committed into each repo. `/setup-repo` runs
  `vendor-skills`, which copies the ai-workflow skills and the 13 Matt
  Pocock skills the tracks use into `.claude/skills/`, with his licence and
  a `VENDORED.md` list. Project threads, cloud sessions and teammates
  without the plugin all get `/start`. Re-run the same script to update.
- This repo carries its own copy, so its project threads have the skills.
  `scripts/check` fails when the copy drifts from `skills/`.
- In a repo with committed skills, you don't need the plugin enabled too;
  having both lists every skill twice.

## v3.1.0 (2026-11-29)

- New page, [Using a Claude project](docs/projects.md): why skills don't run
  in the project chat, setup (repo, skills where threads run, instructions,
  memory), how to start work from the chat, and how threads map to tracks.
- `/setup-repo` points project users to it.

## v3.0.0 (2026-11-29)

Easier setup, separate tracks, and fewer tokens.

- **One entry point.** `/start` asks "small feature, big feature or bug?" and
  "hardware too?", then loads only that track's page.
- **Tracks.** Small feature (one session, no Shape Up paperwork), big feature
  (Shape Up: shape, bet, spec, verify, build in scopes, review, ship, retro),
  and bug hunt (reproduce, root cause with hypotheses and bisect, fix
  test-first, harden).
- **Hardware add-on.** `/hardware` with one page each for parts and CAD,
  PCBs, firmware and device apps, and a bench check that works without a
  test rig (Claude writes the checklist, you run it) or with one.
- **Install.** Matt Pocock's skills install as a plugin dependency, credited
  in the README. `/setup-repo` asks three questions up front, then runs
  without stopping.
- **Claude features.** New page on projects, threads, project memory,
  connectors, hooks, plugins, scheduled tasks, Docs and the desktop app.
- **Tokens.** Descriptions cut to one or two lines (lint fails over 250
  characters); user-run skills hide their description; detail moved into
  pages loaded on demand. Always-loaded skill descriptions drop from about 4,100 to 1,300 characters.
- **Trackers.** Any tracker with a connector or CLI can be added through
  `.claude/tracker.md`.
- WORKFLOW.md is replaced by the README, the track pages and
  `docs/guardrails.md`, `docs/claude-features.md` and `docs/tokens.md`.
- Versioning: point releases (3.x) for new steps, kinds or fixes; a v4 only
  when a track is added or removed, the install changes, or repos need
  `/setup-repo` again.

### Moving from v2

Reinstall the plugin (Install in the README). Repos set up with v2 keep
working; their `scripts/check`, hooks and `.claude/tracker.md` are
unchanged. Renamed and merged skills:

| v2 | v3 |
| -- | -- |
| `harness-setup` | `/setup-repo` |
| `ticket-to-fix` | `/bug-hunt` (adds the root-cause steps) |
| `hardware-loop` | `/hardware` |
| `betting-table` | `/shape bet` |
| `hill-chart` | `/shape hill` |
| `ship-checklist`, `docs-sync` | `/ship` |
| `feature-retro` | `/harden retro` |
| WORKFLOW.md stages 0 to 8 | The big-feature track |

v2's full WORKFLOW.md is in git history at commit `ec0ffda`.

## v2 (2026-11-16)

From a research pass over Anthropic's Claude Code docs and talks, practitioner
write-ups (Hashimoto, Willison, Beck, Osmani, Cherny, Huntley, Böckeler) and
recent studies. Sources in docs/sources.md.

- Stages follow Basecamp's Shape Up: shape (appetite, breadboards, fat-marker sketches, rabbit holes, no-gos, pitch), bet (betting table, circuit breaker, no backlog), build (one piece first, scopes, hill charts, scope hammering, done means deployed) and cool-down (bugs, feedback, retro).
- Trackers: GitHub Issues, YouTrack (official remote MCP) or Basecamp (official CLI and MCP), set per repo in `.claude/tracker.md`, with a mapping of pitches, bets, scopes, bugs and evidence to each.
- Visuals loop: people attach sketches, photos and screenshots; Claude reads them back, refines them at the stage's fidelity, and loops on their markup.
- New skills: shape, betting-table, hill-chart (with a tested SVG renderer), tracker-sync, ticket-to-fix, visual-refine.
- New stage 0, the harness: short CLAUDE.md, `scripts/check`, deny rules, a Stop hook that exits 2, a formatter hook, a read-only reviewer agent, sandbox.
- Every stage now names its done check and asks for evidence. Spec stage defines the check before code.
- Review: a reviewer that didn't write the code, "skip style", verify each finding before fixing, human review scaled to risk, `/ultrareview` for risky diffs.
- New sections: agents (when to use which), unattended runs, security (lethal trifecta), which Claude feature when, learning while shipping, failure modes and guards, improvement path with maturity levels and cadence.
- Model table updated for Opus 5.5 at medium effort by default, with effort levels per situation.
- Fixed: the ticket skill is `/to-tickets`, not `/to-issues`.
- New skills: harness-setup, harden, unattended-run, workflow-update. Rewrote verify-reality, feature-retro, ship-checklist, hardware-loop (adds firmware and HIL) and docs-sync.
- Repo installs as a Claude Code plugin. `scripts/check` lints skills and commands; CI runs it.
- New docs: learning path and sources.

## v1 (2026-11-16)

- First version, from the MacroPedal build: eight stages (Matt Pocock's flow plus "check reality" and "feedback and retro").
- Model and effort per stage, and a token budget.
- Draft skills: verify-reality, feature-retro, ship-checklist, hardware-loop, docs-sync.
