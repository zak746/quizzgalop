/**
 * Générateur statique — Quizz Galop, parcours complet Galops 1 à 7.
 *
 *   node build/generate.mjs
 *
 * Produit : accueil, /quiz/ (hub), /galop-N/ (par niveau), une page par quiz
 * avec moteur interactif, plus mentions légales / confidentialité / sitemap.
 */
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, url, slugify, layout, CSS, BUILD_ID, pubContenu } from './site.mjs';
import { NIVEAUX } from '../data/quizzes.mjs';
import { PROGRAMMES, CONSEILS } from '../data/content.mjs';
import { EXTRA_QUIZZES } from '../data/extra-quizzes.mjs';
import { QUIZ_EXPANSION as QUIZ_EXPANSION_1_3 } from '../data/quiz-expansion-g1-3.mjs';
import { QUIZ_EXPANSION as QUIZ_EXPANSION_4_7 } from '../data/quiz-expansion-g4-7.mjs';
import { FICHES_DETAILLEES } from '../data/fiches-detaillees.mjs';
import { GUIDES } from '../data/guides.mjs';
import { renduOutilGuide } from './outils-interactifs.mjs';

const DATE_MAJ = '2026-12-02';

function echapperHtml(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normaliserTexte(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Moteur de recommandations thématiques automatiques :
 * associe à chaque page (quiz, niveau, fiche, conseil) les guides les plus
 * proches par niveau de Galop et recouvrement lexical.
 */
function guidesPour(niveauNum, contexte = '', max = 3) {
  const txt = normaliserTexte(contexte);
  return GUIDES
    .map((g) => {
      let score = g.niveaux.includes(niveauNum) ? 3 : 0;
      for (const kw of g.motsCles) {
        if (txt.includes(normaliserTexte(kw))) score += 5;
      }
      return { g, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, max)
    .map((x) => x.g);
}

function relatedGuidesHtml(guides, eyebrow = 'GUIDES THÉMATIQUES LIÉS', titre = 'Approfondir avec nos guides illustrés') {
  if (!guides?.length) return '';
  const cards = guides.map((g) => `<a class="related-card" href="/guides/${g.slug}/">
    <span>${g.niveauxLabel} · ${g.categorie}</span>
    <strong>${g.h1.split(' : ')[0]}</strong>
    <p>${g.intro.slice(0, 118).replace(/\s+\S*$/, '')}…</p>
    <em>Ouvrir le guide →</em>
  </a>`).join('');
  return `<section class="related-strip"><p class="eyebrow">${eyebrow}</p><h2>${titre}</h2><div class="related-cards">${cards}</div></section>`;
}

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUT = ROOT;
const PICTOGRAMMES_CHEVAUX = [
  '/assets/pictogramme-cheval-pas.webp',
  '/assets/pictogramme-cheval-trot.webp',
  '/assets/pictogramme-cheval-galop.webp',
  '/assets/pictogramme-cheval-allonge.webp'
];

for (const niveau of NIVEAUX) {
  const extras = EXTRA_QUIZZES[niveau.n] || [];
  if (extras.length) niveau.categories.push({
    slug:'programme-officiel',
    titre:'Programme officiel approfondi',
    intro:'Des quiz complémentaires pour couvrir les connaissances, soins et pratiques attendus à ce niveau.',
    quizzes:extras
  });
  const approfondissement = QUIZ_EXPANSION_1_3[niveau.n] || QUIZ_EXPANSION_4_7[niveau.n] || [];
  if (approfondissement.length) niveau.categories.push({
    slug:'parcours-complet',
    titre:'Parcours complet du niveau',
    intro:'Des situations précises pour relier connaissances, soins, travail à pied et pratique montée.',
    quizzes:approfondissement
  });
}

/* Google tronque l'affichage d'un titre vers 60 caractères. Au-delà, la fin est
   remplacée par des points de suspension : les mots placés en queue ne sont lus
   par personne. Plutôt que de raccourcir les intitulés eux-mêmes, on retire la
   partie la moins utile — le rappel de marque ou de niveau — quand elle est ce
   qui fait déborder. `court` est la version de repli du même suffixe. */
const LIMITE_TITRE = 60;
function titreCourt(complet, suffixeCourt) {
  if (complet.length <= LIMITE_TITRE) return complet;
  const base = complet.replace(/\s—\s[^—]+$/, '');
  const replie = suffixeCourt ? `${base} — ${suffixeCourt}` : base;
  return replie.length <= LIMITE_TITRE ? replie : base;
}

/** Bannière large optionnelle par niveau — utilisée dès qu'elle existe dans assets/. */
function banniereLarge(n) {
  if (fs.existsSync(path.join(ROOT, 'assets', `banniere-galop-${n}-v3.webp`))) return `/assets/banniere-galop-${n}-v3.webp`;
  if (n === 4 && fs.existsSync(path.join(ROOT, 'assets', 'banniere-galop-4-v2.webp'))) return '/assets/banniere-galop-4-v2.webp';
  return fs.existsSync(path.join(ROOT, 'assets', `banniere-galop-${n}.webp`)) ? `/assets/banniere-galop-${n}.webp` : null;
}
function banniereAccueil() {
  return fs.existsSync(path.join(ROOT, 'assets', 'banniere-accueil.webp')) ? '/assets/banniere-accueil.webp' : null;
}
function banniereQuiz() {
  if (fs.existsSync(path.join(ROOT, 'assets', 'banniere-tous-quiz-v2.webp'))) return '/assets/banniere-tous-quiz-v2.webp';
  return fs.existsSync(path.join(ROOT, 'assets', 'banniere-tous-les-quiz.webp')) ? '/assets/banniere-tous-les-quiz.webp' : null;
}
function imageQuiz(n, quiz) {
  const nom = `quiz-g${n.n}-${quiz.slug}.webp`;
  if (fs.existsSync(path.join(ROOT, 'assets', nom))) return `/assets/${nom}`;
  return quiz.questions.find((q) => q.image)?.image || banniereLarge(n.n) || `/assets/badge-galop-${n.n}.webp`;
}

/* Version réduite d'un visuel pour les cartes du carrousel, quand elle existe.
   Les cartes font au plus 258 px alors que les visuels réutilisés — bannières de
   niveau, planches anatomiques — sont produits pour la pleine largeur. Les
   fichiers d'assets/vignettes/ sont fabriqués par build/generer-vignettes.mjs ;
   sans eux, on retombe simplement sur l'original. */
function vignette(src) {
  if (!src.startsWith('/assets/') || src.startsWith('/assets/vignettes/')) return src;
  const nom = src.slice('/assets/'.length);
  return fs.existsSync(path.join(ROOT, 'assets', 'vignettes', nom)) ? `/assets/vignettes/${nom}` : src;
}

/** Bloc flou + fondu partagé, en bas de toute bannière pleine largeur. */
const HERO_TRANSITION = `<div class="hero-blur-bas"></div><div class="hero-fade-bas"></div>`;

/* ---------- Versionnement des visuels ----------
   Les fichiers d'assets/ sont servis avec « immutable, max-age=1 an », ce qui est
   le bon réglage tant que l'adresse change quand le contenu change. Sans cela,
   réencoder une image sous le même nom ne sert à rien : le cache de Cloudflare et
   celui des visiteurs continuent de servir l'ancienne version pendant un an.
   L'empreinte est calculée sur le contenu du fichier, donc seuls les visuels
   réellement modifiés changent d'adresse — un identifiant de build unique aurait
   invalidé toutes les images à chaque déploiement. */
const empreintes = new Map();
function empreinte(cheminRelatif) {
  if (empreintes.has(cheminRelatif)) return empreintes.get(cheminRelatif);
  let valeur = '';
  try {
    valeur = crypto.createHash('sha1').update(fs.readFileSync(path.join(ROOT, cheminRelatif))).digest('hex').slice(0, 8);
  } catch { /* fichier absent : on laisse l'adresse telle quelle, le validateur le signalera */ }
  empreintes.set(cheminRelatif, valeur);
  return valeur;
}

/* Le remplacement porte sur le texte final : les visuels sont produits à des
   dizaines d'endroits du générateur, y compris dans des chaînes de script. */
function versionnerAssets(texte) {
  return texte.replace(/\/assets\/[A-Za-z0-9/._-]+\.(?:webp|png|jpe?g|svg)/g, (adresse) => {
    if (adresse.includes('?')) return adresse;
    const v = empreinte(adresse.slice(1));
    return v ? `${adresse}?v=${v}` : adresse;
  });
}

function ecrire(relPath, html) {
  const dest = path.join(OUT, relPath, 'index.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, versionnerAssets(html), 'utf8');
}

/* ---------- Carte quiz, réutilisée sur le hub, les pages niveau et « autres quiz » ---------- */
function quizCardHtml(n, cat, quiz) {
  return `<a class="quiz-card" href="/galop-${n.n}/${cat.slug}/${quiz.slug}/">
  <img class="quiz-card-img" src="${vignette(imageQuiz(n, quiz))}" alt="" width="960" height="720" loading="lazy">
  <span class="quiz-card-corps">
    <span class="titre">${quiz.titre}</span>
    <span class="n-questions">${quiz.questions.length} questions · Galop ${n.n}</span>
  </span>
</a>`;
}

function quizCarouselHtml(items, label = 'Quiz') {
  return `<section class="quiz-carousel-shell" aria-label="${label}">
    <div class="quiz-carousel-controls"><button type="button" data-carousel-prev aria-label="Quiz précédents">←</button><button type="button" data-carousel-next aria-label="Quiz suivants">→</button></div>
    <div class="quiz-carousel">${items}</div>
  </section>`;
}

/* ---------- Totaux, utiles à plusieurs pages ---------- */
function totalQuizzes(niveau) {
  return niveau.categories.reduce((s, c) => s + c.quizzes.length, 0);
}
function totalQuestions(niveau) {
  return niveau.categories.reduce(
    (s, c) => s + c.quizzes.reduce((s2, q) => s2 + q.questions.length, 0),
    0
  );
}

const TOTAL_QUIZZES = NIVEAUX.reduce((s, n) => s + totalQuizzes(n), 0);
const TOTAL_QUESTIONS = NIVEAUX.reduce((s, n) => s + totalQuestions(n), 0);

/* ================= ACCUEIL ================= */
function pageAccueil() {
  const cartes = NIVEAUX.map((n) => `<a class="niveau-card" href="/galop-${n.n}/">
  <img class="niveau-badge" src="/assets/badge-galop-${n.n}.webp" alt="" width="640" height="800" loading="lazy">
  <div class="niveau-card-corps">
    <div class="num">Galop ${n.n}</div>
    <div class="titre">${n.accroche}</div>
    <div class="meta">${totalQuizzes(n)} quiz · ${totalQuestions(n)} questions</div>
  </div>
</a>`).join('\n');

  const guidesPhares = GUIDES.slice(0, 6).map((g) => `<a class="related-card" href="/guides/${g.slug}/">
  <span>${g.niveauxLabel} · ${g.categorie}</span>
  <strong>${g.h1.split(' : ')[0]}</strong>
  <p>${g.intro.slice(0, 108).replace(/\s+\S*$/, '')}…</p>
  <em>Consulter le guide →</em>
</a>`).join('\n');

  const body = `<nav class="home-quick-nav" aria-label="Navigation rapide">
  <a class="home-quick-brand" href="/"><img src="/assets/logo-embleme.svg" alt="" width="36" height="36"><span>QUIZZ GALOP</span></a>
  <div class="home-quick-links">
    <a href="/quiz/">Quiz (${TOTAL_QUIZZES})</a>
    <a href="/fiches/">Fiches PDF</a>
    <a href="/guides/">Guides illustrés</a>
    <a href="/conseils/">Conseils</a>
    <a href="/progression/">Progression</a>
    <a class="home-quick-cta" href="/examen/">Examen blanc</a>
  </div>
</nav>
<section class="home-ref-hero">
  <img class="home-ref-bg" src="${banniereAccueil()}" alt="" width="1800" height="1013" loading="eager">
  <div class="home-ref-copy">
    <img class="hero-fer" src="/assets/icon-horseshoe.svg" alt="" width="96" height="96"><p class="eyebrow">RÉVISION ÉQUESTRE EN LIGNE</p>
    <h1>Révise ton Galop<br>en t’amusant</h1><div class="ornement-line"><i></i><b>✦</b><i></i></div>
    <p>Des quiz corrigés, structurés selon l’esprit du programme FFE,<br>pour réviser la théorie de ton examen de Galop entre deux séances au club.</p>
    <p>Choisis ton niveau, réponds aux questions,<br>corrige-toi tout de suite.</p>
    <div class="home-ref-actions"><a class="btn-ref-primary" href="/quiz/"><img src="/assets/icon-horseshoe.svg" alt="" width="28" height="28"> Commencer le quiz</a><a class="btn-ref-secondary" href="#niveaux">Voir les niveaux <span>→</span></a></div>
    <div class="home-ref-trust"><span><img src="/assets/icon-medal.svg" alt="" width="24" height="24">Galop 1 à 7</span><i></i><span><img src="/assets/icon-clipboard.svg" alt="" width="24" height="24">100% gratuit</span><i></i><span><b>✓</b>Réponses corrigées</span></div>
  </div>
</section>

<section class="home-method">
  <img class="decor-leaf decor-leaf-left" src="/assets/maquette-feuillage.webp" alt="" width="520" height="531" loading="lazy" decoding="async"><img class="decor-leaf decor-leaf-right" src="/assets/maquette-feuillage.webp" alt="" width="520" height="531" loading="lazy" decoding="async">
  <div class="method-heading"><img class="section-fer" src="/assets/icon-horseshoe.svg" alt="" width="96" height="96"><p class="eyebrow">UNE MÉTHODE SIMPLE ET EFFICACE</p><h2>Progresse à ton rythme</h2><p>Un parcours structuré pour réviser, comprendre et réussir ton examen de Galop.</p></div>
  <div class="method-steps">
    <article><b>1</b><div class="method-icon green"><img src="/assets/icon-knight.svg" alt="" width="112" height="112"></div><div><h3>Choisis ton niveau</h3><div class="mini-ornement">— ✦ —</div><p>Du Galop 1 à 7, sélectionne ton niveau et découvre le programme de révision correspondant.</p></div></article>
    <article><b>2</b><div class="method-icon blue"><img src="/assets/icon-clipboard.svg" alt="" width="112" height="112"></div><div><h3>Réponds au quiz</h3><div class="mini-ornement">— ✦ —</div><p>Des questions claires et variées pour tester tes connaissances et comprendre l’essentiel.</p></div></article>
    <article><b>3</b><div class="method-icon red"><img src="/assets/icon-medal.svg" alt="" width="112" height="112"></div><div><h3>Corrige et progresse</h3><div class="mini-ornement">— ✦ —</div><p>Des corrections détaillées et des explications pour avancer et gagner en confiance.</p></div></article>
  </div>
  <div class="method-proof">
    <article class="testimonial"><img src="/assets/maquette-temoignage.webp" alt="Cavalière ayant révisé avec Quizz Galop" width="800" height="600" loading="lazy"><div><b>“</b><blockquote>Grâce aux quiz, j’ai compris mes erreurs et j’ai pris confiance.<br>J’ai validé mon Galop 3 du premier coup !</blockquote><div class="stars">★★★★★</div><strong>Louise D.</strong><small>Galop 3 validé</small></div></article>
    <div class="method-stats"><div><img src="/assets/icon-horseshoe.svg" alt="" width="24" height="24"><strong>${TOTAL_QUIZZES}</strong><b>Quiz disponibles</b><small>Répartis sur les 7 Galops</small></div><div><img src="/assets/icon-medal.svg" alt="" width="24" height="24"><strong>7</strong><b>Niveaux couverts</b><small>Du Galop 1 à 7</small></div><div><span>✓</span><strong>${TOTAL_QUESTIONS}</strong><b>Questions corrigées</b><small>Correction immédiate après chaque réponse</small></div></div>
  </div>
  <div class="method-cta"><img src="/assets/maquette-cta-cheval.webp" alt="" width="1800" height="600" loading="lazy"><div><h2>Prêt(e) à réussir ton Galop ?</h2><p>Rejoins les cavaliers motivés et avance vers ton objectif !</p></div><div class="home-ref-actions"><a class="btn-ref-primary" href="/quiz/"><img src="/assets/icon-horseshoe.svg" alt="" width="28" height="28"> Commencer le quiz</a><a class="btn-ref-secondary" href="#niveaux">Voir tous les niveaux <span>→</span></a><small class="cta-trust"><span>Programme FFE</span><i></i><span>100% gratuit</span><i></i><span>Sans inscription</span></small></div></div>
</section>

${pubContenu('accueil-niveaux')}

<section class="home-levels" id="niveaux"><div class="method-heading"><img class="section-fer" src="/assets/icon-horseshoe.svg" alt="" width="96" height="96"><p class="eyebrow">GALOP 1 À 7</p><h2>Choisis ton niveau</h2></div><div class="niveaux-grid">${cartes}</div></section>

<section class="home-guides"><div class="method-heading"><p class="eyebrow">SCHÉMAS & OUTILS INTERACTIFS</p><h2>Guides thématiques illustrés</h2><p>Figures et lettres de manège interactives, parties du corps, robes, selle, filet, sabot et plantes toxiques.</p></div><div class="home-guides-grid">${guidesPhares}</div><div class="home-guides-foot"><a class="btn-primaire" href="/guides/">Voir tous les guides illustrés →</a></div></section>`;

  return layout({
    path: '/',
    title: 'Quizz Galop : quiz, fiches PDF et examens Galops 1 à 7',
    description: 'Révise gratuitement la théorie des Galops 1 à 7 : 106 quiz corrigés, fiches PDF à imprimer, schémas interactifs (manège, anatomie, robes) et examens blancs.',
    body,
    ogType: 'website',
    bodyClass: 'home-reference',
    masquerHeader: true,
    masquerFilCrumb: true,
    jsonLd: [siteJsonLd(), niveauxJsonLd()]
  });
}

/* Identité du site. Pas de SearchAction : il n'y a pas de moteur de recherche
   interne, et en déclarer un que Google ne trouverait pas serait faux. */
function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.nomLong,
    alternateName: ['Quizz Galop', 'Quiz Galop'],
    url: `${SITE.origin}/`,
    inLanguage: 'fr',
    isAccessibleForFree: true
  };
}

/* Les sept niveaux affichés en bas de l'accueil, dans l'ordre où le visiteur les
   voit. Chaque entrée est un Course : c'est bien un programme de révision par
   niveau, avec un contenu propre et une progression. */
function niveauxJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Les sept niveaux de Galop',
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    numberOfItems: NIVEAUX.length,
    itemListElement: NIVEAUX.map((n, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Course',
        name: `Galop ${n.n}`,
        description: n.accroche,
        url: url(`/galop-${n.n}/`),
        inLanguage: 'fr',
        isAccessibleForFree: true,
        provider: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/` }
      }
    }))
  };
}

/* ================= HUB /quiz/ ================= */
function pageHubQuiz() {
  const sections = NIVEAUX.map((n) => {
    const items = n.categories.flatMap((c) =>
      c.quizzes.map((q) => quizCardHtml(n, c, q))
    ).join('\n');
    return `<div class="categorie">
  <div class="hub-level-head">
    <h2>Galop ${n.n} (${totalQuizzes(n)} quiz)</h2>
    <div class="hub-level-links"><a href="/galop-${n.n}/">Parcours Galop ${n.n} →</a><a href="/fiches/galop-${n.n}/">Fiche PDF →</a><a href="/examen/?galop=${n.n}">Examen blanc →</a></div>
  </div>
  ${quizCarouselHtml(items, `Quiz Galop ${n.n}`)}
</div>`;
  }).join('\n');

  const banniere = banniereQuiz();
  const hero = banniere ? `<div class="hero-bleed hub-hero-large">
  <nav class="crumb-survol" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span>›</span><span aria-current="page">Tous les quiz</span></nav>
  <img src="${banniere}" alt="Tous les quiz équestres" width="1800" height="720" loading="eager">
  ${HERO_TRANSITION}
  <div class="hub-hero-large-texte">
    <img src="/assets/icon-horseshoe.svg" alt="" width="64" height="64"><p class="eyebrow">${TOTAL_QUIZZES} QUIZ · ${TOTAL_QUESTIONS} QUESTIONS</p><h1>Tous les quiz,<br>à ton rythme</h1>
    <div class="ornement-line"><i></i><b>✦</b><i></i></div><p class="lede">Choisis ton niveau ou ton thème, puis entraîne-toi avec une correction immédiate.</p>
  </div>
</div>` : `<p class="eyebrow">TOUS LES QUIZ</p><h1>Tous les quiz, par niveau</h1>
<p class="lede">La liste complète des quiz disponibles pour les Galops 1 à 7.</p>`;

  const body = `${hero}
${sections}`;

  return layout({
    path: '/quiz/',
    title: `Catalogue des ${TOTAL_QUIZZES} quiz Galops 1 à 7 — Quizz Galop`,
    description: `Accède au catalogue complet des ${TOTAL_QUIZZES} quiz d’équitation (${TOTAL_QUESTIONS} questions corrigées) classés du Galop 1 au Galop 7, avec fiches PDF et examens blancs.`,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Tous les quiz', href: '/quiz/' }],
    masquerFilCrumb: Boolean(banniere),
    bodyClass: 'page-hub-reference'
  });
}

/* ================= PAGE NIVEAU /galop-N/ ================= */
function pageNiveau(n) {
  const sections = n.categories.map((c, index) => {
    const items = c.quizzes.map((q) => quizCardHtml(n, c, q)).join('\n');
    return `<div class="categorie">
  <div class="categorie-heading"><span>THÈME 0${index + 1}</span><div><h2>${c.titre}</h2><p class="categorie-intro">${c.intro}</p></div></div>
  ${quizCarouselHtml(items, `${c.titre} — Galop ${n.n}`)}
</div>`;
  }).join('\n');

  const autres = NIVEAUX.filter((x) => x.n !== n.n)
    .map((x) => `<a class="other-level other-level-${x.n}" href="/galop-${x.n}/"><span>${x.n}</span><strong>Galop ${x.n}</strong></a>`).join('\n');

  const banniere = banniereLarge(n.n);
  const crumbSurvol = `<nav class="crumb-survol" aria-label="Fil d’Ariane"><a href="/">Accueil</a><span>›</span><span aria-current="page">Galop ${n.n}</span></nav>`;
  const hero = banniere
    ? `<div class="hero-bleed niveau-hero-large">
  ${crumbSurvol}
  <img src="${banniere}" alt="Galop ${n.n}" width="1600" height="900" loading="eager">
  ${HERO_TRANSITION}
  <div class="niveau-hero-large-texte">
    <p class="eyebrow">GALOP ${n.n}</p>
    <h1>Quiz Galop ${n.n} : révise la théorie</h1>
    <p class="lede">${n.accroche} Réponds aux ${totalQuestions(n)} questions réparties dans ${totalQuizzes(n)} quiz,
    avec correction immédiate.</p>
  </div>
</div>`
    : `<div class="niveau-hero">
  <img src="/assets/badge-galop-${n.n}.webp" alt="Badge Galop ${n.n}" width="640" height="800" loading="eager">
  <div>
    <p class="eyebrow">GALOP ${n.n}</p>
    <h1>Quiz Galop ${n.n} : révise la théorie</h1>
    <p class="lede">${n.accroche} Réponds aux ${totalQuestions(n)} questions réparties dans ${totalQuizzes(n)} quiz,
    avec correction immédiate.</p>
  </div>
</div>`;

  const guidesNiveau = guidesPour(n.n, n.categories.map((c) => c.titre).join(' '), 3);
  const conseilsEligibles = CONSEILS.filter((c) => (c.niveauxNums || []).includes(n.n));
  const conseilsNiveau = conseilsEligibles.length
    ? [conseilsEligibles[(n.n - 1) % conseilsEligibles.length], conseilsEligibles[n.n % conseilsEligibles.length]].filter((c, i, arr) => arr.indexOf(c) === i)
    : [];
  const blocConseils = conseilsNiveau.length
    ? `<section class="related-strip"><p class="eyebrow">MÉTHODE DE RÉVISION</p><h2>Conseils utiles pour préparer le Galop ${n.n}</h2><div class="related-cards">${conseilsNiveau.map((c) => `<a class="related-card" href="/conseils/${c.slug}/"><span>${c.niveaux}</span><strong>${c.titre}</strong><p>${c.intro.slice(0, 110).replace(/\s+\S*$/, '')}…</p><em>Lire le conseil →</em></a>`).join('')}</div></section>`
    : '';

  const contenu = `<div class="niveau-outils">
  <a class="btn-primaire" href="/fiches/galop-${n.n}/">Fiche Galop ${n.n} &amp; PDF</a>
  <a class="btn-secondaire" href="/examen/?galop=${n.n}">Examen blanc Galop ${n.n}</a>
  <a class="btn-secondaire" href="/progression/">Voir ma progression</a>
</div>
<div class="niveau-facts" aria-label="Aperçu du parcours"><div><strong>${totalQuizzes(n)}</strong><span>quiz thématiques</span></div><div><strong>${totalQuestions(n)}</strong><span>questions corrigées</span></div><div><strong>PDF</strong><span>fiche à imprimer</span></div></div>
${sections}
${relatedGuidesHtml(guidesNiveau, `GUIDES ILLUSTRÉS · GALOP ${n.n}`, `Schémas et guides utiles pour le Galop ${n.n}`)}
${blocConseils}
<section class="niveau-faq"><p class="eyebrow">QUESTIONS FRÉQUENTES</p><h2>Réviser le Galop ${n.n}</h2>${faqHtml(n)}</section>
<section class="other-levels-wrap"><p class="eyebrow">POURSUIVRE LE PARCOURS</p><h2>Réviser un autre niveau</h2><div class="other-levels">${autres}</div></section>`;
  const body = `${hero}${pubContenu('niveau-haut')}${contenu}`;

  return layout({
    path: `/galop-${n.n}/`,
    title: `Quiz Galop ${n.n} : tests et questions corrigées — Quizz Galop`,
    description: `Quiz Galop ${n.n} gratuit : ${totalQuestions(n)} questions corrigées, examen blanc chronométré et fiche PDF à imprimer pour réviser la théorie du Galop ${n.n}.`,
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: `Galop ${n.n}`, href: `/galop-${n.n}/` }],
    masquerFilCrumb: Boolean(banniere),
    bodyClass: `page-level-reference level-${n.n}`,
    jsonLd: [faqJsonLd(n)]
  });
}

/* ================= FAQ des pages niveau =================
   Les réponses sont calculées à partir des données du site (nombre de quiz, de
   questions, thèmes réellement couverts) : elles restent donc exactes si le
   contenu évolue. Aucune règle officielle FFE n'est énoncée ici — âge minimum,
   format d'examen et barème dépendent du club et de l'année, les affirmer de
   mémoire serait le meilleur moyen d'écrire une contre-vérité sur un sujet que
   les visiteurs viennent justement vérifier. */
function faqNiveau(n) {
  /* Les titres de thèmes commencent parfois par un article (« Le matériel »).
     On les introduit par deux points plutôt que par « autour de », qui produirait
     « autour de le matériel ». */
  const themes = n.categories.map((c) => c.titre);
  const listeThemes = themes.length > 1
    ? `${themes.slice(0, -1).join(', ')} et ${themes.at(-1).toLowerCase()}`
    : themes[0];
  const precedent = n.n - 1;

  const entrees = [
    {
      q: `Que contient la révision du Galop ${n.n} sur ce site ?`,
      r: `${n.accroche} Le niveau réunit ${totalQuizzes(n)} quiz thématiques et ${totalQuestions(n)} questions corrigées, répartis en ${themes.length} thèmes : ${listeThemes}. Chaque question est suivie de son explication.`
    },
    {
      q: `Combien de questions faut-il faire pour réviser le Galop ${n.n} ?`,
      r: `Le niveau compte ${totalQuestions(n)} questions au total, réparties en ${totalQuizzes(n)} quiz d’une dizaine de questions. Un quiz par séance de révision suffit : mieux vaut refaire deux fois un quiz raté qu’en enchaîner dix d’affilée.`
    },
    {
      q: `Comment savoir si je suis prêt pour la théorie du Galop ${n.n} ?`,
      r: `La page Progression indique le pourcentage acquis niveau par niveau, calculé sur vos réponses. L’examen blanc, chronométré et tiré au hasard dans le niveau, est le meilleur test : s’il passe deux fois de suite, la théorie est en place.`
    },
    {
      q: `Puis-je imprimer une fiche de révision ou un questionnaire pour le Galop ${n.n} ?`,
      r: `Oui : la fiche illustrée du Galop ${n.n} est téléchargeable gratuitement au format PDF prêt à imprimer, avec planches légendées, cours structuré, checklist et lexique. Tu peux aussi lancer un examen blanc chronométré de 20 questions tirées au sort pour tester tes acquis.`
    },
    {
      q: `Ces quiz remplacent-ils le manuel officiel du Galop ${n.n} ?`,
      r: `Non. Ce site est un outil d’entraînement indépendant, sans lien avec la Fédération Française d’Équitation : il sert à vérifier ce que vous savez déjà, pas à l’apprendre à la place du manuel ni des cours de votre club. Le programme officiel et le déroulé de l’examen restent ceux que votre club vous indique.`
    }
  ];

  if (n.n > 1) {
    entrees.splice(2, 0, {
      q: `Faut-il maîtriser le Galop ${precedent} avant de réviser le Galop ${n.n}`.concat(' ?'),
      r: `Les niveaux se construisent l’un sur l’autre : les notions du Galop ${precedent} sont supposées acquises et reviennent régulièrement dans les questions du Galop ${n.n}. Si plusieurs réponses vous surprennent, refaire les quiz du Galop ${precedent} fait gagner du temps plutôt qu’il n’en coûte.`
    });
  } else {
    entrees.splice(2, 0, {
      q: 'Le Galop 1 est-il accessible à un débutant complet ?',
      r: 'Oui : c’est le premier niveau, il part des toutes premières notions — reconnaître les parties du cheval, nommer les allures, appliquer les règles de sécurité à pied. Aucune connaissance préalable n’est attendue.'
    });
  }

  return entrees;
}

function faqHtml(n) {
  return `<div class="faq">
${faqNiveau(n).map((f) => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('\n')}
</div>`;
}

function faqJsonLd(n) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqNiveau(n).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.r }
    }))
  };
}

/* ================= PAGE QUIZ (moteur interactif) ================= */
function pageQuiz(n, cat, quiz) {
  const dataId = `quiz-data-${n.n}-${cat.slug}-${quiz.slug}`;
  const questionsJson = JSON.stringify(quiz.questions).replace(/</g, '\\u003c');
  const autresQuiz = [
    ...cat.quizzes.filter((q) => q.slug !== quiz.slug).map((q) => quizCardHtml(n, cat, q)),
    ...n.categories.filter((c) => c.slug !== cat.slug).flatMap((c) => c.quizzes.map((q) => quizCardHtml(n, c, q)))
  ].join('\n');
  const guidesQuiz = guidesPour(n.n, `${quiz.titre} ${cat.titre} ${quiz.slug}`, 2);
  const memoItems = quiz.questions.map((q, idx) =>
    `<li><strong>${idx + 1}. ${echapperHtml(q.q)}</strong><span class="quiz-corrige-rep">Réponse attendue : ${echapperHtml(q.options[q.bonne])}.</span> ${echapperHtml(q.explication || '')}</li>`
  ).join('');
  const memoSection = `<section class="quiz-memo" aria-label="Mémo pédagogique du quiz">
  <p class="eyebrow">MÉMO DE RÉVISION · GALOP ${n.n}</p>
  <h2>Ce que tu révises dans « ${echapperHtml(quiz.titre)} »</h2>
  <p class="lede">Ce quiz gratuit de ${quiz.questions.length} questions porte sur le thème « ${echapperHtml(cat.titre)} » du Galop ${n.n}. Réponds d’abord aux questions ci-dessus sans aide, puis déplie le mémo corrigé ci-dessous pour consolider chaque règle avant ton examen en club.</p>
  <details class="quiz-corriges-memo">
    <summary>Déplier le corrigé pédagogique des ${quiz.questions.length} questions</summary>
    <ol class="quiz-corriges-list">${memoItems}</ol>
  </details>
  <div class="related-cards">
    <a class="related-card" href="/fiches/galop-${n.n}/"><span>FICHE ILLUSTRÉE + PDF</span><strong>Fiche de révision Galop ${n.n}</strong><p>Retrouve le cours structuré, les deux planches légendées, le lexique et le PDF imprimable.</p><em>Ouvrir la fiche →</em></a>
    <a class="related-card" href="/examen/?galop=${n.n}"><span>SIMULATION CHRONOMÉTRÉE</span><strong>Examen blanc Galop ${n.n}</strong><p>Teste-toi sur 20 questions mélangées avec chrono et bilan détaillé par thème.</p><em>Lancer l’examen →</em></a>
    ${guidesQuiz.map((g) => `<a class="related-card" href="/guides/${g.slug}/"><span>GUIDE · ${g.niveauxLabel}</span><strong>${g.h1.split(' : ')[0]}</strong><p>${g.intro.slice(0, 102).replace(/\s+\S*$/, '')}…</p><em>Voir le guide →</em></a>`).join('')}
  </div>
</section>`;

  const experience = `<div class="quiz-ref-background" aria-hidden="true"><img src="/assets/maquette-quiz-fond.webp" alt="" width="1672" height="940" fetchpriority="high" decoding="async"></div>
<section class="quiz-ref-stage">
  <div class="quiz-ref-center">
    <div class="quiz-mobile-context"><a href="/galop-${n.n}/" aria-label="Retour aux quiz Galop ${n.n}">←</a><span><small>GALOP ${n.n} · ${echapperHtml(cat.titre.toUpperCase())}</small><h1>${quiz.titre}</h1></span><a class="quiz-ctx-fiche" href="/fiches/galop-${n.n}/">Fiche Galop ${n.n}</a></div>
    <div class="quiz-ref-card" id="quiz-app" data-quiz="${dataId}">
      <header><span id="quiz-compteur">Question 1 / ${quiz.questions.length}</span><div class="quiz-ref-track" id="quiz-progressbar" role="progressbar" aria-label="Progression du quiz" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="quiz-progres"></i></div><strong id="quiz-pourcentage">0%</strong></header>
      <div id="quiz-zone"></div>
    </div>
    <nav class="quiz-ref-nav" aria-label="Navigation dans le quiz"><button type="button" id="quiz-precedent">← <span>Question précédente</span></button><button type="button" id="quiz-suivant" disabled><span>Question suivante</span> →</button></nav>
  </div>
</section>
<script type="application/json" id="${dataId}">${questionsJson}</script>

<section class="quiz-ref-related"><p class="eyebrow">CONTINUER À RÉVISER</p><h2>D’autres quiz sur ce thème</h2>${quizCarouselHtml(autresQuiz, `D’autres quiz Galop ${n.n}`)}</section>

<canvas id="quiz-confettis"></canvas>
<script>
(function () {
  var zone = document.getElementById('quiz-zone');
  var barre = document.getElementById('quiz-progres');
  var progressbar = document.getElementById('quiz-progressbar');
  var compteur = document.getElementById('quiz-compteur');
  var pourcentage = document.getElementById('quiz-pourcentage');
  var precedent = document.getElementById('quiz-precedent');
  var suivant = document.getElementById('quiz-suivant');
  var data = JSON.parse(document.getElementById('${dataId}').textContent).map(function(question){
    var choix=question.options.map(function(texte,index){return {texte:texte,correct:index===question.bonne};});
    for(var i=choix.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=choix[i];choix[i]=choix[j];choix[j]=tmp;}
    return Object.assign({},question,{options:choix.map(function(x){return x.texte;}),bonne:choix.findIndex(function(x){return x.correct;})});
  });
  var chevaux = ${JSON.stringify(PICTOGRAMMES_CHEVAUX)};
  var index = 0, score = 0, serie = 0, meilleureSerie = 0, termine = false;
  var reponses = new Array(data.length);
  var debut = Date.now();

  function echapper(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});
  }

  function formaterTemps(secondes) {
    var m = Math.floor(secondes / 60); var s = secondes % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }
  /* ---- Confettis : petit moteur canvas maison, sans dépendance ---- */
  function lancerConfettis() {
    var canvas = document.getElementById('quiz-confettis');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.display = 'block';
    var ctx = canvas.getContext('2d');
    var couleurs = ['#3f7d54', '#6cbf83', '#e0b04a', '#c0392b', '#e8e2d5'];
    var particules = [];
    for (var i = 0; i < 140; i++) {
      particules.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 6 + Math.random() * 6,
        h: 8 + Math.random() * 10,
        vy: 2 + Math.random() * 3,
        vx: -1.5 + Math.random() * 3,
        rot: Math.random() * 360,
        vrot: -6 + Math.random() * 12,
        couleur: couleurs[Math.floor(Math.random() * couleurs.length)]
      });
    }
    var debut = Date.now();
    function boucle() {
      var t = Date.now() - debut;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particules.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.couleur;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (t < 2600) requestAnimationFrame(boucle);
      else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.style.display = 'none'; }
    }
    boucle();
  }

  function rendreQuestion(placerFocus) {
    var q = data[index];
    var deja = reponses[index];
    var pct = Math.round(((index + 1) / data.length) * 100);
    barre.style.width = pct + '%'; progressbar.setAttribute('aria-valuenow', pct); compteur.textContent = 'Question ' + (index + 1) + ' / ' + data.length; pourcentage.textContent = pct + '%';
    precedent.disabled = index === 0;
    suivant.disabled = !deja;
    suivant.querySelector('span').textContent = index + 1 < data.length ? 'Question suivante' : 'Voir mon score';
    suivant.hidden = false;
    var html = '<div class="quiz-ref-question" role="group" aria-labelledby="quiz-enonce">' +
      '<h2 class="enonce" id="quiz-enonce" tabindex="-1">' + echapper(q.q) + '</h2>' +
      (q.image ? '<figure class="quiz-visuel quiz-visuel-large"><img src="' + echapper(q.image) + '" alt="' + echapper(q.imageAlt || '') + '" width="1536" height="1024" decoding="async"></figure>' : '') +
      '<div class="quiz-ref-options" role="group" aria-labelledby="quiz-enonce">' +
      q.options.map(function (opt, i) {
        var classes = 'quiz-ref-option';
        if (deja && i === q.bonne) classes += ' correcte';
        else if (deja && i === deja.index && !deja.juste) classes += ' incorrecte';
        return '<button type="button" class="' + classes + '" data-i="' + i + '"' + (deja ? ' disabled' : '') + '><img src="' + chevaux[(index + i) % chevaux.length] + '" alt="" width="128" height="128" decoding="async"><span>' + echapper(opt) + '</span>' + (deja && i === q.bonne ? '<b>✓</b>' : '') + '</button>';
      }).join('') +
      '</div><div class="quiz-ref-feedback' + (deja ? (deja.juste ? ' good visible' : ' bad visible') : '') + '" id="quiz-feedback" role="status" aria-live="polite" aria-atomic="true">' +
      (deja ? '<img src="/assets/pictogramme-cheval-galop.webp" alt="" width="128" height="128" decoding="async"><div><strong>' + (deja.juste ? 'Bonne réponse !' : 'La bonne réponse : ' + echapper(q.options[q.bonne])) + '</strong><span>' + echapper(q.explication || 'Relis la correction avant de continuer.') + '</span></div>' : '') + '</div>' +
      '</div>';
    zone.innerHTML = html;
    if (placerFocus) setTimeout(function () { var titre = document.getElementById('quiz-enonce'); if (titre) titre.focus(); }, 0);
    var feedback = document.getElementById('quiz-feedback');
    zone.querySelectorAll('.quiz-ref-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (reponses[index]) return;
        var i = parseInt(btn.getAttribute('data-i'), 10);
        var bonne = q.bonne;
        var juste = i === bonne;
        reponses[index] = { index:i, juste:juste };
        zone.querySelectorAll('.quiz-ref-option').forEach(function (b, bi) {
          b.disabled = true;
          if (bi === bonne) b.classList.add('correcte');
          else if (bi === i) b.classList.add('incorrecte');
        });
        if (juste) {
          score++; serie++;
          if (serie > meilleureSerie) meilleureSerie = serie;
          btn.classList.add('pop');
          feedback.className = 'quiz-ref-feedback good visible';
          feedback.innerHTML = '<img src="/assets/pictogramme-cheval-galop.webp" alt="" width="128" height="128" decoding="async"><div><strong>Bonne réponse !</strong><span>' + echapper(q.explication || 'Continue ainsi !') + '</span></div>';
        } else {
          serie = 0;
          btn.classList.add('secoue');
          feedback.className = 'quiz-ref-feedback bad visible';
          feedback.innerHTML = '<img src="/assets/pictogramme-cheval-allonge.webp" alt="" width="128" height="128" decoding="async"><div><strong>La bonne réponse : ' + echapper(q.options[bonne]) + '</strong><span>' + echapper(q.explication || 'Repère-la en vert puis relis la question avant de continuer.') + '</span></div>';
        }
        var bonneBtn = zone.querySelectorAll('.quiz-ref-option')[bonne];
        if (bonneBtn && !bonneBtn.querySelector('b')) bonneBtn.insertAdjacentHTML('beforeend', '<b>✓</b>');
        suivant.disabled = false;
      });
    });
  }

  function rendreResultat() {
    termine = true; barre.style.width = '100%'; progressbar.setAttribute('aria-valuenow', '100'); pourcentage.textContent = '100%'; compteur.textContent = 'Quiz terminé';
    precedent.hidden = true; suivant.hidden = true;
    var pct = Math.round((score / data.length) * 100);
    var secondes = Math.floor((Date.now() - debut) / 1000);
    var erreurs = data.length - score;
    var emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '💪' : '📚';
    var appreciation = pct >= 90 ? 'Excellent, ce thème est maîtrisé !'
      : pct >= 70 ? 'Très solide, tu es prêt·e pour ce thème !'
      : pct >= 50 ? 'Pas mal, revois les questions ratées et retente.'
      : 'Encore un peu de révision et ce sera acquis.';
    if (pct >= 70) lancerConfettis();
    var meilleur = score;
    try {
      var cle = 'quizzgalop-progression-v2';
      var historique = JSON.parse(localStorage.getItem(cle) || '{}');
      var id = 'g${n.n}-${quiz.slug}';
      var ancien = historique[id] || {};
      meilleur = Math.max(score, ancien.best || 0);
      historique[id] = { id:id, niveau:${n.n}, titre:${JSON.stringify(quiz.titre)}, total:data.length,
        last:score, best:meilleur, attempts:(ancien.attempts || 0) + 1, updated:Date.now() };
      localStorage.setItem(cle, JSON.stringify(historique));
    } catch (e) {}
    zone.innerHTML = '<div class="quiz-ref-question quiz-resultat" role="status" aria-live="polite" tabindex="-1">' +
      '<div class="quiz-resultat-emoji">' + emoji + '</div>' +
      '<div class="score">' + score + ' / ' + data.length + '</div>' +
      '<p class="appreciation">' + appreciation + '</p>' +
      '<div class="quiz-resultat-stats"><div><strong>' + score + '</strong><span>bonnes réponses</span></div><div><strong>' + erreurs + '</strong><span>réponses à revoir</span></div><div><strong>' + formaterTemps(secondes) + '</strong><span>temps total</span></div><div><strong>' + meilleur + '/' + data.length + '</strong><span>meilleur score</span></div></div>' +
      (meilleureSerie > 2 ? '<p class="quiz-meilleure-serie">🔥 Meilleure série : ' + meilleureSerie + ' bonnes réponses d’affilée</p>' : '') +
      '<div class="quiz-resultat-actions"><button type="button" class="quiz-btn" id="quiz-recommencer">Recommencer</button>' +
      '<a class="btn-secondaire" href="/fiches/galop-${n.n}/">Revoir la fiche</a>' +
      '<a class="btn-secondaire" href="/progression/">Mon diagnostic</a></div>' +
      '</div>';
    zone.querySelector('.quiz-resultat').focus();
    document.getElementById('quiz-recommencer').addEventListener('click', function () {
      index = 0; score = 0; serie = 0; meilleureSerie = 0; termine = false; reponses = new Array(data.length); debut = Date.now();
      precedent.hidden = false; suivant.hidden = false; rendreQuestion(true);
    });
  }

  precedent.addEventListener('click', function () { if (termine) { termine = false; suivant.hidden = false; } if (index > 0) { index--; rendreQuestion(true); } });
  suivant.addEventListener('click', function () { if (!reponses[index]) return; index++; if (index < data.length) rendreQuestion(true); else rendreResultat(); });
  rendreQuestion(false);
})();
</script>`;

  const body = `${experience}${memoSection}${pubContenu('quiz-fin')}`;

  return layout({
    path: `/galop-${n.n}/${cat.slug}/${quiz.slug}/`,
    /* Pas de suffixe de marque ici : « Sujet — Quiz Galop N — Quizz Galop »
       dépassait 75 caractères, or Google tronque l'affichage vers 60. On garde
       « Quiz Galop N » qui porte le mot-clé, on lâche le nom du site. */
    title: titreCourt(`${quiz.titre} — Quiz Galop ${n.n}`, `Galop ${n.n}`),
    description: `${quiz.titre} (Galop ${n.n}) : quiz gratuit de ${quiz.questions.length} questions corrigées avec explications détaillées, mémo de révision et fiche PDF.`,
    body,
    crumbs: [
      { nom: 'Accueil', href: '/' },
      { nom: `Galop ${n.n}`, href: `/galop-${n.n}/` },
      { nom: quiz.titre, href: `/galop-${n.n}/${cat.slug}/${quiz.slug}/` }
    ],
    masquerHeader: true,
    masquerFooter: false,
    masquerFilCrumb: true,
    bodyClass: 'page-quiz-reference',
    jsonLd: [{
      '@context': 'https://schema.org',
      '@type': 'Quiz',
      name: `${quiz.titre} — Quiz Galop ${n.n}`,
      description: `Quiz d’entraînement de ${quiz.questions.length} questions corrigées sur le thème ${cat.titre} pour le Galop ${n.n}.`,
      about: { '@type': 'Thing', name: `Théorie équestre Galop ${n.n} — ${cat.titre}` },
      educationalLevel: `Galop ${n.n}`,
      inLanguage: 'fr',
      isAccessibleForFree: true,
      numberOfQuestions: quiz.questions.length,
      provider: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/` }
    }]
  });
}

