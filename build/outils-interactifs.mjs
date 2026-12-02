/**
 * Composants interactifs et schémas SVG pédagogiques pour les guides thématiques.
 * Zéro dépendance externe, compatible impression et mobile.
 */

export function renduOutilGuide(type) {
  switch (type) {
    case 'figures-manege':
      return outilFiguresManege();
    case 'lettres-manege':
      return outilLettresManege();
    case 'parties-corps-filtre':
      return outilPartiesCorps();
    case 'robes-filtre':
      return outilRobesEtBalzanes();
    case 'schemas-selle-filet':
      return outilSchemasSelleFilet();
    case 'allures-visualiseur':
      return outilAlluresVisualiseur();
    case 'plantes-constantes':
      return outilPlantesConstantes();
    case 'noeud-pansage':
      return outilNoeudPansage();
    default:
      return '';
  }
}

function outilFiguresManege() {
  const figures = [
    {
      id: 'cercle',
      nom: 'Cercle (20 m)',
      niveau: 'Galop 2',
      change: 'Non',
      resume: 'Grand cercle de 20 m tangent à la piste en A (ou en C). Tu reviens au point de départ à la même main.',
      astuce: 'Regarde le quart de cercle suivant pour éviter de transformer le cercle en carré.',
      path: 'M 150 375 A 110 110 0 1 1 149.9 375',
      start: [150, 375],
      arrow: 'M 254 275 L 260 260 L 267 275'
    },
    {
      id: 'volte',
      nom: 'Volte (10 m)',
      niveau: 'Galop 2',
      change: 'Non',
      resume: 'Petit cercle serré de 8 à 10 m de diamètre qui quitte la piste puis y revient au même point.',
      astuce: 'Conserve l’impulsion et l’incurvation ; une volte ne change jamais de main.',
      path: 'M 40 215 A 55 55 0 1 1 39.9 214.9',
      start: [40, 215],
      arrow: 'M 95 153 L 108 160 L 95 167'
    },
    {
      id: 'diagonale',
      nom: 'Diagonale (K–X–M)',
      niveau: 'Galop 2',
      change: 'Oui',
      resume: 'Ligne droite qui traverse le manège d’une lettre d’angle à la lettre opposée en passant par X.',
      astuce: 'Quitte la piste en K (après le coin), vise X puis M, et change de diagonal au trot enlevé.',
      path: 'M 40 340 L 260 90',
      start: [40, 340],
      arrow: 'M 244 97 L 260 90 L 254 107'
    },
    {
      id: 'doubler-long',
      nom: 'Doubler dans la longueur (A–C)',
      niveau: 'Galop 2',
      change: 'Selon la sortie',
      resume: 'Ligne droite suivant la ligne du milieu de A vers C (ou de C vers A) en passant par X.',
      astuce: 'Fixe la lettre C loin devant pour garder ton cheval parfaitement droit.',
      path: 'M 150 375 L 150 55',
      start: [150, 375],
      arrow: 'M 143 72 L 150 55 L 157 72'
    },
    {
      id: 'demi-volte',
      nom: 'Demi-volte',
      niveau: 'Galop 3',
      change: 'Oui',
      resume: 'Demi-cercle quittant la piste, suivi immédiatement d’une ligne oblique droite pour la retrouver en sens inverse.',
      astuce: 'Ne casse pas la courbe : le demi-cercle doit rester rond avant de redresser sur l’oblique.',
      path: 'M 40 215 A 55 55 0 0 1 150 215 L 40 340',
      start: [40, 215],
      arrow: 'M 44 323 L 40 340 L 56 333'
    },
    {
      id: 'demi-volte-renversee',
      nom: 'Demi-volte renversée',
      niveau: 'Galop 3',
      change: 'Oui',
      resume: 'Exact inverse de la demi-volte : on quitte la piste en oblique, puis on trace un demi-cercle pour revenir en sens inverse.',
      astuce: 'Prépare ton changement de pli juste avant d’entamer le demi-cercle de retour.',
      path: 'M 40 340 L 150 215 A 55 55 0 0 0 40 215',
      start: [40, 340],
      arrow: 'M 33 200 L 40 215 L 47 200'
    },
    {
      id: 'serpentine-3',
      nom: 'Serpentine (3 boucles)',
      niveau: 'Galop 3',
      change: 'Oui (impair)',
      resume: 'Trois demi-cercles égaux d’un grand côté à l’autre du manège. Nombre impair de boucles = changement de main.',
      astuce: 'Redresse brièvement le cheval droit entre chaque boucle avant de changer d’incurvation.',
      path: 'M 150 375 C 260 375 260 270 150 270 C 40 270 40 160 150 160 C 260 160 260 55 150 55',
      start: [150, 375],
      arrow: 'M 166 48 L 150 55 L 166 62'
    },
    {
      id: 'serpentine-4',
      nom: 'Serpentine (4 boucles)',
      niveau: 'Galop 3',
      change: 'Non (pair)',
      resume: 'Quatre demi-cercles égaux reliant les deux grands côtés. Nombre pair de boucles = retour à la même main.',
      astuce: 'Compte les boucles avant de partir pour répartir l’espace sur toute la longueur.',
      path: 'M 150 375 C 255 375 255 295 150 295 C 45 295 45 215 150 215 C 255 215 255 135 150 135 C 45 135 45 55 150 55',
      start: [150, 375],
      arrow: 'M 134 48 L 150 55 L 134 62'
    }
  ];

  const btns = figures.map((f, i) =>
    `<button type="button" class="guide-chip${i === 0 ? ' active' : ''}" data-fig="${f.id}">${f.nom}</button>`
  ).join('');

  return `<section class="guide-tool" aria-label="Simulateur interactif des figures de manège">
  <div class="guide-tool-head">
    <div><p class="eyebrow">SIMULATEUR INTERACTIF</p><h2>Clique une figure pour voir son tracé</h2></div>
    <button type="button" class="btn-secondaire guide-print-btn" data-print-guide>Imprimer ce guide</button>
  </div>
  <div class="guide-chips" id="fig-buttons">${btns}</div>
  <div class="guide-arena-layout">
    <div class="guide-arena-box">
      <svg viewBox="0 0 300 430" class="guide-arena-svg" role="img" aria-label="Schéma du manège avec le tracé de la figure sélectionnée">
        <rect x="40" y="55" width="220" height="320" rx="8" fill="#fbf6ee" stroke="#b98746" stroke-width="2.5"/>
        <line x1="150" y1="55" x2="150" y2="375" stroke="#dfccb0" stroke-dasharray="5 5" stroke-width="1.5"/>
        <line x1="40" y1="215" x2="260" y2="215" stroke="#dfccb0" stroke-dasharray="5 5" stroke-width="1.5"/>
        <g font-family="Manrope,sans-serif" font-size="13" font-weight="700" fill="#174d3b" text-anchor="middle">
          <text x="150" y="39">C</text>
          <text x="150" y="402">A (Entrée)</text>
          <text x="23" y="95">H</text><text x="23" y="219">E</text><text x="23" y="344">K</text>
          <text x="277" y="95">M</text><text x="277" y="219">B</text><text x="277" y="344">F</text>
          <text x="150" y="219" fill="#925b20">X</text>
        </g>
        <path id="fig-path" d="${figures[0].path}" fill="none" stroke="#174d3b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="fig-arrow" d="${figures[0].arrow}" fill="none" stroke="#174d3b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle id="fig-start" cx="${figures[0].start[0]}" cy="${figures[0].start[1]}" r="6.5" fill="#c69652" stroke="#fffaf3" stroke-width="2"/>
      </svg>
    </div>
    <div class="guide-arena-info" id="fig-info" aria-live="polite">
      <div class="guide-badges"><span class="guide-badge" id="fig-niveau">${figures[0].niveau}</span><span class="guide-badge guide-badge-main" id="fig-change">Changement de main : ${figures[0].change}</span></div>
      <h3 id="fig-titre">${figures[0].nom}</h3>
      <p id="fig-resume">${figures[0].resume}</p>
      <p class="guide-tip"><strong>Astuce club :</strong> <span id="fig-astuce">${figures[0].astuce}</span></p>
    </div>
  </div>
  <script>(function(){
    var figs=${JSON.stringify(figures)};
    var btns=document.querySelectorAll('#fig-buttons [data-fig]');
    function show(id){
      var f=figs.find(function(x){return x.id===id;})||figs[0];
      btns.forEach(function(b){b.classList.toggle('active',b.getAttribute('data-fig')===f.id);});
      document.getElementById('fig-path').setAttribute('d',f.path);
      document.getElementById('fig-arrow').setAttribute('d',f.arrow);
      document.getElementById('fig-start').setAttribute('cx',f.start[0]);
      document.getElementById('fig-start').setAttribute('cy',f.start[1]);
      document.getElementById('fig-niveau').textContent=f.niveau;
      document.getElementById('fig-change').textContent='Changement de main : '+f.change;
      document.getElementById('fig-titre').textContent=f.nom;
      document.getElementById('fig-resume').textContent=f.resume;
      document.getElementById('fig-astuce').textContent=f.astuce;
    }
    btns.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-fig'));});});
  })();</script>
</section>`;
}

