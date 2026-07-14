# ThemeLab

A theme playground: fixed preview surfaces with dummy content, restyled entirely by swappable token files. Its job is to make trying a new visual identity a 20-minute experiment instead of a redesign — themes that win here graduate into real projects.

Two preview surfaces, switchable in the sidebar (or `?view=site` / `?view=dashboard`):

- **Dashboard** — app-scale: dense data, charts, tables, controls, loading states.
- **Website** — marketing-scale: a product page for a fictional coffee-loyalty app, Perk (nav, hero + phone mockup, stats band, features, testimonial, pricing, CTA band, footer). Stress-tests display type at hero size, full-bleed accent bands, and long-form rhythm. A theme isn't judged until it's been seen on both.

All demo content — the Halcyon ops dashboard and the Perk product page — is fictional; no venture, metric, or product shown is real.

No build step, no dependencies.

## Run

```sh
python3 -m http.server 8080   # then open http://localhost:8080
```

(Any static server works. Opening `index.html` directly also works, except clipboard export needs http(s).)

## How it's structured

| Path | Role |
|---|---|
| `css/base.css` | The dashboard chassis + lab chrome. Structure only — every visual decision routes through a `var(--token)`. A raw hex or font name in this file is a bug. |
| `css/marketing.css` | The website surface + view switching. Same structure-only rule. |
| `themes/<id>/tokens.css` | One folder per theme. Tokens define the full contract under `:root[data-theme="<id>"]`. (New seeds may start flat as `themes/<id>.css`; they convert on a keep/promote verdict.) |
| `themes/<id>/RULES.md` | The theme's non-token opinions, written for agents applying the theme to real apps (see `themes/automata/` for the exemplar). Tokens + rules + the lab-as-exemplar is the whole **pack**. |
| `js/themes.js` | Theme registry (id, name, one-line note). |
| `js/app.js` | Dummy data, fake loading (skeleton shimmer + staggered arrival), SVG charts, theme rail, token export. |

## Adding a theme

1. Copy an existing file in `themes/` and rename the `data-theme` scope.
2. Add its `<link>` in `index.html` and register it in `js/themes.js`.
3. Define every token in the contract (listed at the top of `css/base.css`). Missing tokens fall through to whatever theme loaded last — always define all of them.
4. **Validate the chart palette** (`--chart-1..4`) — colors must pass the six checks against the theme's `--surface`:
   ```sh
   node <dataviz-skill>/scripts/validate_palette.js "#hex,#hex,#hex,#hex" --mode dark --surface "#131b21"
   ```
   Lightness band is OKLCH L 0.48–0.67 (dark) / 0.43–0.77 (light). Order matters: adjacent colors need CVD separation.

## Using it

- All controls live in the **floating ThemeLab palette** (bottom-right by default): drag it by its header, collapse it to a pill with −, position and state persist. The preview surfaces get the full viewport.
- Click a theme in the rail to try it. ★ pins it as the default on next load.
- **Copy tokens** exports the active theme's full token block for pasting into a real project.
- **Refresh data** regenerates the dummy numbers, replaying the loading states.
- When a theme wins, record the verdict in the vault: `knowledge/Areas/Design/Taste.md`.
