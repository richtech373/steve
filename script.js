/* ═══════════════════════════════════════════════
   Stephano Richard — Blog Script
═══════════════════════════════════════════════ */

'use strict';

/* ─── TYPED TEXT ─── */
const phrases = [
  'IT Student',
  'Cybersecurity Enthusiast',
  'Future Ethical Hacker',
  'Python Developer',
  'Digital Forensics Analyst',
  'Linux Enthusiast',
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;

function typeEffect() {
  const el        = document.getElementById('typedText');
  if (!el) return;

  const current   = phrases[phraseIndex];
  const displayed = isDeleting
    ? current.substring(0, charIndex - 1)
    : current.substring(0, charIndex + 1);

  el.textContent = displayed;
  isDeleting ? charIndex-- : charIndex++;

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting   = false;
    phraseIndex  = (phraseIndex + 1) % phrases.length;
    delay        = 400;
  }

  setTimeout(typeEffect, delay);
}

/* ─── PARTICLES ─── */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = window.innerWidth < 600 ? 18 : 35;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size     = Math.random() * 3 + 1;
    const left     = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay    = Math.random() * 10;

    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}%;
      bottom: -${size}px;
      animation-duration:${duration}s;
      animation-delay:${delay}s;
      opacity: 0;
    `;
    container.appendChild(p);
  }
}

/* ─── NAVBAR SCROLL ─── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ─── ACTIVE NAV LINK ─── */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('active'));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ─── MOBILE NAV ─── */
function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  const close = () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) close();
  });
}

/* ─── DARK / LIGHT MODE ─── */
function initThemeToggle() {
  const btn  = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  if (!btn) return;

  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark = saved ? saved === 'dark' : prefersDark;

  applyTheme(useDark ? 'dark' : 'light', icon);

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    applyTheme(isDark ? 'light' : 'dark', icon);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  });
}

function applyTheme(theme, icon) {
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
    if (icon) { icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
    if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
  }
}

/* ─── SCROLL REVEAL ─── */
function initReveal() {
  const targets = document.querySelectorAll(
    '.skill-card, .project-card, .contact-card, .career-card, .timeline-item, .about-avatar-wrap, .about-text'
  );

  // Tag every target for staggered animation
  targets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger siblings in the same grid
          const siblings = [...entry.target.parentElement.children].filter(
            (c) => c.classList.contains('reveal') && !c.classList.contains('visible')
          );
          const idx = siblings.indexOf(entry.target);
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ─── SKILL PROGRESS BARS ─── */
function initProgressBars() {
  const fills = document.querySelectorAll('.progress-fill');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill  = entry.target;
          const width = fill.dataset.width || '0';
          // Slight delay so the card reveal animation finishes first
          setTimeout(() => { fill.style.width = width + '%'; }, 200);
          observer.unobserve(fill);
        }
      });
    },
    { threshold: 0.3 }
  );

  fills.forEach((f) => observer.observe(f));
}

/* ─── SMOOTH SCROLL (polyfill for older browsers) ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = document.getElementById('navbar')?.offsetHeight || 70;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── BACK-TO-TOP BUTTON ─── */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id         = 'backToTop';
  btn.innerHTML  = '<i class="fas fa-arrow-up"></i>';
  btn.setAttribute('aria-label', 'Back to top');
  btn.style.cssText = `
    position:fixed; bottom:2rem; right:2rem; z-index:900;
    width:44px; height:44px; border-radius:50%;
    background:var(--gradient-cyan); color:#050a14;
    border:none; cursor:pointer; font-size:1rem;
    display:flex; align-items:center; justify-content:center;
    box-shadow:0 4px 20px rgba(0,212,255,0.35);
    opacity:0; transform:translateY(20px);
    transition:opacity 0.3s, transform 0.3s;
    pointer-events:none;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 400;
    btn.style.opacity        = show ? '1' : '0';
    btn.style.transform      = show ? 'translateY(0)' : 'translateY(20px)';
    btn.style.pointerEvents  = show ? 'all' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── ACTIVE NAV LINK STYLE (CSS injection) ─── */
function injectActiveLinkStyle() {
  const style = document.createElement('style');
  style.textContent = `
    .nav-links a.active { color: var(--cyan) !important; }
    .nav-links a.active::after { width: 100% !important; }
  `;
  document.head.appendChild(style);
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  injectActiveLinkStyle();
  typeEffect();
  createParticles();
  initNavbar();
  initActiveNav();
  initMobileNav();
  initThemeToggle();
  initReveal();
  initProgressBars();
  initSmoothScroll();
  initBackToTop();
});
