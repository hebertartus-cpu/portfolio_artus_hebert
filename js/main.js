// Initialisation et branchement des évènements
// Les icônes (45 Ko) ne bloquent pas le premier affichage : chargées juste après
function loadIcons() {
  const s = document.createElement('script');
  s.src = 'js/data/icons.js';
  s.onload = () => renderSkills();
  document.head.appendChild(s);
}
function boot2() {
  setMeText();
  renderPassions();
  loadIcons();
  buildPhotos();
  const io = new IntersectionObserver(
    es =>
      es.forEach(e => {
        if (
          !e.isIntersecting ||
          (e.intersectionRatio < 0.25 && e.intersectionRect.height < innerHeight * 0.3)
        )
          return;
        const el = e.target;
        if (el.id === 'v-accueil' && !introDone) return;
        if (!el.classList.contains('in')) {
          el.classList.add('in');
          if (el.id === 'v-accueil') typeHome();
        }
      }),
    { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
  );
  VIEWS.forEach(v => io.observe($('v-' + v)));
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('pointercancel', () => {
    drag = false;
    trail = [];
  });
  $('pdb').onclick = closePassion;
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('pd').classList.contains('on')) closePassion();
  });
  const h = location.hash.slice(1);
  if (VIEWS.includes(h) && h !== 'accueil')
    setTimeout(() => $('v-' + h).scrollIntoView({ behavior: 'auto' }), 60);
  onScroll();
  placeSay();
  addEventListener('resize', () => setTimeout(placeSay, 60));
}
function boot() {
  $('name').innerHTML =
    [...ME.prenom].map((c, i) => `<span class='rv' style='--i:${i + 1}'>${c}</span>`).join('') +
    (ME.nom ? `<small class='rv' style='--i:6'>${ME.nom}</small>` : '');
  setMarq();
  [
    ['b1', 'W3lcome B4ck'],
    ['b2', 'Tr4vell3r'],
  ].forEach(([id, t]) => {
    $(id).innerHTML = [...t]
      .map(
        ch =>
          `<span${/\d/.test(ch) ? ` class='dg' tabindex='0' role='button' aria-label='Afficher la citation'` : ''} data-f='${ch}'>${ch === ' ' ? '&nbsp;' : ch}</span>`
      )
      .join('');
  });
  document.querySelectorAll('[data-go]').forEach(a =>
    a.addEventListener('click', e => {
      e.preventDefault();
      goTo(a.dataset.go);
    })
  );
  document.querySelectorAll('[data-k]').forEach(a =>
    a.addEventListener('click', e => {
      e.preventDefault();
      const u = CONTACT[a.dataset.k];
      if (!u) toast(tr('Ce lien arrive bientôt.'));
      else if (a.dataset.k === 'email') location.href = 'mailto:' + u;
      else window.open(u, '_blank', 'noopener');
    })
  );
  $('burger').onclick = () => {
    const o = $('nav').classList.toggle('open');
    $('burger').classList.toggle('on', o);
    $('burger').setAttribute('aria-expanded', o);
  };
  $('intro').addEventListener('click', e => {
    if (e.target.closest('.dg')) openPop();
  });
  $('intro').addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.classList.contains('dg')) openPop();
  });
  $('skip').onclick = endIntro;
  $('px').onclick = closePop;
  $('pc').onclick = () => renderQuote('enc');
  $('pn').onclick = () => renderQuote('dec');
  buildThemeMenu();
  $('thmb').onclick = e => {
    e.stopPropagation();
    const o = $('thm').classList.toggle('open');
    $('thmb').setAttribute('aria-expanded', o);
  };
  $('thmp').addEventListener('click', e => {
    const b = e.target.closest('.topt');
    if (b) setTheme(b.dataset.t);
  });
  document.addEventListener('click', () => {
    $('thm').classList.remove('open');
    $('thmb').setAttribute('aria-expanded', 'false');
  });
  $('pop').addEventListener('click', e => {
    if (e.target === $('pop')) closePop();
  });
  $('replay').onclick = () => {
    introDone = false;
    $('v-accueil').classList.remove('in');
    startIntro();
  };
  addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (!$('pop').hidden) closePop();
      else if (introOn) endIntro();
      closeMenu();
    }
  });
  addEventListener('hashchange', () => goTo(location.hash.slice(1)));
  addEventListener('resize', moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);
  addEventListener('pointermove', e => {
    if (LITE || view !== 'accueil' || !introDone) return;
    document.querySelectorAll('#name span').forEach(x => {
      const r = x.getBoundingClientRect(),
        d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)),
        f = Math.max(0, 1 - d / 240);
      x.style.transform = `translateY(${-f * 26}px) rotate(${f * 9}deg) scale(${1 + f * 0.1})`;
      x.style.color = `color-mix(in srgb,var(--a) ${Math.round(f * 100)}%,var(--ink))`;
    });
  });
  setInterval(() => {
    if (view === 'accueil' && introDone && !LITE) {
      ri++;
      setRole();
    }
  }, 2800);
  setInterval(() => {
    if (view === 'accueil' && introDone && !LITE) {
      hi = (hi + 1) % P.length;
      setAcc(P[hi].a);
    }
  }, 4500);
  setInterval(() => {
    if (!introOn) return;
    const d = [...document.querySelectorAll('#intro .dg')];
    if (!d.length) return;
    const x = d[(Math.random() * d.length) | 0],
      f = x.dataset.f;
    x.textContent = LEET[f] || f;
    setTimeout(() => (x.textContent = f), 140);
  }, 1800);
  const h = location.hash.slice(1),
    st = VIEWS.includes(h) ? h : 'accueil';
  view = st;
  document.body.dataset.view = st;
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.go === st));
  moveInd();
  let sv = null;
  try {
    sv = localStorage.getItem('theme');
  } catch (e) {}
  applyTheme(THEMES[sv] ? sv : 'cosmic');
  $('lang').onclick = () => {
    LANG = LANG === 'en' ? 'fr' : 'en';
    try {
      localStorage.setItem('lang', LANG);
    } catch (e) {}
    applyLang();
  };
  if (LANG === 'en') applyLang();
  if (st === 'accueil' && !LITE) {
    setAcc(P[0].a);
    startIntro();
  } else {
    introDone = true;
    $('intro').style.display = 'none';
    if (st === 'projets') {
      layout();
      accent(1);
    } else if (st === 'accueil') setAcc(P[0].a);
    else setAcc(ACC[st]);
    enter(st);
  }
}
buildSections();
setMode(true);
size();
accent(1);
requestAnimationFrame(frame);
boot();
boot2();
document.body.classList.add('ready');
