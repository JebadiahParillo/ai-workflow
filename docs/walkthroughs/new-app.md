# Walkthrough: new application

<div class="slide cover" markdown>
<p class="eyebrow">Track · new application</p>

## From an idea to an app people use

A whole new app, tool or service, with no code yet. Six phases, each
ending in a file, each starting in a **fresh thread** from that file.

**Running example:** Shelf, a reading-list app.

**Track page** [new-app.md](../../skills/start/tracks/new-app.md) · **Skill**
[`/new-app`](../../skills/new-app/SKILL.md)
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 0 · Bootstrap · Sonnet low</p>

## Repo first, even an empty one

Skills load from the repo, so it comes before the idea work.

1. Create an empty GitHub repo with a README.
2. In a Claude project, add it (and `ai-workflow`) in Project settings.
3. Ask a thread: "Run ai-workflow's vendor-skills on this repo and open a
   PR." Merge it.

<p class="out">Ends with: the repo has .claude/skills/, so threads have /start</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 1 · Idea · Opus high</p>

## A one-page brief

- One kind of user and **one job**. What exists today, and why it isn't
  enough.
- One measurable sign of success. Constraints: budget, platforms, data,
  accounts, rules, money at risk.
- MVP budget in scopes, the done check, any lead times. Non-goals.

**Run** `/new-app`, then `/grilling`

!!! example "Shelf"
    Job: "remember a book someone recommended, and find it when I'm in a
    bookshop". Success: I add a book weekly for a month. Budget: 3 scopes;
    done means it runs on my phone.
    Non-goal: social features.

<p class="out">Ends with: docs/brief.md</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 2 · Shape (if needed) · Opus high</p>

## Shape the MVP, or skip it

- Shape only if `/shape`'s rule applies: alternatives that matter, an
  unknown that could blow the budget, or someone else to agree.
- Otherwise the brief's budget and breaker are the bet. A software-only MVP
  of up to 3 scopes takes the **fast path**: skip phase 2, straight to architecture.
- Shaping: breadboard of the screens, rabbit holes, no-gos, and a Bet
  section in the pitch.

<p class="out">Ends with: pitch with a Bet section, or "Shaping skipped" in the brief</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 3 · Architecture · Opus high</p>

## Five boxes, a boring stack, checked facts

- Parts and what each owns. Two stack options at most per part; pick the
  one you know.
- Data, outside services (with sandbox modes), seams, secrets, deploy.
- Every API, price, limit and licence through `/verify-reality`.
- Hard-to-reverse choices become ADRs.

**Run** `/new-app architecture`, `/verify-reality`, `/grill-with-docs`

<p class="out">Ends with: docs/architecture.md with a Mermaid chart, ADRs, GLOSSARY.md</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 4 · Repo setup · Sonnet medium</p>

## A walking skeleton, deployed

- Scaffold with the stack's official generator; commit it untouched.
- One trivial path through every part, with one end-to-end test.
- `.env.example`, CI, a staging deploy.
- `/setup-repo`: `scripts/check`, CLAUDE.md, hooks, reviewer, tracker.
- README (what, how to run, how to check) and `docs/` with Mermaid flow
  charts of the parts and the skeleton's path.

**Run** `/new-app repo`, `/setup-repo`

<p class="out">Ends with: skeleton live on staging, check and CI green, README and charts</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Phase 5 · MVP in scopes</p>

## Slices a user can see, riskiest first

- `/to-spec` from the pitch, `/to-tickets` into scopes like "add a book",
  not layers like "database".
- One fresh thread per scope: `/run-scope`, one at a time. Each ends green,
  reviewed, with its docs and charts updated, and on staging.
- `/shape hill` after each scope, if over 3. The circuit breaker holds.
- Use it yourself before ship.

**Run** `/new-app mvp`

<p class="out">Ends with: every MVP scope merged with evidence</p>
</div>

<div class="slide accent" markdown>
<p class="eyebrow">Phase 6 · Ship</p>

## Live, then it's an ordinary repo

- `/workflow-audit`: every phase's evidence is there, and the README and
  charts describe what ships.
- `/ship`, then the production deploy, with your OK.
- First users; check the success measure from the brief.
- `/harden retro`. From here, new work is a small feature, a big feature
  or a bug.
</div>
