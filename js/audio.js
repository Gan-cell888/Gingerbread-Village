/* ==========================================================================
   Gingerbread Village — audio
   All sound is generated live with the Web Audio API: a soft bell arpeggio,
   a jingle-shaker made from filtered noise, and little candy "pops".
   Nothing is sampled, nothing is copyrighted. Audio only starts after a
   user gesture (browser autoplay policy) via the Sound button.
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  var ctx = null, master = null, noiseBuf = null;
  var enabled = false, timer = null, step = 0, nextTime = 0;

  /* note name -> frequency */
  var NOTE = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
    C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98
  };

  /* An original, gently looping winter ostinato (16 steps, bells) + bass. */
  var BELL = [
    'E5', null, 'G5', 'A5', 'B5', null, 'A5', 'G5',
    'E5', null, 'D5', 'E5', 'G5', null, 'E5', null
  ];
  var BASS = [
    'C4', null, null, null, 'G4', null, null, null,
    'A4', null, null, null, 'F4', null, 'G4', null
  ];
  var HIGH = [
    null, null, null, 'E6', null, null, 'D6', null,
    null, null, 'C6', null, null, 'G5', null, null
  ];

  var STEP_DUR = 0.26;           /* seconds per step  (~115 bpm) */

  /* ---------------- node helpers ---------------- */

  function ensureCtx() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);

    /* one shared white-noise buffer for the jingle shaker */
    var len = Math.floor(ctx.sampleRate * 1.2);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = noiseBuf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    return true;
  }

  /** A bell-like tone: fundamental + a bright partial, fast attack, long decay. */
  function bell(freq, t, dur, gain, partial) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(master);

    var o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = freq;
    o1.connect(g);

    var o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * (partial || 2.76);   /* inharmonic bell partial */
    var g2 = ctx.createGain();
    g2.gain.value = 0.22;
    o2.connect(g2).connect(g);

    o1.start(t); o2.start(t);
    o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  /** Short filtered-noise burst = sleigh bells. */
  function jingle(t, gain, dur) {
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    var hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 4200;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 7200;
    bp.Q.value = 0.8;

    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (dur || 0.18));

    src.connect(hp).connect(bp).connect(g).connect(master);
    src.start(t);
    src.stop(t + (dur || 0.18) + 0.05);
  }

  /* ---------------- scheduler (look-ahead) ---------------- */

  function schedule() {
    if (!ctx) return;
    var horizon = ctx.currentTime + 0.6;
    while (nextTime < horizon) {
      var i = step % 16;

      if (BELL[i]) bell(NOTE[BELL[i]], nextTime, 1.5, 0.16);
      if (HIGH[i]) bell(NOTE[HIGH[i]], nextTime, 1.1, 0.055, 3.4);
      if (BASS[i]) bell(NOTE[BASS[i]] / 2, nextTime, 1.8, 0.11, 1.98);

      /* shaker: off-beats soft, down-beats brighter */
      if (i % 2 === 0) jingle(nextTime, i % 8 === 0 ? 0.11 : 0.06, 0.16);
      else if (i % 4 === 3) jingle(nextTime + STEP_DUR * 0.5, 0.045, 0.1);

      nextTime += STEP_DUR;
      step++;
    }
  }

  /* ---------------- one-shot sound effects ---------------- */

  function sfxCatch() {
    if (!ctx || !enabled) return;
    var t = ctx.currentTime;
    bell(660, t, 0.16, 0.16);
    bell(880, t + 0.055, 0.2, 0.12);
    jingle(t, 0.08, 0.12);
  }

  function sfxStar() {
    if (!ctx || !enabled) return;
    var t = ctx.currentTime;
    bell(880, t, 0.18, 0.15);
    bell(1174.66, t + 0.07, 0.2, 0.13);
    bell(1567.98, t + 0.14, 0.28, 0.1);
  }

  function sfxHit() {
    if (!ctx || !enabled) return;
    var t = ctx.currentTime;
    var o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420;
    o.type = 'triangle';
    o.frequency.setValueAtTime(220, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.22);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
    o.connect(lp).connect(g).connect(master);
    o.start(t); o.stop(t + 0.3);
  }

  function sfxWin() {
    if (!ctx || !enabled) return;
    var t = ctx.currentTime, seq = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    seq.forEach(function (f, i) { bell(f, t + i * 0.13, 1.4, 0.16); });
    for (var j = 0; j < 6; j++) jingle(t + j * 0.11, 0.1, 0.16);
  }

  function sfxLose() {
    if (!ctx || !enabled) return;
    var t = ctx.currentTime, seq = [392, 349.23, 293.66, 261.63];
    seq.forEach(function (f, i) { bell(f, t + i * 0.18, 1.2, 0.15, 2.2); });
  }

  /* ---------------- public API ---------------- */

  GV.Audio = {
    /** Toggle the ambience. Must be called from a user gesture. */
    toggle: function () {
      if (!ensureCtx()) return false;
      if (ctx.state === 'suspended') ctx.resume();

      enabled = !enabled;
      if (enabled) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.16, ctx.currentTime, 0.6);
        nextTime = ctx.currentTime + 0.08;
        step = 0;
        if (!timer) timer = setInterval(schedule, 180);
      } else {
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
        if (timer) { clearInterval(timer); timer = null; }
      }
      return enabled;
    },

    isEnabled: function () { return enabled; },

    catch: sfxCatch,
    star: sfxStar,
    hit: sfxHit,
    win: sfxWin,
    lose: sfxLose
  };
})();
