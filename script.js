/* Tejas J portfolio: vanilla JS */
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Mobile menu */
const burger = $('.burger'), menu = $('#menu');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
$$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }));

/* Rotating tagline: edit the phrases here */
const phrases = ['Software Developer', 'Python Developer', 'Data Analyst', 'Business Analyst'];
const el = $('#type');
if (reduce) el.textContent = phrases.join(' · ');
else { let p = 0, c = 0, del = false;
  (function tick() {
    const w = phrases[p]; el.textContent = w.slice(0, c += del ? -1 : 1);
    let t = del ? 35 : 80;
    if (!del && c === w.length) { del = true; t = 1500; }
    else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; t = 300; }
    setTimeout(tick, t);
  })(); }

/* Reveal on scroll (+ staggered chips) */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  $$('li', e.target).forEach((li, i) => li.style.transitionDelay = i * 60 + 'ms');
}), { threshold: .15 });
$$('.reveal').forEach(n => io.observe(n));

/* Active nav link */
const links = $$('#menu a[href^="#"]');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section').forEach(s => spy.observe(s));

/* Cursor glow (fine pointers only) */
const glow = $('.glow');
if (!reduce && matchMedia('(pointer:fine)').matches) addEventListener('pointermove', e => {
  glow.style.opacity = 1; glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px';
});