/* ================= FICHES DE RÉVISION ================= */
function ficheCard(p) {
  const niveau = NIVEAUX.find((n) => n.n === p.n);
  return `<a class="fiche-card fiche-card-${p.n}" href="/fiches/galop-${p.n}/">
    <img class="fiche-card-art" src="/assets/badge-galop-${p.n}.webp" alt="" width="640" height="800" loading="lazy"><span><strong>Fiche Galop ${p.n}</strong>
    <small>${p.objectif}</small><em>Guide illustré · PDF · ${totalQuizzes(niveau)} quiz →</em></span></a>`;
}

function pageFiches() {
  const body = `<section class="editorial-hero"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><div><p class="eyebrow">PROGRAMME & MÉMORISATION</p><h1>Fiches de révision Galops 1 à 7</h1>
  <p class="lede">Sept guides complets, illustrés et téléchargeables, pour relier connaissances du cheval, soins, pratique à pied et pratique montée.</p></div></section>
  <div class="source-officielle"><span>Source de cadrage</span><p>Contenus organisés à partir du <a href="https://www.ffe.com/system/files/cavalier/documents/pdf/PROGRAMME_OFFICIEL_GALOPS_CAVALIER_1a7_PAR_MODULE.pdf" target="_blank" rel="noopener">programme officiel FFE des Galops 1 à 7</a>. Ces fiches sont des reformulations pédagogiques indépendantes.</p></div>
  <div class="fiches-resume" aria-label="Contenu des fiches"><div><strong>7</strong><span>guides par niveau</span></div><div><strong>14</strong><span>planches illustrées</span></div><div><strong>7</strong><span>PDF imprimables</span></div></div>
  <div class="fiches-grid">${PROGRAMMES.map(ficheCard).join('')}</div>`;
  return layout({path:'/fiches/', title:'Fiches de révision Galops 1 à 7 — Quizz Galop', description:'Fiches structurées pour réviser les programmes des Galops 1 à 7 : connaissances, soins, pratique à pied et à cheval.', body, crumbs:[{nom:'Accueil',href:'/'},{nom:'Fiches',href:'/fiches/'}], bodyClass:'page-fiches-reference'});
}

