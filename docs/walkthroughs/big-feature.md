# Walkthrough: big feature

<div class="slide cover" markdown>
<p class="eyebrow">Track · big feature</p>

## Shape, bet, build, cool down

A structural change or a new capability. Follows Basecamp's
[Shape Up](https://basecamp.com/shapeup). Each step ends in a file, so the
next step starts in a **fresh thread** from it.

**Running example:** multi-device sync.

**Track page** [big-feature.md](../../skills/start/tracks/big-feature.md)
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 1 · Shape (if needed) · Opus high</p>

## Shape the idea into a pitch

- **Only if** the problem isn't pinned down, there are real alternatives,
  an unknown could blow the budget, or someone else must agree. Otherwise
  skip to the spec and write "Shaping skipped: why".
- A specific problem story, then the **budget**: how many scopes it's
  worth (small up to 3, big up to 8), not weeks.
- Rough elements: a breadboard for flows, a fat-marker sketch for layout.
  Attach yours; `/visual-refine` cleans it up.
- Patch, cut or spike every rabbit hole. List the no-gos.

**Run** `/shape`, `/visual-refine`, `/grill-with-docs`

!!! example "Sync"
    Budget: big batch, 6 scopes, 2 sessions each. Rabbit hole: conflict resolution, patched
    with "last write wins per field". No-go: offline edits on two devices at
    once.

<p class="out">Ends with: pitch in docs/pitches/ and the tracker</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 2 · Bet · Opus medium</p>

## Bet, with a circuit breaker

- Several ready pitches? Side by side: problem, budget, open risks. Only
  one? Accept its budget while shaping and skip the table.
- The circuit breaker is a done check plus trip conditions: over budget, a
  scope stuck after two sessions, or the usage cap spent. Tripped means it
  goes back to shaping. No backlog, no dates.

**Run** `/shape bet`

<p class="out">Ends with: a Bet section in the pitch (budget, sequence, breaker)</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 3–4 · Spec and check facts</p>

## Agree the done check, then check reality

- `/to-spec`: user stories, decisions, no-gos as out of scope. Agree the
  seam and a check that tells right from plausibly wrong.
- `/verify-reality`: every API, version, part or price the spec leans on,
  against a primary source, dated.

<p class="out">Ends with: spec with a "Verified on" table, ADRs merged</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 5 · Build · Opus writes the test, Sonnet or a local model builds</p>

## Scopes, one piece first

- `/to-tickets`, labelling scopes `ready` (and `local-ok` if a local model
  can build them), then one fresh thread per scope: `/run-scope`.
- One thin slice end to end first, then re-map the scopes you discovered.
- Riskiest first. Commit per scope with the tracker ID. Never weaken a test.
- `/shape hill` after each scope merges.

<p class="out">Ends with: green suite and evidence per scope</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 6 · Review</p>

## Eyes that didn't write it

- The `reviewer` agent or Matt's `code-review` skill: standards and spec,
  side by side. `/ultrareview` if it's risky.
- Verify each finding. Real bugs get a failing test first.

<p class="out">Ends with: verified findings fixed test-first</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 7 · Docs · Sonnet low</p>

## Docs and flow charts match the change

- README, `docs/` and every Mermaid flow chart the change touches, in the
  same PR as the code.
- A new flow gets a chart. Nothing to change? The PR says so.

<p class="out">Ends with: docs and charts that match</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 8 · Ship · Haiku low</p>

## `/workflow-audit`, then `/ship`

- `/workflow-audit` lists each step's evidence: done, missing or not yet
  due. Close the gaps first.
- Same gate as every track. Release assets come from CI.
- Done means in users' hands, not merged.

<p class="out">Ends with: released, tracker items closed</p>
</div>

<div class="slide accent" markdown>
<p class="eyebrow">Step 9 · Cool-down · Sonnet low</p>

## Retro, harden, shape the next one

- `/harden retro`: what went wrong, turned into guards.
- Bugs from the bet go through `/bug-hunt`.
- Pick the next piece of work (and shape it only if it needs it).
</div>
