// Fenêtre de détail d'un projet (ouverte par un clic sur la carte ou par « Ouvrir le projet »)
(function () {
  const d = document.createElement('div');
  d.className = 'pd pj';
  d.id = 'pj';
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-modal', 'true');
  d.setAttribute('aria-label', 'Détail du projet');
  d.innerHTML =
    "<button class='mode back' id='pjb' type='button'>← " +
    tr('Retour aux projets') +
    "</button><div id='pjc'></div>";
  document.body.appendChild(d);
  let cur = 0,
    opener = null;
  const list = a =>
    `<ul class='pj-list'>${a.map(x => `<li class='rv' style='--i:4'>${x}</li>`).join('')}</ul>`;
  const tbl = t =>
    `<div class='pj-tw rv' style='--i:5'><table class='pj-table'><thead><tr>${t.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const sec = (s, k) => {
    const i = Math.min(5 + k, 9);
    return (
      `<h3 class='sub rv' style='--i:${i}'>${s.h}</h3>` +
      (s.p ? `<p class='pj-p rv' style='--i:${i}'>${s.p}</p>` : '') +
      (s.list ? list(s.list) : '') +
      (s.table ? tbl(s.table) : '') +
      (s.note ? `<p class='pj-note rv' style='--i:${i}'>${s.note}</p>` : '')
    );
  };
  function linkBlock(p) {
    if (p.url === undefined) return '';
    const prov = /github\.com/.test(p.url) ? ' GitHub' : /gitlab/.test(p.url) ? ' GitLab' : '',
      lab = `${tr('Lien vers le projet')}${prov}${LANG === 'en' ? ':' : '&nbsp;:'}`;
    return p.url
      ? `<a class='pj-link rv' style='--i:2' href='${p.url}' target='_blank' rel='noopener'><span><small>${lab}</small><b>${p.url.replace(/^https?:\/\//, '')}</b></span><i aria-hidden='true'>↗</i></a>`
      : `<div class='pj-link off rv' style='--i:2'><span><small>${lab}</small><b>${tf(p, 'urlNote') || tr('Bientôt disponible')}</b></span></div>`;
  }
  function show(i) {
    cur = i;
    const p = P[i];
    if (order.includes(i)) {
      while (order[0] !== i) order.push(order.shift());
      last = Date.now();
      layout();
      accent(1);
    } // la carte et la couleur suivent le projet affiché
    let h =
      `<p class='kick rv' style='--i:0'>${tf(p, 'kick') || tr('Projet')}</p><h2 class='h2 rv' style='--i:1'>${tf(p, 't')}</h2>` +
      linkBlock(p) +
      `<p class='rv' style='--i:2'><b class='st ${p.k}'>${tf(p, 's')}</b></p>` +
      (p.img
        ? `<figure class='pj-hero rv' style='--i:2'><img src='${p.img}' alt='${tr('Aperçu du projet')} ${tf(p, 't')}'></figure>`
        : '') +
      `<p class='lead rv' style='--i:3'>${tf(p, 'ctx') || tf(p, 'd')}</p>`;
    if (p.team)
      h += `<p class='pj-team rv' style='--i:3'>${tr('Équipe :')} <b>${p.team.join(', ')}</b>${tf(p, 'teamNote') ? ` · ${tf(p, 'teamNote')}` : ''}</p>`;
    if (p.feats)
      h +=
        `<h3 class='sub rv' style='--i:4'>${tr('Ce que fait le projet')}</h3>` +
        list(tf(p, 'feats'));
    (tf(p, 'secs') || []).forEach((s, k) => {
      h += sec(s, k);
    });
    h += `<h3 class='sub rv' style='--i:8'>Technologies</h3><div class='chips rv' style='--i:8'>${tf(
      p,
      'g'
    )
      .concat(tf(p, 'tech') || [])
      .filter((x, k, a) => a.indexOf(x) === k)
      .map(x => `<span>${x}</span>`)
      .join('')}</div>`;
    if (p.run)
      h += `<h3 class='sub rv' style='--i:9'>${tr('Le lancer')}</h3><ol class='pj-run rv' style='--i:9'>${tf(
        p,
        'run'
      )
        .map(x => `<li>${x}</li>`)
        .join('')}</ol>`;
    if (!p.feats)
      h += `<p class='pj-soon rv' style='--i:6'>${tr('La fiche détaillée de ce projet arrive bientôt.')}</p>`;
    const vl = order.includes(i) ? visList() : [...Array(N).keys()],
      pos = vl.indexOf(i),
      pv = vl[(pos - 1 + vl.length) % vl.length],
      nx = vl[(pos + 1) % vl.length];
    if (vl.length > 1)
      h += `<div class='pj-nav rv' style='--i:9'><button type='button' class='mode' data-i='${pv}'>← ${tf(P[pv], 't')}</button><button type='button' class='mode' data-i='${nx}'>${tf(P[nx], 't')} →</button></div>`;
    $('pjc').innerHTML = h;
    d.scrollTop = 0;
    $('pjc')
      .querySelectorAll('.pj-nav button')
      .forEach(b => (b.onclick = () => show(+b.dataset.i)));
  }
  window.refreshProject = function () {
    $('pjb').textContent = '← ' + tr('Retour aux projets');
    if (d.classList.contains('on')) {
      const k = d.scrollTop;
      show(cur);
      d.scrollTop = k;
    }
  };
  window.openProject = function (i) {
    opener = document.activeElement;
    show(i);
    d.classList.add('on');
    root.classList.add('noscroll');
    $('pjb').focus({ preventScroll: true });
  };
  window.closeProject = function () {
    d.classList.remove('on');
    root.classList.remove('noscroll');
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  };
  $('pjb').onclick = closeProject;
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && d.classList.contains('on')) closeProject();
  });
  $('cta').addEventListener('click', e => {
    e.preventDefault();
    openProject(order[0]);
  });
})();
