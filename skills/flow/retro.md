# Flow retro

Every run ends with a retro, so the next run of the same flow goes
better. It takes three lines and a check.

## Write it

One line per run in the runs log:

```
YYYY-MM-DD | <flow> | <project> | stopped: <stops it made> | broke: <what went wrong, or none> | lesson: <tag>: <one sentence, or none>
```

- **stopped**: the stops it made, and any it shouldn't have (a question
  the docs answered, a stop that wasn't on the list).
- **broke**: what failed or was redone (a red CI loop, a redesign, a
  missing step the person had to do by hand).
- **lesson**: a short tag (`release-step`, `vendor-rules`, `stale-checkpoint`)
  and what the flow should do differently. What the person corrected
  during the run counts.

Where the log lives: with an AI brain, the file it names for flow runs
(ai-brain: `claude/flows/runs.md`). Without one, `docs/flow-runs.md` in
the repo, committed with the last PR.

## Learn from it

1. **Read** the log's lines for this flow (the last 20 is plenty).
2. **Same tag twice:** the lesson is real. Draft the change to the flow
   page or track it points at, in a PR to the ai-workflow repo if this
   session can reach it, otherwise as a short proposal in your reply. It
   waits for the person; never merge it. Mark the log line `proposed`.
3. **Merged:** the workflow now does it, so the lesson is closed. Until
   then, an open lesson is a hint for the next run, never a rule that
   skips a stop.

## Lessons from outside

A note from a course or an article (an AI brain's `note: course: ...`)
goes in the log as `lesson: <tag>: <what to try> (source: course)`. Try it
on the next run of that flow and keep it only if that run's retro says it
helped.
