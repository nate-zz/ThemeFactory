# Automata — rules

Parchment and taupe, zero radius, no shadows. Quiet, melancholy, precise. The Nier taste: a machine interface rendered on old paper.

**Character:** austere · elegiac · exact
**The bold move:** total flatness on parchment — zero radius, zero shadows, zero glow, everywhere, no exceptions. Depth exists only as 1px borders and surface steps.

## Tokens

`tokens.css` is the complete contract (semantic: `--bg --surface --text --accent` …). Apply as-is; extend by deriving from the existing values (mix toward `--text` for darker steps, toward `--bg` for lighter), never by importing new hues.

## The rules

1. **Nothing curves, nothing floats.** Radius is 0 on every element — buttons, inputs, cards, avatars, checkboxes. No `box-shadow`, no `backdrop-filter`, no gradients. If two surfaces must separate, use `--border` or a `--surface-2` step.
2. **Monochrome world, one ink.** Everything lives in the taupe ramp. `--accent` is itself just the darkest taupe — emphasis comes from *inversion* (dark fill, parchment text: see `--accent`/`--on-accent`), never from a new hue. Chart colors and ok/warn/bad states are the only chromatic voices, and they stay inside data and status.
3. **Labels are engraved.** All UI labels/overlines: uppercase, `0.14em` tracking, display face (Saira Semi Condensed), 500-700 weight. Body text is sentence case Manrope and never tracked. The contrast between engraved labels and quiet prose *is* the hierarchy system.
4. **Data is mono.** Numbers, timestamps, IDs, and table figures set in Space Mono. Align columns; `tabular-nums` is redundant with mono but keep numerals right-aligned.
5. **Emphasis by weight and inversion only.** No color-changed text for emphasis, no italics, no underlines outside links. A selected/active state is the inverted block (rule 2).
6. **Motion is near-still.** Opacity and background-color transitions only, 120-160ms, linear or ease-out. Nothing moves position, nothing scales, nothing bounces. Loading states are static or a plain opacity pulse.
7. **Generous quiet, hard edges.** Whitespace is wide (the theme reads sparse), but every edge lands exactly on the grid — this look survives entirely on alignment. "Almost aligned" kills it faster than any wrong color.
8. **Voice matches.** UI copy is terse, lowercase-calm, no exclamation, no emoji. Think field manual, not app.

## Exemplar

The lab shell rendering this theme is the reference for every rule above: run ThemeFactory with `?theme=automata` — `&view=dashboard` for app-scale idioms, `&view=site` for marketing-scale. Where these rules are ambiguous, the exemplar wins.
