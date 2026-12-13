# uixcore

The APEX DEVELOPMENT GROUP design system: one home for design tokens, brand assets, base CSS and shared components.
apexdevgroup.net and Skunkworks both install it, so a brand or pattern change is made once, here.

Private repository. Default branch `master`. Agents: read `AGENTS.md` first.

## What's in it

| Path | What it is |
| --- | --- |
| `tokens/tokens.json` | **The source of truth** for colors, fonts, radius, spacing, layout and easing. Edit here only. |
| `css/tokens.css` | Generated. Plain CSS variables (`--night`, `--accent-ink`, `--radius-lg`, `--space-4`). |
| `css/tailwind-theme.css` | Generated. The same values as a Tailwind 4 `@theme` (`--color-night`, so `bg-night` works). |
| `css/base.css` | Page defaults, focus rings (dark teal on light, light teal on `.on-dark` and `bg-night` bands), selection, pointer cursors on every clickable element, reduced motion, `.sr-only`, `.wrap`. |
| `css/type.css` | Type scale: `.t-display`, `.t-stat`, `.t-h2`, `.t-h3`, `.t-body`, `.t-small`, `.t-label`. |
| `css/components.css` | Tagline crescendo and `.dot`, line field, `.rule`, `.btn-primary`, `.link-arrow`, `.pill`, `.placeholder-tag`, `.status` (results and project stages), `.score-ring`, `.state`, `.live-dot`; since 1.1.0 also `.skip-link`, `.tap` / `.tap-sm` / `.tap-block` touch targets, `.btn-ghost`, `.card-link` (clickable card), `.disclosure`, `.input` and `.field-error`. |
| `css/print.css` | Shared print rules (black on white, 11pt, link addresses written out). |
| `css/fonts.css` | `@font-face` for Inter Variable from `/fonts/inter-latin.woff2`. |
| `css/apex.css` | All of the above in one import, for sites without Tailwind. |
| `css/tailwind.css` | The Tailwind 4 entry: theme plus layered base and components. |
| `brand/` | Wordmarks (black, white, boxed; SVG and PNG at 225 to 2000px), `apex-logo.svg`, favicons, `apple-touch-icon.png`, `apex-logo-kit.zip`, `line-field.svg`. |
| `fonts/inter-latin.woff2` | Inter Variable, latin. |
| `partials/tagline.html` | Tagline markup. |
| `docs/demo.html` | Every component on one page, to check by eye. |

## Install

It's a private GitHub dependency, pinned to a release tag:

```
npm install github:apexdevgroup/uixcore#v1.0.0
```

Installing needs GitHub access to this repo: your own login locally, or a read-only token where a build server
installs it (see "Builds" below).

## Use it

**Tailwind 4 site** (apexdevgroup.net), in the main CSS after Tailwind:

```css
@import "tailwindcss";
@import "uixcore/css/tailwind.css";
```

**Plain CSS site** (Skunkworks): link or bundle `css/apex.css`, and copy `fonts/inter-latin.woff2` to `/fonts/` and the
brand files you use (at least `brand/line-field.svg` if you use `.line-field`) to `/brand/` on the site at build time.
Nothing is loaded from another domain at runtime.

**Brand files**: copy from `node_modules/uixcore/brand/` in the site's build step rather than committing second
copies.

## Accessibility rules (WCAG 2.2 AA)

Every APEX site and tool is held to WCAG 2.2 AA, and these shared pieces do most of the work:

- **Focus:** a 2px ring at 3px offset on every focusable element. Dark teal (`--accent-ink`) on light; light teal
  (`--accent`, 10:1 on night) inside `.on-dark` or any `bg-night` header or footer; back to dark teal in a light
  panel inside a dark band (add `.on-light` or `bg-white`, as on the mobile menu sheet).
- **Cursor:** `cursor: pointer` on links, buttons, summaries, selects, checkboxes, radios and their labels;
  `not-allowed` when disabled or `aria-disabled="true"`. Never hide the cursor.
- **Borders:** use `--line-strong` (4.5:1 on white) for inputs, buttons and clickable cards; `--line` is for hairlines
  only (it is under 3:1).
- **Touch targets:** 44x44px with `.tap` (header nav, icon buttons, back to top) or `.tap-sm` (footer link lists;
  32px on large screens with a mouse, still above the 24px AA minimum).
- **Skip link:** `<a class="skip-link" href="#main">Skip to content</a>` first in `<body>`, `<main id="main" tabindex="-1">`.
- **Forms:** visible `<label for>`, `.input`, and on error `aria-invalid="true"` plus `aria-describedby` pointing at a
  `.field-error` with `role="alert"`. Busy buttons use `aria-disabled="true"` (not `disabled`) so focus stays put.
- **Motion:** under `prefers-reduced-motion: reduce`, every transition and animation is cut to 0.01ms.

## Arrows: ↗ means a new tab

A standing APEX rule (Jeremy, 2026-12-13):

- **↗ (diagonal arrow) always means the link opens in a new tab.** Use it only with
  `target="_blank" rel="noopener noreferrer"` and screen-reader text:
  `<span class="sr-only"> (opens in a new tab)</span>`.
- **Same-tab links, CTAs and buttons use →** (or no arrow), never ↗. Form submit buttons are same-tab.
- SVGs for the `.btn-primary` arrow tile (12x12, `aria-hidden="true"` on the wrapping span):
  - Same tab →: `<svg class="arrow-right" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1.5 6h9M7 2.5 10.5 6 7 9.5" stroke="currentColor" stroke-width="1.4"/></svg>`
  - New tab ↗: `<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" stroke="currentColor" stroke-width="1.4"/></svg>`
- On hover the → slides right (`svg.arrow-right`); the ↗ slides up and right.

## Change something

1. Edit `tokens/tokens.json` (values) or the files in `css/` (patterns). Never edit `css/tokens.css` or
   `css/tailwind-theme.css` by hand.
2. `npm run build`, then `npm run check`.
3. Open `docs/demo.html` and look at what changed.
4. Add a line to `CHANGELOG.md`, bump `version` in `package.json`, commit, and tag the release (`v1.1.0`).
5. Bump the tag in each site, try it on that site's staging, then release the site as usual.

Versions: patch for fixes that look the same, minor for additions, major for anything that renames or removes a
class or token, or visibly changes an existing pattern.

## Builds

Cloudflare's Git builds can only install this package with a GitHub token that can read it, stored as a build
secret on that Worker. Until a site builds that way, installs happen on a machine already signed in to GitHub.
