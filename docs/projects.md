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
2. **Make the skills available where threads run.** Threads run in the
   cloud, which doesn't load plugins from your computer or from the repo's
   `.claude/settings.json`. Pick one:
   - **Your account's plugins:** add `ai-workflow` the same way you added
     any plugin that already shows up in your threads. Check in a thread
     with "which skills do you have?".
   - **Copy the skills into the repo** (works for teammates too): run
     `npx skills@latest add JebadiahParillo/ai-workflow` and
     `npx skills@latest add mattpocock/skills` in the repo, pick Claude Code
     and project scope, and commit `.claude/skills/`. Re-run after each
     release.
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
| "Big feature: multi-device sync" | `/start`, big-feature track, starting with `/shape` |
| "Bug: YT-123, app freezes on reconnect" | `/bug-hunt` |
| "Small feature, firmware: debounce the foot switch" | `/start` plus `/hardware` firmware page |
| "Bet on the next cycle" | `/shape bet` |
| "Where's the sync bet?" | `/shape hill` |

## How threads map to the tracks

- **Small feature or bug:** one thread from start to merged PR.
- **Big feature:** one thread per step that ends in a file: shape, then
  spec and verify, then one thread per scope, then ship and retro. Each new
  thread starts from the pitch or spec, not from chat history, which keeps
  every thread small.
- **Parallel scopes:** one thread each. Never two threads on the same files.
- **Builds, flashing or tools on your computer:** the thread asks to use
  your computer (folder access or Remote Control). Flashing and ordering
  still need your OK.

## Memory

The project shares one memory across the chat and threads. Let it keep
decisions and preferences ("small = bug-sized", "no test rig"). Repo facts
(commands, gotchas) belong in CLAUDE.md, so they work outside the project
too.
