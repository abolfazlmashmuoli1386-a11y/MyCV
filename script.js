const sections = [...document.querySelectorAll('.page-section')];
const navLinks = [...document.querySelectorAll('.nav-link, [data-section]')].filter(el => el.dataset.section);
const navbar = document.getElementById('navbar');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');
const typewriterEl = document.getElementById('typewriter-name');
const codeCard = document.getElementById('codeCard');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

const typeStates = ['Abolfazl', 'a Developer', 'a Creator', 'a Problem Solver'];
let typeIndex = 0;
let charIndex = 0;
let deleting = false;
let currentText = '';
let typeTimer;

function setActiveSection(id, pushHash = true) {
  sections.forEach(sec => {
    sec.classList.remove('active');
    sec.setAttribute('aria-hidden', 'true');
  });
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === id);
  });

  if (pushHash) history.replaceState(null, '', `#${id}`);
  navMenu.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
}

function tickTypewriter() {
  const word = typeStates[typeIndex];
  if (!deleting) {
    charIndex += 1;
    currentText = word.slice(0, charIndex);
    typewriterEl.textContent = currentText;
    typewriterEl.classList.add('typewriter-caret');
    if (charIndex === word.length) {
      deleting = true;
      typeTimer = setTimeout(tickTypewriter, 1200);
      return;
    }
  } else {
    charIndex -= 1;
    currentText = word.slice(0, charIndex);
    typewriterEl.textContent = currentText || ' ';
    if (charIndex === 0) {
      deleting = false;
      typeIndex = (typeIndex + 1) % typeStates.length;
    }
  }
  const delay = deleting ? 55 : 110;
  typeTimer = setTimeout(tickTypewriter, delay);
}

function animateCounter(el) {
  const target = Number(el.dataset.target || 0);
  const duration = 1400;
  const start = performance.now();
  const step = now => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

function animateSkill(el) {
  el.style.width = `${el.dataset.progress}%`;
}

const observerOptions = { threshold: 0.35 };
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(fill => animateSkill(fill));
      skillObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter').forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const skillsSection = document.getElementById('skills');
const aboutSection = document.getElementById('about');
if (skillsSection) skillObserver.observe(skillsSection);
if (aboutSection) counterObserver.observe(aboutSection);

function updateScrollNav() {
  navbar.classList.toggle('scrolled', window.scrollY > 14);
}

function openSectionFromHash() {
  const hash = window.location.hash.replace('#', '');
  const valid = sections.some(s => s.id === hash);
  setActiveSection(valid ? hash : 'home', false);
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const target = link.dataset.section;
    if (!target) return;
    e.preventDefault();
    setActiveSection(target);
  });
});

navToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
  document.body.classList.toggle('nav-open', isOpen);
});

window.addEventListener('scroll', updateScrollNav, { passive: true });
window.addEventListener('hashchange', openSectionFromHash);

contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const subject = String(data.get('subject') || '').trim();
  const message = String(data.get('message') || '').trim();

  if (!name || !email || !subject || !message) {
    formFeedback.textContent = 'Please complete all fields before sending.';
    formFeedback.style.color = '#fca5a5';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    formFeedback.textContent = 'Please enter a valid email address.';
    formFeedback.style.color = '#fca5a5';
    return;
  }

  formFeedback.textContent = 'Thanks! Your message is ready to be sent.';
  formFeedback.style.color = 'var(--accent-light)';
  contactForm.reset();
});

if (codeCard) {
  codeCard.addEventListener('mouseenter', () => codeCard.style.animationPlayState = 'paused');
  codeCard.addEventListener('mouseleave', () => codeCard.style.animationPlayState = 'running');
}

function initNetworkCanvas() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles;
  const count = 36;

  function resize() {
    w = canvas.width = window.innerWidth * devicePixelRatio;
    h = canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.18 * devicePixelRatio,
      r: (Math.random() * 1.3 + 0.6) * devicePixelRatio
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(167,139,250,0.7)';
    ctx.strokeStyle = 'rgba(124,58,237,0.14)';
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 * devicePixelRatio) {
          ctx.globalAlpha = 1 - dist / (180 * devicePixelRatio);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(draw);
}

function setupProjectHover() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => card.classList.add('hovering'));
    card.addEventListener('mouseleave', () => card.classList.remove('hovering'));
  });
}

function init() {
  updateScrollNav();
  openSectionFromHash();
  setupProjectHover();
  initNetworkCanvas();
  clearTimeout(typeTimer);
  tickTypewriter();
}

window.addEventListener('DOMContentLoaded', init);
