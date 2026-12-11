# Claude features this workflow uses

Set these up once. Each line says where it fits; skip what you don't need.

## Per project (do once)

| Feature | What to do | Why |
| ------- | ---------- | --- |
| **Claude project** with threads | One project per repo (or product). Describe each feature or bug in the project chat; it gets its own thread. Steps: [projects.md](projects.md). | Each piece of work keeps its own context, so sessions stay small and you can run several at once. |
| **Project instructions** | One paragraph: the repo, the tracker, "use `/start` for new work", and anything you'd otherwise repeat. | Every thread starts knowing it, without a long prompt. |
| **Project memory** | Let Claude save decisions and preferences ("small feature = bug-sized", "no test rig yet"). Review it now and then. | Later threads don't re-ask. Keep repo facts in CLAUDE.md instead. |
| **Plugin** | Install `ai-workflow` (see README). Matt Pocock's skills come with it. | One install gives every repo the same skills, and updates arrive with the marketplace. |
| **Connectors** | GitHub, and your tracker's connector (YouTrack, Basecamp CLI, or another). | Claude reads tickets and opens PRs without copy and paste. |

## Per repo (`/setup-repo` writes these)

| Feature | Where | Why |
| ------- | ----- | --- |
| **CLAUDE.md** | Repo root, under 100 lines | Commands and gotchas Claude can't find by reading the code. Loaded every session, so keep it short. |
| **Path rules** | `.claude/rules/*.md` with `paths:` | Rules that load only when Claude touches those files. |
| **Hooks** | `.claude/settings.json` | Things that must happen every time: the Stop hook runs `scripts/check --quick`; a formatter runs after edits. A hook is enforced; a CLAUDE.md line is a request. |
| **Permissions and sandbox** | `.claude/settings.json`, `/sandbox` | Deny rules for secrets, `ask` for push, flashing and ordering. |
| **Reviewer agent** | `.claude/agents/reviewer.md` | A read-only reviewer that can't edit what it reviews. |
| **Tracker config** | `.claude/tracker.md` | Which tracker and how work maps to it. |

## While working

| Moment | Use |
| ------ | --- |
| Starting anything | `/start` in a new thread or session |
| Thinking an idea through away from the desk | The Claude mobile app (voice), then paste the summary into `/shape` |
| A plan or spec others will read | A Claude Doc |
| Boxes and arrows with others | A Whiteboard artifact |
| Screens you'll iterate on | A Design artifact; `/prototype` for throwaway logic |
| Reading vendor pages and datasheets | The built-in browser in the desktop app, or Claude in Chrome for signed-in sites |
| Long build while you're away | A cloud session or thread; check from your phone |
| Running on your own machine from a thread | Folder access for files; Remote Control for builds, flashing and tools on your computer |
| Parallel scopes | One thread or worktree (`claude -w name`) each |
| One mechanical change across many files | `/batch` |
| Recurring jobs (monthly `/workflow-update`, nightly checks) | A scheduled task (`/schedule` in Claude Code, or a scheduled task in the app). Run `/unattended-run` first. |
| Code tab sidebar full of old sessions | `/chat-detox-daily` (dry run, then approve), daily as a scheduled task; turn on auto-archive when a PR merges for the rest |
| Learning an unfamiliar library | The Learning or Explanatory output style |
| Seeing what costs tokens | `/usage` (by skill, subagent, plugin and connector) and `/context` |
| After a model upgrade | `/doctor`, then trim CLAUDE.md and skills the new model doesn't need |
