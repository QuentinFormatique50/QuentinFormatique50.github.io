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

    /* Carte Google Maps chargée uniquement après un clic (pas de cookie avant consentement) */
    var mapPlaceholder = document.querySelector('[data-map]');
    if (mapPlaceholder) {
      var mapButton = mapPlaceholder.querySelector('[data-map-load]');
      if (mapButton) {
        mapButton.addEventListener('click', function () {
          var mapSrc = mapButton.getAttribute('data-map-src');
          if (!mapSrc) return;
          var iframe = document.createElement('iframe');
          iframe.src = mapSrc;
          iframe.title = 'Carte Google Maps — accès au local';
          iframe.loading = 'lazy';
          iframe.allowFullscreen = true;
          iframe.referrerPolicy = 'no-referrer-when-downgrade';
          mapPlaceholder.replaceWith(iframe);
        });
      }
    }

    /* Formulaire de contact (FormSubmit) */
    var form = document.querySelector('#contact-form');
    if (!form) return;

    var status = form.querySelector('.form-status');
    var submit = form.querySelector('button[type="submit"]');
    var endpoint = form.action.replace('https://formsubmit.co/', 'https://formsubmit.co/ajax/');
    var originalLabel = submit.textContent;
    var sending = false;
    var slowTimer = null;

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (sending) return;
      sending = true;

      submit.disabled = true;
      submit.setAttribute('aria-busy', 'true');
      submit.textContent = 'Envoi en cours…';
      showStatus('pending', "Envoi en cours… Merci de patienter, cela peut prendre quelques dizaines de secondes. Ne rechargez pas la page.");
      slowTimer = window.setTimeout(function () {
        showStatus('pending', "L'envoi prend un peu plus de temps que prévu. Merci de patienter encore, ne rechargez pas la page.");
      }, 15000);

      var payload = {};
      new FormData(form).forEach(function (value, key) {
        payload[key] = value;
      });

      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok, data: data };
          });
        })
        .then(function (result) {
          if (result.ok && String(result.data.success) === 'true') {
            form.reset();
            showStatus('ok', 'Merci ! Votre demande a bien été envoyée. Je vous réponds sous 24 h ouvrées.');
            return;
          }
          var message = result.data.message || '';
          if (/activation/i.test(message)) {
            showStatus('err', "Le formulaire n'est pas encore actif. Écrivez directement à quentinformatique50@proton.me.");
            return;
          }
          throw new Error(message || 'Erreur inconnue');
        })
        .catch(function () {
          showStatus('err', "L'envoi a échoué. Réessayez ou écrivez à quentinformatique50@proton.me.");
        })
        .finally(function () {
          window.clearTimeout(slowTimer);
          sending = false;
          submit.disabled = false;
          submit.removeAttribute('aria-busy');
          submit.textContent = originalLabel;
        });
    });

    function showStatus(type, message) {
      status.className = 'form-status';
      status.textContent = message;
      if (type) status.classList.add(type);
    }
  });
})();
