// Small, dependency-free behaviours. The site reads fine without this file.
const $ = (s, el = document) => el.querySelector(s);
document.documentElement.classList.replace('no-js', 'js');

/* Mobile menu */
const menu = $('.menu'), nav = $('#nav');
if (menu) {
  const set = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && set(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); } });
}

/* Photos uncover and the cans stand up once, the first time they come into view */
const show = new IntersectionObserver(items => items.forEach(({ isIntersecting, target }) => {
  if (!isIntersecting) return;
  show.unobserve(target); target.classList.add('seen');
  if (target.matches('.cans')) setTimeout(() => target.classList.add('done'), 1200);
}), { threshold: .12 });
document.querySelectorAll('.reveal, .cans').forEach(el => show.observe(el));

/* Load YouTube only when someone asks to watch */
const clip = $('.clip');
if (clip) clip.addEventListener('click', e => {
  e.preventDefault();
  const box = document.createElement('div'); box.className = 'clip playing';
  box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/TaL91wjXVU0?autoplay=1&playsinline=1" title="Tanmay asking Nithin Kamath a question at TechSparks 2024" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  clip.replaceWith(box); $('iframe', box).focus();
});

/* Copy the email address */
const copy = $('#copy');
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = 'Email address copied'; }
    catch { copy.textContent = 'Select the address above to copy it'; }
    setTimeout(() => copy.textContent = 'Copy email address', 2500);
  });
}
