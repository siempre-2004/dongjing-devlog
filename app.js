'use strict';
const bar = document.querySelector('.filters');
const buttons = [...bar.querySelectorAll('[data-filter]')];
const rows = [...document.querySelectorAll('.log-row')];
const english = document.documentElement.lang === 'en';
bar.hidden = false;
function choose(filter) {
  for (const item of buttons) item.setAttribute('aria-pressed', String(item.dataset.filter === filter));
  let total = 0;
  for (const row of rows) {
    row.hidden = filter !== 'all' && row.dataset.area !== filter;
    if (!row.hidden) ++total;
  }
  document.getElementById('filter-result').textContent = english ? total + ' entries shown' : '显示 ' + total + ' 条手记';
}
for (const button of buttons) button.addEventListener('click', () => choose(button.dataset.filter));
function openHash() {
  const id = location.hash.slice(1);
  const row = rows.find(item => item.id === id);
  if (!row) return;
  if (row.hidden) choose('all');
  row.open = true;
}
openHash();
window.addEventListener('hashchange', openHash);
for (const link of document.querySelectorAll('.language-link')) {
  link.addEventListener('click', () => {
    const target = new URL(link.href);
    target.hash = location.hash;
    link.href = target.href;
  });
}
const dialog = document.getElementById('lightbox');
if (typeof dialog.showModal === 'function') {
  let trigger;
  for (const link of document.querySelectorAll('[data-image]')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const img = dialog.querySelector('img');
      img.src = link.href;
      img.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus());
}
