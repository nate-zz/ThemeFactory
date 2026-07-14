# Night City — rules

Scanner cyan on void blue. Hard edges, uppercase telemetry, lock-on energy. A targeting HUD that happens to be an app.

**Character:** vigilant · technical · charged
**The bold move:** one electric voice — scanner cyan (`--accent`) — against a near-void blue world. Everything is dark, dense, and rectilinear so the cyan reads like a live signal.

## Tokens

`tokens.css` is the complete contract. Extend by mixing within the blue-steel ramp (`--bg` → `--surface-2` → `--border`); never add a second bright hue to the chrome — chart/status colors are the only other voices.

## The rules

1. **Cyan is a signal, not a paint.** `--accent` marks the primary action, live/selected state, and focus. It never fills large areas, never tints backgrounds, never colors body text. When everything glows, nothing is locked on.
2. **Edges stay hard.** 2-3px radius max (the tokens), no soft shadows, no glass. Separation comes from `--border` hairlines and surface steps — think bezels, not clouds.
3. **Labels are telemetry.** UI labels/overlines: uppercase Chakra Petch, 0.08em tracking. They should read like readouts. Body text is IBM Plex Sans, sentence case, never tracked.
4. **Data is instrumentation.** Numbers, coordinates, timestamps in IBM Plex Mono. Dense tables are in character — don't air them out; align them.
5. **The dark is blue, not black.** Every surface carries the blue cast (`#05090e` family). Pure #000 or neutral gray panels break the world.
6. **Motion is mechanical.** Fast (100-150ms), linear/ease-out, opacity and border-color changes. A selection can snap; nothing eases luxuriously, nothing bounces. Subtle scanline/sweep effects are allowed only on explicitly live elements.
7. **Copy is clipped.** Terse, operational, lowercase-or-caps: "locked", "3 targets", "sync complete". No warmth, no exclamation. The HUD doesn't chat.
8. **Hierarchy by luminance.** Emphasis = brighter text or a cyan hairline, never bigger radius, never a glow-blob. Reserve true glow for at most one signature element per screen.

## Exemplar

Run ThemeFactory with `?theme=nightcity` — `&view=dashboard` (its home turf) and `&view=site`. Where prose is ambiguous, the exemplar wins.
