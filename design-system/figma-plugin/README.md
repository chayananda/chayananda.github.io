# Chayananda DS Sync

Figma file: https://www.figma.com/design/um5r0GH92EMRBYVTrnm0H0

## Install (Figma desktop)

1. Clone this repository and check out the design-system/token-bridge-v1 branch (or master after merge).
2. In Figma desktop, create a development plugin using Plugins > Development > New plugin, then choose a custom UI. Figma may require a locally assigned numeric plugin ID: keep the generated ID in its manifest, and copy the other manifest settings plus code.js and ui.html from this folder into that development plugin. Alternatively try Import plugin from manifest using this folder.
3. Open the design-system file. Run the development plugin, select A or B, and click Export tokens.
4. Save or copy the resulting JSON into design-system/tokens.json. Both modes are exported; activeTheme controls production.
5. Review the diff, verify font names/weights are available via Google Fonts (or configure local fonts), run the site's normal build, and commit the change to a review branch. Merge only after visual and accessibility checks.

No GitHub PAT, Figma token, or server is needed. This is an export bridge, not unattended or direct GitHub publishing. The plugin has not been installed/executed in Figma desktop by this agent.

## Contract

Mapped variables use descriptions of the form CSS key | format | CSS baseline. Keep the key and format intact. Color aliases within the collection export as CSS var() references. Numeric dimensions use px; the fixed body type scale uses rem with a 16px conversion. Responsive values and shadows are strings. Font variables contain the primary font family only; original fallback stacks and Google Fonts weights are retained from the embedded baseline. Review font loading manually for new fonts. The embedded baseline is the initial site version; this export intentionally controls only the mapped theme configuration. Independently hosted Play projects and un-tokenized CSS are not affected.

A and B are initially identical. To restore the original version, use Git history; A can itself be edited. The Figma document is not yet published as a team library.

CDS 2.0 alpha: the exporter supports cross-collection color aliases and retains the original compatibility JSON. It does not yet export the entire typed DTCG catalog; the canonical CSS mapping is generated from the contract.
