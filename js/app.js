const container = document.getElementById('results-container');
const status = document.getElementById('status-message');
const input = document.getElementById('search-input');
const resetBtn = document.getElementById('search-reset');
const form = document.getElementById('search-form');
const buttons = [...document.querySelectorAll('#category-filters [data-category]')];
let currentCategory = 'alla';

async function fetchItems() {
  status.textContent = 'Laddar...';
  const res = await fetch('api/items.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: input.value.trim(), category: currentCategory })
  });
  const data = await res.json();
  const items = data.items || [];
  status.textContent = `${items.length} träffar`;
  container.replaceChildren(...items.map((item) => {
    const card = document.createElement('article');
    card.className = 'guide-card';
    const cat = document.createElement('span');
    cat.className = 'guide-card__category';
    cat.textContent = item.category;
    const title = document.createElement('h3');
    title.className = 'guide-card__title';
    title.textContent = item.title;
    const text = document.createElement('p');
    text.className = 'guide-card__text';
    text.textContent = `${item.bin} – ${item.instructions}`;
    card.append(cat, title, text);
    return card;
  }));
}

buttons.forEach((btn) => btn.addEventListener('click', () => {
  currentCategory = btn.dataset.category;
  buttons.forEach((b) => {
    const active = b === btn;
    b.classList.toggle('main-nav__link--active', active);
    b.setAttribute('aria-pressed', String(active));
  });
  fetchItems();
}));

form.addEventListener('submit', (e) => { e.preventDefault(); fetchItems(); });
input.addEventListener('input', () => fetchItems());
resetBtn.addEventListener('click', () => { input.value = ''; fetchItems(); });
fetchItems();
