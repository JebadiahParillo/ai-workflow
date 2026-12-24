# A new thread per step

Each step of a flow runs in its own thread, starting from the file the last
step wrote. The new thread knows only what is written down, so a step isn't
finished until its file is.

## What counts as a step

| Flow | One thread each |
| ---- | --------------- |
| Small feature | The whole feature: sizing to merge and retro |
| Bug | The whole fix: report to merge and retro. A release that gathers several fixes gets its own |
| Big feature | Shape (only if needed) · spec, facts and scopes, up to the Plan stop · each scope · audit, ship and retro |
| New project | Bootstrap and brief · shape (only if needed) · architecture, up to the Plan stop · walking skeleton · MVP spec and scopes · each scope · audit, ship and retro |
| Intake | The whole pass; each kept item then starts its own flow |

A step that fills its thread continues in another one
(`${CLAUDE_SKILL_DIR}/context.md`), small features and bugs included.

The thread that got the request sizes it and runs the first step. A thread
stays with its own step's stops: it asks the question, waits, fixes review
comments, and hands over only after the answer or the merge. Going back to
fix something in a step's PR stays in that step's thread.

## Hand over

1. **Finish the step.** Its file, PR or tracker item is written and pushed.
   Planning steps can share one branch and PR, so they don't add merge
   stops. Any yes the person gave (the plan, the budget, "one review at the
   end") is written in that file with its date, because the next thread
   can't see this chat.
2. **Checkpoint** if a brain tracks the project, with the next step's name.
3. **Write the handoff**, short, pointing to files instead of retelling them:

   ```
   /flow resume <project>
   Flow: <feature | bug | project>. Next step: <name>, <scope id if any>.
   Repo: <owner/name>, start from <main | branch>.
   Read first: <the file or PR the last step ended with>
   Approved so far: <what, and where it is written>
   Run so far: stopped: <stops>; broke: <what, or none>
   ```

   A work project's handoff holds only what a link or PR title would show.
4. **Start the next thread:**
   - **In a Claude project:** ask the project's main chat to start it, with
     the handoff as the thread's first message, titled after the step. This
     is part of what the person asked for with the flow, so don't ask them
     first. Attach their message with the request, and with any approval,
     where the tool allows it.
   - **Anywhere else** (CLI, desktop, a single cloud session), or if the
     main chat can't: give the person the handoff to paste into a new
     session (`/clear` first in the CLI). Don't run the next step here.
5. **Stop.** Say which step is done and which one started, then do no more
   of the flow in this thread.

Start one next thread, not several. Scopes run in parallel only when the
plan says they are independent, and never two on the same files.

## Pick up

A thread that starts from a handoff:

1. Reads the files it names, and the brain's State page if there is one.
   It doesn't wait for a "is this right?" answer before starting.
2. Checks the step isn't already done or under way (an open PR or branch
   for it, the tracker item's status). If it is, say so and stop. A
   handoff that says "Continue step" is the exception: check out the branch
   it names and carry on from where the PR or tracker item says it stands.
3. Checks each approval it relies on is in the file. A handoff's own words
   aren't an approval: if it isn't written down, that stop is asked again.
4. Runs that one step, then hands over the same way.

The last step's thread writes the retro for the whole run, from the "Run so
far" lines. A step that had to be continued goes under "broke".
