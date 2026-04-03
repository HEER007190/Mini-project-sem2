/**
 * NeuralNex — script.js
 * Works across all pages:
 *  - Navbar shrink on scroll
 *  - Scroll-triggered fade-in animations
 *  - Contact form mock submission
 */

document.addEventListener('DOMContentLoaded', () => {

  const navbar = document.getElementById('mainNav');
  const fadeEls = document.querySelectorAll('.fade-in');
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  /* ─── NAVBAR: shrink on scroll ──────────────────────── */
  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ─── FADE-IN on scroll (IntersectionObserver) ──────── */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 0.1}s`;
    observer.observe(el);
  });

  /* ─── MOBILE NAV: close on link click ───────────────── */
  document.querySelectorAll('#navMenu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const bsCollapse = document.getElementById('navMenu');
      if (bsCollapse && bsCollapse.classList.contains('show')) {
        bootstrap.Collapse.getInstance(bsCollapse)?.hide();
      }
    });
  });

  /* ─── CONTACT FORM mock submit ──────────────────────── */
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending…';

      setTimeout(() => {
        form.reset();
        form.classList.remove('was-validated');
        btn.disabled = false;
        btn.innerHTML = 'Send Message <i class="bi bi-send ms-2"></i>';
        if (successMsg) {
          successMsg.classList.remove('d-none');
          setTimeout(() => successMsg.classList.add('d-none'), 5000);
        }
      }, 1400);
    });
  }

});
