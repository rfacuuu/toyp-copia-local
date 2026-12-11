(function () {
  'use strict';

  // Las marcas salen de assets/sponsors-data.js: sumar una es agregar el archivo
  // a /img y una línea en ese archivo.
  var stage = document.getElementById('brandStage');
  if (stage && window.SPONSORS) {
    window.SPONSORS.forEach(function (s) {
      var slide = document.createElement('div');
      slide.className = 'slide' + (s.light ? ' is-light' : '');
      var img = document.createElement('img');
      img.src = '../img/' + s.file;
      img.alt = s.name;
      var name = document.createElement('p');
      name.className = 'name';
      name.textContent = s.name;
      slide.appendChild(img);
      slide.appendChild(name);
      stage.appendChild(slide);
    });
  }

  var slides = document.querySelectorAll('.slide');
  var idx = 0;

  function show(i) {
    idx = i % slides.length;
    for (var k = 0; k < slides.length; k++) {
      slides[k].classList.toggle('is-on', k === idx);
    }
  }

  var timer = setInterval(function () { show(idx + 1); }, 4500);

  function fullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(function () {});
    } else if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  }

  document.addEventListener('click', fullscreen);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'f' || e.key === 'F' || e.key === 'Enter') fullscreen();
    else if (e.key === 'ArrowRight') { clearInterval(timer); show(idx + 1); }
  });
})();
