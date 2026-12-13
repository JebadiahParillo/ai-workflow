# Local model for building

Claude plans, writes the failing test and reviews; a model on your own PC
writes the code in between. It saves Claude usage on the routine part of
a scope, and the code never leaves the machine. Checked on 2026-12-11
against the sources at the end; `/workflow-update` re-checks it monthly.

## What goes local, what doesn't

| Local (`local-ok` label) | Claude |
| ------------------------ | ------ |
| Small features and bug fixes with a failing test already written | Shaping, specs, architecture |
| Tests, docs, config, boilerplate | Features that cross several modules |
| A scope inside one module with a clear done check | Bugs nobody can explain yet |
| Code you'd rather keep on the PC | Firmware, and anything checked on hardware |

Label a scope `local-ok` when you write its tickets (`/to-tickets`).
`/run-scope` does the rest: it builds locally when the label is there and
the model answers, and falls back to Sonnet after two red runs.

## Hardware it needs

Claude Code needs a model that calls tools and a context of **64K tokens or
more**. On a 16 GB graphics card that rules out the dense 24B to 32B models
(they fit only with a small context) and points to a mixture-of-experts
model, which only wakes a few billion parameters per token:

| Card | Start with | Notes |
| ---- | ---------- | ----- |
| 16 GB (e.g. RX 9070 XT, RTX 4080) | Qwen 3.6 35B-A3B at about 3-bit (`UD-IQ3_XXS`, 13 GB) | Fits on the card with 64K context. |
| 16 GB + 32 GB RAM or more | Qwen 4 35B-A3B or Qwen 3.6 at 4-bit, some experts in system RAM | Better code, slower. Raise or lower the experts kept in RAM until it loads. |
| 16 GB, smaller and faster | gpt-oss-20b | Good tool calls; weaker code. |
| Under 16 GB | Don't; use Sonnet | Agent loops slower than about 10 tokens/s waste more time than they save. |

Measure on your own card: published speeds come from other GPUs.

## Set it up (Windows, once)

1. Install or update [Ollama](https://ollama.com/download). On an AMD card,
   check that `ollama ps` shows the model on the GPU once it's loaded. If it
   says CPU, use LM Studio or llama.cpp with the Vulkan backend instead;
   both serve the same kind of local endpoint.
2. Set the context to 64K. In the Ollama app's settings, set the context
   length to 64k. The tray app ignores the `OLLAMA_CONTEXT_LENGTH`
   environment variable: on 2026-12-13 the pilot loaded at 4096 tokens until
   the app was swapped for `ollama serve` with `OLLAMA_CONTEXT_LENGTH=65536`
   set. Either way works. Check that `ollama ps` shows a context of 65536.
   Ollama uses a much smaller default on cards under 24 GB, and Claude Code
   fails in odd ways without the bigger context.
3. Pull the model, for example:

   ```
   ollama pull hf.co/unsloth/Qwen3.6-35B-A3B-GGUF:UD-IQ3_XXS
   ```

4. Try it by hand in a scratch branch:

   ```
   ollama launch claude --model hf.co/unsloth/Qwen3.6-35B-A3B-GGUF:UD-IQ3_XXS
   ```

   `/status` inside the session shows it's talking to Ollama. Ask for one
   small change and run `scripts/check`.
5. Write the model name in each repo's `CLAUDE.md` under Commands, as
   `Local model: <name>`, so `/run-scope` uses it.

## Pilot result (2026-12-13)

This was one `local-ok` scope in ai-brain (Resume shows usage lines),
[ai-brain #104](https://github.com/JebadiahParillo/ai-brain/pull/104).

- **Setup:** RX 9070 XT 16 GB with 32 GB RAM, Ollama 0.40.19 and Qwen 3.6
  35B-A3B `UD-IQ3_XXS`.
- **Load:** 14 GB, 100% on the GPU at 64K context.
- **Speed:** about 157 tokens/s generating and 117 tokens/s reading the
  prompt.
- **Result:** it passed on its first run with a 9-line change, touched no
  tests, and stayed within the allowed commands.

Claude Code warns that it doesn't know the model, so it assumes a 200K
window. That's harmless. The local model's commits have no Co-Authored-By
line.

## Things to know

- **It's a separate session.** A local model can't be mixed with Claude
  models in one session, so `/run-scope` starts it as its own headless run
  (`claude -p` through `ollama launch`), on the branch, without push rights.
- **The GPU is busy while it builds,** and the fans spin up. Don't start a
  run while gaming, and set Ollama not to start at login if you only use it
  for this.
- **Cloud threads can't reach it.** A Claude project thread or cloud
  session can't call a model on your PC. Run `/run-scope` for `local-ok`
  scopes from the desktop app or the CLI on the PC (or start it from your
  phone with `/remote-control`).
- **Judge it by results.** `/run-scope` writes "Built by" and "Attempts"
  into each PR. After a few scopes, compare local with Sonnet on how often
  it passed first time and how much review it needed. If local keeps
  failing, drop the label.

Sources: [Ollama: Claude Code](https://docs.ollama.com/integrations/claude-code),
[Best local LLM for 16 GB VRAM and 32 GB RAM](https://www.betterclaw.io/blog/best-local-llm-16gb-vram-32gb-ram) (2026-11-13),
[Best local LLMs for the RX 9070 XT](https://www.llamabuilds.ai/gpus/rx-9070-xt/best-models) (2026-10-14),
[Best local LLM for coding](https://bishalkshah.com.np/blog/best-local-llm-for-coding) (2026-10-20).
