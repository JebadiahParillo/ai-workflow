# Working fast: less waiting on you

With Claude doing the building, most of a piece of work's calendar time is
spent **waiting on a person**: an answer, a merge, a click in a settings
page, a copy and paste between chats. This page is about cutting those
waits. Checked against Claude Code's docs on 2026-12-09; `/workflow-update`
re-checks it monthly.

## The five habits that matter most

1. **Put the whole ask in the first message.** Every follow-up after a PR
   merges is another branch, review and merge. "Build v3, and include steps
   for Claude projects, and make the skills load in threads" is one PR;
   three messages is three.
2. **Decide in advance what Claude may decide.** Write standing rules in
   the project instructions or `CLAUDE.md`: "pick the version bump by the
   CHANGELOG rule without asking", "docs-only PRs to this repo may merge
   once CI passes", "use the recommended option on reversible choices and
   tell me after". A decision card you'd answer in ten seconds is a card
   that shouldn't exist.
3. **Give Claude the access to do the step itself.** Creating a repo,
   turning on GitHub Pages, adding a repo to a project, a secret, a
   network host: each was a manual step that stalled a thread. Grant it once
   (GitHub app scopes, the environment's network policy and secrets, a
   connector) so the next thread just does it.
4. **Test the one thing Claude says it couldn't.** When a reply says "I
   haven't tested X", that's the only part that needs you before merge.
   Merging without it moves the risk to later, when it costs more.
5. **Answer in the thread doing the work.** Answers that go through another
   chat get relayed and summarised. Reply where the question was asked, and
   batch your answers to a question list in one message.

## Beyond the desktop app

The desktop app is fine for talking. These run work without you watching.

| Want | Use | Notes |
| ---- | --- | ----- |
| No approval prompts for routine work | **Auto mode** (`Shift+Tab`, the desktop mode selector, or `claude --permission-mode auto`) | A classifier blocks force pushes, production deploys, `curl \| bash` and the like. Trusted hosts and repos go in `autoMode` in `~/.claude/settings.json` (keep `"$defaults"`); `/auto-mode-setup` drafts it. Hard rules still belong in deny rules. |
| Fewer prompts in manual mode | `/fewer-permission-prompts` | Adds the read-only commands you keep approving to the allowlist. |
| Several pieces of work at once | `claude agents` (agent view), or `claude --bg "<prompt>"` | Each background session gets its own worktree. Peek and reply with `Space`; sessions keep running after you close the terminal. Keep it to one per Now item ([Planning](planning.md)), or you lose track. |
| A one-off scripted run | `claude -p "<prompt>"` with `--allowedTools`, `--permission-mode dontAsk` or `auto`, `--max-turns` | For loops over files, git hooks and CI. Try three items first. |
| Keep going until a check passes | `/goal <condition>` | A separate model checks the condition after each turn. Best for long or unattended runs. |
| Something on a timer or a GitHub event, laptop closed | `/schedule` (cloud scheduled tasks, formerly routines), or claude.ai/code/routines | Schedule, API or GitHub-event triggers. Protect `main` with a branch rule first. |
| Repeat a check inside a session | `/loop 15m <prompt>` | Lives and dies with the session. |
| Steer a local session from your phone | `/remote-control`, then the Claude mobile app | Builds and tools stay on your machine. |
| Fix CI and review comments on a PR while you're away | Cloud session PR auto-fix, or Claude in GitHub Actions (`@claude` on an issue or PR) | Reviews and merges still come back to you. |

For one scope from tracker item to open PR, use `/run-scope`; the
[nightly routine](routines.md) runs it for you. Before anything runs
unwatched, run `/unattended-run`: a done condition, a
self-check, scoped access, a cap, and a person signing off at the end.

## Where you still matter

Claude should never do these on its own, so make them quick rather than
removing them:

- **What "done" means** for this piece of work, and the budget.
- **Choices that change the goal** (which of two products to build).
- **Steps you can't take back:** merges to protected branches, production
  deploys, money, public posts, deleting data.
- **Testing on real hardware or your own device.** Batch these: one bench
  session per scope, not one per change.

## Spotting your own waits

The retro (`/harden retro`) now asks where work waited on a person. If the
same wait shows up twice, turn it into a rule, a pre-approval or a script.

Sources: [Best practices](https://code.claude.com/docs/en/best-practices),
[Permission modes](https://code.claude.com/docs/en/permission-modes),
[Agent view](https://code.claude.com/docs/en/agent-view),
[Scheduled tasks](https://code.claude.com/docs/en/routines),
[Remote Control](https://code.claude.com/docs/en/remote-control),
[GitHub Actions](https://code.claude.com/docs/en/github-actions),
[Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web).
