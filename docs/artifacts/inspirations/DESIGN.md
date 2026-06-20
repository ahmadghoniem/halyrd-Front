
# Halyrd Design System (LLM Context Version)

## Product
Halyrd is a desktop-first dark control surface for autonomous on-chain trading agents.

Core principles:
1. Agent lifecycle: PAPER → ELIGIBLE → LIVE → DEMOTED
2. Two-layer risk: Policy (Risk Engine) vs Physics (TWAK Guardrails)
3. Research and Live modes must never share visual language
4. Dark terminal aesthetic with data density over decoration

---

## Visual Philosophy

### Color Contract (Most Important Rule)

**Indigo = Agency**
- Navigation
- Focus states
- Active controls
- Equity curve
- Promotion markers
- System actions

**Green / Red = Money**
- P&L
- Trade outcomes
- Risk status
- Profitability
- LIVE state

These color families NEVER swap jobs.

---

## Core Tokens

### Colors

Background: #0a0a0a
Card: #171717
Border: #262626
Text: #fafafa
Muted: #a3a3a3

Brand (Agency): #6366f1

Success: #22c55e
Danger: #ef4444
Warning: #eab308

### Phase Colors

PAPER
- Indigo text
- Dark indigo background

ELIGIBLE
- Green outline
- Transparent fill

LIVE
- Green fill
- Dark green background

DEMOTED
- Amber text
- Red border

### Research Mode

Hypothetical:
- Indigo family only
- Dashed borders
- HYPOTHETICAL badge
- Never use green/red P&L colors
- Status and gate chips are indigo/neutral too — a passing gate is indigo, not green

---

## Typography

Primary: Satoshi

Mono: JetBrains Mono
- Hashes
- Addresses
- Token IDs
- Machine-readable strings

Rules:
- Numbers use tabular figures
- Weight >= 400 for interactive text
- Prefer stronger weight before stronger color

---

## Layout

Desktop-first only.

Width:
- Max 1280px

Elevation:
1. Background (#0a0a0a)
2. Card (#171717)
3. Raised (#1f1f1f)

Use luminosity, not shadows.

Only modals may use shadows.

---

## Navigation Zones

Two zones only. Research and Live data must never appear together.

### Agent Zone
Real capital and live records.

Routes:
- Console — one screen; `Overview · Trades · Journal · Risk` tabs, Identity card in header
- Settings

### Research Zone
Hypothetical only.

Routes:
- Strategy Research
- Backtesting

Fleet (multi-agent views) is out of scope — do not build it.

---

## Essential Components

### Status Badge

Most important UI component.

States:
- PAPER
- ELIGIBLE
- LIVE
- DEMOTED

Must be visible throughout the application.

### Card

Base surface:
- Background: Card
- Border: Standard
- Radius: 8px
- Padding: 16px

### Research Card

Same as Card but:
- Dashed indigo border
- HYPOTHETICAL badge

### Equity Curve

Color: Indigo

Markers:
- Promotion = Green
- Demotion = Red
- HWM = Indigo

Paper and Live periods should be visually distinguished.

### Risk Desk

Always two columns:

Policy
- Evaluation rules
- Risk vetoes

Physics
- Guardrails
- Position limits
- Slippage controls
- Kill switch

Never merge them.

### Journal

Tags:
- EXECUTED
- SKIPPED
- RISK
- PROMOTION
- DEMOTION

### Kill Switch

Highest-severity action.
Requires confirmation modal.

---

## Shape Scale

sm = 4px
md = 6px
lg = 8px
xl = 12px

Do not exceed 12px radius.

---

## Non-Negotiable Rules

1. Indigo = agency
2. Green/red = money
3. Research ≠ Live
4. Policy risk ≠ Physics risk
5. Status badge visible everywhere
6. Numbers use tabular figures
7. Use luminosity instead of shadows
8. Desktop-first
9. Satoshi everywhere
10. JetBrains Mono only for machine strings

---

## Implementation Priorities

When building components:

1. Preserve phase model
2. Preserve color contract
3. Preserve mode wall
4. Preserve risk separation
5. Preserve data density

Everything else is secondary.
