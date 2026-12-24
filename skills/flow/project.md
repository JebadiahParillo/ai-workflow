# Project flow

A whole new app, tool or build from an idea. Runs the new-application
track (`${CLAUDE_SKILL_DIR}/../start/tracks/new-app.md`) phase after phase
without the person typing the next one. Each phase, and each MVP scope,
starts a new thread from the last one's file
(`${CLAUDE_SKILL_DIR}/handoff.md`); bootstrap and brief share the first.

1. **Bootstrap** (phase 0): empty repo with the skills committed. Creating
   a repo is theirs to approve if it isn't there yet. If an AI brain is
   kept, track the project now.
2. **Brief** (phase 1, `${CLAUDE_SKILL_DIR}/../new-app/SKILL.md`):
   **Stop: Questions**, every grilling question in one batch with your
   suggested answers. Write `docs/brief.md` from their answers.
3. **Bet and architecture** (phases 2 and 3): shape only by `/shape`'s
   rule, in its own thread. The architecture thread runs
   `/verify-reality` on everything outside the repo before it shapes the
   design (APIs, prices, licences, a vendor's file and size rules).
   **Stop: Plan**, one message for the bet (scopes, done check, circuit
   breaker) and the architecture, with every money, account and lead-time
   step listed now (parts orders, paid services, hosting), so lead times
   start early.
4. **Walking skeleton** (phase 4): `/new-app repo`, then `/setup-repo`;
   deploy only to a sandbox. **Stop: Merge.**
5. **MVP** (phase 5): one thread for the spec and scopes, then one per
   scope, each running the feature flow from its step 4.
   **Stop: Merge** for each scope, or one review at the end if they said
   so at the Plan stop.
6. **Ship** (phase 6): `/workflow-audit`, `/ship`. **Stop: Release or
   ship.** Then the retro (`${CLAUDE_SKILL_DIR}/retro.md`) and
   `/harden retro`. Later work uses the feature and bug flows.

## Two checks at every step

- **Still one project?** A request that adds a goal outside the brief
  (a second device, a different user, a new service): offer it once as its
  own project, with its own flow. Don't fold it in.
- **Circuit breaker.** When the scope budget is spent, a scope is stuck
  after two sessions, or an older bet's end date has passed: stop and ask
  whether to extend, bet again or stop. Don't let it lapse quietly.