function pageFiche(p) {
  const niveau = NIVEAUX.find((n) => n.n === p.n);
  const detail = FICHES_DETAILLEES.find((fiche) => fiche.n === p.n);
  if (!detail) throw new Error(`Fiche détaillée manquante pour le Galop ${p.n}`);
  const axes = p.axes.map((a, i) => `<section class="axe-card"><span class="axe-index">0${i + 1}</span><h2>${a.titre}</h2><ul>${a.items.map((x) => `<li>${x}</li>`).join('')}</ul></section>`).join('');
  const illustrations = Object.values(detail.illustrations).map((image, i) => {
    const reperes = (image.reperes || []).map((repere) => `<li><b>${repere.n}</b><span>${repere.label}</span></li>`).join('');
    return `<figure class="fiche-planche"><img src="${image.src}" alt="${image.alt}" width="1536" height="1024" loading="${i ? 'lazy' : 'eager'}"><figcaption><span>PLANCHE 0${i + 1}</span><p>${image.legende}</p>${reperes ? `<ol class="fiche-reperes" aria-label="Légende des repères">${reperes}</ol>` : ''}</figcaption></figure>`;
  }).join('');
  const chapitres = detail.sections.map((section, i) => `<article class="fiche-chapitre"><span>0${i + 1}</span><div><h3>${section.titre}</h3><p>${section.texte}</p><ul>${section.points.map((point) => `<li>${point}</li>`).join('')}</ul></div></article>`).join('');
  const checklist = detail.checklist.map((item) => `<li><span aria-hidden="true">✓</span>${item}</li>`).join('');
  const erreurs = detail.erreurs.map((item) => `<article><span>À CORRIGER</span><h3>${item.erreur}</h3><p><strong>Le bon réflexe :</strong> ${item.correction}</p></article>`).join('');
  const lexique = detail.lexique.map((item) => `<div><dt>${item.terme}</dt><dd>${item.definition}</dd></div>`).join('');
  const quizzes = niveau.categories.flatMap((c) => c.quizzes.slice(0, 2).map((q) => quizCardHtml(niveau, c, q))).join('');
  const guidesFiche = guidesPour(p.n, `${detail.titre} ${detail.intro}`, 3);
  const suivant = p.n < 7 ? `<a class="btn-secondaire" href="/fiches/galop-${p.n + 1}/">Fiche Galop ${p.n + 1} →</a>` : '';
  const pdf = `/assets/pdf/fiche-revision-galop-${p.n}.pdf`;
  const telechargement = `<a class="btn-secondaire fiche-download" href="${pdf}" download>Télécharger le PDF ↓</a>`;
  const contenu = `<div class="fiche-sommaire"><strong>Sur cette fiche</strong><a href="#programme">Programme</a><a href="#planches">Planches</a><a href="#cours">Cours</a><a href="#checklist">Checklist</a><a href="#pieges">Erreurs</a><a href="#lexique">Lexique</a><a href="#entrainement">Quiz</a></div>
  <div id="programme" class="axes-grid">${axes}</div>
  <section id="planches" class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">COMPRENDRE EN IMAGE</p><h2>Deux planches pour mieux mémoriser</h2></div><div class="fiche-planches">${illustrations}</div></section>
  <section id="cours" class="fiche-section fiche-cours"><div class="fiche-section-heading"><p class="eyebrow">COURS STRUCTURÉ</p><h2>${detail.titre}</h2></div>${chapitres}</section>
  <section id="essentiels" class="memo-panel"><p class="eyebrow">LES 3 ESSENTIELS</p><h2>À savoir expliquer simplement</h2><ol>${p.essentiels.map((x) => `<li>${x}</li>`).join('')}</ol></section>
  <section id="checklist" class="fiche-section fiche-checklist"><div class="fiche-section-heading"><p class="eyebrow">AVANT L’EXAMEN</p><h2>Ma checklist Galop ${p.n}</h2></div><ul>${checklist}</ul></section>
  <section id="pieges" class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">AUTO-CORRECTION</p><h2>Les erreurs fréquentes</h2></div><div class="fiche-erreurs">${erreurs}</div></section>
  <section id="lexique" class="fiche-section fiche-lexique"><div class="fiche-section-heading"><p class="eyebrow">MOTS À MAÎTRISER</p><h2>Mini-lexique</h2></div><dl>${lexique}</dl></section>
  ${relatedGuidesHtml(guidesFiche, `APPROFONDIR · GALOP ${p.n}`, `Guides illustrés complémentaires au Galop ${p.n}`)}
  <div class="source-officielle fiche-source"><span>À utiliser avec ton enseignant</span><p>Cette synthèse aide à réviser la théorie. Elle ne remplace ni la pratique encadrée, ni les critères d’évaluation de ton club, ni le document fédéral de référence.</p></div>
  <section id="entrainement" class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">PASSER À L’ACTION</p><h2>Vérifie tes acquis</h2></div>${quizCarouselHtml(quizzes, `Quiz associés à la fiche Galop ${p.n}`)}</section>
  <div class="fiche-nav"><a class="btn-primaire" href="/galop-${p.n}/">Tous les quiz Galop ${p.n}</a><a class="btn-secondaire" href="/examen/?galop=${p.n}">Examen blanc Galop ${p.n}</a>${suivant}</div>`;
  const body = `<div class="fiche-hero fiche-hero-${p.n}"><img src="/assets/badge-galop-${p.n}.webp" alt="Badge Galop ${p.n}" width="640" height="800"><div><p class="eyebrow">FICHE DE RÉVISION · NIVEAU ${p.n}</p><h1>Fiche de révision Galop ${p.n}</h1><p class="lede">${detail.intro}</p><div class="ornement-line"><i></i><b>✦</b><i></i></div><div class="fiche-hero-actions"><a class="btn-primaire" href="#programme">Lire la fiche</a>${telechargement}</div></div></div>
  ${pubContenu('fiche-haut')}
  ${contenu}`;
  return layout({
    path:`/fiches/galop-${p.n}/`,
    title:`Fiche Galop ${p.n} PDF à imprimer & cours — Quizz Galop`,
    description:`Fiche de révision Galop ${p.n} gratuite en ligne et PDF à imprimer : programme, planches illustrées, cours complet, erreurs fréquentes, lexique et quiz corrigés.`,
    body,
    crumbs:[{nom:'Accueil',href:'/'},{nom:'Fiches',href:'/fiches/'},{nom:`Galop ${p.n}`,href:`/fiches/galop-${p.n}/`}],
    bodyClass:`page-fiche-reference level-${p.n}`,
    jsonLd:[{
      '@context':'https://schema.org',
      '@type':'LearningResource',
      name:`Fiche de révision Galop ${p.n}`,
      description:detail.intro,
      educationalLevel:`Galop ${p.n}`,
      inLanguage:'fr',
      isAccessibleForFree:true,
      dateModified:DATE_MAJ,
      learningResourceType:'Fiche de révision',
      url:url(`/fiches/galop-${p.n}/`),
      provider:{'@type':'Organization',name:SITE.nom,url:`${SITE.origin}/`}
    }]
  });
}