function outilLettresManege() {
  const pts = [
    { l: 'C', x: 150, y: 36, g60: false, role: 'Petit côté haut (jury en dressage)' },
    { l: 'A', x: 150, y: 396, g60: false, role: 'Entrée du manège / de la carrière' },
    { l: 'H', x: 24, y: 95, g60: false, role: 'Angle haut gauche (à 6 m du coin)' },
    { l: 'S', x: 24, y: 155, g60: true, role: 'Lettre intermédiaire gauche (20×60 m)' },
    { l: 'E', x: 24, y: 215, g60: false, role: 'Milieu du grand côté gauche' },
    { l: 'V', x: 24, y: 275, g60: true, role: 'Lettre intermédiaire gauche (20×60 m)' },
    { l: 'K', x: 24, y: 335, g60: false, role: 'Angle bas gauche (à 6 m du coin)' },
    { l: 'M', x: 276, y: 95, g60: false, role: 'Angle haut droit (à 6 m du coin)' },
    { l: 'R', x: 276, y: 155, g60: true, role: 'Lettre intermédiaire droite (20×60 m)' },
    { l: 'B', x: 276, y: 215, g60: false, role: 'Milieu du grand côté droit' },
    { l: 'P', x: 276, y: 275, g60: true, role: 'Lettre intermédiaire droite (20×60 m)' },
    { l: 'F', x: 276, y: 335, g60: false, role: 'Angle bas droit (à 6 m du coin)' },
    { l: 'G', x: 150, y: 95, g60: false, role: 'Ligne du milieu, face à H et M' },
    { l: 'I', x: 150, y: 155, g60: false, role: 'Ligne du milieu, face à S et R' },
    { l: 'X', x: 150, y: 215, g60: false, role: 'Centre exact du manège (croisement des diagonales)' },
    { l: 'L', x: 150, y: 275, g60: false, role: 'Ligne du milieu, face à V et P' },
    { l: 'D', x: 150, y: 335, g60: false, role: 'Ligne du milieu, face à K et F' }
  ];

  const markers = pts.map((p) =>
    `<g class="lm-marker${p.g60 ? ' lm-60' : ''}" data-letter="${p.l}" data-role="${p.role}" tabindex="0" role="button" aria-label="Repère lettre ${p.l}">
      <circle cx="${p.x}" cy="${p.y}" r="14" fill="${p.x === 150 && p.y > 50 && p.y < 380 ? '#fbf6ee' : '#174d3b'}" stroke="#c69652" stroke-width="2"/>
      <text x="${p.x}" y="${p.y + 5}" text-anchor="middle" font-family="Manrope,sans-serif" font-size="13" font-weight="800" fill="${p.x === 150 && p.y > 50 && p.y < 380 ? '#925b20' : '#fffaf3'}">${p.l}</text>
    </g>`
  ).join('');

  return `<section class="guide-tool" aria-label="Plan interactif et jeu mémo des lettres de manège">
  <div class="guide-tool-head">
    <div><p class="eyebrow">PLAN INTERACTIF & JEU MÉMO</p><h2>Basculer 20×40 / 20×60 ou tester sa mémoire</h2></div>
    <button type="button" class="btn-secondaire guide-print-btn" data-print-guide>Imprimer ce plan</button>
  </div>
  <div class="guide-chips">
    <button type="button" class="guide-chip active" id="lm-btn-40">Petit manège 20 × 40 m</button>
    <button type="button" class="guide-chip" id="lm-btn-60">Grand manège 20 × 60 m</button>
    <button type="button" class="guide-chip" id="lm-btn-quiz">Mode mémo : masquer les lettres</button>
  </div>
  <div class="guide-arena-layout">
    <div class="guide-arena-box">
      <svg viewBox="0 0 300 430" class="guide-arena-svg" id="lm-svg" role="img" aria-label="Plan interactif des lettres de manège">
        <rect x="46" y="56" width="208" height="318" rx="8" fill="#fbf6ee" stroke="#b98746" stroke-width="2.5"/>
        <line x1="150" y1="56" x2="150" y2="374" stroke="#dfccb0" stroke-dasharray="5 5" stroke-width="1.5"/>
        <line x1="46" y1="215" x2="254" y2="215" stroke="#dfccb0" stroke-dasharray="5 5" stroke-width="1.5"/>
        ${markers}
      </svg>
    </div>
    <div class="guide-arena-info" aria-live="polite">
      <div class="guide-badges"><span class="guide-badge" id="lm-mode-label">Format : 20 × 40 m</span><span class="guide-badge" id="lm-score">Clique une lettre pour voir son rôle</span></div>
      <h3 id="lm-detail-titre">Repère X — Centre du manège</h3>
      <p id="lm-detail-texte">Clique sur n’importe quelle lettre du schéma pour afficher son emplacement précis. Active le « Mode mémo » pour masquer toutes les lettres, deviner de tête puis cliquer pour vérifier.</p>
      <p class="guide-tip"><strong>Astuce d’orientation :</strong> imagine-toi entrer en A, face au jury en C : le côté K–E–H est toujours à ta gauche, le côté F–B–M toujours à ta droite.</p>
    </div>
  </div>
  <script>(function(){
    var svg=document.getElementById('lm-svg');
    var b40=document.getElementById('lm-btn-40'), b60=document.getElementById('lm-btn-60'), bq=document.getElementById('lm-btn-quiz');
    var mode60=false, masque=false, revelees=0;
    function maj(){
      b40.classList.toggle('active',!mode60);
      b60.classList.toggle('active',mode60);
      bq.classList.toggle('active',masque);
      bq.textContent=masque?'Afficher toutes les lettres':'Mode mémo : masquer les lettres';
      document.getElementById('lm-mode-label').textContent=mode60?'Format : 20 × 60 m':'Format : 20 × 40 m';
      revelees=0;
      svg.querySelectorAll('.lm-marker').forEach(function(g){
        var is60=g.classList.contains('lm-60');
        g.style.display=(is60 && !mode60)?'none':'';
        g.removeAttribute('data-revealed');
        g.querySelector('text').textContent=masque?'?':g.getAttribute('data-letter');
      });
      document.getElementById('lm-score').textContent=masque?'Mode mémo actif : clique sur ? pour vérifier':'Clique une lettre pour voir son rôle';
    }
    svg.querySelectorAll('.lm-marker').forEach(function(g){
      function act(){
        var l=g.getAttribute('data-letter'), r=g.getAttribute('data-role');
        if(masque && !g.getAttribute('data-revealed')){
          g.setAttribute('data-revealed','1');
          g.querySelector('text').textContent=l;
          revelees++;
          var total=mode60?17:13;
          document.getElementById('lm-score').textContent='Lettres vérifiées : '+revelees+' / '+total;
        }
        document.getElementById('lm-detail-titre').textContent='Lettre '+l;
        document.getElementById('lm-detail-texte').textContent=r+'.';
      }
      g.addEventListener('click',act);
      g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();act();}});
    });
    b40.addEventListener('click',function(){mode60=false;maj();});
    b60.addEventListener('click',function(){mode60=true;maj();});
    bq.addEventListener('click',function(){masque=!masque;maj();});
    maj();
  })();</script>
</section>`;
}

