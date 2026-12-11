/* ==========================================================================
   Gingerbread Village — art
   All artwork is code-generated SVG. No image files, ever.
   Every factory returns an <svg> markup string and is reusable via GV.Art.make().
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  /* ---------------- palette ---------------- */

  var P = {
    dough: '#b5713a', doughDark: '#8a5326', doughLight: '#cf8f57', doughDeep: '#6b3f1e',
    icing: '#fffaf3', snow: '#f6fbff', snowShade: '#d7e6f7',
    red: '#d64234', redDark: '#ad2c22', redLight: '#e8664f',
    green: '#2f9c5c', greenDark: '#227a46', greenLight: '#4fbf78',
    gold: '#ffcf6e', glow: '#ffe1a3', plum: '#7a4b95', mint: '#67c9bb',
    wood: '#8a5a35', woodDark: '#6b4226', cocoa: '#5b3620',
    cream: '#f2e0c5', carrot: '#e8842c', coal: '#2c1a0e'
  };

  /* ---------------- tiny svg helpers ---------------- */

  var uidN = 0;
  function uid(prefix) { return prefix + '-' + (++uidN); }

  function svgOpen(vbW, vbH, cls, label) {
    return '<svg class="art ' + cls + '" viewBox="0 0 ' + vbW + ' ' + vbH +
      '" width="' + vbW + '" height="' + vbH + '" role="img" aria-label="' + label + '">';
  }

  /** Diagonal candy-stripe <pattern> (used for poles, awnings, roofs). */
  function stripePattern(id, colorA, colorB, angle, size) {
    size = size || 18;
    return '<pattern id="' + id + '" width="' + size + '" height="' + size +
      '" patternUnits="userSpaceOnUse" patternTransform="rotate(' + (angle || 45) + ')">' +
      '<rect width="' + size + '" height="' + size + '" fill="' + colorA + '"/>' +
      '<rect width="' + (size / 2) + '" height="' + size + '" fill="' + colorB + '"/>' +
      '</pattern>';
  }

  function shadow(cx, cy, rx) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + (rx * 0.11).toFixed(1) +
      '" fill="#b7c9e6" opacity=".5"/>';
  }

  /** Arched window with warm glow, icing frame and cross bars. */
  function archWindow(cx, topY, w, h) {
    var x = cx - w / 2, r = w / 2;
    var d = 'M' + x + ' ' + (topY + h) + ' v-' + (h - r) + ' a' + r + ' ' + r + ' 0 0 1 ' + w + ' 0 v' + (h - r) + ' z';
    return '<g class="window">' +
      '<path class="win-halo" d="' + d + '" fill="' + P.gold + '" opacity=".28" transform="translate(' + cx + ',' + (topY + h / 2) + ') scale(1.28) translate(' + (-cx) + ',' + (-(topY + h / 2)) + ')"/>' +
      '<path class="win" d="' + d + '" fill="' + P.glow + '"/>' +
      '<path d="' + d + '" fill="none" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M' + cx + ' ' + (topY + r * 0.4) + ' v' + (h - r * 0.4 - 2) + ' M' + x + ' ' + (topY + r + 8) + ' h' + w + '" stroke="' + P.doughDark + '" stroke-width="3" opacity=".55"/>' +
      '</g>';
  }

  /** Square window with icing frame and a flower/gumdrop box. */
  function squareWindow(cx, cy, w, h) {
    var x = cx - w / 2, y = cy - h / 2;
    return '<g class="window">' +
      '<rect class="win" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + P.glow + '"/>' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="none" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M' + cx + ' ' + y + ' v' + h + ' M' + x + ' ' + cy + ' h' + w + '" stroke="' + P.doughDark + '" stroke-width="3" opacity=".5"/>' +
      '</g>';
  }

  /** Door with icing trim + optional wreath. */
  function door(cx, baseY, w, h, wreath) {
    var x = cx - w / 2, top = baseY - h, r = w / 2;
    var d = 'M' + x + ' ' + baseY + ' v-' + (h - r) + ' a' + r + ' ' + r + ' 0 0 1 ' + w + ' 0 v' + (h - r) + ' z';
    var out = '<path d="' + d + '" fill="' + P.red + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<circle cx="' + (cx + w / 2 - 9) + '" cy="' + (baseY - h / 2) + '" r="4.5" fill="' + P.gold + '"/>' +
      '<rect x="' + (x - 7) + '" y="' + (baseY - 2) + '" width="' + (w + 14) + '" height="9" rx="4" fill="' + P.icing + '"/>';
    if (wreath) {
      out += '<circle cx="' + cx + '" cy="' + (top + h * 0.42) + '" r="13" fill="none" stroke="' + P.green + '" stroke-width="7"/>' +
        '<circle cx="' + (cx - 7) + '" cy="' + (top + h * 0.42 - 8) + '" r="3" fill="' + P.red + '"/>' +
        '<circle cx="' + (cx + 8) + '" cy="' + (top + h * 0.42 + 4) + '" r="3" fill="' + P.red + '"/>' +
        '<circle cx="' + cx + '" cy="' + (top + h * 0.42 + 11) + '" r="2.5" fill="' + P.gold + '"/>';
    }
    return out;
  }

  /** Chimney with a snow cap and an invisible marker the smoke system reads. */
  function chimney(x, y, w, h) {
    return '<g class="chimney">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="' + P.doughDark + '"/>' +
      '<rect x="' + (x - 6) + '" y="' + (y - 9) + '" width="' + (w + 12) + '" height="17" rx="8" fill="' + P.snow + '"/>' +
      '<rect data-smoke x="' + (x + w / 2 - 8) + '" y="' + (y - 26) + '" width="16" height="14" fill="none"/>' +
      '</g>';
  }

  /** Row of icing scallops (the classic gingerbread trim). */
  function scallops(x, y, width, count, depth, color) {
    var step = width / count, d = 'M' + x + ' ' + y, i;
    for (i = 0; i < count; i++) d += ' q' + (step / 2) + ' ' + depth + ' ' + step + ' 0';
    return '<path d="' + d + '" fill="none" stroke="' + (color || P.icing) + '" stroke-width="7" stroke-linecap="round"/>';
  }

  function gumdropMini(cx, baseY, s, color) {
    var w = 22 * s, h = 18 * s;
    return '<path d="M' + (cx - w / 2) + ' ' + baseY + ' C' + (cx - w / 2) + ' ' + (baseY - h * 1.4) + ' ' +
      (cx - w * 0.28) + ' ' + (baseY - h * 1.6) + ' ' + cx + ' ' + (baseY - h * 1.6) +
      ' C' + (cx + w * 0.28) + ' ' + (baseY - h * 1.6) + ' ' + (cx + w / 2) + ' ' + (baseY - h * 1.4) + ' ' +
      (cx + w / 2) + ' ' + baseY + ' Z" fill="' + color + '" stroke="rgba(0,0,0,.18)" stroke-width="2"/>' +
      '<circle cx="' + (cx - w * 0.18) + '" cy="' + (baseY - h * 1.05) + '" r="' + (2.4 * s) + '" fill="#fff" opacity=".55"/>';
  }

  function candyCaneMini(x, baseY, s) {
    return '<g transform="translate(' + x + ',' + baseY + ') scale(' + s + ')">' +
      '<path d="M0 0 V-52 A14 14 0 0 1 28 -52 V-42" fill="none" stroke="' + P.icing + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M0 0 V-52 A14 14 0 0 1 28 -52 V-42" fill="none" stroke="' + P.red + '" stroke-width="11" stroke-dasharray="6 11" stroke-linecap="round"/>' +
      '</g>';
  }

  /* ==========================================================================
     HOUSES
     ========================================================================== */

  var Art = {};

  /* ---- 1 · Classic cottage ------------------------------------------- */
  Art.cottage = function () {
    return svgOpen(240, 292, 'house house--cottage', 'Gingerbread cottage') +
      shadow(120, 280, 108) +
      /* body */
      '<rect x="28" y="134" width="184" height="142" rx="12" fill="' + P.dough + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      /* roof */
      '<path d="M10 150 L120 46 L230 150 Z" fill="' + P.doughDark + '" stroke="' + P.doughDeep + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M16 147 L120 50 L224 147" fill="none" stroke="' + P.snow + '" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>' +
      scallops(22, 152, 196, 8, 16) +
      /* chimney */
      chimney(176, 58, 28, 56) +
      /* windows + door */
      archWindow(72, 176, 38, 58) +
      archWindow(170, 176, 38, 58) +
      door(120, 276, 40, 62, true) +
      /* sweets */
      candyCaneMini(166, 276, .82) +
      gumdropMini(46, 276, 1, P.green) +
      gumdropMini(72, 278, .85, P.gold) +
      gumdropMini(198, 276, 1, P.plum) +
      '</svg>';
  };

  /* ---- 2 · Two-storey manor ------------------------------------------ */
  Art.manor = function () {
    var stripe = uid('stripe');
    return svgOpen(300, 302, 'house house--manor', 'Candy cane manor') +
      '<defs>' + stripePattern(stripe, P.red, P.icing, 60, 16) + '</defs>' +
      shadow(150, 292, 142) +
      /* lower + upper storeys */
      '<rect x="30" y="172" width="240" height="116" rx="10" fill="' + P.doughLight + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      '<rect x="56" y="104" width="188" height="74" rx="8" fill="' + P.dough + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      /* roof */
      '<path d="M18 118 L150 30 L282 118 Z" fill="' + P.greenDark + '" stroke="#1b6139" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M24 115 L150 33 L276 115" fill="none" stroke="' + P.snow + '" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>' +
      scallops(26, 121, 248, 10, 15) +
      /* candy-cane columns */
      '<rect x="34" y="176" width="16" height="112" rx="7" fill="url(#' + stripe + ')"/>' +
      '<rect x="250" y="176" width="16" height="112" rx="7" fill="url(#' + stripe + ')"/>' +
      /* upper windows */
      archWindow(106, 126, 36, 52) +
      archWindow(194, 126, 36, 52) +
      /* lower windows with gumdrop boxes */
      squareWindow(78, 214, 44, 40) +
      squareWindow(222, 214, 44, 40) +
      '<rect x="52" y="236" width="52" height="12" rx="5" fill="' + P.doughDark + '"/>' +
      '<rect x="196" y="236" width="52" height="12" rx="5" fill="' + P.doughDark + '"/>' +
      gumdropMini(64, 236, .8, P.red) + gumdropMini(92, 236, .8, P.green) +
      gumdropMini(208, 236, .8, P.gold) + gumdropMini(236, 236, .8, P.red) +
      /* door + wreath */
      door(150, 288, 46, 68, true) +
      /* chimney */
      chimney(232, 46, 28, 58) +
      gumdropMini(120, 288, 1, P.mint) +
      gumdropMini(186, 288, .9, P.plum) +
      '</svg>';
  };

  /* ---- 3 · Tall tower ------------------------------------------------ */
  Art.tower = function () {
    var star = '', i, a, r1, r2, pts = [];
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + i * Math.PI / 5;
      r1 = 15; r2 = 6.5;
      pts.push((90 + Math.cos(a) * (i % 2 ? r2 : r1)).toFixed(1) + ',' + (20 + Math.sin(a) * (i % 2 ? r2 : r1)).toFixed(1));
    }
    star = '<polygon points="' + pts.join(' ') + '" fill="' + P.gold + '" stroke="#e0a83f" stroke-width="2"/>';
    return svgOpen(180, 344, 'house house--tower', 'Gingerbread tower') +
      shadow(90, 332, 78) +
      /* tower body */
      '<path d="M42 330 L54 128 L126 128 L138 330 Z" fill="' + P.dough + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      '<path d="M50 200 h82 M47 252 h88 M45 302 h92" stroke="' + P.doughDark + '" stroke-width="3" opacity=".5"/>' +
      /* cone roof */
      '<path d="M26 134 L90 26 L154 134 Z" fill="' + P.green + '" stroke="' + P.greenDark + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M32 130 L90 30 L148 130" fill="none" stroke="' + P.snow + '" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>' +
      star +
      /* round windows */
      '<circle class="win-halo" cx="90" cy="168" r="24" fill="' + P.gold + '" opacity=".25"/>' +
      '<circle class="win" cx="90" cy="168" r="16" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M90 152 v32 M74 168 h32" stroke="' + P.doughDark + '" stroke-width="3" opacity=".55"/>' +
      '<circle class="win" cx="90" cy="224" r="13" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M90 211 v26 M77 224 h26" stroke="' + P.doughDark + '" stroke-width="3" opacity=".55"/>' +
      /* door */
      door(90, 330, 42, 62, false) +
      gumdropMini(48, 330, .9, P.red) +
      gumdropMini(132, 330, .9, P.gold) +
      '</svg>';
  };

  /* ---- 4 · Bakery ---------------------------------------------------- */
  Art.bakery = function () {
    var stripe = uid('stripe');
    return svgOpen(320, 284, 'house house--bakery', 'Gingerbread bakery') +
      '<defs>' + stripePattern(stripe, P.red, P.icing, 0, 22) + '</defs>' +
      shadow(160, 272, 150) +
      /* body */
      '<rect x="24" y="118" width="272" height="152" rx="10" fill="' + P.doughLight + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      /* snowy roof line */
      '<path d="M16 130 C 58 106 108 120 160 112 C 212 104 262 120 306 110 L308 132 L14 132 Z" fill="' + P.snow + '"/>' +
      scallops(22, 133, 278, 11, 13) +
      /* sign */
      '<rect x="92" y="140" width="136" height="30" rx="9" fill="' + P.cream + '" stroke="' + P.icing + '" stroke-width="4"/>' +
      '<text x="160" y="161" text-anchor="middle" font-family="Georgia, serif" font-size="17" letter-spacing="3" fill="' + P.cocoa + '">BAKERY</text>' +
      /* storefront window */
      '<rect x="48" y="186" width="128" height="70" rx="6" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M112 186 v70 M48 221 h128" stroke="' + P.doughDark + '" stroke-width="3" opacity=".5"/>' +
      /* treats on the sill */
      '<circle cx="70" cy="246" r="8" fill="' + P.doughDark + '"/><circle cx="94" cy="248" r="7" fill="' + P.red + '"/>' +
      '<rect x="122" y="238" width="18" height="18" rx="4" fill="' + P.green + '"/><circle cx="158" cy="247" r="8" fill="' + P.gold + '"/>' +
      /* awning */
      '<rect x="40" y="176" width="146" height="14" rx="4" fill="url(#' + stripe + ')"/>' +
      scallops(40, 190, 146, 6, 12, P.red) +
      /* door */
      door(240, 270, 52, 84, true) +
      /* chimney */
      chimney(266, 48, 28, 58) +
      candyCaneMini(22, 270, .9) +
      gumdropMini(196, 270, 1, P.green) +
      gumdropMini(286, 270, .9, P.plum) +
      '</svg>';
  };

  /* ---- 5 · A-frame chalet -------------------------------------------- */
  Art.chalet = function () {
    return svgOpen(280, 292, 'house house--chalet', 'Snowy A-frame chalet') +
      shadow(140, 282, 130) +
      /* big roof */
      '<path d="M140 16 L272 272 L8 272 Z" fill="' + P.woodDark + '" stroke="#57351c" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M14 270 L140 24 L266 270" fill="none" stroke="' + P.snow + '" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/>' +
      /* gable wall */
      '<path d="M140 62 L232 268 L48 268 Z" fill="' + P.dough + '" stroke="' + P.doughDark + '" stroke-width="4" stroke-linejoin="round"/>' +
      /* timber beams */
      '<path d="M140 66 V268 M96 196 h88" stroke="' + P.woodDark + '" stroke-width="7" opacity=".85" stroke-linecap="round"/>' +
      /* round gable window */
      '<circle class="win-halo" cx="140" cy="128" r="30" fill="' + P.gold + '" opacity=".25"/>' +
      '<circle class="win" cx="140" cy="128" r="21" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<path d="M140 107 v42 M119 128 h42" stroke="' + P.woodDark + '" stroke-width="3.5"/>' +
      /* lower windows */
      squareWindow(84, 224, 40, 34) +
      squareWindow(196, 224, 40, 34) +
      /* door + wreath */
      door(140, 268, 46, 64, true) +
      /* chimney + icicle sweets */
      chimney(198, 74, 24, 48) +
      '<path d="M28 262 l6 16 l6 -16 M238 262 l6 16 l6 -16" fill="' + P.snow + '"/>' +
      gumdropMini(64, 268, .9, P.red) +
      gumdropMini(216, 268, .9, P.mint) +
      '</svg>';
  };

  /* ---- 6 · Peppermint candy hut -------------------------------------- */
  Art.candyHut = function () {
    var stripe = uid('swirl');
    return svgOpen(180, 214, 'house house--hut', 'Peppermint candy hut') +
      '<defs>' + stripePattern(stripe, P.red, P.icing, 30, 20) + '</defs>' +
      shadow(90, 204, 80) +
      /* dome walls */
      '<path d="M18 202 Q18 112 90 112 Q162 112 162 202 Z" fill="' + P.cream + '" stroke="' + P.doughDark + '" stroke-width="4"/>' +
      /* swirl roof */
      '<path d="M22 114 A68 68 0 0 1 158 114 Z" fill="url(#' + stripe + ')" stroke="' + P.redDark + '" stroke-width="3"/>' +
      scallops(24, 114, 132, 6, 13) +
      /* gumdrop finial */
      '<circle cx="90" cy="42" r="13" fill="' + P.gold + '" stroke="#e0a83f" stroke-width="3"/>' +
      '<circle cx="86" cy="38" r="4" fill="#fff" opacity=".6"/>' +
      /* door + window */
      door(90, 202, 38, 58, false) +
      '<circle class="win" cx="46" cy="156" r="12" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      '<circle class="win" cx="134" cy="156" r="12" fill="' + P.glow + '" stroke="' + P.icing + '" stroke-width="5"/>' +
      gumdropMini(30, 202, .9, P.green) +
      gumdropMini(150, 202, .9, P.red) +
      '</svg>';
  };

  /* ==========================================================================
     PROPS
     ========================================================================== */

  Art.candyCane = function () {
    return svgOpen(62, 134, 'prop prop--cane', 'Candy cane') +
      shadow(26, 126, 22) +
      '<path d="M22 122 V52 A18 18 0 0 1 58 52 V68" fill="none" stroke="' + P.icing + '" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M22 122 V52 A18 18 0 0 1 58 52 V68" fill="none" stroke="' + P.red + '" stroke-width="15" stroke-dasharray="8 13" stroke-linecap="round"/>' +
      '<path d="M18 118 V52 A22 22 0 0 1 62 52" fill="none" stroke="#fff" stroke-width="3" opacity=".5" stroke-linecap="round"/>' +
      '</svg>';
  };

  Art.gumdrop = function (opt) {
    var color = (opt && opt.color) || P.green;
    var dark = (opt && opt.colorDark) || '#1e6c3c';
    return svgOpen(62, 52, 'prop prop--gumdrop', 'Gumdrop') +
      '<ellipse cx="31" cy="46" rx="27" ry="6" fill="' + dark + '" opacity=".35"/>' +
      '<path d="M7 44 C7 16 19 6 31 6 C43 6 55 16 55 44 Z" fill="' + color + '" stroke="' + dark + '" stroke-width="3"/>' +
      '<circle cx="22" cy="24" r="3.2" fill="#fff" opacity=".6"/>' +
      '<circle cx="38" cy="32" r="2.6" fill="#fff" opacity=".5"/>' +
      '<circle cx="30" cy="15" r="2.2" fill="#fff" opacity=".5"/>' +
      '</svg>';
  };

  Art.lollipop = function () {
    return svgOpen(82, 152, 'prop prop--lollipop', 'Lollipop tree') +
      shadow(41, 146, 22) +
      '<rect x="36" y="72" width="9" height="72" rx="4" fill="' + P.wood + '"/>' +
      '<circle cx="41" cy="46" r="35" fill="' + P.red + '" stroke="' + P.redDark + '" stroke-width="3"/>' +
      '<path d="M41 46 a8 8 0 0 1 16 0 a16 16 0 0 1 -32 0 a24 24 0 0 1 48 0 a31 31 0 0 1 -62 0" fill="none" stroke="' + P.icing + '" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="28" cy="30" r="6" fill="#fff" opacity=".35"/>' +
      '</svg>';
  };

  Art.snowman = function () {
    return svgOpen(122, 198, 'prop prop--snowman', 'Snowman') +
      '<ellipse cx="61" cy="188" rx="56" ry="10" fill="#b7c9e6" opacity=".5"/>' +
      /* arms */
      '<path d="M32 104 L4 78 M32 104 l-6 -12 M90 104 L118 80 M90 104 l8 -12" stroke="' + P.woodDark + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      /* body */
      '<circle cx="61" cy="146" r="43" fill="' + P.snow + '" stroke="' + P.snowShade + '" stroke-width="3"/>' +
      '<circle cx="61" cy="92" r="31" fill="' + P.snow + '" stroke="' + P.snowShade + '" stroke-width="3"/>' +
      /* scarf */
      '<path d="M31 74 q30 18 60 0 v12 q-30 18 -60 0 z" fill="' + P.red + '"/>' +
      '<rect x="82" y="82" width="13" height="32" rx="6" fill="' + P.red + '" transform="rotate(12 88 98)"/>' +
      /* head */
      '<circle cx="61" cy="44" r="23" fill="' + P.snow + '" stroke="' + P.snowShade + '" stroke-width="3"/>' +
      /* hat */
      '<rect x="34" y="26" width="54" height="10" rx="5" fill="' + P.greenDark + '"/>' +
      '<rect x="43" y="0" width="36" height="28" rx="5" fill="' + P.greenDark + '"/>' +
      '<rect x="43" y="18" width="36" height="8" fill="' + P.red + '"/>' +
      /* face */
      '<circle cx="53" cy="41" r="3.2" fill="' + P.coal + '"/>' +
      '<circle cx="69" cy="41" r="3.2" fill="' + P.coal + '"/>' +
      '<path d="M61 47 L80 51 L61 55 Z" fill="' + P.carrot + '"/>' +
      '<path d="M52 57 q9 8 18 0" stroke="' + P.coal + '" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="43" cy="50" r="5" fill="#f7a8b8" opacity=".55"/>' +
      '<circle cx="79" cy="50" r="5" fill="#f7a8b8" opacity=".55"/>' +
      /* buttons */
      '<circle cx="61" cy="86" r="4" fill="' + P.coal + '"/>' +
      '<circle cx="61" cy="102" r="4" fill="' + P.coal + '"/>' +
      '<circle cx="61" cy="140" r="4.5" fill="' + P.coal + '"/>' +
      '<circle cx="61" cy="158" r="4.5" fill="' + P.coal + '"/>' +
      '</svg>';
  };

  Art.gift = function () {
    return svgOpen(72, 64, 'prop prop--gift', 'Gift box') +
      '<rect x="8" y="22" width="56" height="36" rx="5" fill="' + P.red + '" stroke="' + P.redDark + '" stroke-width="3"/>' +
      '<rect x="3" y="14" width="66" height="13" rx="5" fill="' + P.redLight + '" stroke="' + P.redDark + '" stroke-width="3"/>' +
      '<rect x="30" y="14" width="12" height="44" fill="' + P.gold + '"/>' +
      '<path d="M36 14 C22 14 18 2 28 4 C36 6 36 14 36 14 C36 14 36 6 44 4 C54 2 50 14 36 14 Z" fill="' + P.gold + '" stroke="#e0a83f" stroke-width="2"/>' +
      '<circle cx="36" cy="14" r="4.5" fill="#e0a83f"/>' +
      '</svg>';
  };

  Art.pole = function () {
    var stripe = uid('pole');
    return svgOpen(46, 182, 'prop prop--pole', 'Candy pole') +
      '<defs>' + stripePattern(stripe, P.red, P.icing, 60, 16) + '</defs>' +
      '<ellipse cx="23" cy="176" rx="21" ry="6" fill="' + P.snow + '"/>' +
      '<rect x="16" y="28" width="13" height="148" rx="5" fill="url(#' + stripe + ')" stroke="' + P.redDark + '" stroke-width="2"/>' +
      '<circle cx="22" cy="19" r="15" fill="' + P.gold + '" stroke="#e0a83f" stroke-width="3"/>' +
      '<circle cx="17" cy="14" r="4.5" fill="#fff" opacity=".55"/>' +
      '</svg>';
  };

  Art.fence = function () {
    var out = svgOpen(304, 92, 'prop prop--fence', 'Gingerbread fence'), i, x;
    out += '<ellipse cx="152" cy="86" rx="150" ry="8" fill="#b7c9e6" opacity=".35"/>';
    out += '<rect x="6" y="42" width="292" height="10" rx="5" fill="' + P.doughLight + '" stroke="' + P.doughDark + '" stroke-width="2.5"/>';
    out += '<rect x="6" y="66" width="292" height="10" rx="5" fill="' + P.doughLight + '" stroke="' + P.doughDark + '" stroke-width="2.5"/>';
    for (i = 0; i < 7; i++) {
      x = 8 + i * 48;
      out += '<rect x="' + x + '" y="24" width="18" height="62" rx="5" fill="' + P.dough + '" stroke="' + P.doughDark + '" stroke-width="2.5"/>';
      out += '<circle cx="' + (x + 9) + '" cy="26" r="10" fill="' + P.snow + '"/>';
    }
    return out + '</svg>';
  };

  Art.drift = function () {
    return svgOpen(320, 92, 'prop prop--drift', 'Snow drift') +
      '<path d="M0 92 C 42 30 112 18 162 44 C 212 70 272 26 320 58 L320 92 Z" fill="#f8fbff"/>' +
      '<path d="M0 92 C 42 30 112 18 162 44 C 212 70 272 26 320 58" fill="none" stroke="#e2edfb" stroke-width="4"/>' +
      '</svg>';
  };

  /* ==========================================================================
     Mini-game pieces
     ========================================================================== */

  Art.basket = function () {
    return svgOpen(156, 124, 'basket-art', 'Candy basket') +
      /* body */
      '<path d="M16 52 L140 52 L126 112 Q120 122 108 122 L48 122 Q36 122 30 112 Z" fill="#a2643a" stroke="#7c4626" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M32 68 h92 M36 86 h84 M42 104 h72" stroke="#7c4626" stroke-width="4" opacity=".7"/>' +
      '<path d="M52 54 L64 118 M84 54 L84 118 M116 54 L104 118" stroke="#c08256" stroke-width="4" opacity=".8"/>' +
      /* rim */
      '<rect x="8" y="36" width="140" height="22" rx="11" fill="#b5713a" stroke="#7c4626" stroke-width="5"/>' +
      '<circle cx="28" cy="47" r="3.5" fill="' + P.icing + '"/><circle cx="48" cy="47" r="3.5" fill="' + P.icing + '"/>' +
      '<circle cx="68" cy="47" r="3.5" fill="' + P.icing + '"/><circle cx="88" cy="47" r="3.5" fill="' + P.icing + '"/>' +
      '<circle cx="108" cy="47" r="3.5" fill="' + P.icing + '"/><circle cx="128" cy="47" r="3.5" fill="' + P.icing + '"/>' +
      /* bow */
      '<path d="M78 36 C58 34 52 14 68 12 C80 10 78 30 78 36 C78 30 76 10 88 12 C104 14 98 34 78 36 Z" fill="' + P.red + '" stroke="' + P.redDark + '" stroke-width="3"/>' +
      '<circle cx="78" cy="36" r="8" fill="' + P.redLight + '" stroke="' + P.redDark + '" stroke-width="3"/>' +
      '</svg>';
  };

  Art.itemBonbon = function () {
    return svgOpen(58, 58, 'item item--bonbon', 'Wrapped candy') +
      '<path d="M12 20 L2 12 L2 46 L12 38 Z" fill="' + P.redLight + '" stroke="' + P.redDark + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M46 20 L56 12 L56 46 L46 38 Z" fill="' + P.redLight + '" stroke="' + P.redDark + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="29" cy="29" r="16" fill="' + P.red + '" stroke="' + P.redDark + '" stroke-width="2.5"/>' +
      '<circle cx="23" cy="23" r="4.5" fill="#fff" opacity=".5"/>' +
      '</svg>';
  };

  Art.itemCane = function () {
    return svgOpen(58, 58, 'item item--cane', 'Mini candy cane') +
      '<path d="M18 52 V22 A11 11 0 0 1 40 22 V30" fill="none" stroke="' + P.icing + '" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M18 52 V22 A11 11 0 0 1 40 22 V30" fill="none" stroke="' + P.red + '" stroke-width="11" stroke-dasharray="6 10" stroke-linecap="round"/>' +
      '</svg>';
  };

  Art.itemCookie = function () {
    return svgOpen(58, 58, 'item item--cookie', 'Gingerbread cookie') +
      '<circle cx="29" cy="13" r="9" fill="#c8834c" stroke="#8a5326" stroke-width="2.5"/>' +
      '<path d="M18 24 h22 q6 0 6 8 v8 q0 4 -4 4 h-2 q2 8 -2 12 h-20 q-4 -4 -2 -12 h-2 q-4 0 -4 -4 v-8 q0 -8 6 -8 z" fill="#c8834c" stroke="#8a5326" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="25" cy="12" r="1.8" fill="' + P.coal + '"/><circle cx="33" cy="12" r="1.8" fill="' + P.coal + '"/>' +
      '<path d="M25 17 q4 3 8 0" stroke="' + P.icing + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="29" cy="34" r="2" fill="' + P.icing + '"/><circle cx="29" cy="42" r="2" fill="' + P.icing + '"/>' +
      '</svg>';
  };

  Art.itemStar = function () {
    var pts = [], i, a, r1 = 26, r2 = 11.5;
    for (i = 0; i < 10; i++) {
      a = -Math.PI / 2 + i * Math.PI / 5;
      pts.push((29 + Math.cos(a) * (i % 2 ? r2 : r1)).toFixed(1) + ',' + (29 + Math.sin(a) * (i % 2 ? r2 : r1)).toFixed(1));
    }
    return svgOpen(58, 58, 'item item--star', 'Golden star') +
      '<circle cx="29" cy="29" r="27" fill="' + P.gold + '" opacity=".22"/>' +
      '<polygon points="' + pts.join(' ') + '" fill="' + P.gold + '" stroke="#e0a83f" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="22" cy="21" r="3.5" fill="#fff" opacity=".6"/>' +
      '</svg>';
  };

  Art.itemSnowball = function () {
    return svgOpen(58, 58, 'item item--snowball', 'Snowball') +
      '<circle cx="29" cy="29" r="22" fill="' + P.snow + '" stroke="' + P.snowShade + '" stroke-width="3"/>' +
      '<path d="M18 20 q6 -6 14 -4" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="38" cy="38" r="3" fill="' + P.snowShade + '" opacity=".7"/>' +
      '<circle cx="20" cy="36" r="2.2" fill="' + P.snowShade + '" opacity=".7"/>' +
      '</svg>';
  };

  /* ---------------- registry ---------------- */

  Art.make = function (kind, opt) {
    if (typeof Art[kind] === 'function') return Art[kind](opt);
    console.warn('[art] unknown kind:', kind);
    return '';
  };

  GV.Art = Art;
  GV.Palette = P;
})();