/* ================= CONSEILS ================= */
function pageConseils() {
  const cards = CONSEILS.map((a, i) => `<a class="conseil-card" href="/conseils/${a.slug}/"><b>0${i + 1}</b><span>${a.niveaux}</span><h2>${a.titre}</h2><p>${a.intro}</p><em>Lire le conseil <i>→</i></em></a>`).join('');
  const body = `<section class="editorial-hero editorial-hero-conseils"><img src="/assets/icon-medal.svg" alt="" width="96" height="96"><div><p class="eyebrow">MÉTHODE & MÉMORISATION</p><h1>Conseils pour progresser à cheval</h1><p class="lede">Des guides pratiques et concrets pour planifier tes révisions de Galop, éviter les erreurs classiques, observer ton cheval et aborder ton examen sereinement.</p></div></section><div class="conseils-grid">${cards}</div>
  ${relatedGuidesHtml(GUIDES.slice(0, 3), 'OUTILS & SCHÉMAS', 'Complète ta méthode avec nos guides illustrés')}`;
  return layout({path:'/conseils/',title:'Conseils équitation et préparation des Galops — Quizz Galop',description:'Conseils pratiques et méthodes de révision pour préparer tes Galops 1 à 7 : planning, sécurité avant de monter, langage du cheval et détente autonome.',body,crumbs:[{nom:'Accueil',href:'/'},{nom:'Conseils',href:'/conseils/'}],bodyClass:'page-conseils-reference'});
}