function outilPartiesCorps() {
  const items = [
    ['Avant-main', 'Garrot', 'Relief entre la base de l’encolure et le dos (repère de taille et de selle)', '1'],
    ['Avant-main', 'Encolure', 'Relie la tête au tronc ; porte la crinière', '1'],
    ['Avant-main', 'Poitrail & Épaule', 'Avant du cheval entre les antérieurs et région motrice de l’avant-main', '1'],
    ['Tête', 'Chanfrein & Front', 'Front entre les yeux, chanfrein jusqu’au bout du nez', '2'],
    ['Tête', 'Nuque, Auge & Ganaches', 'Haut de la tête derrière les oreilles, dessous de la mâchoire et joues', '2'],
    ['Tête', 'Gouttière jugulaire', 'Sillon le long de l’encolure au-dessus de la trachée', '3'],
    ['Corps', 'Dos & Passage de sangle', 'Zone qui porte la selle ; zone sensible derrière les coudes', '1'],
    ['Corps', 'Reins & Flancs', 'Reins entre le dos et la croupe ; flancs entre les côtes et la hanche', '3'],
    ['Arrière-main', 'Croupe & Hanches', 'Dessus de l’arrière-main, moteur principal du cheval', '1'],
    ['Arrière-main', 'Pointe de la fesse & Grasset', 'Repères osseux et articulaires de l’arrière-main', '3'],
    ['Membres', 'Genou (antérieur) / Jarret (postérieur)', 'Articulations clés à ne jamais confondre', '2'],
    ['Membres', 'Canon, Boulet, Paturon, Couronne, Sabot', 'Bas des quatre membres, du genou/jarret jusqu’au pied', '2'],
    ['Membres', 'Châtaigne & Ergot', 'Excroissances cornées (face interne du membre / arrière du boulet)', '3']
  ];
  const rows = items.map(([z, n, d, g]) =>
    `<tr data-g="${g}"><td>${z}</td><td><strong>${n}</strong></td><td>${d}</td><td>Galop ${g}</td></tr>`
  ).join('');
  return `<section class="guide-tool" aria-label="Tableau filtrable des parties du corps du cheval">
  <div class="guide-tool-head">
    <div><p class="eyebrow">FILTRE PAR NIVEAU</p><h2>Parties du corps à connaître selon ton Galop</h2></div>
  </div>
  <div class="guide-chips" id="corps-filter">
    <button type="button" class="guide-chip active" data-gf="all">Tous (G1 à G3)</button>
    <button type="button" class="guide-chip" data-gf="1">Galop 1</button>
    <button type="button" class="guide-chip" data-gf="2">Galop 2</button>
    <button type="button" class="guide-chip" data-gf="3">Galop 3</button>
  </div>
  <div class="guide-table-wrap"><table class="guide-table" id="corps-table"><thead><tr><th>Région</th><th>Partie</th><th>Repère utile</th><th>Niveau</th></tr></thead><tbody>${rows}</tbody></table></div>
  <script>(function(){
    var btns=document.querySelectorAll('#corps-filter [data-gf]');
    var rows=document.querySelectorAll('#corps-table tbody tr');
    btns.forEach(function(b){b.addEventListener('click',function(){
      var v=b.getAttribute('data-gf');
      btns.forEach(function(x){x.classList.toggle('active',x===b);});
      rows.forEach(function(r){r.style.display=(v==='all'||r.getAttribute('data-g')===v)?'':'none';});
    });});
  })();</script>
</section>`;
}

