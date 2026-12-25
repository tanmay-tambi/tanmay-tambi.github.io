// Small, dependency-free behaviours. Every part of the site still reads fine without this file.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
document.documentElement.classList.remove('no-js');

/* Mobile menu ------------------------------------------------------ */
const menu = $('.menu'), nav = $('#nav');
if (menu) {
  const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); } });
}

/* Headings rise into place, word by word (the homepage does this in home.js) */
if (!$('.home') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('seen'), io.unobserve(e.target))), { rootMargin: '0px 0px -12%' });
  $$('main h1, main h2').forEach(h => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.innerHTML = words.map((w, i) => `<span class="mask" aria-hidden="true"><b style="--i:${i}">${w}</b></span>`).join(' ');
    io.observe(h);
  });
}

/* Load YouTube only when someone asks to watch ------------------------ */
const clip = $('.clip');
if (clip) clip.addEventListener('click', e => {
  e.preventDefault();
  const box = document.createElement('div'); box.className = 'clip playing';
  box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/TaL91wjXVU0?autoplay=1&playsinline=1" title="Tanmay asking Nithin Kamath a question at TechSparks 2024" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  clip.replaceWith(box); $('iframe', box).focus();
});

/* Copy the email address --------------------------------------------- */
const copy = $('#copy');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = 'Email address copied'; }
    catch { copy.textContent = 'Select the address above to copy it'; }
    setTimeout(() => copy.textContent = 'Copy email address', 2500);
  });
}
