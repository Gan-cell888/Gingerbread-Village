/* ==========================================================================
   Gingerbread Village — mini-game: "Candy Catch"
   Candies tumble from the sky. Move the gingerbread basket with the mouse,
   a finger or the arrow keys; catch 20 candies to win. Snowballs cost a life
   (3 lives). Keyboard + pointer + touch friendly, with a clear win/lose
   state and instant restart.
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  var GOAL = 20;
  var START_LIVES = 3;

  var BASKET_TOP = 682;        /* stage y of the basket art's top edge */
  var BASKET_HALF = 78;
  var CATCH_TOP = 668;         /* vertical window in which a catch is possible */
  var CATCH_BOTTOM = 792;
  var CATCH_HALF = 92;         /* horizontal tolerance */

  var POINTS = { bonbon: 1, cane: 1, cookie: 1, star: 2, snowball: 0 };

  var state = 'idle';          /* idle | playing | won | lost */
  var items = [];
  var score = 0, lives = START_LIVES, elapsed = 0;
  var basketX = GV.STAGE_W / 2, basketTargetX = basketX;
  var candyTimer = 0, snowTimer = 0;
  var keys = { left: false, right: false };

  var wrapEl, fallLayer, basketEl, hudScore, hudLives, hudGoal;
  var onEnd = null;

  /* ---------------- helpers ---------------- */

  function setHud() {
    if (hudScore) hudScore.textContent = String(score);
    if (hudLives) hudLives.textContent = String(lives);
    if (hudGoal) hudGoal.textContent = String(GOAL);
  }

  function spawn(forceSnow) {
    var roll = Math.random(), type;
    if (forceSnow) type = 'snowball';
    else if (roll < 0.10) type = 'star';
    else if (roll < 0.34) type = 'cane';
    else if (roll < 0.53) type = 'cookie';
    else type = 'bonbon';

    var el = document.createElement('div');
    el.className = 'fall-item fall-item--' + type;
    var inner = document.createElement('div');
    inner.className = 'fall-item__inner';
    inner.innerHTML = GV.Art.make(
      type === 'bonbon' ? 'itemBonbon' :
      type === 'cane' ? 'itemCane' :
      type === 'cookie' ? 'itemCookie' :
      type === 'star' ? 'itemStar' : 'itemSnowball'
    );
    el.appendChild(inner);
    fallLayer.appendChild(el);

    items.push({
      el: el,
      type: type,
      x: GV.rand(70, GV.STAGE_W - 70),
      y: -60,
      vy: (type === 'snowball' ? GV.rand(150, 210) : GV.rand(105, 172)) + Math.min(60, elapsed * 1.6),
      vx: GV.rand(-26, 26),
      rot: GV.rand(-16, 16),
      vr: GV.rand(-46, 46)
    });
  }

  function remove(item, pop) {
    var i = items.indexOf(item);
    if (i >= 0) items.splice(i, 1);
    if (pop) {
      item.el.classList.add('fall-item--pop');
      setTimeout(function () {
        if (item.el.parentNode) item.el.parentNode.removeChild(item.el);
      }, 360);
    } else if (item.el.parentNode) {
      item.el.parentNode.removeChild(item.el);
    }
  }

  function clearItems() {
    items.forEach(function (item) {
      if (item.el.parentNode) item.el.parentNode.removeChild(item.el);
    });
    items = [];
  }

  /* ---------------- game flow ---------------- */

  function start() {
    score = 0;
    lives = START_LIVES;
    elapsed = 0;
    candyTimer = 0.45;
    snowTimer = 2.6;
    basketX = basketTargetX = GV.STAGE_W / 2;
    keys.left = keys.right = false;
    clearItems();
    setHud();
    state = 'playing';
    if (wrapEl) wrapEl.classList.add('is-playing');
  }

  function finish(result) {
    state = result;
    clearItems();
    if (wrapEl) wrapEl.classList.remove('is-playing');
    if (onEnd) onEnd(result, { score: score, goal: GOAL, time: elapsed, lives: lives });
    if (GV.Audio) {
      if (result === 'won') GV.Audio.win();
      else GV.Audio.lose();
    }
  }

  function quit() {
    if (state !== 'playing') return;
    state = 'idle';
    clearItems();
    if (wrapEl) wrapEl.classList.remove('is-playing');
    if (onEnd) onEnd('quit', { score: score, goal: GOAL });
  }

  /* ---------------- per-frame update ---------------- */

  function update(dt) {
    if (state !== 'playing') return;
    elapsed += dt;

    /* --- basket movement (keyboard) --- */
    var dir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (dir) basketTargetX += dir * 840 * dt;
    basketTargetX = GV.clamp(basketTargetX, 96, GV.STAGE_W - 96);
    basketX = GV.lerp(basketX, basketTargetX, Math.min(1, dt * 11));
    basketEl.style.transform = 'translate3d(' + (basketX - BASKET_HALF) + 'px,' + BASKET_TOP + 'px,0)';

    /* --- spawning --- */
    candyTimer -= dt;
    if (candyTimer <= 0) {
      spawn(false);
      candyTimer = GV.clamp(1.02 - elapsed * 0.012, 0.42, 1.02);
    }
    snowTimer -= dt;
    if (snowTimer <= 0) {
      spawn(true);
      snowTimer = GV.clamp(2.9 - elapsed * 0.02, 1.7, 2.9);
    }

    /* --- falling items --- */
    for (var i = items.length - 1; i >= 0; i--) {
      var it = items[i];
      it.y += it.vy * dt;
      it.x += it.vx * dt;
      it.rot += it.vr * dt;

      if (it.x < 34 || it.x > GV.STAGE_W - 34) it.vx *= -1;

      it.el.style.transform = 'translate3d(' + (it.x - 29) + 'px,' + (it.y - 29) + 'px,0) rotate(' + it.rot.toFixed(1) + 'deg)';

      /* catch / crash test */
      if (it.y > CATCH_TOP && it.y < CATCH_BOTTOM && Math.abs(it.x - basketX) < CATCH_HALF) {
        if (it.type === 'snowball') {
          remove(it, true);
          lives -= 1;
          setHud();
          if (basketEl) {
            basketEl.classList.remove('basket--shake');
            void basketEl.offsetWidth;             /* restart the CSS animation */
            basketEl.classList.add('basket--shake');
          }
          if (GV.Audio) GV.Audio.hit();
          if (lives <= 0) { finish('lost'); return; }
          continue;
        }

        score += POINTS[it.type];
        setHud();
        remove(it, true);
        if (GV.Audio) { if (it.type === 'star') GV.Audio.star(); else GV.Audio.catch(); }
        if (score >= GOAL) { finish('won'); return; }
        continue;
      }

      if (it.y > GV.STAGE_H + 90) remove(it, false);
    }
  }

  /* ---------------- input ---------------- */

  function bindInput() {
    wrapEl = document.getElementById('stage-wrap');

    wrapEl.addEventListener('pointermove', function (e) {
      if (state !== 'playing') return;
      basketTargetX = GV.clamp(GV.toStage(e.clientX, e.clientY).x, 96, GV.STAGE_W - 96);
    }, { passive: true });

    wrapEl.addEventListener('pointerdown', function (e) {
      if (state !== 'playing') return;
      basketTargetX = GV.clamp(GV.toStage(e.clientX, e.clientY).x, 96, GV.STAGE_W - 96);
    }, { passive: true });

    window.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') { keys.left = true; e.preventDefault(); }
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') { keys.right = true; e.preventDefault(); }
      else if (k === 'Escape') { quit(); }
    });

    window.addEventListener('keyup', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false;
    });

    window.addEventListener('blur', function () { keys.left = keys.right = false; });
  }

  /* ---------------- public API ---------------- */

  GV.Game = {
    GOAL: GOAL,

    init: function (callbacks) {
      onEnd = callbacks && callbacks.onEnd;
      fallLayer = document.getElementById('fall-layer');
      basketEl = document.getElementById('basket');
      hudScore = document.getElementById('hud-score');
      hudLives = document.getElementById('hud-lives');
      hudGoal = document.getElementById('hud-goal');

      if (basketEl) {
        basketEl.innerHTML = '<div class="basket__inner">' + GV.Art.basket() + '</div>';
        basketEl.style.transform = 'translate3d(' + (GV.STAGE_W / 2 - BASKET_HALF) + 'px,' + BASKET_TOP + 'px,0)';
      }

      bindInput();
      setHud();
      GV.onTick(update);
    },

    start: start,
    quit: quit,
    state: function () { return state; },
    onResize: function () { /* basket stays in stage coords; nothing to do */ }
  };
})();
