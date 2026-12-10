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

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const gallery = document.querySelector('#gallery .gallery');
if (gallery && 'IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    if (!motion.matches && !gallery.matches(':focus-within')) gallery.classList.add('is-unfolding');
    observer.disconnect();
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
  observer.observe(gallery);
}
const dialog = document.getElementById('lightbox');
if (typeof dialog.showModal === 'function') {
  const photos = [...document.querySelectorAll('#gallery [data-image]')];
  const img = dialog.querySelector('.viewer-image');
  const caption = dialog.querySelector('.viewer-caption');
  const controls = dialog.querySelector('.viewer-controls');
  let trigger, active = 0, transitionFrame = 0, touchStart;
  controls.hidden = photos.length < 2;
  function showPhoto(index, direction = 0) {
    active = (index + photos.length) % photos.length;
    const link = photos[active];
    img.src = link.href;
    img.alt = link.querySelector('img').alt;
    caption.textContent = (active + 1) + ' / ' + photos.length + ' · ' + img.alt;
    cancelAnimationFrame(transitionFrame);
    img.classList.remove('is-entering');
    img.style.setProperty('--slide-from', (direction < 0 ? -12 : 12) + 'px');
    if (!motion.matches) transitionFrame = requestAnimationFrame(() => img.classList.add('is-entering'));
  }
  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    showPhoto(index);
    dialog.showModal();
  }));
  for (const button of controls.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.viewerStep);
      showPhoto(active + step, step);
    });
  }
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    showPhoto(active + step, step);
  });
  img.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) { touchStart = null; return; }
    const point = event.touches[0];
    touchStart = {x: point.clientX, y: point.clientY};
  }, {passive:true});
  img.addEventListener('touchcancel', () => { touchStart = null; });
  img.addEventListener('touchend', event => {
    if (!touchStart || !event.changedTouches.length) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touchStart.x, dy = point.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const step = dx > 0 ? -1 : 1;
    showPhoto(active + step, step);
  }, {passive:true});
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    touchStart = null;
    trigger?.focus();
  });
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
