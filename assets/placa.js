(function () {
  'use strict';

  var PLACAS = [
    { n: '01', name: 'María Noel Maidana Kulesza', file: '01-noel.mp4' },
    { n: '02', name: 'Mateo Kesting Durand', file: '02-mateo.mp4' },
    { n: '03', name: 'Máximo Carpio', file: '03-maximo.mp4' },
    { n: '04', name: 'Milagros D\u2019Amico', file: '04-damico.mp4' },
    { n: '05', name: 'Camila Noemí Ríos', file: '05-camila.mp4' },
    { n: '06', name: 'Rachuán Florencio Gustavo Elías', file: '06-rachuan.mp4' },
    { n: '07', name: 'Lucrecia Corrales', file: '07-lucrecia.mp4' },
    { n: '08', name: 'Román Maximiliano Juárez', file: '08-roman.mp4' },
    { n: '09', name: 'Juan Pedro Vega Cruz', file: '09-juan.mp4' },
    { n: '10', name: 'Alejandra del Valle Ríos', file: '10-alejandra.mp4' }
  ];

  var video = document.getElementById('ig');
  var pos = document.getElementById('pos');
  var who = document.getElementById('who');
  var idx = 0;

  function show(i) {
    idx = (i + PLACAS.length) % PLACAS.length;
    var p = PLACAS[idx];
    video.pause();
    video.src = '../ig/' + p.file;
    video.load();
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
    pos.textContent = (idx + 1) + ' / ' + PLACAS.length;
    who.textContent = p.name;
    document.title = p.name + ' · TOYP 2026';
    if (history.replaceState) history.replaceState(null, '', '#' + p.n);
  }

  function fullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  document.getElementById('prev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('next').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  document.getElementById('fs').addEventListener('click', function (e) { e.stopPropagation(); fullscreen(); });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); show(idx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(idx - 1); }
    else if (e.key === 'f' || e.key === 'F' || e.key === 'Enter') fullscreen();
    else if (e.key >= '0' && e.key <= '9') {
      var d = e.key === '0' ? 10 : parseInt(e.key, 10);
      show(d - 1);
    }
  });

  var hideTimer = null;
  function wake() {
    document.body.classList.add('is-awake');
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { document.body.classList.remove('is-awake'); }, 3000);
  }
  document.addEventListener('mousemove', wake);
  document.addEventListener('keydown', wake);

  var start = 0;
  var h = (location.hash || '').replace('#', '');
  if (h) {
    for (var k = 0; k < PLACAS.length; k++) if (PLACAS[k].n === h) start = k;
  }
  show(start);
})();
