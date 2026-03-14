(function () {
  var DEFAULT_SET_MS = 8 * 60 * 1000; // 00:08:00 por defecto
  var EASTER_EGG_MS = 3 * 60 * 1000;  // 3:00 exactos

  var setTimeMs = DEFAULT_SET_MS;      // último tiempo fijado con Set (Clear/Reset usan este)
  var remainingMs = DEFAULT_SET_MS;
  var lastTick = 0;
  var animationId = null;
  var running = false;
  var presetMin = 8;
  var presetSec = 0;

  var screenEl = document.getElementById('screen');
  var timeMainEl = document.getElementById('time-main');
  var timeMsEl = document.getElementById('time-ms');
  var btnStart = document.getElementById('btn-start');
  var btnClear = document.getElementById('btn-clear');
  var btnSet = document.getElementById('btn-set');
  var btnReset = document.getElementById('btn-reset');
  var eggWrap = document.getElementById('egg-wrap');
  var presetMinEl = document.getElementById('preset-min');
  var presetSecEl = document.getElementById('preset-sec');

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function pad3(n) {
    if (n < 10) return '00' + n;
    if (n < 100) return '0' + n;
    return String(n);
  }

  function msToDisplay(ms) {
    if (ms <= 0) {
      return { h: 0, m: 0, s: 0, ms: 0 };
    }
    var h = Math.floor(ms / 3600000);
    var m = Math.floor((ms % 3600000) / 60000);
    var s = Math.floor((ms % 60000) / 1000);
    var msPart = Math.floor(ms % 1000);
    return { h: h, m: m, s: s, ms: msPart };
  }

  function render() {
    var d = msToDisplay(remainingMs);
    timeMainEl.textContent = pad2(d.h) + ':' + pad2(d.m) + ':' + pad2(d.s);
    timeMsEl.textContent = '.' + pad3(d.ms);
  }

  function renderPreset() {
    presetMinEl.textContent = presetMin;
    presetSecEl.textContent = pad2(presetSec);
  }

  function tick(timestamp) {
    if (!lastTick) lastTick = timestamp;
    var elapsed = timestamp - lastTick;
    lastTick = timestamp;
    remainingMs = Math.max(0, remainingMs - elapsed);
    render();
    if (remainingMs <= 0) {
      running = false;
      lastTick = 0;
      btnStart.textContent = 'Start';
      screenEl.classList.add('blink-zero');
      return;
    }
    if (running) {
      animationId = requestAnimationFrame(tick);
    }
  }

  function startPause() {
    if (remainingMs <= 0) return;
    screenEl.classList.remove('blink-zero');
    if (running) {
      running = false;
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }
      btnStart.textContent = 'Start';
    } else {
      running = true;
      lastTick = 0;
      btnStart.textContent = 'Pause';
      animationId = requestAnimationFrame(tick);
    }
  }

  function resetToSetTime() {
    running = false;
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    lastTick = 0;
    remainingMs = setTimeMs;
    btnStart.textContent = 'Start';
    screenEl.classList.remove('blink-zero');
    render();
  }

  function clearTimer() {
    resetToSetTime();
  }

  function applySet() {
    setTimeMs = presetMin * 60000 + presetSec * 1000;
    remainingMs = setTimeMs;
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    running = false;
    lastTick = 0;
    btnStart.textContent = 'Start';
    screenEl.classList.remove('blink-zero');
    render();
    if (setTimeMs === EASTER_EGG_MS) {
      eggWrap.removeAttribute('hidden');
    } else {
      eggWrap.setAttribute('hidden', '');
    }
  }

  function presetMinPlus() {
    if (presetMin < 99) presetMin += 1;
    renderPreset();
  }

  function presetMinMinus() {
    if (presetMin > 0) presetMin -= 1;
    renderPreset();
  }

  function presetSecPlus() {
    if (presetSec < 59) presetSec += 1;
    else { presetSec = 0; presetMin = Math.min(99, presetMin + 1); }
    renderPreset();
  }

  function presetSecMinus() {
    if (presetSec > 0) presetSec -= 1;
    else if (presetMin > 0) { presetMin -= 1; presetSec = 59; }
    renderPreset();
  }

  btnStart.addEventListener('click', startPause);
  btnClear.addEventListener('click', clearTimer);
  btnReset.addEventListener('click', resetToSetTime);
  btnSet.addEventListener('click', applySet);
  document.getElementById('preset-min-plus').addEventListener('click', presetMinPlus);
  document.getElementById('preset-min-minus').addEventListener('click', presetMinMinus);
  document.getElementById('preset-sec-plus').addEventListener('click', presetSecPlus);
  document.getElementById('preset-sec-minus').addEventListener('click', presetSecMinus);

  render();
  renderPreset();
})();
