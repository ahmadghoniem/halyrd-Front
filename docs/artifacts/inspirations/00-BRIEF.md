# Halyrd Redesign — Brief & Guardrails

> Read first. Then `01-IA.md` (navigation) and `02-SCREENS.md` (per-screen build).

Build Halyrd's redesign from the design system in `DESIGN.md`. Compose every
screen from its tokens and components — don't invent new patterns.

## Files
- `DESIGN.md` — design system + rules. **Source of truth; never contradict it.**
- `01-IA.md` — the screens and how navigation is organized.
- `02-SCREENS.md` — how to build each screen.

## What Halyrd is
A **control surface for autonomous on-chain trading agents**. An agent
forward-tests a strategy on paper, builds a track record, and the operator
decides when it has earned real capital on BSC — kill switch always in reach.

Not a retail trading app, not a portfolio tracker. Think Bloomberg Terminal /
institutional workstation: calm, data-dense, dark, precise.

The agent is always in one **phase** — `PAPER → ELIGIBLE → LIVE → DEMOTED` —
and that state must be legible from anywhere in ~100ms.

## Aesthetic
Disciplined data-dense dark terminal, not playful crypto.

- **Keep**: near-black canvas, luminosity-only elevation, the color contract,
  Satoshi type, tabular numerals.
- **Allow** warmth in layout/hierarchy only: generous spacing on the equity
  hero, one confident primary CTA, calm card rhythm, smooth progress easing.
- **Never**: neon, glassmorphism, mascots, blob shapes, emoji-UI, confetti,
  candy-colored P&L. If it belongs on a memecoin dashboard, it's wrong.

## Rules
Canonical in `DESIGN.md` §Non-Negotiable Rules — don't restate them. Breaking
any is a defect. The gut-check: before any green/red/amber, ask *"dollars or an
outcome?"* — if no, it's indigo or neutral.

## Order of work
1. Read `DESIGN.md` once.
2. Apply `01-IA.md` navigation.
3. Build per `02-SCREENS.md`, one screen at a time — finish each before the next.
4. Self-check against `DESIGN.md` §Non-Negotiable Rules + the `02-SCREENS.md`
   checklist.

If anything contradicts `DESIGN.md`, **`DESIGN.md` wins** — note it, don't guess.
