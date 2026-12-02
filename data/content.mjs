/** Contenus éditoriaux originaux, structurés d'après le programme fédéral FFE 1 à 7. */
export const PROGRAMMES = [
  {
    n: 1, objectif: 'Devenir cavalier et découvrir le cheval en sécurité.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Comportement et attitudes principales', 'Trois allures et trois robes de base', 'Parties extérieures principales', 'Aides naturelles et artificielles'] },
      { titre: 'S’occuper du cheval', items: ['Aborder, caresser et mettre un licol', 'Étriller et brosser tout le corps', 'Faire un nœud d’attache sécurisé', 'Desseller, enlever le filet et laver le mors'] },
      { titre: 'À pied et à cheval', items: ['Mener au pas, s’arrêter et tracer des courbes', 'Monter et descendre en sécurité', 'Diriger au pas et trotter enlevé en rythme', 'Galoper quelques foulées'] }
    ],
    essentiels: ['Toujours signaler sa présence au cheval.', 'Le pas est à 4 temps, le trot à 2 temps, le galop à 3 temps.', 'Noir, alezan et bai sont les trois robes de base.'],
    erreurs: ['Passer juste derrière un cheval', 'Confondre filet et licol', 'Se crisper ou regarder au sol à cheval']
  },
  {
    n: 2, objectif: 'Évoluer aux trois allures et préparer son cheval avec davantage d’autonomie.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Cinq sens et comportements entre chevaux', 'Aliments de base et besoins en eau', 'Parties de la tête, des membres et du sabot', 'Autres robes, pies et races présentes au club'] },
      { titre: 'S’occuper du cheval', items: ['Pansage complet et curage des pieds', 'Mettre filet et selle', 'Distribuer les aliments sans danger', 'Aborder et lâcher au pré ou au paddock'] },
      { titre: 'À pied et à cheval', items: ['Reculer et déplacer épaules ou hanches', 'Régler ses étriers et ressangler seul', 'Transitions entre les trois allures', 'Cercle, volte, diagonale, doubler et petit obstacle'] }
    ],
    essentiels: ['Le fourrage constitue la base de l’alimentation.', 'On croise à main gauche : priorité à celui qui garde la piste.', 'Les aides se graduent : demander doucement puis renforcer.'],
    erreurs: ['Confondre paille et foin', 'Seller sur un poil sale ou rebroussé', 'Regarder l’obstacle au lieu de la trajectoire']
  },
  {
    n: 3, objectif: 'Conduire avec précision, contrôler les allures et enchaîner de petits sauts.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Vie en groupe, hiérarchie et affinités', 'Parties détaillées du corps, du sabot et du fer', 'Mécanismes du pas et du trot', 'Marques blanches, épis et déclinaisons des robes'] },
      { titre: 'S’occuper du cheval', items: ['Pansage complet et pieds postérieurs', 'Doucher les membres et graisser les pieds', 'Entretenir litière et abreuvoir', 'Démonter, remonter et entretenir un filet'] },
      { titre: 'À pied et à cheval', items: ['Courbes serrées, reculer droit, mobiliser épaules et hanches', 'Trotter sur le bon diagonal', 'Partir au galop sur le bon pied', 'Contrôler allure et direction sur un parcours à 50–60 cm'] }
    ],
    essentiels: ['Au trot enlevé, on se lève avec l’antérieur extérieur.', 'Le bon abord combine tracé, vitesse et équilibre.', 'Une demi-volte change de main, une volte n’en change pas.'],
    erreurs: ['Changer de diagonal trop tard', 'Accélérer devant l’obstacle', 'Graisser un pied mal nettoyé']
  },
  {
    n: 4, objectif: 'Obtenir le brevet de cavalier avec contrôle, autonomie et analyse.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Identification de base et livret signalétique', 'Normes physiologiques et signes de maladie', 'Besoins alimentaires et végétaux toxiques', 'Mécanisme du galop à droite et à gauche'] },
      { titre: 'S’occuper du cheval', items: ['Protections de travail et de transport', 'Inspection et soins des membres', 'Préparer le cheval pour le travail et le transport', 'Reconnaître les mors de filet usuels'] },
      { titre: 'À pied et à cheval', items: ['Contact moelleux, flexions et embûches simples', 'Pli et incurvation', 'Déplacer épaules et hanches au pas', 'Parcours de 8 à 10 obstacles et sortie aux trois allures'] }
    ],
    essentiels: ['Température, fréquence cardiaque et comportement donnent des indices de santé.', 'L’incurvation concerne tout le corps, pas seulement l’encolure.', 'Le fourrage reste prioritaire, les concentrés complètent selon le besoin.'],
    erreurs: ['Masquer un signe de douleur par le travail', 'Confondre pli et incurvation', 'Serrer excessivement les protections']
  },
  {
    n: 5, objectif: 'Affirmer sa technique, sa cadence et sa capacité à travailler à pied.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Principes d’apprentissage et renforcements', 'Squelette, groupes musculaires et digestion', 'Robes pies, tachetées et adjonctions', 'SIRE, puce et inscription en compétition'] },
      { titre: 'S’occuper du cheval', items: ['Poser et rouler des bandes de repos', 'Présenter un cheval en main', 'Embarquer dans un van ou un camion', 'Reconnaître les principaux mors de filet'] },
      { titre: 'À pied et à cheval', items: ['Longer aux trois allures et découvrir les longues rênes', 'Incurvation et cadence régulière', 'Cession à la jambe au pas', 'Parcours Club 3 et cross simple en terrain varié'] }
    ],
    essentiels: ['L’habituation diminue une réaction par exposition progressive.', 'La récompense doit suivre immédiatement le bon comportement.', 'Une cession à la jambe conserve une légère flexion opposée au déplacement.'],
    erreurs: ['Punir sans lien temporel avec le comportement', 'Tirer pour embarquer un cheval', 'Confondre cadence et vitesse']
  },
  {
    n: 6, objectif: 'Gagner en précision, autonomie et connaissance de la santé du cheval.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Anatomie du pied, ferrure et travail du maréchal', 'Maladies courantes et symptômes', 'État corporel et besoins alimentaires variables', 'Reproduction, identification et mécanisme du reculer'] },
      { titre: 'S’occuper du cheval', items: ['Soins après le travail', 'Toiletter et tresser pour une compétition', 'Évaluer l’état corporel', 'Reconnaître allures artificielles ou défectueuses'] },
      { titre: 'À pied et à cheval', items: ['Longer, déplacer le cercle et sauter à la longe', 'Détente autonome et transitions nettes', 'Extension d’encolure et cession au trot', 'Contre-galop, parcours Club 2 et cross à 80 cm'] }
    ],
    essentiels: ['La fourchette participe à l’amortissement et à la circulation dans le pied.', 'Les besoins varient avec poids, travail, âge, climat et état physiologique.', 'Le reculer est une allure symétrique par bipèdes diagonaux.'],
    erreurs: ['Négliger une boiterie légère', 'Confondre cheval rond et cheval enfermé', 'Détendre sans objectif ni progression']
  },
  {
    n: 7, objectif: 'Atteindre l’autonomie technique et raisonner le bien-être du cheval.',
    axes: [
      { titre: 'Connaître le cheval', items: ['Aplombs statiques et dynamiques', 'Lecture du livret et vérification du signalement', 'Impact du transport sur santé et bien-être', 'Rationnement et familles de compléments'] },
      { titre: 'S’occuper du cheval', items: ['Démonter, remonter et ajuster une bride', 'Poser des bandes de polo', 'Longer avec un enrênement adapté', 'Utiliser les longues rênes en cercle et en ligne droite'] },
      { titre: 'À pied et à cheval', items: ['Mise sur la main, rectitude et équilibre', 'Épaule en dedans et contre-épaule en dedans', 'Transitions galop–pas et contre-galop', 'Parcours Club 1 et cross précis en terrain varié'] }
    ],
    essentiels: ['La rectitude aligne les épaules et les hanches sur la trajectoire.', 'Un enrênement ne remplace jamais les aides ni la progression du travail.', 'La ration se raisonne d’abord en fourrage, matière sèche et besoins réels.'],
    erreurs: ['Chercher la mise sur la main uniquement avec les rênes', 'Poser une bande avec tension irrégulière', 'Sous-estimer stress, chaleur et fatigue en transport']
  }
];

