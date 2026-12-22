// Comportements communs aux deux prototypes : menus et liens vers des pages non créées.
{
  const nav = document.querySelector('#menu');
  const burger = document.querySelector('.burger');
  const sub = document.querySelector('.sous-menu-btn');

  const setMenu = open => {
    nav.classList.toggle('ouvert', open);
    burger.setAttribute('aria-expanded', open);
    burger.querySelector('span').textContent = open ? 'Fermer' : 'Menu';
  };
  const setSub = open => sub.setAttribute('aria-expanded', open);

  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  sub.addEventListener('click', () => setSub(sub.getAttribute('aria-expanded') !== 'true'));

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (sub.getAttribute('aria-expanded') === 'true') { setSub(false); sub.focus(); }
    else if (burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.a-sous-menu')) setSub(false);
    if (e.target.closest('#menu a')) { setMenu(false); setSub(false); }
  });
  document.addEventListener('focusin', e => { if (!e.target.closest('.a-sous-menu')) setSub(false); });

  const avis = document.querySelector('#avis-prototype');
  let minuterie;
  document.addEventListener('click', e => {
    const lien = e.target.closest('a[href="#a-venir"]');
    if (!lien) return;
    e.preventDefault();
    avis.textContent = 'Prototype : cette page sera créée après le choix graphique.';
    avis.classList.add('visible');
    clearTimeout(minuterie);
    minuterie = setTimeout(() => { avis.classList.remove('visible'); avis.textContent = ''; }, 4000);
  });
}
