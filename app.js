// Cocktail Barbuto — SPA vaniglia con routing via hash, preferiti in localStorage

const COCKTAILS = [
  { id: 1, nome: 'Barbuto Tonic', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '3 misurini da 50 cl di acqua tonica (150 cl)',
    'Ghiaccio',
    '1 fetta di limone'
  ], preparazione: 'Metti del ghiaccio in un bicchiere grande. Versa l’amaro, poi l’acqua tonica. Mescola e aggiungi una fetta di limone.', steps: [
    'Raffredda un bicchiere grande (highball).',
    'Riempi con ghiaccio.',
    'Versa 50 ml Amaro del Barbuto nel bicchiere.',
    'Aggiungi 150 ml acqua tonica (3 x 50 ml).',
    'Mescola delicatamente 6–8 volte con la bar spoon dal basso verso l’alto.',
    'Guarnisci con una fetta di limone. Servi.'
  ] },
  { id: 2, nome: 'Barbuto Lemon', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '3 misurini da 50 cl di limonata (150 cl)',
    'Ghiaccio',
    'Foglia di menta'
  ], preparazione: 'Riempi il bicchiere di ghiaccio, aggiungi l’amaro e poi la limonata. Mescola e decora con menta.', steps: [
    'Raffredda un bicchiere highball e riempi di ghiaccio.',
    'Versa 50 ml Amaro del Barbuto.',
    'Aggiungi 150 ml limonata.',
    'Mescola delicatamente 6–8 volte.',
    'Decora con una foglia di menta. Servi.'
  ] },
  { id: 3, nome: 'Barbuto Bergamotto', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '4 misurini di succo di bergamotto (200 cl)',
    'Ghiaccio'
  ], preparazione: 'Metti amaro e succo nello shaker con ghiaccio, agita e servi.', steps: [
    'Metti ghiaccio nello shaker.',
    'Versa 50 ml Amaro del Barbuto e 200 ml succo di bergamotto.',
    'Agita energicamente per 8–10 secondi.',
    'Filtra in un bicchiere freddo (coppa o tumbler) con ghiaccio se desideri. Servi.'
  ] },
  { id: 4, nome: 'Mediterraneo Barbuto', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '½ misurino da 25 cl di gin',
    '1 misurino di acqua frizzante (50 cl)',
    'Rosmarino e scorza d’arancia'
  ], preparazione: 'Shakera amaro e gin, aggiungi acqua frizzante nel bicchiere e guarnisci.', steps: [
    'Raffredda uno shaker e aggiungi ghiaccio.',
    'Versa 50 ml Amaro del Barbuto e 25 ml gin (½ misurino da 25 ml).',
    'Agita per 6–8 secondi.',
    'Versa in un bicchiere con ghiaccio, completa con 50 ml acqua frizzante.',
    'Guarnisci con un rametto di rosmarino e una scorza d’arancia. Servi.'
  ] },
  { id: 5, nome: 'Barbuto Cacao', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '½ misurino di liquore al cacao (25 cl)',
    '2 misurini di latte (100 cl)',
    'Ghiaccio',
    'Cacao in polvere'
  ], preparazione: 'Shakera tutto, versa e spolvera cacao.', steps: [
    'Metti ghiaccio nello shaker.',
    'Versa 50 ml Amaro del Barbuto, 25 ml liquore al cacao e 100 ml latte.',
    'Agita energicamente 8–10 secondi.',
    'Filtra in un bicchiere con ghiaccio.',
    'Spolvera con cacao in polvere. Servi.'
  ] },
  { id: 6, nome: 'Negroni del Barbuto', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '1 misurino di gin (50 cl)',
    '1 misurino di vermouth rosso (50 cl)',
    'Ghiaccio',
    'Arancia'
  ], preparazione: 'Shakera brevemente e servi con arancia.', steps: [
    'Raffredda un mixing glass o shaker con ghiaccio.',
    'Versa 50 ml Amaro del Barbuto, 50 ml gin, 50 ml vermouth rosso.',
    'Mescola con la bar spoon per 20–30 secondi (diluisce e raffredda).',
    'Versa in un tumbler basso con ghiaccio grande.',
    'Decora con una fetta o scorza d’arancia. Servi.'
  ] },
  { id: 7, nome: 'Barbuto Sour', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '½ misurino di succo di limone (25 cl)',
    '½ misurino di sciroppo di zucchero (25 cl)'
  ], preparazione: 'Shakera vigorosamente e servi.', steps: [
    'Metti ghiaccio nello shaker.',
    'Versa 50 ml Amaro del Barbuto, 25 ml succo di limone, 25 ml sciroppo di zucchero.',
    'Agita energicamente 10–12 secondi (per creare schiuma leggera).',
    'Filtra in una coppa o tumbler freddo. Servi.'
  ] },
  { id: 8, nome: 'Barbuto Apple', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '2 misurini di succo di mela verde (100 cl)',
    'Ghiaccio',
    'Cannella'
  ], preparazione: 'Shakera tutto e aggiungi un pizzico di cannella.', steps: [
    'Shaker: ghiaccio + 50 ml Amaro del Barbuto + 100 ml succo di mela verde.',
    'Agita 8–10 secondi.',
    'Versa in bicchiere con ghiaccio.',
    'Aggiungi un pizzico di cannella sulla superficie o come bastoncino. Servi.'
  ] },
  { id: 9, nome: 'Barbuto Peach', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '1 misurino di purea di pesca (50 cl)',
    '1 misurino di prosecco (50 cl)'
  ], preparazione: 'Shakera amaro e pesca, versa e aggiungi prosecco.', steps: [
    'Shaker con ghiaccio: 50 ml Amaro del Barbuto + 50 ml purea di pesca.',
    'Agita 8–10 secondi.',
    'Versa in bicchiere e aggiungi 50 ml prosecco sopra, mescolando delicatamente per non perdere le bollicine. Servi.'
  ] },
  { id: 10, nome: 'Barbuto Tropico', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '2 misurini di succo d’ananas (100 cl)',
    '½ misurino di latte di cocco (25 cl)',
    'Ghiaccio'
  ], preparazione: 'Shakera tutto e servi.', steps: [
    'Shaker con ghiaccio: 50 ml Amaro del Barbuto, 100 ml succo d’ananas, 25 ml latte di cocco.',
    'Agita vigorosamente 8–10 secondi.',
    'Versa in bicchiere con ghiaccio. Servi.'
  ] },
  { id: 11, nome: 'Spicy Barbuto', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '2 misurini di ginger beer (100 cl)',
    '½ misurino di succo di lime (25 cl)',
    'Peperoncino o zenzero'
  ], preparazione: 'Mescola nel bicchiere con ghiaccio e aggiungi peperoncino o zenzero.', steps: [
    'Riempi il bicchiere di ghiaccio.',
    'Versa 50 ml Amaro del Barbuto e 100 ml ginger beer.',
    'Aggiungi 25 ml succo di lime.',
    'Mescola 6–8 volte.',
    'Guarnisci con una fettina di peperoncino o zenzero fresco. Servi.'
  ] },
  { id: 12, nome: 'Barbuto Espresso', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '1 misurino di espresso (50 cl)',
    '½ misurino di sciroppo di vaniglia (25 cl)',
    'Ghiaccio'
  ], preparazione: 'Shakera tutto e servi.', steps: [
    'Raffredda lo shaker e aggiungi ghiaccio.',
    'Versa 50 ml Amaro del Barbuto, 50 ml espresso (raffreddato) e 25 ml sciroppo di vaniglia.',
    'Agita 10–12 secondi per ottenere una schiumetta.',
    'Filtra in un bicchiere basso con ghiaccio. Servi.'
  ] },
  { id: 13, nome: 'Barbuto Berry', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '1 misurino di purea di frutti rossi (50 cl)',
    '1 misurino di soda al limone (50 cl)',
    'Ghiaccio'
  ], preparazione: 'Shakera amaro e purea, aggiungi soda.', steps: [
    'Shaker con ghiaccio: 50 ml Amaro del Barbuto + 50 ml purea di frutti rossi.',
    'Agita 8–10 secondi.',
    'Versa in bicchiere con ghiaccio e completa con 50 ml soda al limone. Mescola delicatamente. Servi.'
  ] },
  { id: 14, nome: 'Barbuto Blue', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '½ misurino di Blue Curaçao (25 cl)',
    '2 misurini di succo di limone (100 cl)',
    'Ghiaccio'
  ], preparazione: 'Shakera e servi freddo.', steps: [
    'Shaker con ghiaccio: 50 ml Amaro del Barbuto, 25 ml Blue Curaçao, 100 ml succo di limone.',
    'Agita 8–10 secondi.',
    'Filtra e servi freddo in bicchiere adeguato. Servi.'
  ] },
  { id: 15, nome: 'Old Barbuto', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '½ misurino di bourbon (25 cl)',
    '1 cucchiaino di zucchero',
    '2 gocce di Angostura',
    'Scorza d’arancia'
  ], preparazione: 'Unisci zucchero e Angostura, aggiungi amaro e bourbon, poi ghiaccio e mescola.', steps: [
    'Nel bicchiere basso, metti 1 cucchiaino di zucchero e 2 gocce di Angostura.',
    'Mescola per sciogliere lo zucchero.',
    'Aggiungi 50 ml Amaro del Barbuto e 25 ml bourbon.',
    'Aggiungi ghiaccio (cubone) e mescola 15–20 secondi.',
    'Guarnisci con scorza d’arancia. Servi.'
  ] },
  { id: 16, nome: 'Barbuto Spritz', ingredienti: [
    '1 misurino da 50 cl di Amaro del Barbuto',
    '2 misurini di prosecco (100 cl)',
    '¾ misurino di soda (35 cl)',
    'Arancia'
  ], preparazione: 'Metti ghiaccio, versa gli ingredienti e mescola.', steps: [
    'Riempi un bicchiere grande con ghiaccio.',
    'Versa 50 ml Amaro del Barbuto.',
    'Aggiungi 100 ml prosecco e 35 ml soda (¾ misurino).',
    'Mescola delicatamente 6–8 volte.',
    'Guarnisci con una fetta d’arancia. Servi.'
  ] },
];

