// ===== Gutovski Wood Works — COLLISON interactions =====

const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('active', open);
});
nav.querySelectorAll('.nav__link').forEach(l =>
  l.addEventListener('click', () => { nav.classList.remove('open'); burger.classList.remove('active'); })
);

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.style.transitionDelay = Math.min(i * 50, 200) + 'ms';
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// FAQ accordion
document.querySelectorAll('.faq__item').forEach(item => {
  item.querySelector('.faq__q').addEventListener('click', () => {
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq__item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// Hero slider
(function () {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero__slide')];
  const dots = [...hero.querySelectorAll('.hero__dot')];
  if (slides.length < 2) return;
  let i = 0, timer;
  const show = (n) => {
    slides[i].classList.remove('is-active');
    if (dots[i]) dots[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-active');
    if (dots[i]) dots[i].classList.add('is-active');
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6500); };
  const reset = () => start();
  dots.forEach((d, n) => d.addEventListener('click', () => { show(n); reset(); }));
  hero.addEventListener('mouseenter', () => clearInterval(timer));
  hero.addEventListener('mouseleave', start);
  start();
})();

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form (demo)
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('formNote').hidden = false;
  e.target.querySelector('button').textContent = 'Заявку надіслано ✓';
  e.target.reset();
  return false;
}
