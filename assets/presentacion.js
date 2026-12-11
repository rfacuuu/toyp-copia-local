(function () {
  'use strict';

  // Orden de Guada. Cada premiado tiene su video y su placa.
  // Román ya tiene video: entra entre Lucrecia y Juan como los demás.
  var PREMIADOS = [
    { n: '01', name: 'María Noel Maidana Kulesza', video: '01-noel.mp4', subs: 1, ig: '01-noel.mp4', dur: '2:00' },
    { n: '02', name: 'Mateo Kesting Durand', video: '02-mateo.mp4', subs: 1, ig: '02-mateo.mp4', dur: '1:55', rate: 1 },
    { n: '03', name: 'Máximo Carpio', video: '03-maximo.mp4', subs: 1, ig: '03-maximo.mp4', dur: '1:59' },
    { n: '04', name: 'Milagros D\u2019Amico', video: '04-damico.mp4', subs: 1, ig: '04-damico.mp4', dur: '1:41' },
    { n: '05', name: 'Camila Noemí Ríos', video: '05-camila.mp4', ig: '05-camila.mp4', dur: '1:56' },
    { n: '06', name: 'Rachuán Florencio Gustavo Elías', video: '06-rachuan.mp4', clean: '06-rachuan-clean.mp4', cues: '06.json', subs: 1, vert: 1, ig: '06-rachuan.mp4', dur: '1:58' },
    { n: '07', name: 'Lucrecia Corrales', video: '07-lucrecia.mp4', clean: '07-lucrecia-clean.mp4', cues: '07.json', vert: 1, ig: '07-lucrecia.mp4', dur: '1:59' },
    { n: '08', name: 'Román Maximiliano Juárez', video: '08-roman.mp4', subs: 1, ig: '08-roman.mp4', dur: '1:58' },
    { n: '09', name: 'Juan Pedro Vega Cruz', video: '09-juan.mp4', subs: 1, ig: '09-juan.mp4', dur: '1:57' },
    { n: '10', name: 'Alejandra del Valle Ríos', video: '10-alejandra.mp4', ig: '10-alejandra.mp4', dur: '1:56' }
  ];

  // Recorrido de la ceremonia: video, placa, video, placa...
  var STEPS = [];
  // Pedido de Facu: la placa animada con logos va ANTES del video y se repite
  // después del video. Sin video (Román) va una sola placa.
  PREMIADOS.forEach(function (p) {
    STEPS.push({ type: 'placa', p: p });
    if (p.video) STEPS.push({ type: 'video', p: p });
    if (p.video) STEPS.push({ type: 'placa', p: p });
  });

  var player = document.getElementById('player');
  var ig = document.getElementById('ig');
  var stage = document.getElementById('stage');
  var placaStage = document.getElementById('placaStage');
  var pos = document.getElementById('pos');
  var who = document.getElementById('who');
  var kind = document.getElementById('kind');
  var hud = document.getElementById('hud');
  var hint = document.getElementById('hint');
  var idx = 0;
  var hideTimer = null;
  var gate = document.getElementById('gate');
  var gateBtn = document.getElementById('gateBtn');
  var gateArt = document.getElementById('gateArt');
  var started = false;

  // Si la portada carga, ocupa toda la pantalla y se saca el cartel provisorio.
  // Si falta el archivo, queda la portada provisoria y el botón Empezar.
  function markArt() {
    if (!gate || !gateArt) return;
    if (gateArt.naturalWidth > 0) { gateArt.style.display = ''; gate.classList.add('has-art'); }
    else gate.classList.remove('has-art');
  }
  if (gateArt) {
    if (gateArt.complete) markArt();
    gateArt.addEventListener('load', markArt);
    gateArt.addEventListener('error', function () {
      // sin archivo de portada: se esconde la imagen rota y queda el cartel provisorio
      if (gate) gate.classList.remove('has-art');
      gateArt.style.display = 'none';
    });
  }
  // Velocidad: el video de Mateo va más rápido por pedido de la organización.
  // El botón del HUD permite cambiarla en vivo sin tocar los archivos.
  var RATES = [1, 1.25, 1.5];
  // Pedido de Facu: todos los videos a 1,25. Se hace con playbackRate, sin reencodear.
  // Mateo ya viene horneado a 1,25, asi que su rate es 1 para no quedar a 1,56.
  var DEFAULT_RATE = 1.25;
  var rateOverride = null; // null = la velocidad que trae cada video
  var speedBtn = document.getElementById('speed');

  function effectiveRate(p) {
    if (rateOverride != null) return rateOverride;
    return (p && p.rate != null) ? p.rate : DEFAULT_RATE;
  }

  function applyRate(p) {
    var r = effectiveRate(p);
    player.defaultPlaybackRate = r;
    player.preservesPitch = true;
    player.mozPreservesPitch = true;
    player.webkitPreservesPitch = true;
    player.playbackRate = r;
    if (speedBtn) speedBtn.textContent = String(r).replace('.', ',') + '×';
  }

  function playVideo() {
    applyRate(currentP());
    var pr = player.play();
    if (pr && pr.catch) {
      pr.then(function () { hint.classList.remove('is-on'); })
        .catch(function () { hint.classList.add('is-on'); });
    }
  }

  function currentP() {
    var s = STEPS[idx];
    return s ? s.p : null;
  }

  // Un solo toque habilita el audio para todo el recorrido: sin eso el navegador
  // deja el primer video en pausa y la proyección queda clavada en el paso 1.
  // La galería de la portada se apaga al arrancar: no gasta placa de video
  // durante los videos y no se queda con ningún clic ni tecla.
  function dropGaleria() {
    try {
      if (window.__toypGaleriaDestroy) { window.__toypGaleriaDestroy(); window.__toypGaleriaDestroy = null; }
    } catch (e) {}
  }

  function unlock() {
    if (started) return;
    started = true;
    if (gate) gate.hidden = true;
    dropGaleria();
    hint.classList.remove('is-on');
    if (currentP() && STEPS[idx].type === 'video') playVideo();
  }

  function fmtEff(p) {
    if (!p || !p.dur) return '';
    var parts = p.dur.split(':');
    var secs = (+parts[0]) * 60 + (+parts[1]);
    var r = effectiveRate(p) || 1;
    secs = Math.round(secs / r);
    return Math.floor(secs / 60) + ':' + ('0' + (secs % 60)).slice(-2);
  }

  function setSide(p) {
    document.getElementById('sideName').textContent = p.name;
    document.getElementById('sideCap').textContent = 'Testimonio \u00b7 ' + fmtEff(p);
  }

  // Subtítulos grandes en el panel, sincronizados con el audio.
  // La pista es un JSON con los mismos tiempos del render quemado.
  var cueList = [];
  function setCues(p) {
    var side = document.getElementById('side');
    var cueEl = document.getElementById('sideCue');
    cueEl.innerHTML = '';
    cueEl.removeAttribute('data-cur');
    cueList = [];
    if (!p.cues) { side.classList.add('no-cues'); return; }
    side.classList.remove('no-cues');
    // Sin internet: los subtítulos vienen embebidos en subs/cues.js
    var data = (window.TOYP_CUES || {})[p.cues];
    if (!data || !data.length) { side.classList.add('no-cues'); return; }
    cueList = data;
    paintCue();  // si la pista llega después de un seek o de una pausa, pinta igual
  }

  function paintCue() {
    if (!cueList.length) return;
    var t = player.currentTime, c = null;
    for (var k = 0; k < cueList.length; k++) {
      if (t >= cueList[k].a - 0.04 && t <= cueList[k].b + 0.04) { c = cueList[k]; break; }
    }
    var el = document.getElementById('sideCue');
    var html = c ? c.h : '';
    if (el.getAttribute('data-cur') !== html) {
      el.innerHTML = html;
      el.setAttribute('data-cur', html);
    }
  }
  player.addEventListener('timeupdate', paintCue);
  player.addEventListener('seeked', paintCue);

  function show(i) {
    idx = (i + STEPS.length) % STEPS.length;
    var s = STEPS[idx];
    var p = s.p;

    if (s.type === 'video') {
      placaStage.hidden = true;
      stage.hidden = false;
      ig.pause();
      player.pause();
      try { player.currentTime = 0; } catch (e) {}
      player.src = '../media/' + (p.clean || p.video);
      player.load();
      applyRate(p);
      delete player.dataset.userPaused;
      playVideo();
      stage.classList.toggle('no-fade', !!p.subs);
      stage.classList.toggle('is-vert', !!p.vert);
      if (p.vert) setSide(p);
      setCues(p);
      // la orientación real manda: si el archivo es vertical (1080x1920) va a la izquierda
      // con la ficha al costado, aunque la lista no lo marque
      player.onloadedmetadata = function () {
        applyRate(p);
        var isV = player.videoWidth > 0 && player.videoHeight > player.videoWidth;
        stage.classList.toggle('is-vert', isV);
        if (isV) setSide(p);
      };
      kind.textContent = 'video ' + fmtEff(p);
    } else {
      player.pause();
      try { player.currentTime = 0; } catch (e) {}
      stage.hidden = true;
      stage.classList.remove('is-vert');
      placaStage.hidden = false;
      if (ig.getAttribute('src') !== '../ig/' + p.ig) {
        ig.src = '../ig/' + p.ig;
        ig.load();
      }
      var pi = ig.play();
      if (pi && pi.catch) pi.catch(function () {});
      kind.textContent = 'placa';
    }

    pos.textContent = (idx + 1) + ' / ' + STEPS.length;
    who.textContent = p.name;
    document.title = p.name + ' · TOYP 2026';
    wake();
  }

  function wake() {
    document.body.classList.remove('is-idle');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      var playing = (STEPS[idx] && STEPS[idx].type === 'video' && !player.paused) || STEPS[idx].type === 'placa';
      if (playing) document.body.classList.add('is-idle');
    }, 3200);
  }

  // Al terminar el video, entra la placa de ese premiado.
  player.addEventListener('ended', function () {
    if (STEPS[idx] && STEPS[idx].type === 'video') show(idx + 1);
  });

  document.getElementById('prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  document.getElementById('fs').addEventListener('click', function (e) { e.stopPropagation(); fullscreen(); });
  if (gateBtn) gateBtn.addEventListener('click', unlock);
  if (gate) gate.addEventListener('click', function (e) {
    // Arrastrar la galería de la portada no arranca el recorrido: solo el botón o una tecla.
    if (e.target && e.target.closest && e.target.closest('.gate-galeria')) return;
    unlock();
  });
  // el cartel de "tocá para reproducir" ahora sí hace algo
  hint.addEventListener('click', function (e) { e.stopPropagation(); unlock(); playVideo(); });
  if (speedBtn) speedBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    var cur = effectiveRate(currentP());
    var i = RATES.indexOf(cur);
    rateOverride = RATES[(i + 1) % RATES.length];
    applyRate(currentP());
  });

  stage.addEventListener('click', function () {
    if (player.paused) { delete player.dataset.userPaused; playVideo(); }
    else { player.dataset.userPaused = '1'; player.pause(); }
  });
  placaStage.addEventListener('click', function (e) {
    if (e.target.closest('.p-brand') || e.target.closest('.p-ig')) fullscreen();
  });

  function fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {});
  }

  document.addEventListener('keydown', function (e) {
    // En la portada cualquier tecla solo arranca; no salta de paso.
    if (!started) { unlock(); return; }
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(idx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(idx - 1); }
    else if (e.key === 'f' || e.key === 'F' || e.key === 'Enter') fullscreen();
    else if (e.key >= '0' && e.key <= '9') {
      var d = e.key === '0' ? 10 : parseInt(e.key, 10);
      for (var k = 0; k < STEPS.length; k++) {
        if (STEPS[k].p.n === (d < 10 ? '0' + d : '10') && STEPS[k].type === 'video') { show(k); return; }
      }
    }
  });

  document.addEventListener('mousemove', wake);

  var start = 0;
  var h = (location.hash || '').replace('#', '');
  if (h) for (var k = 0; k < STEPS.length; k++) if (STEPS[k].p.n === h) { start = k; break; }
  show(start);

  // En la copia local el lanzador abre el navegador con el audio habilitado y
  // agrega ?auto=1: ahí el recorrido arranca solo, sin portada ni clic.
  // Si el navegador bloquea el audio igual, el video muestra "Tocá para reproducir".
  (function autoStart() {
    if (started) return;
    var auto = /[?&]auto=1/.test(location.search);
    if (auto) {
      started = true;
      if (gate) gate.hidden = true;
      dropGaleria();
      hint.classList.remove('is-on');
      return;
    }
    if (!STEPS[start] || STEPS[start].type !== 'video') return;
    var pr = player.play();
    if (!pr || !pr.then) return;
    pr.then(function () {
      started = true;
      if (gate) gate.hidden = true;
      hint.classList.remove('is-on');
    }).catch(function () { /* el navegador pidió un toque: se usa la portada */ });
  })();
})();
