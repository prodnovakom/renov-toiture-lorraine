import type { ImageMetadata } from 'astro';
import travaux from '../../media-sources/photos/2025/12/renovtoiturelorraine-fond-toit.webp';
import traitement from '../../media-sources/photos/2026/01/chantier-traitement-de-toiture-nettoyage-hydrofuge-avant-apres.webp';
import charpente from '../../media-sources/photos/2025/12/renovtoiturelorraine-traitement-charpente-bois.webp';
import isolation from '../../media-sources/photos/2025/12/isolation-des-combles-par-projection-laine-de-roche.webp';
import zinguerie from '../../media-sources/photos/2026/01/zinguerie-caisson-sous-toiture-et-cache-moineaux.webp';

export const telephone = { affiche: '03 83 76 77 77', lien: 'tel:+33383767777' };

/** Adresses définitives, issues de docs/project/INVENTAIRE-PAGES.csv. */
export const pagesFutures = {
  services: '/nos-services/',
  travaux: '/vos-travaux-de-toiture-en-meurthe-et-moselle-54/',
  traitement: '/traitement-hydrofuge-de-toiture-pres-de-nancy/',
  charpente: '/traitement-de-charpente-pres-de-nancy/',
  isolation: '/isolation-des-combles-pres-de-nancy-en-meurthe-et-moselle/',
  zinguerie: '/votre-artisan-zingueur-proche-de-nancy/',
  realisations: '/nos-realisations/',
  entreprise: '/a-propos-renov-toiture-lorraine/',
  contact: '/contactez-nous/',
  mentions: '/mentions-legales/',
  confidentialite: '/politique-de-confidentialite/',
} as const;

export type PageFuture = keyof typeof pagesFutures;

export const navigation = [
  { titre: 'Nos services', ancre: '#services' },
  { titre: 'Réalisations', ancre: '#realisations' },
  { titre: 'L’entreprise', ancre: '#entreprise' },
  { titre: 'Contact', ancre: '#contact' },
];

export interface Expertise {
  id: PageFuture;
  titre: string;
  texte: string;
  image: ImageMetadata;
  alt: string;
  /** Point de cadrage CSS (object-position). */
  cadrage: string;
}

export const expertises: Expertise[] = [
  {
    id: 'travaux',
    titre: 'Travaux de toiture',
    texte: 'Changement total ou partiel de votre couverture, notamment en cas de fuites ou de dommages importants : tuiles, bac acier, toit-terrasse, EPDM, bitume, membrane PVC.',
    image: travaux,
    alt: 'Toiture en tuiles rouges d’une maison, avec ses cheminées',
    cadrage: '78% 50%',
  },
  {
    id: 'traitement',
    titre: 'Traitement de toiture',
    texte: 'Nettoyage, puis traitement hydrofuge incolore ou teinté, pour garantir l’étanchéité de votre couverture et restaurer l’éclat des tuiles.',
    image: traitement,
    alt: 'Maison dont la toiture est en partie nettoyée, échelle posée sur le toit',
    cadrage: '50% 30%',
  },
  {
    id: 'charpente',
    titre: 'Traitement de charpente',
    texte: 'Protection du bois contre les insectes xylophages et les champignons comme la mérule, par injection ou par pulvérisation.',
    image: charpente,
    alt: 'Charpente en bois sous une couverture de tuiles',
    cadrage: '50% 50%',
  },
  {
    id: 'isolation',
    titre: 'Isolation des combles',
    texte: 'Des solutions performantes pour vos combles aménageables et perdus, qui améliorent votre confort thermique et diminuent vos dépenses énergétiques.',
    image: isolation,
    alt: 'Combles perdus isolés par projection de laine de roche',
    cadrage: '50% 60%',
  },
  {
    id: 'zinguerie',
    titre: 'Zinguerie',
    texte: 'Pose et rénovation d’une zinguerie de haute qualité, pour un écoulement optimal des eaux pluviales et la prévention des infiltrations.',
    image: zinguerie,
    alt: 'Gouttière en zinc et caisson blanc sous toiture',
    cadrage: '50% 30%',
  },
];
