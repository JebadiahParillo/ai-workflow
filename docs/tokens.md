# Keeping token use low

The workflow is built so most tokens go to the work, not to instructions.

## How the plugin saves tokens

- **Short skill descriptions.** Every enabled skill's description is in
  context all the time, so each is one or two lines. `scripts/check` fails
  any description over 250 characters.
- **User-run skills hide their description.** `setup-repo`, `shape`,
  `new-app`, `ship` and `workflow-update` set `disable-model-invocation: true`; they cost
  nothing until you type them.
- **Detail loads on demand.** `/start` reads one track page, `/hardware` one
  page per kind, `/shape` and `/new-app` one page per mode. The rest stays on disk.
- **No subagents by default.** Only `/verify-reality` and `/workflow-update`
  use one, for fetching pages, and it returns a table, not page dumps.

## Habits

- **One thread or session per piece of work.** `/clear` between unrelated
  tasks. Each step of a big feature ends in a file, so the next step starts
  fresh from it.
- **Pick the model for the step.** Opus decides (shaping, specs, hard bugs),
  Sonnet builds routine scopes and small features, Haiku fetches and runs
  checklists. Medium effort by default.
- **Quiet commands.** `scripts/check` prints only failures and a summary.
- **Read slices.** Grep first, then read the lines you need.
- **Text, not screenshots,** for web pages.
- **Stable CLAUDE.md and skills,** so prompt caching keeps them cheap.
- **`/compact keep the spec and test commands`** when a long session must
  continue; `/handoff` when it must move to a fresh one.
- **Check `/usage` after each bet** and cut whatever costs more than it earns.
  A bet's usage cap, if it has one, is read from here.
