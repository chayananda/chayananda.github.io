# Portfolio design system — token bridge (draft)

The production visual baseline is **Theme A**. Theme B intentionally starts as an identical copy to allow safe experimentation. To switch the published theme, change `activeTheme` in `tokens.json` to A or B, rebuild and merge after reviewing.

## Workflow

1. Maintain equivalent Figma variable modes A and B (Figma file not yet connected).
2. Export the active theme's variable values into the matching `themes.<mode>.tokens` keys. For now use a reviewed manual export; Figma Professional does not include the Variables REST API, so there is no unattended Figma polling.
3. For a font-family change, update the CSS font stack and the corresponding Google Fonts family/weights list together; custom fonts require a separate web-font setup.
4. Run `python3 scripts/build.py` then `python3 -m http.server 8000`. Inspect all pages and mobile layout.
5. Open a pull request, review and merge to master. The existing Pages workflow builds and deploys. Revert a commit or choose A to roll back.

The generator validates both modes and writes `assets/css/tokens.css` before the existing build. The HTML links the generated file with a content hash. Never edit the generated CSS directly.

## Mapping

CSS keys remain identical to the original site to minimize regressions. Figma can use human-readable names with matching web code syntax (e.g. color/background/canvas → var(--bg), typography/body/family → var(--font-body), button/primary/background → var(--button-primary-bg)). Responsive clamp() expressions and composite shadows are CSS-specific; keep those as strings or documented responsive rules rather than pretending they are Figma float values.

## Scope

This is the first tokenization pass: existing global foundations, primary/secondary buttons, and shared accent/status effects. The site is dark-first. A light palette needs additional work for overlays, logos, gradients, accessibility and remaining hardcoded component values. Case-study mockup artwork, metallic education badges and separately hosted Play apps retain their specific styling. Component structure, animations and responsive layout still live in code. Figma export integration and library creation are separate pending tasks.

Do not store API credentials in this public repository. No secrets are needed for this draft.
