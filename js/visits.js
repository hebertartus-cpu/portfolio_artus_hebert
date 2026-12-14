// Compteur de visites affiché en haut de la page (Supabase : fonctions track_visit / get_visits, voir supabase/setup.sql)
// Une visite = un visiteur différent par jour (adresse IP hachée côté base, jamais stockée en clair). Rien n'est affiché tant que Supabase n'est pas configuré.
(function () {
  const bar = $('vbar'),
    out = $('vcount');
  if (!bar || !SUPABASE.url || !SUPABASE.anonKey) return;
  const h = { 'Content-Type': 'application/json', apikey: SUPABASE.anonKey };
  if (SUPABASE.anonKey.startsWith('eyJ')) h.Authorization = 'Bearer ' + SUPABASE.anonKey;
  const day = new Date().toISOString().slice(0, 10);
  let seen = null;
  try {
    seen = localStorage.getItem('visitDay');
  } catch (e) {}
  const rpc = n =>
    fetch(`${SUPABASE.url}/rest/v1/rpc/${n}`, { method: 'POST', headers: h, body: '{}' }).then(r =>
      r.ok ? r.json() : Promise.reject()
    );
  let total = null;
  const text = n =>
    n.toLocaleString(LANG === 'en' ? 'en-US' : 'fr-FR') + ' ' + tr(n > 1 ? 'visites' : 'visite');
  window.paintVisits = () => {
    if (total !== null) out.textContent = text(total);
  };
  function show(n) {
    total = n;
    bar.hidden = false;
    root.style.setProperty('--vb', '28px');
    if (calm) {
      out.textContent = text(n);
      return;
    }
    const t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / 900);
      out.textContent = text(Math.round(n * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  rpc(seen === day ? 'get_visits' : 'track_visit')
    .then(n => {
      try {
        localStorage.setItem('visitDay', day);
      } catch (e) {}
      if (Number.isFinite(+n)) show(+n);
    })
    .catch(() => {});
})();
