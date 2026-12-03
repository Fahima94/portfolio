const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));
const topbar = document.querySelector('.topbar');
const onScroll = () => topbar.classList.toggle('scrolled', window.scrollY > 8);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
const y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();

/* recherche dans les projets */
(() => {
  const input = document.getElementById('project-search');
  const count = document.getElementById('search-count');
  if (!input || !count) return;
  const more = document.querySelector('details.more-list');
  const summary = more ? more.querySelector('summary') : null;
  const cards = Array.from(document.querySelectorAll('.project')).map(el => ({
    el,
    text: ((el.textContent || '') + ' ' + (el.dataset.keywords || '')).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  }));
  const defaultText = count.textContent;

  const apply = () => {
    const raw = input.value.trim();
    const q = raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (!q) {
      cards.forEach(({ el }) => { el.hidden = false; });
      if (more) { more.open = false; }
      if (summary) summary.hidden = false;
      count.textContent = defaultText;
      return;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    let hits = 0;
    cards.forEach(({ el, text }) => {
      const ok = tokens.every(t => text.includes(t));
      el.hidden = !ok;
      if (ok) hits += 1;
    });
    if (more) more.open = true;
    if (summary) summary.hidden = true;
    count.textContent = hits === 0
      ? 'Aucun projet ne correspond à « ' + raw + ' ». Essayez un outil (Excel, Supabase), un secteur (tourisme, santé) ou un mot du métier (RGPD, planning).'
      : hits + (hits > 1 ? ' projets correspondent' : ' projet correspond') + ' à « ' + raw + ' ».';
  };

  input.addEventListener('input', apply);
  input.addEventListener('search', apply);

  const form = document.getElementById('search-form');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
    const first = Array.from(document.querySelectorAll('.project')).find(el => !el.hidden);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
