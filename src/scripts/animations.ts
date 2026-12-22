/**
 * Animations liées au défilement (GSAP + ScrollTrigger).
 * Les états masqués sont posés par ce script et jamais par le CSS : s’il échoue, tout reste visible.
 * gsap.matchMedia() annule et recrée les effets à chaque changement de largeur ou de préférence de mouvement.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const tous = (s: string, dans: ParentNode = document) => [...dans.querySelectorAll<HTMLElement>(s)];
const MOUVEMENT = '(prefers-reduced-motion: no-preference)';
const mm = gsap.matchMedia();

// B. Photographie du bandeau : ordinateur seulement.
mm.add(`(min-width: 1024px) and ${MOUVEMENT}`, () => {
  gsap.fromTo('[data-parallaxe]', { yPercent: 0, scale: 1.03 }, {
    yPercent: 7, scale: 1, ease: 'none',
    scrollTrigger: { trigger: '[data-bandeau]', start: 'top top', end: 'bottom top', scrub: true },
  });
});

// D. « Réparer plutôt que remplacer » : les mots s’éclairent avec le défilement.
mm.add(MOUVEMENT, () => {
  const bloc = document.querySelector<HTMLElement>('[data-mise-en-evidence]')!;
  const frise = gsap.timeline({ scrollTrigger: { trigger: bloc, start: 'top 82%', end: 'top 28%', scrub: 0.4 } });
  const eclairer = (mots: HTMLElement[], duree: number, position?: string) => frise.from(mots, {
    color: (_: number, m: HTMLElement) => (m.classList.contains('accent') ? '#8f7a3c' : '#7f878a'),
    duration: duree, stagger: duree / 2, ease: 'none',
  }, position);
  // Le titre occupe environ la moitié du parcours, le paragraphe l’autre moitié.
  eclairer(tous('h2 .mot', bloc), 2);
  eclairer(tous('.approche-texte .mot', bloc), 0.3, '-=0.6');
});

// E. Expertises : la section est maintenue par position: sticky (CSS), ScrollTrigger ne fait que lire la progression.
mm.add(`(min-width: 1024px) and (min-height: 640px) and ${MOUVEMENT}`, () => {
  const section = document.querySelector<HTMLElement>('[data-expertises]')!;
  const nombre = tous('[data-expertise]', section).length;
  section.classList.add('pilotee');

  const declencheur = ScrollTrigger.create({
    trigger: section, start: 'top top', end: 'bottom bottom',
    onUpdate: ({ progress }) => {
      const i = Math.min(nombre - 1, Math.floor(progress * nombre));
      section.dispatchEvent(new CustomEvent('expertise:activer', { detail: i }));
    },
  });
  const choisir = (e: Event) => {
    e.preventDefault();
    const i = (e as CustomEvent<number>).detail;
    const { start, end } = declencheur;
    window.scrollTo({ top: start + ((i + 0.5) / nombre) * (end - start), behavior: 'smooth' });
  };
  section.addEventListener('expertise:choix', choisir);
  return () => {
    section.removeEventListener('expertise:choix', choisir);
    section.classList.remove('pilotee');
  };
});

// F. Révélations : masque sur les photos, montée des blocs, tracé des soulignés.
mm.add({ large: `(min-width: 1024px) and ${MOUVEMENT}`, petit: `(max-width: 1023px) and ${MOUVEMENT}` }, (contexte) => {
  const { large } = contexte.conditions as { large: boolean };

  tous('[data-masque]').forEach((cadre) => {
    const rang = [...(cadre.closest('[data-groupe]')?.children ?? [])].findIndex((e) => e.contains(cadre));
    const photo = cadre.querySelector('img');
    gsap.timeline({ delay: large ? Math.max(0, rang) * 0.14 : 0, scrollTrigger: { trigger: cadre, start: 'top 86%', once: true } })
      .fromTo(cadre, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: large ? 0.95 : 0.6, ease: 'power3.inOut', clearProps: 'clipPath' })
      .fromTo(photo, { scale: large ? 1.12 : 1.05 }, { scale: 1, duration: large ? 1.2 : 0.7, ease: 'power2.out', clearProps: 'transform' }, 0);
  });

  tous('[data-groupe]').forEach((groupe) => {
    const blocs = tous('[data-montee]', groupe);
    if (!blocs.length) return;
    gsap.from(blocs, {
      y: large ? 28 : 16, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: groupe, start: 'top 86%', once: true },
    });
  });

  tous('[data-trait]').forEach((trait) => {
    gsap.from(trait, { scaleX: 0, duration: 0.8, ease: 'power2.inOut', clearProps: 'transform', scrollTrigger: { trigger: trait, start: 'top 84%', once: true } });
  });
});

// Les hauteurs dépendent de la police : recalcul une fois celle-ci chargée.
document.fonts.ready.then(() => {
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
  // La section des expertises a pu s’allonger après le saut natif vers l’ancre.
  if (location.hash.length > 1 && performance.getEntriesByType('navigation').every((n) => (n as PerformanceNavigationTiming).type === 'navigate')) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }
});
