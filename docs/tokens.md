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
- **Subagents only for bulk.** `/verify-reality` and `/workflow-update` use
  one for fetching pages, and `/flow` uses them for long reads, test logs
  and builds. They return a short answer, not dumps
  ([rules](../skills/flow/context.md)).

## Habits

- **One thread or session per piece of work.** `/clear` between unrelated
  tasks. Each step of a big feature ends in a file, so the next step starts
  fresh from it.
- **The model is picked for you where it can be.** User-run skills set
  `model` and `effort` in their frontmatter: `/shape` and `/run-scope` on
  Opus, `/setup-repo` and `/workflow-update` on Sonnet, `/ship` and
  `/workflow-audit` on Haiku. Small features and bugs start on `opusplan`
  (Opus while planning, Sonnet while building). `/run-scope` hands building
  to Sonnet or, for `local-ok` scopes, to a [local model](local-model.md).
  Set `CLAUDE_CODE_SUBAGENT_MODEL=sonnet` so subagents don't run on Opus,
  and `--fallback-model sonnet,haiku` (or `fallbackModel` in settings) for
  overloads. No setting picks a model by how hard a task is; the track
  does that.
- **Quiet commands.** `scripts/check` prints only failures and a summary.
- **Read slices.** Grep first, then read the lines you need.
- **Text, not screenshots,** for web pages.
- **Stable CLAUDE.md and skills,** so prompt caching keeps them cheap.
- **`/compact keep the spec and test commands`** when a long session must
  continue; `/handoff` when it must move to a fresh one.
- **Usage is the budget.** `/run-scope` records `/usage` before and after
  each scope in the PR; plan the week by it ([Planning](planning.md)). Cut
  whatever costs more than it earns.