function outilRobesEtBalzanes() {
  const robes = [
    ['Noir', 'Simple', 'Poils noirs, crins noirs, peau foncée', 'Galop 1'],
    ['Alezan', 'Simple', 'Poils et crins fauves à roux (jamais de bas de membres noirs)', 'Galop 1'],
    ['Bai', 'Simple (extrémités noires)', 'Corps marron/fauve + crins, bout du nez et bas des membres noirs', 'Galop 1'],
    ['Gris', 'Mélangée', 'Peau foncée ; naît foncé et blanchit progressivement avec l’âge', 'Galop 2'],
    ['Aubère', 'Mélangée', 'Mélange intime de poils blancs et de poils alezans (reflet rosé)', 'Galop 3'],
    ['Rouan', 'Mélangée', 'Mélange de poils blancs, noirs et alezans ; tête et membres plus foncés', 'Galop 3'],
    ['Isabelle', 'Diluée', 'Corps jaune-sable à doré avec crins et extrémités noirs', 'Galop 2'],
    ['Palomino', 'Diluée', 'Corps doré avec crins blancs ou crème', 'Galop 2'],
    ['Souris', 'Diluée', 'Corps gris cendré uniforme, extrémités noires, raie de mulet fréquente', 'Galop 4'],
    ['Crème', 'Diluée', 'Poils très clairs crème, peau rose, yeux souvent bleus', 'Galop 4'],
    ['Pie (bai, alezan, noir)', 'Taches', 'Grandes plages blanches nettement délimitées sur une robe de base', 'Galop 2 & 5'],
    ['Tacheté (Appaloosa)', 'Taches', 'Petites taches sombres sur fond blanc ou l’inverse, peau marbrée', 'Galop 5']
  ];
  const rows = robes.map(([nom, fam, desc, g]) =>
    `<tr data-fam="${fam.split(' ')[0].toLowerCase()}"><td><strong>${nom}</strong></td><td>${fam}</td><td>${desc}</td><td>${g}</td></tr>`
  ).join('');
  return `<section class="guide-tool" aria-label="Tableau filtrable des robes du cheval">
  <div class="guide-tool-head">
    <div><p class="eyebrow">EXPLORATEUR DE ROBES</p><h2>Filtrer les robes par famille</h2></div>
  </div>
  <div class="guide-chips" id="robes-filter">
    <button type="button" class="guide-chip active" data-rf="all">Toutes les robes</button>
    <button type="button" class="guide-chip" data-rf="simple">Robes de base</button>
    <button type="button" class="guide-chip" data-rf="mélangée">Mélangées</button>
    <button type="button" class="guide-chip" data-rf="diluée">Diluées</button>
    <button type="button" class="guide-chip" data-rf="taches">Pies &amp; tachetées</button>
  </div>
  <div class="guide-table-wrap"><table class="guide-table" id="robes-table"><thead><tr><th>Robe</th><th>Famille</th><th>Critères d’identification</th><th>Niveau</th></tr></thead><tbody>${rows}</tbody></table></div>
  <script>(function(){
    var btns=document.querySelectorAll('#robes-filter [data-rf]');
    var rows=document.querySelectorAll('#robes-table tbody tr');
    btns.forEach(function(b){b.addEventListener('click',function(){
      var v=b.getAttribute('data-rf');
      btns.forEach(function(x){x.classList.toggle('active',x===b);});
      rows.forEach(function(r){r.style.display=(v==='all'||r.getAttribute('data-fam')===v)?'':'none';});
    });});
  })();</script>
</section>`;
}

