/* ==========================================================================
   Gingerbread Village — layout
   A single data-driven placement table. Add / move / re-scale anything by
   editing VILLAGE below; nothing else has to change.
   Coordinates are design-stage pixels (1440 × 810):
     x      – centre of the item
     baseY  – the ground line the item stands on (its bottom edge)
     scale  – uniform art scale
   Depth is handled automatically: items with a larger baseY draw in front.
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  var VILLAGE = {
    houses: [
      /* back row — small, far away */
      { kind: 'tower',    x: 225,  baseY: 626, scale: 0.62 },
      { kind: 'cottage',  x: 520,  baseY: 618, scale: 0.66 },
      { kind: 'candyHut', x: 1015, baseY: 614, scale: 0.62 },

      /* front row — the main street */
      { kind: 'manor',    x: 335,  baseY: 714, scale: 0.86 },
      { kind: 'bakery',   x: 735,  baseY: 726, scale: 0.90 },
      { kind: 'chalet',   x: 1145, baseY: 718, scale: 0.82 }
    ],

    props: [
      /* snowman greeting the street */
      { kind: 'snowman', x: 118,  baseY: 764, scale: 1.00 },

      /* lollipop trees */
      { kind: 'lollipop', x: 88,   baseY: 652, scale: 0.80 },
      { kind: 'lollipop', x: 646,  baseY: 640, scale: 0.70 },
      { kind: 'lollipop', x: 886,  baseY: 644, scale: 0.72 },
      { kind: 'lollipop', x: 1338, baseY: 672, scale: 0.88 },
      { kind: 'lollipop', x: 470,  baseY: 606, scale: 0.55 },

      /* candy canes */
      { kind: 'candyCane', x: 172,  baseY: 704, scale: 0.90 },
      { kind: 'candyCane', x: 476,  baseY: 676, scale: 0.78 },
      { kind: 'candyCane', x: 588,  baseY: 712, scale: 0.88 },
      { kind: 'candyCane', x: 932,  baseY: 704, scale: 0.92 },
      { kind: 'candyCane', x: 1272, baseY: 748, scale: 1.00 },
      { kind: 'candyCane', x: 1396, baseY: 706, scale: 0.92 },

      /* gumdrops */
      { kind: 'gumdrop', x: 250,  baseY: 744, scale: 1.15, color: '#d64234', colorDark: '#ad2c22' },
      { kind: 'gumdrop', x: 276,  baseY: 750, scale: 0.90, color: '#ffcf6e', colorDark: '#d9a441' },
      { kind: 'gumdrop', x: 418,  baseY: 752, scale: 1.10, color: '#7a4b95', colorDark: '#5c3572' },
      { kind: 'gumdrop', x: 560,  baseY: 746, scale: 0.95, color: '#67c9bb', colorDark: '#3f9c90' },
      { kind: 'gumdrop', x: 812,  baseY: 752, scale: 1.05, color: '#d64234', colorDark: '#ad2c22' },
      { kind: 'gumdrop', x: 862,  baseY: 758, scale: 0.85, color: '#2f9c5c', colorDark: '#1e6c3c' },
      { kind: 'gumdrop', x: 1052, baseY: 750, scale: 1.10, color: '#ffcf6e', colorDark: '#d9a441' },
      { kind: 'gumdrop', x: 1214, baseY: 754, scale: 1.00, color: '#7a4b95', colorDark: '#5c3572' },
      { kind: 'gumdrop', x: 332,  baseY: 652, scale: 0.85, color: '#d64234', colorDark: '#ad2c22' },
      { kind: 'gumdrop', x: 1122, baseY: 650, scale: 0.85, color: '#67c9bb', colorDark: '#3f9c90' },
      { kind: 'gumdrop', x: 760,  baseY: 646, scale: 0.80, color: '#2f9c5c', colorDark: '#1e6c3c' },

      /* gifts by the bakery door */
      { kind: 'gift', x: 690, baseY: 764, scale: 1.05 },
      { kind: 'gift', x: 742, baseY: 770, scale: 0.85 },
      { kind: 'gift', x: 262, baseY: 772, scale: 0.95 },

      /* candy poles + fence */
      { kind: 'pole',  x: 52,   baseY: 690, scale: 1.05 },
      { kind: 'pole',  x: 1410, baseY: 702, scale: 1.05 },
      { kind: 'fence', x: 1216, baseY: 790, scale: 0.92 },
      { kind: 'fence', x: 268,  baseY: 800, scale: 0.80 },

      /* foreground snow drifts (drawn last, in their own layer) */
      { kind: 'drift', x: 170,  baseY: 812, scale: 1.35, fore: true },
      { kind: 'drift', x: 720,  baseY: 820, scale: 1.55, fore: true },
      { kind: 'drift', x: 1258, baseY: 812, scale: 1.35, fore: true }
    ],

    lights: [
      /* strands of twinkling lights, hung between rooftops and across the sky */
      { x1: 196, y1: 428, x2: 735, y2: 466, sag: 96, count: 16 },
      { x1: 735, y1: 466, x2: 1152, y2: 502, sag: 92, count: 16 },
      { x1: 56,  y1: 318, x2: 1388, y2: 342, sag: 118, count: 26 }
    ]
  };

  var LIGHT_COLORS = ['#ffd166', '#ef476f', '#06d6a0', '#ffd166', '#8ecae6', '#ef476f', '#ffb703'];

  /* ---------------- builders ---------------- */

  /** Position an art item: absolute placement + depth-sorted z-index. */
  function place(kind, item, layer) {
    var wrap = document.createElement('div');
    wrap.className = 'v-item v-item--' + kind;
    wrap.innerHTML = GV.Art.make(kind, item);
    wrap.style.transform =
      'translate(' + (item.x - 0) + 'px, ' + item.baseY + 'px) translate(-50%, -100%) scale(' + item.scale + ')';
    wrap.style.zIndex = String(Math.round(item.baseY));
    layer.appendChild(wrap);
    return wrap;
  }

  /** Quadratic bezier sample — used to hang bulbs on the wire. */
  function bezierPoint(p0, cp, p1, t) {
    var mt = 1 - t;
    return {
      x: mt * mt * p0.x + 2 * mt * t * cp.x + t * t * p1.x,
      y: mt * mt * p0.y + 2 * mt * t * cp.y + t * t * p1.y
    };
  }

  function buildLights(layer) {
    var parts = ['<svg viewBox="0 0 1440 810" preserveAspectRatio="none">'], bulb = 0;
    VILLAGE.lights.forEach(function (s) {
      var p0 = { x: s.x1, y: s.y1 }, p1 = { x: s.x2, y: s.y2 };
      var cp = { x: (s.x1 + s.x2) / 2, y: (s.y1 + s.y2) / 2 + s.sag * 2 };
      parts.push('<path class="light-wire" d="M' + p0.x + ' ' + p0.y + ' Q' + cp.x + ' ' + cp.y + ' ' + p1.x + ' ' + p1.y + '"/>');
      for (var i = 0; i < s.count; i++) {
        var t = (i + 0.5) / s.count;
        var pt = bezierPoint(p0, cp, p1, t);
        var color = LIGHT_COLORS[bulb++ % LIGHT_COLORS.length];
        parts.push(
          '<g class="light-dot" style="color:' + color + ';animation-delay:' + (bulb * 0.17 % 1.9).toFixed(2) + 's">' +
          '<line x1="' + pt.x.toFixed(1) + '" y1="' + pt.y.toFixed(1) + '" x2="' + pt.x.toFixed(1) + '" y2="' + (pt.y + 8).toFixed(1) + '" stroke="rgba(40,28,18,.7)" stroke-width="2.5"/>' +
          '<circle cx="' + pt.x.toFixed(1) + '" cy="' + (pt.y + 13).toFixed(1) + '" r="6.2" fill="' + color + '"/>' +
          '</g>');
      }
    });
    parts.push('</svg>');
    layer.innerHTML = parts.join('');
  }

  /** Build the whole village into the stage layers. */
  GV.buildVillage = function () {
    var village = document.getElementById('layer-village');
    var fore = document.getElementById('layer-fore');
    var lights = document.getElementById('layer-lights');
    if (!village || !fore) return;

    village.innerHTML = '';
    fore.innerHTML = '';

    VILLAGE.houses.forEach(function (item) { place(item.kind, item, village); });
    VILLAGE.props.forEach(function (item) {
      place(item.kind, item, item.fore ? fore : village);
    });

    buildLights(lights);

    /* stagger the window-glow breathing so it feels hand-lit */
    var glows = village.querySelectorAll('.win, .win-halo');
    for (var i = 0; i < glows.length; i++) {
      glows[i].style.animationDelay = ((i * 0.63) % 4.2).toFixed(2) + 's';
    }
  };

  GV.VILLAGE = VILLAGE;
})();
