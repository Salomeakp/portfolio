// Fabrique les CV en PDF à partir des textes du site : npm run cv
// Il faut Google Chrome ou Chromium sur l'ordinateur.
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const racine = resolve(import.meta.dirname, '..');
const lire = (lang, nom) => JSON.parse(readFileSync(join(racine, 'src/content', lang, `${nom}.json`), 'utf8'));
const lien = (chemin) => pathToFileURL(join(racine, chemin)).href;
const e = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const poste = (x) => `<article><p class="periode">${e(x.periode)}</p><div><h3>${e(x.titre)}</h3><p class="lieu">${e(x.lieu)}</p>
  <ul>${x.points.map((p) => `<li>${e(p)}</li>`).join('')}</ul></div></article>`;

// Les expériences hors communication tiennent en une phrase.
const minuscule = (t) => t[0].toLowerCase() + t.slice(1);
const posteCourt = (x) => `<article><p class="periode">${e(x.periode)}</p><div><h3>${e(x.titre)}</h3><p class="lieu">${e(x.lieu)}</p>
  <p class="resume">${e(x.points.map((p, i) => (i ? minuscule(p) : p)).join(', '))}</p></div></article>`;

function page(lang) {
  const profil = lire(lang, 'profil'), parcours = lire(lang, 'parcours'), competences = lire(lang, 'competences'), cv = lire(lang, 'cv');
  const { contact } = profil, t = cv.titres;
  const site = `https://salomeakp.github.io/portfolio/${lang === 'en' ? 'en/' : ''}`;
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${e(cv.titreDocument)}</title><style>
@font-face { font-family: T; font-weight: 200 800; src: url(${lien('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2')}); }
@font-face { font-family: C; font-weight: 400 700; src: url(${lien('node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2')}); }
@page { size: A4; margin: 0; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { width: 210mm; height: 297mm; font: 8.9pt/1.4 C; color: #1e1326; background: #fff; -webkit-print-color-adjust: exact; }
h1, h2, h3 { font-family: T; line-height: 1.05; text-wrap: balance; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
header { display: flex; justify-content: space-between; height: 53mm; background: #4a1b6b; color: #f5f0ec; }
.identite { flex: 1; display: flex; flex-direction: column; justify-content: space-between; padding: 8.5mm 7mm 6.5mm 14mm; }
h1 { font-size: 40pt; font-weight: 800; letter-spacing: -.025em; color: #c9a84b; line-height: .9; white-space: nowrap; }
.metier { font: 600 14.5pt/1.1 T; margin-top: 2.5mm; }
.profil { font-size: 9pt; text-wrap: pretty; }
header img { height: 53mm; width: auto; }
main { display: grid; grid-template-columns: 1fr 63mm; gap: 9mm; padding: 8mm 14mm 0; }
h2 { font-size: 14.5pt; font-weight: 700; letter-spacing: -.01em; color: #4a1b6b; margin-bottom: 2.6mm; }
section + section { margin-top: 5.5mm; }
article { display: grid; grid-template-columns: 22mm 1fr; gap: 3mm; border-top: .25mm solid #1e132633; padding: 2.3mm 0; }
.periode { font-weight: 600; color: #4a1b6b; font-size: 8.8pt; }
h3 { font-size: 11pt; font-weight: 700; }
.lieu { color: #5b4d66; margin-top: .6mm; }
article li { position: relative; padding-left: 3.2mm; margin-top: .8mm; }
article li::before { content: '–'; position: absolute; left: 0; color: #8a6d1f; }
.resume { margin-top: .8mm; }
aside li, aside .bloc { border-top: .25mm solid #1e132633; padding: 1.6mm 0; }
aside h3 { font-size: 9.6pt; line-height: 1.15; }
aside .bloc b { font: 700 9.6pt/1 T; }
nobr { white-space: nowrap; }
aside .petit { display: block; color: #5b4d66; font-size: 8.6pt; }
</style></head><body>
<header><div class="identite"><div><h1>${e(profil.prenom)} ${e(profil.nom)}</h1><p class="metier">${e(profil.titre)}</p></div><p class="profil">${e(cv.profil)}</p></div>
<img src="${lien('src/assets/photos/salome-bras-croises.jpg')}" alt="${e(lire(lang, 'ui').photos.accueil)}"></header>
<main><div>
<section><h2>${e(t.communication)}</h2>${cv.communication.map(poste).join('')}</section>
<section><h2>${e(t.autres)}</h2>${parcours.experiences.slice(1).map(posteCourt).join('')}</section>
</div><aside>
<section><h2>${e(t.contact)}</h2><ul>
<li><a href="tel:+${contact.telephoneWhatsapp}">${e(contact.telephoneAffiche)}</a> (WhatsApp)</li>
<li><a href="mailto:${contact.email}">${e(contact.email)}</a></li>
<li><a href="${contact.linkedin}">LinkedIn : Rêmi Salomé AKPO</a></li>
<li><a href="${site}">${site.replace(/^https:\/\/|\/$/g, '')}</a></li>
<li>${e(profil.lieu)}</li></ul></section>
<section><h2>${e(t.formation)}</h2><ul>${parcours.formations.slice(0, 4).map((f) => `<li><h3>${e(f.titre)}</h3><span class="petit"><nobr>${e(f.periode)}</nobr>${f.lieu ? `, ${e(f.lieu)}` : ''}</span></li>`).join('')}</ul></section>
<section><h2>${e(t.competences)}</h2>${competences.map((c) => `<div class="bloc"><p><b>${e(c.titre)}</b><br>${e(c.liste.join(', '))}</p></div>`).join('')}</section>
</aside></main></body></html>`.replace('LinkedIn :', lang === 'fr' ? 'LinkedIn\u00a0:' : 'LinkedIn:');
}

const chrome = ['google-chrome', 'chromium', 'chromium-browser'].find((c) => { try { execFileSync(c, ['--version'], { stdio: 'ignore' }); return true; } catch { return false; } });
if (!chrome) throw new Error('Google Chrome ou Chromium est introuvable.');
const dossier = mkdtempSync(join(tmpdir(), 'cv-salome-'));
try {
  for (const lang of ['fr', 'en']) {
    const html = join(dossier, `${lang}.html`), pdf = join(racine, 'public/cv', lire(lang, 'cv').fichier);
    writeFileSync(html, page(lang));
    execFileSync(chrome, ['--headless', '--no-pdf-header-footer', '--allow-file-access-from-files', `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { stdio: 'ignore', timeout: 30000 });
    const pages = readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (pages !== 1) throw new Error(`${pdf} fait ${pages} pages au lieu d'une : raccourcir les textes de cv.json.`);
    console.log('créé :', pdf);
  }
} finally {
  rmSync(dossier, { recursive: true, force: true });
}
