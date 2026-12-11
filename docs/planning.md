# Planning by priority and usage

Building with Claude is fast. Two other things run out first: your plan's
usage, and your attention. This page plans around those two, not around
time. There are no time estimates anywhere in the workflow. Work is sized in
scopes and sessions, and stops when its usage share is spent.

## One list: Now, Next, Parked

Keep one ranked list of everything you're working on, in one place you
read every day (a `goals.md`, a pinned issue, a note).

- **Now:** at most two items, say one for work and one personal. Only these
  get threads, sessions or routines.
- **Next:** ranked. When a Now item ships or parks, the top of Next moves
  up. Nothing else starts.
- **Parked:** everything else. Its state is written down (a checkpoint, the
  tracker), so picking it back up costs one read, not a re-explanation.

Each Now item has a bet: a budget in scopes and a done check
(`/shape`'s "Budget, not dates"). Starting something that isn't on the list
is a decision to swap it in, made on purpose.

## Usage is the budget

1. **At the start of the week,** run `/usage` and split what's left between
   the Now items. Write the split next to the list ("work 60%, personal
   40%").
2. **Per scope,** `/run-scope` reads `/usage` before and after and puts both
   figures in the PR. A scope that cost a lot is a reason to label the next
   similar one `local-ok`, or to cut it.
3. **When an item's share is spent,** it stops where it is, at the next
   checkpoint. It isn't moved to another item's share.
4. **When the limit resets,** work restarts from the top of Now. No
   re-planning needed: the list already says what's first.

## Following along

- **One scope at a time per Now item.** Parallel scopes finish faster but
  leave you several PRs and threads to track. One at a time keeps one
  thing to review.
- **One daily digest** of what needs you (merges, answers, bench tests),
  from a routine ([Routines](routines.md)), instead of a message from every
  thread.
- **Clear the digest in one sitting.** Anything waiting on you holds up the
  next scope.

## Why not dates

Dates were set at every bet and overridden almost every time: the work
finished early, or it waited on a person, not on building. A date also
turns silently stale: a cycle can end with nothing built and nobody
notices. Scope counts, sessions per scope and usage are things that
actually run out, and the circuit breaker trips on them. Real lead times
(parts, PCB fab, a booked bench) still have dates, as dependencies.
