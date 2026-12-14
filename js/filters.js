// Filtres des projets : langages, domaines, outils, méthodes (les filtres se combinent entre eux)
(function () {
  const act = new Set(),
    btn = $('fbtn'),
    pan = document.createElement('div');
  pan.className = 'fpan';
  pan.id = 'fpan';
  pan.hidden = true;
  pan.setAttribute('role', 'dialog');
  document.body.appendChild(pan);
  const ok = (p, s) => [...s].every(id => (p.f || []).includes(id));
  const total = () => P.filter(p => ok(p, act)).length,
    cnt = id => {
      const s = new Set(act);
      s.add(id);
      return P.filter(p => ok(p, s)).length;
    };
  window.visList = () => [...Array(N).keys()].filter(i => order.includes(i)); // projets affichés, dans l'ordre d'origine
  window.fixToolsOffset = () => root.style.setProperty('--mw', $('mode').offsetWidth + 10 + 'px');
  const FUN =
    '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18l-7 8v6l-4-2v-4z"/></svg>';
  window.buildFilters = function () {
    const en = LANG === 'en',
      n = total();
    btn.innerHTML =
      '<span class="fin">' +
      FUN +
      '<span>' +
      tr('Filtres') +
      '</span><span class="fb">' +
      (act.size || '') +
      '</span></span>';
    pan.setAttribute('aria-label', tr('Filtrer les projets'));
    pan.innerHTML =
      "<div class='fh'><b>" +
      tr('Filtrer les projets') +
      "</b><button type='button' class='fclear'" +
      (act.size ? '' : ' disabled') +
      '>' +
      tr('Tout effacer') +
      "</button></div><p class='fnote'>" +
      tr('Les filtres se combinent (ex. Go + Réseau).') +
      '</p>' +
      FILTERS.map(
        g =>
          '<h4>' +
          tf(g, 'g') +
          "</h4><div class='fchips'>" +
          g.l
            .map(c => {
              const on = act.has(c.id),
                k = on ? n : cnt(c.id);
              return (
                "<button type='button' class='fchip" +
                (on ? ' on' : '') +
                "' data-id='" +
                c.id +
                "' aria-pressed='" +
                on +
                "'" +
                (!on && !k ? ' disabled' : '') +
                '>' +
                tf(c, 'n') +
                '<small>' +
                k +
                '</small></button>'
              );
            })
            .join('') +
          '</div>'
      ).join('') +
      "<button type='button' class='btn pri fgo'>" +
      (en
        ? 'Show ' + n + ' project' + (n > 1 ? 's' : '')
        : 'Voir ' + n + ' projet' + (n > 1 ? 's' : '')) +
      '</button>';
    fixToolsOffset();
  };
  function apply() {
    const vis = P.map((p, i) => i).filter(i => ok(P[i], act)),
      first = order[0];
    let o = vis.slice(),
      k = o.indexOf(first);
    if (k > 0) o = o.slice(k).concat(o.slice(0, k)); // garde la carte affichée si elle reste visible
    order = o;
    busy = false;
    last = Date.now();
    layout();
    accent(1);
    buildFilters();
  }
  const open = () => {
    buildFilters();
    pan.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    const c = pan.querySelector('.fchip:not(:disabled)');
    if (c) c.focus({ preventScroll: true });
  };
  const close = () => {
    if (pan.hidden) return;
    pan.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
  };
  btn.addEventListener('click', () => (pan.hidden ? open() : close()));
  pan.addEventListener('click', e => {
    const c = e.target.closest('.fchip');
    if (c && !c.disabled) {
      const id = c.dataset.id;
      act.has(id) ? act.delete(id) : act.add(id);
      apply();
      const n = pan.querySelector(".fchip[data-id='" + id + "']");
      if (n && !n.disabled) n.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('.fclear')) {
      act.clear();
      apply();
      return;
    }
    if (e.target.closest('.fgo')) {
      close();
      btn.focus({ preventScroll: true });
    }
  });
  document.addEventListener('pointerdown', e => {
    if (!pan.hidden && !pan.contains(e.target) && !btn.contains(e.target)) close();
  });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && !pan.hidden) {
      close();
      btn.focus({ preventScroll: true });
    }
  });
  addEventListener(
    'scroll',
    () => {
      if (document.body.dataset.view !== 'projets') close();
    },
    { passive: true }
  );
  addEventListener('resize', fixToolsOffset);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fixToolsOffset);
  buildFilters();
})();
