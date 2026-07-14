/* ThemeLab app: dummy data, fake loading, charts, theme rail.
   No dependencies, no build step. Charts are inline SVG; every color
   they use comes from a CSS token via class, never a hex literal. */

"use strict";

const $ = (sel, el = document) => el.querySelector(sel);
const SVG_NS = "http://www.w3.org/2000/svg";

/* ---------------- dummy data ---------------- */

// Seeded PRNG so "random" data is stable across reloads (nicer for
// comparing themes) but scrambles on Refresh.
let seed = Number(localStorage.getItem("themelab.seed")) || 42;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

// All demo data is fictional — invented company (Halcyon) and ventures.
// Nothing here references a real product or project.
const VENTURES = [
  { name: "Sundial",  metric: "Sign-ups", base: 480, unit: "" },
  { name: "Ledgerly", metric: "MRR",      base: 1240, unit: "$" },
  { name: "Puffin",   metric: "Plays",    base: 2100, unit: "" },
  { name: "Inkwell",  metric: "Renders",  base: 96,  unit: "" },
];

function genSeries(n, base, vol) {
  const out = [];
  let v = base;
  for (let i = 0; i < n; i++) {
    v = Math.max(2, v + (rand() - 0.48) * vol);
    out.push(Math.round(v));
  }
  return out;
}

function genData() {
  return {
    tiles: VENTURES.map((v, i) => {
      const series = genSeries(14, v.base / 14, v.base / 30);
      const total = series.reduce((a, b) => a + b, 0);
      const delta = Math.round((rand() - 0.4) * 30);
      return { ...v, series, total, delta, color: `var(--chart-${i + 1})` };
    }),
    checkins: genSeries(30, 120, 28),
    revenue: [
      { label: "Sundial",  value: Math.round(2400 + rand() * 1800) },
      { label: "Ledgerly", value: Math.round(800 + rand() * 2600) },
      { label: "Puffin",   value: Math.round(150 + rand() * 500) },
      { label: "Inkwell",  value: Math.round(90 + rand() * 400) },
      { label: "Other",    value: Math.round(40 + rand() * 200) },
    ],
    activity: [
      ["New subscriber", "Sundial",     "2m ago",  ["ok", "Active"]],
      ["Invoice paid",   "Ledgerly",    "9m ago",  ["ok", "Paid"]],
      ["High score",     "Puffin",      "24m ago", ["ok", "Logged"]],
      ["Render failed",  "Inkwell",     "1h ago",  ["bad", "Failing"]],
      ["Deploy",         "Sundial API", "3h ago",  ["ok", "Healthy"]],
      ["Queue stalled",  "Quill",       "5h ago",  ["warn", "Paused"]],
    ],
  };
}

/* ---------------- number formatting ---------------- */

const fmt = (n, unit = "") =>
  unit + n.toLocaleString("en-US");

/* ---------------- svg helpers ---------------- */

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function linePath(points) {
  return points.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");
}

/* ---------------- charts ---------------- */

// Sparkline: tiny single-series line, no axes, venture-colored.
function renderSparkline(container, series, color) {
  container.innerHTML = "";
  const w = 200, h = 28, pad = 2;
  const min = Math.min(...series), max = Math.max(...series);
  const x = i => pad + (i / (series.length - 1)) * (w - pad * 2);
  const y = v => h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: "none", "aria-hidden": "true" });
  const path = svgEl("path", { d: linePath(series.map((v, i) => [x(i), y(v)])), class: "spark-line" });
  path.style.stroke = color;
  svg.appendChild(path);
  container.appendChild(svg);
}

