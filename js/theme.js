// Rendu des décors et changement de thème
let theme = 'cosmic',
  themeBusy = false,
  mcols = [];
function drawMatrix(now, c) {
  const cs = 18,
    n = Math.ceil(W / cs);
  if (mcols.length !== n)
    mcols = Array.from({ length: n }, () => ({
      y: Math.random() * -40,
      v: 0.18 + Math.random() * 0.35,
    }));
  hx.font = '16px "Share Tech Mono",monospace';
  hx.textBaseline = 'top';
  const G = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂ' + '0123456789ABCDEF<>/{}#$*';
  for (let i = 0; i < n; i++) {
    const col = mcols[i],
      x = i * cs;
    col.y += col.v * (Math.abs(x - mouse.x) < 90 ? 3 : 1);
    const len = 16;
    if ((col.y - len) * cs > H) col.y = Math.random() * -20;
    for (let t = 0; t < len; t++) {
      const y = (col.y - t) * cs;
      if (y < -cs || y > H) continue;
      const k = ((i * 73856093) ^ ((Math.floor(col.y) - t) * 19349663)) >>> 0;
      hx.fillStyle = t ? `rgba(${c},${(1 - t / len) * 0.75})` : '#eafff0';
      hx.fillText(G[k % G.length], x, y);
    }
  }
}
function drawNeon(now, c) {
  const hz = H * 0.6;
  for (let i = 0; i < net.length; i++) {
    const p = net[i];
    hx.fillStyle = `rgba(255,255,255,${0.3 + 0.3 * Math.sin(now / 500 + i)})`;
    hx.fillRect(p.x, p.y * 0.6, 1.6, 1.6);
  }
  const sr = Math.min(W, H * 1.2) * 0.2,
    sx = W / 2,
    sy = hz - sr * 0.15;
  hx.save();
  hx.beginPath();
  hx.rect(0, 0, W, hz);
  hx.clip();
  const g = hx.createLinearGradient(0, sy - sr, 0, sy + sr);
  g.addColorStop(0, '#ffe14d');
  g.addColorStop(0.55, '#ff7a2f');
  g.addColorStop(1, '#ff2bd6');
  hx.fillStyle = g;
  hx.beginPath();
  hx.arc(sx, sy, sr, 0, 6.283);
  hx.fill();
  for (let k = 0; k < 7; k++)
    hx.clearRect(sx - sr - 2, sy + sr * 0.05 + k * sr * 0.15, sr * 2 + 4, 2 + k * 1.8);
  hx.restore();
  hx.strokeStyle = `rgba(${c},.6)`;
  hx.lineWidth = 1.2;
  hx.beginPath();
  hx.moveTo(0, hz);
  hx.lineTo(W, hz);
  hx.stroke();
  for (let i = -14; i <= 14; i++) {
    hx.beginPath();
    hx.moveTo(W / 2 + i * W * 0.02, hz);
    hx.lineTo(W / 2 + i * W * 0.22, H);
    hx.stroke();
  }
  const off = (now / 1100) % 1;
  for (let k = 0; k < 14; k++) {
    const t = (k + off) / 14,
      y = hz + (H - hz) * t * t;
    hx.globalAlpha = 0.25 + 0.75 * t;
    hx.beginPath();
    hx.moveTo(0, y);
    hx.lineTo(W, y);
    hx.stroke();
  }
  hx.globalAlpha = 1;
}
function drawAube(now, c) {
  const t = now / 1000; // taches pastel qui dérivent doucement + halo sous la souris
  [
    ['255,143,112', 0.2, 0.25, 0.6, 0.9],
    ['123,140,255', 0.8, 0.2, 0.55, 0.7],
    ['110,215,190', 0.65, 0.85, 0.6, 0.6],
    ['255,205,130', 0.15, 0.85, 0.5, 0.5],
  ].forEach((b, i) => {
    const x = W * (b[1] + Math.sin(t * 0.12 * b[4] + i * 1.7) * 0.07),
      y = H * (b[2] + Math.cos(t * 0.1 * b[4] + i) * 0.08),
      r = Math.max(W, H) * b[3] * 0.55,
      g = hx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${b[0]},.4)`);
    g.addColorStop(1, `rgba(${b[0]},0)`);
    hx.fillStyle = g;
    hx.fillRect(0, 0, W, H);
  });
  const m = hx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280);
  m.addColorStop(0, 'rgba(255,255,255,.6)');
  m.addColorStop(1, 'rgba(255,255,255,0)');
  hx.fillStyle = m;
  hx.fillRect(0, 0, W, H);
}
function drawBg(now, c) {
  if (theme === 'matrix') drawMatrix(now, c);
  else if (theme === 'neon') drawNeon(now, c);
  else drawAube(now, c);
}
function applyTheme(id) {
  theme = id;
  root.dataset.theme = id;
  const p = THEMES[id].pal;
  P.forEach((x, i) => {
    x.a = p[i % p.length];
    x.b = p[i % p.length];
  });
  cards.forEach((el, i) => el.style.setProperty('--c', p[i % p.length]));
  ACC.competences = p[1];
  ACC.passions = p[3];
  ACC.contact = p[2];
  accent(1);
  if (view !== 'projets') setAcc(view === 'accueil' ? p[hi % p.length] : ACC[view]);
  try {
    localStorage.setItem('theme', id);
  } catch (e) {}
  document.querySelectorAll('.topt').forEach(b => b.classList.toggle('on', b.dataset.t === id));
}
function curtainDo(label, fn) {
  if (calm) {
    fn();
    return;
  }
  const cu = $('curtain');
  cu.firstChild.textContent = label;
  cu.style.display = 'grid';
  cu.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }], {
    duration: 420,
    easing: 'cubic-bezier(.7,0,.3,1)',
    fill: 'forwards',
  }).onfinish = () => {
    fn();
    cu.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }], {
      duration: 420,
      delay: 100,
      easing: 'cubic-bezier(.7,0,.3,1)',
      fill: 'forwards',
    }).onfinish = () => {
      cu.style.display = 'none';
    };
  };
}
function setTheme(id) {
  if (id === theme || themeBusy || !THEMES[id]) return;
  themeBusy = true;
  curtainDo(THEMES[id].n, () => applyTheme(id));
  setTimeout(() => (themeBusy = false), 1200);
}
