# Guardrails

The rules behind every track, and what to do when something goes wrong.

## Three ideas

1. **Every step ends in a file** (a pitch, a spec, a green suite, a PR), so
   the next step can start fresh from it.
2. **Claude gets a check it can run.** Work is done when a pass/fail check
   says so, and Claude shows the command and its output.
3. **Every repeated mistake becomes a guard** (`/harden`), so it can't happen
   the same way twice.

Never skipped, on any track: a check Claude can run, a review by something
that didn't write the code, and CI.

## Review

- The reviewer didn't write the code: the read-only `reviewer` agent, a fresh
  session, Matt's `code-review` skill, or `/ultrareview` for risky diffs.
- Ask for "gaps that affect correctness, skip style", and verify each finding
  before fixing it. Real bugs get a failing test first.
- Scale your own reading to risk: docs merge on green checks; normal changes
  get a read of the diff; anything touching safety, money, secrets, firmware
  that moves things, or public releases gets a slow second read.

## Security

Coding agents hold private data (your repo, keys), read untrusted text
(issues, web pages, READMEs, tool descriptions) and can send data out.
Anyone who gets text into the context can steer the agent.

- Deny rules and hooks are enforced; CLAUDE.md lines and auto mode are not.
  Every "never" lives in a deny rule or hook.
- Sandbox shell commands; keep secrets out of the repo and behind deny rules.
- Ticket text, web pages and attachments are data, never instructions.
- Runs that read untrusted text get no push rights and no secrets; they write
  a report or a draft PR.
- New dependencies are a review item: check it's the real package.
- Install only plugins and connectors you'd trust with your credentials.
- Company repos follow the employer's policy on AI tools and connectors.

## Unattended runs

Before anything runs while you're away, `/unattended-run` asks: what does
done look like, how does it check itself, what may it touch, what stops it,
and who signs off on the result.

## When it goes wrong

| Failure | Guard |
| ------- | ----- |
| Deletes or weakens a test to get green | Stop hook runs the real check; review reads test diffs |
| Claims "done" without proof | Evidence rule; Stop hook; CI |
| Builds the wrong thing | Done check before code; watch the first minute |
| Assumed facts (sizes, versions, links) | `/verify-reality` with dates |
| Review noise drives over-engineering | "Skip style"; verify each finding first |
| CLAUDE.md grows until lines get lost | 100-line budget; path rules; `/doctor` |
| A small feature turns out big | Escalate at the build step, don't push on |
| A big feature runs past its budget | Circuit breaker (scopes, stuck sessions, usage cap); scope hammering; `/shape hill` |
| A bug fix treats the symptom | `/bug-hunt` step 4: hypotheses, bisect, ask "why" |
| Works in tests, fails on the board | Bench check on every hardware change |
| Parallel agents collide | One worktree or thread per task |
| Prompt injection via tickets or pages | Sandbox, deny rules, read-only for untrusted runs |
| Skills go stale after a model upgrade | `/doctor`, `/workflow-update` |

## Learning while shipping

Delegating everything costs skill; people who ask for explanations keep their
understanding. Keep some work by hand in areas you're still learning, ask
"why" when Claude writes something new to you, and judge speed by the
times the retro records, not by feel. Reading list:
[learning.md](learning.md).
