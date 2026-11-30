# Walkthrough: hardware add-on

<div class="slide cover" markdown>
<p class="eyebrow">Add-on · hardware</p>

## Extra steps for anything physical

Adds to any track when the work includes a printed or machined part, a PCB,
firmware on a board, or a desktop app that talks to a device. `/hardware`
loads one page per kind.

**Running example:** debounce the foot switch in firmware, and a battery
holder that fits.

**Skill** [`/hardware`](../../skills/hardware/SKILL.md)
</div>

<div class="slide" markdown>
<p class="eyebrow">Parts and CAD</p>

## Measure, model with parameters, test-print small

- Real dimensions from datasheets, listings or calipers, each with its
  source. `/verify-reality` before a default ships.
- Every dimension a named parameter; a fit check for every option in
  `scripts/check`.
- Print the smallest test piece first, then turn feedback into parameters.

!!! example "Battery holder"
    A "402030" cell is 32 mm long with its protection board, not 30 mm. The
    fit check caught it before the full print.

<p class="out">Ends with: a photo of the part fitted, and the measurements</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">PCB</p>

## ERC and DRC in the check, ordering is yours

- Schematic, layout and library in the repo; ERC and DRC in
  `scripts/check`.
- Claude reviews the netlist for the classic misses: decoupling, pull-ups,
  connector pinouts, test points.
- Fab limits checked and outputs exported by script. You approve the order.

<p class="out">Ends with: on arrival, a current-limited first power-up</p>
</div>

<div class="slide" markdown>
<p class="eyebrow">Firmware</p>

## Host tests every turn, the board last

- CLAUDE.md lists build, flash and test commands and reserved pins and
  timers.
- Logic that doesn't need the board runs in host-side tests.
- CI builds every target. Flashing is an `ask` permission.

!!! example "Foot switch"
    The debounce logic gets a host test that feeds a bouncing input and
    expects one press. Only then is it flashed.
</div>

<div class="slide" markdown>
<p class="eyebrow">Device app</p>

## A fake device, one shared protocol

- The protocol sits behind one interface with a fake device, so tests run
  without hardware.
- The fake and the firmware share one protocol definition, checked in CI.
- Unplug, timeout and wrong firmware each get a test.
</div>

<div class="slide accent" markdown>
<p class="eyebrow">Bench check</p>

## No rig? Claude writes the checklist, you run it

- Without a test rig: a numbered checklist of what to plug in, press and
  expect. You report results; they go on the PR.
- With a rig: Claude runs it and attaches the output.
- `/ship` won't pass without the result.
</div>
