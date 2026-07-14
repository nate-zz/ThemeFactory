# Tape — rules

Amber phosphor on burnt black, mono everything, dense and unsentimental. Bloomberg by way of 1983.

**Character:** dense · monetary · unsentimental
**The bold move:** a single typeface for the entire interface — IBM Plex Mono for display, body, and data alike. The terminal *is* the identity; everything else defers to it.

**Scope: app surfaces only.** Tape is a tool identity (dashboards, terminals, trading floors, consoles). Do not apply it to marketing pages or long-form reading — the mono-everything hero was judged too aggressive at that scale (2026-07). If a Tape-themed product needs a marketing page, that page gets its own direction and borrows only the amber + black palette.

## Tokens

`tokens.css` is the complete contract. Extend within the burnt-black ramp; amber (`--accent`) is the one voice of the chrome.

## The rules

1. **Everything is mono.** No second typeface, ever — hierarchy comes from size, weight (400-700), case, and amber. If a layout only works with a proportional font, the layout is wrong for Tape.
2. **Amber is worth money.** `--accent` marks primary actions, the live number, the current row. Never headings-by-default, never decorative fills. On a trading floor the amber cell is the one that's moving.
3. **Density is the point.** Tight line-heights, compact paddings, more rows on screen. Never "air out" a Tape screen to make it friendlier — make the alignment perfect instead.
4. **The black is burnt.** Surfaces stay in the warm `#0e0c08` family; the warmth is what reads as phosphor rather than OLED. No neutral-gray or blue-cast panels.
5. **Everything aligns like a ledger.** Numerals right-aligned in columns; labels uppercase, 0.06em tracking; units and deltas in `--text-muted`. The grid is visible in the data even where no lines are drawn.
6. **Status is the only other color.** ok/warn/bad greens-ambers-reds appear on data and status, sized small (dots, cell text) — never as washes.
7. **Motion is a tick, not a transition.** Value changes may flash (one 120ms opacity/color blink); panels don't slide, nothing scales. Loading is a static message or a plain blink — the terminal never entertains.
8. **Copy is a log line.** Lowercase, abbreviated, timestamped where useful: "filled 09:31:04 · 200 @ 4.99". No pleasantries, no emoji, no exclamation.

## Exemplar

Run ThemeFactory with `?theme=tape&view=dashboard` — the dashboard is the authoritative surface (see Scope above). Where prose is ambiguous, the exemplar wins.
