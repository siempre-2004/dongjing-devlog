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

const caseStudy = document.querySelector('[data-case]');
if (caseStudy) {
  const visual = caseStudy.querySelector('.case-visual');
  const progress = caseStudy.querySelector('.case-progress');
  const play = caseStudy.querySelector('.play-steps');
  const nav = caseStudy.querySelector('.step-nav');
  const buttons = [...nav.querySelectorAll('button')];
  const panels = [...caseStudy.querySelectorAll('.step-content')];
  let timer = 0, active = 0;
  const playLabel = english ? '▶ Play the breakdown' : '▶ 播放制作过程';
  const pauseLabel = english ? 'Ⅱ Pause' : 'Ⅱ 暂停';
  nav.hidden = false;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play.hidden = false;
  function stop() {
    clearInterval(timer);
    timer = 0;
    play.textContent = playLabel;
    play.setAttribute('aria-pressed','false');
  }
  function setStep(i) {
    active = i;
    visual.dataset.step = i;
    progress.style.setProperty('--step-width', ((i + 1) / panels.length * 100) + '%');
    panels.forEach((p,j) => { p.hidden = j !== i; });
    buttons.forEach((b,j) => b.setAttribute('aria-pressed',String(j === i)));
  }
  setStep(0);
  buttons.forEach((button,i) => button.addEventListener('click', () => { stop(); setStep(i); }));
  play.addEventListener('click', () => {
    if (timer) return stop();
    setStep(0);
    play.textContent = pauseLabel;
    play.setAttribute('aria-pressed','true');
    timer = setInterval(() => {
      if (active >= panels.length - 1) return stop();
      setStep(active + 1);
    }, 2900);
  });
  window.addEventListener('pagehide', stop);
}
