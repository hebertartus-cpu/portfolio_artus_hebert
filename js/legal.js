// Fenêtre « Mentions légales et confidentialité » (ouverte depuis le pied de la page Contact, ou par le lien #mentions)
(function () {
  const d = document.createElement('div');
  d.className = 'pd pj pl';
  d.id = 'pl';
  d.setAttribute('role', 'dialog');
  d.setAttribute('aria-modal', 'true');
  d.innerHTML = "<button class='mode back' id='plb' type='button'></button><div id='plc'></div>";
  document.body.appendChild(d);
  let opener = null;
  const sec = (a, i) =>
    `<h3 class='sub rv' style='--i:${i}'>${a[0]}</h3><p class='pj-p rv' style='--i:${i}'>${a[1]}</p>`;
  const link = u =>
    /^https?:/.test(u)
      ? `<a href='${u}' target='_blank' rel='noopener'>${u.replace(/^https?:\/\//, '').replace(/\/$/, '')}</a>`
      : u;
  function render() {
    const T = LEGAL_TXT[LANG] || LEGAL_TXT.fr,
      I = LEGAL_INFO,
      en = LANG === 'en',
      H = I.host,
      ret = en ? I.retention_en : I.retention,
      upd = en ? I.updated_en : I.updated;
    const host =
      H && H.name
        ? `<p class='pj-p rv' style='--i:3'><b>${H.name}</b>${H.address ? ' — ' + H.address : ''}${H.url ? ' — ' + link(H.url) : ''}</p>`
        : `<p class='pj-note rv' style='--i:3'>${T.hostMissing}</p>`;
    $('plc').innerHTML =
      `<p class='kick rv' style='--i:0'>${T.kick}</p><h2 class='h2 rv' style='--i:1'>${T.title}</h2><p class='lead rv' style='--i:2'>${T.lead}</p>` +
      `<h2 class='pl-h2 rv' style='--i:2'>${T.part1}</h2>` +
      sec(T.editor, 3) +
      `<h3 class='sub rv' style='--i:3'>${T.hostH}</h3>` +
      host +
      sec(T.ip, 4) +
      sec(T.resp, 4) +
      `<h2 class='pl-h2 rv' style='--i:5'>${T.part2}</h2>` +
      sec(T.ctrl, 5) +
      `<h3 class='sub rv' style='--i:5'>${T.dataH}</h3><div class='pj-tw rv' style='--i:5'><table class='pj-table'><thead><tr>${T.head.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${T.rows(
        ret
      )
        .map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)
        .join('')}</tbody></table></div>` +
      sec(T.base, 6) +
      sec(T.cookies, 6) +
      `<h3 class='sub rv' style='--i:7'>${T.whoH}</h3><ul class='pj-list'>${T.who(I.dbRegion)
        .map(x => `<li class='rv' style='--i:7'>${x}</li>`)
        .join('')}</ul><p class='pj-p rv' style='--i:7;margin-top:14px'>${T.whoNote}</p>` +
      sec(T.rights, 8) +
      sec(T.sec, 8) +
      `<p class='pj-team rv' style='--i:9;margin-top:30px'>${T.upd} <b>${upd}</b></p>`;
    $('plb').textContent = '← ' + tr('Retour');
  }
  window.openLegal = function () {
    opener = document.activeElement;
    render();
    d.scrollTop = 0;
    d.classList.add('on');
    root.classList.add('noscroll');
    try {
      history.replaceState(null, '', '#mentions');
    } catch (e) {}
    $('plb').focus({ preventScroll: true });
  };
  window.closeLegal = function () {
    d.classList.remove('on');
    root.classList.remove('noscroll');
    try {
      history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
    if (opener && opener.focus) opener.focus({ preventScroll: true });
  };
  window.refreshLegal = function () {
    $('plb').textContent = '← ' + tr('Retour');
    if (d.classList.contains('on')) {
      const k = d.scrollTop;
      render();
      d.scrollTop = k;
    }
  };
  $('plb').onclick = closeLegal;
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && d.classList.contains('on')) closeLegal();
  });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href="#mentions"]');
    if (a) {
      e.preventDefault();
      openLegal();
    }
  });
  $('plb').textContent = '← ' + tr('Retour');
  if (location.hash === '#mentions')
    setTimeout(() => {
      try {
        if (!introDone) endIntro();
      } catch (e) {}
      openLegal();
    }, 500); // lien direct vers la page
})();
