# Changelog

## 1.1.0 (staging, 2026-12-13)
Accessibility pass across the four graduated /tools/ apps and the apexdevgroup.net /tools/ page (WCAG 2.2 AA). Additions
only; nothing renamed or removed.

- Tokens: `line-strong` (#767676, interactive borders on light, 4.5:1 on white), `line-strong-dark` (#8b8c94, 5.9:1 on
  night), `error-dark` (#ff9b8f, error text on dark, 9:1 on night).
- Base: `cursor: pointer` on `a[href]`, selects, checkboxes, radios and button-type inputs as well as buttons and
  summaries; `not-allowed` for disabled and `aria-disabled="true"`, `progress` inside `aria-busy="true"`.
- Base: light teal focus ring in dark headers and footers that use `bg-night` without `.on-dark`; dark teal again in light
  panels (`.on-light`, `bg-white`) inside a dark band.
- Base: `prefers-reduced-motion: reduce` now stops every transition and animation, not just smooth scrolling.
- Arrows rule documented: ↗ only for links that open in a new tab (`target="_blank" rel="noopener noreferrer"` plus
  "(opens in a new tab)" text); same-tab links and buttons use →. `.btn-primary svg.arrow-right` slides right on hover.
- Components: `.skip-link` (two-tone ring, 44px), `.tap` / `.tap-sm` / `.tap-block` touch targets, `.btn-ghost`,
  `.card-link` (single-link clickable card with a visible CTA, hover lift, ring around the whole card, reduced-motion
  safe), `.disclosure` (44px summary with chevron), `.input` (light and `.on-dark`), `.field-error`.

## 1.0.0 (2026-12-11)
First release. Brought together from apexdevgroup.net (`src/styles/global.css`, `public/brand/`) and the Skunkworks kit.

- Tokens in `tokens/tokens.json`, generated as plain CSS variables and as a Tailwind 4 theme.
- Base, type scale, components and print rules as plain CSS.
- Components from the APEX site: tagline crescendo, dot, rule, primary button, arrow link, pill, placeholder tag,
  live pulse dot.
- Components from the Skunkworks kit: line field (now still by default), status pills for results and project stages,
  score gauge, empty, loading and error states.
- Brand files: wordmarks, logo, favicons, logo kit, line field art; Inter Variable font.
