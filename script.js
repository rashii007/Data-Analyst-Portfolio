/* ============================================================
   RASHID KHAN PORTFOLIO — script.js
   Features: loader, canvas dots, typewriter, navbar, scroll
   reveals, skill bars, counters, back-to-top, contact form
   ============================================================ */

'use strict';

/* ── LOADER ─────────────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  document.body.classList.add('loading');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('done');
      document.body.classList.remove('loading');
      triggerInitialReveals();
    }, 800);
  });
})();

/* ── HERO CANVAS — animated dot grid ───────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, dots = [], mouse = { x: -999, y: -999 };
  const SPACING = 36, RADIUS = 1.4, INFLUENCE = 120;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildDots();
  }

  function buildDots() {
    dots = [];
    const cols = Math.ceil(W / SPACING) + 1;
    const rows = Math.ceil(H / SPACING) + 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dots.push({ x: c * SPACING, y: r * SPACING, ox: c * SPACING, oy: r * SPACING, vx: 0, vy: 0 });
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const t = Date.now() * 0.001;

    dots.forEach(d => {
      const dx = mouse.x - d.ox;
      const dy = mouse.y - d.oy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < INFLUENCE) {
        const force = (1 - dist / INFLUENCE) * 8;
        d.vx += -dx / dist * force * 0.06;
        d.vy += -dy / dist * force * 0.06;
      }

      d.vx += (d.ox - d.x) * 0.08;
      d.vy += (d.oy - d.y) * 0.08;
      d.vx *= 0.78; d.vy *= 0.78;
      d.x += d.vx; d.y += d.vy;

      const wave = Math.sin(d.ox * 0.02 + t) * Math.cos(d.oy * 0.02 + t * 0.7);
      const brightness = 0.15 + wave * 0.1;
      const distToMouse = Math.hypot(mouse.x - d.x, mouse.y - d.y);
      const highlight = distToMouse < INFLUENCE ? (1 - distToMouse / INFLUENCE) * 0.6 : 0;
      const alpha = Math.min(1, brightness + highlight);

      ctx.beginPath();
      ctx.arc(d.x, d.y, RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(148,163,184,${alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', e => {
    const t = e.touches[0];
    mouse.x = t.clientX; mouse.y = t.clientY;
  }, { passive: true });

  resize();
  draw();
})();

/* ── TYPEWRITER ─────────────────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const words = [
    'decisions.',
    'clarity.',
    'insights.',
    'stories.',
    'strategy.',
    'results.'
  ];

  let wIdx = 0, cIdx = 0, deleting = false;
  const SPEED_TYPE = 85, SPEED_DEL = 45, PAUSE = 2000, PAUSE_EMPTY = 400;

  function tick() {
    const word = words[wIdx];

    if (!deleting) {
      cIdx++;
      el.textContent = word.slice(0, cIdx);
      if (cIdx === word.length) {
        deleting = true;
        setTimeout(tick, PAUSE);
        return;
      }
      setTimeout(tick, SPEED_TYPE);
    } else {
      cIdx--;
      el.textContent = word.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        wIdx = (wIdx + 1) % words.length;
        setTimeout(tick, PAUSE_EMPTY);
        return;
      }
      setTimeout(tick, SPEED_DEL);
    }
  }

  setTimeout(tick, 1200);
})();

/* ── NAVBAR ─────────────────────────────────────────────────── */
(function initNavbar() {
  const nav    = document.getElementById('navbar');
  const burger = document.getElementById('hamburger');
  const menu   = document.getElementById('mobileMenu');
  const links  = document.querySelectorAll('.nav-link');
  const mLinks = document.querySelectorAll('.nav-mobile-link');

  // Scrolled state
  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 20);
    toggleBackTop();
    updateActiveLink();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hamburger
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
    menu.classList.toggle('open', open);
  });

  // Close menu on mobile link click
  mLinks.forEach(l => l.addEventListener('click', () => {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', false);
    menu.classList.remove('open');
  }));

  // Active section highlighting
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.offsetTop - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── BACK TO TOP ────────────────────────────────────────────── */
function toggleBackTop() {
  const btn = document.getElementById('backToTop');
  if (btn) btn.classList.toggle('visible', window.scrollY > 500);
}

(function initBackTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ── SCROLL REVEALS ─────────────────────────────────────────── */
function triggerInitialReveals() {
  // Trigger elements in viewport at load
  revealObserver.takeRecords();
  document.querySelectorAll('.reveal-up, .reveal-right').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('revealed');
    }
  });
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal-up, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── SKILL BARS ─────────────────────────────────────────────── */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const w = bar.getAttribute('data-width');
        requestAnimationFrame(() => { bar.style.width = w + '%'; });
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.25 });

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

/* ── ANIMATED COUNTERS ──────────────────────────────────────── */
(function initCounters() {
  const statEls = document.querySelectorAll('.stat-num');
  if (!statEls.length) return;

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      const dur   = 1400;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(ease * target);
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });

  statEls.forEach(el => counterObserver.observe(el));
})();

/* ── CONTACT FORM ───────────────────────────────────────────── */
(function initForm() {
  const form   = document.getElementById('contactForm');
  const msgDiv = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    msgDiv.className = 'form-message';
    msgDiv.textContent = '';

    const name    = form.name.value.trim();
    const email   = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      msgDiv.className = 'form-message error';
      msgDiv.textContent = 'Please fill in all fields.';
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      msgDiv.className = 'form-message error';
      msgDiv.textContent = 'Please enter a valid email address.';
      return;
    }

    // Simulate send — replace with real API / EmailJS / Formspree
    const btn = form.querySelector('.form-submit');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    setTimeout(() => {
      form.reset();
      btn.disabled = false;
      btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
      msgDiv.className = 'form-message success';
      msgDiv.textContent = '✓ Message sent! I\'ll get back to you soon.';

      setTimeout(() => { msgDiv.textContent = ''; msgDiv.className = 'form-message'; }, 5000);
    }, 1200);
  });
})();

/* ── CURSOR GLOW (desktop only) ─────────────────────────────── */
(function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; pointer-events:none; z-index:999;
    width:320px; height:320px; border-radius:50%;
    background:radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%);
    transform:translate(-50%,-50%);
    transition:left 0.12s ease, top 0.12s ease;
    will-change:left,top;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();

/* ── SECTION ENTRANCE — hero elements on first paint ────────── */
window.addEventListener('DOMContentLoaded', () => {
  // Hero elements get class-based animation via CSS var(--delay)
  // Trigger immediately for hero since it's always in view
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
      el.classList.add('revealed');
    });
  }, 900); // after loader
});
