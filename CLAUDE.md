# Commands
- Check everything: scripts/check (fast: scripts/check --quick). CI runs the same.
- Build the docs site: pip install -r site/requirements.txt; scripts/build-docs (serve to preview)
- Refresh this repo's own skill copy after editing skills/:
  skills/setup-repo/scripts/vendor-skills --source .

# Rules
- Show the command you ran and its output before saying something works.
- Keep skills short: description under 250 characters, body under 500 lines.
- Every change that users see gets a CHANGELOG.md entry and a version bump in
  .claude-plugin/plugin.json.

# Gotchas
- skills/ is the source. .claude/skills/ is a vendored copy (plus Matt Pocock's
  skills) so project threads and cloud sessions have them; never edit it by
  hand. scripts/check fails when it drifts from skills/.
- A /command named in README.md, docs/ or a skill must be a skill here or be
  listed in scripts/known-commands.txt, or the check fails.
- Scripts must use LF line endings (the check fails on CRLF; .gitattributes
  enforces it on Windows).

# Decisions made outside the repo
- Pushes to main publish the docs to GitHub Pages
  (https://jebadiahparillo.github.io/ai-workflow/).
- Tracker: GitHub Issues on this repo (see .claude/tracker.md).
