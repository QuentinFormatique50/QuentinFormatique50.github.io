(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    /* Ombre du header au scroll */
    var header = document.querySelector('.site-header');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 8);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    /* Menu mobile */
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.querySelector('#nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      });

      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
          toggle.setAttribute('aria-label', 'Ouvrir le menu');
        });
      });
    }

    /* Année du copyright */
    var year = document.querySelector('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());

    /* Apparition douce des blocs */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add('in'); });
    }

    /* Formulaire de contact (Web3Forms) */
    var form = document.querySelector('#contact-form');
    if (!form) return;

    var status = form.querySelector('.form-status');
    var submit = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var keyInput = form.querySelector('input[name="access_key"]');
      var key = keyInput ? keyInput.value.trim() : '';
      if (!key || key.indexOf('YOUR_') === 0) {
        showStatus('error', "Le formulaire n'est pas encore configuré. Écrivez directement à quentinformatique50@proton.me.");
        return;
      }

      var originalLabel = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Envoi…';
      showStatus('', '');

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && result.data.success) {
            form.reset();
            showStatus('ok', 'Merci ! Votre demande a bien été envoyée. Je vous réponds sous 24 h ouvrées.');
          } else {
            throw new Error(result.data.message || 'Erreur inconnue');
          }
        })
        .catch(function () {
          showStatus('error', "L'envoi a échoué. Réessayez ou écrivez à quentinformatique50@proton.me.");
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = originalLabel;
        });
    });

    function showStatus(type, message) {
      status.className = 'form-status';
      status.textContent = message;
      if (type) status.classList.add(type === 'ok' ? 'ok' : 'err');
    }
  });
})();
