/* Mode léger (« low detail ») : fond statique, animations coupées, intro sautée.
   Choix mémorisé dans localStorage ; activé d'office si le navigateur demande d'économiser les données. */
const REDUCED = matchMedia('(prefers-reduced-motion:reduce)').matches;
let LITE = false;
const _lt = (fr, en) => (LANG === 'en' ? en : fr);

function setLite(on, announce) {
  LITE = on;
  calm = REDUCED || on;
  root.classList.toggle('lite', on);
  try {
    localStorage.setItem('lite', on ? '1' : '0');
  } catch (e) {}
  const b = $('lite');
  if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (on) {
    hx.clearRect(0, 0, W, H);
    trail.length = 0;
    bits.length = 0;
    slit = null;
  }
  if (announce)
    toast(
      on
        ? _lt('Mode léger activé : fond statique, animations réduites', 'Low detail mode on: static background, fewer animations')
        : _lt('Mode léger désactivé', 'Low detail mode off'),
      3200,
    );
}

// Surveille la fluidité : si le site tourne sous ~25 images/s, propose une seule fois le mode léger
let _fp = 0,
  _fs = 0,
  _fn = 0,
  _hinted = false;
function liteWatch(now) {
  const dt = now - _fp;
  _fp = now;
  if (LITE || _hinted || !introDone || document.hidden || dt <= 0 || dt > 250) return;
  _fs += dt;
  if (++_fn < 150) return;
  const avg = _fs / _fn;
  _fs = _fn = 0;
  if (avg < 40) return;
  _hinted = true;
  try {
    if (localStorage.getItem('liteHint')) return;
    localStorage.setItem('liteHint', '1');
  } catch (e) {}
  toast(
    _lt('Le site est lent ? Active le mode léger (éclair en haut à droite).', 'Site running slow? Try low detail mode (bolt icon, top right).'),
    7000,
  );
}

(function initLite() {
  let s = null;
  try {
    s = localStorage.getItem('lite');
  } catch (e) {}
  LITE = s === '1' || (s === null && !!(navigator.connection && navigator.connection.saveData));
  calm = REDUCED || LITE;
  root.classList.toggle('lite', LITE);
  $('lite').setAttribute('aria-pressed', LITE ? 'true' : 'false');
  $('lite').onclick = () => setLite(!LITE, true);
  $('liteIntro').onclick = () => {
    setLite(true, true);
    endIntro();
  };
})();
