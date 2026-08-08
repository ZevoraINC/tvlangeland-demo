/* T.V. Langeland — motion */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    /[?&]static=1/.test(window.location.search);
  if (/[?&]flat=1/.test(window.location.search)) {
    document.documentElement.classList.add('flat');
    reduce = true;
  }

  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  var onScroll = function () { nav.classList.toggle('vast', window.scrollY > 16); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') {
      links.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  if (reduce || typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  /* hero entrance */
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.hero-frame', { scale: 1.04, opacity: 0, duration: 1.2 }, 0.1)
    .from('.hero-titel .regel > span', { yPercent: 112, duration: 1, stagger: 0.13 }, 0.3)
    .from('.hero-sub, .hero-acties', { y: 22, opacity: 0, duration: 0.9, stagger: 0.14 }, 0.85)
    .from('.scorebord span', { y: 24, opacity: 0, duration: 0.7, stagger: 0.09 }, 1.05);

  /* slow ken burns on the park */
  gsap.to('.hero-bg img', {
    scale: 1.0, duration: 14, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  /* section-head reveals */
  gsap.utils.toArray('.kop.reveal, .intro.reveal').forEach(function (el) {
    gsap.from(el, {
      y: 28, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    });
  });

  /* cards & rows with per-group stagger */
  [['.tarief-kaart', '.tarieven'], ['.trainer', '.trainers'], ['.agenda-lijst li', '.agenda-lijst']].forEach(function (pair) {
    gsap.utils.toArray(pair[0]).forEach(function (el, i) {
      gsap.from(el, {
        y: 34, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: pair[1], start: 'top 84%', once: true }
      });
    });
  });

  /* club photo shadow pop */
  gsap.from('.club-foto', {
    x: 40, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '.club-foto', start: 'top 84%', once: true }
  });
})();
