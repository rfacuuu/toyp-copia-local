(function () {
  'use strict';

  var TESTIMONIOS = [
    { n: '01', name: 'María Noel Maidana Kulesza', file: '01-noel.mp4', dur: '2:55', vert: false },
    { n: '02', name: 'Mateo Kesting Durand', file: '02-mateo.mp4', dur: '3:00', vert: false },
    { n: '03', name: 'Máximo Carpio', file: '03-maximo.mp4', dur: '2:54', vert: false },
    { n: '04', name: 'Milagros D\u2019Amico', file: '04-damico.mp4', dur: '1:41', vert: false },
    { n: '05', name: 'Camila Noemí Ríos', file: '05-camila.mp4', dur: '2:56', vert: false },
    { n: '06', name: 'Rachuán Florencio Gustavo Elías', file: '06-rachuan.mp4', dur: '2:49', vert: true },
    { n: '07', name: 'Lucrecia Corrales', file: '07-lucrecia.mp4', dur: '2:58', vert: true },
    { n: '09', name: 'Juan Pedro Vega Cruz', file: '09-juan.mp4', dur: '2:50', vert: false },
    { n: '10', name: 'Alejandra del Valle Ríos', file: '10-alejandra.mp4', dur: '1:56', vert: false }
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function video(t) {
    var v = document.createElement('video');
    // En la copia local los videos se cargan recién cuando la tarjeta se acerca
    // a la pantalla: una máquina floja no tiene que abrir nueve archivos de una.
    v.setAttribute('data-src', 'media/' + t.file);
    v.controls = true;
    v.preload = 'none';
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.setAttribute('aria-label', 'Testimonio de ' + t.name);
    return v;
  }

  function card(t) {
    var article = el('article', 'card' + (t.vert ? ' v' : ''));
    var media = el('div', 'media');
    media.appendChild(video(t));
    if (t.vert) {
      var side = el('div', 'side');
      side.appendChild(el('span', 'cat', 'Testimonio · TOYP 2026'));
      side.appendChild(el('h3', 'name', t.name));
      side.appendChild(el('span', 'cap', t.dur));
      article.appendChild(media);
      article.appendChild(side);
    } else {
      var head = el('div', 'head');
      head.appendChild(el('span', 'cat', 'Testimonio · TOYP 2026'));
      head.appendChild(el('h3', 'name', t.name));
      article.appendChild(head);
      article.appendChild(media);
      article.appendChild(el('span', 'cap', t.dur));
    }
    return article;
  }

  var cards = document.getElementById('cards');
  TESTIMONIOS.forEach(function (t) { cards.appendChild(card(t)); });

  function activate(v) {
    if (!v.getAttribute('src') && v.getAttribute('data-src')) {
      v.setAttribute('src', v.getAttribute('data-src'));
      v.preload = 'metadata';
      v.load();
    }
  }
  var perezosos = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { activate(e.target); io.unobserve(e.target); }
      });
    }, { rootMargin: '400px' });
    for (var q = 0; q < perezosos.length; q++) io.observe(perezosos[q]);
  } else {
    for (var q2 = 0; q2 < perezosos.length; q2++) activate(perezosos[q2]);
  }

  // rotativa: los aliados salen de assets/sponsors-data.js
  var grid = document.getElementById('sponsorGrid');
  if (grid && window.SPONSORS) {
    window.SPONSORS.forEach(function (s) {
      var tile = el('div', 'tile' + (s.light ? ' is-light' : ''));
      var img = document.createElement('img');
      img.src = 'img/' + s.file;
      img.alt = s.name;
      tile.appendChild(img);
      grid.appendChild(tile);
    });
  }

  // rotativa
  var stage = document.getElementById('rotStage');
  var pages = stage.querySelectorAll('.rot-page');
  var dots = document.getElementById('rotDots').children;
  var label = document.getElementById('rotLabel');
  var idx = 0;
  function show(i) {
    idx = i % pages.length;
    for (var k = 0; k < pages.length; k++) {
      pages[k].classList.toggle('is-on', k === idx);
      dots[k].classList.toggle('is-on', k === idx);
    }
  }
  setInterval(function () { show(idx + 1); }, 4500);

  // modo pantalla
  var btn = document.getElementById('screenBtn');
  btn.addEventListener('click', function () {
    var on = document.body.classList.toggle('is-screen');
    btn.textContent = on ? 'Cerrar' : 'Modo pantalla';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    label.textContent = on ? 'Rotativa' : 'Rotativa de marcas: JCI Salta y TOYP 2026, después los aliados. Cambia cada 4,5 segundos';
    if (on && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    } else if (!on && document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    }
  });
})();
