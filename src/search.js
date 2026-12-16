const searchDialog = document.querySelector('#search-dialog');
const searchButton = document.querySelector('#search-toggle');
const queryInput = document.querySelector('#search-query');
const resultsList = document.querySelector('#search-results');
const status = document.querySelector('#search-status');
const commandKey = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘' : 'Ctrl';
searchButton.querySelector('kbd').textContent = commandKey;

const items = [
  ...Array.from(document.querySelectorAll('main > section[id]'), (section) => ({
    label: section.id === 'home'
      ? 'Home · Arpit Agarwal'
      : section.querySelector('h2').textContent.trim(),
    hash: `#${section.id}`,
    kind: 'Section',
  })),
  ...Array.from(document.querySelectorAll('.project-card'), (card) => ({
    label: card.querySelector('h3').textContent.trim(), hash: `#${card.id}`, kind: 'Project',
  })),
  ...Array.from(document.querySelectorAll('.article-list button'), (note) => ({
    label: note.querySelector('strong').textContent.trim(), hash: `#${note.id}`, kind: 'Note',
  })),
  ...Array.from(document.querySelectorAll('#development [data-panel]'), (demo) => ({
    label: demo.querySelector('strong').textContent.trim(), hash: `#${demo.id}`, kind: 'Demo',
  })),
];

function updateResults() {
  const query = queryInput.value.trim().toLowerCase();
  const matches = items.filter(({ label, kind, hash }) => `${label} ${kind} ${hash.slice(1)}`.toLowerCase().includes(query));
  const links = matches.map(({ label, hash, kind }) => {
    const row = document.createElement('li');
    const link = document.createElement('a');
    const category = document.createElement('small');
    link.href = hash;
    link.textContent = label;
    category.textContent = kind;
    link.append(category);
    row.append(link);
    return row;
  });
  resultsList.replaceChildren(...links);
  status.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`
    : 'No matching results.';
}

function openSearch() {
  if (document.querySelector('dialog[open]')) return;
  queryInput.value = '';
  updateResults();
  searchDialog.showModal();
}

searchButton.addEventListener('click', openSearch);
queryInput.addEventListener('input', updateResults);
document.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() === 'k' && (event.ctrlKey || event.metaKey) && !event.altKey) {
    event.preventDefault();
    openSearch();
  }
});

searchDialog.addEventListener('keydown', (event) => {
  const links = Array.from(resultsList.querySelectorAll('a'));
  const current = links.indexOf(document.activeElement);
  if (event.key === 'ArrowDown' && current < links.length - 1) {
    event.preventDefault();
    links[current + 1].focus();
  } else if (event.key === 'ArrowUp' && current >= 0) {
    event.preventDefault();
    (links[current - 1] || queryInput).focus();
  } else if (event.key === 'Enter' && document.activeElement === queryInput && links.length) {
    event.preventDefault();
    links[0].click();
  }
});

resultsList.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  searchDialog.close();
  const destination = document.getElementById(link.hash.slice(1));
  const focusTarget = destination.matches('button')
    ? destination
    : destination.querySelector('h1, h2') || destination.querySelector('h3 button') || destination.querySelector('h3');
  if (focusTarget) {
    if (!focusTarget.matches('button')) focusTarget.tabIndex = -1;
    focusTarget.focus({ preventScroll: true });
  }
});

searchDialog.addEventListener('click', (event) => {
  if (event.target === searchDialog) searchDialog.close();
});
