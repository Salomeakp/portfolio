import profil from '../content/fr/profil.json';

const { telephoneWhatsapp, messageWhatsapp } = profil.contact;
export const whatsapp = `https://wa.me/${telephoneWhatsapp}?text=${encodeURIComponent(messageWhatsapp)}`;