export const CONSEILS = [
  {
    slug: 'plan-revision-galop',
    titre: 'Construire un plan de révision efficace avant son Galop',
    niveaux: 'Galops 1 à 7',
    niveauxNums: [1, 2, 3, 4, 5, 6, 7],
    guideSlugs: ['figures-de-manege', 'parties-du-corps-du-cheval'],
    description: 'Plan de révision sur 3 semaines pour préparer la théorie de ton Galop (1 à 7) : fiches PDF, quiz par thème, mémorisation active et examen blanc.',
    intro: 'Réviser toute la théorie la veille de l’examen crée du stress et fait mélanger les notions. Un plan simple sur trois semaines, à raison de 15 minutes par séance, permet d’ancrer durablement vocabulaire, schémas et réflexes de sécurité.',
    sections: [
      [
        'Semaine 1 : poser les bases avec la fiche et les schémas',
        'Commence par lire la fiche de révision de ton niveau en découpant le programme en trois blocs : connaissance du cheval, soins et matériel, pratique à pied et en selle. Au lieu de relire passivement deux fois le même paragraphe, ferme la fiche après chaque chapitre et reformule à voix haute trois règles clés. Repère dès cette semaine les termes visuels à mémoriser (parties du corps, pièces du filet, figures de manège ou balzanes selon ton niveau) et note sur une feuille les cinq mots qui te posent le plus de difficulté.'
      ],
      [
        'Semaine 2 : alterner quiz thématiques et vérification au club',
        'Consacre chaque petite séance de 10 à 15 minutes à un ou deux quiz thématiques ciblés. Dès qu’une erreur apparaît, prends trente secondes pour lire l’explication puis relie-la à ce que tu vois au poney-club ou au centre équestre : nommer le garrot, le boulet ou le paturon pendant le pansage, vérifier la sous-gorge en bridant, ou identifier le changement de main sur une diagonale en reprise. Ce lien entre la théorie et le geste concret évite d’apprendre des définitions abstraites.'
      ],
      [
        'Semaine 3 : simuler les conditions réelles avec l’examen blanc',
        'Dans les derniers jours, passe aux séries mélangées et à l’examen blanc chronométré. L’objectif n’est plus seulement de choisir la bonne case parmi quatre propositions, mais d’être capable de répondre oralement sans hésiter si ton enseignant te pose une question au box ou en fin de séance. Revois uniquement les thèmes où ton score reste sous 80 % et garde la veille de l’examen pour une relecture légère de la checklist de ta fiche PDF.'
      ],
      [
        'Adapter le rythme à ton âge et à ton niveau de Galop',
        'Pour les Galops 1 et 2, des sessions très courtes de 8 à 10 minutes avec des supports visuels (robes, matériel de pansage, parties principales) sont beaucoup plus efficaces que de longues lectures. À partir du Galop 4 et jusqu’au Galop 7, la théorie demande davantage de précision (constantes physiologiques, plantes toxiques, anatomie du pied, aplombs, rationnement) : prévois quatre semaines si tu pars de zéro, en revenant régulièrement sur les notions des niveaux précédents qui restent attendues.'
      ]
    ],
    points: [
      'Mieux vaut 15 minutes trois fois par semaine que deux heures la veille du passage.',
      'Imprime la fiche PDF de ton niveau pour cocher chaque notion maîtrisée.',
      'Vérifie toujours avec ton enseignant les points spécifiques évalués par ton club.'
    ]
  },
  {
    slug: 'reussir-theorie-galop',
    titre: 'Réussir la théorie sans apprendre par cœur',
    niveaux: 'Tous niveaux',
    niveauxNums: [1, 2, 3, 4, 5, 6, 7],
    guideSlugs: ['allures-du-cheval-et-bon-diagonal', 'parties-de-la-selle-et-du-filet'],
    description: 'Méthodes concrètes pour retenir la théorie des Galops sans bachotage : observation au pansage, explication orale, répétition espacée et schémas.',
    intro: 'Beaucoup de cavaliers redoutent la partie théorique parce qu’ils essaient de mémoriser des listes de mots hors contexte. En reliant chaque notion à une situation vécue au club, la théorie devient logique, naturelle et beaucoup plus facile à retenir.',
    sections: [
      [
        'Transformer le temps de pansage en séance de révision',
        'La préparation du cheval avant la reprise est le meilleur moment pour réviser sans effort. En passant l’étrille puis le bouchon, nomme mentalement chaque région que tu brosses : encolure, garrot, épaule, passage de sangle, flanc, croupe, jarret, canon, boulet et paturon. En mettant le filet et la selle, touche la têtière, le frontal, la sous-gorge, la muserolle, le pommeau et le troussequin. Le cerveau retient bien mieux un mot associé à un geste qu’une ligne sur un tableau.'
      ],
      [
        'Comprendre le « pourquoi » derrière chaque règle',
        'En équitation, presque aucune règle n’est arbitraire. On ne passe pas une étrille dure sur la tête ou les canons parce que l’os est juste sous la peau ; on se lève avec l’antérieur extérieur au trot enlevé pour faciliter l’engagement du postérieur intérieur dans les courbes ; on n’attache jamais un cheval trop bas pour éviter qu’il ne passe un membre par-dessus la longe. Quand tu connais la raison d’une règle, tu retrouves la bonne réponse même si la question est formulée différemment.'
      ],
      [
        'Expliquer à voix haute comme si tu enseignais à un débutant',
        'Un test imparable pour savoir si une notion est comprise consiste à l’expliquer simplement à un camarade de club ou à un parent, sans relire ta fiche. Si tu arrives à décrire le mécanisme du galop à droite en trois phrases claires ou à expliquer la différence entre une volte et une demi-volte en la dessinant dans le sable, la notion est solidement acquise. Les hésitations t’indiquent exactement le point précis à retravailler.'
      ],
      [
        'Utiliser la répétition espacée plutôt que le bachotage',
        'Refaire trois fois le même quiz le lundi puis ne plus y toucher pendant quinze jours donne une fausse impression de maîtrise. Privilégie la répétition espacée : fais le quiz le jour J, refais-le deux jours plus tard, puis une semaine après. Chaque rappel actif renforce la trace en mémoire et te permet de répondre sereinement le jour de l’évaluation.'
      ]
    ],
    points: [
      'Associe chaque mot de vocabulaire à une pièce ou une zone observée sur ton cheval.',
      'Demande-toi toujours à quoi sert la règle avant de la retenir.',
      'Teste-toi à J+2 puis à J+7 pour ancrer les acquis.'
    ]
  },
  {
    slug: 'securite-avant-tout',
    titre: 'La checklist sécurité avant de monter',
    niveaux: 'Galops 1 à 4',
    niveauxNums: [1, 2, 3, 4],
    guideSlugs: ['parties-de-la-selle-et-du-filet', 'figures-de-manege'],
    description: 'Checklist sécurité complète avant de monter à cheval (Galops 1 à 4) : tenue du cavalier, vérifications du filet et de la selle, entrée au manège.',
    intro: 'La sécurité est évaluée dès le Galop 1 et reste centrale jusqu’au Galop 7. Avant de mettre le pied à l’étrier, six vérifications rapides et méthodiques protègent le cavalier, le cheval et le reste de la reprise.',
    sections: [
      [
        'Vérifier la tenue et l’équipement du cavalier',
        'Le casque (bombe) doit être homologué, à la bonne taille, bien positionné horizontalement et avec la jugulaire correctement ajustée. Les chaussures doivent être fermées avec une semelle peu crantée et un petit talon qui empêche le pied de glisser à travers l’étrier. Évite tout vêtement flottant (écharpe longue, veste ouverte qui claque au vent) et retire les bijoux qui pourraient s’accrocher dans les rênes ou la crinière.'
      ],
      [
        'Contrôler l’état du cheval et du harnachement',
        'Avant même de seller, passe la main sur le dos, le garrot et le passage de sangle pour t’assurer qu’il n’y a ni boue sèche, ni blessure, ni poils rebroussés. Une fois le cheval préparé, vérifie quatre points précis : le tapis est bien dégarrotté, la sangle est plate sans pincer la peau derrière les coudes, la sous-gorge laisse passer environ quatre doigts (un poing) et la muserolle ne comprime pas le chanfrein. Contrôle aussi les coutures des étrivières et des rênes.'
      ],
      [
        'Ajuster les étriers et vérifier la sangle au montoir',
        'Avant d’entrer dans le manège ou la carrière, règle grossièrement la longueur de tes étriers depuis le sol (du bout des doigts jusqu’à l’aisselle) pour ne pas être déséquilibré au montoir. Re-vérifie la tension de la sangle une première fois à pied, puis une seconde fois après avoir marché quelques minutes, car beaucoup de chevaux gonflent légèrement le ventre au box. Si le club utilise un montoir, utilise-le pour préserver le dos du cheval et la symétrie de la selle.'
      ],
      [
        'Identifier l’environnement et les règles de circulation',
        'Avant d’entrer sur l’aire d’évolution, annonce ton entrée (« Porte ! » selon les usages du club) et vérifie que la porte se referme bien derrière toi. Repère les autres chevaux, les obstacles stockés près des lisses et le sens de circulation de la reprise. Conserve toujours au moins la longueur d’un cheval entre ta monture et celle qui te précède, et rappelle-toi les priorités : on se croise main gauche contre main gauche et l’allure supérieure reste prioritaire.'
      ]
    ],
    points: [
      'Casque attaché + chaussures fermées à petit talon : non négociable dès le premier cours.',
      'Dégarrotter le tapis et vérifier la sangle en deux temps évite blessures et selle qui tourne.',
      'Annoncer son entrée et garder ses distances prévient l’essentiel des incidents en reprise.'
    ]
  },
  {
    slug: 'lire-son-cheval',
    titre: 'Lire les signaux du cheval avant qu’il ne réagisse',
    niveaux: 'Galops 1 à 7',
    niveauxNums: [1, 2, 3, 4, 5, 6, 7],
    guideSlugs: ['parties-du-corps-du-cheval', 'plantes-toxiques-et-constantes-cheval'],
    description: 'Apprendre à décrypter le langage corporel du cheval : oreilles, regard, encolure, queue et posture pour agir en sécurité à pied comme en selle.',
    intro: 'Le cheval prévient presque toujours avant de sursauter, de bousculer ou de se défendre. Savoir lire l’ensemble de sa posture — et pas seulement ses oreilles — est une compétence essentielle pour le bien-être équin et la sécurité du cavalier.',
    sections: [
      [
        'Observer l’ensemble du corps plutôt qu’un seul indice',
        'Une erreur classique de débutant consiste à croire qu’une oreille tournée vers l’arrière signifie automatiquement de l’agressivité. En réalité, le cheval oriente indépendamment ses oreilles pour écouter ce qui se passe autour de lui ou pour rester attentif à son cavalier. Pour interpréter son état émotionnel, croise toujours au moins quatre signaux : la position des deux oreilles, la douceur ou la fixité du regard, l’ouverture des naseaux, la tension de la lèvre inférieure et la hauteur de l’encolure.'
      ],
      [
        'Distinguer détente, curiosité, inquiétude et défense',
        'Un cheval détendu présente une encolure basse ou moyenne, des oreilles mobiles sans raideur, une respiration calme et parfois un postérieur au repos. S’il devient curieux, ses deux oreilles pointent vers l’objet, l’encolure se relève légèrement et il peut souffler doucement. L’inquiétude se reconnaît à un dos qui se creuse, une encolure haute et figée, des naseaux dilatés et un œil où le blanc devient visible. La défense franche associe oreilles plaquées en arrière sur la nuque, bouche pincée, coup de queue sec ou pied levé.'
      ],
      [
        'Repérer les signaux discrets d’inconfort ou de douleur',
        'Au pansage comme au sanglage, le cheval exprime parfois une gêne physique avant qu’elle ne devienne une défense. Des grincements de dents, des fouaillements de queue répétés, une peau qui frémit sous la brosse ou une réaction systématique à la pose de la selle doivent alerter et être signalés à ton enseignant. À partir du Galop 4, relie ces signes comportementaux à l’observation des constantes physiologiques et de la locomotion.'
      ],
      [
        'Adapter immédiatement son attitude pour désamorcer la tension',
        'Face à un cheval inquiet, reste dans son champ de vision (près de l’épaule), baisse le volume de ta voix, ralentis tes gestes et évite de le coincer dans un angle du box. Ne punis pas une réaction de peur : diminue la difficulté de la demande, laisse-lui le temps d’observer et récompense tout retour au calme (souffle, mastication, abaissement d’encolure).'
      ]
    ],
    points: [
      'Croise toujours oreilles + regard + naseaux + encolure + posture globale.',
      'Une défense répétée au sanglage ou au pansage peut signaler une gêne physique.',
      'Calme, voix posée et espace de sécurité suffisent souvent à faire redescendre la pression.'
    ]
  },
  {
    slug: 'detente-autonome',
    titre: 'Organiser une détente autonome et progressive',
    niveaux: 'Galops 5 à 7',
    niveauxNums: [5, 6, 7],
    guideSlugs: ['allures-du-cheval-et-bon-diagonal', 'figures-de-manege'],
    description: 'Comment construire une détente autonome efficace aux Galops 5, 6 et 7 : mise en route au pas, symétrie, transitions et préparation au travail du jour.',
    intro: 'À partir du Galop 5 et surtout au Galop 6, le cavalier doit savoir mener seul la détente de son cheval. Une détente réussie échauffe progressivement muscles et articulations, installe la décontraction et prépare précisément les exercices de la séance.',
    sections: [
      [
        'Phase 1 : mise en route libre et observation au pas (5 à 10 min)',
        'Commence systématiquement par marcher rênes longues dans un pas actif et régulier, en changeant de main au moins une fois. Cette phase lubrifie les articulations, met en route le système cardio-respiratoire et te laisse le temps d’observer ton cheval : est-il raide d’un côté, précipité, endormi ou distrait par l’environnement ? Ajuste le contact très progressivement sans jamais chercher une attitude figée dès les premières minutes.'
      ],
      [
        'Phase 2 : cadence, équilibre et mobilisation aux deux mains',
        'Passe au trot enlevé sur des lignes droites et de grandes courbes (cercles de 20 mètres, grandes diagonales, serpentines larges) en veillant à travailler équitablement à main gauche et à main droite. Multiplie les transitions simples pas–trot–pas pour vérifier la réponse aux jambes et la légèreté devant la main. Introduis ensuite le galop en équilibre ou légèrement assis sur de grands tracés pour délier le dos, faire souffler le cheval et tester le contrôle de la cadence.'
      ],
      [
        'Phase 3 : gymnastique spécifique selon l’objectif de la séance',
        'Les cinq dernières minutes de détente préparent directement le corps de séance. Avant un cours de dressage, privilégie des transitions rapprochées, quelques extensions d’encolure et des amorces de déplacements latéraux (cession à la jambe au pas ou au trot). Avant une séance d’obstacle, travaille la réactivité sur des variations d’amplitude au galop, le tracé précis et deux ou trois sauts sur une petite barre de réglage ou un croisillon aux deux mains.'
      ],
      [
        'Gérer les pauses et la récupération de fin de séance',
        'Intercale de vraies pauses rênes longues au pas dès que le cheval répond bien à une demande : elles favorisent la décontraction mentale et musculaire. En fin de séance, garde toujours plusieurs minutes de trot léger en extension d’encolure puis de pas rênes longues jusqu’à ce que la respiration redevienne calme avant de rentrer aux écuries.'
      ]
    ],
    points: [
      'Toujours progresser du plus simple (lignes droites, grandes courbes) vers le plus exigeant.',
      'Travailler autant à main gauche qu’à main droite pour préserver la symétrie.',
      'Une bonne détente se termine avec un cheval disponible, calme et prêt — jamais fatigué.'
    ]
  },
  {
    slug: 'reviser-apres-erreur',
    titre: 'Transformer une erreur de quiz en acquis durable',
    niveaux: 'Tous niveaux',
    niveauxNums: [1, 2, 3, 4, 5, 6, 7],
    guideSlugs: ['lettres-de-manege', 'anatomie-sabot-pied-du-cheval'],
    description: 'Méthode simple pour exploiter tes erreurs de quiz Galop : identifier les confusions de vocabulaire, créer ton carnet d’erreurs et valider tes progrès.',
    intro: 'Un score de 6/10 sur un quiz d’entraînement est souvent plus utile qu’un 10/10 facile, à condition d’analyser pourquoi les quatre erreurs se sont produites. Voici comment transformer chaque mauvaise réponse en point acquis définitivement.',
    sections: [
      [
        'Classer son erreur parmi trois causes précises',
        'Avant de passer à la question suivante, demande-toi ce qui t’a fait hésiter. S’agit-il d’une lecture trop rapide de l’énoncé (un mot comme « extérieur », « postérieur » ou « sauf » manqué), d’une confusion entre deux termes proches (par exemple garrot et croupe, pli et incurvation, volte et demi-volte, balzane et grande balzane), ou d’une notion que tu n’avais pas encore vue dans la fiche ? Chaque cause appelle une correction différente.'
      ],
      [
        'Reformuler la règle en une phrase courte et visuelle',
        'Lis l’explication affichée après ta réponse, puis résume-la dans ta tête en une règle ultra-courte que tu pourrais réciter sans réfléchir. Exemples : « La demi-volte change de main, la volte non » ; « Le bai a toujours les crins et le bas des membres noirs » ; « Température normale du cheval adulte au repos : 37,5 à 38 °C ». Si tu utilises un petit carnet de révision, n’y note que ces phrases-clés — jamais des pages recopiées.'
      ],
      [
        'Aller vérifier le schéma ou la fiche correspondante',
        'Lorsque plusieurs erreurs touchent le même thème (par exemple l’anatomie du sabot, les parties du filet ou les lettres du manège), ne relance pas immédiatement le quiz à l’aveugle. Ouvre la fiche illustrée de ton niveau ou le guide thématique correspondant pendant deux minutes pour revoir le schéma complet : situer l’élément dans son ensemble règle souvent trois ou quatre erreurs d’un coup.'
      ],
      [
        'Rejouer le thème à froid puis valider sur l’examen blanc',
        'Attends au moins le lendemain avant de refaire le quiz raté. Si tu le refais dix secondes après, tu te souviens juste de la position de la bonne réponse et non de la notion. Une fois que ton tableau de progression affiche au moins 80 % sur le thème à froid, passe un examen blanc chronométré pour vérifier que tu gardes la même précision quand toutes les questions sont mélangées.'
      ]
    ],
    points: [
      'Ne clique pas trop vite sur « Question suivante » : 20 secondes sur l’explication suffisent.',
      'Note uniquement tes confusions récurrentes sous forme de règles en une ligne.',
      'Refais le quiz raté le lendemain, jamais dans la minute qui suit.'
    ]
  }
];
