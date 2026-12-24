// Démonstration de l'accueil : chaque bouton ajoute une ligne au carnet. Rien n'est enregistré.
(() => {
  const journal = document.getElementById('journal');
  const scene = document.getElementById('scene');
  if (!journal || !scene) return;

  const LIGNES_MAX = 4;
  const enAnglais = document.documentElement.lang === 'en';
  const heure = () => {
    const d = new Date();
    if (enAnglais) return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).replace(/\s/, '\u00a0').toLowerCase();
    return `${d.getHours()}\u00a0h\u00a0${String(d.getMinutes()).padStart(2, '0')}`;
  };
  const element = (nom, texte) => {
    const e = document.createElement(nom);
    e.textContent = texte;
    return e;
  };

  for (const bouton of document.querySelectorAll('.boutons button')) {
    const { n, t, d } = bouton.dataset;
    const image = scene.src.replace(/[^/]+$/, `${n}.webp`);
    bouton.addEventListener('pointerenter', () => { new Image().src = image; }, { once: true });
    bouton.addEventListener('click', () => {
      const ligne = document.createElement('li');
      ligne.className = `${n} neuf`;
      ligne.append(element('time', heure()), element('b', t), element('span', d));
      journal.prepend(ligne);
      while (journal.children.length > LIGNES_MAX) journal.lastElementChild.remove();
      scene.src = image;
    });
  }
})();
