/* =========================================================================
   motion.js — scroll storytelling engine
   - text split + staggered reveal (words / chars)
   - element reveals (up / left / right / scale / clip) with stagger
   - true parallax (rAF, transform/opacity only -> 60fps)
   - nav active-section sync, scrolled state, progress bar
   - mobile menu, smooth anchor scroll, direction switcher
   ========================================================================= */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. SPLIT TEXT (words / chars) ---------- */
  function splitText() {
    document.querySelectorAll("[data-split]").forEach(function (el) {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "1";
      el.classList.add("split");
      var mode = el.dataset.split; // "word" | "char"
      var step = parseFloat(el.dataset.step || (mode === "char" ? 0.018 : 0.05));
      var base = parseFloat(el.dataset.base || 0);
      // walk text nodes only so inline tags (.accent) survive
      var idx = 0;
      var walk = function (node) {
        var kids = Array.prototype.slice.call(node.childNodes);
        kids.forEach(function (n) {
          if (n.nodeType === 3) {
            var text = n.nodeValue;
            var frag = document.createDocumentFragment();
            if (mode === "char") {
              text.split(/(\s+)/).forEach(function (tok) {
                if (tok === "") return;
                if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
                var wordWrap = document.createElement("span");
                wordWrap.className = "char-word";
                tok.split("").forEach(function (c) {
                  var s = document.createElement("span");
                  s.className = "char";
                  s.textContent = c;
                  s.style.setProperty("--d", (base + idx * step).toFixed(3) + "s");
                  idx++;
                  wordWrap.appendChild(s);
                });
                frag.appendChild(wordWrap);
              });
            } else {
              // each token = word + its trailing space, kept by white-space:pre
              // (baking the space inside the span avoids fragile inter-inline-block
              //  whitespace collapsing, which dropped spaces between words)
              var leading = text.match(/^\s+/);
              if (leading) frag.appendChild(document.createTextNode(leading[0]));
              var tokens = text.match(/\S+\s*/g) || [];
              tokens.forEach(function (w) {
                var s = document.createElement("span");
                s.className = "word";
                s.textContent = w;
                s.style.setProperty("--d", (base + idx * step).toFixed(3) + "s");
                idx++;
                frag.appendChild(s);
              });
            }
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) {
            // keep element (e.g. <span class="accent">) but split its inside
            n.classList.add(mode === "char" ? "char-wrap" : "word-wrap");
            walk(n);
          }
        });
      };
      walk(el);
    });
  }
  window.__resplit = splitText;

  /* ---------- 1b. (videos are now launched on demand — no lazy autoplay) ---------- */
  function setupLazyVideos() {}

  /* ---------- 2. REVEAL on scroll (incl. split parents & stagger) ---------- */
  function setupReveals() {
    // auto-stagger: assign incremental --d to direct children of [data-stagger]
    document.querySelectorAll("[data-stagger]").forEach(function (parent) {
      var step = parseFloat(parent.dataset.stagger) || 0.12;
      Array.prototype.forEach.call(parent.children, function (child, i) {
        if (child.hasAttribute("data-reveal")) {
          child.style.setProperty("--d", (i * step).toFixed(3) + "s");
        }
      });
    });

    if (reduce) {
      document.querySelectorAll("[data-reveal], .split").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
      // NOTE: threshold must be 0, not a ratio. A clip-path reveal starts at
      // clip-path: inset(0 0 0 100%), which the browser reports as
      // intersectionRatio 0 — so any ratio gate (e.g. 0.12) is never met and
      // the figure stays hidden forever. threshold 0 fires on first entry
      // (isIntersecting true at ratio 0), which works for clip + all others.
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });

    document.querySelectorAll("[data-reveal], .split").forEach(function (el) { io.observe(el); });
  }

  /* ---------- 3. PARALLAX ---------- */
  var parItems = [];
  function collectParallax() {
    parItems = Array.prototype.map.call(document.querySelectorAll("[data-parallax]"), function (el) {
      return { el: el, speed: parseFloat(el.dataset.parallax) || 0.12 };
    });
  }
  var vh = window.innerHeight;
  function parallaxFrame() {
    if (reduce) return;
    var mul = window.__motionMul || 1;
    var center = vh / 2;
    for (var i = 0; i < parItems.length; i++) {
      var it = parItems[i];
      var r = it.el.getBoundingClientRect();
      var elCenter = r.top + r.height / 2;
      var delta = (elCenter - center);
      it.el.style.transform = "translate3d(0," + (-delta * it.speed * mul).toFixed(1) + "px,0)";
    }
  }

  /* ---------- 4. NAV: active section, scrolled, progress ---------- */
  var nav = document.querySelector(".nav");
  var progress = document.querySelector(".progress");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[data-link]"));
  var sections = links.map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); }).filter(Boolean);

  function navFrame() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - vh;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    // active section = the last one whose top passed mid-viewport
    var activeId = null, line = y + vh * 0.4;
    sections.forEach(function (s) { if (s.offsetTop <= line) activeId = s.id; });
    links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + activeId); });
  }

  /* ---------- 4b. ZIGZAG CUES: draw the path as you scroll down ---------- */
  var cueItems = [];
  function collectCues() {
    cueItems = Array.prototype.map.call(document.querySelectorAll(".scroll-cue"), function (a) {
      var path = a.querySelector(".zig-path");
      var len = path ? path.getTotalLength() : 0;
      if (path) {
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = reduce ? 0 : len;
      }
      return { a: a, path: path, len: len, chev: a.querySelector(".chev"), label: a.querySelector(".cue-label") };
    });
  }
  function cueFrame() {
    if (reduce) return;
    for (var i = 0; i < cueItems.length; i++) {
      var c = cueItems[i];
      if (!c.path) continue;
      var r = c.a.getBoundingClientRect();
      // reveal as the cue rises from the bottom of the viewport toward 45% height
      var p = (vh - r.top) / (vh * 0.55);
      p = p < 0 ? 0 : (p > 1 ? 1 : p);
      c.path.style.strokeDashoffset = (c.len * (1 - p)).toFixed(1);
      var o = (0.12 + 0.88 * p).toFixed(2);
      if (c.chev) c.chev.style.opacity = o;
      if (c.label) c.label.style.opacity = o;
    }
  }

  /* ---------- rAF loop ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      parallaxFrame();
      navFrame();
      cueFrame();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { vh = window.innerHeight; onScroll(); });

  /* ---------- 5. MOBILE MENU ---------- */
  var burger = document.querySelector(".hamburger");
  if (burger) {
    burger.addEventListener("click", function () { document.body.classList.toggle("menu-open"); });
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      a.addEventListener("click", function () { document.body.classList.remove("menu-open"); });
    });
  }

  /* ---------- INIT ---------- */
  function init() {
    splitText();
    setupLazyVideos();
    collectParallax();
    collectCues();
    requestAnimationFrame(function () {
      document.body.classList.add("ready");
      setupReveals();
      onScroll();
      // hero reveals fire on load
      requestAnimationFrame(function () {
        document.querySelectorAll(".hero [data-reveal], .hero .split").forEach(function (el) { el.classList.add("is-in"); });
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
