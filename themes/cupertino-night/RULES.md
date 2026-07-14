# Cupertino Night — rules

The liquid-glass theme after dark: smoked glass over a midnight single-hue wallpaper. Same bones as Cupertino — **read `themes/cupertino/RULES.md` first; all eight rules apply.** This file is only the night deltas.

**Status:** kept as a reference identity (homage to Apple's language), same as its sibling. Of the pair, this is the one closer to the house's dark-leaning vibe.

## Night deltas

1. **Dark glass shows its edge less.** The inset top highlight is a sliver (`rgb(255 255 255 / .14)`), not a shine. Don't brighten it to make panels "pop" — smoked glass that glows at the rim reads as plastic.
2. **The dark is indigo, not black.** Wallpaper and surfaces stay in the `#0B1024` family with the cool moonlit glow high-left. Pure black backgrounds kill the glass (nothing behind it = nothing to blur).
3. **Borders do slightly more work at night.** The white-alpha hairline (`--border`) is the main separator where the shadow disappears into the dark; keep it faint but present.
4. **Text brightens, color calms.** Text runs near-white; the iOS blue shifts to its dark-mode value (`#0A84FF`); status colors are the brighter dark-mode set from the tokens. Large colored fills are even more restrained than in daylight.
5. **Elevated ≠ lighter gray.** A raised element gets more blur-visibility and shadow (`--surface-2`, stronger drop), not a flat lighter panel — that's how glass stacks, and the difference between this theme and generic dark mode.

## Exemplar

Run ThemeFactory with `?theme=cupertino-night` — both views. Where prose is ambiguous, the exemplar wins.
