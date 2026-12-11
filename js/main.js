/* ==========================================================================
   Gingerbread Village — main
   Boots every module and wires the UI together:
   stage fitting · village build · effects · mini-game · sound toggle · overlay
   ========================================================================== */
(function () {
  'use strict';

  var GV = (window.GV = window.GV || {});

  var overlay, card, cardCandy, cardTitle, cardText, cardBtn, cardFoot, hud;

  /* ---------------- overlay copy for every state ---------------- */

  var COPY = {
    intro: {
      candy: '🍬',
      title: 'Candy Catch',
      text: 'Candies are tumbling out of the chimneys! Move the basket with your mouse, ' +
            'finger or <b>← →</b> keys and catch <b>20 candies</b>. ' +
            'Snowballs cost a life — you have <b>3</b>.',
      btn: 'Start game',
      foot: 'Tip: golden stars are worth 2 points. Press <b>Space</b> to start.'
    },
    won: {
      candy: '🎉',
      title: 'Sweet victory!',
      text: 'You filled the basket with <b>{score} candies</b> in {time}s. ' +
            'The village bakery names a gingerbread in your honour.',
      btn: 'Play again',
      foot: 'Press <b>Space</b> to play again, or <b>Esc</b> to go back to the village.'
    },
    lost: {
      candy: '❄️',
      title: 'Oh snow!',
      text: 'Those snowballs were relentless — you caught <b>{score} of {goal} candies</b>. ' +
            'Warm up those fingers and try again.',
      btn: 'Try again',
      foot: 'Press <b>Space</b> to try again, or <b>Esc</b> to go back to the village.'
    }
  };

  function fillCopy(mode, data) {
    var c = COPY[mode];
    cardCandy.innerHTML = c.candy;
    cardTitle.textContent = c.title;
    cardText.innerHTML = c.text
      .replace('{score}', String(data && data.score != null ? data.score : 0))
      .replace('{goal}', String(data && data.goal != null ? data.goal : GV.Game.GOAL))
      .replace('{time}', String(Math.round(data && data.time ? data.time : 0)));
    cardBtn.textContent = c.btn;
    cardFoot.innerHTML = c.foot;
  }

  function showOverlay(mode, data) {
    fillCopy(mode, data);
    overlay.hidden = false;
    overlay.style.opacity = '1';
    cardBtn.focus({ preventScroll: true });
  }

  function hideOverlay() {
    overlay.hidden = true;
    cardBtn.blur();
  }

  function startGame() {
    hideOverlay();
    hud.hidden = false;
    document.getElementById('layer-game').hidden = false;
    GV.Game.start();
    document.getElementById('stage-wrap').focus({ preventScroll: true });
  }

  /* ---------------- boot ---------------- */

  function boot() {
    overlay = document.getElementById('overlay');
    card = document.getElementById('card');
    cardCandy = document.getElementById('card-candy');
    cardTitle = document.getElementById('card-title');
    cardText = document.getElementById('card-text');
    cardBtn = document.getElementById('card-btn');
    cardFoot = document.getElementById('card-foot');
    hud = document.getElementById('hud');

    /* stage + village */
    GV.fitStage();
    GV.buildVillage();
    GV.Effects.init();
    GV.Effects.measure();

    /* mini-game */
    GV.Game.init({
      onEnd: function (result, data) {
        if (result === 'quit') {
          showOverlay('intro', data);
          hud.hidden = true;
          document.getElementById('layer-game').hidden = true;
        } else {
          showOverlay(result, data);
        }
      }
    });

    /* overlay button */
    cardBtn.addEventListener('click', startGame);

    /* top bar: sound */
    var btnSound = document.getElementById('btn-sound');
    var soundIcon = document.getElementById('sound-icon');
    var soundLabel = document.getElementById('sound-label');
    btnSound.addEventListener('click', function () {
      var on = GV.Audio.toggle();
      btnSound.classList.toggle('is-on', on);
      btnSound.setAttribute('aria-pressed', String(on));
      soundIcon.innerHTML = on ? '🔊' : '🔇';
      soundLabel.textContent = 'Sound: ' + (on ? 'On' : 'Off');
    });

    /* top bar: play */
    document.getElementById('btn-game').addEventListener('click', startGame);

    /* keyboard shortcuts: Space / Enter start & restart */
    window.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      var tag = (e.target && e.target.tagName) || '';
      if (tag === 'BUTTON' && e.key === 'Enter') return;   /* let buttons work normally */
      if (!overlay.hidden) {
        e.preventDefault();
        startGame();
      }
    });

    /* keep the smoke aligned after layout changes */
    window.addEventListener('resize', function () {
      GV.Effects.measure();
    });

    /* re-fit once fonts/layout settle */
    setTimeout(function () {
      GV.fitStage();
      GV.Effects.measure();
    }, 120);

    /* deep links: #scene shows just the village, #play jumps straight in */
    if (location.hash === '#scene') {
      hideOverlay();
    } else if (location.hash === '#play') {
      startGame();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
