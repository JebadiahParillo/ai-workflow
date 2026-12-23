# Using an AI brain (optional)

An **AI brain** is a separate, private repo of notes that Claude and you
both read and write. For this workflow, its main job is **keeping each
project's state**: where the project stands, what was decided, and what's
next. A fresh thread can then pick a project back up without you
re-explaining it.

You don't need one. Every track works the same without a brain, and
nothing here changes how a track runs. If you have one, the tracks offer
two extra moves at thread boundaries: **resume** when a thread starts, and
**checkpoint** when it ends.

## What a brain needs to offer

The workflow doesn't ship a brain or its skills. The brain repo keeps its
own skills, and `vendor-skills` never copies them. The tracks only expect
these three things to exist when a brain is checked out:

| Move | What you say | What it does |
| ---- | ------------ | ------------ |
| Resume | `resume <project>` | Reads the project's state page and recent log from the brain's `main` branch. Replies with where the project stands, the next step and who owns it, and anything stale. Ends by asking whether that's right. |
| Checkpoint | `checkpoint` | Rewrites the state page with this session's changes (PRs, decisions, next step) and adds one log line, in a PR to the brain. |
| Capture | `note: <text>` | Drops the note into the brain's inbox word for word, for its review to file later. |

A **state page** is one short page per project: status, the next step and
its owner, recent decisions with links, and open questions. The **log** is
one line per event and is only ever appended to. Your answer to a resume
(`right`, or `wrong: <what it missed>`) goes into the log, so you can tell
whether the brain is keeping up.

## Connect it

- **Claude project:** add the brain repo in Project settings, next to the
  project's own repo. Every thread then has both repos checked out, with
  the brain's skills available. Do this once per project.
- **CLI or desktop Code tab:** open the project's repo and add a local
  clone of the brain with `--add-dir`, or with `permissions.additionalDirectories`
  in `.claude/settings.json`.
- **Plain Claude chat:** a chat can read a synced repo but can't write to
  it. Resume still works there. Checkpoint hands you the text to paste into
  a session that can write.

## Where it fits in each track

| Track | Resume | Checkpoint |
| ----- | ------ | ---------- |
| Small feature, bug | Rarely needed: it's one session | Once the PR is open or merged, if the project is tracked |
| Big feature | At the start of each step's thread, alongside the file the last step wrote | When each step's thread ends: shaped, bet, spec, each scope, ship |
| New application | At the start of each phase's thread | When each phase ends. Start tracking the project once phase 1's brief is merged |

`/start` checks for a brain, and each track page has one line saying when
to checkpoint. Both are skipped when no brain is checked out.

The file each step writes (pitch, spec, scope PR) stays the source of truth
for the work. The state page only says where things stand and points to
those files. It doesn't copy them.

## Rules worth keeping

- **When to checkpoint.** Running a step by hand, Claude offers a
  checkpoint in one line and waits for your yes. Inside a
  [flow](flows.md) you already asked for the whole run, so it checkpoints
  by itself at each stop and when a PR opens or merges.
- **Flow retros** go in the brain's runs log (ai-brain:
  `claude/flows/runs.md`), so lessons carry across projects.
- **Read from `main`.** Resume reads the brain's `main` branch, so set
  checkpoint PRs that touch only Claude's pages to merge on their own after
  checks pass. Otherwise the next resume won't see them.
- **Keep the brain private.** Note contents go only to the brain's repo
  host and to Claude, never to another service you haven't approved.
- **Employer projects:** a state page holds only what a link or PR title
  would show: status, PR and issue numbers, branch names, and decisions
  with who made them. Never put wire formats, addresses, credentials,
  customer data or copied code in it. Point to the project's own repo
  instead.

## Building your own

A brain is itself a new application, so build it on the
[new-application track](../skills/start/tracks/new-app.md). The first
example (Jeb's, private) was built that way. It's plain Markdown in a
private GitHub repo, with PARA folders and one folder that Claude owns.
Resume, Checkpoint and Capture are skills in that repo. PRs that touch
only Claude's folder merge themselves after the checks pass, and
everything else waits for review. It started from research into how
practitioners run their own second brains, and the brief's success measure
was the resume test: on most days, start a project from the brain alone
and have Claude's first reply be right.
