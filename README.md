# ai-workflow (v5.1)

A Claude Code plugin for taking work from idea to shipped, with one path for
small features, one for big features, one for bugs, one for building a new
application from an idea, and extra steps when hardware is involved. Built on Basecamp's [Shape Up](https://basecamp.com/shapeup)
and [Matt Pocock's skills](https://github.com/mattpocock/skills), which
install with it.

Read these docs as a website: <https://jebadiahparillo.github.io/ai-workflow/>

## Install (once)

In Claude Code (the desktop app's Code tab, or the CLI):

```
/plugin marketplace add mattpocock/skills
/plugin marketplace add JebadiahParillo/ai-workflow
/plugin install ai-workflow@ai-workflow
```

Matt Pocock's skills install automatically as a dependency. Then connect
GitHub and your tracker (see [Claude features](docs/claude-features.md)).
The plugin is what lets you run `/setup-repo` in a new repo; after that,
the repo carries its own copy of the skills.

## Set up a repo (once per repo)

Open the repo and run `/setup-repo`. It asks three questions (tracker,
hardware, Windows), then writes a short CLAUDE.md, `scripts/check`, safety
rules, a Stop hook and a reviewer, and proves they work. It also commits the
skills into the repo's `.claude/skills/`, so every session in the repo has
them: Claude project threads, cloud sessions and teammates without the
plugin. To update them later, re-run
`skills/setup-repo/scripts/vendor-skills` (from the plugin, or from the
copy in your repo) and commit.

Working in a Claude project? Skills run in threads, not in the project chat.
See [Using a Claude project](docs/projects.md).

## Do the work

Type `feature:`, `bug:` or `project:` and what you want, and the
[flow](docs/flows.md) runs the whole track, stopping only for your plan
approval, merges, safety and bench or field checks. Or type `/start` (or
just describe the work) to pick a track and run its steps yourself. To see a track step by step first, open its
[walkthrough](docs/walkthroughs/README.md), or see them all at a glance in
the [flow charts](docs/flowcharts.md).

| What it is | Track | Roughly |
| ---------- | ----- | ------- |
| **Small feature**: about bug-fix size, one area, nothing existing changes | [small-feature](skills/start/tracks/small-feature.md) | One session: write it down, test first, build, check, review, docs, `/ship` |
| **Big feature**: a structural change or a new capability | [big-feature](skills/start/tracks/big-feature.md) | `/shape` only if it isn't settled, budget in scopes, spec, `/verify-reality`, build in scopes, review, docs, `/workflow-audit`, `/ship`, `/harden retro` |
| **Bug**, or hunting for a cause | [`/bug-hunt`](skills/bug-hunt/SKILL.md) | Reproduce, find the root cause, fix test-first, report, `/harden` |
| **New application**: a whole new app from an idea, no code yet | [new-app](skills/start/tracks/new-app.md) | Empty repo with skills, `/new-app` brief (budget in scopes), `/shape` the MVP if needed, `/new-app architecture`, `/new-app repo` (walking skeleton, `/setup-repo`), `/new-app mvp` in scopes, `/workflow-audit`, `/ship` |
| **Hardware too** (adds to any track) | [`/hardware`](skills/hardware/SKILL.md) | Parts and CAD, PCB, firmware, or a device app; ends with a [bench check](skills/hardware/kinds/bench-check.md) |

## Skills

| Skill | Use it to |
| ----- | --------- |
| `/flow` | Run a whole feature, bug or project from one request (`feature:`, `bug:`, `project:`) |
| `/start` | Pick the track for new work |
| `/setup-repo` | Set up a repo once |
| `/new-app` | New application: the brief, then `architecture`, `repo` and `mvp` phases |
| `/shape` | Shape unsettled work into a pitch (with a rule for when to skip it); `/shape bet` to choose; `/shape hill` for progress |
| `/bug-hunt` | Fix a bug or find its cause |
| `/hardware` | Add hardware steps: parts, PCB, firmware, device apps, bench checks |
| `/verify-reality` | Check outside facts (parts, sizes, versions, links) against sources |
| `/research-to-issues` | Research similar products and file pickable enhancement issues under one summary |
| `/visual-refine` | Turn a sketch, photo or screenshot into a clean visual |
| `/ship` | Gate before a PR or release, including docs and flow charts that no longer match |
| `/harden` | Turn a mistake into a guard; `/harden retro` after a big feature |
| `/tracker-sync` | Read and write GitHub Issues, YouTrack, Basecamp or another tracker |
| `/workflow-audit` | Check a repo against its track: each phase's evidence done, missing or not yet due |
| `/run-scope` | Take one ready scope to an open PR, built by Sonnet or a local model |
| `/unattended-run` | Pre-flight before anything runs while you're away |
| `/workflow-update` | Monthly: research what's new and open a PR to this repo |

From Matt Pocock's skills the tracks use `/tdd`, `/to-spec`, `/to-tickets`,
`/implement`, `/grill-with-docs`, `/prototype`, `/diagnosing-bugs` and his
`code-review` (`/mattpocock-skills:code-review` from the plugin; in a repo
with committed skills, the project's `/code-review`).

## More

- [Walkthroughs](docs/walkthroughs/README.md): a step-by-step slideshow for
  each track, with a Present mode.
- [Flows](docs/flows.md): one request runs the whole track, one thread per
  step, with the stops, the retro and how it improves itself.
- [Flow charts](docs/flowcharts.md): every track, `/start`'s routing, project
  threads and how skills reach a repo, one diagram each.
- [Using a Claude project](docs/projects.md): setup, starting work from the
  chat, and how threads map to the tracks.
- [Claude features](docs/claude-features.md): projects, threads, memory,
  hooks, plugins, scheduled tasks, and when to use each.
- [Guardrails](docs/guardrails.md): review, security, unattended runs, and
  what to do when things go wrong.
- [Planning by priority and usage](docs/planning.md): one Now/Next/Parked
  list, usage as the budget, no time estimates.
- [Local model](docs/local-model.md): build `local-ok` scopes on your own
  GPU while Claude plans and reviews.
- [Routines](docs/routines.md): the nightly scope run, the daily "what needs
  you" digest, and re-vendoring skills after a release.
- [Using an AI brain](docs/ai-brain.md) (optional): resume a project from
  a private notes repo when a thread starts, and checkpoint it when the
  thread ends.
- [Token use](docs/tokens.md): how the plugin stays cheap, and habits that help.
- [Working fast](docs/working-fast.md): cutting the time work waits on you,
  and Claude Code beyond the desktop app (auto mode, background agents,
  `claude -p`, scheduled tasks, Remote Control).
- [Learning](docs/learning.md) and [sources](docs/sources.md).
- [CHANGELOG](CHANGELOG.md), including moving from v2.

Keep it current: schedule `/workflow-update` monthly (`/schedule`) on this
repo. `scripts/check` lints the skills; CI runs it on every PR.

## Credits

The tracks lean on [Matt Pocock's skills](https://github.com/mattpocock/skills)
(MIT, © 2026 Matt Pocock), installed from his own marketplace as a plugin
dependency, not copied here. The shaping, betting and hill-chart ideas come
from Basecamp's [Shape Up](https://basecamp.com/shapeup) by Ryan Singer.

Licence: MIT.
