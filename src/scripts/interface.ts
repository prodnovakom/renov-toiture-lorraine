/**
 * Fonctions indispensables, indépendantes de GSAP : en-tête, menu, expertises, formulaire.
 * La classe « js » n’est posée qu’ici : sans ce script, tous les contenus restent dépliés.
 */
const racine = document.documentElement;
const un = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
racine.classList.add('js');

// En-tête : voile dès le premier défilement, fond opaque après la sortie du bandeau.
{
  const entete = un('[data-entete]');
  const bandeau = un('[data-bandeau]');
  const observer = (marge: () => string, classe: string) => {
    let o: IntersectionObserver;
    const lancer = () => {
      o?.disconnect();
      o = new IntersectionObserver(([e]) => entete.classList.toggle(classe, !e.isIntersecting), { rootMargin: marge() });
      o.observe(bandeau);
    };
    lancer();
    return lancer;
  };
  const relancer = observer(() => `-${entete.offsetHeight}px 0px 0px 0px`, 'opaque');
  let attente = 0;
  addEventListener('resize', () => { clearTimeout(attente); attente = window.setTimeout(relancer, 200); });
  const voile = () => entete.classList.toggle('voile', scrollY > 24);
  addEventListener('scroll', voile, { passive: true });
  voile();
}

// Menu mobile
{
  const burger = un<HTMLButtonElement>('[data-burger]');
  const derriere = document.querySelectorAll<HTMLElement>('main, footer');
  const mobile = matchMedia('(max-width: 1023px)');
  const basculer = (ouvert: boolean) => {
    burger.setAttribute('aria-expanded', String(ouvert));
    burger.textContent = ouvert ? 'Fermer' : 'Menu';
    racine.classList.toggle('menu-ouvert', ouvert);
    derriere.forEach((e) => (e.inert = ouvert));
  };
  burger.addEventListener('click', () => basculer(burger.getAttribute('aria-expanded') !== 'true'));
  document.querySelector('.entete')!.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) basculer(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { basculer(false); burger.focus(); }
  });
  mobile.addEventListener('change', () => basculer(false));
}

// Expertises : une seule active sur ordinateur, accordéon libre en dessous de 1024 px.
{
  const section = un('[data-expertises]');
  const lignes = [...section.querySelectorAll<HTMLElement>('[data-expertise]')];
  const vues = [...section.querySelectorAll<HTMLElement>('[data-vue]')];
  const large = matchMedia('(min-width: 1024px)');
  let courante = 0;

  const ouvrir = (i: number, ouvert: boolean) => {
    lignes[i].classList.toggle('active', ouvert);
    lignes[i].querySelector('button')!.setAttribute('aria-expanded', String(ouvert));
  };
  const activer = (i: number) => {
    courante = i;
    lignes.forEach((_, n) => ouvrir(n, n === i));
    vues.forEach((v, n) => {
      v.classList.toggle('active', n === i);
      if (n === i) v.removeAttribute('aria-hidden'); else v.setAttribute('aria-hidden', 'true');
    });
  };

  lignes.forEach((ligne, i) => ligne.querySelector('button')!.addEventListener('click', () => {
    if (!large.matches) { ouvrir(i, !ligne.classList.contains('active')); return; }
    // Si le défilement pilote la section, animations.ts prend la main et place la page au bon endroit.
    const libre = section.dispatchEvent(new CustomEvent('expertise:choix', { detail: i, cancelable: true }));
    if (libre) activer(i);
  }));
  section.addEventListener('expertise:activer', (e) => {
    const i = (e as CustomEvent<number>).detail;
    if (i !== courante) activer(i);
  });
  large.addEventListener('change', () => activer(courante));
}

// Pages non créées : l’adresse définitive est conservée dans data-page-future.
{
  const annonce = un('[data-annonce]');
  let attente = 0;
  document.addEventListener('click', (e) => {
    if (!(e.target as Element).closest('[data-page-future]')) return;
    e.preventDefault();
    annonce.textContent = 'Cette page est en préparation.';
    annonce.classList.add('visible');
    clearTimeout(attente);
    attente = window.setTimeout(() => { annonce.classList.remove('visible'); annonce.textContent = ''; }, 3500);
  });
}

// Formulaire : validation seulement. Aucune donnée n’est transmise ni enregistrée.
{
  const formulaire = un<HTMLFormElement>('[data-formulaire]');
  const retour = un('[data-retour]');
  const champs = [...formulaire.querySelectorAll<HTMLInputElement>('input')];
  formulaire.noValidate = true;
  un<HTMLButtonElement>('[data-envoyer]').type = 'submit';

  const verifier = (c: HTMLInputElement) => {
    const erreur = document.getElementById(`erreur-${c.id}`)!;
    const valide = c.validity.valid && c.value.trim() !== '';
    c.setAttribute('aria-invalid', String(!valide));
    erreur.textContent = valide ? '' : erreur.dataset.message!;
    return valide;
  };
  champs.forEach((c) => c.addEventListener('input', () => { if (c.getAttribute('aria-invalid') === 'true') verifier(c); }));
  formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    retour.textContent = '';
    const fautifs = champs.filter((c) => !verifier(c));
    if (fautifs.length) { fautifs[0].focus(); return; }
    retour.textContent = 'Votre demande n’a pas été envoyée : l’envoi en ligne n’est pas encore en service. Appelez-nous au 03 83 76 77 77.';
  });
}