function outilSchemasSelleFilet() {
  const pieces = [
    { id: 'pommeau', eq: 'Selle', n: '1', nom: 'Pommeau', desc: 'Partie avant surélevée qui dégage le garrot du cheval.' },
    { id: 'siege', eq: 'Selle', n: '2', nom: 'Siège', desc: 'Partie centrale creuse où repose l’assiette du cavalier.' },
    { id: 'troussequin', eq: 'Selle', n: '3', nom: 'Troussequin', desc: 'Rebord arrière de la selle qui encadre le siège.' },
    { id: 'quartier', eq: 'Selle', n: '4', nom: 'Quartier & taquet', desc: 'Grand pan de cuir latéral protégeant la jambe et aidant à sa fixité.' },
    { id: 'etriviere', eq: 'Selle', n: '5', nom: 'Étrivière & étrier', desc: 'Lanière accrochée au couteau d’étrivière (sous le petit quartier) portant l’étrier.' },
    { id: 'sangle', eq: 'Selle', n: '6', nom: 'Contre-sanglons & sangle', desc: 'Fixent la selle autour du thorax derrière les coudes.' },
    { id: 'tetiere', eq: 'Filet', n: '1', nom: 'Têtière', desc: 'Lanière principale passant derrière les oreilles (supporte tout le filet).' },
    { id: 'frontal', eq: 'Filet', n: '2', nom: 'Frontal', desc: 'Passe sur le front et empêche la têtière de reculer.' },
    { id: 'sousgorge', eq: 'Filet', n: '3', nom: 'Sous-gorge', desc: 'Passe sous l’auge (réglage : un poing) ; empêche le filet de passer par-dessus la tête.' },
    { id: 'montant', eq: 'Filet', n: '4', nom: 'Montants du filet', desc: 'Relient la têtière aux anneaux du mors (réglés symétriquement).' },
    { id: 'muserolle', eq: 'Filet', n: '5', nom: 'Muserolle', desc: 'Entoure le chanfrein (réglage : deux doigts) sans comprimer.' },
    { id: 'mors', eq: 'Filet', n: '6', nom: 'Mors & rênes', desc: 'Le mors repose sur les barres ; les rênes relient le mors aux mains du cavalier.' }
  ];
  return `<section class="guide-tool" aria-label="Schémas interactifs de la selle et du filet">
  <div class="guide-tool-head">
    <div><p class="eyebrow">SCHÉMAS ANNOTÉS</p><h2>Clique un repère numéroté pour revoir son rôle</h2></div>
    <button type="button" class="btn-secondaire guide-print-btn" data-print-guide>Imprimer les schémas</button>
  </div>
  <div class="guide-dual-svg">
    <figure class="guide-svg-card">
      <svg viewBox="0 0 320 230" class="guide-arena-svg" role="img" aria-label="Schéma simplifié des parties de la selle">
        <path d="M 75 78 Q 105 55 130 76 Q 165 98 215 70 Q 238 60 245 78 L 235 128 Q 200 146 125 148 L 80 135 Z" fill="#d9c09a" stroke="#6e451f" stroke-width="2.5"/>
        <path d="M 95 102 Q 160 112 210 100 L 200 175 Q 145 188 92 162 Z" fill="#c69652" fill-opacity=".45" stroke="#6e451f" stroke-width="2"/>
        <line x1="142" y1="98" x2="132" y2="188" stroke="#174d3b" stroke-width="3.5"/>
        <ellipse cx="132" cy="197" rx="14" ry="10" fill="none" stroke="#174d3b" stroke-width="3"/>
        <rect x="160" y="166" width="22" height="44" rx="4" fill="#6e451f" fill-opacity=".35" stroke="#6e451f" stroke-width="2"/>
        <g class="sf-pin" data-sf="pommeau" tabindex="0"><circle cx="105" cy="65" r="12" fill="#174d3b"/><text x="105" y="70" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">1</text></g>
        <g class="sf-pin" data-sf="siege" tabindex="0"><circle cx="165" cy="85" r="12" fill="#174d3b"/><text x="165" y="90" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">2</text></g>
        <g class="sf-pin" data-sf="troussequin" tabindex="0"><circle cx="232" cy="68" r="12" fill="#174d3b"/><text x="232" y="73" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">3</text></g>
        <g class="sf-pin" data-sf="quartier" tabindex="0"><circle cx="185" cy="136" r="12" fill="#174d3b"/><text x="185" y="141" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">4</text></g>
        <g class="sf-pin" data-sf="etriviere" tabindex="0"><circle cx="106" cy="188" r="12" fill="#174d3b"/><text x="106" y="193" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">5</text></g>
        <g class="sf-pin" data-sf="sangle" tabindex="0"><circle cx="195" cy="190" r="12" fill="#174d3b"/><text x="195" y="195" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">6</text></g>
      </svg>
      <figcaption><strong>Selle :</strong> 1. Pommeau · 2. Siège · 3. Troussequin · 4. Quartier · 5. Étrivière &amp; étrier · 6. Sangle</figcaption>
    </figure>
    <figure class="guide-svg-card">
      <svg viewBox="0 0 320 230" class="guide-arena-svg" role="img" aria-label="Schéma simplifié des parties du filet">
        <path d="M 195 36 Q 210 24 222 44 L 228 84 Q 230 116 205 135 L 155 182 Q 130 198 112 184 Q 98 168 112 146 L 146 82 Q 160 44 195 36 Z" fill="#efe2cd" stroke="#b98746" stroke-width="2"/>
        <path d="M 190 42 L 122 172" stroke="#6e451f" stroke-width="4" stroke-linecap="round"/>
        <path d="M 150 62 L 204 54" stroke="#6e451f" stroke-width="4" stroke-linecap="round"/>
        <path d="M 196 48 Q 222 108 190 144" fill="none" stroke="#6e451f" stroke-width="3.5"/>
        <path d="M 116 144 L 156 160" stroke="#6e451f" stroke-width="4" stroke-linecap="round"/>
        <circle cx="116" cy="178" r="10" fill="none" stroke="#174d3b" stroke-width="3.5"/>
        <path d="M 125 182 Q 195 204 282 176" fill="none" stroke="#174d3b" stroke-width="3.5"/>
        <g class="sf-pin" data-sf="tetiere" tabindex="0"><circle cx="204" cy="34" r="12" fill="#925b20"/><text x="204" y="39" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">1</text></g>
        <g class="sf-pin" data-sf="frontal" tabindex="0"><circle cx="144" cy="58" r="12" fill="#925b20"/><text x="144" y="63" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">2</text></g>
        <g class="sf-pin" data-sf="sousgorge" tabindex="0"><circle cx="226" cy="112" r="12" fill="#925b20"/><text x="226" y="117" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">3</text></g>
        <g class="sf-pin" data-sf="montant" tabindex="0"><circle cx="164" cy="112" r="12" fill="#925b20"/><text x="164" y="117" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">4</text></g>
        <g class="sf-pin" data-sf="muserolle" tabindex="0"><circle cx="118" cy="134" r="12" fill="#925b20"/><text x="118" y="139" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">5</text></g>
        <g class="sf-pin" data-sf="mors" tabindex="0"><circle cx="96" cy="190" r="12" fill="#925b20"/><text x="96" y="195" text-anchor="middle" fill="#fffaf3" font-size="12" font-weight="800">6</text></g>
      </svg>
      <figcaption><strong>Filet :</strong> 1. Têtière · 2. Frontal · 3. Sous-gorge · 4. Montants · 5. Muserolle · 6. Mors &amp; rênes</figcaption>
    </figure>
  </div>
  <div class="guide-callout" id="sf-detail" aria-live="polite"><strong>Selle — 1. Pommeau :</strong> Partie avant surélevée qui dégage le garrot du cheval.</div>
  <script>(function(){
    var pieces=${JSON.stringify(pieces)};
    var box=document.getElementById('sf-detail');
    document.querySelectorAll('.sf-pin').forEach(function(p){
      function show(){
        var item=pieces.find(function(x){return x.id===p.getAttribute('data-sf');});
        if(!item) return;
        box.innerHTML='<strong>'+item.eq+' — '+item.n+'. '+item.nom+' :</strong> '+item.desc;
      }
      p.addEventListener('click',show);
      p.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
    });
  })();</script>
</section>`;
}

