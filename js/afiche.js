document.addEventListener('DOMContentLoaded', function () {
  const enlace = document.querySelector('[data-lightbox]');
  const lightbox = document.getElementById('lightboxAfiche');
  const imagen = lightbox ? lightbox.querySelector('.lightbox-img') : null;
  const botonCerrar = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (!enlace || !lightbox || !imagen || !botonCerrar) {
    return;
  }

  let ultimoFoco = null;

  const abrir = function (evento) {
    evento.preventDefault();
    ultimoFoco = document.activeElement;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    botonCerrar.focus();
  };

  const cerrar = function () {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    if (ultimoFoco) {
      ultimoFoco.focus();
    }
  };

  enlace.addEventListener('click', abrir);
  botonCerrar.addEventListener('click', cerrar);

  lightbox.addEventListener('click', function (evento) {
    if (evento.target === lightbox) {
      cerrar();
    }
  });

  document.addEventListener('keydown', function (evento) {
    if (evento.key === 'Escape' && lightbox.classList.contains('is-open')) {
      cerrar();
    }
  });
});
