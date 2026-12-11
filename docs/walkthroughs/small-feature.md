# Walkthrough: small feature

<div class="slide cover" markdown>
<p class="eyebrow">Track · small feature</p>

## One session, one branch, one PR

About the size of a bug fix: one area of the code, one session,
nothing existing changes. No Shape Up paperwork.

**Running example:** add a CSV export button to the tasks page.

**Model** `opusplan` · medium (Sonnet alone if the change is obvious) · **Track page**
[small-feature.md](../../skills/start/tracks/small-feature.md)
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 0 · Start</p>

## Say what it is

- Type `/start` (or, in a Claude project chat, "Small feature: add a CSV
  export button").
- Claude asks two questions only if you didn't answer them: small, big, bug
  or new app; software or hardware too.
- It loads only the small-feature page.

<p class="out">Ends with: "Small feature track, software only."</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 1 · Write it down</p>

## Five lines before any code

- The problem, what done looks like, and **the one check** that proves it.
- In the tracker item or the PR description.
- Can't name the check? It isn't small: switch to the big-feature track.

!!! example "CSV export"
    Problem: users copy tasks by hand into spreadsheets. Done: an Export
    button downloads every visible task as CSV. Check: a test that the
    download for two tasks equals a known file.

<p class="out">Ends with: the item, with its check</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 2–3 · Branch, test first</p>

## See it fail before you build

- Branch `feat/<id>-<slug>`.
- Write the failing test at the highest seam that shows the behaviour. Run
  it and watch it fail. `/tdd` if the seam isn't obvious.

<p class="out">Ends with: one red test that names the behaviour</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 4 · Build</p>

## The simplest change that turns it green

- Watch the first minute. `Esc` when it drifts; `/clear` after two failed
  corrections.
- **Escalate** if it touches more than one area, changes how something
  existing works, or is still uphill after two sessions.

<p class="out">Ends with: green test</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 5–6 · Check, review</p>

## Prove it, then fresh eyes

- `scripts/check`; paste the summary line. The Stop hook runs the quick
  check anyway.
- The read-only `reviewer` agent: "report gaps that affect correctness,
  skip style". Verify each finding before fixing it.

<p class="out">Ends with: check summary and verified findings fixed</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 7 · Docs</p>

## Docs and charts in the same PR

- Users see the change, or a flow changed? Update the README, `docs/` and
  the Mermaid flow chart that shows it.
- Nothing to change? Say so in the PR.

!!! example "CSV export"
    The README's "Tasks page" section gains one line on the export button;
    the tasks flow chart gets an "Export CSV" step.

<p class="out">Ends with: docs that match, or "Docs: no change needed"</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 8 · Ship</p>

## `/ship`

- Clean tree, full check, no secrets, no weakened tests, docs and charts checked again, CI
  green, tracker linked.
- Anything public is listed for you to approve.

<p class="out">Ends with: a PR ready to merge</p>
</div>

<div class="slide accent" markdown>
<p class="eyebrow">Step 9 · Afterwards</p>

## Went wrong twice? `/harden` it

No retro for a small feature. If the same mistake happened twice, turn it
into a guard: a hook, a rule, a test or a CLAUDE.md line.
</div>
