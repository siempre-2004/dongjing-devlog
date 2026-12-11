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

// Painted willow leaves and catkins drift within the scroll, behind the text veil.
(() => {
  const hero = document.querySelector('.scroll-hero');
  const mist = hero?.querySelector('.hero-mist');
  if (!mist) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-breeze';
  canvas.setAttribute('aria-hidden','true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  mist.after(canvas);

  let seed = 1119;
  const rand = () => ((seed = (Math.imul(seed,1664525)+1013904223) >>> 0) / 4294967296);
  const flecks = Array.from({length:63}, (_, i) => ({
    x: .16+.84*rand(), y: rand(), depth: rand(), phase:rand()*Math.PI*2,
    angle:rand()*Math.PI*2, kind: i%4===0 ? 'catkin' : 'leaf',
    hue: i%4===0 ? '#b5914d' : i%2 ? '#5a6e43' : '#9c8c54'
  }));
  let w=0, h=0, dpr=1, frame=0, visible=true, last=0, t=0;
  const wrap = (x, m) => ((x % m) + m) % m;
  function leafShape(){
    ctx.beginPath();ctx.moveTo(-.65,.05);
    ctx.bezierCurveTo(-.34,-.29,.29,-.36,.63,-.10);
    ctx.bezierCurveTo(.13,-.03,-.20,.24,-.65,.05);
    ctx.fill();
  }
  // Branches follow the same gust at different phases, so the tips lag the stems.
  const stems = [
    [.99,.003,-.15,.25,.78], [1.01,-.04,-.22,.20,.48],
    [.95,-.026,-.105,.32,1.40], [.89,-.035,-.088,.20,1.91],
    [1.03,.017,-.10,.35,2.43], [.84,-.07,-.082,.21,2.69]
  ];
  function willow(){
    const mobile=w<590;
    const scale=Math.min(w,h);
    const wind=Math.sin(t*1.28)*.017+Math.sin(t*2.04+.42)*.007;
    for(let j=0;j<(mobile?4:stems.length);j++){
      const [ax,ay,run,fall,phase]=stems[j];
      const wave=wind+Math.sin(t*1.62+phase)*.018;
      const startX=w*ax,startY=h*ay;
      const side=run+(mobile?.027:0);
      const length=fall*(mobile?.85:1);
      const path = u => [
        startX+w*(side*Math.sin(u*1.17)+(wave+.012*Math.sin(t*2.8-u*2.5+phase))*u*u),
        startY+h*(length*u**1.51+.014*Math.sin(u*2.9))
      ];
      ctx.save();
      ctx.globalAlpha=.59;
      ctx.lineWidth=Math.max(.75,scale*.0026-j*.11);
      ctx.strokeStyle=j%2?'#464d34':'#4f5638';
      ctx.beginPath();ctx.moveTo(startX,startY);
      for(let k=1;k<=18;k++){const [px,py]=path(k/18);ctx.lineTo(px,py);}
      ctx.stroke();
      for(let k=0;k<10;k++){
        const u=.16+k*.084;
        const [px,py]=path(u);
        const direction=k%2===0?1:-1;
        const size=(13+scale*.045)*(1-.40*u)*(1+.13*Math.sin(k*3.2+phase));
        ctx.save();
        ctx.translate(px,py);
        ctx.rotate(Math.PI*.56+direction*(.32+.16*Math.sin(k+phase))+.19*Math.sin(t*2.4-u*3+phase));
        ctx.translate(size*.34,0);
        ctx.scale(size,size*(.75+.25*Math.sin(t*1.7+k)));
        ctx.globalAlpha=.51+.21*Math.sin(k*.76+j);
        ctx.fillStyle=(k+j)%3===0?'#898554':'#4e6340';
        leafShape();
        ctx.strokeStyle='#cec18a';ctx.lineWidth=.025;ctx.globalAlpha=.45;
        ctx.beginPath();ctx.moveTo(-.53,.022);ctx.quadraticCurveTo(.03,-.12,.48,-.105);ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }
  }
  function draw() {
    if (!w || !h) return;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const gust = Math.sin(t*.71)*38 + Math.sin(t*1.17)*19;
    const budget = w < 590 ? 33 : flecks.length;
    for (let i=0;i<budget;i++) {
      const p=flecks[i], depth=p.depth;
      const x=wrap(p.x*(w+90) + t*(15+depth*48) + gust + Math.sin(t*.84+p.phase)*(9+depth*22),w+90)-45;
      const y=wrap(p.y*(h+75) + t*(15+depth*34) + Math.sin(t*.65+p.phase)*11,h+75)-35;
      const right = Math.max(.16, Math.min(1, (x/w-.22)/.42));
      ctx.save();
      ctx.translate(x,y);
      ctx.rotate(p.angle + t*(.18+depth*.36) + Math.sin(t*1.25+p.phase)*.65);
      if(p.kind==='catkin'){
        ctx.globalAlpha=(.48+depth*.40)*right;
        ctx.strokeStyle='#fffae6';ctx.shadowColor='#756949';ctx.shadowBlur=1.8*dpr;
        ctx.lineWidth=1.05;
        ctx.beginPath();
        for(let j=0;j<5;j++){
          const a=j*1.26+p.phase;
          ctx.moveTo(0,0);ctx.quadraticCurveTo(Math.cos(a)*1.1,Math.sin(a)*2.7,Math.cos(a)*(3.1+depth*3.7),Math.sin(a)*(3.1+depth*3.7));
        }
        ctx.stroke();
      } else {
        const size=7+19*depth+((i%7===0)?11:0), turn=.38+.62*Math.abs(Math.cos(t*.74+p.phase));
        ctx.scale(size,size*turn);
        ctx.globalAlpha=(.36+.48*depth)*right;
        ctx.fillStyle=p.hue;
        leafShape();
        ctx.strokeStyle='#dbcc9c'; ctx.lineWidth=.045;
        ctx.beginPath();ctx.moveTo(-.49,.02);ctx.quadraticCurveTo(.09,-.13,.53,-.10);ctx.stroke();
      }
      ctx.restore();
    }
    willow();
  }
  function fit() {
    const box=hero.getBoundingClientRect();
    w=box.width;h=box.height;dpr=Math.min(window.devicePixelRatio||1,1.6);
    const width=Math.round(w*dpr),height=Math.round(h*dpr);
    if (canvas.width!==width || canvas.height!==height) {canvas.width=width;canvas.height=height;}
    if(!reduced.matches) draw();
  }
  function tick(now){
    if(last) t+=Math.min(40,now-last)*.001;
    last=now;
    draw();
    frame=requestAnimationFrame(tick);
  }
  function schedule(){
    cancelAnimationFrame(frame);last=0;
    if(visible && !document.hidden && !reduced.matches) frame=requestAnimationFrame(tick);
  }
  fit();
  if(typeof ResizeObserver==='function') new ResizeObserver(fit).observe(hero);
  else window.addEventListener('resize',fit,{passive:true});
  if(typeof IntersectionObserver==='function') new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;schedule();
  }).observe(hero);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',schedule);
  schedule();
})();
