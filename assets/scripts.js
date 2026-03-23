// Ultra premium nightclub UI interactions
const preloader = document.getElementById('preloader');
const hero = document.querySelector('.hero');
const header = document.querySelector('.header-wrapper');
const mobileMenu = document.getElementById('mobileMenu');
const hamburger = document.getElementById('hamburger');
const cursor = document.getElementById('cursorGlow');

// Hide preloader after initial animation
window.addEventListener('load', () => {
  setTimeout(() => {
    if (preloader) preloader.classList.add('hide');
    document.body.style.overflow = 'auto';
    initScrollAnimations();
  }, 2600);
});

// sticky nav opacity on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 18) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// mobile nav toggle
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('hide');
  hamburger.classList.toggle('active');
});

// cursor glow following mouse
window.addEventListener('mousemove', (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});

// smooth fade on scroll
function initScrollAnimations() {
  const faders = document.querySelectorAll('.fadeUp');
  const options = { threshold: 0.18 };
  const observer = new IntersectionObserver((entries, observerRef) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerRef.unobserve(entry.target);
      }
    });
  }, options);

  faders.forEach(f => observer.observe(f));
}

// Particle effect in hero
function createParticles() {
  const particleContainer = document.querySelector('.particles');
  if (!particleContainer) return;
  const count = 18;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random()*4 + 2;
    const dx = (Math.random()*180 - 90)+'px';
    const dy = (Math.random()*-220 - 60)+'px';
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random()*100}%`;
    p.style.top = `${Math.random()*100}%`;
    p.style.animationDelay = `${Math.random()*2}s`;
    p.style.animationDuration = `${Math.random()*8 + 7}s`;
    p.style.setProperty('--dx', dx);
    p.style.setProperty('--dy', dy);
    p.style.opacity = Math.random() * 0.9;
    particleContainer.appendChild(p);
  }
}

createParticles();

// Stats counter animation
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach((counter) => {
    const target = +counter.dataset.target;
    const speed = +counter.dataset.speed || 2200;
    let current = 0;
    const increment = target / (speed / 25);
    const update = () => {
      current = Math.min(target, current + increment);
      counter.textContent = Math.floor(current);
      if (current < target) requestAnimationFrame(update);
    };
    update();
  });
}

const counterObserver = new IntersectionObserver((entries, observerRef) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observerRef.disconnect();
    }
  });
}, { threshold: 0.3 });
const statsSection = document.getElementById('stats');
if (statsSection) counterObserver.observe(statsSection);

// carousel for testimonials
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
let index = 0;
if (track) {
  const slides = Array.from(track.children);
  const slideWidth = slides[0].getBoundingClientRect().width + 16;

  function moveToSlide(idx) {
    index = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * slideWidth}px)`;
  }
  nextBtn && nextBtn.addEventListener('click', () => moveToSlide(index+1));
  prevBtn && prevBtn.addEventListener('click', () => moveToSlide(index-1));
  setInterval(() => moveToSlide(index + 1), 6000);
}

// Menu tabs
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
if (tabButtons.length) {
  tabButtons.forEach(btn => btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));
    const target = btn.dataset.target;
    btn.classList.add('active');
    document.querySelector(`#${target}`).classList.add('active');
  }));
}

// Lightbox
const lightbox = document.getElementById('lightbox');
if (lightbox) {
  const images = document.querySelectorAll('.lightbox-img');
  const openLightbox = (src, alt) => {
    lightbox.querySelector('img').src=src;
    lightbox.querySelector('img').alt=alt;
    lightbox.classList.add('open');
  };
  images.forEach(img => img.addEventListener('click', () => openLightbox(img.src, img.alt)));
  lightbox.addEventListener('click', (e) => { if (e.target===lightbox|| e.target.classList.contains('close')) lightbox.classList.remove('open'); });
}
