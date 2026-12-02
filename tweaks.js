/* =========================================================================
   tweaks.js — vanilla Tweaks panel for the Joris Dumas portfolio
   Three expressive directions that reshape the whole feel:
     · Energy   — how far the motion throws (reveal distance, blur, parallax)
     · Type     — the headline voice (serif editorial / modern grotesk / display serif)
     · Mood     — the colour world every chapter lives in
   Owns the host protocol (__edit_mode_available / __activate_edit_mode /
   __deactivate_edit_mode / __edit_mode_set_keys / __edit_mode_dismissed).
   ========================================================================= */
(function () {
  "use strict";

  var LS_KEY = "jd-tweaks";
  var MOTION = { calm: 0.4, balanced: 1, bold: 1.85 };

  var defaults = window.TWEAK_DEFAULTS || { feel: "balanced", typeface: "editorial", mood: "cool" };
  var state = Object.assign({}, defaults);
  try { Object.assign(state, JSON.parse(localStorage.getItem(LS_KEY) || "{}")); } catch (e) {}

  /* ---------- apply to the document ---------- */
  function apply() {
    var r = document.documentElement;
    r.setAttribute("data-feel", state.feel);
    r.setAttribute("data-typeface", state.typeface);
    r.setAttribute("data-mood", state.mood);
    window.__motionMul = MOTION[state.feel] != null ? MOTION[state.feel] : 1;
  }
  apply();

  /* ---------- config ---------- */
  var SECTIONS = [
    { key: "feel", label: "Energy", hint: "How hard the motion hits",
      options: [["calm", "Calm"], ["balanced", "Balanced"], ["bold", "Bold"]] },
    { key: "typeface", label: "Type voice", hint: "The headline character",
      options: [["editorial", "Editorial"], ["modern", "Modern"], ["bold-serif", "Display"]] },
    { key: "mood", label: "Mood", hint: "The colour world",
      options: [["cool", "Cool"], ["sand", "Sand"], ["midnight", "Midnight"]] }
  ];

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".tw-panel{position:fixed;right:22px;bottom:22px;z-index:200;width:288px;",
    "font-family:var(--font-body,system-ui,sans-serif);color:#0B0E15;",
    "background:rgba(255,255,255,0.86);backdrop-filter:blur(20px) saturate(1.4);",
    "-webkit-backdrop-filter:blur(20px) saturate(1.4);border:1px solid rgba(11,14,21,0.12);",
    "border-radius:18px;box-shadow:0 24px 60px -20px rgba(11,14,21,0.45);",
    "padding:16px 16px 18px;display:none;}",
    ".tw-panel.tw-open{display:block;animation:tw-in .32s cubic-bezier(.2,.8,.2,1);}",
    "@keyframes tw-in{from{opacity:0;transform:translateY(10px) scale(.98);}to{opacity:1;transform:none;}}",
    ".tw-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}",
    ".tw-title{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#0B0E15;}",
    ".tw-x{width:26px;height:26px;border-radius:50%;border:1px solid rgba(11,14,21,0.14);",
    "display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1;color:#0B0E15;",
    "cursor:pointer;background:none;transition:background .2s,border-color .2s;}",
    ".tw-x:hover{background:rgba(11,14,21,0.06);}",
    ".tw-sec{margin-top:14px;}",
    ".tw-label{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px;}",
    ".tw-label b{font-size:12.5px;font-weight:700;color:#0B0E15;letter-spacing:.01em;}",
    ".tw-label span{font-size:10.5px;color:#7a8294;letter-spacing:.02em;}",
    ".tw-seg{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:4px;",
    "background:rgba(11,14,21,0.06);border-radius:11px;padding:4px;}",
    ".tw-seg button{appearance:none;border:none;background:none;cursor:pointer;",
    "font:inherit;font-size:12px;font-weight:600;letter-spacing:.01em;color:#586073;",
    "padding:8px 6px;border-radius:8px;transition:background .22s,color .22s,box-shadow .22s;white-space:nowrap;}",
    ".tw-seg button:hover{color:#0B0E15;}",
    ".tw-seg button[aria-pressed=true]{background:#fff;color:#12E09B;",
    "box-shadow:0 2px 8px -2px rgba(11,14,21,0.25);}",
    "@media (max-width:560px){.tw-panel{right:12px;left:12px;bottom:12px;width:auto;}}"
  ].join("");
  document.head.appendChild(css);

  /* ---------- build panel ---------- */
  var panel = document.createElement("div");
  panel.className = "tw-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Tweaks");

  var head = document.createElement("div");
  head.className = "tw-head";
  var title = document.createElement("span");
  title.className = "tw-title";
  title.textContent = "Tweaks";
  var x = document.createElement("button");
  x.className = "tw-x";
  x.setAttribute("aria-label", "Close tweaks");
  x.innerHTML = "&times;";
  head.appendChild(title); head.appendChild(x);
  panel.appendChild(head);

  SECTIONS.forEach(function (sec) {
    var wrap = document.createElement("div");
    wrap.className = "tw-sec";
    var lab = document.createElement("div");
    lab.className = "tw-label";
    lab.innerHTML = "<b>" + sec.label + "</b><span>" + sec.hint + "</span>";
    wrap.appendChild(lab);
    var seg = document.createElement("div");
    seg.className = "tw-seg";
    sec.options.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = opt[1];
      b.setAttribute("aria-pressed", state[sec.key] === opt[0] ? "true" : "false");
      b.addEventListener("click", function () {
        setTweak(sec.key, opt[0]);
        Array.prototype.forEach.call(seg.children, function (c, i) {
          c.setAttribute("aria-pressed", sec.options[i][0] === opt[0] ? "true" : "false");
        });
      });
      seg.appendChild(b);
    });
    wrap.appendChild(seg);
    panel.appendChild(wrap);
  });

  document.body.appendChild(panel);

  /* ---------- state + persistence ---------- */
  function setTweak(key, val) {
    state[key] = val;
    apply();
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
    var edits = {}; edits[key] = val;
    try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits: edits }, "*"); } catch (e) {}
  }

  /* ---------- host protocol ---------- */
  function open() { panel.classList.add("tw-open"); }
  function close() { panel.classList.remove("tw-open"); }
  x.addEventListener("click", function () {
    close();
    try { window.parent.postMessage({ type: "__edit_mode_dismissed" }, "*"); } catch (e) {}
  });
  window.addEventListener("message", function (e) {
    var t = e && e.data && e.data.type;
    if (t === "__activate_edit_mode") open();
    else if (t === "__deactivate_edit_mode") close();
  });
  try { window.parent.postMessage({ type: "__edit_mode_available" }, "*"); } catch (e) {}
})();
