// Passions, compétences, photos et sections de la page
let pOrder = [0],
  curPassion = null;
const loc = e => {
  const r = $('v-projets').getBoundingClientRect();
  return { x: e.clientX - r.left, y: e.clientY - r.top };
};
function renderPassions() {
  $('v-passions').querySelector('.h2').innerHTML = 'Mes <em>passions.</em>';
  const t = $('v-passions').querySelector('.tiles');
  t.innerHTML = PASSIONS.map(
    (p, i) =>
      `<button class='tile rv' style='--i:${i + 2}' data-p='${p.id}'><b>${p.t}</b><span>${p.s}</span><i class='go'>Voir en détail</i></button>`
  ).join('');
  t.addEventListener('click', e => {
    const b = e.target.closest('.tile');
    if (b) openPassion(b.dataset.p);
  });
}
function openPassion(id) {
  const p = PASSIONS.find(x => x.id === id);
  if (!p) return;
  $('pdc').innerHTML =
    `<p class='kick rv' style='--i:0'>Passion</p><h2 class='h2 rv' style='--i:0'>${tf(p, 't')}</h2>` +
    (LANG === 'en' && p.h_en ? p.h_en() : p.h());
  curPassion = id;
  const d = $('pd');
  d.scrollTop = 0;
  d.classList.add('on');
  root.classList.add('noscroll');
  d.querySelectorAll('em[data-n]').forEach(el => {
    const n = +el.dataset.n,
      t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 1100);
      el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  });
}
function closePassion() {
  curPassion = null;
  $('pd').classList.remove('on');
  root.classList.remove('noscroll');
}
function placePhotos() {
  [...$('pstack').children].forEach((el, i) => {
    const k = pOrder.indexOf(i),
      r = [-3, 4, -6, 5][k % 4];
    el.style.transform = `translate(${k * 14}px,${k * -10}px) rotate(${k ? r : -2}deg) scale(${1 - k * 0.04})`;
    el.style.zIndex = 10 - k;
    el.style.opacity = k > 2 ? 0 : 1;
  });
}
function buildPhotos() {
  const list = PHOTOS.length ? PHOTOS : [null];
  $('pstack').innerHTML = list
    .map(u =>
      u
        ? `<figure class='pol'><img src='${u}' alt='Photo de ${ME.prenom}' loading='lazy'></figure>`
        : `<figure class='pol'><div class='ph'><div><b>+</b><br>Ta photo ici</div></div></figure>`
    )
    .join('');
  pOrder = list.map((_, i) => i);
  placePhotos();
  $('pstack').onclick = () => {
    if (pOrder.length > 1) {
      pOrder.push(pOrder.shift());
      placePhotos();
    }
  };
}
function buildSections() {
  const sec = document.createElement('section');
  sec.id = 'v-projets';
  sec.setAttribute('aria-label', 'Projets');
  [
    $('ghost'),
    $('kn'),
    $('combo'),
    $('stage'),
    $('fx'),
    document.querySelector('.bar'),
    $('mode'),
    $('fbtn'),
    document.querySelector('.ground'),
  ].forEach(el => sec.appendChild(el));
  $('v-passions').before(sec);
  const sk = document.createElement('section');
  sk.className = 'view';
  sk.id = 'v-competences';
  sk.setAttribute('aria-label', 'Compétences');
  sk.innerHTML =
    "<h2 class='h2 rv' style='--i:0' data-en='My <em>skills.</em>'>Mes <em>compétences.</em></h2><p class='lead rv' style='--i:1' data-en='The languages, tools and libraries I use to build my projects.'>Les langages, outils et bibliothèques que j’utilise pour construire mes projets.</p><div id='sgrid'></div>";
  sec.after(sk);
  const fr = document.createElement('div');
  fr.className = 'frame rv';
  fr.style.setProperty('--i', '3');
  fr.innerHTML =
    "<div class='pstack' id='pstack'></div><p class='fhint' data-en='Tear off the photo to see the next one'>Arrache la photo pour voir la suivante</p>";
  $('v-accueil').insertBefore(fr, $('v-accueil').querySelector('.marq'));
  const pd = document.createElement('div');
  pd.className = 'pd';
  pd.id = 'pd';
  pd.setAttribute('role', 'dialog');
  pd.setAttribute('aria-modal', 'true');
  pd.setAttribute('aria-label', 'Détail de la passion');
  pd.innerHTML =
    "<button class='mode back' id='pdb'>← <span data-en='Back to passions'>Retour aux passions</span></button><div id='pdc'></div>";
  document.body.appendChild(pd);
}
function setView(v) {
  view = v;
  document.body.dataset.view = v;
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.go === v));
  moveInd();
  try {
    history.replaceState(null, '', '#' + v);
  } catch (e) {}
  if (v === 'projets') {
    last = Date.now();
    accent(1);
  } else setAcc(v === 'accueil' ? THEMES[theme].pal[hi % THEMES[theme].pal.length] : ACC[v]);
}
function onScroll() {
  if (introOn) return;
  const mid = innerHeight * 0.45;
  let c = 'accueil';
  for (const v of VIEWS) {
    if ($('v-' + v).getBoundingClientRect().top <= mid) c = v;
  }
  if (c !== view) setView(c);
}
goTo = function (v) {
  if (!VIEWS.includes(v)) return;
  closeMenu();
  const el = $('v-' + v);
  if (el) el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
};
function placeSay() {
  const s = $('say');
  if (!s || !s.offsetWidth) return;
  s.style.translate = 'none';
  const w = s.offsetWidth,
    hx = ks * 0.42;
  let left = hx - w / 2;
  const ab = kxp + left;
  if (ab < 4) left += 4 - ab;
  if (kxp + left + w > W - 4) left -= kxp + left + w - (W - 4);
  s.style.left = left + 'px';
  s.style.setProperty('--tx', hx - left - 6 + 'px');
}
function renderSkills() {
  const lv = n => (n < 40 ? 'Notions' : n < 60 ? 'Intermédiaire' : n < 80 ? 'Solide' : 'Avancé');
  $('sgrid').innerHTML = SKILLS.map(
    (g, gi) =>
      `<h3 class='sub rv' style='--i:${gi * 2 + 2}'>${g.g}</h3><div class='sgroup'>${g.l
        .map(([n, v], i) => {
          const on = Math.round((v / 100) * 12);
          return `<div class='sk rv' style='--i:${gi * 2 + 3}'><span class='pc'>${v}%</span><b>${n}</b><small>${lv(v)}</small><div class='segs'>${Array.from({ length: 12 }, (_, k) => `<i class='${k < on ? 'on' : ''}${k === on - 1 ? ' tip' : ''}' style='--k:${k}'></i>`).join('')}</div></div>`;
        })
        .join('')}</div>`
  ).join('');
}
placePhotos = function (skip) {
  [...$('pstack').querySelectorAll('.pol')].forEach((el, i) => {
    if (el === skip) return;
    const k = pOrder.indexOf(i),
      r = [-3, 4, -6, 5][k % 4];
    el.style.transform = `translate(${k * 14}px,${k * -10}px) rotate(${k ? r : -2}deg) scale(${1 - k * 0.04})`;
    el.style.zIndex = 10 - k;
    el.style.opacity = k > 2 ? 0 : 1;
    el.style.pointerEvents = k ? 'none' : 'auto';
  });
};
function tearPhoto(el, dx, dy) {
  const st = $('pstack'),
    bit = document.createElement('i');
  bit.className = 'tapebit';
  st.appendChild(bit);
  setTimeout(() => bit.remove(), 900);
  el.style.zIndex = 30;
  el.style.transform = `translate(${dx * 4}px,${dy * 4 - 60}px) rotate(${dx >= 0 ? 40 : -40}deg)`;
  el.style.opacity = 0;
  el.style.pointerEvents = 'none';
  pOrder.push(pOrder.shift());
  placePhotos(el);
  setTimeout(() => {
    el.style.transition = 'none';
    placePhotos();
    void el.offsetWidth;
    el.style.transition = '';
  }, 700);
}
buildPhotos = function () {
  const list = PHOTOS.length ? PHOTOS : [null, null, null],
    st = $('pstack');
  st.innerHTML = list
    .map((u, i) =>
      u
        ? `<figure class='pol'><img src='${u}' alt='${tr('Photo de')} ${ME.prenom}' draggable='false'></figure>`
        : `<figure class='pol'><div class='ph'><div><b>+</b><br>Photo ${i + 1}</div></div></figure>`
    )
    .join('');
  pOrder = list.map((_, i) => i);
  placePhotos();
  let d = null;
  st.onpointerdown = e => {
    const els = st.querySelectorAll('.pol');
    if (els.length < 2 || d) return;
    const top = els[pOrder[0]];
    if (!top.contains(e.target)) return;
    d = { el: top, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
    top.style.transition = 'none';
    top.classList.add('rip');
    st.setPointerCapture(e.pointerId);
  };
  st.onpointermove = e => {
    if (!d) return;
    d.dx = e.clientX - d.x;
    d.dy = e.clientY - d.y;
    d.el.style.transform = `translate(${d.dx}px,${d.dy}px) rotate(${-2 + d.dx * 0.06}deg)`;
  };
  st.onpointerup = st.onpointercancel = () => {
    if (!d) return;
    const { el, dx, dy } = d;
    d = null;
    el.style.transition = '';
    el.classList.remove('rip');
    const m = Math.hypot(dx, dy);
    if (m > 70 || m < 6) tearPhoto(el, m < 6 ? 60 : dx, m < 6 ? -40 : dy);
    else placePhotos();
  };
};
say = function () {};
placeSay = function () {};
const lumi = h => {
  const r = parseInt(h.slice(0, 2), 16),
    g = parseInt(h.slice(2, 4), 16),
    b = parseInt(h.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};
renderSkills = function () {
  if (typeof ICONS === 'undefined') return; // icônes pas encore chargées : loadIcons() relancera le rendu
  const lv = n => tr(n < 40 ? 'Notions' : n < 60 ? 'Intermédiaire' : n < 80 ? 'Solide' : 'Avancé');
  let n = 0;
  $('sgrid').innerHTML = SK2.map(
    g =>
      `<h3 class='sub rv' style='--i:2'>${tf(g, 'g')}</h3><div class='orbs'>${g.l
        .map(s => {
          const k = ICONS[s.i],
            ic = k
              ? `<svg class='ico' viewBox='0 0 24 24' aria-hidden='true'><path fill='${lumi(k.h) < 0.25 ? 'var(--ink)' : '#' + k.h}' d='${k.p}'/></svg>`
              : `<div class='ico mg' style='color:${s.c || 'var(--a)'}'>${s.m}</div>`;
          return `<div class='orb rv' style='--i:3;--n:${n++};--v:${s.v}'><div class='disc'><svg class='ring' viewBox='0 0 100 100'><circle class='trk' cx='50' cy='50' r='45'/><circle class='arc' cx='50' cy='50' r='45' pathLength='100'/></svg>${ic}</div><b>${tf(s, 'n')}</b><small>${lv(s.v)}&nbsp;· ${s.v}&nbsp;%</small></div>`;
        })
        .join('')}</div>`
  ).join('');
};
renderPassions = function () {
  const sec = $('v-passions');
  sec.querySelector('.h2').innerHTML = tr('Mes <em>passions.</em>');
  const t = sec.querySelector('.tiles') || sec.querySelector('.pans');
  t.className = 'pans';
  t.innerHTML = PASS2.map(
    (p, i) =>
      `<button class='pan rv${i ? '' : ' on'}' style='--i:${i + 2}' data-p='${p.id}'><div class='art'>${p.art}</div><div class='inner'><span class='pn'>0${i + 1}</span><h3 class='tv'>${tf(p, 't')}</h3><h3 class='th'>${tf(p, 't')}</h3><p>${tf(p, 's')}</p><i class='go'>${tr('Voir en détail')}</i></div></button>`
  ).join('');
  const pans = [...t.children];
  pans.forEach(b => {
    const on = () => pans.forEach(x => x.classList.toggle('on', x === b));
    b.addEventListener('pointerenter', on);
    b.addEventListener('focus', on);
    b.addEventListener('click', () => openPassion(b.dataset.p));
  });
};
openPassion = function (id) {
  const p = PASS2.find(x => x.id === id);
  if (!p) return;
  $('pdc').innerHTML =
    `<p class='kick rv' style='--i:0'>Passion</p><h2 class='h2 rv' style='--i:0'>${tf(p, 't')}</h2>` +
    (LANG === 'en' && p.h_en ? p.h_en() : p.h());
  curPassion = id;
  const d = $('pd');
  d.scrollTop = 0;
  d.classList.add('on');
  root.classList.add('noscroll');
  d.querySelectorAll('em[data-n]').forEach(el => {
    const n = +el.dataset.n,
      t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 1100);
      el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  });
};