// Utilità icone minimal (SVG inline)
const Icons = {
  heart: (filled=false) => `\n    <svg class="heart ${filled? 'filled':''}" viewBox="0 0 24 24" aria-hidden="true">\n      <path d="M12 21s-6.716-4.158-9.25-7.5C.85 11.192 1.67 8.5 4.5 7.5c2.001-.7 3.915.26 5 1.75 1.085-1.49 2.999-2.45 5-1.75 2.83 1 3.65 3.692 1.75 6  -2.534 3.342-9.25 7.5-9.25 7.5z"/>\n    </svg>\n  `,
  arrowLeft: () => `\n    <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">\n      <path d="M19 12H5"/>\n      <path d="M12 19l-7-7 7-7"/>\n    </svg>\n  `,
};

// Preferiti rimossi: nessuna persistenza o toggle

// Router semplice via hash
function navigate(hash) { location.hash = hash; }
function currentRoute() { return location.hash.slice(1) || '/'; }

// Rendering
const app = document.getElementById('app');
const backBtn = document.getElementById('backBtn');
backBtn.innerHTML = Icons.arrowLeft();
backBtn.addEventListener('click', () => { if (location.hash && currentRoute() !== '/') navigate('/'); });

// Ombra elegante sull'header quando si scorre
(function() {
  const header = document.querySelector('.app-header');
  if (!header) return;
  const onScroll = () => {
    if (window.scrollY > 4) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


function renderHome() {
  app.innerHTML = '';
  const container = document.createElement('div');

  // Barra ricerca + toggle preferiti
  const searchBar = document.createElement('div');
  searchBar.className = 'search-bar';
  const input = document.createElement('input');
  input.className = 'search-input';
  input.placeholder = 'Cerca cocktail o ingredienti…';
  searchBar.appendChild(input);

  container.appendChild(searchBar);

  const grid = document.createElement('div');
  grid.className = 'grid';

  function applyFilter() {
    const q = input.value.trim().toLowerCase();
    grid.innerHTML = '';
    COCKTAILS
      .filter(c => !q || c.nome.toLowerCase().includes(q) || c.ingredienti.some(i => i.toLowerCase().includes(q)))
      .forEach(c => {
        const card = document.createElement('div');
        card.className = 'card';
        const title = document.createElement('h3');
        title.className = 'card-title';
        title.textContent = c.nome;
        const sub = document.createElement('div');
        sub.className = 'card-sub';
        sub.textContent = `${c.ingredienti.length} ingredienti`;

        const openBtn = document.createElement('button');
        openBtn.className = 'btn';
        openBtn.textContent = 'Apri scheda';
        openBtn.addEventListener('click', (e) => { e.stopPropagation(); navigate(`/cocktail/${c.id}`); });

        card.appendChild(title);
        card.appendChild(sub);
        card.appendChild(openBtn);
        card.addEventListener('click', () => navigate(`/cocktail/${c.id}`));
        grid.appendChild(card);
      });
  }

  input.addEventListener('input', applyFilter);
  applyFilter();

  container.appendChild(grid);
  app.appendChild(container);
}

function renderDetail(id) {
  const cocktail = COCKTAILS.find(c => c.id === id);
  if (!cocktail) { app.innerHTML = '<p>Non trovato.</p>'; return; }

  const wrap = document.createElement('div');
  const detail = document.createElement('div');
  detail.className = 'detail';

  const head = document.createElement('div');
  head.style.display = 'flex';
  head.style.alignItems = 'center';
  head.style.justifyContent = 'space-between';

  const title = document.createElement('h2');
  title.textContent = cocktail.nome;
  head.appendChild(title);

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = `${cocktail.ingredienti.length} ingredienti • Amaro del Barbuto`;

  const ingTitle = document.createElement('div');
  ingTitle.className = 'section-title';
  ingTitle.textContent = 'Ingredienti';
  const ingList = document.createElement('ul');
  ingList.className = 'ingredients';
  cocktail.ingredienti.forEach(i => { const li = document.createElement('li'); li.textContent = i; ingList.appendChild(li); });

  const prepTitle = document.createElement('div');
  prepTitle.className = 'section-title';
  prepTitle.textContent = 'Preparazione';
  const prepText = document.createElement('div');
  prepText.className = 'preparation';
  prepText.textContent = cocktail.preparazione;

  detail.appendChild(head);
  detail.appendChild(meta);
  detail.appendChild(ingTitle);
  detail.appendChild(ingList);
  detail.appendChild(prepTitle);
  detail.appendChild(prepText);
  wrap.appendChild(detail);
  app.innerHTML = '';
  app.appendChild(wrap);

  const tutorialBox = document.createElement('div');
  tutorialBox.className = 'tutorial';
  const steps = Array.isArray(cocktail.steps) && cocktail.steps.length > 0
    ? cocktail.steps
    : stepsFromPreparation(cocktail.preparazione);
  let index = 1;

  const h = document.createElement('h2');
  h.textContent = 'Tutorial passo-passo';
  const progress = document.createElement('div');
  progress.className = 'progress';
  const content = document.createElement('div');
  content.className = 'content';
  const dots = document.createElement('div');
  dots.className = 'dots';
  const actions = document.createElement('div');
  actions.className = 'actions';

  function renderStep() {
    const current = steps[index - 1];
    progress.textContent = `Passo ${index} di ${steps.length}`;
    content.textContent = current;
    dots.innerHTML = '';
    for (let i = 1; i <= steps.length; i++) {
      const d = document.createElement('div');
      d.className = 'dot' + (i === index ? ' active' : '');
      d.addEventListener('click', () => { index = i; renderStep(); });
      dots.appendChild(d);
    }
  }

  const prev = document.createElement('button');
  prev.className = 'btn';
  prev.textContent = 'Indietro';
  prev.addEventListener('click', () => { if (index > 1) { index--; renderStep(); } });

  const next = document.createElement('button');
  next.className = 'btn';
  next.textContent = 'Avanti';
  next.addEventListener('click', () => { if (index < steps.length) { index++; renderStep(); } });

  const done = document.createElement('button');
  done.className = 'btn';
  done.textContent = 'Fine';
  done.addEventListener('click', () => navigate('/'));

  actions.appendChild(prev);
  actions.appendChild(next);
  actions.appendChild(done);

  tutorialBox.appendChild(h);
  tutorialBox.appendChild(progress);
  tutorialBox.appendChild(content);
  tutorialBox.appendChild(dots);
  tutorialBox.appendChild(actions);
  app.appendChild(tutorialBox);

  renderStep();
}

function render() {
  const route = currentRoute();
  const match = route.match(/^\/cocktail\/(\d+)$/);
  if (route === '/') renderHome();
  else if (match) renderDetail(parseInt(match[1], 10));
  else renderHome();
}

window.addEventListener('hashchange', render);
window.addEventListener('load', () => { if (!location.hash) navigate('/'); render(); });

function stepsFromPreparation(text) {
  return text
    .split(/\.|;|\n/g)
    .map(s => s.trim())
    .filter(s => s.length > 0);
}