function pageConseil(a) {
  const sections = a.sections.map(([titre, texte], i) => `<section class="article-section"><span>0${i + 1}</span><div><h2>${titre}</h2><p>${texte}</p></div></section>`).join('');
  const points = (a.points || []).length
    ? `<div class="callout"><strong>À retenir en pratique</strong><ul>${a.points.map((pt) => `<li>${pt}</li>`).join('')}</ul></div>`
    : `<div class="callout"><strong>À retenir</strong><p>Une notion devient solide quand tu peux l’expliquer avec tes mots et la reconnaître dans une situation réelle au club.</p></div>`;
  const guidesLies = (a.guideSlugs || []).map((s) => GUIDES.find((g) => g.slug === s)).filter(Boolean);
  const idxConseil = CONSEILS.findIndex((c) => c.slug === a.slug);
  const autresConseils = [1, 2].map((off) => CONSEILS[(idxConseil + off) % CONSEILS.length]);
  const ressourcesLiees = `<section class="related-strip"><p class="eyebrow">POURSUIVRE TA PRÉPARATION</p><h2>Ressources et conseils associés</h2><div class="related-cards">
    ${guidesLies.map((g) => `<a class="related-card" href="/guides/${g.slug}/"><span>GUIDE · ${g.niveauxLabel}</span><strong>${g.h1.split(' : ')[0]}</strong><p>${g.intro.slice(0, 100).replace(/\s+\S*$/, '')}…</p><em>Ouvrir le guide →</em></a>`).join('')}
    ${autresConseils.map((c) => `<a class="related-card" href="/conseils/${c.slug}/"><span>CONSEIL · ${c.niveaux}</span><strong>${c.titre}</strong><p>${c.intro.slice(0, 100).replace(/\s+\S*$/, '')}…</p><em>Lire l’article →</em></a>`).join('')}
  </div></section>`;
  const body = `<article class="article"><p class="eyebrow">CONSEIL · ${a.niveaux.toUpperCase()}</p><h1>${a.titre}</h1><p class="lede">${a.intro}</p>${sections}${points}<div class="fiche-nav"><a class="btn-primaire" href="/examen/">Passer un examen blanc</a><a class="btn-secondaire" href="/fiches/">Fiches PDF (Galops 1 à 7)</a><a class="btn-secondaire" href="/progression/">Mon diagnostic</a></div>${ressourcesLiees}</article>`;
  return layout({
    path:`/conseils/${a.slug}/`,
    title:titreCourt(`${a.titre} — Quizz Galop`),
    description:a.description || a.intro,
    body,
    crumbs:[{nom:'Accueil',href:'/'},{nom:'Conseils',href:'/conseils/'},{nom:a.titre,href:`/conseils/${a.slug}/`}],
    bodyClass:'page-article-reference',
    jsonLd:[{
      '@context':'https://schema.org',
      '@type':'Article',
      headline:a.titre,
      description:a.description || a.intro,
      inLanguage:'fr',
      dateModified:DATE_MAJ,
      author:{'@type':'Organization',name:SITE.nom,url:`${SITE.origin}/`},
      publisher:{'@type':'Organization',name:SITE.nom,url:`${SITE.origin}/`},
      mainEntityOfPage:url(`/conseils/${a.slug}/`)
    }]
  });
}

