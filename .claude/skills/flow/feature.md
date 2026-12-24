# Feature flow

New or changed behaviour in a repo that exists. The tracks stay the
source of truth: this page orders them and marks the stops. A small
feature is one thread; a big one starts a new thread at each **New thread**
mark (`${CLAUDE_SKILL_DIR}/handoff.md`).

1. **Size it** by `/start`'s rule: small (one area, nothing existing
   changes) or big. Unsure: small, and say so.
2. **Write it down** on the tracker item (`/tracker-sync`), or the PR body
   without one: the problem, what done looks like, the one check that
   proves it, the test seam. Can't name the check: it's big.
3. **Big only:** follow `${CLAUDE_SKILL_DIR}/../start/tracks/big-feature.md`
   steps 1 to 4: shape only by `/shape`'s rule (if you did, **New
   thread** now), then the spec and `/verify-reality`. Then `/to-tickets`
   with the done check on every scope.
   **Stop: Plan.** Write their yes in the spec, then **New thread** for
   the first scope, without asking again.
4. **Build each scope** by `${CLAUDE_SKILL_DIR}/../run-scope/SKILL.md`, one
   at a time, riskiest first: failing test committed, build (Sonnet or the
   local model), `scripts/check` green, test untouched, reviewer agent,
   docs and flow charts in the same PR. Small features are one scope.
5. **Open the PR** through `/ship`'s gate. Stacked on another open PR?
   Base it on that branch and say so in the body.
6. **Stop: Merge.** With teammates reviewing, wait on their review and
   fix what they ask; check a bot's finding before acting on it. Touches
   a machine: **Stop: Safety** before any build reaches hardware.
7. **Hardware or field** (`/hardware`): **Stop: Bench or field.** No
   hardware to test on: mark the item blocked on hardware, with the sim or
   test evidence, and move on to the next scope.
8. **After the merge:** **New thread** for the next scope (back to 4) or,
   when a big feature's last one is in, for the audit, ship and retro
   (`/shape hill` before each handover). That last thread (a small feature:
   this one) runs the deploy steps that are part of the change and
   reversible (copy the built page to the server the README names, restart
   the service).
9. **Retro** (`${CLAUDE_SKILL_DIR}/retro.md`); big features also run
   `/harden retro`.
