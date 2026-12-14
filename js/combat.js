// Combo, mode simple, mort du chevalier
const TH = [0, 40, 85, 140, 205, 285, 380],
  pick = a => a[Math.floor(Math.random() * a.length)];
let pf = 0,
  sw = false;
function bump(L) {
  hits++;
  lastCut = performance.now();
  pts = Math.min(499, pts + 16 + Math.min(L, 500) / 30);
  const r = TH.reduce((a, t, i) => (pts >= t ? i : a), 0),
    up = r > rank;
  rank = r;
  $('combo').classList.remove('off');
  $('hits').textContent = hits + tr(hits > 1 ? ' coupes' : ' coupe');
  $('rk').textContent = RANKS[r][0];
  $('rkname').textContent = tr(RANKS[r][1]);
  const k = $('rk');
  k.classList.remove('sl');
  void k.offsetWidth;
  k.classList.add('sl');
  if (up && r >= 4)
    setTimeout(() => say(r === 6 ? 'Je suis un artiste.' : 'Je commence à avoir chaud…'), 1000);
}
function tickCombo(now) {
  const dt = Math.min(0.1, (now - pf) / 1000);
  pf = now;
  if (rank < 0) return;
  if (now - lastCut > 1800) pts = Math.max(0, pts - 8 * dt);
  if (pts <= 0) {
    rank = -1;
    hits = 0;
    $('combo').classList.add('off');
    return;
  }
  const r = TH.reduce((a, t, i) => (pts >= t ? i : a), 0);
  if (r !== rank) {
    rank = r;
    $('rk').textContent = RANKS[r][0];
    $('rkname').textContent = tr(RANKS[r][1]);
  }
  const lo = TH[rank],
    hi = TH[rank + 1] || 500;
  $('mring').style.strokeDashoffset = 402 * (1 - Math.min(1, (pts - lo) / (hi - lo)));
}
function stepTo(dir) {
  if (busy) return;
  busy = true;
  dir > 0 ? order.push(order.shift()) : order.unshift(order.pop());
  last = Date.now();
  layout();
  accent(dir);
  setTimeout(() => (busy = false), 450);
}
function setMode(s) {
  busy = false;
  simple = s;
  document.body.classList.toggle('simple', simple);
  if (!simple && dead) revive();
  syncMode();
  trail = [];
  bits = [];
  pts = 0;
  rank = -1;
  hits = 0;
  $('combo').classList.add('off');
  layout();
  accent(1);
}
stage.addEventListener('click', e => {
  if (!simple || sw) return;
  const u = document.elementFromPoint(e.clientX, e.clientY),
    el = (u && u.closest('.card')) || e.target.closest('.card');
  if (!el || el.classList.contains('half')) return;
  const i = cards.indexOf(el);
  if (i === order[0]) openProject(i);
  else jump(i);
});
addEventListener(
  'wheel',
  e => {
    if (!simple || busy || view !== 'projets' || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const v = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(v) > 12) stepTo(v > 0 ? 1 : -1);
  },
  { passive: true }
);
$('mode').onclick = () => setMode(!simple);
$('back').onclick = () => {
  $('wasted').classList.remove('on');
  setMode(true);
};
function revive() {
  dead = false;
  kn.style.display = '';
  kn.querySelector('svg').style.visibility = '';
  kn.querySelectorAll('.kh').forEach(h => h.remove());
  say('Je t’ai pardonné. Presque.');
}
function killKnight(A, B) {
  busy = true;
  dead = true;
  last = Date.now();
  clearTimeout(sayT);
  const L = Math.hypot(B.x - A.x, B.y - A.y),
    d = { x: (B.x - A.x) / L, y: (B.y - A.y) / L },
    n = { x: -d.y, y: d.x },
    F = 3e3,
    a = { x: A.x - kxp, y: A.y - (gy - ks) };
  const svg = kn.querySelector('svg'),
    hv = [];
  [1, -1].forEach(sg => {
    const h = document.createElement('div');
    h.className = 'kh';
    h.innerHTML = svg.outerHTML;
    h.style.clipPath = `polygon(${a.x - d.x * F}px ${a.y - d.y * F}px,${a.x + d.x * F}px ${a.y + d.y * F}px,${a.x + d.x * F + sg * n.x * F}px ${a.y + d.y * F + sg * n.y * F}px,${a.x - d.x * F + sg * n.x * F}px ${a.y - d.y * F + sg * n.y * F}px)`;
    kn.appendChild(h);
    hv.push(h);
    h.animate(
      [
        { transform: 'none' },
        { transform: `translate(${sg * n.x * 14}px,${sg * n.y * 14}px) rotate(${sg * 5}deg)` },
      ],
      { duration: 600, fill: 'forwards', easing: 'ease-out' }
    );
  });
  svg.style.visibility = 'hidden';
  slit = { A, B, t: performance.now() };
  $('flash').animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: 170 });
  say('Mais je te faisais confiance, moi… :(');
  setTimeout(() => {
    hv.forEach(h => h.remove());
    kn.style.display = 'none';
    const M = { x: kxp + ks / 2, y: gy - ks / 2 };
    confetti(M, 1, { a: '#f7f6f0', b: '#ff4f8b' });
    confetti(M, -1, { a: '#eef3ee', b: '#ffb703' });
    $('flash').animate([{ opacity: 0.85 }, { opacity: 0 }], { duration: 380 });
  }, 1800);
  setTimeout(() => {
    pts = 0;
    rank = -1;
    hits = 0;
    $('combo').classList.add('off');
    $('wasted').classList.add('on');
  }, 2600);
}
