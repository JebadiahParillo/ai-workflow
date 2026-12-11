# Change log format

The log is append-only. One line per action, newest at the bottom.

```
2026-11-17 | MODE=dry-run | STATUS=PROPOSED | ACTION=rename | SESSION="New session" <local_…> | OLD="New session" -> NEW="PR#235 - Refused reply as comms fault" | REASON=convention
2026-11-17 | MODE=apply | STATUS=DONE | ACTION=archive | SESSION="Control mode fix" <local_…> | OLD=active -> NEW=archived | REASON=idle 21 days, PR 231 merged, worktree clean
2026-11-17 | MODE=apply | STATUS=DONE | ACTION=move | SESSION="..." <local_…> | OLD=Ungrouped -> NEW=group "App – PR 235 Status-Returns" | REASON=...
2026-11-17 | MODE=apply | STATUS=DONE | ACTION=new-group | NEW=group "App – PR 235 Status-Returns" <group id> | REASON=4 sessions on PR 235
2026-11-17 | MODE=apply | STATUS=FAILED | ACTION=archive | SESSION="..." <local_…> | REASON=approval declined / session open on screen
2026-11-17 | MODE=dry-run | STATUS=SKIPPED | ACTION=archive | SESSION="..." <local_…> | REASON=uncommitted changes in worktree
2026-11-17 | MODE=dry-run | STATUS=SUGGESTED | ACTION=drift | PROJECT=app | OLD=last_checkpoint 2026-11-10 -> NEW=update from <local_…> | REASON=PR 236 merged since
2026-11-17 | TIPS | split-view ; auto-archive-on-pr-close ; before-after-name-the-file
2026-11-17 | STATS | PR#235=16 ; PR#236=9 ; Some-Branch=1
2026-11-17 | CARRYOVER | 7 changes deferred (MAX_CHANGES reached)
```

STATUS is PROPOSED, DONE, SKIPPED, SUGGESTED or FAILED.

To undo: `unarchive_session` brings an archived session back (find it with
`list_sessions` and `include_archived: true`; a removed worktree is
re-acquired on its next turn). `move_sessions` back to OLD undoes a move
(`group_id: null` for ungrouped). `set_session_title` back to OLD undoes a
rename.