/* ================= PROGRESSION LOCALE ================= */
function pageProgression() {
  const catalogue = NIVEAUX.flatMap((n) => n.categories.flatMap((c) => c.quizzes.map((q) => ({id:`g${n.n}-${q.slug}`,niveau:n.n,titre:q.titre,total:q.questions.length,url:`/galop-${n.n}/${c.slug}/${q.slug}/`}))));
  const body = `<section class="editorial-hero editorial-hero-progress"><img src="/assets/icon-medal.svg" alt="" width="96" height="96"><div><p class="eyebrow">TABLEAU DE BORD</p><h1>Ma progression Galops 1 à 7</h1><p class="lede">Ton historique reste uniquement dans ce navigateur, sans création de compte. Nous transformons tes scores en prochaines étapes concrètes pour cibler tes révisions.</p></div></section>
  <div class="progression-resume" id="progression-resume"><div class="skeleton-line"></div></div>
  <div id="progression-niveaux" class="progression-grid"></div>
  <div class="diagnostic" id="diagnostic"></div>
  <div class="progression-actions"><a class="btn-primaire" href="/examen/">Lancer un examen chronométré</a><button class="btn-texte" id="effacer-progression" type="button">Effacer mes résultats</button></div>
  <section class="progression-editorial">
    <p class="eyebrow">COMMENT UTILISER TON DIAGNOSTIC</p>
    <h2>Repérer tes points faibles avant le passage en club</h2>
    <p>Chaque fois que tu termines l’un des ${TOTAL_QUIZZES} quiz du site (${TOTAL_QUESTIONS} questions corrigées au total), ton meilleur score et ton nombre de tentatives sont enregistrés localement sur cet appareil. Le diagnostic repère en priorité les thèmes encore sous 75 % afin que tu ne perdes pas de temps à refaire ce que tu maîtrises déjà.</p>
    <div class="examen-editorial-grid">
      <article><h3>1. Consolider sous 75 %</h3><p>Quand un thème bloque, ouvre d’abord la fiche illustrée ou le guide correspondant avant de rejouer le quiz le lendemain.</p></article>
      <article><h3>2. Valider à l’examen blanc</h3><p>Dès que ton niveau dépasse 80 % de réussite moyenne, passe deux examens blancs chronométrés de suite pour tester tes réflexes en mélangeant les thèmes.</p></article>
      <article><h3>3. Relier à la pratique</h3><p>Utilise ces résultats comme repère personnel : seul ton enseignant et ton club évaluent la validation officielle de ton Galop.</p></article>
    </div>
    <div class="examen-pdf-links">
      <a href="/fiches/">Toutes les fiches PDF</a>
      <a href="/guides/">Guides &amp; schémas interactifs</a>
      <a href="/conseils/reviser-apres-erreur/">Méthode : réviser après une erreur</a>
    </div>
  </section>
  <script>(function(){
    var catalogue=${JSON.stringify(catalogue).replace(/</g,'\\u003c')};
    var chevaux=${JSON.stringify(PICTOGRAMMES_CHEVAUX)};
    function medaillon(n){var cheval=chevaux[(n-1)%chevaux.length];return '<div class="progression-medallion" aria-hidden="true"><img src="/assets/laurier-medaillon.svg" alt="" width="120" height="120"><span class="progression-horse" style="--horse:url('+cheval+')"></span><b>'+n+'</b></div>'}
    var key='quizzgalop-progression-v2', hist={}; try{hist=JSON.parse(localStorage.getItem(key)||'{}')}catch(e){}
    var faits=Object.keys(hist).length, tentatives=Object.values(hist).reduce(function(s,x){return s+(x.attempts||0)},0);
    var bests=Object.values(hist).filter(function(x){return x.total}).map(function(x){return 100*x.best/x.total});
    var moyenne=bests.length?Math.round(bests.reduce(function(a,b){return a+b},0)/bests.length):0;
    document.getElementById('progression-resume').innerHTML='<div><strong>'+faits+'</strong><span>quiz commencés</span></div><div><strong>'+tentatives+'</strong><span>tentatives</span></div><div><strong>'+moyenne+' %</strong><span>meilleure moyenne</span></div>';
    document.getElementById('progression-niveaux').innerHTML=[1,2,3,4,5,6,7].map(function(n){var liste=catalogue.filter(function(q){return q.niveau===n}), termines=liste.filter(function(q){return hist[q.id]}), pct=Math.round(100*termines.length/liste.length);return '<a href="/galop-'+n+'/" class="progression-card progression-g'+n+'">'+medaillon(n)+'<div class="progression-card-copy"><span>Galop '+n+'</span><strong>'+termines.length+' / '+liste.length+' quiz</strong><div class="progression-bar"><i style="width:'+pct+'%"></i></div><small>'+pct+' % du parcours</small></div></a>'}).join('');
    var cible=catalogue.filter(function(q){return !hist[q.id]}).sort(function(a,b){return a.niveau-b.niveau})[0];
    var faible=catalogue.filter(function(q){return hist[q.id]}).sort(function(a,b){return (hist[a.id].best/a.total)-(hist[b.id].best/b.total)})[0];
    var reco=faible&&hist[faible.id].best/faible.total<.75?faible:cible;
    document.getElementById('diagnostic').innerHTML=reco?'<div><span>PROCHAINE ÉTAPE CONSEILLÉE</span><h2>'+reco.titre+'</h2><p>'+(hist[reco.id]?'Consolide ce thème : ton meilleur score est de '+hist[reco.id].best+' / '+reco.total+'.':'Découvre ce thème pour faire avancer ton parcours Galop '+reco.niveau+'.')+'</p></div><a class="btn-primaire" href="'+reco.url+'">Commencer →</a>':'<div><span>PARCOURS TERMINÉ</span><h2>Bravo, tous les quiz ont été essayés.</h2><p>Passe en mode examen pour mélanger les thèmes.</p></div>';
    document.getElementById('effacer-progression').onclick=function(){if(confirm('Effacer tous les scores enregistrés sur cet appareil ?')){localStorage.removeItem(key);location.reload()}};
  })();</script>`;
  return layout({path:'/progression/',title:'Ma progression Galops 1 à 7 — Quizz Galop',description:'Suis gratuitement ta progression aux Galops 1 à 7 sans inscription : scores par niveau, thèmes à retravailler et recommandation du prochain quiz.',body,crumbs:[{nom:'Accueil',href:'/'},{nom:'Progression',href:'/progression/'}],bodyClass:'page-progression-reference'});
}

/* ================= EXAMEN BLANC ================= */
function pageExamenBlanc() {
  const banque = NIVEAUX.map((n) => ({n:n.n,questions:n.categories.flatMap((c) => c.quizzes.flatMap((q) => q.questions.map((x) => ({...x,theme:q.titre}))))}));
  const pdfLinks = PROGRAMMES.map((p) => `<a href="/assets/pdf/fiche-revision-galop-${p.n}.pdf" download>Fiche Galop ${p.n} (PDF) ↓</a>`).join('');
  const body = `<div class="examen-hero"><img class="exam-emblem" src="/assets/logo-embleme.svg" alt="" width="120" height="120"><div><p class="eyebrow">CONDITIONS D’EXAMEN · GALOPS 1 À 7</p><h1>Examen blanc Galop chronométré</h1><p class="lede">20 questions tirées au sort dans ton niveau, un chrono visible et un bilan immédiat des thèmes à retravailler, sans inscription.</p></div><div class="examen-horloge" aria-hidden="true"><span>20</span><small>questions</small><i>⏱</i></div></div><div id="exam-app" class="exam-app"></div>
  <section class="examen-editorial">
    <p class="eyebrow">ENTRAÎNEMENT & RÉVISION IMPRIMABLE</p>
    <h2>Comment tirer le meilleur parti de l’examen blanc ?</h2>
    <p>Contrairement aux quiz thématiques qui corrigent chaque question immédiatement, l’examen blanc mélange l’ensemble des thèmes de ton niveau (connaissance du cheval, soins, matériel, locomotion, sécurité et pratique) afin de reproduire un véritable test de contrôle théorique.</p>
    <div class="examen-editorial-grid">
      <article><h3>Tirage aléatoire à chaque essai</h3><p>Chaque nouvelle série pioche 20 questions différentes dans notre banque de ${TOTAL_QUESTIONS} questions corrigées, ce qui permet de t’entraîner plusieurs fois sans retrouver le même ordre.</p></article>
      <article><h3>Bilan par thème prioritaire</h3><p>À la fin de l’épreuve, le bilan identifie tes trois thèmes les plus fragiles avec un lien direct vers la fiche de révision correspondante et l’option d’imprimer ton résultat.</p></article>
      <article><h3>Rappel sur le passage en club</h3><p>Le format exact de l’évaluation (questions orales, questionnaire écrit ou mise en situation) dépend de ton centre équestre et de ton enseignant : cet outil sert d’entraînement complémentaire indépendant.</p></article>
    </div>
    <h3>Besoin d’un support papier à imprimer ?</h3>
    <p>Télécharge directement nos sept fiches de révision illustrées au format PDF prêt à imprimer, avec planches légendées, checklists et lexiques :</p>
    <div class="examen-pdf-links">${pdfLinks}</div>
  </section>
  <script>(function(){var app=document.getElementById('exam-app'), banque=${JSON.stringify(banque).replace(/</g,'\\u003c')};
  app.innerHTML='<div class="exam-start"><h2>Quel niveau prépares-tu ?</h2><div class="exam-levels">'+banque.map(function(x){return '<button type="button" data-n="'+x.n+'">Galop '+x.n+'</button>'}).join('')+'</div><p>Le chrono démarre à la première question. Ton bilan affichera les thèmes à retravailler et la correction complète.</p></div>';
  app.addEventListener('click',function(e){var b=e.target.closest('[data-n]');if(!b)return;demarrer(+b.dataset.n)});
  function melanger(a){return a.slice().sort(function(){return Math.random()-.5})}
  function formater(ms){var s=Math.floor(ms/1000),m=Math.floor(s/60);return String(m).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
  function echapper(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function demarrer(n){var entree=banque.find(function(x){return x.n===n});if(!entree)return;var qs=melanger(entree.questions).slice(0,20),i=0,rep=[],debut=Date.now(),timer=setInterval(tick,250);function tick(){var t=document.getElementById('exam-chrono');if(t)t.textContent=formater(Date.now()-debut)}function render(){var q=qs[i],pct=Math.round(100*(i+1)/qs.length);app.innerHTML='<div class="exam-head"><span>Galop '+n+'</span><time id="exam-chrono">'+formater(Date.now()-debut)+'</time><strong>'+(i+1)+' / '+qs.length+'</strong></div><div class="quiz-barre" role="progressbar" aria-label="Progression de l’examen" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div><div class="quiz-question" role="group" aria-labelledby="exam-enonce"><h2 class="enonce" id="exam-enonce" tabindex="-1">'+echapper(q.q)+'</h2>'+(q.image?'<figure class="quiz-visuel"><img src="'+echapper(q.image)+'" alt="'+echapper(q.imageAlt||'')+'" width="1536" height="1024" decoding="async"></figure>':'')+'<div class="quiz-options" role="group" aria-labelledby="exam-enonce">'+q.options.map(function(o,k){return '<button class="quiz-option" type="button" data-r="'+k+'">'+echapper(o)+'</button>'}).join('')+'</div></div>';var titre=document.getElementById('exam-enonce');if(titre)titre.focus();app.querySelectorAll('[data-r]').forEach(function(x){x.onclick=function(){rep.push(+x.dataset.r);i++;i<qs.length?render():resultat()}})}function resultat(){clearInterval(timer);var duree=formater(Date.now()-debut),score=qs.reduce(function(s,q,k){return s+(q.bonne===rep[k]?1:0)},0),themes={};qs.forEach(function(q,k){themes[q.theme]=themes[q.theme]||[0,0];themes[q.theme][1]++;if(q.bonne===rep[k])themes[q.theme][0]++});var faibles=Object.entries(themes).sort(function(a,b){return a[1][0]/a[1][1]-b[1][0]/b[1][1]}).slice(0,3);var erreursHtml=qs.map(function(q,k){if(q.bonne===rep[k])return '';return '<li><strong>'+echapper(q.q)+'</strong><br><span class="quiz-corrige-rep">Bonne réponse : '+echapper(q.options[q.bonne])+'</span> — '+echapper(q.explication||'')+'</li>'}).filter(Boolean).join('');app.innerHTML='<div class="exam-result" role="status" aria-live="polite" tabindex="-1"><span>EXAMEN BLANC GALOP '+n+' · '+duree+'</span><strong>'+score+' / '+qs.length+'</strong><h2>'+(score/qs.length>=.75?'Bon niveau général':'Continue à consolider')+'</h2><p>Thèmes prioritaires :</p><ul>'+faibles.map(function(x){return '<li><b>'+echapper(x[0])+'</b><span>'+x[1][0]+' / '+x[1][1]+'</span></li>'}).join('')+'</ul>'+(erreursHtml?'<details class="quiz-corriges-memo" open><summary>Voir la correction de tes erreurs</summary><ol class="quiz-corriges-list">'+erreursHtml+'</ol></details>':'')+'<div class="fiche-nav"><button class="btn-primaire" id="again" type="button">Nouvel examen</button><button class="btn-secondaire" id="exam-print" type="button">Imprimer mon bilan</button><a class="btn-secondaire" href="/fiches/galop-'+n+'/">Revoir la fiche Galop '+n+'</a></div></div>';app.querySelector('.exam-result').focus();document.getElementById('again').onclick=function(){demarrer(n)};var pb=document.getElementById('exam-print');if(pb)pb.onclick=function(){window.print()}}render()}
  try{var p=new URLSearchParams(location.search).get('galop');var gn=parseInt(p||'',10);if(gn>=1&&gn<=7)demarrer(gn)}catch(e){}
  })();</script>`;
  return layout({
    path:'/examen/',
    title:'Examen blanc Galop 1 à 7 : test chronométré — Quizz Galop',
    description:'Simule un examen théorique Galop 1 à 7 gratuit : 20 questions tirées au sort, chrono, correction des erreurs, bilan par thème et fiches PDF à imprimer.',
    body,
    crumbs:[{nom:'Accueil',href:'/'},{nom:'Examen blanc',href:'/examen/'}],
    bodyClass:'page-examen-reference',
    jsonLd:[{
      '@context':'https://schema.org',
      '@type':'Quiz',
      name:'Examen blanc chronométré Galops 1 à 7',
      description:'Simulation d’examen théorique d’équitation de 20 questions mélangées par niveau (Galop 1 à Galop 7) avec chronomètre et correction.',
      educationalLevel:'Galops 1 à 7',
      inLanguage:'fr',
      isAccessibleForFree:true,
      numberOfQuestions:20,
      provider:{'@type':'Organization',name:SITE.nom,url:`${SITE.origin}/`}
    }]
  });
}

