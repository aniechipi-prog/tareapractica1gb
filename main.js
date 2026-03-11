// =====================================================
// EJERCICIO 6: Slider de habilidades
// =====================================================
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
let current = 0;
let autoSlide;

// Crear dots
slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Slide ${i + 1}`);
  dot.addEventListener('click', () => goTo(i));
  dotsContainer.appendChild(dot);
});

function goTo(index) {
  slides[current].classList.remove('active');
  dotsContainer.children[current].classList.remove('active');
  current = (index + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsContainer.children[current].classList.add('active');
}

document.getElementById('prevBtn').addEventListener('click', () => {
  goTo(current - 1);
  resetAuto();
});

document.getElementById('nextBtn').addEventListener('click', () => {
  goTo(current + 1);
  resetAuto();
});

function startAuto() {
  autoSlide = setInterval(() => goTo(current + 1), 3500);
}

function resetAuto() {
  clearInterval(autoSlide);
  startAuto();
}

startAuto();

// =====================================================
// EJERCICIO 9: Lightbox de galería
// =====================================================
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lbContent = document.getElementById('lightboxContent');
const lbCaption = document.getElementById('lightboxCaption');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

const galleryData = [
  { icon: '💻', label: 'Programación', caption: 'Setup de programación — Código, café y creatividad', bg: 'linear-gradient(135deg,#1a1a2e,#16213e)' },
  { icon: '🔧', label: 'Ensamblaje PC', caption: 'Ensamblaje de PC gaming — Cada componente en su lugar', bg: 'linear-gradient(135deg,#0f3460,#533483)' },
  { icon: '🎮', label: 'Gaming', caption: 'Sesión de gaming competitivo — Estrategia y reflejos', bg: 'linear-gradient(135deg,#1b1b2f,#2b2d42)' },
];

let lbIndex = 0;

function openLightbox(index) {
  lbIndex = index;
  renderLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderLightbox() {
  const d = galleryData[lbIndex];
  lbContent.style.background = d.bg;
  lbContent.innerHTML = `<span style="font-size:4rem">${d.icon}</span><span style="color:rgba(255,255,255,0.4);font-size:0.9rem">${d.label}</span>`;
  lbCaption.textContent = d.caption;
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => openLightbox(i));
});

lbClose.addEventListener('click', closeLightbox);

lbPrev.addEventListener('click', () => {
  lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length;
  renderLightbox();
});

lbNext.addEventListener('click', () => {
  lbIndex = (lbIndex + 1) % galleryData.length;
  renderLightbox();
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length; renderLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % galleryData.length; renderLightbox(); }
});

// =====================================================
// EJERCICIO 7 & 8: Hamburger menu (responsivo)
// =====================================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Cerrar menu al hacer clic en un enlace
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// =====================================================
// Navbar scroll shrink
// =====================================================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 60) {
    navbar.style.padding = '0.75rem 2.5rem';
  } else {
    navbar.style.padding = '1.2rem 2.5rem';
  }
});

// =====================================================
// EJERCICIO 4: Formulario — interceptar para mostrar mensaje
// =====================================================
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', function (e) {
  // Si quieres que funcione real con FormSubmit, quita el preventDefault
  // Por defecto mostramos el mensaje de éxito visual
  e.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const edad = document.getElementById('edad').value.trim();

  if (!nombre || !email || !edad) {
    alert('Por favor completa todos los campos requeridos.');
    return;
  }

  formSuccess.style.display = 'block';
  form.reset();

  setTimeout(() => {
    formSuccess.style.display = 'none';
  }, 5000);
});

// =====================================================
// Smooth scroll para navegación interna
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// =====================================================
// Animación al entrar en viewport (Intersection Observer)
// =====================================================
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.stat-card, .hobby-list li, .gallery-item, .slide').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
