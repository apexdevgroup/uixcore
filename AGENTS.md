# AGENTS.md

Instructions for AI agents working in this repo. People: start with `README.md`. `CLAUDE.md` only points here.

## What this is
The APEX DEVELOPMENT GROUP design system. Every APEX site (apexdevgroup.net, Skunkworks and anything after) gets its
tokens, brand assets and shared CSS from here. Sites never keep their own copies of what lives here.

## Commands
- `npm run build`: regenerate `css/tokens.css` and `css/tailwind-theme.css` from `tokens/tokens.json`.
- `npm run check`: fails if those generated files are out of date. Run before every commit.

## Rules
- **`tokens/tokens.json` is the source of truth.** Change values there and rebuild; never hand-edit the generated files.
- **Default branch `master`.** Releases are tags (`v1.0.0`) on `master`, with a `CHANGELOG.md` entry and the matching
  `version` in `package.json`.
- **Semantic versions.** Renaming or removing a class or token, or visibly changing an existing pattern, is a major
  version. Sites pin a tag and upgrade on purpose.
- **Framework-free.** Plain CSS and static files only: no build step required to use it, no runtime JavaScript, no
  dependencies. Tailwind support stays in `css/tailwind-theme.css` and `css/tailwind.css`.
- **No outside requests.** No CDN fonts, scripts or images; everything ships in the package.
- **Accessibility:** WCAG 2.2 AA. Text colors must pass contrast for the background they're meant for; focus stays
  visible; status never by color alone; targets at least 44px; respect `prefers-reduced-motion`; nothing moves on its
  own for more than 5 seconds (motion that runs longer must be user-started or stoppable).
- **Brand:** "APEX" and "APEX DEVELOPMENT GROUP" in capitals; the tagline is "Build. Maintain. Evolve."; teal is used
  sparingly. Don't change logos or the tagline without Jeremy's approval.
- **What belongs here:** anything two or more APEX sites share. One-site patterns (a page's own animation, a form that
  exists once) stay in that site.
- **Visible changes need approval.** Ask Jeremy before changing anything that alters how the live sites look.
- No secrets. Don't touch anything in the `hzdg` GitHub organization.

## When you change something
Update `docs/demo.html` if a component's markup changes, add a `CHANGELOG.md` line, and note in the commit which sites
will need to bump the version.