/* ================= GUIDES THÉMATIQUES ILLUSTRÉS ================= */
function pageGuides() {
  const cards = GUIDES.map((g, i) => `<a class="guide-card" href="/guides/${g.slug}/">
    <div class="guide-card-meta"><span>${String(i + 1).padStart(2, '0')} · ${g.categorie}</span><span>${g.niveauxLabel}</span></div>
    <h2>${g.h1.split(' : ')[0]}</h2>
    <p>${g.intro}</p>
    <em>Ouvrir le guide et son outil →</em>
  </a>`).join('');
  const body = `<section class="editorial-hero"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><div><p class="eyebrow">SCHÉMAS & OUTILS INTERACTIFS</p><h1>Guides thématiques Galops 1 à 7</h1><p class="lede">Dix guides complets, schémas interactifs et tableaux de référence pour réviser en profondeur les grands chapitres de la théorie équestre : manège, anatomie, robes, matériel, allures, sabot, mors et santé.</p></div></section>
  <div class="fiches-resume" aria-label="Aperçu des guides"><div><strong>${GUIDES.length}</strong><span>guides piliers</span></div><div><strong>8</strong><span>outils &amp; filtres</span></div><div><strong>100 %</strong><span>gratuit &amp; imprimable</span></div></div>
  <div class="guides-grid">${cards}</div>
  <div class="fiche-nav" style="margin-top:32px"><a class="btn-primaire" href="/fiches/">Voir les 7 fiches PDF par Galop</a><a class="btn-secondaire" href="/examen/">Passer un examen blanc</a></div>`;
  return layout({
    path: '/guides/',
    title: 'Guides illustrés équitation Galops 1 à 7 — Quizz Galop',
    description: 'Dix guides gratuits avec schémas et outils interactifs pour les Galops 1 à 7 : manège, anatomie, robes, selle, filet, allures, sabot, mors et plantes toxiques.',
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Guides', href: '/guides/' }],
    bodyClass: 'page-guides-reference'
  });
}