function outilAlluresVisualiseur() {
  const allures = [
    {
      id: 'pas',
      nom: 'Pas (4 temps)',
      meta: 'Allure marchée · Symétrique · Sans suspension',
      etapes: ['1. Postérieur gauche', '2. Antérieur gauche', '3. Postérieur droit', '4. Antérieur droit'],
      rythme: 'Tac – tac – tac – tac (4 battues régulières, toujours au moins 2 pieds au sol).'
    },
    {
      id: 'trot',
      nom: 'Trot (2 temps)',
      meta: 'Allure sautée · Symétrique · Avec suspension',
      etapes: ['1. Bipède diagonal gauche (AG + PD)', 'Suspension', '2. Bipède diagonal droit (AD + PG)', 'Suspension'],
      rythme: 'Tac – tac (2 battues par bipèdes diagonaux, séparées par une projection).'
    },
    {
      id: 'galop-d',
      nom: 'Galop à droite (3 temps)',
      meta: 'Allure sautée · Dissymétrique · Antérieur droit en tête',
      etapes: ['1. Postérieur gauche', '2. Diagonal gauche (PD + AG)', '3. Antérieur droit (de tête)', 'Phase de suspension'],
      rythme: 'Ta-ta-tam… (3 battues suivies d’une phase de suspension).'
    },
    {
      id: 'galop-g',
      nom: 'Galop à gauche (3 temps)',
      meta: 'Allure sautée · Dissymétrique · Antérieur gauche en tête',
      etapes: ['1. Postérieur droit', '2. Diagonal droit (PG + AD)', '3. Antérieur gauche (de tête)', 'Phase de suspension'],
      rythme: 'Ta-ta-tam… (exact symétrique du galop à droite).'
    }
  ];
  return `<section class="guide-tool" aria-label="Visualiseur des battues et vérificateur de bon diagonal">
  <div class="guide-tool-head"><div><p class="eyebrow">VISUALISEUR DES BATTUES</p><h2>Décomposition des temps &amp; règle du bon diagonal</h2></div></div>
  <div class="guide-chips" id="allures-btns">
    ${allures.map((a, i) => `<button type="button" class="guide-chip${i === 0 ? ' active' : ''}" data-al="${a.id}">${a.nom}</button>`).join('')}
  </div>
  <div class="guide-beats-box" id="allures-panel" aria-live="polite">
    <p class="guide-beats-meta" id="al-meta">${allures[0].meta}</p>
    <ol class="guide-beats-steps" id="al-steps">${allures[0].etapes.map((e) => `<li>${e}</li>`).join('')}</ol>
    <p class="guide-tip" id="al-rythme">${allures[0].rythme}</p>
  </div>
  <div class="guide-diag-box">
    <h3>Vérificateur rapide : sur quel diagonal trotter ?</h3>
    <div class="guide-chips">
      <button type="button" class="guide-chip active" data-main="gauche">Je suis à main gauche</button>
      <button type="button" class="guide-chip" data-main="droite">Je suis à main droite</button>
    </div>
    <p id="diag-resultat"><strong>À main gauche (mur à ta droite) :</strong> regarde l’épaule droite (extérieure). Lève-toi quand l’antérieur droit avance et assois-toi quand il se pose.</p>
  </div>
  <script>(function(){
    var allures=${JSON.stringify(allures)};
    var btns=document.querySelectorAll('#allures-btns [data-al]');
    btns.forEach(function(b){b.addEventListener('click',function(){
      var a=allures.find(function(x){return x.id===b.getAttribute('data-al');})||allures[0];
      btns.forEach(function(x){x.classList.toggle('active',x===b);});
      document.getElementById('al-meta').textContent=a.meta;
      document.getElementById('al-steps').innerHTML=a.etapes.map(function(e){return '<li>'+e+'</li>';}).join('');
      document.getElementById('al-rythme').textContent=a.rythme;
    });});
    var mBtns=document.querySelectorAll('[data-main]');
    mBtns.forEach(function(b){b.addEventListener('click',function(){
      var m=b.getAttribute('data-main');
      mBtns.forEach(function(x){x.classList.toggle('active',x===b);});
      document.getElementById('diag-resultat').innerHTML=m==='gauche'
        ?'<strong>À main gauche (mur à ta droite) :</strong> regarde l’épaule droite (extérieure). Lève-toi quand l’antérieur droit avance et assois-toi quand il se pose.'
        :'<strong>À main droite (mur à ta gauche) :</strong> regarde l’épaule gauche (extérieure). Lève-toi quand l’antérieur gauche avance et assois-toi quand il se pose.';
    });});
  })();</script>
</section>`;
}

