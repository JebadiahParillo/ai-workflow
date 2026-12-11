# Routines

Scheduled tasks that keep work moving while you're away, each one small
and stopping at a PR or a report. Set them up with `/schedule` in the CLI,
or at claude.ai/code/routines. Run `/unattended-run` on each one first, and
watch its first few runs.

## Nightly: run the next scope

Runs one ready scope for each Now item, until the week's usage share is
spent.

- **When:** nightly, on the repo of each Now item.
- **Prompt:**
  "Run `/run-scope` on the next item labelled `ready`. Stop if `/usage`
  shows this project's weekly share is spent, if no item is ready, or if a
  PR from an earlier run is still open. Report in one line: the PR link, or
  why nothing ran."
- **Model:** Opus (it switches to Sonnet to build). `local-ok` scopes are
  skipped in a cloud routine, because it can't reach your PC. Run those
  from a desktop scheduled task on the PC.
- **Stop:** one scope per run; the plan's spend limit for routines.

## Daily: what needs you

One message a day instead of one from every thread.

- **When:** each morning.
- **Prompt:**
  "List, across these repos, everything waiting on me: open PRs to review
  or merge, questions in open issues addressed to me, hardware or bench
  checks named in PRs. One line each with a link, oldest first. Then the
  Now list and each item's usage share left. No other text."
- **Where it lands:** an issue comment, or a pinned issue updated in place.

## After a release: re-vendor the skills

- **When:** on a new ai-workflow release (a GitHub release event), or weekly.
- **Prompt:**
  "In each repo listed, run ai-workflow's `skills/setup-repo/scripts/vendor-skills`
  on a branch `chore/vendor-skills-<version>`, run `scripts/check`, and open
  a PR titled 'Update ai-workflow skills to <version>'. Skip a repo whose
  `.claude/skills/VENDORED.md` already names that version."
- **Stop:** one PR per repo; it never merges.
