// ==UserScript==
// @name         Risk Fixer (téléphone / phone)
// @namespace    risk-fixer
// @version      1.12.2
// @description  Risque fixe en $, SL/TP déplaçables au doigt, ticket Vest / Tradeify Perps rempli pour toi (FR/EN). Fixed $ risk, draggable SL/TP, ticket filled for you. Unofficial: never places orders.
// @match        https://next.vestmarkets.com/*
// @match        https://app.tradeifyperps.co/*
// @match        https://horizon.trade/*
// @run-at       document-idle
// @grant        none
// @inject-into  page
// @sandbox      raw
// @noframes
// @updateURL    https://raw.githubusercontent.com/dojimo10/rf-config/main/risk-fixer.user.js
// @downloadURL  https://raw.githubusercontent.com/dojimo10/rf-config/main/risk-fixer.user.js
// ==/UserScript==

(() => {
  if (window.__rfUserscript) return;
  window.__rfUserscript = true;
  const st = document.createElement('style');
  st.id = 'rf-style';
  st.textContent = "/* Risk Fixer : panneau. Tout est préfixé par #rf-panel et remis à zéro pour ne pas hériter du style de Vest. */\n#rf-panel {\n  --bg: #0f1218; --bg2: #161a22; --bg3: #1c212b; --line: #262c38; --line2: #323a49;\n  --tx: #e8eaef; --tx2: #9ba3b4; --tx3: #6b7385; --blue: #3b82f6; --violet: #a855f7;\n  position: fixed; z-index: 2147483000; width: 280px; max-width: calc(100vw - 16px);\n  max-height: calc(100vh - 16px); display: flex; flex-direction: column;\n  background: var(--bg); color: var(--tx); border: 1px solid var(--line); border-radius: 12px;\n  box-shadow: 0 16px 40px rgba(0,0,0,.5), 0 0 0 1px rgba(255,255,255,.02) inset;\n  font: 400 12px/1.4 Inter, system-ui, -apple-system, 'Segoe UI', sans-serif; letter-spacing: 0;\n  user-select: none; overflow: hidden; text-align: left;\n}\n#rf-panel *, #rf-panel *::before, #rf-panel *::after { box-sizing: border-box; margin: 0; min-width: 0; }\n#rf-panel button, #rf-panel input { font: inherit; letter-spacing: inherit; text-transform: none; height: auto; min-height: 0; width: auto; box-shadow: none; }\n#rf-panel button { -webkit-appearance: none; appearance: none; }\n\n/* En-tête */\n#rf-panel .rf-head { display: flex; align-items: center; gap: 8px; padding: 9px 10px 9px 12px; cursor: move; border-bottom: 1px solid var(--line); background: var(--bg2); flex: none; }\n#rf-panel .rf-title { font-weight: 700; font-size: 13px; white-space: nowrap; }\n#rf-panel .rf-sym { flex: 1; color: var(--tx3); font-size: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n#rf-panel .rf-x { width: 22px; height: 22px; display: grid; place-items: center; background: none; border: 0; border-radius: 6px; color: var(--tx2); font-size: 15px; line-height: 1; cursor: pointer; padding: 0; }\n#rf-panel .rf-x:hover { background: var(--bg3); color: var(--tx); }\n#rf-panel .rf-dual { font-size: 14px; }\n#rf-panel .rf-dual.on { color: #93c5fd; background: rgba(59,130,246,.15); }\n#rf-panel.rf-collapsed .rf-body { display: none; }\n#rf-panel.rf-collapsed .rf-head { border-bottom: 0; }\n\n/* Corps (défile si l'écran est petit) */\n#rf-panel .rf-body { padding: 12px; display: flex; flex-direction: column; gap: 10px; overflow-y: auto; overflow-x: hidden; scrollbar-width: thin; }\n\n/* Long / Short */\n#rf-panel .rf-side { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 3px; background: var(--bg2); border: 1px solid var(--line); border-radius: 9px; }\n#rf-panel .rf-side button { padding: 7px 0; border-radius: 6px; border: 0; background: transparent; color: var(--tx3); font-weight: 700; font-size: 12px; cursor: pointer; transition: background .15s, color .15s; }\n#rf-panel .rf-side button:hover { color: var(--tx); }\n#rf-panel .rf-side button[data-side=\"long\"].on { background: #15803d; color: #fff; }\n#rf-panel .rf-side button[data-side=\"short\"].on { background: #b91c1c; color: #fff; }\n\n/* Champs */\n#rf-panel .rf-grid { display: grid; grid-template-columns: 74px minmax(0, 1fr); gap: 6px 8px; align-items: center; }\n#rf-panel label { color: var(--tx2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n#rf-panel .rf-in { display: flex; align-items: center; height: 30px; padding: 0 9px; background: var(--bg2); border: 1px solid var(--line); border-radius: 7px; overflow: hidden; transition: border-color .15s; }\n#rf-panel .rf-in:focus-within { border-color: var(--blue); }\n#rf-panel .rf-in input { flex: 1 1 auto; width: 100%; min-width: 0; height: 100%; padding: 0; background: none; border: 0; outline: 0; color: var(--tx); text-align: right; font-variant-numeric: tabular-nums; -moz-appearance: textfield; }\n#rf-panel .rf-in input::-webkit-outer-spin-button, #rf-panel .rf-in input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }\n#rf-panel .rf-in input::placeholder { color: var(--tx3); }\n#rf-panel .rf-in span { flex: none; color: var(--tx3); margin-left: 5px; }\n\n/* Clé d'accès */\n#rf-panel .rf-keyrow { display: flex; flex-direction: column; gap: 5px; }\n#rf-panel .rf-body > .rf-keyrow { padding: 9px; background: rgba(168,85,247,.08); border: 1px solid rgba(168,85,247,.45); border-radius: 9px; }\n#rf-panel .rf-body > .rf-keyrow label { color: #d8b4fe; font-weight: 600; }\n#rf-panel .rf-keyrow input { text-align: left; }\n\n/* R:R */\n#rf-panel .rf-rr { display: grid; grid-template-columns: 74px repeat(4, minmax(0, 1fr)); gap: 4px; align-items: center; }\n#rf-panel .rf-rr span { color: var(--tx2); }\n#rf-panel .rf-rr button { padding: 5px 0; border-radius: 6px; border: 1px solid var(--line); background: var(--bg2); color: var(--tx2); cursor: pointer; font-size: 11px; white-space: nowrap; }\n#rf-panel .rf-rr button:hover { border-color: var(--blue); color: var(--tx); }\n\n/* Case à cocher */\n#rf-panel .rf-chk { display: flex; align-items: center; gap: 7px; cursor: pointer; white-space: normal; }\n#rf-panel .rf-chk input { flex: none; width: 14px; height: 14px; margin: 0; accent-color: var(--blue); cursor: pointer; }\n\n/* Boutons */\n#rf-panel .rf-row { display: flex; gap: 6px; }\n#rf-panel .rf-btn { padding: 8px 10px; border-radius: 7px; border: 1px solid var(--line2); background: var(--bg3); color: var(--tx); font-weight: 600; font-size: 12px; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: background .15s, border-color .15s; }\n#rf-panel .rf-btn:hover { background: #242a36; }\n#rf-panel .rf-place { flex: 1 1 auto; }\n#rf-panel .rf-ghost { flex: none; padding: 8px 9px; color: var(--tx2); font-weight: 500; }\n#rf-panel .rf-ghost[data-act=\"entry\"] { width: 66px; font-size: 11px; }\n#rf-panel .rf-ghost[data-act=\"entry\"].on { border-color: var(--violet); color: #d8b4fe; background: rgba(168,85,247,.1); }\n#rf-panel .rf-clear { width: 32px; padding: 8px 0; }\n#rf-panel .rf-clear:hover { color: #f87171; border-color: #7f1d1d; }\n#rf-panel .rf-ib { width: 100%; border-color: rgba(168,85,247,.55); color: #e9d5ff; background: rgba(168,85,247,.08); }\n#rf-panel .rf-main { width: 100%; padding: 10px; background: var(--blue); border-color: var(--blue); color: #fff; font-size: 13px; }\n#rf-panel .rf-main:hover { background: #2563eb; }\n#rf-panel .rf-main:disabled { opacity: .6; cursor: wait; }\n\n/* Résultats */\n#rf-panel .rf-out { display: flex; flex-direction: column; gap: 4px; padding: 9px 10px; background: var(--bg2); border: 1px solid var(--line); border-radius: 9px; }\n#rf-panel .rf-out > div { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }\n#rf-panel .rf-out span { color: var(--tx2); white-space: nowrap; }\n#rf-panel .rf-out b { font-weight: 600; text-align: right; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }\n#rf-panel .rf-out i { font-style: normal; color: var(--tx3); font-weight: 400; font-size: 11px; }\n#rf-panel .rf-out .rf-hint { display: block; color: var(--tx2); line-height: 1.45; white-space: normal; }\n#rf-panel .rf-red { color: #f87171; }\n#rf-panel .rf-green { color: #4ade80; }\n#rf-panel .rf-violet { color: #d8b4fe; }\n#rf-panel .rf-warn { color: #fbbf24; font-size: 11px; line-height: 1.4; }\n#rf-panel .rf-warn:empty { display: none; }\n\n/* Indicateurs */\n#rf-panel .rf-ind { border-top: 1px solid var(--line); padding-top: 8px; }\n#rf-panel .rf-ind summary { cursor: pointer; color: var(--tx2); list-style-position: inside; }\n#rf-panel .rf-ind summary:hover { color: var(--tx); }\n#rf-panel .rf-ind-list { display: flex; flex-direction: column; gap: 7px; padding-top: 8px; }\n\n/* Barre téléphone : cachée sur ordinateur */\n#rf-panel .rf-dock { display: none; }\n\n/* ───────── Téléphone : barre au pouce en bas de l'écran, réglages en tiroir au-dessus ───────── */\n#rf-panel.rf-mobile {\n  width: auto; max-width: none; border-radius: 16px 16px 0 0; border-width: 1px 0 0;\n  font-size: 14px; box-shadow: 0 -10px 30px rgba(0,0,0,.55);\n  padding-bottom: env(safe-area-inset-bottom, 0);\n}\n#rf-panel.rf-mobile .rf-head { order: 1; cursor: default; padding: 10px 14px; }\n#rf-panel.rf-mobile .rf-head .rf-x { width: 36px; height: 30px; font-size: 18px; }\n#rf-panel.rf-mobile .rf-body { order: 2; padding: 12px 14px; gap: 12px; flex: 1 1 auto; }\n#rf-panel.rf-mobile .rf-dock { order: 3; display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; background: var(--bg); border-top: 1px solid var(--line); flex: none; }\n#rf-panel.rf-mobile.rf-collapsed .rf-head { display: none; }\n#rf-panel.rf-mobile.rf-collapsed .rf-dock { border-top: 0; }\n#rf-panel.rf-mobile .rf-body > .rf-side, #rf-panel.rf-mobile .rf-body > .rf-row, #rf-panel.rf-mobile #rf-fill { display: none; }\n\n#rf-panel.rf-mobile .rf-dock-top { display: flex; gap: 6px; align-items: stretch; }\n#rf-panel.rf-mobile .rf-side-sm { flex: 1 1 auto; padding: 3px; }\n#rf-panel.rf-mobile .rf-side-sm button { padding: 7px 0; font-size: 14px; }\n#rf-panel.rf-mobile .rf-chip { flex: none; min-width: 52px; padding: 0 10px; border-radius: 9px; border: 1px solid var(--line2); background: var(--bg2); color: var(--tx); font-weight: 700; font-size: 14px; font-variant-numeric: tabular-nums; cursor: pointer; }\n#rf-panel.rf-mobile .rf-chip-risk { color: #f87171; }\n#rf-panel.rf-mobile .rf-dual.on { border-color: var(--blue); color: #93c5fd; }\n#rf-panel.rf-mobile .rf-more { min-width: 42px; padding: 0; color: var(--tx2); font-size: 17px; }\n#rf-panel.rf-mobile.rf-open .rf-more { border-color: var(--blue); color: var(--tx); }\n\n#rf-panel.rf-mobile .rf-dock-sum { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2px 10px; min-height: 18px; font-size: 13px; line-height: 18px; font-variant-numeric: tabular-nums; }\n#rf-panel.rf-mobile .rf-dock-sum i { font-style: normal; color: var(--tx3); font-size: 12px; }\n#rf-panel.rf-mobile .rf-dock-sum b { font-weight: 700; }\n#rf-panel.rf-mobile .rf-dock-sum em { flex-basis: 100%; font-style: normal; color: #fbbf24; font-size: 12px; }\n#rf-panel.rf-mobile .rf-dock-sum .rf-hint { color: var(--tx2); font-size: 12px; line-height: 1.35; }\n\n#rf-panel.rf-mobile .rf-dock-btns { display: flex; gap: 6px; }\n#rf-panel.rf-mobile .rf-dock-btns .rf-btn { height: 42px; padding: 0 12px; font-size: 15px; border-radius: 10px; }\n#rf-panel.rf-mobile .rf-dock-btns .rf-place { flex: 1 1 0; }\n#rf-panel.rf-mobile .rf-dock-btns .rf-main { flex: 1.25 1 0; width: auto; }\n#rf-panel.rf-mobile .rf-dock-btns .rf-ghost[data-act=\"entry\"] { width: 74px; font-size: 13px; }\n#rf-panel.rf-mobile .rf-dock-btns .rf-clear { width: 42px; padding: 0; }\n#rf-panel.rf-mobile .rf-btn:active, #rf-panel.rf-mobile .rf-chip:active, #rf-panel.rf-mobile .rf-side button:active { transform: scale(.97); }\n\n/* champs plus grands ; 16 px minimum sinon l'iPhone zoome sur la page */\n#rf-panel.rf-mobile .rf-grid { grid-template-columns: 92px minmax(0, 1fr); gap: 8px 10px; }\n#rf-panel.rf-mobile label { font-size: 14px; }\n#rf-panel.rf-mobile .rf-in { height: 42px; border-radius: 10px; }\n#rf-panel.rf-mobile .rf-in input { font-size: 16px; }\n#rf-panel.rf-mobile .rf-rr { grid-template-columns: 92px repeat(4, minmax(0, 1fr)); gap: 6px; }\n#rf-panel.rf-mobile .rf-rr button { padding: 10px 0; font-size: 13px; border-radius: 9px; }\n#rf-panel.rf-mobile .rf-chk input { width: 20px; height: 20px; }\n#rf-panel.rf-mobile .rf-ib { padding: 12px; font-size: 14px; }\n#rf-panel.rf-mobile .rf-out { font-size: 13px; }\n\n/* Étiquettes posées sur les 2 graphiques */\n.rf-tag {\n  position: absolute; z-index: 5; transform: translateX(-50%); padding: 6px 12px; border-radius: 999px;\n  font: 600 12px/1.2 Inter, system-ui, -apple-system, 'Segoe UI', sans-serif; white-space: nowrap; cursor: pointer;\n  background: rgba(15,18,24,.88); color: #e8eaef; border: 1px solid #3b82f6; box-shadow: 0 4px 14px rgba(0,0,0,.4);\n  -webkit-appearance: none; appearance: none; margin: 0; width: auto; height: auto;\n}\n.rf-tag:hover { background: #3b82f6; color: #fff; }\n.rf-tag.on { cursor: default; border-color: transparent; background: rgba(59,130,246,.22); color: #bfdbfe; padding: 4px 10px; font-size: 11px; }\n.rf-tag:disabled:not(.on) { opacity: .7; cursor: wait; }\n@media (pointer: coarse) { .rf-tag:not(.on) { padding: 9px 16px; font-size: 14px; } }\n\n#rf-toast {\n  position: fixed; left: 50%; bottom: 40px; transform: translateX(-50%) translateY(20px); max-width: min(560px, calc(100vw - 32px));\n  background: #161a22; color: #e8eaef; border: 1px solid #3b82f6; border-radius: 9px; padding: 10px 14px;\n  font: 13px/1.4 Inter, system-ui, sans-serif; z-index: 2147483001; opacity: 0; pointer-events: none; transition: .2s;\n  box-shadow: 0 10px 30px rgba(0,0,0,.45);\n}\n#rf-toast.rf-m { bottom: calc(var(--rf-dock-bottom, 140px) + 10px); }\n/* téléphone, ticket Vest ouvert : la barre s'efface, le message passe en haut pour laisser voir Buy / Sell */\nhtml.rf-ticket #rf-toast.rf-m { bottom: auto; top: 12px; transform: translateX(-50%) translateY(-20px); }\nhtml.rf-ticket #rf-toast.rf-m.show { transform: translateX(-50%) translateY(0); }\n#rf-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }\n\n.rf-pulse { animation: rf-pulse 1s ease-in-out 4; outline: 2px solid #fbbf24 !important; outline-offset: 2px; }\n@keyframes rf-pulse { 50% { outline-color: transparent; } }\n\n/* panneau flottant sur écran tactile (option ⧉) : cibles plus grandes, pas de zoom iOS dans les champs */\n#rf-panel .rf-touch { display: none; }\n#rf-panel.rf-float .rf-touch { display: grid; }\n@media (pointer: coarse) {\n  #rf-panel:not(.rf-mobile) .rf-touch { display: grid; }\n  #rf-panel:not(.rf-mobile) .rf-x { width: 32px; height: 30px; font-size: 17px; }\n  #rf-panel:not(.rf-mobile) .rf-head { touch-action: none; padding-top: 8px; padding-bottom: 8px; }\n  #rf-panel:not(.rf-mobile) input { font-size: 16px; }\n  #rf-panel:not(.rf-mobile) .rf-btn { min-height: 40px; }\n}\n\n/* Langue FR / EN */\n#rf-panel .rf-lang { display: flex; align-items: center; gap: 4px; justify-content: flex-end; }\n#rf-panel .rf-lang span { color: var(--tx3); font-size: 11px; margin-right: auto; }\n#rf-panel .rf-lang button { padding: 3px 8px; border-radius: 6px; border: 1px solid var(--line); background: var(--bg2); color: var(--tx3); cursor: pointer; font-size: 11px; font-weight: 700; }\n#rf-panel .rf-lang button:hover { color: var(--tx); }\n#rf-panel .rf-lang button.on { border-color: var(--blue); color: var(--tx); }\n#rf-panel.rf-mobile .rf-lang button { padding: 8px 14px; font-size: 13px; border-radius: 9px; }\n\n/* Horizon : indicateur seul (clé IB, indicateurs, langue) */\n#rf-panel.rf-hz { width: 230px; }\n#rf-panel.rf-hz .rf-dock, #rf-panel.rf-hz .rf-dual, #rf-panel.rf-hz .rf-touch,\n#rf-panel.rf-hz .rf-body > .rf-side, #rf-panel.rf-hz .rf-body > .rf-grid, #rf-panel.rf-hz .rf-body > .rf-rr,\n#rf-panel.rf-hz .rf-body > .rf-chk, #rf-panel.rf-hz .rf-body > .rf-row, #rf-panel.rf-hz .rf-ib,\n#rf-panel.rf-hz .rf-out, #rf-panel.rf-hz .rf-warn, #rf-panel.rf-hz #rf-fill { display: none !important; }\n#rf-panel.rf-hz .rf-ind { border-top: 0; padding-top: 0; }\n";
  (document.head || document.documentElement).appendChild(st);

// ───── indicators.js ─────
// Indicateurs perso affichés sur le graphique Vest.
// Chaque indicateur reçoit les bougies du graphique (bars = [{t,o,h,l,c,v}], de la plus ancienne à la plus récente)
// et renvoie :
//   lines   : [{ name, values: [nombre|null par bougie], color, width, dash }]
//   markers : [{ i: index de bougie, price, text, color, pos: 'above' | 'below' }]
//   fills   : [{ a: index de ligne, b: index de ligne, color }]  (zone entre deux lignes)
// Le code Pine de TradingView se traduit ici avec les fonctions de `ta` ci-dessous.
(() => {
  'use strict';
  // Langue de Risk Fixer (FR / EN), partagée par tous les fichiers. Par défaut : celle du navigateur.
  const LANG_LS = 'rf:lang';
  window.RF_LANG = () => { const l = localStorage.getItem(LANG_LS); return l === 'fr' || l === 'en' ? l : /^fr/i.test(navigator.language || '') ? 'fr' : 'en'; };
  window.RF_SET_LANG = l => localStorage.setItem(LANG_LS, l === 'en' ? 'en' : 'fr');
  window.RF_T = (fr, en) => (window.RF_LANG() === 'en' ? en : fr);

  const ta = {
    src: (bars, k) => bars.map(b => (k === 'hl2' ? (b.h + b.l) / 2 : k === 'hlc3' ? (b.h + b.l + b.c) / 3 : k === 'ohlc4' ? (b.o + b.h + b.l + b.c) / 4 : b[k])),
    sma(x, n) {
      const out = new Array(x.length).fill(null); let s = 0, cnt = 0;
      for (let i = 0; i < x.length; i++) {
        if (x[i] != null) { s += x[i]; cnt++; }
        if (i >= n && x[i - n] != null) { s -= x[i - n]; cnt--; }
        if (i >= n - 1 && cnt === n) out[i] = s / n;
      }
      return out;
    },
    ema(x, n) {
      const out = new Array(x.length).fill(null), k = 2 / (n + 1); let e = null, seed = [];
      for (let i = 0; i < x.length; i++) {
        if (x[i] == null) continue;
        if (e == null) { seed.push(x[i]); if (seed.length === n) e = seed.reduce((a, b) => a + b, 0) / n; else continue; }
        else e = x[i] * k + e * (1 - k);
        out[i] = e;
      }
      return out;
    },
    rma(x, n) { // RMA de Pine (Wilder)
      const out = new Array(x.length).fill(null); let r = null, seed = [];
      for (let i = 0; i < x.length; i++) {
        if (x[i] == null) continue;
        if (r == null) { seed.push(x[i]); if (seed.length === n) r = seed.reduce((a, b) => a + b, 0) / n; else continue; }
        else r = (r * (n - 1) + x[i]) / n;
        out[i] = r;
      }
      return out;
    },
    wma(x, n) {
      const out = new Array(x.length).fill(null), d = (n * (n + 1)) / 2;
      for (let i = n - 1; i < x.length; i++) { let s = 0, ok = true; for (let j = 0; j < n; j++) { const v = x[i - j]; if (v == null) { ok = false; break; } s += v * (n - j); } if (ok) out[i] = s / d; }
      return out;
    },
    stdev(x, n) {
      const m = ta.sma(x, n);
      return x.map((_, i) => { if (m[i] == null) return null; let s = 0; for (let j = 0; j < n; j++) s += (x[i - j] - m[i]) ** 2; return Math.sqrt(s / n); });
    },
    highest: (x, n) => x.map((_, i) => (i < n - 1 ? null : Math.max(...x.slice(i - n + 1, i + 1)))),
    lowest: (x, n) => x.map((_, i) => (i < n - 1 ? null : Math.min(...x.slice(i - n + 1, i + 1)))),
    tr: bars => bars.map((b, i) => (i === 0 ? b.h - b.l : Math.max(b.h - b.l, Math.abs(b.h - bars[i - 1].c), Math.abs(b.l - bars[i - 1].c)))),
    atr: (bars, n) => ta.rma(ta.tr(bars), n),
    rsi(x, n) {
      const up = x.map((v, i) => (i ? Math.max(v - x[i - 1], 0) : null)), dn = x.map((v, i) => (i ? Math.max(x[i - 1] - v, 0) : null));
      const u = ta.rma(up, n), d = ta.rma(dn, n);
      return x.map((_, i) => (u[i] == null || d[i] == null ? null : d[i] === 0 ? 100 : 100 - 100 / (1 + u[i] / d[i])));
    },
    vwap(bars) { // VWAP qui repart à chaque jour (UTC)
      let pv = 0, vol = 0, day = null;
      return bars.map(b => { const dd = Math.floor(b.t / 86400); if (dd !== day) { day = dd; pv = 0; vol = 0; } const p = (b.h + b.l + b.c) / 3; pv += p * (b.v || 0); vol += b.v || 0; return vol ? pv / vol : p; });
    },
    crossover: (a, b, i) => i > 0 && a[i] != null && b[i] != null && a[i - 1] != null && b[i - 1] != null && a[i] > b[i] && a[i - 1] <= b[i - 1],
    crossunder: (a, b, i) => i > 0 && a[i] != null && b[i] != null && a[i - 1] != null && b[i - 1] != null && a[i] < b[i] && a[i - 1] >= b[i - 1],
  };

  const indicators = [
    {
      // EXEMPLE en attendant ton indicateur TradingView : croisement EMA 9 / EMA 21.
      id: 'ema-cross',
      name: 'Exemple : EMA 9 / 21', nameEn: 'Example: EMA 9 / 21',
      defaultOn: false,
      compute(bars) {
        const c = ta.src(bars, 'c');
        const fast = ta.ema(c, 9), slow = ta.ema(c, 21);
        const markers = [];
        for (let i = 1; i < bars.length; i++) {
          if (ta.crossover(fast, slow, i)) markers.push({ i, price: bars[i].l, text: 'BUY', color: '#22c55e', pos: 'below' });
          if (ta.crossunder(fast, slow, i)) markers.push({ i, price: bars[i].h, text: 'SELL', color: '#ef4444', pos: 'above' });
        }
        return {
          lines: [
            { name: 'EMA 9', values: fast, color: '#38bdf8', width: 1.5 },
            { name: 'EMA 21', values: slow, color: '#f59e0b', width: 1.5 },
          ],
          markers,
        };
      },
    },
    {
      id: 'vwap',
      name: 'VWAP du jour', nameEn: 'Daily VWAP',
      defaultOn: false,
      compute(bars) {
        return { lines: [{ name: 'VWAP', values: ta.vwap(bars), color: '#c084fc', width: 1.5, dash: [5, 4] }] };
      },
    },
  ];

  window.RF_TA = ta;
  window.RF_INDICATORS = indicators;
})();


// ───── ib-client.js ─────
// IB V3.1 : client. Le calcul se fait sur le serveur, l'extension reçoit seulement les dessins à afficher.
// Aucune clé dans le code : chaque utilisateur colle SA clé personnelle (fournie par le propriétaire).
(() => {
  'use strict';
  // serveurs de calcul, par ordre de préférence : si l'un ne répond plus (suspendu, en panne), on passe au suivant.
  // La liste à jour est publiée par le propriétaire dans un petit fichier public (adresse du pont, Render…) :
  // on la relit toutes les 5 min, sans nouvelle version de l'extension. Seuls des hébergeurs connus sont acceptés.
  // API GitHub (à jour en ~1 min, 60 lectures/h par IP) ; copie « raw » en secours (cache jusqu'à 5 min)
  const CONFIG_API = 'https://api.github.com/repos/dojimo10/rf-config/contents/ib.json';
  const CONFIG_RAW = 'https://raw.githubusercontent.com/dojimo10/rf-config/main/ib.json';
  const OK_SRV = /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.(trycloudflare\.com|onrender\.com)$/;
  const DEFAULT_SERVERS = ['https://ib-server-70o9.onrender.com'];
  const LIST_LS = 'rf:ibservers', SRV_LS = 'rf:ibsrv';
  const validList = l => (Array.isArray(l) ? l.filter(u => typeof u === 'string' && OK_SRV.test(u)).slice(0, 5) : []);
  let SERVERS = validList((() => { try { return JSON.parse(localStorage.getItem(LIST_LS)); } catch { return null; } })());
  if (!SERVERS.length) SERVERS = DEFAULT_SERVERS.slice();
  let srvIdx = Math.min(+localStorage.getItem(SRV_LS) || 0, SERVERS.length - 1);
  const nextServer = () => { srvIdx = (srvIdx + 1) % SERVERS.length; localStorage.setItem(SRV_LS, srvIdx); };
  let cfgAt = 0;
  async function loadConfig(force) {
    if (!force && Date.now() - cfgAt < 5 * 60e3) return;
    cfgAt = Date.now();
    try {
      let j = null;
      try { const r = await fetch(CONFIG_API, { headers: { Accept: 'application/vnd.github.raw+json' }, cache: 'no-store' }); if (r.ok) j = await r.json(); } catch {}
      if (!j) j = await (await fetch(CONFIG_RAW, { cache: 'no-store' })).json();
      const l = validList(j && j.servers);
      if (l.length && l.join() !== SERVERS.join()) { SERVERS = l; srvIdx = 0; localStorage.setItem(SRV_LS, 0); localStorage.setItem(LIST_LS, JSON.stringify(l)); }
    } catch { /* pas de liste en ligne : on garde la dernière connue */ }
  }
  loadConfig(true);
  const KEY_LS = 'rf:ibkey';
  const getKey = () => (localStorage.getItem(KEY_LS) || '').trim();
  // identifiant de session propre à ce navigateur (tous ses onglets le partagent) : une clé = un seul appareil actif
  const SID_LS = 'rf:ibsession';
  const getSid = () => {
    let s = localStorage.getItem(SID_LS) || '';
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(s)) {
      const b = new Uint8Array(16); crypto.getRandomValues(b);
      s = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(SID_LS, s);
    }
    return s;
  };
  let busyUntil = 0; // après un 409, on attend avant de réessayer (pas de vol de bail en boucle)

  let lastOk = null, lastErr = '', lastFetch = 0;
  const T = (fr, en) => window.RF_T(fr, en);
  const HZ = location.hostname === 'horizon.trade';
  const msgTable = (head, msg) => ({ table: { pos: 'top-right', title: 'IB', head, headBg: 'rgba(120,123,134,0.8)', rows: [['', msg, 'rgba(0,0,0,0.6)']] } });

  (window.RF_INDICATORS = window.RF_INDICATORS || []).unshift({
    id: 'ib-v31',
    name: 'IB V3.1',
    defaultOn: true,
    async compute(bars, ctx) {
      const key = getKey();
      loadConfig();
      if (!key) { window.RF_IB = null; lastOk = null; return msgTable(T('clé requise', 'key required'), T('Colle ta clé dans Risk Fixer › Clé d’accès', 'Paste your key in Risk Fixer › Access key')); }
      if (Date.now() < busyUntil) return msgTable(T('autre appareil', 'other device'), T('Session IB active sur un autre appareil : ferme l’autre onglet ou appareil', 'IB session active on another device: close the other tab or device'));
      // bande passante du serveur : même marché → au plus une requête toutes les 10 s, et aucune si l'onglet est caché
      const same = lastOk && lastOk.key === key && lastOk.sym === ctx.symbol && lastOk.res === ctx.resolution;
      if (same && (document.hidden || Date.now() - lastFetch < 10000)) return lastOk.out;
      lastFetch = Date.now();
      // Horizon : mêmes noms de marchés que Tradeify mais ses propres prix → préfixe « HZ: » pour le serveur
      const qsym = HZ && ctx.symbol ? 'HZ:' + ctx.symbol : ctx.symbol || '';
      const url = `${SERVERS[srvIdx]}/ib?symbol=${encodeURIComponent(qsym)}&res=${encodeURIComponent(ctx.resolution || '1')}&tick=${ctx.tick || 0.01}`;
      try {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 70000); // le serveur gratuit peut mettre ~1 min à se réveiller
        const h = { Authorization: `Bearer ${key}`, 'X-RF-Session': getSid() };
        if (same && lastOk.etag) h['If-None-Match'] = lastOk.etag; // rien de nouveau → réponse 304 vide
        const r = await fetch(url, { headers: h, signal: ctl.signal, cache: 'no-store' });
        clearTimeout(to);
        if (r.status === 401) { window.RF_IB = null; lastOk = null; return msgTable(T('clé refusée', 'key refused'), T('Clé invalide ou désactivée : demande une clé au propriétaire', 'Invalid or disabled key: ask the owner for a key')); }
        if (r.status === 409) {
          window.RF_IB = null; lastOk = null;
          busyUntil = Date.now() + 20000 + Math.random() * 10000; // 20 à 30 s
          return msgTable(T('autre appareil', 'other device'), T('Session IB active sur un autre appareil : ferme l’autre onglet ou appareil', 'IB session active on another device: close the other tab or device'));
        }
        busyUntil = 0;
        if (r.status === 304 && same) { window.RF_IB = lastOk.out.state || null; return lastOk.out; }
        if (r.status === 400) { window.RF_IB = null; const j = await r.json().catch(() => ({})); return msgTable(T('indisponible', 'unavailable'), j.error || T('marché non pris en charge', 'market not supported')); }
        if (r.status === 429) { if (lastOk) return lastOk.out; lastFetch = 0; return msgTable(T('connexion…', 'connecting…'), T('patiente quelques secondes', 'wait a few seconds')); }
        if (r.status >= 500 && Date.now() - cfgAt > 60e3) loadConfig(true);
        if (r.status >= 500 && SERVERS.length > 1) { nextServer(); lastFetch = 0; if (lastOk) lastOk.etag = null; throw new Error('HTTP ' + r.status); }
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const out = await r.json();
        if (out.state) out.state.symbol = ctx.symbol; // le panneau compare au symbole du graphique
        lastOk = { key, sym: ctx.symbol, res: ctx.resolution, out, etag: r.headers.get('ETag') };
        lastErr = '';
        window.RF_IB = out.state || null;
        return out;
      } catch (e) {
        lastErr = e.name === 'AbortError' ? T('serveur trop lent', 'server too slow') : T('serveur injoignable', 'server unreachable');
        if (!/^HTTP 5/.test(e.message) && SERVERS.length > 1) { nextServer(); lastFetch = 0; if (lastOk) lastOk.etag = null; } // injoignable : on essaie l'autre serveur
        if (Date.now() - cfgAt > 60e3) loadConfig(true); // l'adresse du pont a peut-être changé
        if (lastOk && lastOk.key === key && lastOk.sym === ctx.symbol && lastOk.res === ctx.resolution) return lastOk.out; // on garde le dernier affichage
        window.RF_IB = null;
        return msgTable(T('connexion…', 'connecting…'), lastErr + T(' (il se réveille peut-être, patiente ~1 min)', ' (it may be waking up, wait ~1 min)'));
      }
    },
  });

  window.RF_IB_KEY = { get: getKey, set: v => (v && v.trim() ? localStorage.setItem(KEY_LS, v.trim()) : localStorage.removeItem(KEY_LS)) };
})();


