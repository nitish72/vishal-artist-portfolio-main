/* =========================================================
   VISHAL KUMAR RAJBHAR — PORTFOLIO JS
   Vanilla JS · No dependencies
   ========================================================= */

'use strict';

// ── Theme Initialization (Runs immediately to prevent flicker) ──
(function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    document.documentElement.classList.add('light-theme'); // Use documentElement to ensure style resolves instantly
    document.addEventListener('DOMContentLoaded', () => {
      document.body.classList.add('light-theme');
    });
  }
})();

/* ---- Utility: debounce ---- */
function debounce(fn, ms) {
  let t;
  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
}

/* -------- DOM Ready -------- */
document.addEventListener('DOMContentLoaded', () => {

  // ── Theme Switcher Logic ──────────────────────────────────
  const themeToggle = document.getElementById('themeToggle');
  const moonIcon    = themeToggle?.querySelector('.moon-icon');
  const sunIcon     = themeToggle?.querySelector('.sun-icon');

  function updateThemeUI(isLight) {
    if (isLight) {
      document.body.classList.add('light-theme');
      document.documentElement.classList.add('light-theme');
      if (moonIcon) moonIcon.style.display = 'none';
      if (sunIcon) sunIcon.style.display = 'block';
      themeToggle?.setAttribute('aria-label', 'Toggle dark theme');
      themeToggle?.setAttribute('aria-pressed', 'true');
    } else {
      document.body.classList.remove('light-theme');
      document.documentElement.classList.remove('light-theme');
      if (moonIcon) moonIcon.style.display = 'block';
      if (sunIcon) sunIcon.style.display = 'none';
      themeToggle?.setAttribute('aria-label', 'Toggle light theme');
      themeToggle?.setAttribute('aria-pressed', 'false');
    }
  }

  // Match system or local storage saved theme
  const initialThemeIsLight = document.body.classList.contains('light-theme') || 
                              document.documentElement.classList.contains('light-theme');
  updateThemeUI(initialThemeIsLight);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = !document.body.classList.contains('light-theme');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      updateThemeUI(isLight);
    });
  }

  // ── Footer Year ──────────────────────────────────────────
  const yr = document.getElementById('footerYear');
  if (yr) yr.textContent = new Date().getFullYear();

  // ── Custom Cursor (desktop) ───────────────────────────────
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');

  if (cursor && follower && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let mx = 0, my = 0, fx = 0, fy = 0;
    let rafId;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursor.style.left = mx + 'px';
      cursor.style.top  = my + 'px';
    });

    function animateFollower() {
      fx += (mx - fx) * 0.12;
      fy += (my - fy) * 0.12;
      follower.style.left = fx + 'px';
      follower.style.top  = fy + 'px';
      rafId = requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Expand follower on interactive elements
    const hoverTargets = document.querySelectorAll(
      'a, button, .art-card, .comm-card, .contact-link, .ig-item'
    );
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => follower.classList.add('expand'));
      el.addEventListener('mouseleave', () => follower.classList.remove('expand'));
    });
  }

  // ── Navigation ────────────────────────────────────────────
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  // Scroll state
  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // Mobile toggle
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', false);
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(sec => {
      const top = sec.offsetTop;
      const h   = sec.offsetHeight;
      const id  = sec.id;
      const link = navLinks.querySelector(`a[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= top && scrollY < top + h);
      }
    });
  }
  window.addEventListener('scroll', debounce(updateActiveLink, 50), { passive: true });

  // ── Scroll Reveal ─────────────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal, .reveal-right, .reveal-card');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));

  // ── Skills Progress Bars ──────────────────────────────────
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width + '%';
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  skillFills.forEach(f => skillObserver.observe(f));

  // ── Gallery Filters ───────────────────────────────────────
  const filterBtns = document.querySelectorAll('.filter-btn');
  const artCards   = document.querySelectorAll('.art-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      artCards.forEach(card => {
        const cat = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('hidden', !show);

        // Re-trigger reveal animation for shown cards
        if (show) {
          card.classList.remove('visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => card.classList.add('visible'));
          });
        }
      });
    });
  });

  // ── Gallery — Mobile Tap Overlay ─────────────────────────
  function isTouchDevice() {
    return window.matchMedia('(hover: none)').matches;
  }

  artCards.forEach(card => {
    card.addEventListener('click', () => {
      if (!isTouchDevice()) return;
      const isOpen = card.classList.contains('tapped');
      artCards.forEach(c => c.classList.remove('tapped'));
      if (!isOpen) card.classList.add('tapped');
    });
  });

  // ── Testimonial Slider ────────────────────────────────────
  const track    = document.getElementById('testimonialTrack');
  const prevBtn  = document.getElementById('sliderPrev');
  const nextBtn  = document.getElementById('sliderNext');
  const dotsWrap = document.getElementById('sliderDots');

  if (track && prevBtn && nextBtn && dotsWrap) {
    const slides = track.querySelectorAll('.testimonial-card');
    let current = 0;
    let autoTimer;

    // Build dots
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    function getDots() { return dotsWrap.querySelectorAll('.dot'); }

    function goTo(idx) {
      current = (idx + slides.length) % slides.length;

      // Calculate offset
      // On mobile all slides are 100% wide; on desktop 60% with 20% margin
      const isWide = window.matchMedia('(min-width: 768px)').matches;
      const offset = isWide ? current * 100 : current * 100;
      track.style.transform = `translateX(-${offset}%)`;

      getDots().forEach((d, i) => {
        d.classList.toggle('active', i === current);
        d.setAttribute('aria-selected', i === current ? 'true' : 'false');
      });

      resetAuto();
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));

    function startAuto() {
      autoTimer = setInterval(() => goTo(current + 1), 5000);
    }

    function resetAuto() {
      clearInterval(autoTimer);
      startAuto();
    }

    startAuto();

    // Pause on hover / touch
    const sliderEl = document.getElementById('testimonialSlider');
    sliderEl.addEventListener('mouseenter', () => clearInterval(autoTimer));
    sliderEl.addEventListener('mouseleave', startAuto);
    sliderEl.addEventListener('touchstart', () => clearInterval(autoTimer), { passive: true });

    // Touch swipe
    let touchStartX = 0;
    track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
    });
  }

  // ── Contact Form ──────────────────────────────────────────
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');

  if (form && success) {
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Basic validation
      const name  = form.querySelector('#name');
      const email = form.querySelector('#email');
      const msg   = form.querySelector('#message');

      [name, email, msg].forEach(f => f.classList.remove('error'));
      let valid = true;

      if (!name.value.trim())  { name.classList.add('error');  valid = false; }
      if (!email.value.trim() || !/\S+@\S+\.\S+/.test(email.value)) {
        email.classList.add('error'); valid = false;
      }
      if (!msg.value.trim())   { msg.classList.add('error');   valid = false; }

      if (!valid) return;

      // Simulate submission (replace with actual API call)
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        form.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
        success.classList.add('visible');
        setTimeout(() => success.classList.remove('visible'), 5000);
      }, 1200);
    });
  }

  // ── Smooth Scroll for anchor links ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h') || '70', 10);
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});
