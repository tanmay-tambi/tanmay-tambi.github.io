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

/* Header turns white once the hero has gone -------------------------- */
const hero = $('[data-hero]'), top_ = $('.top');
if (hero) new IntersectionObserver(([e]) => top_.classList.toggle('white', !e.isIntersecting), { rootMargin: '-70px 0px 0px' }).observe(hero);

/* Pick a flavour ----------------------------------------------------- */
const shelf = $('.shelf');
if (shelf) $$('.cans button').forEach(b => b.addEventListener('click', () => {
  $$('.cans button').forEach(x => x.setAttribute('aria-pressed', x === b));
  shelf.dataset.flavour = b.dataset.flavour;
  $('#flavour').textContent = b.dataset.name;
}));

/* The can fills with one khakhra per milestone ------------------------ */
const canHolder = $('.can'), steps = $$('.steps li');
if (canHolder) {
  // Repeatable pseudo-random numbers, so every khakhra looks different but never changes between visits
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tones = ['#e9a13b', '#e08f2c', '#efb04f', '#d98a2b'], n = steps.length;
  const discs = steps.map((_, i) => {
    const y = 562 - i * 47, tone = tones[i % 4], dx = (rnd() - .5) * 9;
    let spots = '';
    for (let k = 0; k < 26; k++) {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * .9;
      spots += `<ellipse cx="${(150 + dx + Math.cos(a) * r * 94).toFixed(1)}" cy="${(y + Math.sin(a) * r * 21).toFixed(1)}" rx="${(1.5 + rnd() * 4.5).toFixed(1)}" ry="${(.8 + rnd() * 1.6).toFixed(1)}" fill="${['#8a3f14', '#b5611d', '#3f6b2a'][k % 3]}" opacity="${(.45 + rnd() * .5).toFixed(2)}"/>`;
    }
    const cx = 150 + dx;
    return `<g class="disc"><path d="M${cx - 96} ${y}v17a96 23 0 0 0 192 0v-17z" fill="#a9581b"/><ellipse cx="${cx}" cy="${y}" rx="96" ry="23" fill="${tone}"/><ellipse cx="${cx}" cy="${y}" rx="88" ry="19.5" fill="none" stroke="#a9581b" stroke-opacity=".35" stroke-width="2"/>${spots}</g>`;
  }).join('');
  const ridges = Array.from({ length: 27 }, (_, i) => `<path d="M${40 + i * 8.45} 30v44" stroke="#4a4644" stroke-width="2.4"/>`).join('');
  canHolder.innerHTML = `<svg viewBox="0 -110 300 735" aria-hidden="true">
    <path d="M38 84v490a112 27 0 0 0 224 0V84" fill="#fff" fill-opacity=".55"/>
    <ellipse cx="150" cy="84" rx="112" ry="25" fill="#fff" fill-opacity=".8" stroke="#43091a" stroke-width="3"/>
    ${discs}
    <path d="M38 84v490a112 27 0 0 0 224 0V84" fill="none" stroke="#43091a" stroke-width="3"/>
    <path d="M56 125v430" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".75"/>
    <g class="lid"><path d="M32 28v50a118 26 0 0 0 236 0V28z" fill="#211d1c"/>${ridges}<ellipse cx="150" cy="28" rx="118" ry="26" fill="#37312f"/><ellipse cx="150" cy="28" rx="98" ry="19" fill="#2a2523"/></g>
  </svg>`;
  const d = $$('.disc'), lid = $('.lid');
  let queued = false;
  const update = () => {
    queued = false;
    const line = innerHeight * .62;
    const atEnd = innerHeight + scrollY >= document.body.scrollHeight - 4;
    steps.forEach((s, i) => { const on = atEnd || s.getBoundingClientRect().top < line; s.classList.toggle('in', on); d[i].classList.toggle('in', on); });
    lid.classList.toggle('on', atEnd || steps[n - 1].getBoundingClientRect().top < innerHeight * .4);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update); update();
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
