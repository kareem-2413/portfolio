/* =======================================================
   Kareem Basha Shaik — Data Analyst Portfolio
   script.js — All interactive behaviour
   ======================================================= */

/* ── Dev greeting ── */
console.log(
  '%c👋 Hi! I\'m Kareem Basha Shaik — Data Analyst.\n' +
  '%cLinkedIn: linkedin.com/in/kareembashaanalyst/',
  'font-size:14px;font-weight:bold;color:#2563EB;',
  'font-size:12px;color:#10B981;'
);

/* =======================================================
   MOBILE SIDEBAR TOGGLE
   ======================================================= */
const sidebar  = document.getElementById('sidebar');
const overlay  = document.getElementById('sidebarOverlay');
const menuBtn  = document.getElementById('mobileMenuBtn');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('visible');
  });
}

if (overlay) {
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  });
}

/* Close sidebar when any nav link is clicked (mobile) */
document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('visible');
  });
});

/* =======================================================
   SMOOTH SCROLL
   ======================================================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    const target   = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* =======================================================
   EXTRAS COLLAPSIBLE PANELS
   ======================================================= */
function toggleExtras(header) {
  const body   = header.nextElementSibling;
  const icon   = header.querySelector('.fa-chevron-down');

  body.classList.toggle('open');

  if (icon) {
    icon.style.transform = body.classList.contains('open')
      ? 'rotate(180deg)'
      : 'rotate(0deg)';
    icon.style.transition = 'transform 0.2s ease';
  }
}

/* =======================================================
   FADE-UP ON SCROLL (IntersectionObserver)
   ======================================================= */
const fadeElements = document.querySelectorAll('.fade-up');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.12 }
);

fadeElements.forEach(el => fadeObserver.observe(el));

/* =======================================================
   ACTIVE NAV HIGHLIGHT ON SCROLL
   ======================================================= */
const sections   = document.querySelectorAll('section[id]');
const navLinks   = document.querySelectorAll('.nav-item');
const scrollArea = document.getElementById('scrollArea');

if (scrollArea) {
  scrollArea.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      if (scrollArea.scrollTop >= section.offsetTop - 80) {
        current = section.id;
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + current);
    });
  });
}
document.querySelectorAll('.project-slider').forEach(slider => {

  const slides = slider.querySelectorAll('.slide');
  let index = 0;

  setInterval(() => {
    slides[index].classList.remove('active');

    index = (index + 1) % slides.length;

    slides[index].classList.add('active');
  }, 2000);

});