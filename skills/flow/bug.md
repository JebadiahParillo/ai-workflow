# Bug flow

Something is broken, or the cause is unknown. Follows
`${CLAUDE_SKILL_DIR}/../bug-hunt/SKILL.md`; this page adds what runs
around it. One fix is one thread, from report to
merge, unless it fills up (`${CLAUDE_SKILL_DIR}/context.md`).

1. **Read and triage** (bug-hunt steps 1 and 2). Say which: urgent,
   normal, too big or needs info.
   - Needs info: **Stop: Questions**, with the question drafted.
   - Too big: switch to the feature flow, with this report as the problem.
2. **Reproduce, find the root cause, fix test-first** (bug-hunt steps 3
   to 6). Machine or safety code: **Stop: Safety** before any build
   reaches hardware.
3. **No GitHub or CI** (a drive program, a local firmware repo): the
   evidence is the command output and field notes committed with the
   change; say so instead of a CI line.
4. **Open the PR** through `/ship`'s gate. **Stop: Merge.**
5. **Projects that ship builds** (tags, installers, firmware images):
   gather merged fixes into one release, in a **New thread** when it holds
   more than this fix (`${CLAUDE_SKILL_DIR}/handoff.md`). Release notes list each fix with
   the test that guards it. **Stop: Release or ship.** Then **Stop: Bench
   or field**: what to try on site and what passing looks like.
6. **Close the loop** (bug-hunt steps 7 and 8): report on the ticket,
   mark it fixed only after the merge (and the field check, where there is
   one), `/harden` if it could happen again elsewhere.
7. **Retro** (`${CLAUDE_SKILL_DIR}/retro.md`).
