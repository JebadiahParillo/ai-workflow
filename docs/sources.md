# Sources

What each change in v2 rests on, checked 2026-11-16. `/workflow-update` adds a
dated section here each month.

| Change | Source |
| ------ | ------ |
| Stage 0 harness; CLAUDE.md only for what Claude can't discover; under ~200 lines; `/doctor prompt-audit` | [Claude Code best practices](https://code.claude.com/docs/en/best-practices) |
| Hook vs CLAUDE.md rule ("emphasis means it belongs in a hook"); Stop hook exit 2; `PostToolUse` formatter; deny rules hold in every mode; sandbox | Claude Code best practices; Lydia Hallie, [Rethinking Claude Code Best Practices](https://ai.engineer/talks/vlfCjWuv4es-rethinking-claude-code-best-practices) |
| Auto mode is a classifier (blocked 89% of dangerous commands in one study) | Hallie talk |
| Define the done check before work; evidence over claims | Hallie talk; best practices |
| Read-only reviewer agent; "skip style"; verify findings | Best practices; Hallie talk |
| Effort levels; Opus 5.5 default at medium; Haiku for simple subagents; subagents don't give smarter answers | Best practices ("Change the model and effort", "Know what subagents cost") |
| `/goal`, `/loop`, `/schedule` routines, worktrees, `/batch`, agent view, five questions before unattended runs | Best practices; [changelog](https://code.claude.com/docs/en/changelog) |
| Projects beta (coordinator and threads) | Anthropic, "Projects redesigned", 2026-09-17 |
| Skill frontmatter (`disable-model-invocation`, `context: fork`, 500-line body, 1,536-character description cap); testing skills with and without | [Skills reference](https://code.claude.com/docs/en/skills) |
| Skill evals and trigger optimisation | Anthropic, [Improving skill-creator](https://claude.com/blog/improving-skill-creator-test-measure-and-refine-agent-skills) |
| Harness engineering; end-of-day agents; always one agent running | [Mitchell Hashimoto](https://mitchellh.com/writing/my-ai-adoption-journey) |
| Every mistake into CLAUDE.md; verification loops | Boris Cherny, as reported by VentureBeat and others |
| Red/green TDD; first run the tests; don't ship unreviewed code | [Simon Willison](https://simonwillison.net/guides/agentic-engineering-patterns/) |
| TDD as guardrail against disabled tests and extra complexity | [Kent Beck](https://www.kentbeck.com/summaries/augmented-coding-beyond-the-vibes/) |
| Lethal trifecta; sandboxes over detection | Simon Willison, "Living dangerously with Claude" |
| Spec-anchored over spec-frozen | Birgitta Böckeler on martinfowler.com |
| Learning-while-shipping habits | Anthropic skill-formation RCT, Jan 2026 |
| Measure time, don't trust the feeling | METR 2025 study and its Feb 2026 update |
| Hardware-in-the-loop as the firmware check | arXiv 2307.03817; Agentic HIL and IAR write-ups |
| Shape Up phases, appetite, breadboards, fat-marker sketches, rabbit holes, pitch, betting table, circuit breaker, scopes, hill charts | Ryan Singer, [Shape Up](https://basecamp.com/shapeup) (Basecamp) |
| YouTrack remote MCP: endpoint, OAuth or permanent token, tools, `readOnlyTools`/`toolSubsets`, YouTrack 2025.3+ | [YouTrack MCP server docs](https://www.jetbrains.com/help/youtrack/cloud/model-context-protocol-server.html) |
| Basecamp CLI with MCP server (`basecamp mcp`, `--read-only`, `--domains`) and agent skill (`basecamp setup claude`) | [basecamp/basecamp-cli README](https://github.com/basecamp/basecamp-cli) |

## v3 (checked 2026-11-29)

| Change | Source |
| ------ | ------ |
| Matt Pocock's skills as a cross-marketplace plugin dependency (`dependencies`, `allowCrossMarketplaceDependenciesOn`) | [Plugin dependencies](https://code.claude.com/docs/en/plugins/dependencies) |
| Bundling Matt Pocock's skills is allowed with credit | [mattpocock/skills LICENSE](https://github.com/mattpocock/skills/blob/main/LICENSE) (MIT) and its `.claude-plugin/marketplace.json` (marketplace `mattpocock`, plugin `mattpocock-skills`) |
| Cloud sessions don't load plugins from your machine or from the repo's `.claude/settings.json` (`extraKnownMarketplaces` needs the trust dialog) | [Plugin loading](https://code.claude.com/docs/en/plugins/loading), [Install plugins](https://code.claude.com/docs/en/discover-plugins) |
| Short descriptions; `disable-model-invocation` keeps a skill's description out of context; supporting files load on demand | [Skills reference](https://code.claude.com/docs/en/skills) |

## v5.1 (checked 2026-12-24)

| Change | Source |
| ------ | ------ |
| A fixed context limit, not a share of the window: decline "commonly begins around 125K-150K tokens" on frontier models (debated), and doesn't track the window's size. We start at 150K | [AI Hero, Smart zone](https://www.aihero.dev/ai-coding-dictionary/smart-zone) |
| `/context` shows the person what fills the window; local transcript files are internal and change between versions, so skills don't parse them | [Commands](https://code.claude.com/docs/en/commands), [Manage sessions](https://code.claude.com/docs/en/sessions) |
| A cloud session can read its own context size from its events; one project thread began at about 77K tokens and passed 170K on a docs-only change | Measured in an ai-brain project thread, 2026-12-24 |

## v4.3 (checked 2026-12-11)

| Change | Source |
| ------ | ------ |
| Skills and subagents set `model` and `effort` in frontmatter; `opusplan`; `CLAUDE_CODE_SUBAGENT_MODEL`; `--fallback-model`; no difficulty-based routing | [Model configuration](https://code.claude.com/docs/en/model-config) |
| Claude Code on a local model through Ollama (`ollama launch claude`, `ANTHROPIC_BASE_URL`), tool calling and 64K context needed | [Ollama: Claude Code](https://docs.ollama.com/integrations/claude-code) |
| Mixture-of-experts models (Qwen 3.6 35B-A3B) fit 16 GB with 64K context; dense 27B models don't | [betterclaw.io, 2026-11-13](https://www.betterclaw.io/blog/best-local-llm-16gb-vram-32gb-ram), [llamabuilds.ai RX 9070 XT, 2026-10-14](https://www.llamabuilds.ai/gpus/rx-9070-xt/best-models) |
| Local models do well on single-file edits, tests and boilerplate, badly on long multi-file agent runs | [bishalkshah.com.np, 2026-10-20](https://bishalkshah.com.np/blog/best-local-llm-for-coding) |
| Dates set at bets were overridden or expired unnoticed; 7 projects active on one day; usage never recorded | Jeb's ai-brain State pages and project logs, 2026-11-30 to 2026-12-10 |