function outilPlantesConstantes() {
  const plantes = [
    ['If (Taxus baccata)', 'haie', 'Haie / jardin', 'Mortelle (foudroyante)', 'Aiguilles et baies : arrêt cardiaque très rapide même en faible quantité'],
    ['Laurier-rose', 'haie', 'Haie / jardin', 'Mortelle', 'Troubles cardiaques et digestifs graves, même séché'],
    ['Érable sycomore', 'foret', 'Arbre / pré bordé', 'Mortelle', 'Samares (« hélicoptères ») et jeunes pousses : myopathie atypique'],
    ['Séneçon de Jacob', 'foin', 'Pré & foin', 'Très élevée (cumulative)', 'Toxique même séché dans le foin : lésions graves du foie'],
    ['Fougère aigle', 'foret', 'Sous-bois & foin', 'Élevée (cumulative)', 'Troubles nerveux et carence en vitamine B1 en cas d’ingestion répétée'],
    ['Datura & Jusquiame', 'pre', 'Pré / friche', 'Très élevée', 'Troubles nerveux violents, tachycardie, convulsions'],
    ['Colchique d’automne', 'foin', 'Pré humide & foin', 'Très élevée', 'Troubles digestifs et rénaux graves ; reste actif dans le foin'],
    ['Buis & Thuya', 'haie', 'Haie / jardin', 'Très élevée', 'Troubles digestifs, respiratoires et cardiaques (attention aux déchets de taille)'],
    ['Glands de chêne (en excès)', 'foret', 'Sous-bois / pré', 'Élevée (en quantité)', 'Tanins toxiques pour les reins et l’appareil digestif surtout verts à l’automne']
  ];
  const rows = plantes.map(([n, m, loc, dang, eff]) =>
    `<tr data-milieu="${m}"><td><strong>${n}</strong></td><td>${loc}</td><td><span class="guide-danger">${dang}</span></td><td>${eff}</td></tr>`
  ).join('');
  return `<section class="guide-tool" aria-label="Constantes vitales et tableau filtrable des plantes toxiques">
  <div class="guide-tool-head"><div><p class="eyebrow">REPÈRES VITAUX · GALOP 4</p><h2>Constantes normales au repos &amp; plantes dangereuses</h2></div></div>
  <div class="guide-vitals-grid">
    <div><span>Température</span><strong>37,5 – 38 °C</strong><small>Rectale, cheval calme au repos</small></div>
    <div><span>Cœur (pouls)</span><strong>28 – 40 bpm</strong><small>Derrière le coude gauche ou sous l’auge</small></div>
    <div><span>Respiration</span><strong>8 – 16 / min</strong><small>1 inspiration + 1 expiration au flanc</small></div>
    <div><span>Muqueuses &amp; TRC</span><strong>Roses · &lt; 2 s</strong><small>Gencives humides, recoloration rapide</small></div>
  </div>
  <div class="guide-chips" id="plantes-filter">
    <button type="button" class="guide-chip active" data-pf="all">Toutes les plantes</button>
    <button type="button" class="guide-chip" data-pf="haie">Haies &amp; jardins</button>
    <button type="button" class="guide-chip" data-pf="foin">Danger dans le foin</button>
    <button type="button" class="guide-chip" data-pf="foret">Arbres &amp; sous-bois</button>
    <button type="button" class="guide-chip" data-pf="pre">Prés &amp; friches</button>
  </div>
  <div class="guide-table-wrap"><table class="guide-table" id="plantes-table"><thead><tr><th>Plante</th><th>Milieu</th><th>Dangerosité</th><th>Risques principaux</th></tr></thead><tbody>${rows}</tbody></table></div>
  <script>(function(){
    var btns=document.querySelectorAll('#plantes-filter [data-pf]');
    var rows=document.querySelectorAll('#plantes-table tbody tr');
    btns.forEach(function(b){b.addEventListener('click',function(){
      var v=b.getAttribute('data-pf');
      btns.forEach(function(x){x.classList.toggle('active',x===b);});
      rows.forEach(function(r){r.style.display=(v==='all'||r.getAttribute('data-milieu')===v)?'':'none';});
    });});
  })();</script>
</section>`;
}

