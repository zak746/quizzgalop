/**
 * Guides thématiques illustrés et outils interactifs — Quizz Galop.
 *
 * Contenus pédagogiques originaux structurés autour des grands thèmes de la
 * théorie équestre (Galops 1 à 7). Chaque guide répond immédiatement au besoin
 * du cavalier, propose un outil interactif ou des planches illustrées, et
 * renvoie vers les quiz, fiches PDF et niveaux associés.
 */
export const GUIDES = [
  {
    slug: 'figures-de-manege',
    categorie: 'Manège & tracés',
    niveauxLabel: 'Galops 2 & 3',
    niveaux: [2, 3, 4],
    motsCles: ['figure', 'manege', 'volte', 'demi-volte', 'diagonale', 'doubler', 'serpentine', 'cercle', 'changement de main', 'courbe'],
    title: 'Figures de manège : schémas interactifs et règles (G2–G3)',
    h1: 'Figures de manège en équitation : schémas et changements de main',
    description: 'Figures de manège (cercle, volte, diagonale, doubler, demi-volte, serpentine) : schéma interactif, changement de main et quiz Galops 2 et 3.',
    eyebrow: 'GUIDE INTERACTIF · GALOPS 2 & 3',
    intro: 'Les figures de manège sont des tracés géométriques précis qui servent à diriger le cheval, l’assouplir et circuler en sécurité à plusieurs. Voici le schéma interactif et le tableau récapitulatif pour savoir immédiatement quelle figure change de main.',
    reponseRapide: {
      titre: 'L’essentiel en 30 secondes',
      points: [
        'Ne changent pas de main : le cercle, la volte, le doubler (sortie dans le même sens) et la serpentine à nombre pair de boucles.',
        'Changent de main : la diagonale, la demi-volte, la demi-volte renversée et la serpentine à nombre impair de boucles.',
        'Au Galop 2 : cercle, volte, diagonale et doubler. Au Galop 3 : ajout de la demi-volte, de la demi-volte renversée et de la serpentine.'
      ]
    },
    outil: 'figures-manege',
    tableau: {
      titre: 'Tableau récapitulatif des figures de manège',
      colonnes: ['Figure', 'Tracé', 'Changement de main', 'Niveau'],
      lignes: [
        ['Cercle', 'Grand cercle (souvent 20 m) tangent à la piste, retour au point de départ', 'Non', 'Galop 2'],
        ['Volte', 'Petit cercle de 8 à 10 m de diamètre, tangent à la piste', 'Non', 'Galop 2'],
        ['Diagonale', 'Ligne droite reliant deux coins opposés (ex. H–F ou K–M) en passant par X', 'Oui', 'Galop 2'],
        ['Doubler', 'Traversée droite dans la longueur (A–C) ou la largeur (E–B)', 'Selon la sortie', 'Galop 2'],
        ['Demi-volte', 'Demi-cercle suivi d’une oblique droite pour rejoindre la piste', 'Oui', 'Galop 3'],
        ['Demi-volte renversée', 'Oblique quittant la piste puis demi-cercle pour revenir sur la piste', 'Oui', 'Galop 3'],
        ['Serpentine (3 boucles)', 'Trois demi-cercles reliés d’un grand côté à l’autre du manège', 'Oui (impair)', 'Galop 3'],
        ['Serpentine (4 boucles)', 'Quatre demi-cercles reliés d’un grand côté à l’autre du manège', 'Non (pair)', 'Galop 3']
      ]
    },
    sections: [
      {
        titre: 'Les figures simples étudiées au Galop 2',
        texte: 'Le Galop 2 pose les quatre tracés fondamentaux qui permettent de quitter la piste et de changer de sens sans gêner la reprise. Le cercle utilise toute la largeur du manège (20 m) tandis que la volte est un cercle plus serré (généralement 10 m) qui demande davantage de précision dans le regard et les aides. La diagonale relie deux lettres situées près des coins opposés (par exemple K–X–M ou H–X–F) et change systématiquement de main. Le doubler traverse le manège en ligne droite dans la longueur (A–C) ou la largeur (E–B) : il permet de vérifier la rectitude du cheval.',
        points: [
          'Sur une diagonale, quitte la piste juste après le coin et retrouve la piste avant le coin opposé.',
          'Sur un cercle de 20 m en A ou en C, le tracé reste bien rond sans « couper » les quarts de cercle.',
          'Avant chaque figure, porte ton regard vers le point suivant : tes épaules et ton cheval suivront.'
        ]
      },
      {
        titre: 'Les figures combinées du Galop 3',
        texte: 'Au Galop 3, les figures associent courbe et ligne droite. La demi-volte commence par un demi-cercle qui s’éloigne de la piste, puis revient en oblique droite : tu changes ainsi de main. La demi-volte renversée réalise exactement le mouvement inverse : tu quittes d’abord la piste en oblique, puis tu fais un demi-cercle pour la retrouver en sens contraire. Enfin, la serpentine enchaîne plusieurs boucles (demi-cercles égaux) séparées par de courtes lignes droites perpendiculaires aux grands côtés.',
        points: [
          'Astuce serpentine : nombre impair de boucles (3, 5) = changement de main ; nombre pair (2, 4) = même main.',
          'Sur une demi-volte, pense à changer de diagonal au trot enlevé au moment où tu repars dans l’autre sens.',
          'Soigne le passage droit entre deux boucles de serpentine avant de changer d’incurvation.'
        ]
      },
      {
        titre: 'Règles de priorité et sécurité pendant les figures',
        texte: 'Tracer une figure en reprise demande d’anticiper la trajectoire des autres cavaliers. À allures égales, la priorité appartient au cavalier à main gauche, et deux chevaux qui se croisent passent toujours main gauche contre main gauche. Entre deux allures différentes, l’allure supérieure (galop > trot > pas) est prioritaire et garde la piste extérieure. Un cavalier qui effectue un cercle ou s’arrête veille toujours à ne pas couper la route d’un cheval qui suit la piste.',
        points: [
          'Annonce clairement ou anticipe ta sortie de piste en regardant loin devant.',
          'Garde au moins une longueur de cheval entre toi et le cheval précédent.',
          'Pour maîtriser les repères exacts de départ et d’arrivée, consulte aussi le guide des lettres de manège.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Confondre volte et demi-volte.', correction: 'La volte est un petit cercle complet (même main) ; la demi-volte est un demi-cercle suivi d’une oblique (changement de main).' },
      { erreur: 'Raccourcir la diagonale en visant directement le coin.', correction: 'La diagonale relie les lettres situées à 6 m des coins (K–M, H–F, M–K, F–H) en passant par le centre X.' },
      { erreur: 'Oublier la ligne droite entre deux boucles de serpentine.', correction: 'Redresse brièvement ton cheval perpendiculairement à la piste avant de changer de pli pour la boucle suivante.' },
      { erreur: 'Oublier le changement de diagonal en changeant de main au trot enlevé.', correction: 'À la fin d’une diagonale ou d’une demi-volte, reste assis un temps de plus pour repartir sur le bon diagonal.' }
    ],
    faq: [
      { q: 'Quelles figures de manège changent de main ?', r: 'La diagonale, la demi-volte, la demi-volte renversée et les serpentines à nombre impair de boucles (comme la serpentine à 3 boucles) font changer de main. Un doubler peut aussi changer de main si l’on repart dans le sens opposé à la sortie.' },
      { q: 'Quelle est la différence entre un cercle et une volte ?', r: 'Le cercle mesure généralement 20 m (ou 15 m) de diamètre, tandis que la volte est un cercle plus petit de 8 à 10 m de diamètre. Aucune des deux figures ne fait changer de main.' },
      { q: 'Quelles figures de manège faut-il connaître au Galop 2 et au Galop 3 ?', r: 'Le Galop 2 aborde les figures simples (cercle, volte, diagonale, doubler) et les règles de priorité. Le Galop 3 ajoute les figures combinées : demi-volte, demi-volte renversée et serpentine.' }
    ],
    quizUrls: [
      '/galop-3/theorie-equestre/figures-de-manege/',
      '/galop-2/programme-officiel/figures-et-priorites/',
      '/galop-3/parcours-complet/courbes-et-changements-main/',
      '/galop-3/programme-officiel/diagonal-pied-et-parcours/'
    ],
    relatedGuides: ['lettres-de-manege', 'allures-du-cheval-et-bon-diagonal']
  },
  {
    slug: 'lettres-de-manege',
    categorie: 'Manège & tracés',
    niveauxLabel: 'Galops 2 à 5',
    niveaux: [2, 3, 4, 5],
    motsCles: ['lettre', 'manege', 'carriere', 'dressage', 'mnemotechnique', 'piste', 'ligne du milieu', 'reprise'],
    title: 'Lettres de manège : plan 20×40 / 20×60 et mnémotechnique',
    h1: 'Lettres de manège et de carrière : plan, astuces et jeu mémo',
    description: 'Retiens les lettres de manège (A, K, E, H, C, M, B, F et D, L, X, I, G) avec notre plan interactif 20×40 / 20×60, phrases mnémotechniques et jeu mémo.',
    eyebrow: 'OUTIL INTERACTIF · GALOPS 2 À 5',
    intro: 'Les lettres placées autour du manège et de la carrière servent de repères universels pour exécuter les figures et dérouler les reprises de dressage. Utilise notre plan interactif en mode entraînement pour les mémoriser en quelques minutes.',
    reponseRapide: {
      titre: 'L’ordre des lettres à retenir',
      points: [
        'Petit manège 20 × 40 m (tour dans le sens horaire depuis A) : A – K – E – H – C – M – B – F.',
        'Grand manège 20 × 60 m : ajout des 4 lettres intermédiaires V, S, R et P (A – K – V – E – S – H – C – M – R – B – P – F).',
        'Ligne du milieu (imaginaire, de A vers C) : D – L – X – I – G, avec X au centre exact.'
      ]
    },
    outil: 'lettres-manege',
    tableau: {
      titre: 'Phrases mnémotechniques efficaces',
      colonnes: ['Zone', 'Suite de lettres', 'Phrase mnémotechnique'],
      lignes: [
        ['Tour complet (20×40)', 'A – K – E – H – C – M – B – F', 'À Kourou, En Haut, Chaque Matin Beaucoup Fument (ou : Attention, Kangourou Enragé Hurlant Contre Mon Beau Frère)'],
        ['Grand côté gauche (20×60)', 'K – V – E – S – H', 'Karine Va Étriller Son Hongre'],
        ['Grand côté droit (20×60)', 'F – P – B – R – M', 'Faut Pas Bourrer, Ralentis-Moi'],
        ['Ligne du milieu (de A à C)', 'A – D – L – X – I – G – C', 'Attention, Dans La croiX Il Gèle Constamment']
      ]
    },
    sections: [
      {
        titre: 'Comment se repérer entre A, C et le centre X',
        texte: 'Dans toute carrière normalisée, la lettre A marque l’entrée (petit côté bas) et la lettre C lui fait face (petit côté haut, là où siège habituellement le jury en dressage). La lettre X n’est pas affichée au mur : c’est le point central imaginaire situé à l’intersection de la ligne du milieu (A–C), de la largeur centrale (E–B) et des deux grandes diagonales (H–F et K–M).',
        points: [
          'En entrant par A à main gauche, tu longes d’abord F, B puis M ; à main droite, tu passes par K, E puis H.',
          'Les lettres d’angle (K, H, M, F) sont placées à 6 m des coins, jamais exactement dans l’angle.',
          'Les lettres E et B se trouvent exactement au milieu des deux grands côtés.'
        ]
      },
      {
        titre: 'Différence entre un manège 20 × 40 m et une carrière 20 × 60 m',
        texte: 'Le rectangle 20 × 40 m (8 lettres sur la piste + 5 lettres imaginaires au centre) est le plus courant en poney-club et pour les reprises Club et Galops 2 à 4. Le grand rectangle 20 × 60 m ajoute quatre lettres sur les grands côtés : V et S encadrent E à gauche ; P et R encadrent B à droite. La ligne du milieu reste identique : D, L, X, I, G.',
        points: [
          'En 20 × 40 m, L et I sont alignées avec les cercles de 20 m ; en 20 × 60 m, elles correspondent respectivement à V–P et S–R.',
          'Les points D et G sont situés sur la ligne du milieu, alignés avec les lettres d’angle K–F et H–M.',
          'Tu peux basculer entre 20 × 40 m et 20 × 60 m dans le schéma interactif ci-dessus et imprimer la page pour réviser.'
        ]
      },
      {
        titre: 'Méthode rapide pour ne plus confondre les côtés',
        texte: 'Pour éviter d’inverser K–E–H et F–B–M lors d’une reprise ou d’un examen théorique, visualise toujours ta position au moment où tu entres en A face au jury en C. À ta gauche se trouve le côté « K–E–H » (avec V et S en 60 m) ; à ta droite se trouve le côté « F–B–M » (avec P et R en 60 m). Entraîne-toi ensuite avec le mode « Masquer les lettres » ci-dessus jusqu’à obtenir un sans-faute.',
        points: [
          'Dessine un rectangle sur une feuille blanche et replace les 8 lettres en 20 secondes.',
          'Trace mentalement une diagonale H–X–F puis K–X–M pour vérifier les vis-à-vis.',
          'Associe ce repérage au guide des figures de manège pour visualiser chaque tracé.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Inverser le côté gauche (K–E–H) et le côté droit (F–B–M).', correction: 'Place-toi toujours dos à A, face à C : K est à ta gauche, F est à ta droite.' },
      { erreur: 'Oublier l’ordre de la ligne du milieu D–L–X–I–G.', correction: 'Retiens la phrase « Attention Dans La croiX Il Gèle Constamment » de l’entrée A vers C.' },
      { erreur: 'Placer K, F, H et M tout au fond des coins.', correction: 'Les quatre lettres d’angle sont situées à 6 mètres des coins sur les grands côtés.' },
      { erreur: 'Confondre les dimensions du petit et du grand rectangle.', correction: 'Les deux font 20 m de large ; seule la longueur passe de 40 m (8 lettres) à 60 m (12 lettres).' }
    ],
    faq: [
      { q: 'Dans quel ordre sont placées les lettres de manège ?', r: 'En partant de l’entrée A dans le sens des aiguilles d’une montre : A, K, E, H, C, M, B, F pour un manège de 20×40 m, et A, K, V, E, S, H, C, M, R, B, P, F pour un rectangle de 20×60 m.' },
      { q: 'Quelles sont les lettres de la ligne du milieu ?', r: 'De A vers C, les cinq lettres imaginaires de la ligne du milieu sont D, L, X (au centre exact), I et G.' },
      { q: 'À quel Galop faut-il connaître les lettres de manège ?', r: 'On commence à les utiliser dès les Galops 2 et 3 pour les figures simples, puis leur maîtrise complète est attendue pour dérouler des reprises de dressage en autonomie aux Galops 4 et 5.' }
    ],
    quizUrls: [
      '/galop-3/theorie-equestre/figures-de-manege/',
      '/galop-2/programme-officiel/figures-et-priorites/',
      '/galop-3/parcours-complet/courbes-et-changements-main/'
    ],
    relatedGuides: ['figures-de-manege', 'allures-du-cheval-et-bon-diagonal']
  },
  {
    slug: 'parties-du-corps-du-cheval',
    categorie: 'Anatomie & connaissances',
    niveauxLabel: 'Galops 1 à 3',
    niveaux: [1, 2, 3],
    motsCles: ['partie', 'corps', 'anatomie', 'membre', 'tete', 'garrot', 'croupe', 'boulet', 'jarret', 'paturon', 'canon'],
    title: 'Parties du corps du cheval : schémas Galops 1, 2 et 3',
    h1: 'Parties du corps du cheval : schémas complets (Galops 1, 2 et 3)',
    description: 'Révise toutes les parties du corps du cheval avec nos planches illustrées, le filtre par niveau (Galop 1, Galop 2, Galop 3) et nos quiz corrigés d’anatomie.',
    eyebrow: 'ANATOMIE ILLUSTRÉE · GALOPS 1 À 3',
    intro: 'Connaître les parties extérieures du cheval est l’un des premiers thèmes évalués en théorie, du Galop 1 au Galop 3. Découvre les trois grandes régions du corps, nos planches numérotées et le tableau filtrable selon ton niveau.',
    reponseRapide: {
      titre: 'Les 3 grandes régions à connaître en premier',
      points: [
        'Avant-main (devant le cavalier) : tête, encolure, garrot, poitrail, épaules et membres antérieurs.',
        'Corps (sous le cavalier) : dos, rein, côtes, flancs, ventre et passage de sangle.',
        'Arrière-main (le moteur derrière le cavalier) : croupe, hanches, queue et membres postérieurs.'
      ]
    },
    planches: [
      {
        src: '/assets/diagramme-g1-principal-v2.webp',
        alt: 'Schéma des grandes parties extérieures du cheval vu de profil (Galop 1)',
        legende: 'Repères principaux du corps du cheval (Galop 1) : avant-main, corps et arrière-main.',
        reperes: ['1. Tête et chanfrein', '2. Encolure', '3. Garrot', '4. Dos', '5. Croupe', '6. Épaule', '7. Poitrail', '8. Ventre', '9. Membre antérieur', '10. Queue', '11. Crinière', '12. Attache de la queue']
      },
      {
        src: '/assets/diagramme-g3-membres.webp',
        alt: 'Schéma détaillé des membres antérieur et postérieur du cheval (Galops 2 et 3)',
        legende: 'Détail des membres antérieurs et postérieurs (Galops 2 et 3) : genou vs jarret, canon, boulet, paturon et couronne.',
        reperes: ['Avant-bras / Jambe', 'Genou (antérieur) vs Jarret (postérieur)', 'Canon et tendons', 'Boulet et fanon', 'Paturon et couronne', 'Sabot']
      }
    ],
    outil: 'parties-corps-filtre',
    sections: [
      {
        titre: 'Ce qui est attendu au Galop 1 : les repères généraux',
        texte: 'Au Galop 1, il s’agit de savoir montrer et nommer les grandes zones du cheval qui servent au quotidien : pour poser le licol, brosser sans faire mal et placer la selle correctement. Le garrot est un repère fondamental : c’est le relief situé entre la base de l’encolure et le dos qui sert à mesurer la taille du cheval et à positionner la selle.',
        points: [
          'Savoir situer la tête, l’encolure, la crinière, le garrot, le dos, la croupe, le poitrail, l’épaule, le ventre et la queue.',
          'Distinguer les membres antérieurs (à l’avant) et les membres postérieurs (à l’arrière).',
          'Reconnaître les crins : toupet (sur le front), crinière (sur l’encolure) et queue.'
        ]
      },
      {
        titre: 'Ce qui s’ajoute au Galop 2 : la tête et les membres',
        texte: 'Le Galop 2 affine le vocabulaire autour de la tête (pour ajuster le filet) et du bas des membres (pour le pansage et le curage des pieds). C’est à ce niveau qu’il ne faut plus confondre le genou, situé sur le membre antérieur, avec le jarret, situé sur le membre postérieur. Sous ces articulations, on retrouve le même enchaînement sur les quatre membres : canon, boulet, paturon, couronne et sabot.',
        points: [
          'Sur la tête : nuque, front, chanfrein, naseaux, bout du nez, lèvres, menton, auge et ganaches.',
          'Sur les membres : épaule, bras, coude, avant-bras, genou (antérieur) / cuisse, grasset, jambe, jarret (postérieur).',
          'En bas des quatre membres : canon, boulet, paturon, couronne, sabot et châtaigne à la face interne.'
        ]
      },
      {
        titre: 'L’approfondissement du Galop 3 : précisions utiles aux soins',
        texte: 'Au Galop 3, le cavalier doit repérer des zones plus fines utiles pour le pansage, le matériel et la surveillance du cheval : la gouttière jugulaire le long de l’encolure, le passage de sangle juste derrière les coudes, les reins entre le dos et la croupe, la pointe de l’épaule, la pointe de la hanche, la pointe de la fesse, les tendons à l’arrière du canon et l’ergot situé derrière le boulet.',
        points: [
          'Le passage de sangle doit toujours être propre et vérifié avant de sangler.',
          'La châtaigne (excroissance cornée face interne) et l’ergot (derrière le boulet) sont des vestiges anatomiques.',
          'Les tendons fléchisseurs longent l’arrière du canon : zone sensible à inspecter après le travail.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Confondre le genou et le jarret.', correction: 'Le genou est uniquement sur le membre antérieur ; l’articulation correspondante sur le postérieur s’appelle le jarret.' },
      { erreur: 'Confondre le boulet et le paturon.', correction: 'Le boulet est l’articulation arrondie sous le canon ; le paturon est la partie oblique située entre le boulet et la couronne.' },
      { erreur: 'Situer les reins au niveau des côtes.', correction: 'Les reins prolongent le dos juste avant la croupe, derrière la zone où repose la selle.' },
      { erreur: 'Confondre le chanfrein et le front.', correction: 'Le front se situe entre les yeux et le toupet ; le chanfrein descend du front jusqu’au bout du nez.' }
    ],
    faq: [
      { q: 'Quelles sont les trois grandes parties du corps du cheval ?', r: 'Le corps du cheval se divise en trois régions : l’avant-main (tête, encolure, garrot, épaules, antérieurs), le corps (dos, reins, côtes, flancs, ventre) et l’arrière-main (croupe, hanches, queue, postérieurs).' },
      { q: 'Dans quel ordre descend-on le long du bas d’un membre ?', r: 'En descendant sous le genou (antérieur) ou le jarret (postérieur), on trouve dans l’ordre : le canon, le boulet, le paturon, la couronne et le sabot.' },
      { q: 'Quelle est la différence entre la châtaigne et l’ergot ?', r: 'La châtaigne est une petite plaque cornée située sur la face interne des membres (au-dessus du genou et sous le jarret), alors que l’ergot est une petite corne cachée dans les poils du fanon à l’arrière du boulet.' }
    ],
    quizUrls: [
      '/galop-1/connaitre-le-cheval/parties-du-corps/',
      '/galop-2/parcours-complet/tete-et-membres-en-detail/',
      '/galop-3/anatomie-et-robes/parties-du-corps-approfondi/',
      '/galop-3/parcours-complet/anatomie-membres-reperes/'
    ],
    relatedGuides: ['anatomie-sabot-pied-du-cheval', 'robes-du-cheval-et-marques-blanches']
  },
  {
    slug: 'robes-du-cheval-et-marques-blanches',
    categorie: 'Anatomie & connaissances',
    niveauxLabel: 'Galops 1 à 5',
    niveaux: [1, 2, 3, 4, 5],
    motsCles: ['robe', 'alezan', 'bai', 'noir', 'gris', 'pie', 'isabelle', 'palomino', 'balzane', 'marque blanche', 'epi', 'signalement', 'livret'],
    title: 'Robes du cheval, marques en tête et balzanes (G1–G5)',
    h1: 'Robes du cheval, marques blanches et balzanes : tableau complet',
    description: 'Tableau filtrable des robes du cheval (noir, alezan, bai, gris, isabelle, palomino, pie), marques en tête et hauteurs de balzanes pour les Galops 1 à 5.',
    eyebrow: 'GUIDE ILLUSTRÉ · GALOPS 1 À 5',
    intro: 'Des trois robes de base du Galop 1 jusqu’au signalement complet des Galops 4 et 5, les robes et marques blanches permettent d’identifier précisément chaque cheval. Explore notre tableau filtrable, nos planches et l’échelle des balzanes.',
    reponseRapide: {
      titre: 'La règle d’or pour ne plus confondre les 3 robes de base',
      points: [
        'Noir : poils et crins entièrement noirs.',
        'Alezan : poils et crins fauves/roux (jamais de crins ni de bas de membres noirs).',
        'Bai : poils fauves à marron AVEC crins, bout du nez et bas des membres noirs.'
      ]
    },
    planches: [
      {
        src: '/assets/diagramme-g1-robes.webp',
        alt: 'Planche comparative des trois robes de base du cheval : noir, alezan et bai',
        legende: 'Les trois robes de base du Galop 1 : regarde toujours la couleur des crins et du bas des membres pour distinguer alezan et bai.',
        reperes: ['Noir : corps et crins noirs', 'Alezan : corps et crins roux/fauves', 'Bai : corps marron + crins et extrémités noirs']
      },
      {
        src: '/assets/diagramme-g3-balzanes.webp',
        alt: 'Planche des hauteurs de balzanes sur le membre du cheval (Galop 3)',
        legende: 'Classification des balzanes selon la hauteur atteinte par les poils blancs depuis le sabot.',
        reperes: ['Trace / Principe de balzane', 'Petite balzane (jusqu’au boulet)', 'Balzane (mi-canon)', 'Grande balzane (genou / jarret)', 'Balzane haut chaussée (au-dessus)']
      }
    ],
    outil: 'robes-filtre',
    sections: [
      {
        titre: 'Comment reconnaître les principales familles de robes',
        texte: 'La nomenclature utilisée en France distingue les robes simples (une couleur uniforme de poils), les robes composées ou mélangées (poils blancs mêlés à des poils colorés, comme le gris, l’aubère ou le rouan), les robes diluées (isabelle, palomino, crème, souris) et les robes à plages blanches ou tachetées (pie et tacheté/appaloosa). Pour identifier une robe sans erreur, observe toujours trois zones dans l’ordre : la peau (foncée ou rose), la couleur des poils du corps, puis la couleur des crins et des extrémités.',
        points: [
          'Isabelle = corps jaune/sable avec crins et membres noirs (dilution du bai).',
          'Palomino = corps doré avec crins blancs ou crème (dilution de l’alezan).',
          'Gris = naît foncé puis s’éclaircit avec l’âge (peau foncée, contrairement au cheval crème ou blanc).'
        ]
      },
      {
        titre: 'Les marques blanches en tête (front et chanfrein)',
        texte: 'Les marques blanches en tête sont situées sur le front et le chanfrein et figurent dans le livret signalétique du cheval. On les nomme de la plus petite à la plus étendue : quelques poils en tête, en-tête (ou pelote, étoile, losange selon la forme), liste (bande verticale le long du chanfrein, étroite, large ou interrompue), boit dans son blanc (lorsque le blanc englobe les lèvres/naseaux) et belle face (très large plage couvrant presque toute la face). Le ladre désigne une zone de peau rose dépigmentée autour des naseaux ou des lèvres.',
        points: [
          'Une pelote est une tache ronde isolée sur le front ; une liste descend sur le chanfrein.',
          'Le ladre concerne la couleur de la peau (rose), indépendamment de la longueur des poils.',
          'Les épis (tourbillons de poils) complètent le signalement graphique sur le livret.'
        ]
      },
      {
        titre: 'Les balzanes : repérer exactement la hauteur sur le membre',
        texte: 'Une balzane est une marque blanche située au bas d’un membre. Pour lui donner le bon nom à l’examen du Galop 3, repère jusqu’à quelle articulation monte le blanc : principe ou trace de balzane (juste au-dessus du sabot/couronne), petite balzane (englobe le boulet), balzane (monte vers le milieu du canon), grande balzane (atteint le genou ou le jarret) et balzane haut chaussée (dépasse le genou ou le jarret). Des petites taches noires en couronne sur une balzane s’appellent des herminures.',
        points: [
          'Un bracelet est une bande blanche qui entoure le membre sans descendre jusqu’au sabot.',
          'La hauteur se lit toujours en partant du sabot vers le haut du membre.',
          'Au Galop 4 et 5, on vérifie que le signalement réel correspond au livret du cheval.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Confondre un cheval gris clair avec un cheval blanc ou crème.', correction: 'Le cheval gris a la peau foncée (gris foncé autour des naseaux et des yeux) et blanchit avec l’âge.' },
      { erreur: 'Appeler « alezan » un cheval marron aux crins noirs.', correction: 'Dès que les crins et le bas des membres sont noirs sur un corps fauve/marron, c’est un bai.' },
      { erreur: 'Confondre isabelle et palomino.', correction: 'Retiens : Isabelle = extrémités noires ; Palomino = crins clairs (blancs/crème).' },
      { erreur: 'Estimer la balzane sans repère articulaire.', correction: 'Utilise les repères fixes : boulet (petite balzane), mi-canon (balzane), genou/jarret (grande balzane).' }
    ],
    faq: [
      { q: 'Quelles sont les trois robes de base demandées au Galop 1 ?', r: 'Les trois robes de base étudiées au Galop 1 sont le noir, l’alezan et le bai.' },
      { q: 'Quelle est la différence entre une liste et une pelote ?', r: 'La pelote est une marque blanche ronde isolée sur le front, alors que la liste est une bande blanche verticale qui descend le long du chanfrein.' },
      { q: 'Comment classer les balzanes de la plus petite à la plus grande ?', r: 'Du bas vers le haut : trace/principe de balzane, petite balzane (jusqu’au boulet), balzane (mi-canon), grande balzane (jusqu’au genou ou au jarret) et balzane haut chaussée (au-dessus).' }
    ],
    quizUrls: [
      '/galop-1/parcours-complet/reconnaitre-noir-alezan-bai/',
      '/galop-2/robes-du-cheval/robes-de-base/',
      '/galop-2/robes-du-cheval/marques-blanches/',
      '/galop-3/anatomie-et-robes/robes-et-declinaisons/',
      '/galop-3/parcours-complet/marques-membres-et-epis/',
      '/galop-4/theorie-avancee/robes-complexes/'
    ],
    relatedGuides: ['parties-du-corps-du-cheval', 'plantes-toxiques-et-constantes-cheval']
  },
  {
    slug: 'parties-de-la-selle-et-du-filet',
    categorie: 'Matériel & soins',
    niveauxLabel: 'Galops 2 à 4',
    niveaux: [1, 2, 3, 4],
    motsCles: ['selle', 'filet', 'bridon', 'mors', 'etriviere', 'etrier', 'sangle', 'tetiere', 'muserolle', 'sous-gorge', 'frontal', 'pommeau', 'troussequin', 'quartier'],
    title: 'Parties de la selle et du filet : schémas et réglages',
    h1: 'Parties de la selle et du filet : schémas annotés et ajustement',
    description: 'Apprends toutes les parties de la selle et du filet avec nos schémas SVG annotés, tableaux récapitulatifs, règles d’ajustement et quiz corrigés (Galops 2 à 4).',
    eyebrow: 'HARNACHEMENT · GALOPS 2 À 4',
    intro: 'Savoir nommer chaque pièce du filet et de la selle est indispensable pour préparer son cheval, régler le matériel en sécurité et réussir la théorie des Galops 2, 3 et 4. Retrouve nos schémas annotés et la checklist d’ajustement.',
    reponseRapide: {
      titre: 'Repères rapides selle & filet',
      points: [
        'Selle (de l’avant vers l’arrière) : pommeau, siège, troussequin ; sur le côté : petits quartiers, couteaux d’étrivières, quartiers, taquets, étrivières, étriers, contre-sanglons et sangle.',
        'Filet (du haut vers le bas) : têtière, frontal, sous-gorge, montants du filet, montants de muserolle, muserolle, mors et rênes.',
        'Réglage clé : un poing (4 doigts) sous la sous-gorge, deux doigts sous la muserolle française, 1 à 2 petits plis aux commissures des lèvres.'
      ]
    },
    outil: 'schemas-selle-filet',
    tableau: {
      titre: 'Les pièces essentielles de la selle et du filet',
      colonnes: ['Équipement', 'Pièce', 'Rôle principal'],
      lignes: [
        ['Selle', 'Pommeau', 'Partie avant surélevée qui dégage le garrot'],
        ['Selle', 'Siège', 'Partie centrale creuse où s’assoit le cavalier'],
        ['Selle', 'Troussequin', 'Rebord arrière qui encadre l’assiette'],
        ['Selle', 'Quartiers & taquets', 'Pans latéraux qui protègent les jambes et aident à les fixer'],
        ['Selle', 'Couteaux d’étrivières', 'Pièces métalliques sous les petits quartiers où s’accrochent les étrivières'],
        ['Selle', 'Contre-sanglons & sangle', 'Lanières sous les quartiers permettant de fixer la sangle'],
        ['Selle', 'Matelassures', 'Coussins rembourrés sous la selle protégeant le dos et la colonne'],
        ['Filet', 'Têtière', 'Passée derrière les oreilles, elle supporte l’ensemble du filet'],
        ['Filet', 'Frontal', 'Passe sur le front et empêche la têtière de glisser en arrière'],
        ['Filet', 'Sous-gorge', 'Passe sous l’auge et empêche le filet de basculer vers l’avant'],
        ['Filet', 'Montants du filet', 'Relient la têtière aux anneaux du mors'],
        ['Filet', 'Muserolle', 'Entoure le chanfrein pour stabiliser le filet (réglée sans serrer)'],
        ['Filet', 'Mors & rênes', 'Transmettent avec tact les indications des mains du cavalier']
      ]
    },
    sections: [
      {
        titre: 'Bien ajuster le filet sans gêner le cheval',
        texte: 'Un filet mal réglé crée de l’inconfort et perturbe la communication. Vérifie systématiquement quatre points après avoir bridé : les oreilles doivent être libres derrière la têtière et devant le frontal (qui ne doit pas comprimer la base des oreilles) ; la sous-gorge doit laisser passer la largeur d’un poing (environ 4 doigts) pour ne pas gêner la respiration à la flexion ; la muserolle française se place à environ deux doigts sous l’apophyse zygomatique et laisse passer deux doigts entre le cuir et le chanfrein ; enfin, le mors repose sur les barres sans cogner les dents.',
        points: [
          'Vérifie que les montants sont réglés au même trou à gauche et à droite.',
          'Assure-toi que tous les cuirs sont bien glissés dans leurs passants.',
          'Nettoie le mors à l’eau claire après chaque séance pour le confort et l’hygiène du cheval.'
        ]
      },
      {
        titre: 'Poser et régler la selle correctement',
        texte: 'Avant de seller, brosse soigneusement le dos et le passage de sangle. Pose le tapis légèrement en avant puis fais-le glisser vers l’arrière dans le sens du poil, et dégarrotte-le franchement dans la gouttière de la selle pour libérer le garrot et la colonne vertébrale. La selle se place derrière la pointe de l’épaule afin de ne pas bloquer le mouvement des antérieurs. Sangle progressivement, en vérifiant qu’aucun pli de peau n’est pincé derrière les coudes.',
        points: [
          'Les matelassures et la gouttière empêchent la selle d’appuyer directement sur la colonne vertébrale.',
          'Les couteaux d’étrivières restent ouverts (sécurité en cas de chute) et cachés sous les petits quartiers.',
          'Au Galop 3, tu apprends à démonter, nettoyer au savon glycériné et remonter entièrement un filet.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Confondre le pommeau et le troussequin.', correction: 'Le pommeau est à l’avant (au-dessus du garrot) ; le troussequin est à l’arrière de la selle.' },
      { erreur: 'Serrer trop fort la sous-gorge ou la muserolle.', correction: 'Garde toujours la place d’un poing sous la sous-gorge et de deux doigts sous la muserolle.' },
      { erreur: 'Oublier de dégarrotter le tapis.', correction: 'Soulève toujours le tapis à l’avant sous le pommeau avant de sangler pour éviter toute compression du garrot.' },
      { erreur: 'Confondre les montants du filet et les montants de muserolle.', correction: 'Les montants du filet descendent jusqu’au mors ; ceux de la muserolle soutiennent la muserolle autour du chanfrein.' }
    ],
    faq: [
      { q: 'Quelles sont les principales parties du filet ?', r: 'Le filet comprend la têtière, le frontal, la sous-gorge, les montants du filet, la muserolle (et ses montants), le mors et les rênes.' },
      { q: 'Comment vérifier le réglage de la sous-gorge ?', r: 'Une fois bouclée sous l’auge, tu dois pouvoir passer facilement un poing (environ quatre doigts) entre la sous-gorge et la gorge du cheval.' },
      { q: 'À quoi servent les couteaux d’étrivières ?', r: 'Situés sous les petits quartiers de la selle, ce sont les supports métalliques sur lesquels on glisse les étrivières ; leur système ouvert permet à l’étrivière de se détacher en cas de chute.' }
    ],
    quizUrls: [
      '/galop-2/prendre-soin-du-cheval/le-filet-et-la-selle/',
      '/galop-3/parcours-complet/demonter-nettoyer-filet/',
      '/galop-4/le-materiel/parties-de-la-selle/',
      '/galop-4/le-materiel/les-mors/',
      '/galop-4/parcours-complet/ajustement-filet-action-main/'
    ],
    relatedGuides: ['parties-du-corps-du-cheval', 'figures-de-manege']
  },
  {
    slug: 'allures-du-cheval-et-bon-diagonal',
    categorie: 'Locomotion & technique',
    niveauxLabel: 'Galops 1, 3 & 4',
    niveaux: [1, 3, 4, 6],
    motsCles: ['allure', 'pas', 'trot', 'galop', 'mecanisme', 'diagonal', 'trotter', 'temps', 'suspension', 'pied du galop', 'bipede'],
    title: 'Allures du cheval : mécanisme et bon diagonal (G1–G4)',
    h1: 'Allures du cheval (pas, trot, galop) : mécanisme et bon diagonal',
    description: 'Mécanisme du pas (4 temps), du trot (2 temps + bon diagonal) et du galop (3 temps + suspension) : visualiseur interactif des battues et quiz Galops 1 à 4.',
    eyebrow: 'LOCOMOTION INTERACTIVE · GALOPS 1 À 4',
    intro: 'Le mécanisme des allures revient du Galop 1 au Galop 4 (puis au Galop 6 avec le reculer). Teste notre visualiseur interactif des battues et le vérificateur de bon diagonal pour maîtriser définitivement l’ordre des posers.',
    reponseRapide: {
      titre: 'Résumé des 3 allures naturelles',
      points: [
        'Pas : allure marchée, symétrique, à 4 temps égaux, sans phase de suspension.',
        'Trot : allure sautée, symétrique, à 2 temps par bipèdes diagonaux + phase de suspension.',
        'Galop : allure sautée, dissymétrique, à 3 temps + phase de suspension (galop à droite ou à gauche).'
      ]
    },
    planches: [
      {
        src: '/assets/diagramme-g4-galop-gauche.webp',
        alt: 'Décomposition du mécanisme du galop à gauche en trois temps plus suspension (Galop 4)',
        legende: 'Mécanisme du galop à gauche (Galop 4) : 1. Postérieur droit · 2. Bipède diagonal (PG + AD) · 3. Antérieur gauche · Phase de suspension.',
        reperes: ['1er temps : postérieur externe (PD)', '2e temps : diagonal (PG + AD)', '3e temps : antérieur interne de tête (AG)', 'Phase de suspension']
      }
    ],
    outil: 'allures-visualiseur',
    tableau: {
      titre: 'Tableau comparatif des allures naturelles',
      colonnes: ['Allure', 'Nombre de temps', 'Symétrie', 'Suspension', 'Niveau'],
      lignes: [
        ['Pas', '4 temps égaux', 'Symétrique', 'Non (marchée)', 'Galop 1 & 3'],
        ['Trot', '2 temps (bipèdes diagonaux)', 'Symétrique', 'Oui (sautée)', 'Galop 1 & 3'],
        ['Galop', '3 temps + suspension', 'Dissymétrique (pied droit / gauche)', 'Oui (sautée)', 'Galop 1 & 4'],
        ['Reculer', '2 temps (bipèdes diagonaux)', 'Symétrique', 'Non (marchée)', 'Galop 6']
      ]
    },
    sections: [
      {
        titre: 'Le mécanisme du pas (4 temps) et du trot (2 temps) — Galop 3',
        texte: 'Au pas, le cheval pose ses quatre pieds l’un après l’autre sans jamais quitter complètement le sol : par exemple postérieur gauche, antérieur gauche, postérieur droit, antérieur droit. C’est une allure à quatre temps, symétrique et marchée. Au trot, les membres fonctionnent par paires opposées appelées bipèdes diagonaux (antérieur gauche + postérieur droit, puis antérieur droit + postérieur gauche), séparés par un temps de suspension où les quatre pieds quittent le sol.',
        points: [
          'Un bipède diagonal associe toujours un antérieur et le postérieur opposé.',
          'Une foulée correspond au cycle complet des mouvements des membres avant de retrouver la même phase.',
          'Le pas n’a pas de temps de suspension : le cheval a toujours au moins deux pieds au sol.'
        ]
      },
      {
        titre: 'Trotter sur le bon diagonal au trot enlevé — Galop 3',
        texte: 'En manège ou en carrière, on trotte sur le bon diagonal pour accompagner l’équilibre du cheval dans les courbes et faciliter l’engagement du postérieur intérieur. La règle simple : tu te lèves quand l’épaule extérieure (l’antérieur extérieur) se porte vers l’avant, et tu t’assois quand elle recule / se pose. Ainsi, à main gauche tu suis l’antérieur droit ; à main droite tu suis l’antérieur gauche.',
        points: [
          'Pour vérifier sans te pencher : jette un bref coup d’œil discret à l’épaule côté mur (extérieure).',
          'Pour changer de diagonal : reste assis un temps de plus (deux temps assis de suite) puis reprends le rythme.',
          'À chaque changement de main (diagonale, demi-volte), pense à changer de diagonal.'
        ]
      },
      {
        titre: 'Le mécanisme du galop à droite et à gauche — Galop 4',
        texte: 'Le galop est une allure dissymétrique à trois temps suivie d’une phase de suspension. On dit que le cheval galope « à droite » lorsque l’antérieur droit se pose en dernier et va plus loin devant (c’est l’antérieur de tête) : le cheval pose 1) le postérieur gauche, 2) le bipède diagonal gauche (postérieur droit + antérieur gauche), 3) l’antérieur droit, puis vient la suspension. Pour le galop à gauche, on inverse tout : 1) postérieur droit, 2) diagonal droit (postérieur gauche + antérieur droit), 3) antérieur gauche, puis suspension.',
        points: [
          'À main droite sur une courbe, le galop « à juste » est le galop à droite (antérieur intérieur en tête).',
          'Au galop « à faux » (contre-galop volontaire au Galop 6), c’est l’antérieur extérieur qui est en tête.',
          'Retiens l’astuce : le galop commence toujours par le postérieur opposé au pied du galop.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Dire que le galop est une allure à 4 temps.', correction: 'Le galop courant est une allure à 3 temps suivis d’une phase de suspension.' },
      { erreur: 'Regarder ses genoux ou pencher le buste pour vérifier son diagonal.', correction: 'Garde le buste droit et jette juste un coup d’œil rapide vers l’épaule extérieure.' },
      { erreur: 'Croire qu’on commence le galop à droite par le postérieur droit.', correction: 'Au galop à droite, le 1er temps est le postérieur GAUCHE (opposé à l’antérieur droit qui termine la foulée).' },
      { erreur: 'Oublier la phase de suspension au trot.', correction: 'Le trot est bien une allure sautée : il comporte deux phases de suspension par foulée.' }
    ],
    faq: [
      { q: 'Comment savoir si je suis sur le bon diagonal au trot enlevé ?', r: 'Tu es sur le bon diagonal lorsque tu te lèves au moment où l’épaule extérieure (côté mur/lisse) avance, et que tu t’assois quand elle recule. À main gauche, tu regardes l’épaule droite ; à main droite, l’épaule gauche.' },
      { q: 'Comment changer de diagonal au trot enlevé ?', r: 'Il suffit de rester assis un temps de trot supplémentaire (deux battues assises de suite) avant de te relever : ton rythme s’inverse immédiatement.' },
      { q: 'Quel est l’ordre des posers au galop à droite ?', r: '1er temps : postérieur gauche ; 2e temps : bipède diagonal (postérieur droit + antérieur gauche) ; 3e temps : antérieur droit ; puis phase de suspension.' }
    ],
    quizUrls: [
      '/galop-1/connaitre-le-cheval/les-allures/',
      '/galop-3/theorie-equestre/mecanisme-des-allures/',
      '/galop-3/programme-officiel/diagonal-pied-et-parcours/',
      '/galop-4/theorie-avancee/mecanisme-du-galop/',
      '/galop-4/parcours-complet/pied-du-galop-et-dissociation/'
    ],
    relatedGuides: ['figures-de-manege', 'lettres-de-manege']
  },
  {
    slug: 'anatomie-sabot-pied-du-cheval',
    categorie: 'Soins & hippologie',
    niveauxLabel: 'Galops 3 & 6',
    niveaux: [2, 3, 6],
    motsCles: ['sabot', 'pied', 'fer', 'ferrure', 'fourchette', 'sole', 'paroi', 'pince', 'mamelle', 'quartier', 'talon', 'naviculaire', 'marechal', 'curer'],
    title: 'Anatomie du sabot et du pied du cheval (Galops 3 & 6)',
    h1: 'Anatomie du sabot et du pied du cheval : schéma complet et soins',
    description: 'Anatomie du sabot et du pied du cheval : paroi (pince, mamelles, quartiers, talons), sole, fourchette, ligne blanche, structures internes Galop 6 et soins.',
    eyebrow: 'HIPPOLOGIE ILLUSTRÉE · GALOPS 3 & 6',
    intro: '« Pas de pied, pas de cheval » : le pied supporte tout le poids du cheval et joue un rôle majeur d’amortisseur et de pompe circulatoire. Retrouve l’anatomie externe (Galop 3), la face solaire et les structures internes (Galop 6).',
    reponseRapide: {
      titre: 'Les repères clés du sabot à mémoriser',
      points: [
        'Paroi (pied posé, de l’avant vers l’arrière) : pince, mamelles, quartiers, talons.',
        'Face solaire (pied levé) : sole, fourchette (en V), lacunes, barres, ligne blanche et glomes.',
        'Structures internes (Galop 6) : 3e phalange (os du pied), os naviculaire, coussinet plantaire et tissus producteurs de corne.'
      ]
    },
    planches: [
      {
        src: '/assets/diagramme-g6-principal-v2.webp',
        alt: 'Planche d’anatomie du pied et du sabot du cheval : vue externe, dessous du pied et coupe interne',
        legende: 'Vue externe de la paroi, face solaire et coupe interne du pied du cheval (Galops 3 et 6).',
        reperes: ['Paroi : pince, mamelles, quartiers, talons', 'Face solaire : sole, fourchette, barres, ligne blanche', 'Interne : 2e & 3e phalanges, os naviculaire, coussinet plantaire']
      }
    ],
    tableau: {
      titre: 'Anatomie complète du pied du cheval',
      colonnes: ['Zone', 'Élément', 'Rôle / repère', 'Niveau'],
      lignes: [
        ['Paroi (pied posé)', 'Pince', 'Partie avant du sabot, la plus épaisse', 'Galop 2 & 3'],
        ['Paroi (pied posé)', 'Mamelles', 'De chaque côté de la pince', 'Galop 3'],
        ['Paroi (pied posé)', 'Quartiers', 'Parties latérales du sabot (externe et interne)', 'Galop 3'],
        ['Paroi (pied posé)', 'Talons', 'Partie arrière où la paroi se replie pour former les barres', 'Galop 3'],
        ['Face solaire (pied levé)', 'Sole', 'Surface légèrement concave qui protège l’intérieur du pied', 'Galop 2 & 3'],
        ['Face solaire (pied levé)', 'Fourchette', 'Masse cornée élastique en V : amortisseur et retour sanguin', 'Galop 2 & 3'],
        ['Face solaire (pied levé)', 'Ligne blanche', 'Jonction paroi/sole où le maréchal broche les clous', 'Galop 3 & 6'],
        ['Face solaire (pied levé)', 'Barres & glomes', 'Replis de la paroi encadrant la fourchette ; bulbes souples à l’arrière', 'Galop 3 & 6'],
        ['Interne', '3e phalange', 'Os principal enfermé dans la boîte cornée', 'Galop 6'],
        ['Interne', 'Os naviculaire', 'Petit os sésamoïde distal servant de poulie au tendon fléchisseur profond', 'Galop 6'],
        ['Interne', 'Coussinet plantaire', 'Masse fibro-élastique au-dessus de la fourchette qui amortit les chocs', 'Galop 6']
      ]
    },
    sections: [
      {
        titre: 'Reconnaître les zones de la paroi et du dessous du pied (Galop 3)',
        texte: 'La boîte cornée (le sabot) pousse en continu depuis le bourrelet périoplique et le bourrelet principal (couronne), à raison d’environ un centimètre par mois. Pied posé, la paroi se divise d’avant en arrière en pince, mamelles, quartiers et talons. Pied levé, la face solaire dévoile la sole concave, la fourchette élastique en forme de V encadrée par les lacunes latérales et la lacune médiane, les barres qui renforcent l’arrière du pied, ainsi que la ligne blanche entre paroi et sole.',
        points: [
          'La paroi est insensible : c’est dans la ligne blanche que le maréchal-ferrant broche les clous.',
          'La fourchette ne doit jamais être grattée violemment avec le cure-pied.',
          'Le fer comprend également pince, mamelles, quartiers, éponges, pinçons et étampures (trous pour les clous).'
        ]
      },
      {
        titre: 'Biomécanique et structures internes du pied (Galop 6)',
        texte: 'À l’intérieur du sabot, la troisième phalange est suspendue à la paroi par un système d’engrènement (podophylle et kéraphylle). À chaque posée du pied, le poids du cheval comprime la fourchette et le coussinet plantaire contre le sol, ce qui écarte légèrement les talons, amortit le choc et chasse le sang veineux vers le haut du membre. C’est ce mécanisme de « pompe vasculaire » qui explique pourquoi l’intégrité de la fourchette et le mouvement régulier sont si importants.',
        points: [
          'L’os naviculaire sert de zone de glissement au tendon fléchisseur profond du doigt.',
          'Un maréchal-ferrant intervient en moyenne toutes les 6 à 8 semaines pour parer et referrer si le cheval est ferré.',
          'Toute chaleur anormale d’un pied, pouls digité fort ou boiterie impose d’alerter immédiatement.'
        ]
      },
      {
        titre: 'Les bons gestes de curage et d’entretien au quotidien',
        texte: 'On cure systématiquement les quatre pieds avant et après chaque séance, en travaillant toujours des talons vers la pince pour éviter de blesser la fourchette ou les glomes si le cheval retire son pied. On nettoie soigneusement les lacunes latérales et la lacune médiane pour éliminer cailloux, boue et crottin qui favorisent la pourriture de fourchette. Si l’on applique un onguent ou une graisse, on ne le fait jamais sur un pied humide ou sale.',
        points: [
          'Curer toujours des talons vers la pince, sans piquer la pointe de la fourchette.',
          'Vérifier la tenue des fers (clous qui dépassent, fer qui bouge ou usé).',
          'Nettoyer et sécher le pied avant d’appliquer un soin de la corne.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Curer le pied de la pince vers les talons.', correction: 'Travaille toujours des talons vers la pince pour garder le contrôle du cure-pied et protéger les glomes.' },
      { erreur: 'Graisser un sabot humide ou boueux.', correction: 'La graisse emprisonnerait l’humidité ou la saleté : brosse et sèche toujours le sabot avant.' },
      { erreur: 'Confondre les talons du sabot et les éponges du fer.', correction: 'Les talons appartiennent au sabot du cheval ; les extrémités arrière du fer s’appellent les éponges.' },
      { erreur: 'Négliger une fourchette qui sent mauvais.', correction: 'Une odeur forte et une corne noire molle signalent souvent une pourriture de fourchette à signaler au club.' }
    ],
    faq: [
      { q: 'Quelles sont les quatre parties de la paroi du sabot ?', r: 'De l’avant vers l’arrière, la paroi se divise en pince, mamelles (externe et interne), quartiers (externe et interne) et talons.' },
      { q: 'Quel est le rôle de la fourchette du cheval ?', r: 'La fourchette est une structure cornée élastique en V qui amortit les chocs à la posée du pied et favorise le retour veineux en comprimant le coussinet plantaire.' },
      { q: 'Où le maréchal-ferrant plante-t-il les clous ?', r: 'Les clous sont brochés dans la ligne blanche (zone insensible à la jonction entre la paroi et la sole) puis ressortent à travers la paroi où ils sont rivés.' }
    ],
    quizUrls: [
      '/galop-2/programme-officiel/sabot-et-membres/',
      '/galop-3/programme-officiel/pied-et-fer/',
      '/galop-6/sante-et-alimentation/pied-et-ferrure/',
      '/galop-6/parcours-complet/biomecanique-pied-en-charge/',
      '/galop-6/parcours-complet/ferrure-surveillance-marechal/'
    ],
    relatedGuides: ['parties-du-corps-du-cheval', 'plantes-toxiques-et-constantes-cheval']
  },
  {
    slug: 'plantes-toxiques-et-constantes-cheval',
    categorie: 'Santé & sécurité',
    niveauxLabel: 'Galop 4',
    niveaux: [4, 5, 6],
    motsCles: ['plante', 'toxique', 'if', 'laurier', 'erable', 'senecon', 'constante', 'temperature', 'cardiaque', 'respiratoire', 'muqueuse', 'sante', 'colique', 'alimentation'],
    title: 'Plantes toxiques cheval et constantes vitales (Galop 4)',
    h1: 'Plantes toxiques pour le cheval et constantes physiologiques (Galop 4)',
    description: 'Liste filtrable des plantes toxiques cheval (if, laurier-rose, érable sycomore, séneçon…) et constantes vitales normales au repos pour le Galop 4.',
    eyebrow: 'SANTÉ & PRÉVENTION · GALOP 4',
    intro: 'Au Galop 4, savoir repérer un signe de malaise grâce aux constantes physiologiques et identifier les plantes dangereuses au pré ou en balade fait partie des fondamentaux de la sécurité. Utilise notre tableau filtrable et nos repères vitaux.',
    reponseRapide: {
      titre: 'Les 4 constantes normales d’un cheval adulte au repos',
      points: [
        'Température rectale : 37,5 °C à 38 °C (au-delà de 38,5 °C, risque de fièvre).',
        'Fréquence cardiaque : 28 à 40 battements par minute.',
        'Fréquence respiratoire : 8 à 16 mouvements par minute.',
        'Muqueuses : roses et humides, temps de remplissage capillaire (TRC) inférieur à 2 secondes.'
      ]
    },
    outil: 'plantes-constantes',
    sections: [
      {
        titre: 'Comment mesurer les constantes physiologiques sans erreur',
        texte: 'Les normes s’évaluent toujours sur un cheval calme, au repos, à distance du travail ou d’un stress. La température se prend par voie rectale avec un thermomètre attaché à une ficelle, en se plaçant sur le côté de la croupe pour rester en sécurité. Le pouls se compte derrière le coude gauche (au stéthoscope) ou à l’artère faciale sous l’auge. La respiration se mesure en observant les mouvements du flanc (une inspiration + une expiration = un cycle).',
        points: [
          'En cas de doute, compare avec les valeurs habituelles du cheval au repos.',
          'Des muqueuses très pâles, rouge vif, jaunâtres ou violacées sont un signe d’alerte vétérinaire.',
          'Regarde aussi l’appétit, l’aspect des crottins, l’hydratation et l’attitude générale (cheval abattu, qui se regarde le flanc ou se couche anormalement).'
        ]
      },
      {
        titre: 'Les plantes les plus dangereuses à connaître pour le Galop 4',
        texte: 'Le cheval évite spontanément la plupart des plantes amères lorsque l’herbe est abondante, mais il peut les ingérer par curiosité, en cas de disette au pré, en balade ou lorsqu’elles sont coupées et fanées dans le foin (ce qui masque leur goût sans détruire certains poisons). L’if et le laurier-rose provoquent des intoxications foudroyantes même à très faible dose. L’érable sycomore (samares et jeunes pousses) est responsable de la myopathie atypique. Le séneçon de Jacob reste toxique même séché dans le foin et détruit progressivement le foie.',
        points: [
          'Ne laisse jamais un cheval brouter une haie de jardin en bordure de chemin (if, laurier-rose, thuya, buis).',
          'Ne jette jamais de tontes de gazon ou de déchets de taille dans un pré : elles fermentent et peuvent contenir des végétaux toxiques.',
          'À l’automne et au printemps, surveille la présence d’érables sycomores et de glands en grande quantité.'
        ]
      },
      {
        titre: 'Conduite à tenir en cas de suspicion d’intoxication ou de colique',
        texte: 'Si tu suspectes l’ingestion d’une plante toxique ou si un cheval présente des signes anormaux (transpiration froide, tremblements, cheval qui gratte le sol, se roule, refuse de manger, muqueuses anormales), préviens immédiatement le responsable de l’écurie ou le vétérinaire. Retire toute nourriture, ne donne aucun médicament sans avis vétérinaire, note l’heure et les symptômes observés et garde un échantillon ou une photo de la plante suspectée.',
        points: [
          'Appeler un adulte responsable / le vétérinaire immédiatement sans attendre que « ça passe ».',
          'Retirer foin et aliments en attendant l’avis du vétérinaire.',
          'Ne jamais improviser un traitement sans prescription.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Prendre les constantes juste après une séance de galop.', correction: 'Attends toujours le retour complet au repos : l’effort augmente temporairement cœur et respiration.' },
      { erreur: 'Croire qu’une plante toxique devient inoffensive une fois sèche dans le foin.', correction: 'Faux : le séneçon de Jacob, la fougère aigle ou l’if restent très dangereux une fois coupés ou séchés.' },
      { erreur: 'Jeter des déchets de taille de haie aux chevaux dans un pré.', correction: 'Beaucoup d’arbustes d’ornement (if, thuya, laurier-cerise, buis) sont mortels pour les équidés.' },
      { erreur: 'Confondre fréquence cardiaque (28–40) et fréquence respiratoire (8–16).', correction: 'Le cœur bat environ trois fois plus vite que la respiration au repos.' }
    ],
    faq: [
      { q: 'Quelle est la température normale d’un cheval adulte au repos ?', r: 'La température rectale normale d’un cheval adulte au repos se situe entre 37,5 °C et 38 °C.' },
      { q: 'Quelles sont les plantes les plus toxiques pour les chevaux ?', r: 'Parmi les plus dangereuses figurent l’if (souvent mortel en quelques minutes), le laurier-rose, l’érable sycomore (myopathie atypique), le séneçon de Jacob (toxique même dans le foin), le datura, la fougère aigle et le buis.' },
      { q: 'Quelle est la fréquence cardiaque normale d’un cheval au repos ?', r: 'Au repos, la fréquence cardiaque d’un cheval adulte se situe entre 28 et 40 battements par minute (et la respiration entre 8 et 16 mouvements par minute).' }
    ],
    quizUrls: [
      '/galop-4/programme-officiel/constantes-et-sante/',
      '/galop-4/parcours-complet/plantes-toxiques-prevention/',
      '/galop-4/theorie-avancee/alimentation-du-cheval/',
      '/galop-4/parcours-complet/observation-avant-apres-seance/'
    ],
    relatedGuides: ['anatomie-sabot-pied-du-cheval', 'parties-du-corps-du-cheval']
  },
  {
    slug: 'noeud-attache-et-pansage',
    categorie: 'Soins & sécurité',
    niveauxLabel: 'Galops 1 & 2',
    niveaux: [1, 2],
    motsCles: ['noeud', 'attache', 'licol', 'pansage', 'brosse', 'etrille', 'bouchon', 'brosse douce', 'cure-pied', 'securite'],
    title: 'Nœud d’attache cheval et ordre du pansage (Galops 1 & 2)',
    h1: 'Nœud d’attache sécurisé et ordre complet du pansage (Galops 1 & 2)',
    description: 'Apprends le nœud d’attache sécurisé en 5 étapes et maîtrise l’ordre exact des brosses de pansage (étrille, bouchon, brosse douce, cure-pied) Galops 1 et 2.',
    eyebrow: 'PRATIQUE À PIED · GALOPS 1 & 2',
    intro: 'Attacher son cheval en sécurité et réaliser un pansage efficace dans le bon ordre sont deux incontournables des Galops 1 et 2. Voici la méthode pas à pas, le tableau des brosses et les règles de sécurité à ne jamais négliger.',
    reponseRapide: {
      titre: 'Les deux règles d’or à retenir',
      points: [
        'Nœud d’attache : il doit tenir seul, se défaire d’un seul coup en tirant sur le brin libre, à hauteur du garrot et à une longueur d’encolure.',
        'Ordre du pansage : 1) Étrille (zones charnues) → 2) Bouchon (corps + membres en douceur) → 3) Brosse douce (tête + finition) → 4) Crins & cure-pied.'
      ]
    },
    outil: 'noeud-pansage',
    tableau: {
      titre: 'Les outils de pansage dans l’ordre d’utilisation',
      colonnes: ['Ordre', 'Outil', 'Zones autorisées', 'Zones à éviter / précautions'],
      lignes: [
        ['1', 'Étrille (caoutchouc ou plastique)', 'Zones charnues (encolure, épaule, dos, croupe) par cercles', 'Jamais sur la tête, la colonne vertébrale ni le bas des membres'],
        ['2', 'Bouchon (brosse dure)', 'Corps entier et membres, dans le sens du poil', 'Éviter la tête et les zones fines ou sensibles'],
        ['3', 'Brosse douce', 'Tout le corps, la tête et les membres', 'Mouvements doux sur la tête en évitant les yeux'],
        ['4', 'Brosse à crins / peigne', 'Crinière et queue (en commençant par les pointes)', 'Ne pas arracher les crins ; rester sur le côté de la croupe'],
        ['5', 'Cure-pied', 'Dessous des quatre sabots (lacunes et sole)', 'Toujours curer des talons vers la pince, sans piquer la fourchette'],
        ['6', 'Éponges (2 distinctes)', 'Une pour yeux/naseaux, une autre pour le dessous de la queue', 'Ne jamais mélanger les deux éponges']
      ]
    },
    sections: [
      {
        titre: 'Réaliser le nœud d’attache sécurisé en 5 étapes',
        texte: 'Le nœud d’attache (ou nœud de sécurité) permet de libérer instantanément le cheval s’il panique ou tire au renard. Passe d’abord la longe dans l’anneau d’attache (ou dans la ficelle de sécurité prévue par le club), ajuste la longueur à environ une longueur d’encolure, puis croise le brin libre par-dessus le brin relié au licol. Forme une ganse (boucle) avec le brin libre, passe-la dans l’espace créé puis tire pour serrer la boucle. Par sécurité supplémentaire, glisse le bout libre dans la boucle finale afin que le cheval ne puisse pas la défaire avec ses lèvres.',
        points: [
          'Hauteur idéale de l’anneau : à hauteur du garrot ou légèrement au-dessus.',
          'Longueur : assez courte pour qu’il ne passe pas un membre par-dessus, assez longue pour qu’il garde son équilibre.',
          'Ne jamais attacher un cheval par les rênes du filet (risque de blessure grave à la bouche).'
        ]
      },
      {
        titre: 'Pourquoi le pansage suit un ordre précis',
        texte: 'Le pansage ne sert pas seulement à rendre le cheval propre : il active la circulation cutanée, permet de détecter une petite plaie, un gonflement ou une tique, et crée un moment de contact calme avant de monter. L’étrille décolle boue sèche et poils morts par mouvements circulaires sur les masses musculaires ; le bouchon évacue la poussière par coups vifs dans le sens du poil ; la brosse douce lustre le poil et nettoie délicatement la tête.',
        points: [
          'Insiste particulièrement sur le passage de sangle, le dos, le garrot et la tête (zones de contact du matériel).',
          'Range ta boîte de pansage à l’écart des pieds du cheval pour éviter tout accident.',
          'Au Galop 1, on nettoie les zones principales ; au Galop 2, le pansage est complet avec curage des quatre pieds.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Faire un nœud plat ou un double nœud bloqué.', correction: 'Un nœud bloqué devient impossible à défaire sous tension si le cheval tire au renard : utilise toujours un nœud d’attache à boucle libérable.' },
      { erreur: 'Passer l’étrille dure sur la tête ou les canons.', correction: 'La peau est très fine sur les os : réserve l’étrille aux zones charnues et utilise la brosse douce sur la tête.' },
      { erreur: 'Enrouler la longe autour de sa main en menant le cheval.', correction: 'Plie la longe en accordéon dans la main : si le cheval fait un écart, elle ne doit jamais se serrer autour des doigts.' },
      { erreur: 'Se placer pile derrière la croupe pour brosser la queue.', correction: 'Reste toujours de côté, près de la hanche, hors de l’axe d’un éventuel coup de pied.' }
    ],
    faq: [
      { q: 'Pourquoi faut-il faire un nœud d’attache de sécurité ?', r: 'Parce qu’il maintient le cheval au repos tout en pouvant être défait d’une seule traction sur le brin libre si le cheval panique, glisse ou tire au renard.' },
      { q: 'Dans quel ordre utiliser les brosses de pansage ?', r: 'On commence par l’étrille sur les zones charnues, puis le bouchon dans le sens du poil, ensuite la brosse douce (y compris sur la tête), puis le soin des crins et le curage des pieds.' },
      { q: 'À quelle hauteur attacher un cheval ?', r: 'On attache le cheval à un anneau solide (idéalement muni d’une ficelle de sécurité) situé à hauteur du garrot ou légèrement au-dessus, avec une longueur d’environ une encolure.' }
    ],
    quizUrls: [
      '/galop-1/securite-et-materiel/materiel-de-pansage/',
      '/galop-1/programme-officiel/licol-et-attache/',
      '/galop-1/securite-et-materiel/securite-a-pied/',
      '/galop-2/prendre-soin-du-cheval/pansage-complet/'
    ],
    relatedGuides: ['parties-du-corps-du-cheval', 'parties-de-la-selle-et-du-filet']
  },
  {
    slug: 'mors-de-filet-et-embouchures',
    categorie: 'Matériel & soins',
    niveauxLabel: 'Galops 4 & 5',
    niveaux: [4, 5, 7],
    motsCles: ['mors', 'embouchure', 'canon', 'brisure', 'olive', 'aiguille', 'verdun', 'pelham', 'pessoa', 'bride', 'gourmette', 'filet'],
    title: 'Différents mors du cheval : action et tableau (G4 & G5)',
    h1: 'Les différents mors de filet et embouchures : guide complet (Galops 4 & 5)',
    description: 'Mors de filet usuels (Chantilly, olives, aiguilles, Verdun) et mors à levier (Pelham, Pessoa, bride) : canons, brisures, action et quiz Galops 4 et 5.',
    eyebrow: 'EMBOUCHURES · GALOPS 4 & 5',
    intro: 'Du mors simple du Galop 4 aux principaux mors de filet du Galop 5 et à la bride du Galop 7, comprendre l’anatomie et l’action d’un mors permet de choisir un matériel respectueux de la bouche du cheval.',
    reponseRapide: {
      titre: 'Les 3 critères qui définissent l’action d’un mors',
      points: [
        'Le canon : droit, simple brisure ou double brisure — plus un canon est épais, plus la pression est répartie (plus doux) ; plus il est fin, plus il est incisif.',
        'Les anneaux ou branches : anneaux libres (Chantilly), fixes (olives, Verdun, aiguilles) ou branches à effet de levier (Pelham, mors de bride).',
        'La main du cavalier : aucun mors n’est « doux » dans une main dure ; l’ajustement et le tact restent déterminants.'
      ]
    },
    tableau: {
      titre: 'Comparatif des principaux mors (Galops 4, 5 et 7)',
      colonnes: ['Mors', 'Type d’action', 'Particularité visuelle', 'Effet principal'],
      lignes: [
        ['Mors simple (Chantilly)', 'Directe', 'Anneaux ronds libres qui coulissent', 'Polyvalent, léger jeu dans la bouche'],
        ['Mors à olives', 'Directe', 'Anneaux fixes en forme d’olive', 'Plus stable, limite les pincements aux commissures'],
        ['Mors Verdun', 'Directe', 'Anneaux fixes en forme de D', 'Bon encadrement latéral et stabilité'],
        ['Mors à aiguilles', 'Directe', 'Tiges verticales de chaque côté des anneaux', 'Encadre très bien la direction (jeunes chevaux)'],
        ['Mors Baucher', 'Directe / légère action nuque', 'Anneaux en D avec petit anneau supérieur fixe', 'Très stable en bouche, légère pression sur la nuque'],
        ['Mors Pelham', 'Effet de levier', 'Branches rigides + gourmette (2 paires de rênes ou alliances)', 'Combine action directe et effet abaisseur'],
        ['Mors Pessoa', 'Effet de levier variable', '2 ou 3 anneaux étagés sous l’anneau principal', 'Effet abaisseur croissant selon l’anneau choisi'],
        ['Mors de bride + filet', 'Double embouchure (levier + direct)', 'Mors de bride à branches + gourmette + petit bridon', 'Réservé aux cavaliers confirmés (Galop 7)']
      ]
    },
    sections: [
      {
        titre: 'Anatomie d’un mors et types de canons (Galop 4)',
        texte: 'Un mors de filet comporte deux parties principales : le canon, placé dans la bouche du cheval sur la langue et les barres (l’espace sans dents entre les incisives et les molaires), et les anneaux (ou branches) situés à l’extérieur. Le canon peut être droit (pression uniforme sur la langue), à simple brisure (une articulation centrale) ou à double brisure (une pièce centrale plate reliée par deux articulations qui épouse mieux la forme de la langue et évite l’effet casse-noisette sur le palais).',
        points: [
          'Un canon épais répartit la pression sur une plus grande surface qu’un canon fin (à condition qu’il y ait la place en bouche).',
          'Les matériaux courants sont l’inox, le cyprium/cuivre (favorise la décontraction), la résine ou le caoutchouc.',
          'La taille du mors doit correspondre exactement à la largeur de la bouche pour éviter pincements ou glissements.'
        ]
      },
      {
        titre: 'Distinguer action directe et effet de levier (Galop 5)',
        texte: 'Les mors de filet usuels (Chantilly, olives, Verdun, aiguilles) ont une action directe : la tension exercée sur les rênes est transmise directement à la bouche sans démultiplication. À l’inverse, les mors à branches ou à anneaux décalés (Pelham, Pessoa, mors de bride) créent un effet de levier qui multiplie la force exercée par la main et ajoute une pression sur la nuque et/ou sous le menton via la gourmette. Ils demandent une main indépendante et fixe.',
        points: [
          'Plus les branches d’un mors à levier sont longues, plus l’action est puissante.',
          'La gourmette d’un Pelham ou d’un mors de bride doit être posée à plat, sans vrille, et venir au contact quand les branches pivotent à environ 45°.',
          'Les mors à aiguilles ou Verdun aident à canaliser les épaules dans les tournants sans durcir l’action.'
        ]
      }
    ],
    erreurs: [
      { erreur: 'Croire qu’un mors à double brisure est plus sévère qu’une simple brisure.', correction: 'Au contraire, la double brisure épouse généralement mieux la langue et évite de toucher le palais.' },
      { erreur: 'Penser qu’un mors fin est plus doux parce qu’il est plus léger.', correction: 'Un canon fin concentre la pression sur une petite surface : il est plus incisif qu’un canon épais.' },
      { erreur: 'Confondre mors à olives et mors Chantilly.', correction: 'Sur le Chantilly, les anneaux coulissent librement dans le canon ; sur le mors à olives, les anneaux sont fixes.' },
      { erreur: 'Utiliser un mors à levier pour compenser un manque de contrôle aux aides.', correction: 'Un mors plus puissant ne remplace jamais l’équilibre, les jambes et le dressage de base.' }
    ],
    faq: [
      { q: 'Quelle est la différence entre un mors simple brisure et double brisure ?', r: 'La simple brisure possède une seule articulation centrale, tandis que la double brisure comporte un élément central plat (olive/palette) relié par deux articulations, ce qui répartit plus doucement la pression sur la langue.' },
      { q: 'À quoi servent les aiguilles sur un mors à aiguilles ?', r: 'Les tiges verticales encadrent latéralement les joues du cheval, empêchent le mors de traverser la bouche et renforcent la précision des indications de direction.' },
      { q: 'Quels mors sont au programme des Galops 4 et 5 ?', r: 'Le Galop 4 porte sur la reconnaissance des mors de filet usuels (Chantilly, olives, aiguilles, Verdun, canons) ; le Galop 5 élargit aux principaux mors de filet et à leurs effets (notamment Pelham, Baucher, releveur, Pessoa).' }
    ],
    quizUrls: [
      '/galop-4/le-materiel/les-mors/',
      '/galop-5/programme-officiel/bandes-et-embouchures/',
      '/galop-4/parcours-complet/ajustement-filet-action-main/',
      '/galop-7/materiel-et-bien-etre/bride-et-enrenements/'
    ],
    relatedGuides: ['parties-de-la-selle-et-du-filet', 'anatomie-sabot-pied-du-cheval']
  }
];
