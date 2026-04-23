/* =========================================================
   CAPASSO — Sanitär- & Heizungstechnik
   Interactive Behaviors
   ========================================================= */

(function () {
  'use strict';

  /* ---------- Sticky header state ---------- */
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 12) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile burger ---------- */
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      })
    );
  }

  /* ---------- Active nav link via IntersectionObserver ---------- */
  const links = document.querySelectorAll('.nav__link');
  const sectionIds = ['home', 'leistungen', 'ueber-uns', 'referenzen', 'kontakt'];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => {
            const isActive = l.getAttribute('href') === `#${id}`;
            l.classList.toggle('nav__link--active', isActive);
          });
        }
      });
    },
    { threshold: 0.45, rootMargin: '-20% 0px -40% 0px' }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ---------- Reveal-on-scroll ---------- */
  const selectors = [
    '.section__head', '.svc-card', '.about__media', '.about__content',
    '.ref-card', '.contact-card'
  ];
  const revealables = document.querySelectorAll(selectors.join(','));
  revealables.forEach((el, i) => {
    el.classList.add('reveal');
    const delayIdx = (i % 4) + 1;
    el.setAttribute('data-delay', String(delayIdx));
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealables.forEach((el) => revealObserver.observe(el));

  /* ---------- Subtle parallax for hero image ---------- */
  const heroImg = document.querySelector('.hero__image');
  if (heroImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let rafId = null;
    const parallax = () => {
      const y = Math.min(window.scrollY, 800);
      heroImg.style.transform = `translateY(${y * 0.15}px) scale(${1 + y * 0.00008})`;
      rafId = null;
    };
    window.addEventListener(
      'scroll',
      () => {
        if (rafId == null) rafId = requestAnimationFrame(parallax);
      },
      { passive: true }
    );
  }

  /* ---------- Card tilt (pointer devices only) ---------- */
  const supportsHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (supportsHover) {
    const tiltCards = document.querySelectorAll('.svc-card');
    tiltCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 6;
        const y = ((e.clientY - r.top) / r.height - 0.5) * -6;
        card.style.transform = `translateY(-8px) rotateX(${y}deg) rotateY(${x}deg)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
})();
