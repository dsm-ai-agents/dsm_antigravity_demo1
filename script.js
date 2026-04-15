/* ============================================
   KUNAAL NAIK — Personal Brand Website
   Interactive JS
   ============================================ */

// ── Navbar scroll effect ──────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ── Hamburger menu ────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Typewriter effect ─────────────────────────
const roles = [
  'AI Automation Coach',
  'Founder & Entrepreneur',
  'Data Science Mentor',
  'Corporate Trainer',
  'Speaker & Strategist'
];
let roleIndex = 0, charIndex = 0, deleting = false;
const typewriterEl = document.getElementById('typewriter');

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (deleting) {
    typewriterEl.textContent = currentRole.substring(0, charIndex--);
    if (charIndex < 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 500);
      return;
    }
    setTimeout(typeEffect, 50);
  } else {
    typewriterEl.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 2200);
      return;
    }
    setTimeout(typeEffect, 80);
  }
}
typeEffect();

// ── Scroll-reveal (IntersectionObserver) ─────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ── Animated counter ──────────────────────────
function animateCount(el, target, suffix = '') {
  let current = 0;
  const duration = 1800;
  const stepTime = 16;
  const steps = duration / stepTime;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
  }, stepTime);
}

const metricsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const suffix = el.dataset.suffix || '';
        animateCount(el, target, suffix);
      });
      metricsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const metricsSection = document.getElementById('hero-metrics');
if (metricsSection) metricsObserver.observe(metricsSection);

// ── Smooth anchor scrolling ───────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Contact card click-to-copy / open ────────
document.querySelectorAll('.contact-card[data-action]').forEach(card => {
  card.addEventListener('click', () => {
    const action = card.dataset.action;
    const value = card.dataset.value;
    if (action === 'copy') {
      navigator.clipboard.writeText(value).then(() => {
        const label = card.querySelector('.contact-card-label');
        const orig = label.textContent;
        label.textContent = 'COPIED!';
        setTimeout(() => { label.textContent = orig; }, 1500);
      });
    } else if (action === 'open') {
      window.open(value, '_blank');
    } else if (action === 'tel') {
      window.location.href = 'tel:' + value;
    } else if (action === 'email') {
      window.location.href = 'mailto:' + value;
    }
  });
});
