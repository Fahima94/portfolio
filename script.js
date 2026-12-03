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
      ? noResult(raw, tokens)
      : hits + (hits > 1 ? ' projets correspondent' : ' projet correspond') + ' à « ' + raw + ' ».';
  };

  input.addEventListener('input', apply);
  input.addEventListener('search', apply);


  const titles = cards.map(c => (c.el.querySelector('h3')?.textContent || '').trim());

  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) | 0; } return Math.abs(h); };

  const closest = (tokens) => {
    let best = null, bestScore = 0;
    cards.forEach(({ text }, i) => {
      let score = 0;
      tokens.forEach(t => {
        if (t.length < 4) return;
        if (text.includes(t)) { score += 2; return; }
        if (text.includes(t.slice(0, Math.max(4, t.length - 2)))) score += 1;
      });
      if (score > bestScore) { bestScore = score; best = titles[i]; }
    });
    return bestScore >= 1 ? best : null;
  };

  const noResult = (raw, tokens) => {
    const q = raw.toLowerCase();
    if (/(caf[eé]|th[eé]|pizza|bi[eè]re|croissant|d[eé]jeuner)/.test(q)) {
      return 'Le café n\'est pas encore dans mes livrables, désolée. En revanche, j\'organise volontiers la réunion qui va avec : essayez « planning », « budget » ou « coordination ».';
    }
    const near = closest(tokens);
    if (near) {
      return 'Rien ne correspond exactement à « ' + raw + ' ». Le plus proche dans la page : « ' + near + ' ».';
    }
    const jokes = [
      'Aucun projet pour « %Q% », et je ne vais pas broder pour faire bonne figure. Trois mots qui marchent : planning, budget, Excel.',
      '« %Q% » ne figure nulle part. Ce n\'est pas un oubli, c\'est une spécialisation. Essayez « conformité », « pilotage » ou « WhatsApp ».',
      'Zéro résultat pour « %Q% ». J\'ai beau automatiser beaucoup de choses, pas celle-là. Tentez « RGPD », « contrats » ou « recette ».',
      'Rien sur « %Q% ». Mes projets ne savent pas tout faire non plus. Essayez « coordination », « douane » ou « tableau de bord ».'
    ];
    return jokes[hash(raw) % jokes.length].replace('%Q%', raw);
  };

  const form = document.getElementById('search-form');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
    const first = Array.from(document.querySelectorAll('.project')).find(el => !el.hidden);
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();
