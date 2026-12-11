/* ==========================================================================
   Gingerbread Village — effects
   · animated snowfall (front canvas)
   · drifting chimney smoke (back canvas, behind the village)
   · subtle pointer parallax
   One shared requestAnimationFrame ticker drives everything (see core.js),
   so the whole scene costs a single rAF loop.
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  var front, back, fctx, bctx, dpr = 1;
  var flakes = [];
  var smoke = [];
  var emitters = [];
  var starsEl;
  var parallax = { x: 0, y: 0 };

  var TAU = Math.PI * 2;

  /* ---------------- snowfall ---------------- */

  function makeFlake(initial) {
    return {
      x: GV.rand(0, GV.STAGE_W),
      y: initial ? GV.rand(-40, GV.STAGE_H) : GV.rand(-60, -10),
      r: GV.rand(0.9, 3.6),
      speed: GV.rand(28, 120),
      sway: GV.rand(12, 42),
      phase: GV.rand(0, TAU),
      freq: GV.rand(0.25, 0.8),
      alpha: GV.rand(0.35, 0.95)
    };
  }

  function buildSnow() {
    var count = GV.reducedMotion ? 70 : 230;
    flakes = [];
    for (var i = 0; i < count; i++) flakes.push(makeFlake(true));
  }

  function drawSnow(dt, now) {
    fctx.clearRect(0, 0, GV.STAGE_W, GV.STAGE_H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.speed * dt;
      f.x += Math.sin(now * 0.001 * f.freq + f.phase) * f.sway * dt;
      if (f.y > GV.STAGE_H + 12) { flakes[i] = makeFlake(false); continue; }
      if (f.x < -20) f.x = GV.STAGE_W + 16;
      else if (f.x > GV.STAGE_W + 20) f.x = -16;

      fctx.beginPath();
      fctx.arc(f.x, f.y, f.r, 0, TAU);
      fctx.fillStyle = 'rgba(255,255,255,' + f.alpha.toFixed(2) + ')';
      fctx.fill();
    }
  }

  /* ---------------- chimney smoke ---------------- */

  function collectEmitters() {
    /* reset parallax so measurements are taken at rest */
    var layers = ['layer-village', 'layer-hills'].map(function (id) { return document.getElementById(id); });
    var saved = layers.map(function (el) { return el ? el.style.transform : ''; });
    layers.forEach(function (el) { if (el) el.style.transform = 'none'; });

    emitters = [];
    var marks = document.querySelectorAll('#layer-village [data-smoke]');
    for (var i = 0; i < marks.length; i++) {
      var p = GV.elToStage(marks[i].getBoundingClientRect());
      emitters.push({ x: p.x, y: p.y, next: Math.random() * 1.2 });
    }

    layers.forEach(function (el, i) { if (el) el.style.transform = saved[i]; });
  }

  function spawnSmoke(e) {
    if (smoke.length > 140) return;
    smoke.push({
      x: e.x + GV.rand(-6, 6),
      y: e.y,
      r: GV.rand(5, 9),
      grow: GV.rand(7, 13),
      vx: GV.rand(-9, 9),
      vy: -GV.rand(16, 30),
      age: 0,
      life: GV.rand(2.6, 4.2),
      alpha: GV.rand(0.12, 0.24)
    });
  }

  function drawSmoke(dt) {
    bctx.clearRect(0, 0, GV.STAGE_W, GV.STAGE_H);

    for (var i = smoke.length - 1; i >= 0; i--) {
      var p = smoke[i];
      p.age += dt;
      if (p.age >= p.life) { smoke.splice(i, 1); continue; }
      p.x += (p.vx + parallax.x * 6) * dt;
      p.y += p.vy * dt;
      var t = p.age / p.life;
      var a = p.alpha * Math.sin(Math.min(1, t * 3.2) * Math.PI * 0.5) * (1 - t);
      bctx.beginPath();
      bctx.arc(p.x, p.y, p.r + p.grow * p.age, 0, TAU);
      bctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')';
      bctx.fill();
    }

    for (var j = 0; j < emitters.length; j++) {
      var e = emitters[j];
      e.next -= dt;
      if (e.next <= 0) {
        spawnSmoke(e);
        e.next = GV.rand(0.55, 1.15);
      }
    }
  }

  /* ---------------- stars ---------------- */

  function buildStars() {
    starsEl = document.getElementById('stars');
    if (!starsEl) return;
    var html = [], i;
    for (i = 0; i < 70; i++) {
      var size = GV.rand(1.2, 3.2).toFixed(1);
      html.push('<span class="star" style="left:' + GV.rand(2, 98).toFixed(2) +
        '%;top:' + GV.rand(10, 52).toFixed(2) +
        '%;width:' + size + 'px;height:' + size + 'px;animation-delay:' +
        GV.rand(0, 3.2).toFixed(2) + 's;opacity:' + GV.rand(0.3, 0.9).toFixed(2) + '"></span>');
    }
    starsEl.innerHTML = html.join('');
  }

  /* ---------------- parallax ---------------- */

  var layers = null;

  function applyParallax(dt) {
    if (!layers) {
      layers = {
        sky: document.getElementById('layer-sky'),
        hills: document.getElementById('layer-hills'),
        village: document.getElementById('layer-village'),
        lights: document.getElementById('layer-lights'),
        fore: document.getElementById('layer-fore'),
        back: document.getElementById('fx-back')
      };
    }
    if (GV.reducedMotion) return;

    var p = GV.pointer;
    /* eased follow so the scene drifts rather than snaps */
    p.x += (p.tx - p.x) * Math.min(1, dt * 2.2);
    p.y += (p.ty - p.y) * Math.min(1, dt * 2.2);

    parallax.x = p.x;
    parallax.y = p.y;

    function shift(el, kx, ky) {
      if (!el) return;
      el.style.transform = 'translate3d(' + (p.x * kx).toFixed(2) + 'px,' + (p.y * ky).toFixed(2) + 'px,0)';
    }
    shift(layers.sky, 10, 5);
    shift(layers.hills, 16, 8);
    shift(layers.village, 6, 3);
    shift(layers.back, 6, 3);      /* keeps smoke locked to the chimneys */
    shift(layers.lights, 9, 4);
    shift(layers.fore, -18, -7);
  }

  /* ---------------- boot ---------------- */

  GV.Effects = {
    init: function () {
      front = document.getElementById('fx-front');
      back = document.getElementById('fx-back');
      fctx = front.getContext('2d');
      bctx = back.getContext('2d');

      buildStars();
      buildSnow();
      GV.Effects.onResize();

      GV.onTick(function (dt, now) {
        applyParallax(dt);
        drawSnow(dt, now);
        drawSmoke(dt);
      });
    },

    onResize: function () {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      [front, back].forEach(function (c) {
        if (!c) return;
        c.width = Math.round(GV.STAGE_W * dpr);
        c.height = Math.round(GV.STAGE_H * dpr);
        c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      });
    },

    /** Called by main.js once the village DOM exists. */
    measure: function () {
      collectEmitters();
    }
  };
})();