function pageGuide(g) {
  const planchesHtml = (g.planches || []).length
    ? `<section class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">PLANCHES ILLUSTRÉES</p><h2>Schémas à mémoriser</h2></div><div class="fiche-planches">${g.planches.map((pl, idx) => `<figure class="fiche-planche"><img src="${pl.src}" alt="${echapperHtml(pl.alt)}" width="1536" height="1024" loading="${idx ? 'lazy' : 'eager'}"><figcaption><span>PLANCHE 0${idx + 1}</span><p>${pl.legende}</p>${pl.reperes?.length ? `<ol class="fiche-reperes">${pl.reperes.map((r, ri) => `<li><b>${ri + 1}</b><span>${r}</span></li>`).join('')}</ol>` : ''}</figcaption></figure>`).join('')}</div></section>`
    : '';
  const outilHtml = g.outil ? renduOutilGuide(g.outil) : '';
  const tableauHtml = g.tableau
    ? `<section class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">TABLEAU DE SYNTHÈSE</p><h2>${g.tableau.titre}</h2></div><div class="guide-table-wrap"><table class="guide-table"><thead><tr>${g.tableau.colonnes.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${g.tableau.lignes.map((row) => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>`
    : '';
  const chapitres = g.sections.map((s, i) => `<article class="fiche-chapitre"><span>0${i + 1}</span><div><h2>${s.titre}</h2><p>${s.texte}</p><ul>${s.points.map((pt) => `<li>${pt}</li>`).join('')}</ul></div></article>`).join('');
  const erreurs = g.erreurs.map((e) => `<article><span>PIÈGE FRÉQUENT</span><h3>${e.erreur}</h3><p><strong>Le bon réflexe :</strong> ${e.correction}</p></article>`).join('');
  const faq = `<section class="niveau-faq"><p class="eyebrow">QUESTIONS FRÉQUENTES</p><h2>Questions clés sur ce thème</h2><div class="faq">${g.faq.map((f) => `<details><summary>${f.q}</summary><p>${f.r}</p></details>`).join('')}</div></section>`;

  // Résoudre les cartes de quiz associées depuis NIVEAUX
  const quizCards = [];
  for (const qUrl of (g.quizUrls || [])) {
    for (const n of NIVEAUX) {
      for (const c of n.categories) {
        const found = c.quizzes.find((q) => `/galop-${n.n}/${c.slug}/${q.slug}/` === qUrl);
        if (found) quizCards.push(quizCardHtml(n, c, found));
      }
    }
  }
  const blocQuiz = quizCards.length
    ? `<section class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">TESTE TES CONNAISSANCES</p><h2>Quiz corrigés sur ce thème</h2></div>${quizCarouselHtml(quizCards.join(''), `Quiz liés à ${g.h1}`)}</section>`
    : '';

  const fichesLiens = g.niveaux.map((nv) => `<a class="btn-secondaire" href="/fiches/galop-${nv}/">Fiche Galop ${nv} (PDF)</a>`).join('');
  const guidesConnexes = (g.relatedGuides || []).map((slug) => GUIDES.find((x) => x.slug === slug)).filter(Boolean);

  const printScript = `<script>document.querySelectorAll('[data-print-guide]').forEach(function(b){b.addEventListener('click',function(){window.print();});});</script>`;

  const body = `<article class="guide-article">
  <section class="editorial-hero"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><div><p class="eyebrow">${g.eyebrow}</p><h1>${g.h1}</h1><p class="lede">${g.intro}</p></div></section>
  <section class="guide-quick-answer"><p class="eyebrow">RÉPONSE IMMÉDIATE</p><h2>${g.reponseRapide.titre}</h2><ul>${g.reponseRapide.points.map((pt) => `<li>${pt}</li>`).join('')}</ul></section>
  ${outilHtml}
  ${planchesHtml}
  ${tableauHtml}
  ${pubContenu('guide-milieu')}
  <section class="fiche-section fiche-cours"><div class="fiche-section-heading"><p class="eyebrow">EXPLICATIONS DÉTAILLÉES</p><h2>Comprendre et retenir durablement</h2></div>${chapitres}</section>
  <section class="fiche-section"><div class="fiche-section-heading"><p class="eyebrow">AUTO-CORRECTION</p><h2>Erreurs fréquentes à éviter</h2></div><div class="fiche-erreurs">${erreurs}</div></section>
  ${blocQuiz}
  ${faq}
  ${relatedGuidesHtml(guidesConnexes, 'CONTINUER L’EXPLORATION', 'Autres guides thématiques recommandés')}
  <div class="source-officielle fiche-source"><span>Repère pédagogique</span><p>Ce guide indépendant synthétise les notions couramment travaillées en club pour préparer les Galops. Vérifie toujours les attentes spécifiques de ton enseignant et du programme officiel.</p></div>
  <div class="fiche-nav"><a class="btn-primaire" href="/examen/?galop=${g.niveaux[0]}">Examen blanc Galop ${g.niveaux[0]}</a>${fichesLiens}</div>
  </article>${printScript}`;

  return layout({
    path: `/guides/${g.slug}/`,
    title: titreCourt(`${g.title} — Quizz Galop`, 'Quizz Galop'),
    description: g.description,
    body,
    crumbs: [
      { nom: 'Accueil', href: '/' },
      { nom: 'Guides', href: '/guides/' },
      { nom: g.h1.split(' : ')[0], href: `/guides/${g.slug}/` }
    ],
    bodyClass: 'page-guide-reference',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: g.h1,
        description: g.description,
        inLanguage: 'fr',
        dateModified: DATE_MAJ,
        author: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/` },
        publisher: { '@type': 'Organization', name: SITE.nom, url: `${SITE.origin}/` },
        mainEntityOfPage: url(`/guides/${g.slug}/`)
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: g.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.r }
        }))
      }
    ]
  });
}

/* ================= À PROPOS & DÉMARCHE ÉDITORIALE ================= */
function pageAPropos() {
  const body = `<article class="legal-document"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><p class="eyebrow">TRANSPARENCE & MÉTHODE</p>
<h1>À propos de Quizz Galop</h1>
<p class="lede">Quizz Galop est une plateforme indépendante et gratuite dédiée à la révision de la théorie équestre des Galops 1 à 7 : ${TOTAL_QUIZZES} quiz corrigés (${TOTAL_QUESTIONS} questions), 7 fiches illustrées téléchargeables en PDF, ${GUIDES.length} guides interactifs et un examen blanc chronométré.</p>

<h2>Notre démarche éditoriale</h2>
<p>Chaque fiche, quiz et guide est rédigé comme une reformulation pédagogique originale structurée autour des grands axes publics du programme fédéral des Galops Cavalier 1 à 7 (connaissance du cheval, soins, matériel, travail à pied et pratique montée). L’objectif est d’aider les cavaliers à comprendre le « pourquoi » derrière chaque règle, plutôt que de réciter des définitions sans lien avec le cheval.</p>
<p>Nos contenus sont vérifiés pour leur cohérence pédagogique, leur clarté et leur sécurité : aucune affirmation administrative figée (âge minimum, barème d’examen ou modalités de passage) n’est présentée comme une règle officielle, car celles-ci relèvent exclusivement de la Fédération Française d’Équitation et de votre club.</p>

<h2>Indépendance vis-à-vis de la FFE</h2>
<p>Quizz Galop est un projet indépendant, non affilié à la Fédération Française d’Équitation (FFE). Le site complète les cours en centre équestre et les manuels officiels, mais ne remplace jamais l’enseignement pratique encadré par un moniteur diplômé.</p>

<h2>Gratuité, vie privée et financement</h2>
<p>L’ensemble des quiz, guides, examens blancs et fiches PDF est accessible librement, sans inscription et sans abonnement. Votre progression est enregistrée uniquement sur votre propre appareil via le navigateur (<code>localStorage</code>). Le fonctionnement du site est financé de façon sobre par la publicité (Google AdSense), avec gestion transparente du consentement.</p>

<div class="fiche-nav"><a class="btn-primaire" href="/quiz/">Explorer les quiz</a><a class="btn-secondaire" href="/fiches/">Voir les fiches PDF</a><a class="btn-secondaire" href="/guides/">Découvrir les guides</a></div>
</article>`;
  return layout({
    path: '/a-propos/',
    title: 'À propos et démarche éditoriale — Quizz Galop',
    description: 'Découvre la mission, la méthode pédagogique, l’indépendance vis-à-vis de la FFE et le modèle 100 % gratuit de Quizz Galop pour réviser les Galops 1 à 7.',
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'À propos', href: '/a-propos/' }],
    bodyClass: 'page-legal-reference'
  });
}

/* ================= Pages légales minimales ================= */
function pageMentionsLegales() {
  const body = `<article class="legal-document"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><p class="eyebrow">INFORMATIONS LÉGALES</p>
<h1>Mentions légales</h1>
<p class="lede">Quizz Galop est un site gratuit, financé par la publicité. Aucun contenu n’est payant
et aucun paiement n’est encaissé sur ce site.</p>

<p>Site édité à titre non professionnel, conformément à l’article 6-III-2 de la loi n° 2004-575 du
21 juin 2004 pour la confiance dans l’économie numérique (LCEN), qui permet à un éditeur non
professionnel de conserver l’anonymat vis-à-vis du public.</p>

<p>Hébergement : Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.</p>

<h2>Contenu</h2>
<p>Ce site propose des quiz de révision pour les examens de Galop. Il est indépendant et n’est affilié à
aucune fédération équestre. Le contenu de révision est fourni à titre indicatif : vérifie-le toujours face
au livret officiel de ton club avant un passage d’examen.</p>

<h2>Financement</h2>
<p>L’intégralité des quiz, des fiches et des examens blancs est accessible gratuitement. Le site est
financé par l’affichage de publicités, soumis à ton consentement : si tu refuses les cookies
publicitaires, aucun cookie n’est déposé et le site fonctionne à l’identique.</p></article>`;
  return layout({
    path: '/mentions-legales/',
    title: 'Mentions légales — Quizz Galop',
    description: 'Mentions légales de Quizz Galop : régime de publication, hébergeur, financement du site et indépendance vis-à-vis de la Fédération Française d’Équitation.',
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Mentions légales', href: '/mentions-legales/' }],
    bodyClass: 'page-legal-reference'
  });
}

function pageConfidentialite() {
  const body = `<article class="legal-document"><img src="/assets/logo-embleme.svg" alt="" width="120" height="120"><p class="eyebrow">DONNÉES PERSONNELLES</p>
<h1>Confidentialité</h1>
<p class="lede">Les réponses aux quiz et ta progression restent dans ton navigateur, sur ton appareil.
Ce site ne possède aucun compte utilisateur et aucune base de données.</p>

<h2>Ce qui reste local</h2>
<p>Scores et progression sont enregistrés en <code>localStorage</code>. Ils ne quittent jamais ton
appareil et ne nous sont pas transmis. Si tu changes de navigateur ou que tu effaces les données du site,
ta progression repart de zéro.</p>

<h2>Cookies publicitaires</h2>
<p>Le site est gratuit et financé par la publicité, diffusée par <strong>Google AdSense</strong>. Pour les
visiteurs de l’Espace économique européen, du Royaume-Uni et de la Suisse, le consentement est recueilli
par le message de Google, une plateforme de gestion du consentement certifiée : tu peux
<strong>autoriser</strong>, <strong>refuser</strong> ou <strong>choisir</strong> les finalités (annonces personnalisées, mesure
d’audience publicitaire, etc.).</p>
<p>Si tu refuses, Google peut afficher des annonces non personnalisées, sans cookie publicitaire de
ciblage, et le site fonctionne à l’identique. Tu peux changer d’avis à tout moment avec le lien
« Gérer mes cookies » en pied de page.</p>
<h2>Google et ses partenaires</h2>
<p>Google et ses partenaires publicitaires peuvent utiliser des cookies pour diffuser des annonces en
fonction de tes visites sur ce site et sur d’autres sites. Pour en savoir plus et gérer tes préférences,
consulte <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">la façon dont
Google utilise les données</a> et <a href="https://adssettings.google.com" rel="noopener">les paramètres des
annonces Google</a>.</p></article>`;
  return layout({
    path: '/confidentialite/',
    title: 'Confidentialité — Quizz Galop',
    description: 'Politique de confidentialité de Quizz Galop : ce qui est mesuré, ce qui reste sur votre appareil, et le rôle des cookies publicitaires.',
    body,
    crumbs: [{ nom: 'Accueil', href: '/' }, { nom: 'Confidentialité', href: '/confidentialite/' }],
    bodyClass: 'page-legal-reference'
  });
}

/* ================= Génération ================= */
let pages = 0;
ecrire('', pageAccueil()); pages++;
ecrire('quiz', pageHubQuiz()); pages++;
ecrire('fiches', pageFiches()); pages++;
ecrire('guides', pageGuides()); pages++;
ecrire('conseils', pageConseils()); pages++;
ecrire('progression', pageProgression()); pages++;
ecrire('examen', pageExamenBlanc()); pages++;
ecrire('a-propos', pageAPropos()); pages++;
ecrire('mentions-legales', pageMentionsLegales()); pages++;
ecrire('confidentialite', pageConfidentialite()); pages++;

const urls = [
  { loc: url('/'), priority: '1.0' },
  { loc: url('/quiz/'), priority: '0.9' },
  { loc: url('/fiches/'), priority: '0.9' },
  { loc: url('/guides/'), priority: '0.9' },
  { loc: url('/conseils/'), priority: '0.7' },
  { loc: url('/progression/'), priority: '0.6' },
  { loc: url('/examen/'), priority: '0.8' },
  { loc: url('/a-propos/'), priority: '0.5' }
];

for (const g of GUIDES) {
  ecrire(`guides/${g.slug}`, pageGuide(g)); pages++;
  urls.push({ loc: url(`/guides/${g.slug}/`), priority: '0.85' });
}

for (const p of PROGRAMMES) {
  ecrire(`fiches/galop-${p.n}`, pageFiche(p)); pages++;
  urls.push({loc:url(`/fiches/galop-${p.n}/`),priority:'0.8'});
}

for (const a of CONSEILS) {
  ecrire(`conseils/${a.slug}`, pageConseil(a)); pages++;
  urls.push({loc:url(`/conseils/${a.slug}/`),priority:'0.6'});
}

for (const n of NIVEAUX) {
  ecrire(`galop-${n.n}`, pageNiveau(n)); pages++;
  urls.push({ loc: url(`/galop-${n.n}/`), priority: '0.9' });
  for (const cat of n.categories) {
    for (const quiz of n.categories.find((c) => c.slug === cat.slug).quizzes) {
      ecrire(`galop-${n.n}/${cat.slug}/${quiz.slug}`, pageQuiz(n, cat, quiz)); pages++;
      urls.push({ loc: url(`/galop-${n.n}/${cat.slug}/${quiz.slug}/`), priority: '0.7' });
    }
  }
}

/* ---------- Assets ---------- */
fs.mkdirSync(path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'assets', 'site.css'), versionnerAssets(CSS), 'utf8');

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="#fff8ed"/><rect x="1.5" y="1.5" width="61" height="61" rx="13.5" fill="none" stroke="#d2ad77" stroke-width="3"/><path d="M17 11c-6 9-8 20-6 30 2 13 10 20 21 20s19-7 21-20c2-10 0-21-6-30l-9 6c4 6 5 14 4 21-1 8-4 12-10 12s-9-4-10-12c-1-7 0-15 4-21l-9-6Z" fill="#c69652"/><circle cx="19" cy="26" r="2" fill="#fff8ed"/><circle cx="45" cy="26" r="2" fill="#fff8ed"/><path d="m32 25 2.5 5.5L40 33l-5.5 2.5L32 41l-2.5-5.5L24 33l5.5-2.5L32 25Z" fill="#fff8ed"/></svg>`;
fs.writeFileSync(path.join(OUT, 'assets', 'favicon.svg'), favicon, 'utf8');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><rect width="1200" height="630" rx="34" fill="#fbf6ee"/><rect x="12" y="12" width="1176" height="606" rx="28" fill="none" stroke="#c69652" stroke-width="2"/><path d="M565 95c-14 22-18 47-13 69 6 29 24 45 48 45s42-16 48-45c5-22 1-47-13-69l-20 13c9 14 12 33 9 48-3 18-10 26-24 26s-21-8-24-26c-3-15 0-34 9-48l-20-13Z" fill="#c69652"/><text x="600" y="350" font-size="96" text-anchor="middle" fill="#17130f" font-family="Georgia,serif" font-weight="600">Quizz Galop</text><line x1="360" y1="400" x2="530" y2="400" stroke="#c69652"/><circle cx="600" cy="400" r="6" fill="#c69652"/><line x1="670" y1="400" x2="840" y2="400" stroke="#c69652"/><text x="600" y="474" font-size="30" letter-spacing="5" text-anchor="middle" fill="#174d3b" font-family="Arial,sans-serif">GALOPS 1 À 7</text><text x="600" y="530" font-size="24" text-anchor="middle" fill="#665b50" font-family="Arial,sans-serif">Fiches, quiz et examens chronométrés</text></svg>`;
fs.writeFileSync(path.join(OUT, 'assets', 'og-quizzgalop.svg'), og, 'utf8');

/* ---------- Page 404 ----------
   Sans ce fichier, Cloudflare Pages répond à une URL inconnue en servant
   l'accueil avec un code 200. Google appelle cela un soft-404 : il indexe
   l'adresse fantôme comme un doublon de la page d'accueil. Le fichier reste
   hors sitemap et en noindex — c'est une page de service, pas de contenu. */
fs.writeFileSync(path.join(OUT, '404.html'), versionnerAssets(layout({
  path: '/404.html',
  title: 'Page introuvable — Quizz Galop',
  description: 'Cette adresse ne correspond à aucune page de Quizz Galop. Rejoignez les quiz, les fiches de révision et l’examen blanc des Galops 1 à 7.',
  robots: 'noindex,follow',
  crumbs: null,
  body: `<h1>Page introuvable</h1>
<p class="lede">Cette adresse ne correspond à aucune page du site. Voici par où reprendre.</p>
<div class="conseils-grid">
  <a class="conseil-card" href="/quiz/"><span>TOUS LES NIVEAUX</span><h2>Les quiz</h2><p>${TOTAL_QUIZZES} quiz corrigés répartis sur les Galops 1 à 7.</p><em>Commencer →</em></a>
  <a class="conseil-card" href="/fiches/"><span>RÉVISER</span><h2>Les fiches</h2><p>Le programme de chaque Galop résumé, prêt à relire avant l’examen.</p><em>Consulter →</em></a>
  <a class="conseil-card" href="/examen/"><span>SE TESTER</span><h2>L’examen blanc</h2><p>Un examen chronométré pour se mettre dans les conditions réelles.</p><em>Passer l’examen →</em></a>
  <a class="conseil-card" href="/progression/"><span>SUIVI</span><h2>Ma progression</h2><p>Le pourcentage acquis niveau par niveau, gardé sur cet appareil.</p><em>Voir →</em></a>
  <a class="conseil-card" href="/conseils/"><span>MÉTHODE</span><h2>Les conseils</h2><p>Comment réviser, gérer ses erreurs et aborder le jour de l’examen.</p><em>Lire →</em></a>
  <a class="conseil-card" href="/"><span>DÉPART</span><h2>L’accueil</h2><p>La présentation du site et le choix du niveau.</p><em>Retour →</em></a>
</div>`
})), 'utf8');

/* ---------- robots.txt + sitemap.xml ---------- */
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${url('/sitemap.xml')}\n`, 'utf8');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${DATE_MAJ}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemapXml, 'utf8');

console.log(`${pages} pages générées (${NIVEAUX.length} niveaux, fiches, ${GUIDES.length} guides illustrés, conseils, examen chronométré et à-propos).`);
