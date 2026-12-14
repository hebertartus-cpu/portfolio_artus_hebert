// Formulaire de contact : enregistre le message dans Supabase (table "messages")
// Protections : champ piège, délai minimum, pause entre deux envois (navigateur) + limites par IP / email côté base (supabase/setup.sql)
(function () {
  const f = $('cform');
  if (!f) return;
  const st = $('cstat'),
    btn = $('csend'),
    ta = f.elements.message,
    cnt = $('ccount'),
    T0 = Date.now();
  const say = (t, k) => {
    st.textContent = t;
    st.className = 'cstat' + (k ? ' ' + k : '');
  };
  const count = () => {
    cnt.textContent = ta.value.length + ' / 2000';
    cnt.classList.toggle('warn', ta.value.length > 1800);
  };
  ta.addEventListener('input', count);
  const chips = [...document.querySelectorAll('.cchip')];
  const starter = c => (LANG === 'en' ? c.dataset.tEn || c.dataset.t : c.dataset.t),
    isStarter = v => chips.some(c => v === c.dataset.t || v === c.dataset.tEn);
  chips.forEach(c =>
    c.addEventListener('click', () => {
      if (!ta.value.trim() || isStarter(ta.value)) ta.value = starter(c);
      count();
      ta.focus();
      ta.setSelectionRange(ta.value.length, ta.value.length);
    })
  );
  f.addEventListener('submit', async e => {
    e.preventDefault();
    if (f.elements.website.value) return; // champ piège : seuls les robots le remplissent
    const email = f.elements.email.value.trim(),
      message = ta.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      return say(tr('Cet email a l’air incorrect.'), 'err');
    if (message.length < 5) return say(tr('Ton message est un peu court.'), 'err');
    if (Date.now() - T0 < 4000)
      return say(tr('Un instant… réessaie dans quelques secondes.'), 'err'); // rempli bien trop vite : robot
    if (!SUPABASE.url || !SUPABASE.anonKey)
      return say(tr('Le formulaire n’est pas encore activé, réessaie bientôt.'), 'err');
    try {
      if (Date.now() - (+localStorage.getItem('lastMsg') || 0) < 30000)
        return say(tr('Patiente quelques secondes avant un nouvel envoi.'), 'err');
    } catch (_) {}
    btn.disabled = true;
    say(tr('Envoi en cours…'));
    try {
      const h = {
        'Content-Type': 'application/json',
        apikey: SUPABASE.anonKey,
        Prefer: 'return=minimal',
      };
      if (SUPABASE.anonKey.startsWith('eyJ')) h.Authorization = 'Bearer ' + SUPABASE.anonKey;
      const r = await fetch(`${SUPABASE.url}/rest/v1/${SUPABASE.table}`, {
        method: 'POST',
        headers: h,
        body: JSON.stringify({ email, message }),
      });
      if (!r.ok) {
        let m = '';
        try {
          m = (await r.json()).message || '';
        } catch (_) {}
        throw new Error(m || r.status);
      }
      f.reset();
      count();
      say('', '');
      f.classList.add('sent');
      $('cdone').setAttribute('aria-hidden', 'false');
      setTimeout(() => {
        f.classList.remove('sent');
        $('cdone').setAttribute('aria-hidden', 'true');
      }, 5000);
      try {
        localStorage.setItem('lastMsg', Date.now());
      } catch (_) {}
    } catch (err) {
      const m = String(err.message);
      say(
        m === 'rate_limit'
          ? tr('Trop de messages envoyés pour le moment. Réessaie un peu plus tard.')
          : m === 'duplicate'
            ? tr('Ce message a déjà été envoyé.')
            : tr('L’envoi a échoué. Réessaie dans un instant.'),
        'err'
      );
    } finally {
      btn.disabled = false;
    }
  });
})();
