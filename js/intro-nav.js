// Intro, navigation entre les vues, citation
let introDone = false,
  introOn = false,
  introT = 0,
  introPause = false,
  introIv = 0,
  hi = 0,
  ri = 0;
function setAcc(c) {
  root.style.setProperty('--a', c);
  root.style.setProperty('--b', c);
  tgtA = hex(c);
  rt = performance.now();
}
function toast(t, ms) {
  const e = $('toast');
  e.textContent = t;
  e.classList.add('on');
  clearTimeout(e._t);
  e._t = setTimeout(() => e.classList.remove('on'), ms || 2200);
}
function typeIn(el, txt, sp) {
  const my = (el._k = (el._k || 0) + 1);
  if (calm) {
    el.textContent = txt;
    return;
  }
  el.textContent = '';
  let i = 0;
  (function n() {
    if (el._k !== my) return;
    el.textContent = txt.slice(0, ++i);
    if (i < txt.length) setTimeout(n, sp);
  })();
}
function setRole() {
  const r = $('role');
  r.textContent = ME.roles[ri % ME.roles.length];
  r.classList.remove('sw');
  void r.offsetWidth;
  r.classList.add('sw');
}
function typeHome() {
  typeIn($('kick'), tr('Bienvenue, voyageur.'), 45);
  setTimeout(() => typeIn($('sit'), ME.sit, 14), 700);
  ri = 0;
  setRole();
}
function scr(el, delay) {
  const sp = [...el.children],
    t0 = performance.now() + delay,
    G = '#@$%&*+=?<>01234567';
  (function tick(n) {
    const t = n - t0;
    sp.forEach((x, i) => {
      const f = x.dataset.f;
      if (t < 0) x.textContent = '\u00a0';
      else if (t > 300 + i * 55) x.textContent = f === ' ' ? '\u00a0' : f;
      else x.textContent = f === ' ' ? '\u00a0' : G[(Math.random() * G.length) | 0];
    });
    if (t < 300 + sp.length * 55 + 60) requestAnimationFrame(tick);
  })(performance.now());
}
function moveInd() {
  const a = document.querySelector('.nav a.on'),
    i = $('ind');
  if (!a || !i) return;
  i.style.width = a.offsetWidth + 'px';
  i.style.transform = 'translateX(' + a.offsetLeft + 'px)';
}
function enter(v) {
  const el = $('v-' + v);
  if (!el) return;
  el.classList.remove('in');
  void el.offsetWidth;
  if (v !== 'accueil' || introDone) el.classList.add('in');
  if (v === 'accueil' && introDone) typeHome();
}
function closeMenu() {
  $('nav').classList.remove('open');
  $('burger').classList.remove('on');
  $('burger').setAttribute('aria-expanded', 'false');
}
function goTo(v, instant) {
  if (!VIEWS.includes(v) || v === view || v === pend) return;
  pend = v;
  closeMenu();
  const swap = () => {
    view = v;
    pend = '';
    busy = false;
    document.body.dataset.view = v;
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.go === v));
    moveInd();
    try {
      if (location.hash !== '#' + v) location.hash = v;
    } catch (e) {}
    if (v === 'projets') {
      layout();
      accent(1);
      last = Date.now();
    } else setAcc(v === 'accueil' ? P[hi].a : ACC[v]);
    enter(v);
  };
  if (instant || calm) {
    swap();
    return;
  }
  const cu = $('curtain');
  cu.firstChild.textContent = tr(LABEL[v]);
  cu.style.display = 'grid';
  cu.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], {
    duration: 480,
    easing: 'cubic-bezier(.7,0,.3,1)',
    fill: 'forwards',
  }).onfinish = () => {
    swap();
    cu.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
      duration: 480,
      delay: 120,
      easing: 'cubic-bezier(.7,0,.3,1)',
      fill: 'forwards',
    }).onfinish = () => {
      cu.style.display = 'none';
    };
  };
}
let quoteMode = 'enc';
function renderQuote(mode) {
  quoteMode = mode;
  const enc = mode === 'enc',
    Q = quoteText(),
    q = enc ? leet(Q) : Q;
  $('pt').className = enc ? 'enc' : '';
  $('pt').innerHTML =
    '« ' +
    q
      .split(' ')
      .map((w, i) => `<span style='--d:${150 + i * 70}ms'>${w}</span>`)
      .join(' ') +
    ' »';
  $('pc').setAttribute('aria-pressed', enc);
  $('pn').setAttribute('aria-pressed', !enc);
}
function openPop() {
  renderQuote('enc');
  $('pop').hidden = false;
  introPause = true;
  $('px').focus();
}
function closePop() {
  $('pop').hidden = true;
  introPause = false;
  introT = Math.max(0, introT - 2000);
}
function startIntro() {
  const it = $('intro');
  introOn = true;
  introT = 0;
  introPause = false;
  root.classList.add('noscroll');
  scrollTo({ top: 0, behavior: 'instant' });
  it.classList.remove('open');
  it.style.display = 'block';
  ['b1', 'b2'].forEach(id => {
    const b = $(id);
    b.classList.remove('go', 'out');
    void b.offsetWidth;
    b.classList.add('go');
  });
  scr($('b1'), 550);
  scr($('b2'), 900);
  $('ih').classList.remove('on');
  setTimeout(() => $('ih').classList.add('on'), 3200);
  clearInterval(introIv);
  introIv = setInterval(() => {
    if (!introOn || introPause) return;
    introT += 100;
    if (introT >= 7500) endIntro();
  }, 100);
}
function endIntro() {
  if (!introOn) return;
  introOn = false;
  clearInterval(introIv);
  const it = $('intro');
  ['b1', 'b2'].forEach(id => {
    const b = $(id);
    b.classList.remove('go');
    b.classList.add('out');
  });
  setTimeout(() => it.classList.add('open'), 750);
  setTimeout(() => {
    introDone = true;
    if (view === 'accueil') {
      $('v-accueil').classList.add('in');
      typeHome();
    }
  }, 950);
  setTimeout(() => {
    it.style.display = 'none';
    root.classList.remove('noscroll');
  }, 1700);
}
