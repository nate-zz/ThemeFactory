# Cupertino — rules

iOS liquid glass, daylight version: frosted white panels floating over a quiet single-hue periwinkle wallpaper.

**Status: kept as a reference identity.** This is a deliberate homage to Apple's design language, not a house-original direction. Use it for iOS-flavored client work, native-feel companions, or as a study — don't present it as an invented identity, and don't let its glassmorphism leak into other themes (glass-everywhere is on the house anti-taste list; here it's the *entire point*, which is the only justification that makes it legal).

**Character:** serene · native · weightless
**The bold move:** the panel *is* glass — translucent white + `blur(22px) saturate(1.7)` + an inset top highlight (the lit edge) + one long soft shadow. Everything else stays quiet so the material does the talking.

## Tokens

`tokens.css` is the complete contract. Note the two-layer background (`--bg-image`: one light source, high left, single hue family) — the glass only reads if something colored sits behind it.

## The rules

1. **One material, used honestly.** Panels are glass; buttons and controls are solid or lightly frosted. Never stack glass on glass more than once — a glass card inside a glass panel is the limit, and the inner one uses `--surface-2`.
2. **The wallpaper is one hue.** Whatever sits behind the glass keeps a single hue family and a single light direction. Multi-hue blob wallpapers are explicitly banned (that revision *is* this theme's history).
3. **System type, system restraint.** The font stack is the platform's on purpose. No display-font substitution, sentence case everywhere, slightly negative tracking on large text only. Hierarchy via SF-style weight steps, not color.
4. **iOS blue is the only chrome color.** `--accent` on primary actions, links, toggles, selection. Status colors live in data. Nothing else in the chrome is colored — tinted-icon-box grids are exactly what this theme must not become.
5. **Radius is generous and uniform.** 20px panels, 12px controls, from the tokens — continuous-curve feel, no mixing in sharp elements.
6. **Depth is light, not lines.** Borders are near-invisible; separation comes from the blur, the edge highlight, and the shadow. If a divider is needed inside a panel, it's a hairline at `--grid-line` strength.
7. **Motion is fluid and brief.** Ease-out, 200-300ms, small translate+fade; controls respond with a gentle press state. Nothing snaps (that's Night City), nothing bounces cartoonishly.
8. **Copy is calm and native.** Sentence case, short, Apple-cadence ("All caught up"). No emoji in chrome, no exclamation.

## Exemplar

Run ThemeFactory with `?theme=cupertino` — both views. Sibling: `themes/cupertino-night/` (same bones after dark; shared rules, its file lists only the deltas).
