// Theme registry. To add a theme:
//   1. Create themes/<id>/tokens.css defining the full token contract under
//      :root[data-theme="<id>"]  (copy an existing theme as a starting point)
//   2. Add a <link> for it in index.html
//   3. Register it here. That's all — the rail picks it up.
// A theme that earns a keep/promote verdict becomes a full *pack*: add
// themes/<id>/RULES.md (its non-token opinions, for agents applying the
// theme elsewhere — see themes/automata/ for the exemplar pack).
// Legacy flat files (themes/<id>.css) still work; convert on promotion.
const THEMES = [
  { id: "automata",  name: "Automata",   note: "parchment & taupe · quiet" },
  { id: "nightcity", name: "Night City", note: "scanner HUD · hard edges" },
  { id: "overprint", name: "Overprint",  note: "riso inks · off-register print" },
  { id: "tape",      name: "Tape",       note: "amber phosphor · dense mono · app surfaces" },
  { id: "cupertino", name: "Cupertino",  note: "liquid glass · frosted light" },
  { id: "cupertino-night", name: "Cupertino Night", note: "liquid glass · midnight" },
];
// Three seeds were killed in the 2026-07-13 verdict round (one vanilla, one
// with no bold move, one unclaimed nostalgia). Verdict ledger lives outside
// this repo.
