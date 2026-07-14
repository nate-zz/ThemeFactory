# Overprint — rules

A risograph zine, not a screen. Cream paper, indigo ink, four riso drums for data — and every panel's shadow is a second print pass that landed 4mm off.

**Character:** handmade · bold · off-register
**The bold move:** misregistration as the signature — every raised element casts a *hard* offset shadow in blue ink (`--shadow: 4px 4px 0`). No blur exists anywhere in this world, because print has no soft shadows.

## Tokens

`tokens.css` is the complete contract. The palette is a print shop's inventory: paper (`--bg`/`--surface`), indigo ink (`--text`), riso pink (`--accent`), and the four drum colors (`--chart-1..4`: blue, orange, green, pink). Extend by reusing drum colors, never by mixing new "screen" colors — if the drum doesn't exist, the ink doesn't either.

## The rules

1. **Print physics only.** Hard offset shadows, solid fills, visible 1px+ ink borders. No blur, no gradient, no transparency-as-depth, no glass. Overlaps may "overprint" (multiply-style color interaction) — that's the one blend the metaphor allows.
2. **Ink sits on paper.** Text is indigo on cream, never gray-on-white. Muted text is diluted indigo (`--text-muted`), like a lighter ink pass.
3. **Display type is ink-trap chunky.** Fraunces at 600-800 for headlines — big, confident, editorial. Space Grotesk for UI/body, Courier Prime for data and captions (the typewriter paste-up voice).
4. **Pink is the highlighter drum.** `--accent` for primary actions and the current thing. It's loud, so it's rationed — one pink statement per view; the drums stay inside charts and small marks.
5. **Compose like a paste-up.** Asymmetry is welcome: rotated tags, a rubber-stamp label, a hand-drawn rule — at most one such flourish per screen, set against otherwise strict alignment. Zine energy comes from restraint breaking *once*.
6. **Motion is a page, not a fade.** State changes snap or step (like flipping a leaf); the offset shadow may shift 1-2px on press, as if stamped harder. Nothing floats, nothing eases longer than ~150ms.
7. **Texture is ink, not noise.** If texture is wanted, it's subtle ink coverage variation on large fills — never a grain overlay on the whole page.
8. **Copy has zine confidence.** Short declarative lines, occasional all-caps stamp labels ("FRESH", "SOLD OUT"), no corporate hedging, no emoji — the drum colors are the exclamation marks.

## Exemplar

Run ThemeFactory with `?theme=overprint` — both `&view=dashboard` and `&view=site` are authoritative. Where prose is ambiguous, the exemplar wins.
