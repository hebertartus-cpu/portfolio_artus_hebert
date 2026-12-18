// Canvas, boucle d’animation, souris et clavier
const ht = $('ht'),
  hx = ht.getContext('2d'),
  fx = $('fx'),
  fc = fx.getContext('2d');
function size() {
  const d = Math.min(devicePixelRatio || 1, 2);
  layout();
  for (const c of [ht, fx]) {
    c.width = W * d;
    c.height = H * d;
    c.getContext('2d').setTransform(d, 0, 0, d, 0, 0);
  }
}
function frame(now) {
  liteWatch(now);
  tickCombo(now);
  for (let i = 0; i < 3; i++) colA[i] += (tgtA[i] - colA[i]) * 0.08;
  // Mode léger : rien à dessiner tant qu'il n'y a ni trait de coupe ni éclats
  if (LITE && !trail.length && !slit && !bits.length) {
    requestAnimationFrame(frame);
    return;
  }
  const c = colA.map(Math.round).join(','),
    S = 26,
    ox = cx,
    oy = gy - ch / 2;
  hx.clearRect(0, 0, W, H);
  if (!LITE && theme !== 'cosmic') drawBg(now, c);
  for (let i = 0; i < (theme === 'cosmic' && !LITE ? net.length : 0); i++) {
    const p = net[i],
      dx = p.x - mouse.x,
      dy = p.y - mouse.y,
      d2 = dx * dx + dy * dy;
    if (d2 < 22500) {
      const d = Math.sqrt(d2) || 1;
      p.vx += (dx / d) * 0.35;
      p.vy += (dy / d) * 0.35;
    }
    p.vx *= 0.985;
    p.vy *= 0.985;
    if (Math.abs(p.vx) < 0.12) p.vx += (Math.random() - 0.5) * 0.02;
    if (Math.abs(p.vy) < 0.12) p.vy += (Math.random() - 0.5) * 0.02;
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = W;
    if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H;
    if (p.y > H) p.y = 0;
    hx.fillStyle = `rgba(${c},.55)`;
    hx.beginPath();
    hx.arc(p.x, p.y, p.r, 0, 6.28);
    hx.fill();
    for (let j = i - 1; j >= 0; j--) {
      const q = net[j],
        ex = p.x - q.x,
        ey = p.y - q.y,
        e2 = ex * ex + ey * ey;
      if (e2 < 13225) {
        const e = Math.sqrt(e2);
        hx.strokeStyle = `rgba(${c},${(1 - e / 115) * 0.22})`;
        hx.lineWidth = 1;
        hx.beginPath();
        hx.moveTo(p.x, p.y);
        hx.lineTo(q.x, q.y);
        hx.stroke();
      }
    }
  }
  fc.clearRect(0, 0, W, H);
  fc.lineCap = 'round';
  while (trail.length && now - trail[0].t > 380) trail.shift();
  for (let i = 1; i < trail.length; i++) {
    const p = trail[i],
      q = trail[i - 1],
      al = 1 - (now - p.t) / 380;
    fc.beginPath();
    fc.moveTo(q.x, q.y);
    fc.lineTo(p.x, p.y);
    fc.strokeStyle = `rgba(${c},${al})`;
    fc.lineWidth = 3 + al * 9;
    fc.stroke();
    fc.strokeStyle = `rgba(255,255,255,${al})`;
    fc.lineWidth = al * 4;
    fc.stroke();
  }
  if (slit) {
    const a = (now - slit.t) / 450;
    if (a >= 1) slit = null;
    else {
      fc.beginPath();
      fc.moveTo(slit.A.x, slit.A.y);
      fc.lineTo(slit.B.x, slit.B.y);
      fc.strokeStyle = `rgb(${c})`;
      fc.lineWidth = (1 - a) * 18 + 2;
      fc.stroke();
      fc.strokeStyle = '#fff';
      fc.lineWidth = (1 - a) * 10;
      fc.stroke();
    }
  }
  for (let i = bits.length - 1; i >= 0; i--) {
    const b = bits[i];
    b.vx *= 0.985;
    b.vy = b.vy * 0.985 + 0.04;
    b.x += b.vx;
    b.y += b.vy;
    b.r += b.vr;
    b.l -= 0.012;
    if (b.l <= 0 || b.y > H + 30) {
      bits.splice(i, 1);
      continue;
    }
    fc.save();
    fc.translate(b.x, b.y);
    fc.rotate(b.r);
    fc.globalAlpha = Math.min(1, b.l * 2);
    fc.fillStyle = b.c;
    fc.beginPath();
    fc.arc(0, 0, b.w / 3, 0, 6.28);
    fc.fill();
    fc.restore();
  }
  requestAnimationFrame(frame);
}
function tryCut(A, B) {
  const L = Math.hypot(B.x - A.x, B.y - A.y);
  if (L < 20) return;
  let inside = 0,
    kin = 0;
  for (let k = 0; k <= 24; k++) {
    const x = A.x + ((B.x - A.x) * k) / 24,
      y = A.y + ((B.y - A.y) * k) / 24;
    if (x > cx - cw / 2 && x < cx + cw / 2 && y > gy - ch && y < gy) inside++;
    if (x > kxp + 18 * s && x < kxp + 104 * s && y > gy - 124 * s && y < gy - 4 * s) kin++;
  }
  if (!dead && L > 50 && kin >= 4 && inside < 4) killKnight(A, B);
  else if (L > 80 && inside >= 4) cut(A, B);
  else {
    say(pick(MISS));
    anim('hop');
    last = Date.now();
  }
}
stage.addEventListener('pointerdown', e => {
  if (busy || view !== 'projets') return;
  drag = true;
  const q = loc(e);
  start = q;
  trail = simple ? [] : [{ x: q.x, y: q.y, t: performance.now() }];
  stage.setPointerCapture(e.pointerId);
});
addEventListener('pointermove', e => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  if (drag && !simple) {
    const q = loc(e);
    trail.push({ x: q.x, y: q.y, t: performance.now() });
  }
  const nx = e.clientX / innerWidth - 0.5,
    ny = e.clientY / innerHeight - 0.5;
  if (!LITE) $('ghost').style.transform = `translate(${-nx * 36}px,calc(-50% + ${-ny * 20}px)) rotate(-3deg)`;
});
addEventListener('pointerup', e => {
  if (!drag) return;
  drag = false;
  if (simple) {
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 50) {
      sw = true;
      setTimeout(() => (sw = false), 80);
      stepTo(dx < 0 ? 1 : -1);
    }
    return;
  }
  const q = loc(e);
  if (Math.hypot(q.x - start.x, q.y - start.y) < 10) {
    if (start.x > cx - cw / 2 && start.x < cx + cw / 2 && start.y > gy - ch && start.y < gy)
      openProject(order[0]);
    return;
  }
  tryCut(start, q);
});
addEventListener('keydown', e => {
  const t = document.activeElement.tagName;
  if (t === 'A' || t === 'BUTTON' || view !== 'projets' || document.querySelector('.pd.on')) return;
  if (simple) {
    if (e.key === 'ArrowRight') stepTo(1);
    if (e.key === 'ArrowLeft') stepTo(-1);
    return;
  }
  if (['Enter', ' ', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    cut({ x: cx - cw * 0.45, y: gy - ch * 0.85 }, { x: cx + cw * 0.45, y: gy - ch * 0.15 });
  }
});
setInterval(() => {
  if (view === 'projets' && !simple && !dead && Date.now() - last > 9000) {
    say(pick(IDLE));
    anim('hop');
    last = Date.now();
  }
}, 1000);
addEventListener('resize', size);
const lowEnd =
    (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 4 || innerWidth < 720,
  net = Array.from({ length: calm ? 20 : lowEnd ? 50 : 85 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  vx: (Math.random() - 0.5) * 0.4,
  vy: (Math.random() - 0.5) * 0.4,
  r: Math.random() * 2 + 0.8,
}));
addEventListener('pointermove', e => {
  if (LITE) return;
  $('glow').style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
});
