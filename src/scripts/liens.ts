import profil from '../content/fr/profil.json';

const { telephoneWhatsapp, messageWhatsapp } = profil.contact;
export const whatsapp = `https://wa.me/${telephoneWhatsapp}?text=${encodeURIComponent(messageWhatsapp)}`;

// Adresse de l'accueil, avec le dossier du dépôt : « /portfolio/ »
export const accueil = import.meta.env.BASE_URL.replace(/\/?$/, '/');
export const lienProjet = (slug: string) => `${accueil}projets/${slug}/`;
