/* ==========================================================================
   Gingerbread Village — core
   Shared ticker, stage scaling, coordinate mapping and small helpers.
   Everything lives on the window.GV namespace (classic scripts so the page
   runs straight from file:// with no server and no build step).
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  /** Fixed design stage size. Everything is laid out in these coordinates
   *  and the whole stage is uniformly scaled to fit the viewport. */
  GV.STAGE_W = 1440;
  GV.STAGE_H = 810;

  /* ---------------- helpers ---------------- */

  GV.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  GV.lerp = function (a, b, t) { return a + (b - a) * t; };
  GV.rand = function (a, b) { return a + Math.random() * (b - a); };
  GV.randInt = function (a, b) { return Math.floor(GV.rand(a, b + 1)); };
  GV.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  /* ---------------- ticker ---------------- */

  var tickFns = [];
  var last = performance.now();

  /** Register a per-frame callback fn(dtSeconds, nowMs). Returns an unregister fn. */
  GV.onTick = function (fn) {
    tickFns.push(fn);
    return function () {
      var i = tickFns.indexOf(fn);
      if (i >= 0) tickFns.splice(i, 1);
    };
  };

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);   // clamp long tab-switch gaps
    last = now;
    for (var i = 0; i < tickFns.length; i++) tickFns[i](dt, now);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* ---------------- stage scaling ---------------- */

  var wrap = document.getElementById('stage-wrap');
  var stage = document.getElementById('stage');
  var scale = 1;

  function fit() {
    if (!wrap || !stage) return;
    var r = wrap.getBoundingClientRect();
    if (!r.width || !r.height) return;

    /* Cover-fit the stage (fills the window, crops the sky top / side edges)
       so the scene is always full-bleed. Falls back to contain-fit when the
       window is extremely wide and short. The stage is bottom-anchored so the
       street — and the game — always stay visible. */
    var cover = Math.max(r.width / GV.STAGE_W, r.height / GV.STAGE_H);
    var contain = Math.min(r.width / GV.STAGE_W, r.height / GV.STAGE_H);
    scale = cover;
    var crop = GV.STAGE_H * scale - r.height;
    if (crop > GV.STAGE_H * scale * 0.32) scale = contain;

    var w = GV.STAGE_W * scale, h = GV.STAGE_H * scale;
    stage.style.left = ((r.width - w) / 2).toFixed(1) + 'px';
    stage.style.top = (r.height - h).toFixed(1) + 'px';
    stage.style.transform = 'scale(' + scale.toFixed(4) + ')';

    if (GV.Effects && GV.Effects.onResize) GV.Effects.onResize();
    if (GV.Game && GV.Game.onResize) GV.Game.onResize();
  }

  GV.fitStage = fit;
  GV.stageScale = function () { return scale; };

  /** Map client (mouse/touch) coordinates to stage coordinates. */
  GV.toStage = function (clientX, clientY) {
    var r = stage.getBoundingClientRect();
    return {
      x: (clientX - r.left) / scale,
      y: (clientY - r.top) / scale
    };
  };

  /** Map an element's client rect centre to stage coordinates. */
  GV.elToStage = function (rect) {
    var r = stage.getBoundingClientRect();
    return {
      x: ((rect.left + rect.right) / 2 - r.left) / scale,
      y: ((rect.top + rect.bottom) / 2 - r.top) / scale
    };
  };

  window.addEventListener('resize', fit);

  /* ---------------- pointer parallax input ---------------- */

  var pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  window.addEventListener('pointermove', function (e) {
    pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;   // -1 … 1
    pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  GV.pointer = pointer;

  GV.reducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
})();
