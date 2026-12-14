// Bouton « Télécharger mon CV » de l'accueil
(function () {
  const a = $('cv');
  if (!a) return;
  a.href = CV.file;
  a.setAttribute('download', CV.name);
  const go = () => {
    const l = document.createElement('a');
    l.href = CV.file;
    l.download = CV.name;
    document.body.appendChild(l);
    l.click();
    l.remove();
  };
  a.addEventListener('click', e => {
    e.preventDefault();
    fetch(CV.file, { method: 'HEAD' })
      .then(r => (r.ok ? go() : toast(tr('Mon CV arrive bientôt.'))))
      .catch(go);
  });
})();