// Area chart: single series over 30 days, crosshair + tooltip on hover.
function renderAreaChart(slot, series) {
  slot.innerHTML = "";
  slot.removeAttribute("data-loading");
  const w = 560, h = 220, padL = 34, padR = 8, padT = 10, padB = 22;
  const max = Math.max(...series) * 1.15;
  const x = i => padL + (i / (series.length - 1)) * (w - padL - padR);
  const y = v => padT + (1 - v / max) * (h - padT - padB);

  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "img",
    "aria-label": `Daily check-ins over 30 days, ranging ${Math.min(...series)} to ${Math.max(...series)}` });

  // grid: 3 recessive horizontal lines + y labels
  for (let g = 1; g <= 3; g++) {
    const gy = padT + (g / 4) * (h - padT - padB);
    svg.appendChild(svgEl("line", { x1: padL, x2: w - padR, y1: gy, y2: gy, class: "chart-grid-line" }));
    const val = Math.round(max * (1 - g / 4));
    const label = svgEl("text", { x: padL - 6, y: gy + 3.5, "text-anchor": "end", class: "chart-axis-text" });
    label.textContent = val;
    svg.appendChild(label);
  }
  // x labels: first / mid / last day
  [[0, "Jun 6"], [14, "Jun 20"], [29, "Jul 5"]].forEach(([i, t]) => {
    const label = svgEl("text", { x: x(i), y: h - 6, "text-anchor": i === 0 ? "start" : i === 29 ? "end" : "middle", class: "chart-axis-text" });
    label.textContent = t;
    svg.appendChild(label);
  });

  const pts = series.map((v, i) => [x(i), y(v)]);
  const area = svgEl("path", { class: "chart-area",
    d: linePath(pts) + `L${x(series.length - 1)},${h - padB}L${x(0)},${h - padB}Z` });
  svg.appendChild(area);
  svg.appendChild(svgEl("path", { class: "chart-line", d: linePath(pts) }));

  // hover layer: crosshair + dot + tooltip
  const cross = svgEl("line", { class: "crosshair", y1: padT, y2: h - padB, visibility: "hidden" });
  const dot = svgEl("circle", { class: "crosshair-dot", r: 4, visibility: "hidden" });
  svg.appendChild(cross); svg.appendChild(dot);

  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.hidden = true;
  slot.appendChild(tip);

  const days = series.map((_, i) => {
    const d = new Date(2026, 5, 6 + i); // dummy range Jun 6 – Jul 5
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });

  svg.addEventListener("pointermove", e => {
    const rect = svg.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * w;
    const i = Math.max(0, Math.min(series.length - 1,
      Math.round(((px - padL) / (w - padL - padR)) * (series.length - 1))));
    cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i));
    cross.setAttribute("visibility", "visible");
    dot.setAttribute("cx", x(i)); dot.setAttribute("cy", y(series[i]));
    dot.setAttribute("visibility", "visible");
    tip.hidden = false;
    tip.innerHTML = `<span class="tip-label">${days[i]}</span> · <span class="tip-value">${series[i]} check-ins</span>`;
    tip.style.left = `${(x(i) / w) * 100}%`;
    tip.style.top = `${(y(series[i]) / h) * 100}%`;
  });
  svg.addEventListener("pointerleave", () => {
    cross.setAttribute("visibility", "hidden");
    dot.setAttribute("visibility", "hidden");
    tip.hidden = true;
  });

  slot.appendChild(svg);
}

// Horizontal bars: revenue by venture. One measure, one hue (magnitude,
// not identity — identity is carried by the row labels).
function renderBarChart(slot, rows) {
  slot.innerHTML = "";
  slot.removeAttribute("data-loading");
  const w = 380, h = 220, padL = 96, padR = 46, rowH = h / rows.length;
  const max = Math.max(...rows.map(r => r.value));
  const svg = svgEl("svg", { viewBox: `0 0 ${w} ${h}`, role: "img",
    "aria-label": `Revenue by venture, ${rows.map(r => `${r.label} ${fmt(r.value, "$")}`).join(", ")}` });

  const tip = document.createElement("div");
  tip.className = "chart-tip";
  tip.hidden = true;
  slot.appendChild(tip);

  rows.forEach((r, i) => {
    const bw = Math.max(3, (r.value / max) * (w - padL - padR));
    const by = i * rowH + rowH * 0.24, bh = rowH * 0.52;

    const name = svgEl("text", { x: padL - 8, y: by + bh / 2 + 3.5, "text-anchor": "end", class: "chart-axis-text" });
    name.textContent = r.label;
    svg.appendChild(name);

    // 4px rounded data-end, square baseline: clip a rounded rect at the left edge
    const bar = svgEl("path", { class: "chart-bar",
      d: `M${padL},${by} h${bw - 4} a4,4 0 0 1 4,4 v${bh - 8} a4,4 0 0 1 -4,4 h-${bw - 4} Z` });
    svg.appendChild(bar);

    const val = svgEl("text", { x: padL + bw + 6, y: by + bh / 2 + 3.5, class: "chart-axis-text" });
    val.textContent = fmt(r.value, "$");
    svg.appendChild(val);

    // oversized hover hit target for the tooltip
    const hit = svgEl("rect", { class: "chart-bar-hit", x: 0, y: i * rowH, width: w, height: rowH });
    hit.addEventListener("pointerenter", () => {
      tip.hidden = false;
      tip.innerHTML = `<span class="tip-label">${r.label}</span> · <span class="tip-value">${fmt(r.value, "$")}</span>`;
      tip.style.left = `${((padL + bw / 2) / w) * 100}%`;
      tip.style.top = `${(by / h) * 100}%`;
    });
    hit.addEventListener("pointerleave", () => { tip.hidden = true; });
    svg.appendChild(hit);
  });

  slot.appendChild(svg);
}

