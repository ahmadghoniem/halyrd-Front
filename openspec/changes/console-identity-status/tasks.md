## 1. Status badge — agent lifecycle union

- [x] 1.1 `src/types/index.ts`: change `StatusBadgeProps["status"]` to `"Paper trading" | "Eligible" | "Live" | "Demoted"`
- [x] 1.2 `src/components/ui/status-badge.tsx`: replace the prop-firm `getStatusConfig` cases with the four lifecycle cases (label, dot color, badge variant), keeping the existing dot+label `Badge` shape
- [x] 1.3 acceptance: `StatusBadge` renders exactly one of "Paper trading" / "Eligible" / "Live" / "Demoted" with a dot, for any single status passed in

## 2. Header — identity cluster

- [x] 2.1 `src/components/layout/Header.tsx`: remove the `rewyndIcon` image, the session-id/capital-derived `headerText`, and its divider
- [x] 2.2 `Header.tsx`: add agent name + strategy name+version text, a `spot` `Badge variant="outline"` chip, and the lifecycle `StatusBadge`, fed from store state
- [x] 2.3 `Header.tsx`: add one reserved empty slot for future watchlist badges (no content) and one reserved proof-link slot for the track-record link (no href yet)
- [x] 2.4 acceptance: header shows agent name, strategy name+version, `spot` chip, and lifecycle badge in place of the old logo/session-id/capital readout; no rewynd logo or `$`-prefixed capital text remains

## 3. Eligible promote signal

- [x] 3.1 `Header.tsx`: render a "Promote to live" CTA (lucide icon + label) next to `StatusBadge` only when the lifecycle status is `"Eligible"`; CTA has no action wired (disabled or no `onClick`)
- [x] 3.2 acceptance: CTA is visible only when status is `"Eligible"` and is absent for "Paper trading" / "Live" / "Demoted"; clicking it performs no action
