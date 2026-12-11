# Desktop app features safe to recommend (checked 2026-11-17)

From the Claude desktop app's own tool descriptions in a Code tab session.
Anything not listed: check code.claude.com/docs first.

- **Sidebar groups:** file sessions under custom groups; move back to ungrouped any time.
- **Pinning:** pinned sessions show above every group and are never auto-archived.
- **Archive is reversible:** reopen from the Archived list with the conversation intact. Archiving removes the worktree, so commit or push first.
- **Auto-archive on PR merge or close:** a setting in the app's Claude Code settings. Good when many sessions end in a merged PR.
- **Split view:** drag a session to a spot in the window, or right-click it, Open in, Split view.
- **Side sessions:** Claude can start a separate session for a task of its own, optionally in its own worktree.
- **Built-in browser pane:** docs, previews and web pages inside the app.
- **Remote Control:** continue a desktop session from claude.ai/code or the phone.

## Prompting patterns (technique, no feature claim)

State goal, scope and constraints up front; name the file and element
instead of describing it; paste the exact error or test output; ask for
questions as a numbered list before long tasks; end a long session with a
"where we left off" summary or `/handoff`.
