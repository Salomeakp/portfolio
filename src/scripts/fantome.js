// Remplit les mots fantômes à mesure qu'ils montent dans l'écran.
const mots = [...document.querySelectorAll('[data-defile]')];

if (mots.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let prevu = false;
  const dessiner = () => {
    prevu = false;
    const h = innerHeight;
    // Toutes les lectures d'abord, puis les écritures.
    const p = mots.map((m) => {
      const r = m.getBoundingClientRect();
      const milieu = r.top + r.height / 2;
      return Math.min(1, Math.max(0, (h * 0.92 - milieu) / (h * 0.42)));
    });
    mots.forEach((m, i) => m.style.setProperty('--p', `${(p[i] * 100).toFixed(1)}%`));
  };
  const demander = () => {
    if (!prevu) { prevu = true; requestAnimationFrame(dessiner); }
  };
  addEventListener('scroll', demander, { passive: true });
  addEventListener('resize', demander);
  dessiner();
}

// Le menu mobile se ferme quand on choisit une section.
const menu = document.getElementById('menu');
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a')) menu.hidePopover();
});