function outilNoeudPansage() {
  const etapes = [
    ['1', 'Passer la longe', 'Glisse la longe dans l’anneau (ou la ficelle de sécurité) à hauteur du garrot, à une longueur d’encolure.'],
    ['2', 'Croiser les brins', 'Passe le brin libre par-dessus le brin tendu qui va vers le licol du cheval.'],
    ['3', 'Former une ganse', 'Plie le brin libre en une boucle (ganse) sans jamais enrouler la corde autour de ta main.'],
    ['4', 'Passer et serrer', 'Glisse cette boucle dans l’ouverture créée puis tire doucement pour bloquer le nœud.'],
    ['5', 'Sécuriser le bout', 'Passe l’extrémité du brin libre dans la boucle finale : il tient face aux lèvres du cheval mais se libère d’un coup sec.']
  ];
  return `<section class="guide-tool" aria-label="Étapes du nœud d’attache et checklist sécurité">
  <div class="guide-tool-head"><div><p class="eyebrow">PAS À PAS · GALOP 1</p><h2>Les 5 étapes du nœud d’attache sécurisé</h2></div></div>
  <ol class="guide-steps-grid">${etapes.map(([n, t, d]) => `<li><span>${n}</span><strong>${t}</strong><p>${d}</p></li>`).join('')}</ol>
</section>`;
}
