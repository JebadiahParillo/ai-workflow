# Keep the thread small

Answers get worse long before the context window is full. The limit is
**150,000 tokens in context**, whatever the window's size: past it, finish
the piece in hand and continue in a new thread. This page is the only place
that sets the number; tune it from the retros.

## Use subagents for bulk

Send work that produces a lot of text to a subagent, and ask for a short
answer back (findings with `file:line`, the failing test and its error, the
diff's summary; no dumps):

- reading many files, long docs or web pages;
- full test runs, build logs, CI logs;
- building a scope, once its failing test is committed;
- reviews.

Work in the thread itself when it is a few targeted reads or a small edit.
Print less there too: grep first, read slices, cut command output.

## Measure

Check when a piece of the step is done (test written, build green, PR open,
a round of review fixes) and before starting a big one:

- **Cloud sessions and project threads:** call `list_events` (the
  claude-code-remote tools) on this session's own id with
  `kinds: ["assistant"]` and `limit: 5` (20 if that comes back empty). In
  the newest event's `usage`, add `input_tokens`,
  `cache_read_input_tokens` and `cache_creation_input_tokens`. That sum is
  what is in context now.
- **CLI and desktop:** a session can't read its own figure. The person can,
  with `/context`. Without it, go by signs: the conversation was compacted,
  you re-read files you already read, or large outputs have piled up in the
  thread. Any one of them means over.

A project thread can start with half the limit already used by tools and
instructions, so check early.

## Over the limit: continue the step in a new thread

This applies to every flow, small features and bugs too.

1. Get to a clean point: commit and push, even if a test is still red (say
   which one).
2. Write where it stands on the PR or tracker item: done, left, what was
   tried and failed, and any yes the person gave.
3. Hand over as in `${CLAUDE_SKILL_DIR}/handoff.md`, with these lines in
   place of "Next step":

   ```
   Continue step: <name>, <scope id if any>, on branch <branch>, PR <link or none>.
   Continued: <n> times. Failed attempts so far: <n>.
   ```

4. If this thread was watching the PR, stop watching it, so the new thread
   gets its events.

Waiting for a merge or an answer adds nothing to the context, so don't hand
over just to wait. Failed attempts count across threads: a new thread is
not a fresh try at `/run-scope`'s circuit breaker. A step continued twice
is too big: split what's left into scopes instead of continuing it again.
