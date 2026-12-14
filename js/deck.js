// Disposition du paquet, coupe des cartes, confettis
function layout() {
  W = innerWidth;
  H = innerHeight;
  const mob = W < 720,
    K = mob ? 1 : Math.max(1, Math.min(1.8, Math.min(W / 1440, H / 820)));
  cw = Math.min(310, W * (mob ? (simple ? 0.68 : 0.56) : 0.64));
  ch = Math.min(410, H * (mob ? (simple ? 0.54 : 0.5) : 0.56));
  gy = H * (mob ? 0.74 : 0.78);
  cx = mob ? W - 30 - cw / 2 : W * 0.52;
  ks = mob ? 84 : 128;
  s = ks / 128;
  root.style.setProperty('--vh', H + 'px');
  root.style.setProperty('--cw', cw + 'px');
  root.style.setProperty('--ch', ch + 'px');
  root.style.setProperty('--gy', gy + 'px');
  kxp = mob ? 4 : Math.max(4, cx - cw / 2 - ks + 16);
  root.style.setProperty('--kx', kxp + 'px');
  root.style.setProperty('--ks', ks + 'px');
  root.style.setProperty('--bw', Math.min(230, Math.max(100, cx - cw / 2 - kxp - 14)) + 'px');
  cards.forEach((el, i) => {
    const k = order.indexOf(i),
      M = order.length,
      rot = k ? ROT[i] * 1.2 : ROT[i] * 0.35;
    if (k < 0) {
      el.style.visibility = 'hidden';
      el.style.zIndex = 0;
      el.classList.remove('on');
      return;
    }
    el.style.visibility = '';
    if (simple) {
      const d = ((k + M / 2) % M) - M / 2,
        a = Math.abs(d),
        stp = Math.min(W * 0.27, 285 * K);
      el.style.transformOrigin = '50% 50%';
      el.style.transform = `translate(${W / 2 - cw / 2 + d * stp}px,${H * 0.48 - ch / 2 + a * ROT[i] * 5}px) translateZ(${-a * 130 * K}px) rotateY(${-d * 20}deg) rotate(${d ? ROT[i] * 1.4 : ROT[i] * 0.25}deg) scale(${(1 - a * 0.07) * K})`;
      el.style.opacity = a > 2 ? 0 : 1;
      el.style.zIndex = 10 - a;
      el.style.filter = a ? `brightness(${1 - a * 0.07}) saturate(.8)` : 'none';
      el.classList.toggle('on', !a);
      return;
    }
    el.style.transformOrigin = '50% 100%';
    el.style.transform = `translate(${cx - cw / 2 + k * cw * 0.6}px,${gy - ch}px) rotate(${rot}deg) scale(${1 - Math.min(k, 4) * 0.1})`;
    el.style.opacity = k > 3 ? 0 : 1;
    el.style.zIndex = 20 - k;
    el.style.filter = k ? `brightness(${1 - k * 0.07}) saturate(.85)` : 'none';
    el.classList.toggle('on', !k);
  });
  dots.forEach((b, i) => {
    b.style.display = order.includes(i) ? '' : 'none';
    b.classList.toggle('on', i === order[0]);
  });
}
function accent(dir) {
  const p = P[order[0]];
  root.style.setProperty('--a', p.a);
  root.style.setProperty('--b', p.b);
  tgtA = hex(p.a);
  rt = performance.now();
  const g = $('ghost');
  g.style.setProperty('--dir', dir);
  g.style.fontSize = Math.min(W * 0.14, 190, (W * 0.94) / (p.t.length * THEMES[theme].w)) + 'px';
  g.innerHTML = [...tf(p, 't')]
    .map((c, i) => `<span style="--d:${i * 50}ms">${c === ' ' ? '&nbsp;' : c}</span>`)
    .join('');
}
function say(t) {
  const s = $('say');
  s.textContent = t;
  placeSay();
  s.classList.remove('pop');
  void s.offsetWidth;
  s.classList.add('pop');
}
function anim(c) {
  kn.classList.remove('swing', 'hop');
  void kn.offsetWidth;
  kn.classList.add(c);
}
function jump(i) {
  if (busy || order[0] === i || !order.includes(i)) return;
  while (order[0] !== i) order.push(order.shift());
  last = Date.now();
  layout();
  accent(1);
  anim('hop');
}
function cut(A, B) {
  if (busy) return;
  busy = true;
  last = Date.now();
  const i = order[0],
    el = cards[i],
    th = (ROT[i] * 0.35 * Math.PI) / 180,
    c = Math.cos(th),
    s = Math.sin(th);
  const L = Math.hypot(B.x - A.x, B.y - A.y),
    d = { x: (B.x - A.x) / L, y: (B.y - A.y) / L },
    n = { x: -d.y, y: d.x };
  const a = {
    x: cw / 2 + (A.x - cx) * c + (A.y - gy) * s,
    y: ch + (-(A.x - cx) * s + (A.y - gy) * c),
  };
  const dl = { x: d.x * c + d.y * s, y: -d.x * s + d.y * c },
    nl = { x: -dl.y, y: dl.x },
    F = 3e3;
  const poly = sg =>
    `polygon(${a.x - dl.x * F}px ${a.y - dl.y * F}px,${a.x + dl.x * F}px ${a.y + dl.y * F}px,${a.x + dl.x * F + sg * nl.x * F}px ${a.y + dl.y * F + sg * nl.y * F}px,${a.x - dl.x * F + sg * nl.x * F}px ${a.y - dl.y * F + sg * nl.y * F}px)`;
  const base = el.style.transform;
  [1, -1].forEach(sg => {
    const h = el.cloneNode(true);
    h.className = 'card on half';
    h.style.transition = 'none';
    h.style.clipPath = poly(sg);
    h.style.zIndex = 30;
    stage.appendChild(h);
    h.animate(
      [
        { transform: base, opacity: 1 },
        {
          transform: `${base} translate(${sg * n.x * 26}px,${sg * n.y * 26}px) rotate(${sg * 3}deg)`,
          offset: 0.2,
          opacity: 1,
        },
        {
          transform: `${base} translate(${sg * n.x * 90}px,${sg * n.y * 90 + 640}px) rotate(${sg * 24}deg)`,
          opacity: 0,
        },
      ],
      { duration: 1000, easing: 'cubic-bezier(.35,0,.8,.55)', fill: 'forwards' }
    ).onfinish = () => h.remove();
  });
  const cutP = P[i];
  bump(L);
  order.push(order.shift());
  el.style.transition = 'none';
  layout();
  void el.offsetWidth;
  el.style.transition = '';
  slit = { A, B, t: performance.now() };
  confetti({ x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }, d.x >= 0 ? 1 : -1, cutP);
  accent(d.x >= 0 ? 1 : -1);
  anim('swing');
  say(PRAISE[Math.floor(Math.random() * PRAISE.length)]);
  $('flash').animate([{ opacity: 0.5 }, { opacity: 0 }], { duration: 170 });
  clearTimeout(sayT);
  sayT = setTimeout(() => say(Math.random() < 0.6 ? 'Coupe-le !' : pick(IDLE)), 2800);
  setTimeout(() => (busy = false), 700);
}
function confetti(M, dir, p) {
  if (calm) return;
  const cs = [p.a, p.b, '#eef3ee'];
  for (let i = 0; i < 80; i++) {
    const a = Math.random() * 6.28,
      s = 4 + Math.random() * 11;
    bits.push({
      x: M.x,
      y: M.y,
      vx: Math.cos(a) * s + dir * 6,
      vy: Math.sin(a) * s - 5,
      w: 6 + Math.random() * 9,
      h: 4 + Math.random() * 7,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.4,
      c: cs[i % 3],
      l: 1,
    });
  }
}
