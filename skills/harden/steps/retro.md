# Retro

Run on Sonnet at low effort, in a fresh session. Inputs: the pitch and spec,
review findings, hill chart snapshots, `git log` for the work, bugs filed
against it, and `/usage` for the period. If you use `/chat-detox-daily`, its
log's `STATS` lines give sessions per PR: a PR that needed far more sessions
than its scope is a slip worth explaining. Don't read the code.

1. Answer in at most seven lines:
   - What slipped, and its cause.
   - Which step should have caught it.
   - What worked and is worth keeping.
   - Rough time per step against the appetite, and what cost the most tokens.
   - Did it ship inside its appetite? If the circuit breaker fired, why.
   - Any unattended run: was its output usable?
   - Anything done by hand you'd now delegate, or the reverse.
2. For each slip, go back to the Harden steps.
3. If the same gap shows up in two retros, propose a skill or script for it.