// ───── content.js ─────
// Risk Fixer : panneau de risque, SL/TP déplaçables sur le graphique, levier auto, indicateurs perso.
// Tourne dans la page Vest ou Tradeify Perps (monde MAIN) pour accéder au graphique TradingView intégré.
// L'extension ne passe JAMAIS d'ordre : elle remplit le ticket du site, c'est toi qui cliques Buy/Sell.
(() => {
  'use strict';
  if (window.__rfLoaded) return;
  window.__rfLoaded = true;

  const API = 'https://api-gateway.hz.vestmarkets.com';
  // ---------- Site : Vest ou Tradeify Perps (même graphique TradingView, tickets différents) ----------
  const TF = location.hostname === 'app.tradeifyperps.co';
  const HZ = location.hostname === 'horizon.trade';
  const SITE = HZ ? {
    // Horizon : indicateur IB seul (clé + indicateurs) ; ni lignes SL/TP, ni ticket, ni double graphique
    name: 'Horizon', isTrade: () => /^\/app\/?$/.test(location.pathname), lib: null,
    nas: 'XYZ100USD', spx: 'SP500USD', buy: 'Buy', sell: 'Sell',
  } : TF ? {
    name: 'Tradeify', isTrade: () => /^\/perps/.test(location.pathname), lib: '/charting_library/',
    nas: 'XYZ100USD', spx: 'SP500USD', buy: 'Buy / Long', sell: 'Sell / Short',
  } : {
    name: 'Vest', isTrade: () => /^\/trade/.test(location.pathname), lib: '/charting_library/v2/',
    nas: 'NDX-USD-PERP', spx: 'SPX-USD-PERP', buy: 'Buy/Long', sell: 'Sell/Short',
  };
  const LS_KEY = 'rf:settings:v1';
  const T = (fr, en) => window.RF_T(fr, en); // texte FR / EN selon la langue choisie
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const $ = (sel, root = document) => root.querySelector(sel);
  // téléphone : écran tactile ou fenêtre étroite → barre en bas de l'écran au lieu de la fenêtre flottante
  // S.float : panneau flottant comme sur PC, au choix sur tablette / téléphone
  // Horizon : indicateur seul → toujours la petite fenêtre, jamais la barre du bas
  const isMobile = () => !HZ && !S.float && (matchMedia('(pointer: coarse)').matches || innerWidth < 700);
  let MOBILE = false;

  // ---------- Réglages sauvegardés ----------
  const S = Object.assign(
    { side: 'long', risk: 50, gain: 100, capital: '', feeIncl: true, slPct: 0.2, ind: {}, x: null, y: null, collapsed: false, mOpen: false, dual: false, dualLeft: null, float: false },
    safeJSON(localStorage.getItem(LS_KEY))
  );
  function safeJSON(s) { try { return JSON.parse(s) || {}; } catch { return {}; } }
  const save = () => localStorage.setItem(LS_KEY, JSON.stringify(S));
  MOBILE = isMobile();
  for (const ind of window.RF_INDICATORS || []) if (!(ind.id in S.ind)) S.ind[ind.id] = !!ind.defaultOn;

  // ---------- Infos marchés ----------
  const markets = {};
  async function loadMarkets() {
    if (HZ) {
      try {
        const j = await (await fetch('https://api.prop.horizon.trade/symbols')).json();
        for (const [sym, m] of Object.entries(j.config || {})) {
          markets[sym] = {
            displaySymbol: m.volume_label || m.display_name || sym, minTickSize: +m.point_size || 0.01,
            priceDecimals: Number.isFinite(+m.digits) ? +m.digits : 2,
            takerFee: 0.0004, maxLev: +m.max_leverage || 0, // frais Horizon inconnus : 0,04 % par prudence
          };
        }
      } catch (e) { console.warn('[RiskFixer] symbols', e); }
      return;
    }
    if (TF) {
      try {
        const j = await (await fetch('https://d350gdcb2byt0w.cloudfront.net/instruments')).json();
        for (const m of Array.isArray(j) ? j : j.instruments || j.data || []) {
          const step = +m.price_step_size || 0.01;
          markets[m.margin_instrument_id] = {
            displaySymbol: m.base_currency_id || m.name, minTickSize: step,
            priceDecimals: Math.max(0, -Math.floor(Math.log10(step) + 1e-9)),
            takerFee: 0.0004, maxLev: +m.max_leverage || 0, // frais Tradeify Perps : 0,04 %
          };
        }
      } catch (e) { console.warn('[RiskFixer] instruments', e); }
      return;
    }
    try {
      const j = await (await fetch(API + '/v3/exchangeInfo')).json();
      for (const s of j.symbols || []) markets[s.symbol] = s;
    } catch (e) { console.warn('[RiskFixer] exchangeInfo', e); }
  }

  // ---------- Accès au graphique TradingView de Vest ----------
  const tv = { ifr: null, win: null, api: null, chart: null, symbol: null, bars: [], dataVer: 0 };

  function findTV() {
    for (const ifr of document.querySelectorAll('iframe[id^="tradingview_"]')) {
      if (ifr.closest('#rf-chart2')) continue; // 2e graphique de Risk Fixer : pas le graphique de trading
      try {
        const api = ifr.contentWindow && ifr.contentWindow.tradingViewApi;
        if (api && api.activeChart) return { ifr, win: ifr.contentWindow, api, chart: api.activeChart() };
      } catch { /* pas prêt */ }
    }
    return null;
  }

  function cleanSymbol(s) { return String(s || '').split(':').pop(); }
  function market() { return markets[tv.symbol] || null; }
  function tick() { const m = market(); return +(m && (m.minTickSize || m.defaultTickSize)) || 0.01; }
  function priceDec() { const m = market(); return m ? +m.priceDecimals : 2; }
  function roundTick(p) { const t = tick(); return +(Math.round(p / t) * t).toFixed(Math.max(priceDec(), 0)); }
  function takerFee() { const m = market(); return m ? +m.takerFee || 0 : 0; }
  function maxLeverage() { const m = market(); if (m && m.maxLev) return m.maxLev; const r = m && +(m.initMarginRatio || m.fundedInitMarginRatio); return r ? Math.floor(1 / r + 1e-9) : 50; }

  // texte affiché à côté d'une étiquette (ex. « Mid price » → « 7,103.40 ») sur Tradeify
  function labelValue(label) {
    const l = [...document.querySelectorAll('span')].find(e => e.childElementCount === 0 && e.textContent.trim() === label);
    const v = l && l.nextElementSibling;
    return v ? v.textContent.trim() : null;
  }
  const num = t => { const v = parseFloat(String(t || '').replace(/[^\d.\-]/g, '')); return Number.isFinite(v) ? v : null; };
  function lastPrice() {
    if (TF) { const v = num(labelValue('Mid price')); if (v) return v; }
    const m = document.title.match(/^\$([\d,]+(?:\.\d+)?)/); // le titre de Vest affiche le prix du marché ouvert
    if (m) return +m[1].replace(/,/g, '');
    const b = tv.bars[tv.bars.length - 1];
    return b ? b.c : null;
  }

  async function refreshBars() {
    if (!tv.chart) return;
    try {
      const ex = await tv.chart.exportData({ includeTime: true, includeSeries: true });
      const sc = ex.schema;
      const col = name => sc.findIndex(s => s.sourceType === 'series' && s.plotTitle === name);
      const iv = sc.findIndex(s => s.plotId === 'vol' || s.plotTitle === 'Volume');
      const io = col('open'), ih = col('high'), il = col('low'), ic = col('close');
      tv.bars = ex.data.map(r => ({ t: r[0], o: r[io], h: r[ih], l: r[il], c: r[ic], v: iv >= 0 ? r[iv] || 0 : 0 }))
        .filter(b => b.c != null && !Number.isNaN(b.c));
      tv.dataVer++;
      computeIndicators();
    } catch (e) { /* graphique en cours de chargement */ }
  }

  // ---------- Indicateurs : calcul + dessin sur un calque ----------
  let indOut = [], computing = false, recompute = false, indVer = 0;
  async function computeIndicators() {
    if (computing) { recompute = true; return; }
    computing = true;
    try {
      let res = null;
      try { res = tv.chart.resolution(); } catch {}
      const ctx = { symbol: tv.symbol, resolution: res, tick: tick(), market: market() };
      const outs = [];
      for (const ind of window.RF_INDICATORS || []) {
        if (!S.ind[ind.id]) continue;
        try { outs.push((await ind.compute(tv.bars, ctx)) || {}); } catch (e) { console.warn('[RiskFixer] indicateur', ind.id, e); }
      }
      if (!S.ind['ib-v31']) window.RF_IB = null;
      indOut = outs; indVer++; lastSig = '';
      renderTable();
      update();
    } finally {
      computing = false;
      if (recompute) { recompute = false; computeIndicators(); }
    }
  }

  // Tableau (type table Pine) en haut à gauche du graphique
  function renderTable() {
    if (!tv.win) return;
    const d = tv.win.document, pane = d.querySelector('.chart-markup-table.pane');
    let el = d.getElementById('rf-table');
    const t = indOut.map(o => o.table).find(Boolean);
    if (!t || !pane) { el && el.remove(); return; }
    if (!el || el.parentElement !== pane) {
      el && el.remove();
      el = d.createElement('div'); el.id = 'rf-table';
      el.style.cssText = 'position:absolute;z-index:4;pointer-events:none;opacity:.92;font:600 10px/1.25 -apple-system,Segoe UI,Roboto,sans-serif;color:#fff;border-collapse:collapse';
      pane.appendChild(el);
    }
    const pos = t.pos || 'bottom-left'; // 'top-right' | 'bottom-left' | …
    el.style.top = pos.startsWith('top') ? '8px' : ''; el.style.bottom = pos.startsWith('bottom') ? '8px' : '';
    el.style.right = pos.endsWith('right') ? '8px' : ''; el.style.left = pos.endsWith('left') ? '8px' : '';
    const tr = s => (window.RF_LANG() !== 'en' || typeof s !== 'string' ? s : s
      .replace(/préliminaire/g, 'preliminary').replace(/FIGÉ/g, 'FROZEN').replace(/^NEUTRE$/, 'NEUTRAL').replace(/attente DR/g, 'waiting for DR')
      .replace(/\(attente\)/g, '(waiting)').replace(/^Bascule \(c\)$/, 'Flip (c)').replace(/ bascule /g, ' flip ').replace(/\(prov\.\)/g, '(prelim.)')
      .replace(/^prix vs /, 'price vs ').replace(/^règle POC\/VWAP$/, 'POC/VWAP rule'));
    const esc = s => String(tr(s) ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const safeCol = c => (/^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%]+\)|[a-z]+)$/i.test(String(c || '')) ? c : 'transparent');
    const cell = (txt, bg, extra = '') => `<td style="padding:2px 6px;border:1px solid rgba(0,0,0,.35);background:${safeCol(bg)};${extra}">${esc(txt)}</td>`;
    el.innerHTML = `<table style="border-collapse:collapse">
      <tr>${cell(t.title, 'rgba(0,0,0,.8)')}${cell(t.head, t.headBg, 'font-size:12px')}</tr>
      ${t.rows.map(r => `<tr>${cell(r[0], r[3] ? 'rgba(0,0,0,.7)' : 'rgba(120,123,134,.3)')}${cell(r[1], r[2])}</tr>`).join('')}
    </table>`;
  }

  let overlay = null, lastSig = '';
  function ensureOverlay() {
    const d = tv.win.document;
    const pane = d.querySelector('.chart-markup-table.pane');
    if (!pane) return null;
    if (!overlay || overlay.ownerDocument !== d || !overlay.isConnected || overlay.parentElement !== pane) {
      overlay && overlay.remove();
      overlay = d.createElement('canvas');
      overlay.id = 'rf-overlay';
      overlay.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;z-index:3';
      if (getComputedStyle(pane).position === 'static') pane.style.position = 'relative';
      pane.appendChild(overlay);
      lastSig = '';
    }
    hookLineDrag(d);
    return pane;
  }

  // Glisser une ligne Entrée / SL / TP en l'attrapant n'importe où sur le trait (pas seulement par son étiquette).
  // L'étiquette (partie gauche, avec la croix) reste gérée par TradingView.
  const LABEL_END = 0.30; // setLineLength(70) : le trait occupe les 70 % de droite, l'étiquette est juste avant
  let dragDoc = null;
  function hookLineDrag(d) {
    if (dragDoc === d) return;
    dragDoc = d;
    const css = d.createElement('style');
    css.textContent = '.rf-ns, .rf-ns * { cursor: ns-resize !important; }';
    d.head.appendChild(css);
    let drag = null, raf = 0;
    const pt = e => (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]) || e;
    let tol = 6; // tolérance autour du trait : 6 px à la souris, 18 px au doigt
    const geo = e => {
      const pane = d.querySelector('.chart-markup-table.pane');
      if (!pane || !tv.chart) return null;
      const r = pane.getBoundingClientRect(), q = pt(e);
      if (q.clientX == null) return null;
      const x = q.clientX - r.left, y = q.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return null;
      let pr; try { pr = tv.chart.getPanes()[0].getMainSourcePriceScale().getVisiblePriceRange(); } catch { return null; }
      if (!pr) return null;
      return { x, y, W: r.width, H: r.height, toY: p => ((pr.to - p) / (pr.to - pr.from)) * r.height, toP: yy => pr.to - (yy / r.height) * (pr.to - pr.from) };
    };
    const hit = g => {
      if (!g || g.x < g.W * LABEL_END + 6) return null;
      let best = null, bd = tol;
      for (const k of ['entry', 'sl', 'tp']) {
        if (st[k] == null || !st[k + 'Line']) continue;
        const dd = Math.abs(g.toY(st[k]) - g.y);
        if (dd <= bd) { bd = dd; best = k; }
      }
      return best;
    };
    d.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      tol = e.pointerType === 'touch' || e.pointerType === 'pen' ? 18 : 6;
      const g = geo(e), k = hit(g);
      if (!k) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      drag = { k, g };
      d.documentElement.classList.add('rf-ns');
    }, true);
    d.addEventListener('pointermove', e => {
      if (!drag) {
        const on = !!hit(geo(e));
        d.documentElement.classList.toggle('rf-ns', on);
        return;
      }
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      const g = geo(e) || drag.g;
      const y = Math.min(Math.max(pt(e).clientY - (d.querySelector('.chart-markup-table.pane').getBoundingClientRect().top), 0), g.H);
      const p = roundTick(g.toP(y));
      if (p === st[drag.k]) return;
      st[drag.k] = p;
      cancelAnimationFrame(raf);
      const k = drag.k;
      raf = requestAnimationFrame(() => onLineMoved(k, st[k]));
    }, true);
    const end = e => {
      if (!drag) return;
      e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
      const k = drag.k; drag = null;
      d.documentElement.classList.remove('rf-ns');
      onLineMoved(k, st[k]);
    };
    d.addEventListener('pointerup', end, true);
    d.addEventListener('pointercancel', end, true);
    // bloque aussi les mousedown/mouseup que TradingView écoute, pendant qu'on tient une ligne
    // (au doigt : bloque aussi le défilement / zoom du graphique pendant qu'on tient une ligne)
    for (const t of ['mousedown', 'mousemove', 'mouseup', 'touchstart', 'touchmove', 'touchend']) d.addEventListener(t, e => {
      if (t === 'touchstart' && !drag) { tol = 18; if (hit(geo(e))) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); } return; }
      if (drag || (t === 'mousedown' && hit(geo(e)))) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); }
    }, { capture: true, passive: false });
  }

  function draw() {
    requestAnimationFrame(draw);
    if (!tv.chart || !tv.win) return;
    let pane, lr, pr, bs, tw;
    try {
      pane = ensureOverlay(); if (!pane) return;
      lr = tv.chart.getTimeScaleLogicalRange();
      pr = tv.chart.getPanes()[0].getMainSourcePriceScale().getVisiblePriceRange();
      const ts = tv.chart.getTimeScale(); bs = ts.barSpacing(); tw = ts.width();
    } catch { return; }
    if (!lr || !pr) return;
    const lFrom = lr.from ?? lr._left, lTo = lr.to ?? lr._right;
    const W = pane.clientWidth, H = pane.clientHeight, dpr = tv.win.devicePixelRatio || 1;
    const sig = [lFrom, lTo, pr.from, pr.to, W, H, bs, tv.dataVer, indVer].join('|');
    if (sig === lastSig) return;
    lastSig = sig;
    if (overlay.width !== Math.round(W * dpr) || overlay.height !== Math.round(H * dpr)) {
      overlay.width = Math.round(W * dpr); overlay.height = Math.round(H * dpr);
      overlay.style.width = W + 'px'; overlay.style.height = H + 'px';
    }
    const g = overlay.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    if (!indOut.length) return;
    const X = i => tw - (lTo - i) * bs - 0.5;
    const Y = p => ((pr.to - p) / (pr.to - pr.from)) * H;
    const i0 = Math.max(0, Math.floor(lFrom) - 1), i1 = Math.min(tv.bars.length - 1, Math.ceil(lTo) + 1);

    // temps (secondes) -> x, à partir des bougies du graphique (gère les trous de marché)
    const bars = tv.bars, nb = bars.length;
    let dur = 60;
    if (nb > 2) { const ds = []; for (let k = Math.max(1, nb - 20); k < nb; k++) ds.push(bars[k].t - bars[k - 1].t); ds.sort((a, b) => a - b); dur = ds[ds.length >> 1] || 60; }
    const tX = t => {
      if (!nb) return null;
      if (t < bars[0].t) return X(0) - ((bars[0].t - t) / dur) * bs;
      let lo = 0, hi = nb - 1;
      while (lo < hi) { const md = (lo + hi + 1) >> 1; if (bars[md].t <= t) lo = md; else hi = md - 1; }
      const f = (t - bars[lo].t) / dur;
      return X(lo) + (lo === nb - 1 ? f : Math.min(f, 1)) * bs;
    };
    const vis = (x1, x2) => x2 >= -50 && x1 <= W + 50;
    const textAt = (txt, x, y, o) => {
      g.font = `${o.bold === false ? '' : '600 '}${o.size || 11}px -apple-system, Segoe UI, Roboto, sans-serif`;
      g.textAlign = o.align || 'center';
      g.textBaseline = o.base === 'bottom' ? 'bottom' : 'middle';
      x += o.dx || 0; y += o.dy || 0;
      if (o.bg) {
        const w = g.measureText(txt).width + 8, h = (o.size || 11) + 6;
        const bx = o.align === 'left' ? x - 4 : o.align === 'right' ? x - w + 4 : x - w / 2;
        const by = o.base === 'bottom' ? y - h + 2 : y - h / 2;
        g.fillStyle = o.bg; g.beginPath(); g.roundRect ? g.roundRect(bx, by, w, h, 3) : g.rect(bx, by, w, h); g.fill();
        if (o.base === 'bottom') y -= 3;
      }
      g.fillStyle = o.color || '#fff'; g.fillText(txt, x, y);
    };

    for (const out of indOut) {
      for (const bx of out.boxes || []) {
        const x1 = tX(bx.t1), x2 = tX(bx.t2); if (x1 == null || !vis(x1, x2)) continue;
        const y1 = Y(bx.top), y2 = Y(bx.bot);
        g.fillStyle = bx.fill; g.fillRect(x1, y1, x2 - x1, y2 - y1);
        if (bx.border) { g.strokeStyle = bx.border; g.lineWidth = 1; g.setLineDash(bx.dash || []); g.strokeRect(x1 + .5, y1 + .5, x2 - x1, y2 - y1); }
      }
      g.setLineDash([]);
      for (const bd of out.bands || []) {
        const pts = bd.a.map((p, k) => [p[0], p[1], bd.b[k] && bd.b[k][1]]).filter(p => p[1] != null && p[2] != null);
        if (!pts.length) continue;
        g.fillStyle = bd.color; g.beginPath();
        pts.forEach((p, k) => (k ? g.lineTo(tX(p[0]), Y(p[1])) : g.moveTo(tX(p[0]), Y(p[1]))));
        for (let k = pts.length - 1; k >= 0; k--) g.lineTo(tX(pts[k][0]), Y(pts[k][2]));
        g.closePath(); g.fill();
      }
      for (const sg of out.segs || []) {
        const x1 = tX(sg.t1), x2 = tX(sg.t2); if (x1 == null || !vis(x1, x2) || sg.p == null) continue;
        const y = Math.round(Y(sg.p)) + 0.5;
        g.strokeStyle = sg.color; g.lineWidth = sg.width || 1; g.setLineDash(sg.dash || []);
        g.beginPath(); g.moveTo(x1, y); g.lineTo(Math.max(x2, x1 + 1), y); g.stroke();
      }
      g.setLineDash([]);
      for (const pl of out.polylines || []) {
        g.strokeStyle = pl.color; g.lineWidth = pl.width || 1.5; g.setLineDash(pl.dash || []);
        g.beginPath(); let pen = false;
        const t0 = nb ? bars[Math.max(0, i0)].t - dur * 2 : 0, t1 = nb ? bars[Math.max(0, i1)].t + dur * 2 : 0;
        for (const [t, v] of pl.pts) {
          if (t < t0 || t > t1) { continue; }
          if (v == null || Number.isNaN(v)) { pen = false; continue; }
          const x = tX(t), y = Y(v);
          pen ? g.lineTo(x, y) : g.moveTo(x, y); pen = true;
        }
        g.stroke();
      }
      g.setLineDash([]);
      for (const tx of out.texts || []) {
        const x = tX(tx.t); if (x == null || x < -200 || x > W + 50) continue;
        textAt(tx.text, x, Y(tx.price), tx);
      }
      for (const m of out.markers || []) {
        if (m.t == null) continue;
        const x = tX(m.t); if (x == null || !vis(x, x)) continue;
        const above = m.pos === 'above';
        const y = Y(m.price) + (above ? -6 : 6);
        g.font = '700 9px -apple-system, Segoe UI, sans-serif';
        const w = g.measureText(m.text).width + 8, h = 14;
        const by = above ? y - h - 4 : y + 4;
        g.fillStyle = m.color; g.beginPath();
        if (above) { g.moveTo(x - 4, by + h); g.lineTo(x + 4, by + h); g.lineTo(x, by + h + 4); }
        else { g.moveTo(x - 4, by); g.lineTo(x + 4, by); g.lineTo(x, by - 4); }
        g.fill();
        g.beginPath(); g.roundRect ? g.roundRect(x - w / 2, by, w, h, 3) : g.rect(x - w / 2, by, w, h); g.fill();
        g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m.text, x, by + h / 2 + 0.5);
      }
      g.textBaseline = 'alphabetic';
      const lines = out.lines || [];
      for (const f of out.fills || []) {
        const a = lines[f.a] && lines[f.a].values, b = lines[f.b] && lines[f.b].values;
        if (!a || !b) continue;
        g.fillStyle = f.color || 'rgba(56,189,248,.12)';
        let open = false; const back = [];
        g.beginPath();
        for (let i = i0; i <= i1; i++) {
          if (a[i] == null || b[i] == null) continue;
          open ? g.lineTo(X(i), Y(a[i])) : g.moveTo(X(i), Y(a[i])); open = true; back.push(i);
        }
        for (let k = back.length - 1; k >= 0; k--) g.lineTo(X(back[k]), Y(b[back[k]]));
        g.closePath(); g.fill();
      }
      for (const ln of lines) {
        const v = ln.values; if (!v) continue;
        g.strokeStyle = ln.color || '#fff'; g.lineWidth = ln.width || 1.5; g.setLineDash(ln.dash || []);
        g.beginPath(); let pen = false;
        for (let i = i0; i <= i1; i++) {
          if (v[i] == null || Number.isNaN(v[i])) { pen = false; continue; }
          pen ? g.lineTo(X(i), Y(v[i])) : g.moveTo(X(i), Y(v[i])); pen = true;
        }
        g.stroke();
      }
      g.setLineDash([]);
      g.font = '600 10px Inter, sans-serif'; g.textAlign = 'center';
      for (const m of out.markers || []) {
        if (m.i == null || m.i < i0 || m.i > i1) continue;
        const x = X(m.i), above = m.pos === 'above', y = Y(m.price) + (above ? -8 : 8), s = 5;
        g.fillStyle = m.color || '#fff';
        g.beginPath();
        if (above) { g.moveTo(x - s, y - s); g.lineTo(x + s, y - s); g.lineTo(x, y); }
        else { g.moveTo(x - s, y + s); g.lineTo(x + s, y + s); g.lineTo(x, y); }
        g.fill();
        if (m.text) g.fillText(m.text, x, above ? y - s - 4 : y + s + 11);
      }
    }
  }

  // ---------- Lignes Entrée / SL / TP sur le graphique (toutes déplaçables à la souris) ----------
  // st.entry = prix limite ; null = entrée au marché
  const st = { entry: null, sl: null, tp: null, entryLine: null, slLine: null, tpLine: null };
  const entryPx = () => (st.entry != null ? st.entry : lastPrice());

  const LINE = { sl: ['#ef4444', 'SL'], tp: ['#22c55e', 'TP'], entry: ['#a855f7', 'LIMIT'] };
  // Selon la version du graphique, une méthode peut manquer : chaque réglage est appliqué à part,
  // pour qu'un manque ne laisse pas une ligne « order » verte par défaut (cas de Tradeify).
  function lineCall(line, m, ...a) {
    if (!line || line.pending || typeof line[m] !== 'function') return line;
    try { line[m](...a); } catch (e) { console.warn('[RiskFixer] ligne.' + m, e); }
    return line;
  }
  function styleLine(line, kind) {
    const [col, txt] = LINE[kind];
    lineCall(line, 'setText', txt);
    for (const m of ['setLineColor', 'setBodyBorderColor', 'setBodyTextColor', 'setQuantityBackgroundColor', 'setQuantityBorderColor', 'setCancelButtonBorderColor', 'setCancelButtonIconColor']) lineCall(line, m, col);
    lineCall(line, 'setQuantityTextColor', '#ffffff');
    lineCall(line, 'setLineStyle', kind === 'entry' ? 0 : 2);
    lineCall(line, 'setLineLength', 70);
    lineCall(line, 'onMove', function () { onLineMoved(kind, (this && this.getPrice ? this : line).getPrice()); });
    lineCall(line, 'onCancel', function () { kind === 'entry' ? setMarket() : clearLines(); });
    return line;
  }
  const LINE_KEY = { sl: 'slLine', tp: 'tpLine', entry: 'entryLine' };
  // Vest renvoie la ligne tout de suite ; Tradeify peut renvoyer une promesse : on attend qu'elle arrive
  function makeLine(kind) {
    const key = LINE_KEY[kind];
    const r = tv.chart.createOrderLine();
    if (!r || typeof r.then !== 'function') { st[key] = styleLine(r, kind); return; }
    const ph = { pending: true };
    st[key] = ph;
    r.then(line => {
      if (st[key] !== ph) { try { line.remove(); } catch {} return; } // effacée entre-temps
      st[key] = styleLine(line, kind);
      setLinePrices(); lastLabels = ''; update();
    }).catch(e => { console.warn('[RiskFixer] ligne', e); if (st[key] === ph) st[key] = null; });
  }
  function setLinePrices() {
    lineCall(st.slLine, 'setPrice', st.sl);
    if (st.tp != null) lineCall(st.tpLine, 'setPrice', st.tp);
    if (st.entry != null) lineCall(st.entryLine, 'setPrice', st.entry);
  }

  function drawLines() {
    if (!tv.chart || st.sl == null) return;
    try {
      if (!st.slLine) makeLine('sl');
      if (!st.tpLine && st.tp != null) makeLine('tp');
      if (!st.entryLine && st.entry != null) makeLine('entry');
      if (st.entryLine && st.entry == null) { lineCall(st.entryLine, 'remove'); st.entryLine = null; }
      setLinePrices();
    } catch (e) { console.warn('[RiskFixer] lignes', e); removeLineObjects(); }
    lastLabels = '';
    update();
  }

  function removeLineObjects() {
    for (const k of ['slLine', 'tpLine', 'entryLine']) { lineCall(st[k], 'remove'); st[k] = null; }
  }
  function clearLines() { removeLineObjects(); st.entry = st.sl = st.tp = null; update(); }

  // niveaux de l'IB : haut/bas du DR et traits violets (déclencheurs)
  function ibLevels() {
    const ib = window.RF_IB;
    return ib && ib.symbol === tv.symbol && ib.levels ? ib.levels : null;
  }

  // Placement par défaut sur l'IB :
  //  BUY  : limite au trait violet du haut, SL au trait violet du bas, TP au high du DR
  //  SELL : limite au trait violet du bas,  SL au trait violet du haut, TP au low du DR
  function placeIB(quiet) {
    const L = ibLevels();
    if (!L) return false;
    const long = S.side === 'long';
    st.entry = roundTick(long ? L.up : L.lo);
    st.sl = roundTick(long ? L.lo : L.up);
    st.tp = roundTick(long ? L.high : L.low);
    drawLines();
    syncGainField();
    if (!quiet) toast(`${long ? 'BUY' : 'SELL'} LIMIT ${fmtP(st.entry)} · SL ${fmtP(st.sl)} · TP ${fmtP(st.tp)} (${T('niveaux IB', 'IB levels')}${window.RF_IB.frozen ? '' : T(', DR provisoire', ', provisional DR')})`);
    return true;
  }

  function placeLines() {
    const p = lastPrice();
    if (!p || !tv.chart) return toast(T('Graphique pas encore prêt', 'Chart not ready yet'));
    if (placeIB()) return;
    // pas encore de DR : entrée au marché, SL à S.slPct %
    const d = p * (S.slPct / 100);
    st.entry = null;
    st.sl = roundTick(S.side === 'long' ? p - d : p + d);
    st.tp = tpFromGain(p, st.sl);
    drawLines();
    toast(T(`Pas encore de niveaux IB : entrée au marché. Déplace les lignes ${touchy() ? 'au doigt' : 'à la souris'}.`, `No IB levels yet: market entry. Drag the lines ${touchy() ? 'with your finger' : 'with the mouse'}.`));
  }

  const touchy = () => MOBILE || matchMedia('(pointer: coarse)').matches;
  // bascule entrée limite ⇄ marché
  function setMarket() { st.entry = null; drawLines(); syncGainField(); }
  function toggleEntry() {
    if (st.sl == null) return toast(T('Place d’abord les lignes', 'Place the lines first'));
    if (st.entry != null) return setMarket();
    st.entry = roundTick(lastPrice());
    drawLines(); syncGainField();
  }
  function syncGainField() {
    const r = calc();
    if (r && r.gain != null) { S.gain = Math.round(r.gain * 100) / 100; save(); const g = $('#rf-gain'); if (g) g.value = S.gain; }
  }

  // SL / TP repris de l'indicateur IB V3.1 : trade en cours, sinon prochain trade dans le sens choisi
  function applyIB() {
    const ib = window.RF_IB;
    if (!ib || ib.symbol !== tv.symbol) return toast(T('IB V3.1 pas encore calculé (active-le dans « Indicateurs »)', 'IB V3.1 not computed yet (turn it on in “Indicators”)'));
    let side = S.side, lv;
    if (ib.trade) { side = ib.trade.dir > 0 ? 'long' : 'short'; lv = ib.trade; }
    else {
      lv = ib[side];
      if (!lv || !ib.haveDr) return toast(T('Pas encore de DR aujourd’hui : niveaux IB indisponibles', 'No DR yet today: IB levels unavailable'));
    }
    const p = lastPrice();
    if (p && (side === 'long' ? lv.sl >= p : lv.sl <= p)) return toast(T(`Le SL IB (${fmtP(lv.sl)}) est du mauvais côté du prix pour un ${side.toUpperCase()}`, `The IB SL (${fmtP(lv.sl)}) is on the wrong side of the price for a ${side.toUpperCase()}`));
    if (side !== S.side) { S.side = side; save(); paintSide(); }
    st.entry = null; // signal IB : entrée au marché
    st.sl = roundTick(lv.sl);
    st.tp = lv.tp != null ? roundTick(lv.tp) : null;
    drawLines();
    const r = calc();
    if (r && r.gain != null) { S.gain = Math.round(r.gain * 100) / 100; save(); $('#rf-gain').value = S.gain; }
    update();
    toast(ib.trade ? T(`Trade IB en cours (${side.toUpperCase()}) : SL / TP repris`, `IB trade in progress (${side.toUpperCase()}): SL / TP applied`) : T(`Niveaux IB du prochain ${side.toUpperCase()} ${ib.frozen ? '' : '(DR provisoire) '}placés`, `IB levels for the next ${side.toUpperCase()} ${ib.frozen ? '' : '(provisional DR) '}placed`));
  }

  // on glisse une ligne : seule cette ligne bouge, la taille et le gain se recalculent
  function onLineMoved(kind, price) {
    st[kind] = roundTick(price);
    drawLines();
    syncGainField();
  }

  // ---------- Calcul du risque ----------
  function sizing(entry, sl) {
    const dist = Math.abs(entry - sl);
    if (!entry || !dist) return null;
    const fee = S.feeIncl ? 2 * takerFee() : 0; // frais d'entrée + de sortie (taker)
    const notional = S.risk / (dist / entry + fee);
    return { dist, fee, notional, qty: notional / entry };
  }

  function tpFromGain(entry, sl) {
    const z = sizing(entry, sl);
    if (!z || !(S.gain > 0)) return null;
    const move = (S.gain + z.notional * z.fee) / z.qty;
    return roundTick(S.side === 'long' ? entry + move : entry - move);
  }

  function readTradingPower() {
    if (TF || HZ) return null;
    const el = $('[data-testid="trading-power"]');
    if (!el) return null;
    const v = parseFloat(el.innerText.replace(/[^\d.]/g, ''));
    return Number.isFinite(v) ? v : null;
  }
  function currentVestLeverage() {
    if (HZ) return null;
    if (TF) { const b = $('button[aria-label^="Leverage"]'); const m = b && b.getAttribute('aria-label').match(/(\d+)/); return m ? +m[1] : null; }
    const el = $('[data-testid="leverage-button"]');
    const m = el && el.innerText.match(/(\d+)\s*x/i);
    return m ? +m[1] : null;
  }
  function capital() {
    if (+S.capital > 0) return { v: +S.capital, auto: false };
    if (TF) { const a = num(labelValue('Available')); return { v: a > 0 ? a : null, auto: true }; } // solde libre Tradeify
    const tp = readTradingPower(), lev = currentVestLeverage();
    if (tp && lev) return { v: tp / lev, auto: true };
    return { v: null, auto: true };
  }

  function calc() {
    const entry = entryPx(), mkt = lastPrice();
    if (!entry || st.sl == null) return null;
    const z = sizing(entry, st.sl);
    if (!z) return null;
    const cap = capital();
    const maxLev = maxLeverage();
    const needLev = cap.v ? Math.max(1, Math.ceil((z.notional * 1.03) / cap.v)) : null; // 3 % de marge de sécurité
    const lev = needLev ? Math.min(needLev, maxLev) : null;
    const gain = st.tp != null ? z.qty * Math.abs(st.tp - entry) - z.notional * z.fee : null;
    const slOk = S.side === 'long' ? st.sl < entry : st.sl > entry;
    const tpOk = st.tp == null || (S.side === 'long' ? st.tp > entry : st.tp < entry);
    const isLimit = st.entry != null;
    // un BUY LIMIT au-dessus du prix (ou SELL LIMIT en dessous) part tout de suite au marché
    const limitNow = isLimit && mkt ? (S.side === 'long' ? st.entry > mkt : st.entry < mkt) : false;
    return { entry, isLimit, limitNow, ...z, cap, maxLev, needLev, lev, tooBig: needLev > maxLev, gain, rr: gain != null ? gain / S.risk : null, slOk, tpOk };
  }

  // ---------- Remplissage du ticket Vest ----------
  function setInput(el, v) {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
    el.focus();
    setter.call(el, String(v));
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    el.blur();
  }
  // les onglets de Vest réagissent à l'appui souris, pas au simple click()
  function press(el) {
    const o = { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse', isPrimary: true };
    el.dispatchEvent(new PointerEvent('pointerdown', o)); el.dispatchEvent(new MouseEvent('mousedown', o));
    el.dispatchEvent(new PointerEvent('pointerup', o)); el.dispatchEvent(new MouseEvent('mouseup', o));
    el.click();
  }
  async function selectOrderTab(kind) { // 'market' | 'limit'
    const tab = $(`[data-testid="ordertype-tab-${kind}"]`) ||
      [...document.querySelectorAll('[role="tab"]')].find(t => t.innerText.trim().toLowerCase() === kind);
    if (!tab) throw new Error(T(`onglet ${kind} introuvable`, `${kind} tab not found`));
    if (tab.getAttribute('aria-selected') !== 'true') { press(tab); await waitFor(() => tab.getAttribute('aria-selected') === 'true', 1500); await sleep(150); }
  }
  async function waitFor(fn, ms = 2000) {
    const t = Date.now();
    while (Date.now() - t < ms) { const v = fn(); if (v) return v; await sleep(50); }
    return null;
  }

  async function setLeverageTF(L) {
    const btn = $('button[aria-label^="Leverage"]');
    if (!btn) throw new Error(T('bouton Leverage introuvable', 'Leverage button not found'));
    press(btn);
    const slider = await waitFor(() => $('.MuiPopover-root input[type="range"][aria-label="Leverage"]'));
    if (!slider) throw new Error(T('fenêtre de levier introuvable', 'leverage window not found'));
    const now = () => +slider.getAttribute('aria-valuenow');
    L = Math.min(L, +slider.max || L);
    slider.focus();
    for (let n = 0; n < 200 && now() !== L; n++) {
      const diff = L - now();
      slider.dispatchEvent(new KeyboardEvent('keydown', { key: diff >= 10 ? 'PageUp' : diff > 0 ? 'ArrowRight' : diff <= -10 ? 'PageDown' : 'ArrowLeft', bubbles: true, cancelable: true }));
      await sleep(16);
    }
    if (now() !== L) throw new Error(T('levier non appliqué', 'leverage not applied'));
    const ok = [...document.querySelectorAll('.MuiPopover-root button')].find(b => b.innerText.trim() === 'Confirm');
    if (ok && !ok.disabled) ok.click();
    await waitFor(() => !$('.MuiPopover-root input[type="range"][aria-label="Leverage"]'), 3000);
    await sleep(150);
    return L;
  }
  async function setLeverage(L) {
    if (TF) return setLeverageTF(L);
    const btn = $('[data-testid="leverage-button"]');
    if (!btn) throw new Error(T('bouton Leverage introuvable', 'Leverage button not found'));
    btn.click();
    // sur téléphone le ticket est lui-même une fenêtre (role=dialog) : prendre celle qui a le curseur
    const dlg = await waitFor(() => [...document.querySelectorAll('[role="dialog"]')].find(d => $('[role="slider"]', d)));
    if (!dlg) throw new Error(T('fenêtre de levier introuvable', 'leverage window not found'));
    const slider = () => $('[role="slider"]', dlg);
    const now = () => +slider().getAttribute('aria-valuenow');
    const max = +slider().getAttribute('aria-valuemax') || L;
    L = Math.min(L, max);
    const key = k => slider().dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    for (let n = 0; n < 200 && now() !== L; n++) {
      const diff = L - now();
      key(diff >= 10 ? 'PageUp' : diff > 0 ? 'ArrowRight' : diff <= -10 ? 'PageDown' : 'ArrowLeft');
      await sleep(16);
    }
    if (now() !== L) throw new Error(T('levier non appliqué', 'leverage not applied'));
    const ok = $('[data-testid="leverage-confirm"]', dlg);
    if (ok && !ok.disabled) ok.click();
    else { const close = [...dlg.querySelectorAll('button')].find(b => /close|fermer/i.test(b.innerText)); close && close.click(); }
    await waitFor(() => !$('[role="dialog"] [role="slider"]'), 3000);
    await sleep(150);
    return L;
  }

  // Tradeify Perps : Market/Limit, levier (fenêtre), montant en USD (= taille de la position), TP/SL au prix
  async function fillTicketTF(r) {
    await selectOrderTab(r.isLimit ? 'limit' : 'market');
    // sens : simple sélecteur (radio « Side »), il n'envoie rien
    const label = S.side === 'long' ? SITE.buy : SITE.sell;
    const sideBtn = [...document.querySelectorAll('[role="radiogroup"][aria-label="Side"] [role="radio"]')].find(b => b.innerText.trim() === label);
    if (!sideBtn) throw new Error(T('choix Buy / Sell introuvable', 'Buy / Sell selector not found'));
    if (sideBtn.getAttribute('aria-checked') !== 'true') { sideBtn.click(); await waitFor(() => sideBtn.getAttribute('aria-checked') === 'true', 1500); await sleep(150); }
    if (r.isLimit) {
      const priceIn = await waitFor(() => $('input[aria-label="Price"]'));
      if (!priceIn) throw new Error(T('champ Price (limite) introuvable', 'Price (limit) field not found'));
      setInput(priceIn, st.entry);
    }
    let levWarn = '';
    if (r.lev && r.lev !== currentVestLeverage()) {
      await setLeverage(r.lev);
      if (currentVestLeverage() !== r.lev) levWarn = T(` Tradeify n’a pas pris le levier : règle-le toi-même sur ${r.lev}x.`, ` Tradeify did not take the leverage: set it to ${r.lev}x yourself.`);
    }
    const unit = $('button[aria-label="Switch size unit"]');
    if (unit && !/^\s*USD/.test(unit.innerText)) { unit.click(); await waitFor(() => /^\s*USD/.test(unit.innerText), 1500); }
    const size = await waitFor(() => $('input[aria-label="Amount"]'));
    if (!size) throw new Error(T('champ Amount introuvable', 'Amount field not found'));
    if (unit && !/^\s*USD/.test(unit.innerText)) throw new Error(T('mets l’unité du champ Amount sur USD', 'set the Amount field unit to USD'));
    setInput(size, (Math.floor(r.notional * 100) / 100).toFixed(2));

    const tg = [...document.querySelectorAll('input[type="checkbox"]')].find(c => /TP\/SL/.test((c.closest('label') || c.parentElement.parentElement || {}).innerText || ''));
    if (tg && !tg.checked) { tg.click(); await sleep(250); }
    const mode = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === 'Price' && b.closest('*') && b.parentElement.innerText.includes('% change'));
    if (mode && mode.getAttribute('aria-selected') === 'false' || mode && mode.getAttribute('aria-pressed') === 'false') { mode.click(); await sleep(150); }
    const tpIn = await waitFor(() => $('input[aria-label="TP"]'));
    const slIn = $('input[aria-label="SL"]');
    if (!slIn) throw new Error(T('champs TP/SL introuvables', 'TP/SL fields not found'));
    if (tpIn) setInput(tpIn, st.tp != null ? st.tp : '');
    setInput(slIn, st.sl);

    // bouton d'envoi du ticket (le dernier du formulaire) : on le signale, on ne clique JAMAIS dessus
    const group = sideBtn.closest('[role="radiogroup"]');
    let form = group.parentElement;
    while (form && form.parentElement && !form.contains(slIn)) form = form.parentElement;
    const send = form && [...form.querySelectorAll('button')].filter(b => b.offsetParent && !group.contains(b) && !/account/i.test(b.innerText) && /buy|sell|long|short|place|order/i.test(b.innerText)).pop();
    if (send) { send.classList.add('rf-pulse'); setTimeout(() => send.classList.remove('rf-pulse'), 4000); }
    const sendTxt = send ? send.innerText.trim().split('\n')[0] : null;
    toast(T(`Ticket ${label} ${r.isLimit ? 'LIMIT @ ' + fmtP(st.entry) : 'au marché'} rempli (${r.lev ? r.lev + 'x, ' : ''}${fmtUsd(r.notional)}). Vérifie puis clique ${sendTxt ? '« ' + sendTxt + ' »' : 'le bouton d’envoi du ticket'}.`,
      `${label} ticket ${r.isLimit ? 'LIMIT @ ' + fmtP(st.entry) : 'at market'} filled (${r.lev ? r.lev + 'x, ' : ''}${fmtUsd(r.notional)}). Check it, then click ${sendTxt ? '“' + sendTxt + '”' : 'the ticket’s submit button'}.`) + levWarn);
  }

  async function fillTicket() {
    const r = calc();
    if (!r) return toast(T('Place d’abord le SL sur le graphique', 'Place the SL on the chart first'));
    const ref = r.isLimit ? T('de l’entrée', 'the entry') : T('du prix', 'the price');
    if (!r.slOk) return toast(T(`Le SL doit être ${S.side === 'long' ? 'sous' : 'au-dessus'} ${ref} pour un ${S.side.toUpperCase()}`, `The SL must be ${S.side === 'long' ? 'below' : 'above'} ${ref} for a ${S.side.toUpperCase()}`));
    if (!r.tpOk) return toast(T(`Le TP est du mauvais côté ${ref}`, `The TP is on the wrong side of ${ref}`));
    const hasTicket = () => $('[data-testid="size-input"]') || $('input[aria-label="Amount"]') || $('[data-testid="ordertype-tab-market"]') || [...document.querySelectorAll('[role="tab"]')].some(t => /^(market|limit)$/i.test(t.innerText.trim()));
    // téléphone Vest : le ticket est dans un tiroir « Place Order » (il ne fait que s'ouvrir, rien n'est envoyé)
    if (HZ) // Horizon : on donne les valeurs, à entrer soi-même dans le ticket
      return toast(T(`Remplissage auto pas encore dispo sur Horizon. À entrer : ${S.side === 'long' ? 'Buy' : 'Sell'} ${r.isLimit ? 'LIMIT ' + fmtP(st.entry) : 'au marché'} · taille ${fmtUsd(r.notional)}${r.lev ? ' · levier ' + r.lev + 'x' : ''} · SL ${fmtP(st.sl)}${st.tp != null ? ' · TP ' + fmtP(st.tp) : ''}`,
        `Auto-fill not available on Horizon yet. Enter: ${S.side === 'long' ? 'Buy' : 'Sell'} ${r.isLimit ? 'LIMIT ' + fmtP(st.entry) : 'at market'} · size ${fmtUsd(r.notional)}${r.lev ? ' · leverage ' + r.lev + 'x' : ''} · SL ${fmtP(st.sl)}${st.tp != null ? ' · TP ' + fmtP(st.tp) : ''}`));
    const opener = !TF && !hasTicket() && $('[data-testid="order-form-drawer-trigger"]');
    if (opener) { press(opener); await waitFor(() => $('[data-testid="size-input"]') && $('[data-testid="ordertype-tab-market"]'), 3000); await sleep(250); }
    if (!hasTicket())
      return toast(MOBILE ? T(`Ouvre d’abord le ticket d’ordre de ${SITE.name}, puis appuie à nouveau sur Remplir`, `Open the ${SITE.name} order ticket first, then tap Fill again`) : T(`Ticket d’ordre de ${SITE.name} introuvable : connecte-toi`, `${SITE.name} order ticket not found: log in`));
    const fillBtns = [...document.querySelectorAll('[data-act="fill"]')];
    fillBtns.forEach(b => (b.disabled = true));
    try {
      if (TF) return await fillTicketTF(r);
      await selectOrderTab(r.isLimit ? 'limit' : 'market');
      if (r.isLimit) {
        const priceIn = await waitFor(() => $('[data-testid="price-input"]'));
        if (!priceIn) throw new Error(T('champ Price (limite) introuvable', 'Price (limit) field not found'));
        setInput(priceIn, st.entry);
      }

      let levWarn = '';
      if (r.lev && r.lev !== currentVestLeverage()) {
        await setLeverage(r.lev);
        if (currentVestLeverage() !== r.lev) levWarn = T(` Vest n’a pas pris le levier : règle-le toi-même sur ${r.lev}x.`, ` Vest did not take the leverage: set it to ${r.lev}x yourself.`);
      }

      const size = await waitFor(() => $('[data-testid="size-input"]'));
      if (!size) throw new Error(T('champ Amount introuvable', 'Amount field not found'));
      const unitBox = size.parentElement && size.parentElement.innerText;
      if (unitBox && !/USD/i.test(unitBox)) toast(T('Attention : mets l’unité du champ Amount sur USD', 'Warning: set the Amount field unit to USD'));
      setInput(size, (Math.floor(r.notional * 100) / 100).toFixed(2));

      const tg = $('[data-testid="tpsl-toggle"]');
      if (tg && tg.getAttribute('aria-checked') !== 'true' && tg.getAttribute('data-state') !== 'checked') { tg.click(); await sleep(200); }
      const unitPrice = await waitFor(() => $('[data-testid="tpsl-unit-price"]'));
      if (unitPrice && unitPrice.getAttribute('aria-selected') !== 'true') { unitPrice.click(); await sleep(150); }
      const tpIn = await waitFor(() => $('[data-testid="tpsl-input-tp"]'));
      const slIn = $('[data-testid="tpsl-input-sl"]');
      if (tpIn) setInput(tpIn, st.tp != null ? st.tp : '');
      if (slIn) setInput(slIn, st.sl);

      const label = S.side === 'long' ? 'Buy/Long' : 'Sell/Short';
      const target = [...document.querySelectorAll('button')].find(b => b.innerText.trim() === label);
      if (target) { target.classList.add('rf-pulse'); setTimeout(() => target.classList.remove('rf-pulse'), 4000); }
      toast(T(`Ticket ${r.isLimit ? 'LIMIT @ ' + fmtP(st.entry) : 'au marché'} rempli (${r.lev ? r.lev + 'x, ' : ''}${fmtUsd(r.notional)}). Vérifie puis clique ${label}.`, `Ticket ${r.isLimit ? 'LIMIT @ ' + fmtP(st.entry) : 'at market'} filled (${r.lev ? r.lev + 'x, ' : ''}${fmtUsd(r.notional)}). Check it, then click ${label}.`) + levWarn);
    } catch (e) {
      toast(T('Remplissage impossible : ', 'Could not fill the ticket: ') + e.message);
    } finally { fillBtns.forEach(b => (b.disabled = false)); }
  }

  // ---------- Panneau ----------
  const fmtUsd = v => (v == null || !Number.isFinite(v) ? '–' : (v < 0 ? '−$' : '$') + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const fmtP = v => (v == null ? '–' : (+v).toLocaleString('en-US', { minimumFractionDigits: priceDec(), maximumFractionDigits: priceDec() }));

  let panel;
  function buildPanel() {
    panel = document.createElement('div');
    panel.id = 'rf-panel';
    panel.innerHTML = `
      <div class="rf-dock">
        <div class="rf-dock-top">
          <div class="rf-side rf-side-sm"><button data-side="long">LONG</button><button data-side="short">SHORT</button></div>
          <button class="rf-chip rf-chip-risk" data-act="risk" title="${T('Perte max', 'Max loss')}">−$50</button>
          <button class="rf-chip" data-act="rrcycle" title="${T('Gain visé (R:R)', 'Target gain (R:R)')}">1:2</button>
          <button class="rf-chip rf-more rf-dual" data-act="dual" title="${T('2 graphiques', '2 charts')}">◫</button>
          <button class="rf-chip rf-more" data-act="float" title="${T('Panneau flottant (comme sur PC)', 'Floating panel (like on desktop)')}">⧉</button>
          <button class="rf-chip rf-more" data-act="more" title="${T('Réglages', 'Settings')}">⚙</button>
        </div>
        <div class="rf-dock-sum"></div>
        <div class="rf-dock-btns"><button class="rf-btn rf-place" data-act="place">${T('Placer', 'Place')}</button><button class="rf-btn rf-ghost" data-act="entry">${T('Marché', 'Market')}</button><button class="rf-btn rf-ghost rf-clear" data-act="clear">✕</button><button class="rf-btn rf-main" data-act="fill">${T('Remplir', 'Fill')} ▸</button></div>
      </div>
      <div class="rf-head"><span class="rf-title">Risk Fixer</span><span class="rf-sym"></span><button class="rf-x rf-dual" data-act="dual" title="${T('2 graphiques côte à côte (NAS100 + SP500)', '2 charts side by side (NAS100 + SP500)')}">◫</button><button class="rf-x rf-touch" data-act="float" title="${T('Revenir à la barre en bas', 'Back to the bottom bar')}">⤓</button><button class="rf-x" data-act="collapse" title="${T('Réduire', 'Collapse')}">–</button></div>
      <div class="rf-body">
        <div class="rf-side"><button data-side="long">LONG</button><button data-side="short">SHORT</button></div>
        <div class="rf-grid">
          <label>${T('Perte max', 'Max loss')}</label><div class="rf-in"><input id="rf-risk" type="number" inputmode="decimal" min="0" step="1"><span>$</span></div>
          <label>${T('Gain visé', 'Target gain')}</label><div class="rf-in"><input id="rf-gain" type="number" inputmode="decimal" min="0" step="1"><span>$</span></div>
        </div>
        <div class="rf-rr"><span>R:R</span><button data-rr="1">1:1</button><button data-rr="1.5">1:1.5</button><button data-rr="2">1:2</button><button data-rr="3">1:3</button></div>
        <div class="rf-grid">
          <label title="${T('Laisse vide pour la détection auto (Trading Power ÷ levier actuel)', 'Leave empty for auto-detection (Trading Power ÷ current leverage)')}">Capital</label><div class="rf-in"><input id="rf-cap" type="number" inputmode="decimal" min="0" placeholder="auto"><span>$</span></div>
        </div>
        <label class="rf-chk"><input id="rf-fee" type="checkbox"> ${T('Inclure les frais dans la perte', 'Include fees in the loss')}</label>
        <div class="rf-row"><button class="rf-btn rf-place" data-act="place" title="${T('BUY : limite au trait violet du haut, SL au trait violet du bas, TP au high. SELL : l’inverse.', 'BUY: limit at the upper purple line, SL at the lower purple line, TP at the high. SELL: the opposite.')}">${T('Placer les lignes', 'Place lines')}</button><button class="rf-btn rf-ghost" data-act="entry" title="${T('Basculer entre ordre limite et entrée au marché', 'Switch between limit order and market entry')}">${T('Limite', 'Limit')}</button><button class="rf-btn rf-ghost rf-clear" data-act="clear" title="${T('Effacer les lignes', 'Clear lines')}">✕</button></div>
        <button class="rf-btn rf-ib" data-act="ib" title="${T('Prend le SL et le TP du signal de ton indicateur IB V3.1, entrée au marché (trade en cours, sinon prochain trade dans le sens choisi)', 'Uses the SL and TP of your IB V3.1 signal, market entry (current trade, otherwise next trade in the chosen direction)')}">${T('SL / TP du signal IB (marché)', 'IB signal SL / TP (market)')}</button>
        <div class="rf-out"></div>
        <div class="rf-warn"></div>
        <button id="rf-fill" class="rf-btn rf-main" data-act="fill">${T('Remplir le ticket ' + SITE.name, 'Fill the ' + SITE.name + ' ticket')}</button>
        <details class="rf-ind"><summary>${T('Indicateurs', 'Indicators')}</summary><div class="rf-ind-list"></div></details>
        <div class="rf-lang"><span>${T('Langue', 'Language')}</span><button data-lang="fr">FR</button><button data-lang="en">EN</button></div>
      </div>`;
    if (HZ) { // indicateur seul : on garde la clé, la liste des indicateurs et la langue
      panel.classList.add('rf-hz');
      $('.rf-title', panel).textContent = 'Risk Fixer · IB';
      $('.rf-ind', panel).open = true;
    }
    document.body.appendChild(panel);

    const list = $('.rf-ind-list', panel);
    for (const ind of window.RF_INDICATORS || []) {
      const l = document.createElement('label'); l.className = 'rf-chk';
      l.innerHTML = `<input type="checkbox" data-ind="${ind.id}"> ${T(ind.name, ind.nameEn || ind.name)}`;
      $('input', l).checked = !!S.ind[ind.id];
      list.appendChild(l);
    }

    if (window.RF_IB_KEY) { // clé d'accès personnelle à l'indicateur IB
      const k = document.createElement('div'); k.className = 'rf-keyrow';
      k.innerHTML = `<label for="rf-ibkey" title="${T('Clé personnelle donnée par le propriétaire de l’indicateur', 'Personal key given by the indicator’s owner')}">${T('Clé d’accès IB', 'IB access key')}</label><div class="rf-in"><input id="rf-ibkey" type="password" autocomplete="off" spellcheck="false" placeholder="${T('colle ta clé puis Entrée', 'paste your key, then Enter')}"></div>`;
      const inp = $('input', k);
      inp.value = window.RF_IB_KEY.get();
      // sans clé : le champ est en haut du panneau ; avec clé : rangé dans « Indicateurs »
      const placeKeyRow = () => {
        if (window.RF_IB_KEY.get()) list.appendChild(k);
        else $('.rf-body', panel).prepend(k);
      };
      inp.addEventListener('change', () => { window.RF_IB_KEY.set(inp.value); placeKeyRow(); computeIndicators(); toast(inp.value.trim() ? T('Clé enregistrée', 'Key saved') : T('Clé effacée', 'Key cleared')); });
      placeKeyRow();
    }

    $('#rf-risk', panel).value = S.risk;
    $('#rf-gain', panel).value = S.gain;
    $('#rf-cap', panel).value = S.capital;
    $('#rf-fee', panel).checked = S.feeIncl;

    panel.addEventListener('input', e => {
      const t = e.target;
      // la perte max change la taille, pas les lignes : le gain affiché suit
      if (t.id === 'rf-risk') { S.risk = +t.value || 0; save(); syncGainField(); lastLabels = ''; }
      else if (t.id === 'rf-gain') { S.gain = +t.value || 0; retarget(); }
      else if (t.id === 'rf-cap') { S.capital = t.value; }
      else if (t.id === 'rf-fee') { S.feeIncl = t.checked; save(); syncGainField(); lastLabels = ''; }
      else if (t.dataset.ind) { S.ind[t.dataset.ind] = t.checked; computeIndicators(); }
      save(); update();
    });
    panel.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.lang) setLang(b.dataset.lang);
      else if (b.dataset.side) setSide(b.dataset.side);
      else if (b.dataset.rr) { S.gain = Math.round(S.risk * +b.dataset.rr * 100) / 100; $('#rf-gain').value = S.gain; save(); retarget(); }
      else if (b.dataset.act === 'place') placeLines();
      else if (b.dataset.act === 'ib') applyIB();
      else if (b.dataset.act === 'clear') clearLines();
      else if (b.dataset.act === 'entry') toggleEntry();
      else if (b.dataset.act === 'fill') fillTicket();
      else if (b.dataset.act === 'collapse') { if (MOBILE) S.mOpen = false; else S.collapsed = !S.collapsed; save(); applyCollapse(); }
      else if (b.dataset.act === 'dual') toggleDual();
      else if (b.dataset.act === 'float') {
        S.float = !S.float; save(); place(); applyCollapse(); update();
        toast(S.float ? T('Panneau flottant : déplace-le en tenant son titre. ⤓ pour revenir à la barre en bas', 'Floating panel: drag it by its title. ⤓ to go back to the bottom bar') : T('Barre en bas de l’écran', 'Bar at the bottom of the screen'));
      }
      else if (b.dataset.act === 'more') { S.mOpen = !S.mOpen; save(); applyCollapse(); }
      else if (b.dataset.act === 'risk') { S.mOpen = true; save(); applyCollapse(); const i = $('#rf-risk'); i.focus(); i.select(); }
      else if (b.dataset.act === 'rrcycle') {
        const steps = [1, 1.5, 2, 3], cur = S.risk > 0 ? S.gain / S.risk : 2;
        const nx = steps.find(x => x > cur + 0.01) || steps[0];
        S.gain = Math.round(S.risk * nx * 100) / 100; $('#rf-gain').value = S.gain; save(); retarget(); update();
      }
    });

    // déplacement du panneau
    const head = $('.rf-head', panel);
    head.addEventListener('mousedown', e => {
      if (MOBILE || e.target.closest('button')) return;
      const r = panel.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const mv = ev => {
        S.x = Math.max(0, Math.min(innerWidth - 60, ev.clientX - dx));
        S.y = Math.max(0, Math.min(innerHeight - 30, ev.clientY - dy));
        place();
      };
      const up = () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', up); save(); };
      addEventListener('mousemove', mv); addEventListener('mouseup', up);
      e.preventDefault();
    });
    // au doigt (tablette / téléphone en mode flottant)
    head.addEventListener('touchstart', e => {
      if (MOBILE || e.target.closest('button') || e.touches.length !== 1) return;
      const r = panel.getBoundingClientRect(), t0 = e.touches[0], dx = t0.clientX - r.left, dy = t0.clientY - r.top;
      const mv = ev => {
        const t = ev.touches[0]; if (!t) return;
        S.x = Math.max(0, Math.min(innerWidth - 60, t.clientX - dx));
        S.y = Math.max(0, Math.min(innerHeight - 30, t.clientY - dy));
        place(); ev.preventDefault();
      };
      const up = () => { removeEventListener('touchmove', mv); removeEventListener('touchend', up); removeEventListener('touchcancel', up); save(); };
      addEventListener('touchmove', mv, { passive: false }); addEventListener('touchend', up); addEventListener('touchcancel', up);
      e.preventDefault();
    }, { passive: false });
    place(); applyCollapse(); paintSide(); paintDual(); paintLang();
  }
  function paintLang() { for (const b of panel.querySelectorAll('[data-lang]')) b.classList.toggle('on', b.dataset.lang === window.RF_LANG()); }
  // changement de langue : on reconstruit le panneau (les lignes du graphique restent)
  function setLang(l) {
    if (l === window.RF_LANG()) return;
    window.RF_SET_LANG(l);
    const open = $('.rf-ind', panel) && $('.rf-ind', panel).open;
    panel.remove(); buildPanel();
    if (open) $('.rf-ind', panel).open = true;
    lastLabels = ''; paintTags(); computeIndicators();
    toast(T('Langue : français', 'Language: English'));
  }
  // garde le panneau entièrement dans la fenêtre (le contenu défile s'il est trop haut)
  // téléphone : collé au-dessus de la barre de navigation de Vest (Portfolio / Trade / More)
  function bottomInset() {
    const el = document.elementFromPoint(innerWidth / 2, innerHeight - 3);
    if (!el || panel.contains(el)) return +panel.dataset.inset || 0;
    let e = el;
    if (e.getBoundingClientRect().height >= 150) return 0;
    while (e.parentElement && e.parentElement !== document.body && e.parentElement.getBoundingClientRect().height < 150) e = e.parentElement;
    // Tradeify (pas de barre en bas) : seulement une vraie barre collée à l'écran, pas le ticket qui défile
    let pinned = !TF && !HZ;
    for (let a = e; a && a !== document.body && !pinned; a = a.parentElement) pinned = /fixed|sticky/.test(getComputedStyle(a).position);
    if (!pinned) return 0;
    const r = e.getBoundingClientRect();
    return r.bottom >= innerHeight - 4 && r.width >= innerWidth * 0.8 ? Math.max(0, Math.round(innerHeight - r.top)) : 0;
  }
  function place() {
    if (MOBILE !== isMobile()) { MOBILE = !MOBILE; applyCollapse(); }
    panel.classList.toggle('rf-mobile', MOBILE);
    panel.classList.toggle('rf-float', !!S.float && !MOBILE);
    if (MOBILE) {
      // ticket Vest ouvert (tiroir) : la barre s'efface pour ne pas cacher Buy / Sell ; elle revient à la fermeture
      const ticketOpen = !TF && !HZ && !!document.querySelector('[role="dialog"] [data-testid="order-form"]');
      document.documentElement.classList.toggle('rf-ticket', ticketOpen);
      panel.style.display = SITE.isTrade() && !ticketOpen ? '' : 'none'; // la barre ne sert que sur la page de trading
      if (panel.style.display) return;
      const inset = bottomInset(); panel.dataset.inset = inset;
      Object.assign(panel.style, { left: '0', right: '0', top: 'auto', bottom: inset + 'px', maxHeight: Math.max(200, innerHeight - inset - 40) + 'px' });
      document.documentElement.style.setProperty('--rf-dock-bottom', inset + (panel.querySelector('.rf-dock').offsetHeight || 0) + 'px');
      return;
    }
    panel.style.bottom = 'auto'; panel.style.display = '';
    const W = innerWidth, H = innerHeight, w = panel.offsetWidth || 280;
    const top = Math.min(Math.max(S.x == null ? 120 : S.y, 8), Math.max(8, H - 120));
    if (S.x == null) { panel.style.left = 'auto'; panel.style.right = '16px'; }
    else { panel.style.right = 'auto'; panel.style.left = Math.min(Math.max(S.x, 8), Math.max(8, W - w - 8)) + 'px'; }
    panel.style.top = top + 'px';
    panel.style.maxHeight = (H - top - 8) + 'px';
  }
  addEventListener('resize', () => panel && place());
  function applyCollapse() {
    const c = MOBILE ? !S.mOpen : !!S.collapsed;
    panel.classList.toggle('rf-collapsed', c);
    panel.classList.toggle('rf-open', MOBILE && !c);
    $('[data-act="collapse"]', panel).textContent = MOBILE ? '▾' : S.collapsed ? '+' : '–';
  }
  function paintSide() { for (const b of panel.querySelectorAll('[data-side]')) b.classList.toggle('on', b.dataset.side === S.side); panel.dataset.side = S.side; }

  function setSide(side) {
    if (side === S.side) return;
    const p = entryPx();
    S.side = side; save(); paintSide();
    if (st.sl != null && !placeIB(true) && p) { st.sl = roundTick(2 * p - st.sl); st.tp = tpFromGain(p, st.sl); drawLines(); }
    update();
  }

  // nouvelle perte / nouveau gain : on recalcule la position du TP
  function retarget() {
    if (st.sl == null) return;
    st.tp = tpFromGain(entryPx(), st.sl);
    drawLines();
  }

  let lastLabels = '';
  function update() {
    if (!panel) return;
    $('.rf-sym', panel).textContent = market() ? market().displaySymbol : (tv.symbol || '');
    const out = $('.rf-out', panel), warn = $('.rf-warn', panel);
    const cap = capital();
    $('#rf-cap', panel).placeholder = cap.auto && cap.v ? `auto ≈ ${Math.round(cap.v)}` : 'auto';
    const r = calc();
    // le SL/TP du signal n'est fourni qu'au compte propriétaire
    const ibBtn = $('[data-act="ib"]', panel);
    if (ibBtn) ibBtn.style.display = window.RF_IB && ('long' in window.RF_IB || window.RF_IB.trade) ? '' : 'none';
    for (const eb of panel.querySelectorAll('[data-act="entry"]')) { eb.textContent = st.entry != null ? T('Limite', 'Limit') : T('Marché', 'Market'); eb.classList.toggle('on', st.entry != null); }
    $('.rf-chip-risk', panel).textContent = '−' + fmtUsd(S.risk).replace('.00', '');
    $('[data-act="rrcycle"]', panel).textContent = S.risk > 0 ? '1:' + (+(S.gain / S.risk).toFixed(2)) : 'R:R';
    const sum = $('.rf-dock-sum', panel);
    if (!r) sum.innerHTML = `<span class="rf-hint">${T('« Placer » pose entrée, SL et TP. Glisse-les ensuite au doigt sur le graphique.', '“Place” sets entry, SL and TP. Then drag them with your finger on the chart.')}</span>`;
    else {
      const bad = !r.slOk ? T('SL du mauvais côté', 'SL on the wrong side') : !r.tpOk ? T('TP du mauvais côté', 'TP on the wrong side') : r.tooBig ? `${T('levier', 'leverage')} ${r.needLev}x > max ${r.maxLev}x` : r.limitNow ? T('la limite partira au marché', 'the limit will fill at market') : '';
      sum.innerHTML = `<span><i>SL</i> <b class="rf-red">${r.dist.toFixed(priceDec())} pts</b></span><span><i>${T('Taille', 'Size')}</i> <b>${fmtUsd(r.notional).replace(/\.\d\d$/, '')}</b></span><span><i>${T('Levier', 'Lev.')}</i> <b>${r.lev ? r.lev + 'x' : '–'}</b></span><span><i>TP</i> <b class="rf-green">${r.gain != null ? '+' + fmtUsd(r.gain).replace(/\.\d\d$/, '') : '–'}</b></span>${bad ? `<em>${bad}</em>` : ''}`;
    }
    if (!r) {
      out.innerHTML = `<div class="rf-hint">${T(`Clique « Placer les lignes » : entrée, SL et TP se posent sur les niveaux de l’IB. Attrape ensuite un trait ${touchy() ? 'au doigt' : 'à la souris'} pour le déplacer. Taille et levier s’ajustent pour perdre ${fmtUsd(S.risk)} au SL.`,
        `Click “Place lines”: entry, SL and TP go on the IB levels. Then grab a line ${touchy() ? 'with your finger' : 'with the mouse'} to move it. Size and leverage adjust so you lose ${fmtUsd(S.risk)} at the SL.`)}</div>`;
      warn.textContent = '';
      return;
    }
    const pct = (r.dist / r.entry) * 100;
    out.innerHTML = `
      <div><span>${T('Entrée', 'Entry')} (${r.isLimit ? T('limite', 'limit') : T('marché', 'market')})</span><b class="${r.isLimit ? 'rf-violet' : ''}">${fmtP(r.entry)}</b></div>
      <div><span>Stop loss</span><b class="rf-red">${fmtP(st.sl)} <i>${r.dist.toFixed(priceDec())} pts · ${pct.toFixed(2)}%</i></b></div>
      <div><span>Take profit</span><b class="rf-green">${st.tp != null ? fmtP(st.tp) : '–'}</b></div>
      <div><span>${T('Taille', 'Size')} (Amount)</span><b>${fmtUsd(r.notional)}</b></div>
      <div><span>${T('Quantité', 'Quantity')}</span><b>${r.qty.toFixed(4)}</b></div>
      <div><span>${T('Levier', 'Leverage')}</span><b>${r.lev ? r.lev + 'x' : '– (capital ?)'} <i>max ${r.maxLev}x</i></b></div>
      <div><span>${T('Au SL', 'At SL')}</span><b class="rf-red">${fmtUsd(-S.risk)}</b></div>
      <div><span>${T('Au TP', 'At TP')}</span><b class="rf-green">${r.gain != null ? '+' + fmtUsd(r.gain) : '–'} <i>${r.rr != null ? 'R:R 1:' + r.rr.toFixed(2) : ''}</i></b></div>`;
    const w = [];
    if (!r.slOk) w.push(T(`SL du mauvais côté pour un ${S.side.toUpperCase()}.`, `SL on the wrong side for a ${S.side.toUpperCase()}.`));
    if (!r.tpOk) w.push(T(`TP du mauvais côté ${r.isLimit ? 'de l’entrée' : 'du prix'}.`, `TP on the wrong side of the ${r.isLimit ? 'entry' : 'price'}.`));
    if (r.limitNow) w.push(T(`${S.side === 'long' ? 'BUY LIMIT au-dessus' : 'SELL LIMIT en dessous'} du prix actuel : l’ordre partira tout de suite.`, `${S.side === 'long' ? 'BUY LIMIT above' : 'SELL LIMIT below'} the current price: the order will fill right away.`));
    if (r.tooBig) w.push(T(`Il faudrait ${r.needLev}x (max ${r.maxLev}x) : éloigne le SL ou baisse la perte max.`, `This needs ${r.needLev}x (max ${r.maxLev}x): move the SL further or lower the max loss.`));
    if (!r.cap.v) w.push(T('Capital inconnu : connecte-toi ou saisis-le pour calculer le levier.', 'Capital unknown: log in or enter it to compute the leverage.'));
    warn.textContent = w.join(' ');

    const labels = [S.risk, S.side, r.gain && r.gain.toFixed(2), r.qty.toFixed(4)].join('|');
    if (labels !== lastLabels) {
      lastLabels = labels;
      lineCall(st.slLine, 'setQuantity', fmtUsd(-S.risk)); lineCall(st.slLine, 'setText', `SL · ${r.qty.toFixed(3)}`);
      lineCall(st.tpLine, 'setQuantity', r.gain != null ? '+' + fmtUsd(r.gain) : ''); lineCall(st.tpLine, 'setText', 'TP');
      lineCall(st.entryLine, 'setQuantity', fmtUsd(r.notional)); lineCall(st.entryLine, 'setText', S.side === 'long' ? 'BUY LIMIT' : 'SELL LIMIT');
      if ([st.slLine, st.tpLine, st.entryLine].some(l => l && l.pending)) lastLabels = ''; // ligne pas encore arrivée : on réessaie
    }
  }

  // ---------- 2 graphiques côte à côte (ex. NAS100 + SP500), trade possible sur l'un ou l'autre ----------
  // Le graphique de Vest n'autorise qu'un graphique : on en crée un second avec la bibliothèque TradingView
  // fournie par Vest et ses données (datafeed). Aucun module de trading n'y est branché.
  // Le ticket de Vest ne vise qu'un marché : « Trader ici » bascule Vest sur le marché de ce graphique.
  // Chaque marché garde son côté (S.dualLeft à gauche) : rien ne saute quand on bascule.
  const PAIR = { [SITE.nas]: SITE.spx, [SITE.spx]: SITE.nas };
  const dual = { w: null, box: null, ready: false, sym: null, res: null, lib: null, busy: false, main: null, cont: null, tags: null, switching: null };
  const disp = sym => String((markets[sym] && markets[sym].displaySymbol) || sym || '').replace(/(-USD)?-PERP$/, '');
  const otherSymbol = () => dual.sym || PAIR[tv.symbol] || (tv.symbol === SITE.spx ? SITE.nas : SITE.spx);
  const stacked = () => innerWidth < 600; // téléphone : l'un au-dessus de l'autre

  function restoreCont(cont, ifr) {
    if (ifr && ifr.isConnected) Object.assign(ifr.style, { width: '100%', height: '100%', flex: '', order: '' });
    if (cont) Object.assign(cont.style, { display: '', flexDirection: '', gap: '', background: '', position: cont.dataset.rfPos || '' });
  }
  function removeDual() {
    try { dual.w && dual.w.remove(); } catch {}
    dual.box && dual.box.remove();
    dual.tags && dual.tags.forEach(t => t.remove());
    restoreCont(dual.cont, tv.ifr);
    Object.assign(dual, { w: null, box: null, ready: false, sym: null, res: null, cont: null, tags: null });
  }

  // bascule le ticket (et le graphique principal) de Vest sur un autre marché, sans recharger la page
  // Tradeify : on passe par son menu de marchés (la page suit ?market=…)
  async function switchMarketTF(sym) {
    const name = (markets[sym] && markets[sym].displaySymbol || disp(sym)) + '/USD';
    const btn = $('button[aria-label*="Change market"]');
    if (!btn) throw new Error(T('menu des marchés introuvable', 'market menu not found'));
    btn.click();
    const find = () => [...document.querySelectorAll('.MuiModal-root [role="option"]')].find(o => [...o.querySelectorAll('span')].some(s => s.textContent.trim() === name));
    let opt = await waitFor(find, 1500);
    if (!opt) {
      const q = $('.MuiModal-root input');
      if (q) { setInput(q, name.split('/')[0]); q.focus(); opt = await waitFor(find, 2000); }
    }
    if (!opt) { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); throw new Error(T(name + ' introuvable dans le menu', name + ' not found in the menu')); }
    opt.click();
  }
  function switchMarket(sym) {
    if (!sym || sym === tv.symbol || dual.switching) return;
    dual.switching = sym;
    paintTags();
    if (TF) switchMarketTF(sym).catch(e => { dual.switching = null; paintTags(); toast(T('Bascule impossible : ', 'Could not switch: ') + e.message); });
    else {
      history.pushState(history.state, '', '/trade/' + disp(sym));
      dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
    }
    toast(T(`Ticket ${SITE.name} sur ${disp(sym)}`, `${SITE.name} ticket on ${disp(sym)}`));
    setTimeout(() => { if (dual.switching === sym) { dual.switching = null; paintTags(); } }, 8000);
  }

  // étiquettes sur chaque graphique : « Ticket » sur celui qui est relié au ticket Vest, « Trader ici » sur l'autre
  function makeTags(cont) {
    const mk = () => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'rf-tag';
      b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); if (b.dataset.sym) switchMarket(b.dataset.sym); });
      cont.appendChild(b);
      return b;
    };
    return [mk(), mk()]; // [graphique de Vest, 2e graphique]
  }
  function paintTags() {
    if (!dual.tags || !dual.box) return;
    const [tVest, t2] = dual.tags;
    const vestFirst = +(tv.ifr && tv.ifr.style.order || 0) === 0, col = stacked();
    // au-dessus de l'axe du temps, et de la barre Risk Fixer sur téléphone / tablette si elle recouvre le bas du graphique
    let lift = 34;
    if (MOBILE && panel && panel.style.display !== 'none' && dual.cont) {
      const over = dual.cont.getBoundingClientRect().bottom - panel.getBoundingClientRect().top;
      if (over > 0) lift += over;
    }
    const at = (t, first) => {
      if (col) Object.assign(t.style, { left: '50%', right: 'auto', top: 'auto', bottom: first ? `calc(50% + 34px)` : lift + 'px' });
      else Object.assign(t.style, { left: first ? '25%' : '75%', right: 'auto', top: 'auto', bottom: lift + 'px' });
    };
    at(tVest, vestFirst); at(t2, !vestFirst);
    tVest.textContent = `● ${disp(tv.symbol)} · ticket`; tVest.dataset.sym = ''; tVest.className = 'rf-tag on'; tVest.disabled = true;
    const s2 = dual.sym;
    t2.dataset.sym = s2 || '';
    t2.className = 'rf-tag';
    t2.disabled = !!dual.switching;
    t2.textContent = dual.switching ? T('Bascule…', 'Switching…') : T(`Trader ${disp(s2)} ici`, `Trade ${disp(s2)} here`);
  }

  async function syncDual() {
    const want = !HZ && S.dual && tv.ifr && tv.ifr.isConnected && SITE.isTrade();
    if (!want) { if (dual.box) removeDual(); return; }
    const ifr = tv.ifr, cont = ifr.parentElement;
    if (dual.box && dual.box.parentElement !== cont) removeDual(); // Vest a reconstruit son graphique
    if (dual.switching === tv.symbol) dual.switching = null;

    // quel marché sur le 2e graphique : l'autre indice, ou le marché qu'on vient de quitter
    if (dual.main && tv.symbol !== dual.main) {
      if (tv.symbol === dual.sym || (!dual.sym && PAIR[tv.symbol])) dual.sym = tv.symbol === dual.sym ? dual.main : PAIR[tv.symbol];
    }
    dual.main = tv.symbol;
    if (!dual.sym || dual.sym === tv.symbol) dual.sym = PAIR[tv.symbol] || (tv.symbol === SITE.spx ? SITE.nas : SITE.spx);
    if (!S.dualLeft || (S.dualLeft !== tv.symbol && S.dualLeft !== dual.sym)) { S.dualLeft = PAIR[tv.symbol] ? SITE.nas : tv.symbol; save(); }

    // mise en page (Vest peut la remettre à zéro) : chaque marché garde son côté
    const col = stacked(), vestFirst = tv.symbol === S.dualLeft;
    if (cont.dataset.rfPos == null) cont.dataset.rfPos = cont.style.position || '';
    if (getComputedStyle(cont).position === 'static') cont.style.position = 'relative';
    Object.assign(cont.style, { display: 'flex', flexDirection: col ? 'column' : 'row', gap: '1px', background: '#262c38' });
    Object.assign(ifr.style, { flex: '1 1 0', width: col ? '100%' : '0', height: col ? '0' : '100%', minWidth: '0', minHeight: '0', order: vestFirst ? '0' : '2' });

    if (!dual.box) {
      if (dual.busy) return;
      dual.busy = true;
      try {
        const opts = window[ifr.id];
        if (!opts || !opts.datafeed) throw new Error(T(`données du graphique ${SITE.name} introuvables`, `${SITE.name} chart data not found`));
        const P = Object.fromEntries(new URLSearchParams(ifr.dataset.widgetOptions || ''));
        dual.lib = dual.lib || await import(location.origin + SITE.lib + 'charting_library.esm.js'); // adresse complète : dans l'extension, un chemin seul viserait chrome-extension://
        const box = document.createElement('div');
        box.id = 'rf-chart2';
        box.style.cssText = 'flex:1 1 0;min-width:0;min-height:0;order:1';
        cont.appendChild(box);
        let res = '1'; try { res = tv.chart.resolution(); } catch {}
        let tf = []; try { tf = JSON.parse(P.timeFrames || '[]'); } catch {}
        const sym = dual.sym;
        const w = new dual.lib.widget({
          container: box, library_path: location.origin + SITE.lib, datafeed: opts.datafeed,
          symbol: sym, interval: res, locale: P.locale || 'en', theme: P.theme || 'dark', timezone: P.timezone, autosize: true,
          custom_css_url: P.customCSS, custom_font_family: P.customFontFamily,
          disabled_features: opts.disabledFeatures, enabled_features: opts.enabledFeatures, overrides: opts.overrides,
          studies_overrides: opts.studiesOverrides, custom_formatters: opts.customFormatters, custom_themes: opts.customThemes,
          settings_overrides: opts.settingsOverrides, numeric_formatting: opts.numeric_formatting, loading_screen: opts.loading_screen,
          favorites: opts.favorites, time_frames: tf,
        });
        Object.assign(dual, { w, box, ready: false, res, cont, shown: sym, tags: makeTags(cont) });
        w.onChartReady(() => { if (dual.w === w) dual.ready = true; });
      } catch (e) {
        console.warn('[RiskFixer] 2e graphique', e);
        toast(T('2e graphique impossible : ', 'Could not open the 2nd chart: ') + e.message);
        S.dual = false; save(); paintDual(); removeDual();
      } finally { dual.busy = false; }
      paintTags();
      return;
    }
    if (dual.ready) {
      try {
        const c = dual.w.activeChart();
        // marché choisi à la main dans le 2e graphique (recherche de symbole)
        const cur = cleanSymbol(c.symbol());
        if (cur && cur !== dual.shown && cur !== tv.symbol) { dual.sym = dual.shown = cur; }
        if (dual.shown !== dual.sym) { dual.shown = dual.sym; c.setSymbol(dual.sym); }
        let res = null; try { res = tv.chart.resolution(); } catch {}
        if (res && res !== dual.res) { dual.res = res; c.setResolution(res); }
      } catch {}
    }
    paintTags();
  }
  function paintDual() {
    if (!panel) return;
    for (const b of panel.querySelectorAll('[data-act="dual"]')) b.classList.toggle('on', !!S.dual);
  }
  function toggleDual() {
    if (HZ) return toast(T('Double graphique pas encore disponible sur Horizon', 'Dual chart not available on Horizon yet'));
    S.dual = !S.dual; save(); paintDual();
    toast(S.dual ? T('2 graphiques : touche « Trader … ici » sur celui où tu veux entrer', '2 charts: tap “Trade … here” on the one you want to enter') : T('2e graphique fermé', '2nd chart closed'));
    syncDual();
  }

  let toastT;
  function toast(msg) {
    let t = $('#rf-toast');
    if (!t) { t = document.createElement('div'); t.id = 'rf-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.toggle('rf-m', MOBILE); t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 4500);
  }

  // ---------- Boucle principale ----------
  async function syncChart() {
    const found = findTV();
    if (!found) return;
    let sym = null;
    try { sym = cleanSymbol(found.chart.symbol()); } catch {}
    const changedChart = found.chart !== tv.chart;
    const changedSym = sym !== tv.symbol;
    if (!changedChart && !changedSym) return;

    if (changedSym) removeLineObjects(), (st.entry = st.sl = st.tp = null);
    else if (changedChart) st.slLine = st.tpLine = st.entryLine = null; // nouvelles instances : on redessine les lignes

    Object.assign(tv, found, { symbol: sym });
    if (changedChart) {
      try {
        tv.chart.onDataLoaded().subscribe(null, () => refreshBars());
        tv.chart.onSymbolChanged().subscribe(null, () => syncChart());
        tv.chart.onIntervalChanged().subscribe(null, () => setTimeout(refreshBars, 300));
      } catch {}
    }
    await refreshBars();
    drawLines();
    update();
  }

  async function main() {
    await loadMarkets();
    buildPanel();
    setInterval(syncChart, 1000);
    setInterval(refreshBars, 3000); // nouvelles bougies
    setInterval(update, 300);       // prix en direct
    setInterval(() => MOBILE && place(), 1000);
    setInterval(syncDual, 1000);
    requestAnimationFrame(draw);
    syncChart();
  }

  if (document.body) main(); else addEventListener('DOMContentLoaded', main);
})();

})();
