// Création des cartes projets et des points de navigation
function art(i) {
  const p = P[i],
    k = ['s0', 's1', 's2', 's3', 's4'];
  let h = '';
  for (let n = 0; n < 4; n++) {
    const r = s => rnd(i * 31 + n * 7 + s),
      sz = 38 + r(1) * 34,
      c = n % 2 ? p.b : p.a;
    h += `<i class="sh ${k[(i + n * 2) % 5]}" style="--ox:${(r(2) - 0.5) * 26}px;--oy:${(r(3) - 0.5) * 26}px;--r:${(r(4) - 0.5) * 50}deg;--dl:${-r(5) * 6}s;left:${r(6) * 55}%;top:${r(7) * 50}%;width:${sz}%;aspect-ratio:1;background:${c};color:${c}"></i>`;
  }
  return h;
}
const cards = P.map((p, i) => {
  const e = document.createElement('div');
  e.className = 'card';
  e.style.setProperty('--c', p.a);
  e.innerHTML = `<div class="tilt"><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${tf(p, 't')}</h3><div class="vis${p.img ? ' has-img' : ''}">${p.img ? `<img class="pimg" src="${p.img}" alt="" loading="lazy" draggable="false">` : art(i)}<i class="gl"></i><b class="st ${p.k}">${tf(p, 's')}</b></div><div class="tags">${tf(
    p,
    'g'
  )
    .map(x => `<span>${x}</span>`)
    .join(
      ''
    )}</div><p>${tf(p, 'd')}</p><div class="more"><span>${tr('Voir le détail')}</span><i>→</i></div></div>`;
  stage.appendChild(e);
  return e;
});
const dots = P.map((p, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', tf(p, 't'));
  b.onclick = () => jump(i);
  $('dots').appendChild(b);
  return b;
});
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
let colA = hex(P[0].a),
  tgtA = colA.slice();

// Met à jour les textes des cartes quand la langue change
function refreshCards() {
  cards.forEach((e, i) => {
    const p = P[i];
    e.querySelector('h3').textContent = tf(p, 't');
    e.querySelector('.st').textContent = tf(p, 's');
    e.querySelector('.tags').innerHTML = tf(p, 'g')
      .map(x => `<span>${x}</span>`)
      .join('');
    e.querySelector('.tilt>p').textContent = tf(p, 'd');
    e.querySelector('.more span').textContent = tr('Voir le détail');
    dots[i].setAttribute('aria-label', tf(p, 't'));
  });
  accent(0);
}