/* ---------------- tiles & table ---------------- */

function renderTiles(data) {
  const wrap = $("#tiles");
  wrap.innerHTML = "";
  data.tiles.forEach(t => {
    const el = document.createElement("article");
    el.className = "tile";
    el.innerHTML = `
      <span class="tile-label"><span class="tile-swatch" style="background:${t.color}"></span>${t.name} · ${t.metric}</span>
      <span class="tile-value">${fmt(t.total, t.unit)}</span>
      <span class="tile-delta ${t.delta >= 0 ? "up" : "down"}">${t.delta >= 0 ? "▲" : "▼"} ${Math.abs(t.delta)}% vs prior 14d</span>
      <span class="tile-spark"></span>`;
    wrap.appendChild(el);
    renderSparkline($(".tile-spark", el), t.series, t.color);
  });
}

function renderTable(data) {
  const tbody = $("#activity-table tbody");
  tbody.innerHTML = "";
  data.activity.forEach(([event, venture, when, [kind, label]]) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${event}</td>
      <td>${venture}</td>
      <td class="t-muted">${when}</td>
      <td><span class="badge badge-${kind}">${label}</span></td>`;
    tbody.appendChild(tr);
  });
}

/* ---------------- fake loading ---------------- */

function showSkeletons() {
  const tiles = $("#tiles");
  tiles.innerHTML = "";
  for (let i = 0; i < 4; i++) {
    const el = document.createElement("div");
    el.className = "tile skeleton";
    el.style.height = "108px";
    tiles.appendChild(el);
  }
  for (const id of ["chart-checkins", "chart-revenue"]) {
    const slot = $("#" + id);
    slot.setAttribute("data-loading", "");
    slot.innerHTML = `<div class="skeleton" style="height:100%"></div>`;
  }
  const tbody = $("#activity-table tbody");
  tbody.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="4"><div class="skeleton" style="height:18px"></div></td>`;
    tbody.appendChild(tr);
  }
}

let loadTimers = [];
function loadDashboard({ reseed = false } = {}) {
  loadTimers.forEach(clearTimeout);
  loadTimers = [];
  if (reseed) {
    seed = Math.floor(Math.random() * 4294967296);
    localStorage.setItem("themelab.seed", String(seed));
  }
  const data = genData();
  showSkeletons();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const t = ms => (reduced ? 0 : ms);
  // staggered arrival, like real endpoints resolving at different speeds
  loadTimers.push(setTimeout(() => renderTiles(data), t(420)));
  loadTimers.push(setTimeout(() => renderAreaChart($("#chart-checkins"), data.checkins), t(750)));
  loadTimers.push(setTimeout(() => renderBarChart($("#chart-revenue"), data.revenue), t(1050)));
  loadTimers.push(setTimeout(() => renderTable(data), t(600)));
}

/* ---------------- theme rail ---------------- */

const THEME_KEY = "themelab.theme";
const DEFAULT_KEY = "themelab.default";
const VIEW_KEY = "themelab.view";
const LAB_POS_KEY = "themelab.labpos";
const LAB_COLLAPSED_KEY = "themelab.labcollapsed";

/* ---------------- floating lab palette ---------------- */

