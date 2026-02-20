/**
 * Golden Hour Reflections – Shared behavior
 * Mobile nav, gallery filters, lightbox, contact form
 */

(function () {
  'use strict';

  // ---------- Mobile nav toggle ----------
  var navToggle = document.querySelector('.nav-toggle');
  var navList = document.querySelector('.nav-list');

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      var isOpen = navList.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
      navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    // Close nav when a link is clicked (for in-page or same-site nav)
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  // ---------- Gallery filters ----------
  var filterBtns = document.querySelectorAll('.filter-btn');
  var galleryItems = document.querySelectorAll('.gallery-item');

  if (filterBtns.length && galleryItems.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        galleryItems.forEach(function (item) {
          var category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });

    // If URL hash matches a category, activate that filter on load
    var hash = window.location.hash.slice(1);
    if (hash && ['reflections', 'low-angle', 'props', 'silhouettes', 'blue-landscapes'].indexOf(hash) !== -1) {
      var matchBtn = document.querySelector('.filter-btn[data-filter="' + hash + '"]');
      if (matchBtn) {
        matchBtn.click();
      }
    }
  }

  // ---------- Lightbox ----------
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lightboxPrev = document.getElementById('lightbox-prev');
  var lightboxNext = document.getElementById('lightbox-next');

  if (lightbox && lightboxImg) {
    var items = document.querySelectorAll('.gallery-item[data-src]');
    var currentIndex = 0;

    function openLightbox(index) {
      var item = items[index];
      if (!item) return;
      currentIndex = index;
      var src = item.getAttribute('data-src');
      var caption = item.getAttribute('data-caption') || '';
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', caption);
      lightboxCaption.textContent = caption;
      lightbox.classList.add('is-open');
      lightbox.removeAttribute('hidden');
      lightboxClose.focus();
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('hidden', '');
      document.body.style.overflow = '';
    }

    function showPrev() {
      var prev = currentIndex - 1;
      if (prev < 0) prev = items.length - 1;
      openLightbox(prev);
    }

    function showNext() {
      var next = currentIndex + 1;
      if (next >= items.length) next = 0;
      openLightbox(next);
    }

    items.forEach(function (item, index) {
      item.addEventListener('click', function () {
        openLightbox(index);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', showPrev);
    if (lightboxNext) lightboxNext.addEventListener('click', showNext);

    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    });
  }

  // ---------- Contact form ----------
  // Form uses mailto: by default. To use Formspree instead, set form action to
  // https://formspree.io/f/YOUR_FORM_ID and method="POST", and optionally
  // prevent default and submit via fetch() here.
  var contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function () {
      // Optional: if switching to Formspree, prevent default and POST via fetch
      // e.preventDefault(); fetch(contactForm.action, { method: 'POST', body: new FormData(contactForm) });
    });
  }
})();
