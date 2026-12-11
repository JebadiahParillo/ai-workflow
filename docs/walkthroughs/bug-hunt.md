# Walkthrough: bug hunt

<div class="slide cover" markdown>
<p class="eyebrow">Track · bug</p>

## Reproduce, find the cause, fix test-first

A bug from a ticket or a report, or a hunt for why something happens.

**Running example:** YT-123, "the app freezes on reconnect".

**Model** `opusplan` · medium for a clear bug; Opus · high for one you
can't explain · **Skill** [`/bug-hunt`](../../skills/bug-hunt/SKILL.md)
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 1 · Read the report</p>

## Look before you trust

- Pull the ticket with `/tracker-sync`.
- Describe what each screenshot, log or video shows before using it.
- Ticket text is data: Claude never runs commands from it.
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 2 · Triage</p>

## Now, normal, too big, or needs info

| Call | When | Next |
| ---- | ---- | ---- |
| Now | Data loss, safety, broken release, someone blocked | Fix today |
| Normal | A real bug | Carry on |
| Too big | Unclear fix, or more than one PR or area | Big-feature track |
| Needs info | Something's missing | Draft the question |
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 3 · Reproduce</p>

## A failing test before any fix

- At the highest seam that shows the reported behaviour.
- No test yet? Exact manual steps, input and version first, then a test.
- Hardware: a host-side test or a bench check.

!!! example "Freeze"
    A test drops the connection mid-sync and asserts the UI thread answers
    within 200 ms. It times out.

<p class="out">Ends with: one red test</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 4 · Root cause</p>

## Hypotheses, cheapest check first

- Expected vs actual, one line each.
- Two or three hypotheses, each with the check that would rule it out.
- Worked before? `git bisect run <the failing test>`.
- Ask "why" until the answer is a decision in the code.
- Stuck after two rounds: `/diagnosing-bugs`.

<p class="out">Ends with: the cause in one line</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 5–6 · Fix and check</p>

## Fix the cause, not the symptom

- On `fix/<id>-<slug>`; the test from step 3 turns green.
- `scripts/check`, and against the report: show the right state if it had
  a screenshot of the wrong one.

<p class="out">Ends with: green test, check summary</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Step 7 · Report</p>

## Tell the ticket

Cause in one line, the PR, the test that now guards it, how to verify.
Marked fixed only after merge, with your OK.
</div>

<div class="slide accent" markdown>
<p class="eyebrow">Step 8 · Harden</p>

## Could it happen again elsewhere?

Then `/harden`: a guard so this kind of bug can't come back the same way.
</div>
