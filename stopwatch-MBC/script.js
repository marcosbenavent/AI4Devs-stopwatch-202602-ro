(function () {
  var DEFAULT_SET_MS = 8 * 60 * 1000; // 00:08:00 por defecto (Clear siempre aquí)

  var setTimeMs = DEFAULT_SET_MS; // último tiempo fijado con Set (botón Reset)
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

  /** @description Formatea un número a 2 dígitos con cero a la izquierda. */
  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  /** @description Formatea un número a 3 dígitos (para milisegundos). */
  function pad3(n) {
    if (n < 10) return '00' + n;
    if (n < 100) return '0' + n;
    return String(n);
  }

  /** @description Convierte milisegundos a objeto { h, m, s, ms } para la pantalla. */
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

  /** @description Actualiza la pantalla principal con el tiempo restante (HH:MM:SS y .000). */
  function render() {
    var d = msToDisplay(remainingMs);
    timeMainEl.textContent = pad2(d.h) + ':' + pad2(d.m) + ':' + pad2(d.s);
    timeMsEl.textContent = '.' + pad3(d.ms);
  }

  /** @description Muestra u oculta el easter egg según preset sea exactamente 3:00. */
  function updateEggVisibility() {
    if (presetMin === 3 && presetSec === 0) {
      eggWrap.removeAttribute('hidden');
    } else {
      eggWrap.setAttribute('hidden', '');
    }
  }

  /** @description Actualiza los valores de preset en la UI y la visibilidad del easter egg. */
  function renderPreset() {
    presetMinEl.textContent = presetMin;
    presetSecEl.textContent = pad2(presetSec);
    updateEggVisibility();
  }

  /** @description Un frame del cronómetro: resta elapsed y actualiza la pantalla; al llegar a cero para y parpadea. */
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

  /** @description Alterna entre arrancar y pausar el cronómetro (botón Start/Pause). */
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

  /** Reset verde: vuelve al último tiempo fijado con Set */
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

  /** Clear rojo: siempre 00:08:00 */
  function clearTimer() {
    running = false;
    if (animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
    lastTick = 0;
    remainingMs = DEFAULT_SET_MS;
    btnStart.textContent = 'Start';
    screenEl.classList.remove('blink-zero');
    render();
  }

  /** @description Fija el tiempo actual del preset como nuevo inicio (Set) y actualiza visibilidad del egg. */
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
    updateEggVisibility();
  }

  /** @description Incrementa los minutos del preset (clamp 99). */
  function presetMinPlus() {
    if (presetMin < 99) presetMin += 1;
    renderPreset();
  }

  /** @description Decrementa los minutos del preset (clamp 0). */
  function presetMinMinus() {
    if (presetMin > 0) presetMin -= 1;
    renderPreset();
  }

  /** @description Incrementa los segundos del preset; clampa en 99:59 (no wrap). */
  function presetSecPlus() {
    if (presetMin === 99 && presetSec === 59) return;
    if (presetSec < 59) {
      presetSec += 1;
    } else {
      presetSec = 0;
      if (presetMin < 99) presetMin += 1;
    }
    renderPreset();
  }

  /** @description Decrementa los segundos del preset (wrap a 59 al bajar de 0 en segundos). */
  function presetSecMinus() {
    if (presetSec > 0) presetSec -= 1;
    else if (presetMin > 0) {
      presetMin -= 1;
      presetSec = 59;
    }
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