function initLab() {
  const lab = $("#lab");
  const head = $("#lab-head");
  const collapseBtn = $("#lab-collapse");

  const clamp = (x, y) => {
    const maxX = window.innerWidth - lab.offsetWidth - 8;
    const maxY = window.innerHeight - head.offsetHeight - 8;
    return [Math.min(Math.max(8, x), Math.max(8, maxX)),
            Math.min(Math.max(8, y), Math.max(8, maxY))];
  };
  const place = (x, y) => {
    const [cx, cy] = clamp(x, y);
    lab.style.left = `${cx}px`;
    lab.style.top = `${cy}px`;
    lab.style.right = "auto";
    lab.style.bottom = "auto";
  };

  // restore state
  const setCollapsed = collapsed => {
    lab.classList.toggle("is-collapsed", collapsed);
    collapseBtn.setAttribute("aria-expanded", String(!collapsed));
    collapseBtn.setAttribute("aria-label", collapsed ? "Expand controls" : "Collapse controls");
    collapseBtn.textContent = collapsed ? "+" : "−";
    localStorage.setItem(LAB_COLLAPSED_KEY, String(collapsed));
  };
  setCollapsed(localStorage.getItem(LAB_COLLAPSED_KEY) === "true");
  try {
    const saved = JSON.parse(localStorage.getItem(LAB_POS_KEY));
    if (saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) place(saved.x, saved.y);
  } catch { /* default CSS position */ }

  collapseBtn.addEventListener("click", () =>
    setCollapsed(!lab.classList.contains("is-collapsed")));

  // drag by the header
  let drag = null;
  head.addEventListener("pointerdown", e => {
    if (e.target.closest(".lab-collapse")) return;
    const rect = lab.getBoundingClientRect();
    drag = { dx: e.clientX - rect.left, dy: e.clientY - rect.top };
    lab.classList.add("is-dragging");
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener("pointermove", e => {
    if (!drag) return;
    place(e.clientX - drag.dx, e.clientY - drag.dy);
  });
  head.addEventListener("pointerup", e => {
    if (!drag) return;
    drag = null;
    lab.classList.remove("is-dragging");
    head.releasePointerCapture(e.pointerId);
    const rect = lab.getBoundingClientRect();
    localStorage.setItem(LAB_POS_KEY, JSON.stringify({ x: rect.left, y: rect.top }));
  });

  // keep it on screen when the window shrinks (only if it was ever moved)
  window.addEventListener("resize", () => {
    if (!lab.style.left) return;
    place(parseFloat(lab.style.left), parseFloat(lab.style.top));
  });
}

/* ---------------- view switching (dashboard / site) ---------------- */

function applyView(view) {
  $(".app").setAttribute("data-view", view);
  localStorage.setItem(VIEW_KEY, view);
  document.querySelectorAll("[data-view-btn]").forEach(btn => {
    const active = btn.dataset.viewBtn === view;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function applyTheme(id) {
  document.documentElement.setAttribute("data-theme", id);
  localStorage.setItem(THEME_KEY, id);
  renderRail();
  // re-render charts so inline swatches pick up new tokens
  loadDashboard();
}

function renderRail() {
  const list = $("#theme-list");
  const current = document.documentElement.getAttribute("data-theme");
  const def = localStorage.getItem(DEFAULT_KEY);
  list.innerHTML = "";
  THEMES.forEach(t => {
    const li = document.createElement("li");
    li.innerHTML = `
      <button class="theme-item ${t.id === current ? "is-current" : ""}" type="button" data-id="${t.id}" title="${t.note}">
        <span class="theme-chips" aria-hidden="true"></span>
        <span class="theme-name">${t.name}${def === t.id ? " · default" : ""}</span>
        <span class="theme-star ${def === t.id ? "is-default" : ""}" role="button" tabindex="0"
              aria-label="Set ${t.name} as default theme">★</span>
      </button>`;
    list.appendChild(li);

    const chips = $(".theme-chips", li);
    for (let i = 0; i < 4; i++) {
      const chip = document.createElement("span");
      chip.className = "theme-chip";
      chips.appendChild(chip);
    }

    $(".theme-item", li).addEventListener("click", e => {
      if (e.target.closest(".theme-star")) return;
      applyTheme(t.id);
    });
    const star = $(".theme-star", li);
    const setDefault = () => {
      localStorage.setItem(DEFAULT_KEY, t.id);
      renderRail();
      toast(`${t.name} is now the default theme`);
    };
    star.addEventListener("click", e => { e.stopPropagation(); setDefault(); });
    star.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); setDefault(); }
    });
  });

  paintRailChips();
}

// Theme tokens are scoped to :root[data-theme=x], so a detached probe can't
// read another theme's values. Flip the root attribute for a synchronous
// read — invisible, it never survives to a paint.
function paintRailChips() {
  const CHIP_TOKENS = ["--bg", "--accent", "--chart-1", "--chart-2"];
  document.querySelectorAll(".theme-item").forEach(item => {
    const vals = readThemeTokens(item.dataset.id, CHIP_TOKENS);
    const chips = item.querySelectorAll(".theme-chip");
    CHIP_TOKENS.forEach((tok, i) => {
      if (chips[i]) chips[i].style.background = vals[tok];
    });
  });
}

/* CSS custom-property probe: because themes are scoped to
   :root[data-theme=x], a hidden element with that attribute won't inherit
   theme tokens (they're set on :root only). Fallback: temporarily flip the
   root attribute to read values. Cheap and invisible within a frame. */
function readThemeTokens(id, tokens) {
  const root = document.documentElement;
  const prev = root.getAttribute("data-theme");
  root.setAttribute("data-theme", id);
  const cs = getComputedStyle(root);
  const out = Object.fromEntries(tokens.map(t => [t, cs.getPropertyValue(t).trim()]));
  root.setAttribute("data-theme", prev);
  return out;
}

/* ---------------- token export ---------------- */

const TOKEN_LIST = [
  "--bg","--bg-image","--surface","--surface-2","--text","--text-muted","--accent","--on-accent",
  "--border","--grid-line","--radius","--radius-sm","--shadow","--backdrop-filter",
  "--font-display","--font-body","--font-mono","--label-case","--label-tracking",
  "--chart-1","--chart-2","--chart-3","--chart-4",
  "--ok","--warn","--bad","--ok-bg","--warn-bg","--bad-bg",
];

async function exportTokens() {
  const id = document.documentElement.getAttribute("data-theme");
  const cs = getComputedStyle(document.documentElement);
  const lines = TOKEN_LIST.map(t => `  ${t}: ${cs.getPropertyValue(t).trim()};`);
  const block = `:root[data-theme="${id}"] {\n${lines.join("\n")}\n}`;
  try {
    await navigator.clipboard.writeText(block);
    toast(`Copied ${id} tokens to clipboard`);
  } catch {
    toast("Clipboard unavailable — tokens logged to console");
    console.log(block);
  }
}

/* ---------------- toasts & modal ---------------- */

function toast(msg) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  $("#toasts").appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ---------------- boot ---------------- */

function boot() {
  const params = new URLSearchParams(location.search);
  const fromUrl = params.get("theme");
  const saved = localStorage.getItem(THEME_KEY);
  const def = localStorage.getItem(DEFAULT_KEY);
  // validate every stored/linked id — a killed theme's id may linger in
  // localStorage or old URLs and would render with fall-through tokens
  const valid = id => THEMES.some(t => t.id === id) && id;
  const initial = valid(fromUrl) || valid(saved) || valid(def) || THEMES[0].id;

  const viewFromUrl = params.get("view");
  const view = ["dashboard", "site"].includes(viewFromUrl)
    ? viewFromUrl
    : (localStorage.getItem(VIEW_KEY) || "dashboard");
  applyView(view);
  document.querySelectorAll("[data-view-btn]").forEach(btn =>
    btn.addEventListener("click", () => applyView(btn.dataset.viewBtn)));

  initLab();
  document.documentElement.setAttribute("data-theme", initial);

  renderRail();
  loadDashboard();

  $("#refresh").addEventListener("click", () => {
    loadDashboard({ reseed: true });
    toast("Refreshed with new dummy data");
  });
  $("#toast-test").addEventListener("click", () => toast("Saved. This is what a toast looks like."));
  $("#export-tokens").addEventListener("click", exportTokens);
  $("#open-modal").addEventListener("click", () => $("#modal").showModal());
}

document.addEventListener("DOMContentLoaded", boot);
