// Tout ce qui dépend de la langue : textes, adresses, lien WhatsApp.
import frProfil from '../content/fr/profil.json';
import frServices from '../content/fr/services.json';
import frProjets from '../content/fr/projets.json';
import frAvantApres from '../content/fr/avant-apres.json';
import frParcours from '../content/fr/parcours.json';
import frCompetences from '../content/fr/competences.json';
import frCv from '../content/fr/cv.json';
import frUi from '../content/fr/ui.json';
import enProfil from '../content/en/profil.json';
import enServices from '../content/en/services.json';
import enProjets from '../content/en/projets.json';
import enAvantApres from '../content/en/avant-apres.json';
import enParcours from '../content/en/parcours.json';
import enCompetences from '../content/en/competences.json';
import enCv from '../content/en/cv.json';
import enUi from '../content/en/ui.json';
import type { Section } from '../components/BlocProjet.astro';

export type Langue = 'fr' | 'en';

const fr = { profil: frProfil, services: frServices, projets: frProjets, avantApres: frAvantApres, parcours: frParcours, competences: frCompetences, cv: frCv, ui: frUi };
const en: typeof fr = { profil: enProfil, services: enServices, projets: enProjets, avantApres: enAvantApres, parcours: enParcours, competences: enCompetences, cv: enCv, ui: enUi };
export const contenu = (lang: Langue) => (lang === 'en' ? en : fr);

/** Remplace {nom}, {auteur}… dans une phrase. */
export const remplir = (phrase: string, valeurs: Record<string, string>) => phrase.replace(/\{(\w+)\}/g, (_, cle) => valeurs[cle]);

// « /portfolio/ » : le dossier du site sur GitHub Pages
export const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const accueil = (lang: Langue) => (lang === 'en' ? `${base}en/` : base);
export const lienProjet = (lang: Langue, slug: string) => (lang === 'en' ? `${base}en/projects/${slug}/` : `${base}projets/${slug}/`);
export const lienCv = (lang: Langue) => `${base}cv/${contenu(lang).cv.fichier}`;
export const whatsapp = (lang: Langue) => {
  const { telephoneWhatsapp, messageWhatsapp } = contenu(lang).profil.contact;
  return `https://wa.me/${telephoneWhatsapp}?text=${encodeURIComponent(messageWhatsapp)}`;
};

export interface Projet {
  ordre: number; nom: string; ambiance: string; tailles: string[]; sousTitre: string; description: string;
  faits: string[][]; sections: Section[]; competences: string[];
}
const fichiers = import.meta.glob<Projet>('../content/*/projets/*.json', { eager: true, import: 'default' });

/** Une page par projet, avec le projet suivant (le dernier renvoie au premier). */
export function cheminsProjets(lang: Langue) {
  const liste = Object.entries(fichiers)
    .filter(([chemin]) => chemin.includes(`/${lang}/`))
    .map(([chemin, projet]) => ({ slug: chemin.split('/').pop()!.replace('.json', ''), projet }))
    .sort((a, b) => a.projet.ordre - b.projet.ordre);
  return liste.map(({ slug, projet }, i) => ({ params: { slug }, props: { slug, projet, suivant: liste[(i + 1) % liste.length] } }));
}
