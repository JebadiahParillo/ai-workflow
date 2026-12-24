# Using a Claude project

A Claude project has one **project chat** and many **threads**. You talk in
the chat; each piece of work runs in its own thread with the repo checked
out. The skills run in threads, not in the chat.

## Why `/start` doesn't work in the project chat

The project chat is a coordinator. It has no repo and no plugin skills, so
typing `/start` there does nothing. Describe the work in plain words
instead, and the chat starts a thread that has the repo and the skills.

## Set up once

1. **Make the project** and add the repo in Project settings.
2. **Commit the skills into the repo.** Threads run in the cloud, which
   doesn't load plugins from your computer or from the repo's
   `.claude/settings.json`, but does load skills committed in
   `.claude/skills/`. `/setup-repo` does this for you (its `vendor-skills`
   step), so any thread, teammate or cloud session in the repo gets
   `/start`. To update after an ai-workflow release, ask a thread: "Re-run
   vendor-skills and open a PR."
3. **Project instructions.** Paste and edit:

   > Repo: <owner/repo>. Tracker: <GitHub Issues | YouTrack project X |
   > Basecamp project Y>. Every thread starts with `/start` and follows the
   > track it picks. Hardware: <none | parts, PCB, firmware…>; no test rig
   > yet, so bench checks are manual. Open a PR for every change.

4. **Run `/setup-repo` once**, by asking in the chat: "Thread: run
   /setup-repo on the repo."

## Start work from the chat

Say the track and the thing. One message per piece of work:

| You type in the chat | The thread runs |
| -------------------- | --------------- |
| "Small feature: add a CSV export button" | `/start`, small-feature track |
| "Big feature: multi-device sync" | `/start`, big-feature track: `/shape` if it isn't settled, else the spec |
| "Bug: YT-123, app freezes on reconnect" | `/bug-hunt` |
| "Small feature, firmware: debounce the foot switch" | `/start` plus `/hardware` firmware page |
| "Bet on one of these pitches" | `/shape bet` |
| "Where's the sync bet?" | `/shape hill` |

## How threads map to the tracks

- **Small feature or bug:** one thread from start to merged PR.
- **Big feature:** one thread per step that ends in a file: shape (if needed), then
  spec and verify, then one thread per scope, then ship and retro. Each new
  thread starts from the pitch or spec, not from chat history, which keeps
  every thread small.
- **New application:** one thread per phase, then one per MVP scope.
- **With `/flow`,** each step's thread asks the project chat to start the
  next one, so you don't open them yourself ([Flows](flows.md)).
- **Parallel scopes:** one thread each. Never two threads on the same files.
- **Builds, flashing or tools on your computer:** the thread asks to use
  your computer (folder access or Remote Control). Flashing and ordering
  still need your OK.

## Memory

The project shares one memory across the chat and threads. Let it keep
decisions and preferences ("small = bug-sized", "no test rig"). Repo facts
(commands, gotchas) belong in CLAUDE.md, so they work outside the project
too.

To keep each project's state across projects and threads, add an AI brain
repo as well (optional): see [Using an AI brain](ai-brain.md).

## Start a new application in its own project

For a whole new app, give it its own Claude project and repo, then follow
the [new-application track](../skills/start/tracks/new-app.md)
([walkthrough](walkthroughs/new-app.md)).

1. **Create an empty GitHub repo** with a README, and make a new Claude
   project. In Project settings, add the new repo and
   `JebadiahParillo/ai-workflow` (the second one lets threads fetch the
   skills).
2. **Project instructions.** Paste and edit:

   > This project builds <app>: <one line on what it does and for whom>.
   > Repo: <owner/repo>. Tracker: <GitHub Issues | YouTrack | Basecamp>.
   > Follow ai-workflow's new-application track: every thread starts with
   > `/start`, and each phase (brief, shape, architecture, repo, MVP scopes,
   > ship) runs in its own thread from the file the last phase wrote. Use
   > sandbox or demo accounts until ship. Never spend money, place real
   > orders or trades, or deploy to production without my OK. Open a PR for
   > every change.

3. **Commit the skills.** In the project chat: "Thread: run ai-workflow's
   `skills/setup-repo/scripts/vendor-skills` on <owner/repo>, commit the
   result on a branch and open a PR." Merge it. Full `/setup-repo` comes
   later, in the repo phase, once there's code.
4. **Start.** In the chat: "New application: <the idea in a few
   sentences>." The thread runs `/start`, picks the new-application track,
   and starts the brief with `/new-app`.
