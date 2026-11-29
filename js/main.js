/* ═══════════════════════════════════════════════════════════
   NAVBAR — Scroll shadow
   ═══════════════════════════════════════════════════════════ */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

/* ═══════════════════════════════════════════════════════════
   NAVBAR — Mobile hamburger menu
   ═══════════════════════════════════════════════════════════ */
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile menu when any nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
});

/* ═══════════════════════════════════════════════════════════
   ACTIVE NAV LINK — IntersectionObserver
   ═══════════════════════════════════════════════════════════ */
const sections   = document.querySelectorAll('main section[id]');
const navAnchor  = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchor.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(
        `.nav-links a[href="#${entry.target.id}"]`
      );
      if (activeLink) activeLink.classList.add('active');
    }
  });
}, {
  threshold: 0,
  rootMargin: '-80px 0px -60% 0px'
});

sections.forEach(section => sectionObserver.observe(section));

/* ═══════════════════════════════════════════════════════════
   FOOTER — Dynamic year
   ═══════════════════════════════════════════════════════════ */
document.getElementById('footer-year').textContent = new Date().getFullYear();
