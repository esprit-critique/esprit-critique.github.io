// experiences.js : expériences classiques de la psychologie du raisonnement, et expériences de pensée.
// Chaque expérience a un id, une section de la page Ateliers, un pictogramme, une couleur, une durée
// et une fonction lancer(zone). Adresses : #tests/…
// Outils communs (derouler, afficherScore, tirerNouveaux, ajouterExplication…) : ateliers.js.

// ===================== Contenus =====================

// Test de réflexion cognitive : trois questions de Frederick (2005) et quatre du « CRT-2 »
// de Thomson et Oppenheimer (2016). « reussite » : part de bonnes réponses dans l'étude de 2016
// (travailleurs en ligne américains, environ 140 personnes).
// Niveaux : 1, questions réussies par au moins un tiers des participants (Frederick, 2005 ; Thomson et Oppenheimer, 2016) ;
// 2, variantes de même structure, et deux questions de lecture attentive ; 3, problèmes à deux étapes, et la question
// la moins réussie (le trou, 16 %). Les variantes n'ont pas de taux de réussite publié : aucun n'est affiché.
// 4 et 5 : problèmes originaux du site, de même mécanisme (réponse intuitive fausse), en deux ou trois étapes ;
// toutes les réponses sont vérifiées par le calcul.
const QUESTIONS_CRT = [
  { id: "batte", niveau: 1, texte: "Une batte et une balle coûtent 1,10 € au total. La batte coûte 1 € de plus que la balle. Combien coûte la balle ?", unite: "centimes", juste: 5, intuitive: 10, euros: true,
    explication: "Si la balle coûtait 10 centimes, la batte coûterait 1,10 € et le total 1,20 €. Avec x le prix de la balle : x + (x + 1) = 1,10 ; donc x = 0,05 €.", reussite: 48 },
  { id: "machines", niveau: 1, texte: "Si 5 machines fabriquent 5 objets en 5 minutes, combien de temps faut-il à 100 machines pour fabriquer 100 objets ?", unite: "minutes", juste: 5, intuitive: 100,
    explication: "Chaque machine fabrique un objet en 5 minutes. 100 machines fabriquent donc 100 objets en 5 minutes.", reussite: 34 },
  { id: "nenuphars", niveau: 1, texte: "Dans un lac, une étendue de nénuphars double de surface chaque jour. Il lui faut 48 jours pour couvrir tout le lac. Combien de jours lui faut-il pour en couvrir la moitié ?", unite: "jours", juste: 47, intuitive: 24,
    explication: "La surface double chaque jour : la veille du jour où le lac est couvert, elle en couvrait la moitié.", reussite: 52 },
  { id: "course", niveau: 1, texte: "Pendant une course, vous dépassez la personne qui est en deuxième position. À quelle place êtes-vous ?", unite: "e place", juste: 2, intuitive: 1, mots: { 1: ["premier", "premiere", "1er", "1re", "first", "1st"], 2: ["deuxieme", "second", "seconde", "2e", "2eme", "2nd"] },
    explication: "En dépassant le deuxième, vous prenez sa place : vous êtes deuxième. Le premier est toujours devant vous.", reussite: 63 },
  { id: "moutons", niveau: 1, texte: "Un fermier a 15 moutons. Tous meurent sauf 8. Combien en reste-t-il ?", unite: "moutons", juste: 8, intuitive: 7,
    explication: "« Tous sauf 8 » : il en reste 8. La soustraction 15 − 8 s'impose à l'esprit avant la lecture attentive.", reussite: 83 },
  { id: "emilie", niveau: 1, texte: "Le père d'Émilie a trois filles. Les deux premières s'appellent Avril et Mai. Comment s'appelle la troisième ?", unite: "", texteLibre: true, juste: "emilie", intuitive: "juin",
    explication: "Émilie, puisque c'est la fille de son père. La suite des mois suggère « Juin ».", reussite: 62 },
  { id: "trou", niveau: 3, texte: "Combien y a-t-il de mètres cubes de terre dans un trou de 3 m de profondeur, 3 m de largeur et 3 m de longueur ?", unite: "m³", juste: 0, intuitive: 27, mots: { 0: ["aucun", "rien", "zero", "0", "none", "nothing", "no"] },
    explication: "Aucun : un trou est vide. Le calcul 3 × 3 × 3 = 27 s'impose avant la question elle-même.", reussite: 16 },
  // Variantes : même structure que les questions publiées, autres nombres (réponses vérifiées par le calcul)
  { id: "stylo", niveau: 2, texte: "Un stylo et une gomme coûtent 2,40 € au total. Le stylo coûte 2 € de plus que la gomme. Combien coûte la gomme ?", unite: "centimes", juste: 20, intuitive: 40, euros: true,
    explication: "Avec x le prix de la gomme : x + (x + 2) = 2,40 ; donc x = 0,20 €. À 40 centimes, le stylo coûterait 2,40 € à lui seul." },
  { id: "raquette", niveau: 2, texte: "Une raquette et un volant coûtent 3,30 € au total. La raquette coûte 3 € de plus que le volant. Combien coûte le volant ?", unite: "centimes", juste: 15, intuitive: 30, euros: true,
    explication: "Avec x le prix du volant : x + (x + 3) = 3,30 ; donc x = 0,15 €. À 30 centimes, le total serait de 3,60 €." },
  { id: "imprimantes", niveau: 2, texte: "Si 3 imprimantes impriment 3 affiches en 3 minutes, combien de temps faut-il à 60 imprimantes pour imprimer 60 affiches ?", unite: "minutes", juste: 3, intuitive: 60,
    explication: "Chaque imprimante imprime une affiche en 3 minutes : 60 imprimantes impriment 60 affiches en 3 minutes." },
  { id: "virus", niveau: 2, texte: "Un virus informatique double chaque heure le nombre de fichiers infectés. Il lui faut 10 heures pour infecter tout le disque. Combien d'heures lui faut-il pour en infecter la moitié ?", unite: "heures", juste: 9, intuitive: 5,
    explication: "Le nombre de fichiers infectés double chaque heure : une heure avant que tout soit infecté, la moitié l'était." },
  { id: "mois", niveau: 2, texte: "Combien de mois de l'année comptent 28 jours ?", unite: "mois", juste: 12, intuitive: 1, mots: { 12: ["douze", "tous", "twelve", "all"], 1: ["un", "fevrier", "one", "february"] },
    explication: "Tous les mois comptent au moins 28 jours : douze. La question fait penser à février, le seul mois qui, trois années sur quatre, n'en compte que 28." },
  { id: "pommes", niveau: 2, texte: "Il y a trois pommes sur une table. Vous en prenez deux. Combien de pommes avez-vous ?", unite: "pommes", juste: 2, intuitive: 1, mots: { 2: ["deux", "two"], 1: ["une", "un", "one"] },
    explication: "Vous en avez deux : celles que vous avez prises. La soustraction 3 − 2 répond à une autre question, combien il en reste sur la table." },
  { id: "nenuphars-quart", niveau: 3, texte: "Dans un lac, une étendue de nénuphars double de surface chaque jour. Il lui faut 48 jours pour couvrir tout le lac. Combien de jours lui faut-il pour en couvrir le quart ?", unite: "jours", juste: 46, intuitive: 12,
    explication: "La veille du 48e jour, elle couvre la moitié du lac ; l'avant-veille, le quart : 46 jours." },
  { id: "deux-plants", niveau: 3, texte: "Un plant de nénuphar double de surface chaque jour et couvre tout un lac en 48 jours. Si l'on avait commencé avec deux plants identiques au lieu d'un, combien de jours aurait-il fallu pour couvrir le lac ?", unite: "jours", juste: 47, intuitive: 24,
    explication: "Deux plants, c'est la surface qu'un seul plant atteint au bout d'un jour : on gagne une journée, pas la moitié du temps." },
  { id: "bacteries", niveau: 3, texte: "Une culture de bactéries triple de volume chaque heure et remplit un flacon en 12 heures. Au bout de combien d'heures remplissait-elle le tiers du flacon ?", unite: "heures", juste: 11, intuitive: 4,
    explication: "Le volume triple chaque heure : une heure avant que le flacon soit plein, il l'était au tiers." },
  { id: "couturiers", niveau: 3, texte: "5 couturiers cousent 5 robes en 5 jours. Combien de jours faut-il à 10 couturiers pour coudre 20 robes ?", unite: "jours", juste: 10, intuitive: 5,
    explication: "Un couturier coud une robe en 5 jours. 10 couturiers cousent 10 robes en 5 jours, donc 20 robes en 10 jours." },
  { id: "escargot", niveau: 3, texte: "Un escargot part du pied d'un mur de 10 m et grimpe le long de celui-ci. Chaque jour, il monte de 3 m ; chaque nuit, il redescend de 2 m. En combien de jours atteint-il le haut du mur ?", unite: "jours", juste: 8, intuitive: 10,
    explication: "Chaque jour suivi d'une nuit le fait monter de 1 m : au matin du 8e jour, il est à 7 m. Ce jour-là, il monte de 3 m et atteint le haut, sans redescendre."  },
  { id: "batte-gant", niveau: 4, texte: "Une batte, une balle et un gant coûtent 1,65 € au total. La batte coûte 1 € de plus que la balle, et le gant 50 centimes de plus que la balle. Combien coûte la balle ?", unite: "centimes", juste: 5, intuitive: 15, euros: true,
    explication: "Avec x le prix de la balle : x + (x + 1) + (x + 0,50) = 1,65 ; donc 3x = 0,15 et x = 0,05 €. À 15 centimes, le total serait de 1,95 €." },
  { id: "machines-quatre", niveau: 4, texte: "Si 6 machines fabriquent 6 objets en 6 minutes, combien de temps faut-il à 3 machines pour fabriquer 12 objets ?", unite: "minutes", juste: 24, intuitive: 12,
    explication: "Chaque machine fabrique un objet en 6 minutes. 3 machines fabriquent 3 objets en 6 minutes ; pour 12 objets, il faut quatre fois plus de temps : 24 minutes." },
  { id: "peintres", niveau: 4, texte: "3 peintres peignent 3 clôtures en 3 heures. Combien de clôtures 6 peintres peignent-ils en 6 heures ?", unite: "clôtures", juste: 12, intuitive: 6,
    explication: "Un peintre peint une clôture en 3 heures, donc deux en 6 heures. 6 peintres en peignent 6 × 2 = 12 : le nombre de peintres et la durée doublent tous les deux." },
  { id: "remises", niveau: 4, texte: "Un manteau est soldé à −20 %, puis le prix soldé baisse encore de 20 %. Quelle est la remise totale par rapport au prix de départ ?", unite: "%", juste: 36, intuitive: 40,
    explication: "Après la première remise, le manteau vaut 80 % de son prix ; après la seconde, 80 % de 80 %, soit 64 %. La remise totale est de 36 % : la seconde porte sur un prix déjà réduit." },
  { id: "etang", niveau: 4, texte: "Une étendue d'algues double de surface chaque jour et couvre tout un étang en 32 jours. Combien de jours lui faut-il pour en couvrir le huitième ?", unite: "jours", juste: 29, intuitive: 4,
    explication: "Au 31e jour, elle couvre la moitié de l'étang ; au 30e, le quart ; au 29e, le huitième. Diviser 32 par 8 suppose une croissance régulière, pas un doublement." },
  { id: "hausse-baisse", niveau: 5, texte: "Un prix augmente de 50 %, puis baisse de 50 %. Le prix final représente quel pourcentage du prix de départ ?", unite: "%", juste: 75, intuitive: 100,
    explication: "Après la hausse, le prix vaut 150 % du départ ; la baisse de 50 % porte sur ce nouveau prix : 50 % de 150 %, soit 75 %. Les deux variations ne s'annulent pas, car elles ne portent pas sur la même base." },
  { id: "puits", niveau: 5, texte: "Un escargot est au fond d'un puits de 20 m. Chaque jour, il monte de 5 m ; chaque nuit, il redescend de 3 m. En combien de jours sort-il du puits ?", unite: "jours", juste: 9, intuitive: 10,
    explication: "Chaque jour suivi d'une nuit le fait monter de 2 m : au matin du 9e jour, il est à 16 m. Ce jour-là, il monte de 5 m et sort, sans redescendre. Diviser 20 par 2 oublie la dernière montée." },
  { id: "bacteries-quatre", niveau: 5, texte: "Une bactérie se divise en deux chaque minute ; partie d'une seule bactérie, la culture remplit un flacon en 60 minutes. Partie de 4 bactéries, en combien de minutes remplit-elle le flacon ?", unite: "minutes", juste: 58, intuitive: 15,
    explication: "Une bactérie devient 4 bactéries en 2 minutes (1, 2, 4). Partir de 4, c'est donc avoir 2 minutes d'avance : 58 minutes. Diviser 60 par 4 suppose que la croissance est proportionnelle au nombre de départ." },
  { id: "aiguilles", niveau: 5, texte: "Combien de fois, de minuit inclus à minuit suivant exclu, la grande et la petite aiguille d'une horloge se superposent-elles ?", unite: "fois", juste: 22, intuitive: 24,
    explication: "La grande aiguille rattrape la petite toutes les 12/11 heures (environ 1 h 05), et non toutes les heures : 11 fois en 12 heures, donc 22 fois en 24 heures. Entre 11 heures et 13 heures, il n'y a qu'une superposition, à midi." },
  // Ajouts du 22 novembre 2026 (lot 2), contre-vérifiés par l'agent verificateur-sources
  { id: "demi", niveau: 2, texte: "Divisez 30 par un demi, puis ajoutez 10. Quel nombre obtenez-vous ?", unite: "", juste: 70, intuitive: 25,
    explication: "On obtient 70. Diviser par un demi, c'est multiplier par 2 : 30 ÷ 0,5 = 60, puis 60 + 10 = 70. On lit « diviser par deux », d'où 15 + 10 = 25." },
  { id: "pliage", niveau: 2, texte: "On plie une feuille de papier en deux, puis on replie le tout en deux, et ainsi de suite : cinq pliages en tout. Combien d'épaisseurs de papier obtient-on ?", unite: "épaisseurs", juste: 32, intuitive: 10,
    explication: "On obtient 32 épaisseurs. Chaque pliage double le nombre d'épaisseurs : 2, 4, 8, 16, 32. Compter « deux de plus » par pliage (5 × 2 = 10) traite un doublement comme une addition." },
  { id: "tunnel", niveau: 3, texte: "Un train de 1 km de long roule à 1 km par minute et traverse un tunnel de 1 km. Combien de minutes s'écoulent entre l'entrée de l'avant du train dans le tunnel et la sortie de l'arrière ?", unite: "minutes", juste: 2, intuitive: 1, mots: { 2: ["deux", "two"], 1: ["une", "un", "one"] },
    explication: "Il s'écoule 2 minutes. L'avant doit parcourir le tunnel (1 km), puis encore la longueur du train (1 km) pour que l'arrière en sorte : 2 km à 1 km par minute. On oublie que le train lui-même a une longueur." },
  { id: "pizzas", niveau: 3, texte: "Combien de pizzas de 15 cm de diamètre faut-il pour avoir autant à manger qu'avec une pizza de 30 cm de diamètre, de même épaisseur et de même garniture ?", unite: "pizzas", juste: 4, intuitive: 2, mots: { 4: ["quatre", "four"], 2: ["deux", "two"] },
    explication: "Il en faut 4. La quantité dépend de la surface, qui varie comme le carré du diamètre : doubler le diamètre multiplie la surface par 2 × 2 = 4. On compare les diamètres au lieu des surfaces." },
  { id: "saumure", niveau: 5, texte: "Une cuve contient 100 kg d'eau salée, dont 99 % d'eau en poids. On laisse l'eau s'évaporer jusqu'à ce qu'elle ne représente plus que 98 % du poids. Combien pèse alors le contenu de la cuve ?", unite: "kg", juste: 50, intuitive: 99,
    explication: "Il pèse 50 kg. Le sel ne s'évapore pas : il reste 1 kg de sel, qui représentait 1 % du poids et en représente maintenant 2 %. Le total est donc de 1 ÷ 0,02 = 50 kg. Passer de 99 % à 98 % d'eau semble un changement d'un point, mais la part du sel, elle, double." },
];

// Tâche de Wason : versions abstraites (presque toujours ratées) et versions concrètes
const WASON_ABSTRAITES = [
  () => {
    const voyelle = melanger(["A", "E", "U"])[0], consonne = melanger(["K", "D", "R"])[0];
    const pair = melanger(["4", "6", "8"])[0], impair = melanger(["3", "7", "9"])[0];
    return {
      consigne: "Chaque carte porte une lettre sur une face et un nombre sur l'autre.",
      regle: "Règle : si une carte porte une voyelle d'un côté, alors elle porte un nombre pair de l'autre côté.",
      cartes: [voyelle, consonne, pair, impair],
      explication: T("La règle est de la forme « si P, alors Q ». Il faut retourner {0} (une voyelle : vérifier qu'il y a bien un nombre pair derrière) et {1} (si une voyelle s'y cache, la règle est violée). Le {2} est inutile : la règle ne dit rien des consonnes, et une consonne derrière un nombre pair ne la contredit pas. Le réflexe de retourner le {2} consiste à chercher une confirmation au lieu d'une réfutation possible.", voyelle, impair, pair)
    };
  },
  () => ({
    consigne: "Chaque carte porte une couleur sur une face et une forme sur l'autre.",
    regle: "Règle : si une carte est rouge d'un côté, alors elle porte un cercle de l'autre côté.",
    cartes: ["Rouge", "Bleu", "Cercle", "Carré"],
    petites: true,
    explication: "Il faut retourner la carte rouge (vérifier qu'elle porte un cercle) et la carte « carré » (si elle est rouge, la règle est violée). Retourner « cercle » ne peut pas mettre la règle en défaut : la règle n'interdit pas aux cartes bleues de porter un cercle."
  })
];

// Pour aller plus loin : le problème THOG (Wason et Brooks, 1979), plus difficile que la tâche de sélection
function problemeThog() {
  const bloc = el("div", "section");
  bloc.append(el("h3", null, "Pour aller plus loin : le problème THOG"),
    paragraphe("Quatre figures : un losange noir, un losange blanc, un rond noir et un rond blanc. J'ai choisi une couleur (noir ou blanc) et une forme (losange ou rond). Est un THOG toute figure qui a exactement l'une des deux caractéristiques choisies, la couleur ou la forme, mais pas les deux. Le losange noir est un THOG."),
    el("p", "cas", "Parmi les trois autres figures, lesquelles sont des THOG ?"));
  const options = ["Le losange blanc et le rond noir", "Le rond blanc seulement", "Aucune", "On ne peut pas savoir"];
  const boutons = options.map((texte, k) => {
    const b = boutonChoix(texte, k);
    b.addEventListener("click", () => {
      boutons.forEach(x => { x.disabled = true; });
      boutons[1].classList.add("juste");
      if (k !== 1) b.classList.add("faux");
      const retour = el("div", "retour-quiz");
      retour.append(el("p", "verdict " + (k === 1 ? "juste" : "faux"), k === 1 ? "Juste : le rond blanc seulement." : "Réponse : le rond blanc seulement."),
        paragraphe("Le losange noir a exactement une caractéristique choisie. Soit c'est la couleur (noir) et la forme choisie est le rond ; soit c'est la forme (losange) et la couleur choisie est le blanc. Dans les deux cas, le rond blanc a exactement une caractéristique choisie : c'est un THOG. Le losange blanc et le rond noir en ont soit zéro, soit deux : ce ne sont pas des THOG."),
        paragraphe("La réponse intuitive, « le losange blanc et le rond noir », retient ce qui ressemble au losange noir. Il faut au contraire envisager chacune des deux hypothèses possibles et en tirer les conséquences. Wason et Brooks (1979) ont fait de ce problème une épreuve classique de raisonnement hypothétique.", "source"));
      bloc.appendChild(retour);
    });
    bloc.appendChild(b);
    return b;
  });
  return bloc;
}

const WASON_CONCRETES = [
  {
    consigne: "Vous contrôlez un bar. Chaque carte représente un client : ce qu'il boit sur une face, son âge sur l'autre.",
    regle: "Règle : si une personne boit de l'alcool, alors elle a au moins 18 ans.",
    cartes: ["Bière", "Soda", "25 ans", "16 ans"],
    explication: "Il faut vérifier l'âge du buveur de bière et la boisson du client de 16 ans. C'est exactement la même structure logique que la version abstraite (P, et non-Q), mais la plupart des gens la trouvent évidente (Griggs et Cox, 1982, avec une règle sur l'âge légal de la bière)."
  },
  {
    consigne: "Vous triez le courrier. Chaque carte représente une enveloppe : fermée ou ouverte d'un côté, son timbre de l'autre.",
    regle: "Règle : si une enveloppe est fermée, alors elle doit porter un timbre à tarif plein.",
    cartes: ["Fermée", "Ouverte", "Tarif plein", "Tarif réduit"],
    explication: "Il faut vérifier le timbre de l'enveloppe fermée et l'état de l'enveloppe au tarif réduit. Johnson-Laird, Legrenzi et Legrenzi (1972) ont utilisé une règle postale de ce type, familière à leurs participants britanniques : la plupart réussissaient."
  },
  {
    consigne: "Dans une île, une coutume régit la consommation de manioc, un aliment très recherché. Chaque carte représente un homme : ce qu'il mange sur une face, s'il porte un tatouage sur l'autre.",
    regle: "Règle : si un homme mange du manioc, alors il doit avoir un tatouage au visage.",
    cartes: ["Mange du manioc", "Mange des noix", "Tatoué", "Pas de tatouage"],
    petites: true,
    explication: "Il faut vérifier si le mangeur de manioc est tatoué… et ce que mange l'homme sans tatouage. Leda Cosmides (1989) a observé que des règles totalement inconnues sont bien résolues dès qu'elles prennent la forme d'un contrat social (un privilège réservé à ceux qui remplissent une condition) : nous serions particulièrement doués pour repérer les tricheurs."
  }
];

// Règles cachées possibles pour le jeu 2, 4, 6 : chacune accepte sa suite d'exemple (2, 4, 6 par défaut, ou « graine »)
// Règles cachées. graine : la suite donnée en exemple (2, 4, 6 par défaut) ; evidente : l'hypothèse que cette suite
// suggère le plus, et qu'une suite « informative » doit pouvoir mettre en défaut en sortant de son cadre.
// Niveaux : 1, la règle de Wason ; 2, autres règles larges ; 3, règles plus fines, avec un budget de 8 suites ;
// 4 et 5 : règles que la suite donnée en exemple masque mieux encore (budget de 8 puis de 6 suites).
const PLUS_DEUX = { texte: "des nombres pairs qui augmentent de 2", test: (a, b, c) => a % 2 === 0 && b === a + 2 && c === b + 2 };
const REGLES_246 = [
  { id: "croissants", niveau: 1, texte: "trois nombres strictement croissants", test: (a, b, c) => a < b && b < c },
  { id: "differents", niveau: 2, texte: "trois nombres tous différents", test: (a, b, c) => a !== b && b !== c && a !== c },
  { id: "somme", niveau: 2, texte: "le troisième nombre est la somme des deux premiers", test: (a, b, c) => Math.abs(a + b - c) < 1e-9 },
  { id: "dernier", niveau: 2, texte: "le dernier nombre est le plus grand des trois", test: (a, b, c) => c > a && c > b },
  { id: "pairs", niveau: 1, texte: "trois nombres pairs", test: (a, b, c) => [a, b, c].every(x => Number.isInteger(x) && x % 2 === 0) },
  { id: "somme-paire", niveau: 2, texte: "la somme des trois nombres est paire", test: (a, b, c) => Number.isInteger(a + b + c) && (a + b + c) % 2 === 0 },
  { id: "extremes", niveau: 1, texte: "le premier nombre est plus petit que le troisième", test: (a, b, c) => a < c },
  { id: "ecart-croissant", niveau: 3, texte: "l'écart entre deux nombres successifs augmente", test: (a, b, c) => c - b > b - a,
    graine: [1, 2, 4], evidente: { texte: "chaque nombre est le double du précédent", test: (a, b, c) => b === 2 * a && c === 2 * b } },
  { id: "deux-pairs", niveau: 3, texte: "exactement deux des trois nombres sont pairs", test: (a, b, c) => [a, b, c].filter(x => Number.isInteger(x) && x % 2 === 0).length === 2,
    graine: [2, 3, 4], evidente: { texte: "trois entiers consécutifs", test: (a, b, c) => b === a + 1 && c === b + 1 } },
  { id: "moyenne", niveau: 3, texte: "le deuxième nombre est la moyenne des deux autres", test: (a, b, c) => Math.abs(2 * b - a - c) < 1e-9 },
  { id: "multiple", niveau: 3, texte: "le troisième nombre est un multiple du premier", test: (a, b, c) => a !== 0 && Number.isInteger(c / a) },
  { id: "un-pair", niveau: 4, texte: "au moins un des trois nombres est pair", test: (a, b, c) => [a, b, c].some(x => Number.isInteger(x) && x % 2 === 0),
    graine: [3, 5, 8], evidente: { texte: "deux nombres impairs, puis un nombre pair", test: (a, b, c) => [a, b].every(x => Number.isInteger(x) && Math.abs(x % 2) === 1) && Number.isInteger(c) && c % 2 === 0 } },
  { id: "somme-moins-20", niveau: 4, texte: "la somme des trois nombres est inférieure à 20", test: (a, b, c) => a + b + c < 20,
    graine: [3, 5, 7], evidente: { texte: "trois nombres impairs qui augmentent de 2", test: (a, b, c) => Number.isInteger(a) && Math.abs(a % 2) === 1 && b === a + 2 && c === b + 2 } },
  { id: "milieu-plus-grand", niveau: 4, texte: "le deuxième nombre est le plus grand des trois", test: (a, b, c) => b > a && b > c,
    graine: [2, 9, 4], evidente: { texte: "un nombre impair entre deux nombres pairs", test: (a, b, c) => [a, c].every(x => Number.isInteger(x) && x % 2 === 0) && Number.isInteger(b) && Math.abs(b % 2) === 1 } },
  { id: "carre", niveau: 5, texte: "le troisième nombre est le carré de l'un des deux premiers", test: (a, b, c) => c === a * a || c === b * b,
    graine: [2, 3, 9], evidente: { texte: "le troisième nombre est le carré du deuxième", test: (a, b, c) => c === b * b } },
  { id: "parites-melangees", niveau: 5, texte: "les trois nombres n'ont pas tous la même parité", test: (a, b, c) => [a, b, c].every(Number.isInteger) && new Set([a, b, c].map(x => Math.abs(x % 2))).size === 2,
    graine: [1, 2, 3], evidente: { texte: "trois entiers consécutifs", test: (a, b, c) => b === a + 1 && c === b + 1 } },
  { id: "non-entier", niveau: 5, texte: "au moins un des trois nombres n'est pas entier", test: (a, b, c) => [a, b, c].some(x => !Number.isInteger(x)),
    graine: [1.5, 3, 4.5], evidente: { texte: "des nombres qui augmentent de 1,5", test: (a, b, c) => Math.abs(b - a - 1.5) < 1e-9 && Math.abs(c - b - 1.5) < 1e-9 } }
];

// Problèmes classiques. type « choix » : une bonne réponse ; « nombre » : réponse chiffrée ;
// « paire » : deux choix successifs, dont on vérifie la cohérence.
// Niveaux : 1, problèmes à une étape, très connus ; 2, problèmes qui demandent de comparer ou de combiner ;
// 3, problèmes qui demandent un calcul de probabilité conditionnelle ou de repérer une variable cachée ;
// 4 et 5 : problèmes originaux du site (données fictives, réponses vérifiées par le calcul), qui combinent deux pièges
// ou demandent un raisonnement en plusieurs étapes.
const PROBLEMES = [
  { id: "linda", niveau: 1, titre: "Linda", type: "choix",
    enonce: "Linda a 31 ans. Elle est célibataire, franche et très brillante. Elle a étudié la philosophie. Étudiante, elle se préoccupait beaucoup des questions de discrimination et de justice sociale, et a participé à des manifestations antinucléaires. Quelle affirmation est la plus probable ?",
    options: ["Linda est guichetière dans une banque.", "Linda est guichetière dans une banque et militante féministe."], juste: 0,
    resultat: "Tversky et Kahneman (1983) : environ 85 % des participants choisissent la seconde réponse, parce que la description ressemble au stéréotype d'une militante.",
    explication: "Toutes les guichetières féministes sont des guichetières : la probabilité de « guichetière et féministe » ne peut pas dépasser celle de « guichetière ». P(A et B) ≤ P(A), quelle que soit la description.",
    liens: [["#biais/conjonction", "Erreur de conjonction"]] },
  { id: "maternites", niveau: 2, titre: "Les deux maternités", type: "choix",
    enonce: "Une ville compte deux maternités. Dans la grande naissent environ 45 bébés par jour, dans la petite environ 15. Environ 50 % des bébés sont des garçons, mais la proportion varie d'un jour à l'autre. Pendant un an, chaque maternité a compté les jours où plus de 60 % des bébés nés étaient des garçons. Laquelle en a compté le plus ?",
    options: ["La grande maternité", "La petite maternité", "À peu près autant (à 5 % près)"], juste: 1,
    resultat: "Tversky et Kahneman (1974) : 56 % des participants répondent « à peu près autant », 22 % « la grande » et 22 % « la petite ».",
    explication: "Plus un échantillon est petit, plus ses proportions s'écartent de la moyenne. Si chaque naissance donne un garçon une fois sur deux, plus de 60 % de garçons se produit environ 55 jours par an avec 15 naissances, contre environ 25 jours avec 45 naissances (calcul exact par la loi binomiale).",
    simulation: "maternites",
    liens: [["#biais/taille-echantillon", "Insensibilité à la taille de l'échantillon"]] },
  { id: "taxi", niveau: 3, titre: "Le taxi", type: "nombre",
    enonce: "Dans une ville, 85 % des taxis sont verts et 15 % sont bleus. Un taxi a renversé un piéton de nuit et pris la fuite. Un témoin affirme qu'il était bleu. Testé dans les mêmes conditions de visibilité, ce témoin reconnaît correctement la couleur dans 80 % des cas et se trompe dans 20 % des cas. Quelle est la probabilité que le taxi soit bleu ?",
    unite: "%", reponse: 41, tolerance: 5,
    resultat: "La réponse la plus fréquente est 80 % : la fiabilité du témoin, sans tenir compte de la rareté des taxis bleus (Tversky et Kahneman, 1982).",
    explication: "Sur 100 accidents de ce type : 15 impliquent un taxi bleu, que le témoin reconnaît 12 fois ; 85 impliquent un taxi vert, que le témoin prend pour un bleu 17 fois. Parmi les 29 taxis désignés comme bleus, 12 le sont vraiment : 12 / 29 ≈ 41 %.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "dick", niveau: 2, titre: "Ingénieurs et avocats", type: "nombre",
    enonce: "Un groupe compte 30 ingénieurs et 70 avocats. On en tire une personne au hasard. Sa description : « Dick a 30 ans. Il est marié, sans enfants. Très capable et très motivé, il promet de réussir dans son domaine. Ses collègues l'apprécient. » Quelle est la probabilité que Dick soit ingénieur ?",
    unite: "%", reponse: 30, tolerance: 5,
    resultat: "Kahneman et Tversky (1973) : les participants répondaient 50 %, que le groupe compte 30 % ou 70 % d'ingénieurs. Sans description, ils utilisaient correctement les proportions.",
    explication: "La description ne dit rien de la profession : elle ne doit pas modifier la proportion de départ, 30 %. Une information sans valeur suffit pourtant à faire oublier le taux de base.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "steve", niveau: 1, titre: "Steve", type: "choix",
    enonce: "« Steve est très timide et renfermé, toujours serviable, mais peu intéressé par les gens ou par le monde réel. Doux et ordonné, il a besoin d'ordre et de structure, et la passion du détail. » Steve est-il plus probablement bibliothécaire ou agriculteur ?",
    options: ["Bibliothécaire", "Agriculteur"], juste: 1,
    resultat: "Tversky et Kahneman (1974) : on classe les métiers selon leur ressemblance avec le stéréotype, sans tenir compte du nombre de personnes qui les exercent.",
    explication: "La description évoque le stéréotype du bibliothécaire, mais les agriculteurs sont bien plus nombreux : même si une faible part d'entre eux lui ressemble, ils l'emportent en nombre. Kahneman (2011) rappelle qu'aux États-Unis on compte plus de vingt agriculteurs pour un bibliothécaire, parmi les hommes.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "epidemie", niveau: 1, titre: "L'épidémie", type: "paire",
    enonce: "Une épidémie inhabituelle menace de tuer 600 personnes. Deux programmes sont proposés. Programme A : 200 personnes seront sauvées. Programme B : une chance sur trois de sauver les 600 personnes, deux chances sur trois de ne sauver personne.",
    options: ["Programme A", "Programme B"],
    enonce2: "Même situation, deux autres programmes. Programme C : 400 personnes mourront. Programme D : une chance sur trois que personne ne meure, deux chances sur trois que les 600 meurent.",
    options2: ["Programme C", "Programme D"],
    coherent: (r1, r2) => r1 === r2,
    resultat: "Tversky et Kahneman (1981), auprès de deux groupes différents : 72 % choisissent A dans la première formulation, 78 % choisissent D dans la seconde.",
    explication: "A et C décrivent exactement la même issue (200 survivants, 400 morts), comme B et D. Présentée en vies sauvées, l'option sûre attire ; présentée en morts, c'est le pari. Vous avez vu les deux formulations à la suite, ce qui aide à rester cohérent : l'effet est bien plus fort quand chacun n'en voit qu'une.",
    liens: [["#biais/cadrage", "Effet de cadrage"], ["#biais/aversion-perte", "Aversion à la perte"]] },
  { id: "allais", niveau: 2, titre: "Deux loteries", type: "paire",
    enonce: "Choisissez entre deux loteries. A : 2 500 € avec une probabilité de 33 %, 2 400 € avec 66 %, rien avec 1 %. B : 2 400 € à coup sûr.",
    options: ["A", "B"],
    enonce2: "Choisissez maintenant entre C : 2 500 € avec une probabilité de 33 %, rien sinon ; et D : 2 400 € avec une probabilité de 34 %, rien sinon.",
    options2: ["C", "D"],
    coherent: (r1, r2) => r1 === r2,
    resultat: "Kahneman et Tversky (1979), avec des montants en livres israéliennes : 82 % choisissent B, 83 % choisissent C, et 61 % font les deux choix à la fois.",
    explication: "Le second choix s'obtient en retirant du premier une chance de 66 % de gagner 2 400 €, commune à A et B. Selon la théorie de l'utilité espérée, qui préfère B doit donc préférer D. Préférer B puis C, c'est le paradoxe d'Allais (1953) : la certitude pèse plus lourd que la probabilité ne le justifie (effet de certitude).",
    liens: [["#biais/aversion-perte", "Aversion à la perte"]] },
  { id: "ellsberg", niveau: 2, titre: "L'urne d'Ellsberg", type: "paire",
    enonce: "Une urne contient 90 boules : 30 rouges, et 60 noires ou jaunes dans des proportions inconnues. On tire une boule ; vous gagnez 100 € si elle est de la couleur choisie. Pariez-vous sur le rouge ou sur le noir ?",
    options: ["Rouge", "Noir"],
    enonce2: "Même urne. Pariez-vous sur « rouge ou jaune », ou sur « noir ou jaune » ?",
    options2: ["Rouge ou jaune", "Noir ou jaune"],
    coherent: (r1, r2) => r1 === r2,
    resultat: "La plupart des gens choisissent le rouge, puis « noir ou jaune » (Ellsberg, 1961) : ils préfèrent les probabilités connues, 1/3 puis 2/3.",
    explication: "Préférer le rouge, c'est penser qu'il y a moins de 30 boules noires, donc plus de 30 jaunes ; préférer ensuite « noir ou jaune », c'est penser le contraire. Aucune croyance sur l'urne ne justifie ces deux choix : ils traduisent l'aversion à l'ambiguïté.",
    liens: [["#biais/statu-quo", "Biais du statu quo"]] },
  { id: "etats-finaux", niveau: 2, titre: "Gagner ou perdre", type: "paire",
    enonce: "On vous donne 1 000 €. Choisissez : A, une chance sur deux de gagner 1 000 € de plus ; ou B, 500 € de plus à coup sûr.",
    options: ["A : le pari", "B : 500 € sûrs"],
    enonce2: "On vous donne 2 000 €. Choisissez : C, une chance sur deux de perdre 1 000 € ; ou D, perdre 500 € à coup sûr.",
    options2: ["C : le pari", "D : perdre 500 €"],
    coherent: (r1, r2) => r1 === r2,
    resultat: "Kahneman et Tversky (1979) : 84 % choisissent B dans le premier cas, 69 % choisissent C dans le second.",
    explication: "En richesse finale, les deux problèmes sont identiques : A et C donnent 1 000 ou 2 000 € avec une chance sur deux, B et D donnent 1 500 € à coup sûr. Nous jugeons les gains et les pertes par rapport à un point de référence : prudents face aux gains, joueurs face aux pertes.",
    liens: [["#biais/aversion-perte", "Aversion à la perte"], ["#biais/cadrage", "Effet de cadrage"]] },
  { id: "sally-clark", niveau: 3, titre: "1 sur 73 millions", type: "choix",
    enonce: "En 1999, l'Anglaise Sally Clark est jugée pour le meurtre de ses deux bébés, morts subitement. Un pédiatre affirme que la probabilité que deux enfants d'une telle famille meurent de mort subite du nourrisson est de 1 sur 73 millions. Que vaut ce chiffre ?",
    options: ["C'est la probabilité qu'elle soit innocente, puisque deux morts subites sont si rares", "Il ne donne pas la probabilité de son innocence, et il est mal calculé", "Il prouve sa culpabilité au-delà du doute raisonnable, vu la rareté de deux morts subites"], juste: 1,
    resultat: "Condamnée en novembre 1999, Sally Clark est libérée en appel en janvier 2003. La Royal Statistical Society avait dénoncé en 2001 un chiffre « sans fondement statistique ».",
    explication: "Deux erreurs. Le calcul (1 sur 8 543 au carré) suppose les deux décès indépendants, alors que des facteurs génétiques ou familiaux communs rendent un second décès plus probable. Surtout, il faut comparer deux explications rares : deux morts subites, ou deux meurtres d'enfants par leur mère, eux aussi extrêmement rares. Confondre la probabilité des indices si l'accusée est innocente avec la probabilité qu'elle soit innocente au vu des indices, c'est le sophisme du procureur.",
    liens: [["#biais/procureur", "Sophisme du procureur"]] },
  { id: "monte-carlo", niveau: 1, titre: "Après cinq « pile »", type: "choix",
    enonce: "Une pièce équilibrée vient de tomber cinq fois de suite sur « pile ». Au prochain lancer :",
    options: ["« Face » est plus probable, après une telle série", "« Pile » est plus probable", "Les deux sont également probables"], juste: 2,
    explication: "La pièce n'a pas de mémoire : chaque lancer est indépendant. Une série de cinq « pile » avait une chance sur 32 de se produire ; une fois qu'elle s'est produite, le lancer suivant reste à une chance sur deux.",
    liens: [["#biais/erreur-du-joueur", "Erreur du joueur"]] },
  { id: "instructeurs", niveau: 1, titre: "Les instructeurs de vol", type: "choix",
    enonce: "Des instructeurs de l'armée de l'air israélienne constatent qu'après avoir félicité un élève pour une manœuvre particulièrement réussie, sa manœuvre suivante est souvent moins bonne ; et qu'après avoir réprimandé un élève pour une manœuvre ratée, la suivante est souvent meilleure. Ils en concluent que les réprimandes sont plus efficaces que les félicitations. Ont-ils raison ?",
    options: ["Oui : les faits le montrent, la manœuvre qui suit une réprimande est meilleure", "Non : on observerait la même chose sans félicitations ni réprimandes", "Non : les élèves réprimandés se découragent, et ceux qu'on félicite se relâchent"], juste: 1,
    resultat: "Daniel Kahneman raconte cet épisode, vécu lors d'une formation d'instructeurs de vol, dans « Système 1 / Système 2 » (2011 ; traduction française, 2012).",
    explication: "Une performance exceptionnelle doit en partie à la chance : la suivante sera en moyenne plus proche de la normale, quoi qu'on fasse. C'est la régression vers la moyenne ; elle fait croire à l'efficacité des punitions et à l'inefficacité des récompenses.",
    liens: [["#biais/regression-moyenne", "Régression vers la moyenne"]] },
  { id: "berkeley", niveau: 3, titre: "Les admissions de Berkeley", type: "choix",
    enonce: "À l'automne 1973, l'université de Berkeley a admis 44 % des 8 442 hommes candidats et 35 % des 4 321 femmes candidates. Ces chiffres prouvent-ils une discrimination contre les femmes ?",
    options: ["Oui : avec des milliers de dossiers, un écart aussi grand ne peut pas venir du hasard", "On ne peut pas conclure sans regarder département par département", "Non : l'écart s'explique par les notes des candidats, qui différaient"], juste: 1,
    resultat: "Bickel, Hammel et O'Connell (1975) : département par département, les femmes n'étaient pas désavantagées. Elles postulaient davantage aux départements les plus sélectifs.",
    explication: "C'est le paradoxe de Simpson : une tendance globale peut disparaître, voire s'inverser, dans chaque sous-groupe, parce que les groupes ne se répartissent pas de la même façon. Il faut se demander quelle comparaison répond à la question posée.",
    liens: [["#biais/simpson", "Paradoxe de Simpson"]] },
  { id: "comtes", niveau: 3, titre: "Les comtés ruraux", type: "choix",
    enonce: "Aux États-Unis, les comtés où le taux de cancer du rein est le plus bas sont surtout ruraux, peu peuplés et situés dans le Midwest, le Sud et l'Ouest. Quelle explication privilégier ?",
    options: ["La vie rurale protège : air pur, eau propre, alimentation saine, moins de stress au quotidien", "Leurs petites populations produisent des taux extrêmes, dans un sens comme dans l'autre", "Les cancers y sont moins souvent diagnostiqués, faute de médecins à proximité"], juste: 1,
    resultat: "L'exemple, tiré de Wainer et Zwerling (2006), est repris par Kahneman (2011) : les comtés où le taux est le plus élevé sont… eux aussi surtout ruraux et peu peuplés.",
    explication: "Dans une petite population, quelques cas suffisent à faire varier fortement un taux : on trouve donc les petits comtés aux deux extrêmes. Avant d'expliquer un taux extrême, il faut se demander sur combien de cas il repose.",
    liens: [["#biais/taille-echantillon", "Insensibilité à la taille de l'échantillon"]] },
  // Problèmes ajoutés pour la progression. Quand l'étude d'origine ne donne pas de chiffres vérifiés,
  // le résultat se limite au calcul exact.
  { id: "moise", niveau: 1, titre: "L'arche", type: "choix",
    enonce: "Combien d'animaux de chaque espèce Moïse a-t-il embarqués dans l'arche ?",
    options: ["Deux", "Sept", "Aucun : c'est Noé qui a construit l'arche"], juste: 2,
    resultat: "Dans l'expérience d'Erickson et Mattson (1981), seule une petite minorité des participants a relevé l'erreur, alors que tous savaient que l'arche est celle de Noé.",
    explication: "La question parle de Moïse, et non de Noé. Les deux personnages appartiennent au même récit biblique et leurs noms se ressemblent : on répond à la question qu'on attend, sans vérifier ses termes." },
  { id: "naissances", niveau: 1, titre: "Six naissances", type: "choix",
    enonce: "Dans une famille de six enfants, quelle suite de naissances est la plus probable : fille, garçon, fille, garçon, garçon, fille ; ou garçon, garçon, garçon, garçon, garçon, garçon ? (On suppose une chance sur deux à chaque naissance.)",
    options: ["La première, qui alterne filles et garçons", "La seconde", "Les deux sont aussi probables"], juste: 2,
    resultat: "Calcul : chaque suite précise de six naissances a une probabilité de (1/2)⁶, soit 1 sur 64.",
    explication: "La première suite « a l'air » plus aléatoire, mais elle n'est pas plus probable que la seconde : c'est l'heuristique de représentativité décrite par Kahneman et Tversky (1972). Ce qui est plus probable, c'est d'avoir trois filles et trois garçons dans n'importe quel ordre.",
    liens: [["#biais/erreur-du-joueur", "Erreur du joueur"]] },
  { id: "chaussettes", niveau: 1, titre: "Les chaussettes", type: "nombre",
    enonce: "Un tiroir contient 10 chaussettes noires et 10 blanches, mélangées. Dans le noir, combien faut-il en sortir, au minimum, pour être sûr d'avoir deux chaussettes de la même couleur ?",
    unite: "chaussettes", reponse: 3, tolerance: 0,
    resultat: "Raisonnement : avec deux couleurs, trois chaussettes suffisent toujours.",
    explication: "Les deux premières peuvent être de couleurs différentes ; la troisième est forcément de la couleur de l'une d'elles. La réponse 11, fréquente, répond à une autre question : être sûr d'avoir au moins une chaussette de chaque couleur." },
  { id: "des-11-12", niveau: 1, titre: "Onze ou douze", type: "choix",
    enonce: "On lance deux dés et l'on fait la somme des points. Qu'est-ce qui est le plus probable : obtenir 11, ou obtenir 12 ?",
    options: ["Obtenir 11", "Obtenir 12", "Les deux sont aussi probables"], juste: 0,
    resultat: "Calcul : 2 chances sur 36 pour 11, 1 sur 36 pour 12.",
    explication: "11 s'obtient de deux façons (5 puis 6, ou 6 puis 5), 12 d'une seule (6 et 6). Penser les deux dés comme un tout fait oublier que les combinaisons ne sont pas toutes aussi nombreuses." },
  { id: "dollar-manquant", niveau: 1, titre: "L'euro manquant", type: "choix",
    enonce: "Trois amis paient une chambre 30 €, 10 € chacun. Le patron s'aperçoit qu'elle coûte 25 € et charge le groom de rendre 5 €. Le groom garde 2 € et rend 1 € à chacun. Chacun a donc payé 9 €, soit 27 €, plus les 2 € du groom : 29 €. Où est passé le dernier euro ?",
    options: ["Le groom l'a gardé en plus des deux euros qu'il a mis dans sa poche", "Nulle part : il ne faut pas ajouter les 2 € du groom aux 27 €", "Le patron l'a gardé en rendant la monnaie"], juste: 1,
    resultat: "Énigme classique, dite « du dollar manquant ».",
    explication: "Les 27 € payés se répartissent en 25 € pour le patron et 2 € pour le groom. Les ajouter de nouveau compte les 2 € deux fois. Le bon compte : 27 € payés + 3 € rendus = 30 €." },
  { id: "factorielle", niveau: 2, titre: "Cinq secondes de calcul", type: "choix",
    enonce: "Sans calculer, en cinq secondes : à quoi le produit 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 est-il le plus proche ?",
    options: ["Environ 500", "Environ 2 000", "Environ 40 000"], juste: 2,
    resultat: "Tversky et Kahneman (1974) ont posé la question dans les deux ordres : l'estimation médiane était de 2 250 en partant de 8, et de 512 en partant de 1. Le résultat exact est 40 320.",
    explication: "On calcule les premiers produits, puis on extrapole à partir de ce début : un ancrage. Dans l'étude, les estimations restent très en dessous dans les deux ordres, et plus encore quand le produit commence par les petits nombres.",
    liens: [["#biais/ancrage", "Effet d'ancrage"]] },
  { id: "lettre-k", niveau: 2, titre: "La lettre K", type: "choix",
    enonce: "Dans un texte en anglais, la lettre K est-elle plus souvent la première lettre d'un mot, ou la troisième ?",
    options: ["La première", "La troisième", "Autant l'une que l'autre"], juste: 1,
    resultat: "Tversky et Kahneman (1973) ont posé cette question : les participants surestimaient les mots commençant par K.",
    explication: "Il est facile de chercher des mots par leur première lettre (kitchen, kind), beaucoup moins par leur troisième (ask, make, like). La facilité à trouver des exemples sert d'estimation de la fréquence : c'est l'heuristique de disponibilité.",
    liens: [["#biais/disponibilite", "Heuristique de disponibilité"]] },
  { id: "quatre-lancers", niveau: 2, titre: "Au moins un six", type: "choix",
    enonce: "On lance un dé quatre fois. La probabilité d'obtenir au moins un six dépasse-t-elle une chance sur deux ?",
    options: ["Oui, elle est d'environ 52 %", "On ne peut pas le dire sans lancer le dé un grand nombre de fois", "Oui, elle est de 4 chances sur 6, soit 67 %"], juste: 0,
    resultat: "Calcul : 1 − (5/6)⁴ ≈ 0,518.",
    explication: "On ne peut pas additionner les chances (4 × 1/6) : ce calcul compterait deux fois les parties où plusieurs six sortent. On calcule plutôt la probabilité de n'avoir aucun six ((5/6)⁴ ≈ 0,482), puis son complément." },
  { id: "vitesse-moyenne", niveau: 2, titre: "L'aller et le retour", type: "nombre",
    enonce: "Vous faites un trajet aller à 60 km/h, puis le même trajet retour à 40 km/h. Quelle est votre vitesse moyenne sur l'ensemble ?",
    unite: "km/h", reponse: 48, tolerance: 0.5,
    resultat: "Calcul : pour 60 km de trajet, l'aller dure 1 h, le retour 1 h 30 ; 120 km en 2 h 30 font 48 km/h.",
    explication: "La réponse intuitive, 50 km/h, fait la moyenne des deux vitesses. Mais on roule plus longtemps à 40 km/h qu'à 60 : la vitesse lente pèse davantage." },
  { id: "interets", niveau: 2, titre: "1 % par mois", type: "nombre",
    enonce: "Un placement rapporte 1 % par mois, et les intérêts sont réinvestis chaque mois. Combien rapporte-t-il en un an, en pourcentage ? (Une décimale.)",
    unite: "%", reponse: 12.7, tolerance: 0.15,
    resultat: "Calcul : chaque mois, le capital est multiplié par 1,01 ; en douze mois, par 1,01¹² ≈ 1,1268, soit une hausse de 12,7 % par an.",
    explication: "La réponse intuitive, 12 %, oublie que les intérêts de chaque mois rapportent à leur tour : c'est l'effet des intérêts composés, qui croît vite avec la durée." },
  { id: "taxi-30", niveau: 3, titre: "Le taxi, autre ville", type: "nombre",
    enonce: "Dans une autre ville, 70 % des taxis sont verts et 30 % sont bleus. Un témoin affirme que le taxi d'un accident était bleu ; testé dans les mêmes conditions, il reconnaît la bonne couleur 80 fois sur 100. Quelle est la probabilité que le taxi ait vraiment été bleu ?",
    unite: "%", reponse: 63, tolerance: 3,
    resultat: "Calcul : 24 / (24 + 14) ≈ 63 %.",
    explication: "Sur 100 accidents : 30 impliquent un taxi bleu, que le témoin reconnaît 24 fois ; 70 un taxi vert, qu'il prend pour un bleu 14 fois. Parmi les 38 taxis désignés comme bleus, 24 le sont vraiment.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "taxi-5", niveau: 3, titre: "Le taxi rare", type: "nombre",
    enonce: "Dans une ville, 95 % des taxis sont verts et 5 % sont bleus. Un témoin affirme qu'un taxi en fuite était bleu ; il reconnaît la bonne couleur 90 fois sur 100. Quelle est la probabilité que le taxi ait vraiment été bleu ?",
    unite: "%", reponse: 32, tolerance: 3,
    resultat: "Calcul : 45 / (45 + 95) ≈ 32 %.",
    explication: "Sur 1 000 accidents : 50 impliquent un taxi bleu, reconnu 45 fois ; 950 un taxi vert, pris pour un bleu 95 fois. Même avec un témoin fiable à 90 %, un taxi désigné comme bleu est plus souvent vert, parce que les bleus sont rares.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "taxi-50", niveau: 3, titre: "Le taxi, moitié-moitié", type: "nombre",
    enonce: "Dans une ville, la moitié des taxis sont verts et l'autre moitié bleus. Un témoin, qui reconnaît la bonne couleur 80 fois sur 100, affirme que le taxi était bleu. Quelle est la probabilité que le taxi ait vraiment été bleu ?",
    unite: "%", reponse: 80, tolerance: 3,
    resultat: "Calcul : 40 / (40 + 10) = 80 %.",
    explication: "Quand les deux couleurs sont aussi fréquentes, le taux de base ne déplace rien, et la fiabilité du témoin donne directement la réponse. C'est seulement dans ce cas que la réponse intuitive est juste.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "bertrand", niveau: 3, titre: "Les trois coffrets", type: "choix",
    enonce: "Trois coffrets : l'un contient deux pièces d'or, un autre deux pièces d'argent, le dernier une pièce d'or et une d'argent. On choisit un coffret au hasard et l'on en tire une pièce au hasard : elle est en or. Quelle est la probabilité que l'autre pièce du coffret soit aussi en or ?",
    options: ["1 chance sur 2", "2 chances sur 3", "Impossible à dire sans savoir quel coffret a été choisi"], juste: 1,
    resultat: "Paradoxe des coffrets de Joseph Bertrand (1889). Calcul : 2 chances sur 3.",
    explication: "Il y a trois pièces d'or en tout, et chacune avait autant de chances d'être tirée. Deux d'entre elles sont dans le coffret « or-or » : dans deux cas sur trois, l'autre pièce est en or. Raisonner sur les coffrets (« or-or ou or-argent, une chance sur deux ») oublie que le coffret « or-or » donne de l'or à coup sûr." },
  { id: "mere", niveau: 3, titre: "Le pari du chevalier de Méré", type: "choix",
    enonce: "Qu'est-ce qui est le plus probable : obtenir au moins un six en lançant un dé 4 fois, ou obtenir au moins un double six en lançant deux dés 24 fois ?",
    options: ["Au moins un six en 4 lancers", "Au moins un double six en 24 lancers", "Les deux sont aussi probables"], juste: 0,
    resultat: "Problème discuté par Pascal et Fermat en 1654. Calcul : 1 − (5/6)⁴ ≈ 51,8 % ; 1 − (35/36)²⁴ ≈ 49,1 %.",
    explication: "Le raisonnement « 4 lancers pour une chance sur 6, donc 24 pour une chance sur 36 » suppose que les chances s'additionnent. Elles ne s'additionnent pas : on calcule la probabilité de ne jamais réussir, puis son complément." },
  { id: "qi-moyen", niveau: 3, titre: "Le premier élève", type: "nombre",
    enonce: "Dans une ville, le QI moyen des élèves de quatrième est de 100. On tire au hasard 50 élèves. Le premier testé a un QI de 150. Quel QI moyen faut-il attendre pour l'ensemble des 50 ?",
    unite: "points", reponse: 101, tolerance: 0.5,
    resultat: "Calcul : (150 + 49 × 100) / 50 = 101.",
    explication: "Les 49 autres élèves ne « compensent » pas le premier : on attend pour eux la moyenne habituelle, 100. Répondre 100 revient à croire que le hasard rééquilibre de lui-même un écart, comme dans l'erreur du joueur.",
    liens: [["#biais/erreur-du-joueur", "Erreur du joueur"]] },
  { id: "cote", niveau: 4, titre: "La côte à vélo", type: "nombre",
    enonce: "À vélo, vous montez une côte à 10 km/h, puis vous la redescendez à 30 km/h. Quelle est votre vitesse moyenne sur l'aller-retour ?",
    unite: "km/h", reponse: 15, tolerance: 0.5,
    resultat: "Calcul : pour une côte de 3 km, la montée dure 18 minutes, la descente 6 minutes ; 6 km en 24 minutes font 15 km/h.",
    explication: "La réponse intuitive, 20 km/h, fait la moyenne des deux vitesses. Mais on passe trois fois plus de temps à monter qu'à descendre : la vitesse lente pèse trois fois plus." },
  { id: "dix-pieces", niveau: 4, titre: "Dix lancers", type: "choix",
    enonce: "On lance dix fois une pièce équilibrée. Qu'est-ce qui est le plus probable : obtenir exactement 5 « pile », ou obtenir un autre nombre de « pile » ?",
    options: ["Exactement 5 « pile »", "Un autre nombre de « pile »", "Autant l'un que l'autre"], juste: 1,
    resultat: "Calcul : 252 suites sur 1 024 contiennent exactement 5 « pile », soit environ 25 %.",
    explication: "5 est bien le résultat le plus probable pris isolément, mais il ne sort qu'une fois sur quatre : les trois quarts du temps, on obtient 4, 6, 3, 7… On attend du hasard qu'il reproduise exactement la moyenne, alors qu'il s'en écarte presque toujours un peu." },
  { id: "soutien", niveau: 4, titre: "Le soutien scolaire", type: "choix",
    enonce: "Un collège repère les 10 % d'élèves qui ont eu les plus mauvaises notes à un test, et leur propose un soutien. Au test suivant, leur moyenne a nettement remonté. Que peut-on en conclure ?",
    options: ["Le soutien est efficace : les notes ont nettement progressé juste après les séances de soutien", "Rien de sûr : des élèves choisis pour une note très basse remontent en partie d'eux-mêmes", "Le soutien est inutile : les élèves auraient autant progressé sans aucune aide"], juste: 1,
    resultat: "Une note dépend du niveau de l'élève et d'une part de hasard (fatigue, questions tombées) : les plus mauvaises notes réunissent aussi les plus malchanceux.",
    explication: "Au test suivant, cette malchance ne se répète pas forcément : la moyenne du groupe remonte même sans aucun soutien. C'est la régression vers la moyenne. Pour mesurer l'effet du soutien, il faut comparer avec des élèves de même niveau qui n'en ont pas eu, idéalement tirés au sort.",
    liens: [["#biais/regression-moyenne", "Régression vers la moyenne"]] },
  { id: "depistage-rare", niveau: 4, titre: "Le test positif", type: "nombre",
    enonce: "Une maladie touche 1 % des personnes d'un âge donné. Le test de dépistage repère 90 % des malades, mais il est aussi positif chez 9 % des personnes en bonne santé. Votre test est positif : quelle est la probabilité que vous soyez malade ?",
    unite: "%", reponse: 9, tolerance: 1.5,
    resultat: "Calcul : sur 1 000 personnes, 9 malades ont un test positif, ainsi que 9 % des 990 bien portants, soit 89,1 ; 9 / (9 + 89,1) ≈ 9 %.",
    explication: "Sur 1 000 personnes : 10 malades, dont 9 ont un test positif ; 990 personnes en bonne santé, dont environ 89 ont un test positif quand même. Sur 98 tests positifs, 9 seulement correspondent à un malade. La maladie est si rare que les faux positifs l'emportent.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "deux-temoins", niveau: 5, titre: "Deux témoins", type: "nombre",
    enonce: "Dans une ville, 85 % des taxis sont verts et 15 % sont bleus. Deux témoins, qui ne se connaissent pas et reconnaissent chacun la bonne couleur 80 fois sur 100, affirment tous les deux que le taxi d'un accident était bleu. Quelle est la probabilité qu'il ait vraiment été bleu ?",
    unite: "%", reponse: 74, tolerance: 3,
    resultat: "Calcul : un taxi bleu désigné bleu par les deux témoins, 0,15 × 0,8 × 0,8 = 0,096 ; un taxi vert désigné bleu par les deux, 0,85 × 0,2 × 0,2 = 0,034. Part des taxis bleus parmi ces cas : 0,096 / (0,096 + 0,034) ≈ 74 %.",
    explication: "Un seul témoin ne donnerait que 41 % : les taxis bleus sont rares. Deux témoins indépendants qui se trompent tous les deux, c'est beaucoup plus rare qu'un seul (4 fois sur 100 au lieu de 20) : leur accord fait passer la probabilité à environ 74 %. Mais seulement s'ils sont vraiment indépendants : s'ils en ont parlé entre eux, leur accord compte bien moins.",
    liens: [["#biais/taux-de-base", "Négligence du taux de base"]] },
  { id: "hopitaux", niveau: 5, titre: "Les deux hôpitaux", type: "choix",
    enonce: "Pour la même opération, l'hôpital A sauve 900 patients sur 1 000 (90 %) et l'hôpital B 920 sur 1 000 (92 %). Mais l'hôpital A reçoit beaucoup plus de cas graves : chez les patients légers, A en sauve 600 sur 620 et B 860 sur 900 ; chez les patients graves, A en sauve 300 sur 380 et B 60 sur 100. Quel hôpital soigne le mieux ?",
    options: ["B, qui sauve la plus grande part de ses patients, tous cas confondus", "A, qui fait mieux dans chaque catégorie de patients", "On ne peut pas comparer deux hôpitaux qui n'ont pas les mêmes patients"], juste: 1,
    resultat: "Calcul : patients légers, A 97 % contre B 96 % ; patients graves, A 79 % contre B 60 %.",
    explication: "A fait mieux pour chaque type de patient, mais son taux global est plus bas parce qu'il soigne surtout les cas graves, ceux qui survivent le moins. Un taux global mélange la qualité des soins et la gravité des cas : c'est le paradoxe de Simpson.",
    liens: [["#biais/simpson", "Paradoxe de Simpson"]] },
  { id: "nnt", niveau: 5, titre: "Combien de patients traiter ?", type: "nombre",
    enonce: "Pris pendant cinq ans, un traitement fait passer le risque d'infarctus de 2 % à 1,5 %. Combien de personnes faut-il traiter pendant cinq ans pour éviter un infarctus ?",
    unite: "personnes", reponse: 200, tolerance: 0,
    resultat: "Calcul : la baisse du risque est de 0,5 point, soit 1 sur 200 : il faut traiter 200 personnes pour éviter un infarctus.",
    explication: "On peut annoncer le même résultat comme « un quart d'infarctus en moins » (de 2 à 1,5, c'est −25 %) : c'est exact, mais bien plus impressionnant. Le nombre de personnes à traiter traduit la baisse absolue du risque, celle qui permet de mettre en balance le bénéfice, les effets indésirables et le coût.",
    liens: [["#biais/cadrage", "Effet de cadrage"]] },
  // Ajouts du 22 novembre 2026 (lot 2), contre-vérifiés par l'agent verificateur-sources
  { id: "urnes", niveau: 2, titre: "Deux urnes", type: "choix",
    enonce: "Vous gagnez 10 € si vous tirez une bille rouge, les yeux fermés. L'urne A contient 10 billes, dont 1 rouge. L'urne B contient 100 billes, dont 8 rouges. Dans laquelle tirez-vous ?",
    options: ["L'urne A, avec 1 bille rouge sur 10", "L'urne B, avec 8 billes rouges sur 100", "Les deux se valent"], juste: 0,
    resultat: "Denes-Raj et Epstein (1994) ont proposé ce choix avec des bonbons : les participants choisissaient souvent le grand bol, plus riche en bonbons gagnants mais moins favorable, et disaient s'y sentir plus de chances tout en sachant que les probabilités étaient contre eux.",
    explication: "L'urne A donne 10 chances sur 100, l'urne B seulement 8. Le nombre de billes rouges attire l'œil, mais c'est leur proportion qui compte : il faut regarder le dénominateur autant que le numérateur." },
  { id: "sondages", niveau: 2, titre: "Deux sondages", type: "choix",
    enonce: "Deux instituts interrogent chacun 1 000 personnes tirées au hasard : l'un dans un pays de 60 millions d'habitants, l'autre dans une ville de 50 000 habitants. Que peut-on dire de la précision de leurs estimations ?",
    options: ["Celle de la ville est nettement meilleure, car elle interroge 2 % des habitants", "Celle du pays est nettement meilleure, car elle porte sur bien plus de monde", "Elles sont à peu près aussi précises l'une que l'autre"], juste: 2,
    resultat: "Calcul : pour une opinion partagée à 50 %, la marge d'erreur à 95 % est d'environ 3,10 points dans le pays et 3,07 points dans la ville.",
    explication: "La précision d'un sondage tiré au hasard dépend surtout du nombre de personnes interrogées, presque pas de la taille de la population : une cuillère suffit à goûter une soupe, que la marmite soit petite ou grande, pourvu qu'elle soit bien mélangée. La part interrogée ne commence à compter que lorsqu'elle devient importante.",
    liens: [["#biais/taille-echantillon", "Négligence de la taille de l'échantillon"]] },
  { id: "taille-cours", niveau: 4, titre: "La taille des cours", type: "nombre",
    enonce: "Un lycée propose deux cours d'option : l'un compte 10 élèves, l'autre 90. Chaque élève suit un seul des deux. On demande à chaque élève combien d'élèves compte son cours, puis l'on fait la moyenne des 100 réponses. Quelle moyenne obtient-on ?",
    unite: "élèves", reponse: 82, tolerance: 0.5,
    resultat: "Calcul : 10 élèves répondent 10 et 90 élèves répondent 90 ; (10 × 10 + 90 × 90) / 100 = 82.",
    explication: "La réponse intuitive, 50, est la taille moyenne des cours, vue par le lycée. Mais la plupart des élèves sont dans le grand cours : vue par les élèves, la taille moyenne est bien plus grande. Feld et Grofman (1977) ont appelé cet écart le paradoxe de la taille des classes." },
  { id: "projet", niveau: 4, titre: "Dix étapes sans accroc", type: "nombre",
    enonce: "Un projet comporte 10 étapes indépendantes les unes des autres. Chacune a 95 % de chances de se dérouler sans accroc. Quelle est la probabilité que les 10 étapes se déroulent toutes sans accroc ?",
    unite: "%", reponse: 60, tolerance: 1.5,
    resultat: "Calcul : 0,95¹⁰ ≈ 0,599 : environ 60 %.",
    explication: "Chaque étape paraît presque sûre, mais il faut que toutes réussissent : les probabilités se multiplient. Il y a donc 4 chances sur 10 qu'au moins une étape connaisse un accroc. Dans une étude de Bar-Hillel (1973), la plupart des participants préféraient parier sur un tel événement « conjonctif » plutôt que sur un événement simple, pourtant un peu plus probable. Tversky et Kahneman (1974) voient dans cette surestimation des événements conjonctifs une source d'optimisme injustifié sur les chances qu'un plan réussisse ou qu'un projet soit terminé à temps.",
    liens: [["#biais/planification", "Erreur de planification"], ["#biais/conjonction", "Erreur de conjonction"]] },
  { id: "berkson", niveau: 5, titre: "L'école de cinéma", type: "choix",
    enonce: "Une école de cinéma admet tout candidat qui obtient au moins 15 sur 20 à l'épreuve d'écriture, ou à l'épreuve technique, ou aux deux. Chez les candidats, les deux notes n'ont aucun lien entre elles. Parmi les élèves admis, pourtant, les meilleurs en écriture sont souvent les moins bons en technique. Que peut-on en conclure ?",
    options: ["Les deux talents s'opposent : on développe rarement les deux à la fois", "Rien sur les talents : la sélection suffit à créer ce lien", "Les épreuves sont mal conçues : elles mesurent mal les talents"], juste: 1,
    resultat: "Calcul (notes entières de 0 à 20, indépendantes et toutes aussi probables) : corrélation nulle chez les candidats, d'environ −0,53 chez les admis. Un admis qui a moins de 15 en écriture a en moyenne 17,5 en technique ; un admis qui a 15 ou plus en écriture, 10.",
    explication: "Un admis faible dans une épreuve est forcément fort dans l'autre, sinon il n'aurait pas été admis. En ne regardant que les admis, on fabrique un lien qui n'existe pas chez les candidats. Joseph Berkson (1946) a décrit ce piège à propos des malades hospitalisés : deux maladies sans lien peuvent sembler liées quand on n'étudie que les patients d'un hôpital.",
    liens: [["#sophismes/correlation", "Corrélation prise pour causalité"]] },
  { id: "will-rogers", niveau: 5, titre: "Un examen plus fin", type: "choix",
    enonce: "Dans un hôpital, les patients atteints d'un cancer vivent en moyenne 7 ans au stade précoce et 2 ans au stade avancé. Un nouvel examen détecte des métastases jusque-là invisibles : certains patients classés au stade précoce passent au stade avancé. Ensuite, la survie moyenne augmente dans les deux stades. Que peut-on en conclure ?",
    options: ["Les traitements se sont améliorés dans les deux stades", "Rien sur les traitements : le seul reclassement peut faire monter les deux moyennes", "Les chiffres sont faux : les deux moyennes ne peuvent pas monter ensemble"], juste: 1,
    resultat: "Calcul (données fictives) : au stade précoce, six patients vivent 12, 10, 8, 6, 4 et 2 ans (moyenne 7) ; au stade avancé, trois vivent 3, 2 et 1 an (moyenne 2). Le patient à 4 ans passe au stade avancé : les moyennes deviennent 7,6 et 2,5 ans, et aucun patient ne vit plus longtemps.",
    explication: "Les patients reclassés vivent moins longtemps que la moyenne du stade précoce, mais plus longtemps que la moyenne du stade avancé : leur départ relève la première moyenne, leur arrivée relève la seconde. Feinstein, Sosin et Wells (1985) ont nommé ce piège « phénomène Will Rogers » : avant de comparer des survies, il faut vérifier que les groupes sont définis de la même façon.",
    liens: [["#biais/simpson", "Paradoxe de Simpson"]] },
];

// Scénarios de dépistage réels ; d'autres sont créés au hasard (voir scenarioAuHasard)
const SCENARIOS_DEPISTAGE = [
  { id: "casscells", contexte: "Une maladie touche 1 personne sur 1 000. Un test la détecte toujours chez les malades, mais il est faussement positif chez 5 % des personnes en bonne santé. Une personne prise au hasard est testée positive.",
    question: "Quelle est la probabilité qu'elle soit réellement malade ?", prevalence: 0.001, sensibilite: 1, fauxPositifs: 0.05, population: 1000,
    noms: ["malades", "bien portants"], courts: ["malades", "bien portants"],
    resultat: "Casscells et ses collègues (1978) ont posé cette question à des médecins et étudiants de Harvard : la réponse la plus fréquente était 95 %." },
  { id: "mammographie", contexte: "Une femme de 50 ans passe une mammographie de dépistage. Dans sa tranche d'âge, 1 % des femmes ont un cancer du sein. Si une femme a un cancer, la mammographie est positive dans 90 % des cas ; si elle n'en a pas, elle est positive dans 9 % des cas. Sa mammographie est positive.",
    question: "Quelle est la probabilité qu'elle ait un cancer ?", prevalence: 0.01, sensibilite: 0.9, fauxPositifs: 0.09, population: 1000,
    noms: ["femmes ayant un cancer", "femmes sans cancer"], courts: ["avec cancer", "sans cancer"],
    resultat: "Gigerenzer et ses collègues (2007) ont posé cette question à 160 gynécologues : la plupart ont répondu 90 % ou 81 %, et seuls 21 % ont trouvé la bonne réponse, environ 1 sur 10. Après une formation aux fréquences naturelles, la grande majorité y parvenait." }
];

// Expériences de pensée : pas de « bonne réponse », mais les positions des philosophes
const EXPERIENCES_PENSEE = [
  { id: "poulet", titre: "Le poulet de Russell", auteur: "Bertrand Russell, « Problèmes de philosophie », 1912",
    texte: "Un poulet a été nourri par le fermier chaque matin de sa vie, plus de mille fois. Chaque jour a confirmé la régularité.",
    question: "Le poulet peut-il être sûr d'être nourri demain ?",
    options: ["Oui, presque certainement", "Il peut le prévoir, sans aucune certitude", "Non, il ne peut rien en conclure"],
    discussion: "Russell conclut : « L'homme qui a nourri le poulet tous les jours de sa vie finit par lui tordre le cou. » Mille observations ne garantissent pas la suivante : c'est le problème de l'induction, posé par David Hume (1739). Aucune démonstration ne permet de passer de « jusqu'ici » à « toujours ». Karl Popper en tire qu'une théorie scientifique n'est jamais prouvée, seulement mise à l'épreuve et non encore réfutée.",
    critique: "Pour l'esprit critique : une régularité passée est un indice, pas une garantie, surtout quand quelqu'un a intérêt à ce qu'elle cesse.",
    liens: [["#sophismes/generalisation-hative", "Généralisation hâtive"]] },
  { id: "tas", titre: "Le tas de sable", auteur: "Eubulide de Milet, IVe siècle av. J.-C.",
    texte: "Un million de grains de sable forment un tas. Si l'on retire un grain d'un tas, il reste un tas. En répétant l'opération, on arrive à un seul grain, qui devrait donc, lui aussi, être un tas.",
    question: "Un seul grain de sable est-il un tas ?",
    options: ["Oui : le raisonnement est valide", "Non, et il existe un nombre précis de grains où le tas cesse", "Non : « tas » est un mot flou, sans limite nette, mais les cas clairs existent"],
    discussion: "C'est le paradoxe sorite (du grec sôros, « tas »). Pour certains philosophes, il existe une limite précise mais inconnaissable (épistémicisme, Timothy Williamson) ; pour d'autres, les mots vagues admettent des degrés de vérité, ou des cas « ni vrais ni faux ». Presque tous rejettent la conclusion.",
    critique: "Pour l'esprit critique : l'absence de frontière nette ne prouve pas l'absence de différence. Le jour et la nuit existent, même si l'on ne peut pas dire à quelle seconde l'un devient l'autre. Nier cela, c'est le sophisme du continuum.",
    liens: [["#sophismes/continuum", "Sophisme du continuum"]] },
  { id: "thesee", titre: "Le navire de Thésée", auteur: "Plutarque, « Vie de Thésée » ; Thomas Hobbes, 1655",
    texte: "Les Athéniens conservent le navire de Thésée. Au fil des siècles, ils remplacent chaque planche pourrie par une neuve, jusqu'à ce qu'il ne reste aucune planche d'origine. Hobbes ajoute : et si quelqu'un avait gardé les vieilles planches pour reconstruire le navire ?",
    question: "Lequel est le navire de Thésée ?",
    options: ["Le navire réparé, qui n'a jamais cessé de naviguer", "Le navire reconstruit avec les planches d'origine", "Aucun fait ne tranche : tout dépend de ce qu'on appelle « le même »"],
    discussion: "Les philosophes distinguent plusieurs critères d'identité : la continuité (le navire réparé), la matière (le navire reconstruit), la fonction ou la forme. La question reste ouverte, et se pose pour les personnes : beaucoup de nos cellules se renouvellent (pas toutes : la plupart de nos neurones nous accompagnent toute la vie), sommes-nous la même personne ?",
    critique: "Pour l'esprit critique : beaucoup de désaccords portent sur des mots, pas sur des faits. Préciser ce que l'on entend par « le même », « naturel » ou « liberté » dissout bien des disputes.",
    liens: [["#sophismes/equivoque", "Équivoque"], ["#sophismes/definition-persuasive", "Définition persuasive"]] },
  { id: "theiere", titre: "La théière de Russell", auteur: "Bertrand Russell, « Is There a God? », écrit en 1952",
    texte: "Russell imagine affirmer qu'une théière de porcelaine tourne autour du Soleil, entre la Terre et Mars, trop petite pour être vue même par les plus puissants télescopes. Personne ne peut prouver le contraire.",
    question: "À qui revient la charge de la preuve ?",
    options: ["À celui qui affirme que la théière existe", "À celui qui en doute", "À personne : la question est indécidable"],
    discussion: "Russell ajoute que s'il soutenait, faute de pouvoir être réfuté, qu'il serait « d'une présomption intolérable » de douter de sa théière, on penserait à juste titre qu'il dit des absurdités : c'est à celui qui affirme de prouver. Christopher Hitchens a résumé le principe : « Ce qui peut être affirmé sans preuve peut être rejeté sans preuve. » Carl Sagan ajoutait que des affirmations extraordinaires demandent des preuves extraordinaires.",
    critique: "Pour l'esprit critique : « vous ne pouvez pas prouver que c'est faux » n'est pas un argument. C'est l'appel à l'ignorance.",
    liens: [["#sophismes/ignorance", "Appel à l'ignorance"]] },
  { id: "gettier", titre: "Le problème de Gettier", auteur: "Edmund Gettier, 1963",
    texte: "Smith a de bonnes raisons de croire que Jones obtiendra le poste et que Jones a dix pièces dans sa poche. Il en conclut : « Celui qui obtiendra le poste a dix pièces dans sa poche. » Surprise : c'est Smith qui obtient le poste… et, sans le savoir, il a lui-même dix pièces dans sa poche.",
    question: "Smith savait-il que celui qui obtiendrait le poste avait dix pièces dans sa poche ?",
    options: ["Oui : sa croyance était vraie et justifiée", "Non : il a eu raison par chance", "Je ne sais pas"],
    discussion: "Depuis Platon, on définissait souvent la connaissance comme une croyance vraie et justifiée. En trois pages, Gettier a montré qu'une croyance peut être vraie et justifiée sans être une connaissance, quand elle tombe juste par hasard. La plupart des philosophes l'ont suivi ; aucune définition alternative ne fait consensus.",
    critique: "Pour l'esprit critique : avoir raison ne prouve pas qu'on a bien raisonné. Juger une décision à son seul résultat, c'est le biais du résultat.",
    liens: [["#biais/resultat", "Biais du résultat"]] },
  { id: "achille", titre: "Achille et la tortue", auteur: "Zénon d'Élée, Ve siècle av. J.-C., rapporté par Aristote",
    texte: "Achille, coureur rapide, laisse une avance à une tortue. Quand il atteint le point de départ de la tortue, elle a un peu avancé ; quand il atteint ce nouveau point, elle a encore avancé, et ainsi de suite, à l'infini. Zénon en conclut qu'Achille ne rattrapera jamais la tortue.",
    question: "Où est l'erreur ?",
    options: ["Il n'y en a pas : le mouvement est une illusion", "Une infinité d'étapes peut tenir dans un temps fini", "Il n'y a pas d'erreur : Achille ne rattrape jamais la tortue"],
    discussion: "Les étapes sont de plus en plus courtes : leurs durées forment une série dont la somme est finie (comme 1/2 + 1/4 + 1/8 + … = 1). Les mathématiques des limites, rigoureusement fondées au XIXe siècle, résolvent le calcul ; les philosophes discutent encore de ce que signifie accomplir une infinité d'actions.",
    critique: "Pour l'esprit critique : un raisonnement peut sembler impeccable et cacher une prémisse fausse, ici « une infinité d'étapes prend un temps infini ». Quand une conclusion est absurde, cherchez la prémisse.",
    liens: [["#guide/logique", "Valide, vrai, solide (guide)"]] },
  { id: "corbeau", titre: "Le corbeau de Hempel", auteur: "Carl Hempel, 1945",
    texte: "« Tous les corbeaux sont noirs » équivaut logiquement à « tout ce qui n'est pas noir n'est pas un corbeau ». Une pomme verte n'est pas noire et n'est pas un corbeau : elle confirme donc la seconde phrase.",
    question: "Observer une pomme verte confirme-t-il que tous les corbeaux sont noirs ?",
    options: ["Non, pas du tout", "Oui, mais d'une quantité infime", "Oui, autant qu'un corbeau noir"],
    discussion: "La réponse la plus répandue, d'inspiration probabiliste, est « oui, mais infinitésimalement » : il existe tant d'objets non noirs qu'une pomme verte n'apporte presque rien, alors qu'un corbeau aurait pu être blanc. Une observation confirme d'autant plus une hypothèse qu'elle aurait pu la réfuter.",
    critique: "Pour l'esprit critique : un indice vaut ce qu'il aurait pu démentir. Accumuler des cas qui ne pouvaient pas contredire une idée ne prouve rien ; c'est la leçon de la tâche des quatre cartes de Wason.",
    liens: [["#tests/wason", "Atelier : quatre cartes"], ["#biais/confirmation", "Biais de confirmation"]] },
  { id: "menteur", titre: "Le menteur", auteur: "Eubulide de Milet, IVe siècle av. J.-C.",
    texte: "Considérez la phrase suivante : « Cette phrase est fausse. »",
    question: "Est-elle vraie ou fausse ?",
    options: ["Vraie", "Fausse", "Ni l'une ni l'autre"],
    discussion: "Si elle est vraie, elle est fausse ; si elle est fausse, elle est vraie. Le logicien Alfred Tarski (1933) en a conclu qu'une langue ne peut pas, sans contradiction, contenir son propre prédicat « vrai » : il faut distinguer la langue dont on parle et celle dans laquelle on en parle. D'autres solutions admettent des phrases ni vraies ni fausses.",
    critique: "Pour l'esprit critique : certaines affirmations ne peuvent pas être évaluées telles quelles. Avant de débattre du vrai et du faux, vérifiez qu'une phrase dit bien quelque chose.",
    liens: [["#sophismes/petition-principe", "Pétition de principe"]] },
  { id: "pascal", titre: "Le pari de Pascal", auteur: "Blaise Pascal, « Pensées », 1670",
    texte: "Si Dieu existe et que vous y croyez, vous gagnez un bonheur infini ; si vous n'y croyez pas, vous risquez une perte infinie. S'il n'existe pas, croire ne vous coûte presque rien. Donc il est rationnel de parier que Dieu existe.",
    question: "L'argument est-il convaincant ?",
    options: ["Oui : le calcul est imparable", "Non : il oublie d'autres possibilités", "Non : on ne choisit pas ce que l'on croit"],
    discussion: "L'argument est l'ancêtre de la théorie de la décision. Ses critiques sont anciennes : il ne considère qu'un seul dieu, alors que d'autres pourraient punir la croyance en celui-là (objection des « dieux multiples ») ; on ne décide pas de croire comme on décide d'agir ; et les gains infinis rendent le calcul instable (un pari minuscule sur un gain infini l'emporterait sur tout).",
    critique: "Pour l'esprit critique : réduire un choix à deux options en ignorant les autres, c'est le faux dilemme.",
    liens: [["#sophismes/faux-dilemme", "Faux dilemme"], ["#sophismes/consequences", "Appel aux conséquences"]] },
  { id: "machine", titre: "La machine à expériences", auteur: "Robert Nozick, « Anarchie, État et utopie », 1974",
    texte: "Des neuroscientifiques peuvent vous brancher à une machine qui vous ferait vivre, jusqu'à la fin de vos jours, les expériences les plus agréables que vous puissiez désirer. Une fois branché, vous ne sauriez pas que vous êtes dans la machine.",
    question: "Vous brancheriez-vous ?",
    options: ["Oui", "Non", "Je ne sais pas"],
    discussion: "Nozick pensait que la plupart refuseraient, et en tirait un argument contre l'hédonisme : nous voulons faire des choses et être quelqu'un, pas seulement en avoir l'impression. Le philosophe et psychologue Joshua Greene suggère que le biais du statu quo pèse sur ce refus : si l'on vous apprenait que votre vie actuelle se déroule déjà dans une telle machine, voudriez-vous en sortir ?",
    critique: "Pour l'esprit critique : une intuition peut dépendre du point de départ qu'on nous propose. Inverser la question est un bon test.",
    liens: [["#biais/statu-quo", "Biais du statu quo"]] },
  { id: "voile", titre: "Le voile d'ignorance", auteur: "John Rawls, « Théorie de la justice », 1971",
    texte: "Vous devez choisir les règles d'une société sans savoir quelle place vous y occuperez : riche ou pauvre, en bonne santé ou malade, avec ou sans talents recherchés.",
    question: "Quel principe choisissez-vous ?",
    options: ["Rendre la richesse moyenne la plus élevée possible", "Garantir le meilleur sort possible aux plus défavorisés", "Laisser chacun conserver ce qu'il obtient sur le marché"],
    discussion: "Rawls soutient que des personnes raisonnables, derrière ce voile, choisiraient des libertés égales pour tous et n'accepteraient les inégalités que si elles profitent aux plus défavorisés (principe de différence). L'économiste John Harsanyi répondait qu'un choix rationnel sous incertitude maximise au contraire le bien-être moyen.",
    critique: "Pour l'esprit critique : se demander ce que l'on penserait d'une règle si l'on était à une autre place est un bon remède au biais d'autocomplaisance.",
    liens: [["#biais/autocomplaisance", "Biais d'autocomplaisance"]] },
  { id: "tramway", titre: "Le tramway", auteur: "Philippa Foot, 1967 ; Judith Jarvis Thomson",
    texte: "Un tramway sans freins fonce vers cinq personnes attachées sur la voie. Vous pouvez actionner un aiguillage : le tramway partira sur une autre voie, où il tuera une personne.",
    question: "Actionnez-vous l'aiguillage ?",
    options: ["Oui", "Non"],
    discussion: "La plupart des gens répondent oui. Mais si, pour arrêter le tramway, il fallait pousser une personne d'une passerelle sur la voie, la plupart refusent, alors que le bilan est le même : une mort contre cinq. Les philosophes cherchent ce qui distingue les deux cas : tuer ou laisser mourir, utiliser une personne comme moyen, intention et simple prévision.",
    critique: "Pour l'esprit critique : deux situations aux conséquences identiques peuvent susciter des jugements opposés. Repérer ce qui change vraiment entre elles est l'exercice même de l'analyse.",
    liens: [["#biais/omission", "Biais d'omission"]] },
  { id: "chambre", titre: "La chambre chinoise", auteur: "John Searle, 1980",
    texte: "Enfermé dans une pièce, vous recevez des questions écrites en chinois, langue que vous ignorez. Un énorme manuel vous indique quels caractères renvoyer en réponse. De l'extérieur, vos réponses sont parfaites : on vous croit chinois.",
    question: "Comprenez-vous le chinois ?",
    options: ["Oui : répondre parfaitement, c'est comprendre", "Non : manipuler des symboles n'est pas comprendre", "La pièce entière comprend, pas la personne"],
    discussion: "Searle voulait montrer qu'un programme informatique, si performant soit-il, manipule des symboles sans en saisir le sens. La « réponse du système » (c'est l'ensemble qui comprend) est l'objection la plus discutée. Le débat a pris une actualité nouvelle avec les modèles de langage.",
    critique: "Pour l'esprit critique : une réponse fluide et assurée n'est pas une preuve de compréhension, chez une machine comme chez un humain.",
    liens: [["#biais/autorite", "Soumission à l'autorité"]] },
  { id: "cuve", titre: "Le cerveau dans une cuve", auteur: "Hilary Putnam, 1981, d'après le « malin génie » de Descartes (1641)",
    texte: "Un savant a placé votre cerveau dans une cuve et le stimule pour lui donner exactement les sensations d'une vie normale.",
    question: "Pouvez-vous prouver que ce n'est pas le cas ?",
    options: ["Oui", "Non, mais il est raisonnable de ne pas y croire", "Non, et rien ne permet donc de croire quoi que ce soit"],
    discussion: "Descartes doutait de tout ce dont on peut douter, jusqu'à trouver une certitude : « Je pense, donc je suis. » Putnam soutient que l'hypothèse se réfute elle-même : un cerveau dans une cuve ne pourrait pas même former la pensée « je suis un cerveau dans une cuve », faute de lien avec de vraies cuves. D'autres répondent qu'il suffit que nos croyances soient raisonnables, sans être certaines.",
    critique: "Pour l'esprit critique : exiger la certitude absolue conduit à ne plus rien croire. Ce qui compte, c'est d'ajuster sa confiance aux preuves, ni plus ni moins.",
    liens: [["#chiffres/vrai-faux", "Atelier : vrai ou faux ?"]] }
];

// ===================== Les expériences =====================

const EXPERIENCES = [
  // ---------------------------------------------------------------
  {
    id: "crt",
    section: "raisonner",
    picto: "batte",
    couleur: "#2f6db5",
    duree: "1 min",
    titre: "Trois questions faciles",
    resume: T("Le test de réflexion cognitive : des problèmes simples dont la première réponse qui vient à l'esprit est fausse. {0} questions, trois par partie.", QUESTIONS_CRT.length),
    lancer(zone) {
      zone.replaceChildren();
      // Questions toutes affichées ensemble : le niveau s'ajuste d'une partie à l'autre. Le niveau 1 réunit
      // les trois questions originales (Frederick, 2005), le niveau 2 celles de Thomson et Oppenheimer (2016).
      const niveau = niveauAtelier("crt").niveau;
      zone.appendChild(choixNiveau("crt", () => EXPERIENCES.find(e => e.id === "crt").lancer(zone)));
      // Premier passage : les trois questions originales de Frederick, dans leur ordre
      const premiere = !resultatAtelier("crt") && !(lire("vus", {}).crt || []).length;
      const questions = (premiere ? QUESTIONS_CRT.slice(0, 3) : tirerSelonNiveau("crt", QUESTIONS_CRT, 3, niveau))
        .sort((a, b) => QUESTIONS_CRT.indexOf(a) - QUESTIONS_CRT.indexOf(b));
      if (premiere) { const vus = lire("vus", {}); vus.crt = questions.map(q => q.id); ecrire("vus", vus); }
      const justes = [];
      const zonesResultat = [];
      const champs = questions.map((q, i) => {
        const bloc = el("div", "question-test");
        bloc.appendChild(paragraphe((i + 1) + ". " + q.texte));
        const ligne = el("div", "ligne");
        const champ = el("input", "champ");
        if (!q.texteLibre) champ.inputMode = "decimal";
        champ.setAttribute("aria-label", T("Votre réponse à la question {0}", i + 1));
        ligne.append(champ, el("span", "source", q.unite));
        bloc.appendChild(ligne);
        const resultat = el("p", null);
        resultat.style.margin = "8px 0 0";
        resultat.hidden = true;
        bloc.appendChild(resultat);
        zonesResultat.push(resultat);
        zone.appendChild(bloc);
        return champ;
      });

      const valider = el("button", "bouton large", "Valider mes réponses");
      valider.dataset.valider = "1";
      zone.appendChild(valider);

      valider.addEventListener("click", () => {
        let bonnes = 0, intuitives = 0;
        questions.forEach((q, i) => {
          const verdict = corrigerCRT(q, champs[i].value);
          const resultat = zonesResultat[i];
          champs[i].disabled = true;
          resultat.hidden = false;
          resultat.className = verdict === "juste" ? "juste-texte" : "faux-texte";
          justes[i] = verdict === "juste";
          if (verdict === "juste") {
            bonnes++;
            resultat.textContent = typo(T("Juste.") + " " + T(q.explication));
          } else {
            if (verdict === "intuitive") intuitives++;
            resultat.textContent = typo((verdict === "intuitive" ? T("C'est la réponse intuitive, mais elle est fausse.") + " " : T("Réponse attendue : {0}.", q.texteLibre ? "Émilie" : q.juste + (q.unite ? " " + T(q.unite) : "")) + " ") + T(q.explication));
          }
          if (q.reussite) resultat.appendChild(el("span", "source bloc", T("Dans l'étude de Thomson et Oppenheimer (2016), {0} % de bonnes réponses.", q.reussite)));
        });
        valider.remove();
        noterPartieEntiere("crt", niveau, questions.map((q, i) => !!justes[i]));
        afficherScore(zone, "crt", bonnes, 3);
        if (intuitives) zone.appendChild(paragraphe(T("Dont {0} : exactement le piège que tend la question.", pluriel(intuitives, "réponse intuitive", "réponses intuitives"))));
        ajouterExplication(zone, "Ce que montre ce test", [
          "Chaque question suggère immédiatement une réponse fausse. Répondre juste suppose de remarquer cette réponse, de s'en méfier et de vérifier : c'est le passage du système 1 (rapide, automatique) au système 2 (lent, délibéré).",
          "Shane Frederick (2005) a soumis les trois questions originales à environ 3 400 personnes : 17 % seulement ont répondu juste aux trois. Ces questions sont devenues célèbres : beaucoup de participants les connaissent déjà, d'où les nouvelles versions de Thomson et Oppenheimer (2016), moins dépendantes du calcul."
        ], [["#guide/systemes", "Deux modes de pensée (guide)"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "crt").lancer(zone), "Trois autres questions");
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "wason",
    section: "raisonner",
    picto: "cartes",
    couleur: "#c2412d",
    duree: "2 min",
    titre: "Quatre cartes",
    resume: "La tâche de sélection de Wason : quelles cartes faut-il retourner pour vérifier une règle ? Abstraite, elle est presque toujours ratée.",
    lancer(zone) {
      zone.replaceChildren();
      const abstraite = melanger(WASON_ABSTRAITES)[0]();
      const concrete = melanger(WASON_CONCRETES)[0];
      const resultats = [];

      function etape(config, numero, suite) {
        // Cartes dans le désordre : on retient la position de P et de non-Q
        const ordre = melanger([0, 1, 2, 3]);
        const bloc = el("div", "etape-wason");
        bloc.appendChild(el("p", "consigne", T("Version {0} sur 2", numero)));
        bloc.appendChild(paragraphe(config.consigne));
        // La tâche, dite avant la règle : sans elle, on ne sait pas ce qu'on attend de soi
        bloc.appendChild(paragraphe("Votre tâche : vérifier si la règle ci-dessous est respectée par ces quatre cartes. Vous ne voyez qu'une face de chacune. Touchez les cartes qu'il faudrait retourner pour en avoir le cœur net, et seulement celles-là, puis validez.", "consigne-tache"));
        bloc.appendChild(paragraphe(config.regle, "encadre"));
        const rangee = el("div", "cartes-wason" + (config.petites ? " petites" : ""));
        const choisies = new Set();
        const cartes = ordre.map(k => {
          const c = el("button", "carte-wason", config.cartes[k]);
          c.setAttribute("aria-pressed", "false");
          c.addEventListener("click", () => {
            if (choisies.has(k)) choisies.delete(k); else choisies.add(k);
            c.classList.toggle("choisie");
            c.setAttribute("aria-pressed", String(choisies.has(k)));
          });
          rangee.appendChild(c);
          return c;
        });
        bloc.appendChild(rangee);
        const valider = el("button", "bouton large", "Valider");
        valider.dataset.valider = "1";
        bloc.appendChild(valider);
        zone.appendChild(bloc);
        valider.addEventListener("click", () => {
          // Les bonnes cartes sont toujours la 1re (P) et la 4e (non-Q) de la liste d'origine
          const juste = choisies.size === 2 && choisies.has(0) && choisies.has(3);
          resultats.push(juste);
          cartes.forEach((c, i) => {
            c.disabled = true;
            if (ordre[i] === 0 || ordre[i] === 3) c.classList.add("attendue");
          });
          valider.remove();
          bloc.appendChild(el("p", juste ? "verdict juste" : "verdict faux", juste ? "Juste." :
            // Les cartes nommées, et pas seulement encadrées en vert : ni la couleur seule, ni rien pour un lecteur d'écran
            T("Ce n'est pas la bonne sélection. Les cartes à retourner, encadrées en vert : « {0} » et « {1} ».", T(config.cartes[0]), T(config.cartes[3]))));
          bloc.appendChild(paragraphe(config.explication));
          suite();
        });
      }

      etape(abstraite, 1, () => {
        const b = boutonSuivant("Deuxième version", () => {
          b.remove();
          etape(concrete, 2, () => {
            afficherScore(zone, "wason", resultats.filter(Boolean).length, 2);
            ajouterExplication(zone, "Ce que montre cette expérience", [
              (resultats[0] ? T("Vous avez réussi la version abstraite, ce qui est rare.") + " " : "") + T("Dans sa version abstraite, la tâche de Wason (1968) est réussie par moins de 10 % des participants. La plupart choisissent la voyelle et le nombre pair, ou la voyelle seule."),
              "Dans un contexte familier, en particulier quand il s'agit de repérer une infraction, une nette majorité réussit (Griggs et Cox, 1982). Notre logique dépend fortement du contenu.",
              "La bonne stratégie : pour tester « si P, alors Q », examiner les cas P (modus ponens) et les cas non-Q (modus tollens). Retourner Q, c'est chercher une confirmation : cette carte ne peut pas mettre la règle en défaut."
            ], [["#biais/confirmation", "Biais de confirmation"], ["#sophismes/affirmation-consequent", "Affirmation du conséquent"]]);
            zone.appendChild(problemeThog());
            boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "wason").lancer(zone), "Deux nouvelles versions");
          });
        });
        zone.appendChild(b);
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "regle-246",
    section: "raisonner",
    picto: "suite",
    couleur: "#1f8a70",
    duree: "3 min",
    titre: "Trouver la règle",
    resume: "La suite 2, 4, 6 respecte une règle cachée. Proposez des suites pour la découvrir. La règle change à chaque partie.",
    lancer(zone) {
      zone.replaceChildren();
      // Première partie : la règle de Wason (1960) ; ensuite, une règle tirée au hasard
      // Le niveau s'ajuste d'une partie à l'autre ; première partie : la règle de Wason (1960)
      const niveau = niveauAtelier("regle-246").niveau;
      zone.appendChild(choixNiveau("regle-246", () => EXPERIENCES.find(e => e.id === "regle-246").lancer(zone)));
      const regle = resultatAtelier("regle-246") ? tirerSelonNiveau("regle-246", REGLES_246, 1, niveau)[0] : REGLES_246[0];
      const graine = regle.graine || [2, 4, 6], evidente = regle.evidente || PLUS_DEUX;
      const budget = { 3: 8, 4: 8, 5: 6 }[niveau] || Infinity;
      const suites = [];   // valeurs proposées, pour le bilan
      const essais = [];

      zone.appendChild(paragraphe(T("J'ai en tête une règle qui s'applique à des suites de trois nombres. La suite {0} la respecte.", listeNombres(graine)) + (budget < Infinity ? " " + T("Vous avez droit à {0} suites : choisissez-les bien.", budget) : "")));
      zone.appendChild(paragraphe("Écrivez trois nombres, puis touchez « Tester » : je vous dirai si cette suite respecte la règle. Quand vous pensez avoir trouvé, écrivez votre hypothèse, puis touchez « Révéler la règle ».", "source"));

      const ligne = el("div", "ligne");
      const champs = [0, 1, 2].map(k => {
        const c = el("input", "champ");
        c.inputMode = "decimal";
        c.style.width = "4.5em";
        c.setAttribute("aria-label", T("Nombre {0}", k + 1));
        ligne.appendChild(c);
        return c;
      });
      // Prédiction annoncée avant chaque essai (méthode scientifique, décision du 7 décembre 2026) : on teste en disant
      // ce qu'on attend ; attendre « non », c'est chercher à réfuter son hypothèse, ce que fait rarement le participant
      // de Wason. Deux boutons plutôt qu'un choix séparé : une seule action par essai
      const predictions = [];   // true : « oui » attendu
      const testerOui = el("button", "bouton", "Tester : j'attends « oui »");
      const testerNon = el("button", "bouton secondaire", "Tester : j'attends « non »");
      testerOui.dataset.valider = "1";
      ligne.append(testerOui, testerNon);
      zone.appendChild(ligne);
      const boutonsTest = [testerOui, testerNon];

      const journal = el("ul", "journal");
      zone.appendChild(journal);

      const hypothese = el("input", "recherche");
      hypothese.placeholder = "Ma règle : …";
      hypothese.setAttribute("aria-label", "Votre hypothèse");
      hypothese.style.marginTop = "6px";
      zone.appendChild(hypothese);

      const reveler = el("button", "bouton secondaire large", "Révéler la règle");
      zone.appendChild(reveler);

      const tester = attendu => {
        const v = champs.map(c => lireNombre(c.value));
        if (v.some(isNaN)) { champs.find(c => isNaN(lireNombre(c.value))).focus(); return; }
        const ok = regle.test(v[0], v[1], v[2]);
        essais.push(ok);
        predictions.push(attendu);
        suites.push(v);
        const li = el("li", ok ? "juste-texte" : "faux-texte", listeNombres(v) + " — " + T(ok ? "oui, respecte la règle" : "non, ne respecte pas la règle") + " " + T(attendu === ok ? "(prédiction confirmée)" : "(prédiction démentie)"));
        journal.appendChild(li);
        champs.forEach(c => { c.value = ""; });
        if (suites.length >= budget) {
          boutonsTest.forEach(b => { b.disabled = true; });
          champs.forEach(c => { c.disabled = true; });
          journal.appendChild(el("li", "source", "Budget épuisé : écrivez votre règle, puis révélez-la."));
          hypothese.focus();
        } else champs[0].focus();
      };
      testerOui.addEventListener("click", () => tester(true));
      testerNon.addEventListener("click", () => tester(false));

      reveler.addEventListener("click", () => {
        reveler.remove();
        boutonsTest.forEach(b => { b.disabled = true; });
        hypothese.disabled = true;
        champs.forEach(c => { c.disabled = true; });
        // Une suite est informative si elle sort de l'hypothèse la plus évidente : elle seule peut montrer que celle-ci est trop étroite
        const informatives = suites.filter(v => !evidente.test(v[0], v[1], v[2])).length;
        noterPartieEntiere("regle-246", niveau, [suites.length > 0 && informatives >= suites.length / 2 && essais.some(ok => !ok)]);
        delete PARTIES_EN_COURS["regle-246"];
        noterPartie("regle-246");
        const negatifs = essais.filter(ok => !ok).length;
        zone.appendChild(el("p", "verdict", T("La règle était : {0}.", T(regle.texte))));
        if (hypothese.value.trim()) zone.appendChild(paragraphe(T("Votre hypothèse : « {0} ».", hypothese.value.trim())));
        if (suites.length) zone.appendChild(paragraphe(T("Suites informatives : {0} sur {1}. Elles sortaient de l'hypothèse la plus évidente (« {2} ») : ce sont elles qui pouvaient montrer qu'elle était trop étroite. Une suite qui la respecte ne peut que la confirmer.", informatives, suites.length, T(evidente.texte))));
        zone.appendChild(paragraphe(T(negatifs > 1 ? "Vous avez proposé {0}, dont {1} qui ne respectaient pas la règle." : "Vous avez proposé {0}, dont {1} qui ne respectait pas la règle.", pluriel(essais.length, "suite"), negatifs)));
        if (predictions.length) {
          const attenduNon = predictions.filter(p => !p).length, dementies = predictions.filter((p, k) => p !== essais[k]).length;
          zone.appendChild(paragraphe(T("Vous avez attendu « non » pour {0} sur {1} : ce sont vos tentatives de réfuter votre propre hypothèse. Prédictions démenties : {2}. Une prédiction démentie n'est pas un échec : c'est elle qui montre qu'une hypothèse est fausse, et qui fait avancer.", attenduNon, pluriel(predictions.length, "suite"), dementies)));
        }
        ajouterExplication(zone, "Ce que montre cette expérience", [
          negatifs === 0 && essais.length > 0
            ? "Toutes vos suites respectaient la règle : chacune a confirmé votre hypothèse sans jamais pouvoir la mettre en défaut. C'est la stratégie la plus courante."
            : "Proposer des suites qui ne respectent pas la règle est la seule façon de tester les limites d'une hypothèse. Peu de participants le font spontanément.",
          "Peter Wason (1960) : la plupart des participants proposent des suites comme 8, 10, 12 ou 20, 22, 24, qui confirment l'hypothèse « nombres pairs croissant de 2 ». Ils annoncent cette règle avec assurance ; environ un sur cinq seulement trouve la bonne (« trois nombres croissants ») au premier essai.",
          T("Une hypothèse se teste en cherchant ce qui pourrait la réfuter (Karl Popper). Chacune des {0} règles possibles de cet atelier est compatible avec la suite donnée en exemple.", REGLES_246.length)
        ], [["#biais/confirmation", "Biais de confirmation"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "regle-246").lancer(zone), "Une nouvelle règle");
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "monty-hall",
    section: "raisonner",
    picto: "portes",
    couleur: "#c0601b",
    duree: "2 min",
    titre: "Le problème de Monty Hall",
    resume: "Trois portes, une voiture, deux chèvres. Faut-il changer de porte ? Jouez, puis essayez la version à dix portes.",
    lancer(zone) {
      zone.replaceChildren();
      const stats = lire("montyHall", { 3: { garder: [0, 0], changer: [0, 0] }, 10: { garder: [0, 0], changer: [0, 0] } });
      let nbPortes = 3;
      let partie;
      const choixVersion = el("div", "segment segment-petit");
      const message = paragraphe("");
      const portes = el("div", "portes");
      const actions = el("div", "actions");
      const tableau = el("table", "tableau");
      zone.appendChild(paragraphe("Derrière l'une des portes se trouve une voiture, derrière les autres une chèvre. Choisissez une porte. Le présentateur, qui sait où est la voiture, ouvrira alors toutes les autres portes sauf une, en ne montrant que des chèvres, et vous proposera de changer."));
      zone.append(choixVersion, portes, message, actions, tableau);

      [3, 10].forEach(n => {
        const a = el("a", null, n + " portes");
        a.href = "#tests/monty-hall";
        a.addEventListener("click", e => { e.preventDefault(); nbPortes = n; nouvellePartie(); });
        choixVersion.appendChild(a);
      });

      function nouvellePartie() {
        partie = { voiture: Math.floor(Math.random() * nbPortes), choix: null, restante: null, fini: false };
        message.textContent = typo("Choisissez une porte.");
        [...choixVersion.children].forEach(a => a.classList.toggle("actif", a.textContent.startsWith(String(nbPortes))));
        dessiner();
      }

      function dessiner() {
        portes.replaceChildren();
        portes.className = "portes" + (nbPortes > 3 ? " nombreuses" : "");
        actions.replaceChildren();
        for (let i = 0; i < nbPortes; i++) {
          let texte = String(i + 1);
          let classe = "porte";
          const ouverte = partie.choix !== null && i !== partie.choix && i !== partie.restante;
          if (i === partie.choix) classe += " choisie";
          if (ouverte || (partie.fini && i !== partie.voiture)) { texte = "Chèvre"; classe += " ouverte"; }
          if (partie.fini && i === partie.voiture) { texte = "Voiture"; classe += " voiture"; }
          const b = el("button", classe, texte);
          b.setAttribute("aria-label", T("Porte {0}", i + 1) + (texte !== String(i + 1) ? " : " + T(texte) : ""));
          b.disabled = partie.choix !== null;
          b.addEventListener("click", () => choisir(i));
          portes.appendChild(b);
        }
        if (partie.choix !== null && !partie.fini) {
          const garder = el("button", "bouton secondaire", T("Garder la porte {0}", partie.choix + 1));
          const changer = el("button", "bouton", T("Prendre la porte {0}", partie.restante + 1));
          garder.addEventListener("click", () => terminer(false));
          changer.addEventListener("click", () => terminer(true));
          actions.append(garder, changer);
        }
        if (partie.fini) {
          const rejouer = el("button", "bouton", "Rejouer");
          rejouer.dataset.suivant = "1";
          rejouer.addEventListener("click", nouvellePartie);
          const simuler = el("button", "bouton secondaire", "Simuler 1 000 parties");
          simuler.addEventListener("click", simulation);
          actions.append(rejouer, simuler);
        }
        tableau.replaceChildren();
        const s = stats[nbPortes];
        if (s.garder[1] + s.changer[1] > 0) {
          const entete = el("tr");
          entete.append(el("th", null, T("Vos parties à {0} portes", nbPortes)), el("th", null, "Gagnées"));
          tableau.appendChild(entete);
          [["En gardant", s.garder], ["En changeant", s.changer]].forEach(([libelle, [g, n]]) => {
            const tr = el("tr");
            tr.append(el("td", null, libelle), el("td", null, n ? g + " / " + n + " (" + Math.round(100 * g / n) + PC + ")" : "—"));
            tableau.appendChild(tr);
          });
        }
      }

      function choisir(i) {
        partie.choix = i;
        // Le présentateur garde fermée la porte de la voiture, ou une porte au hasard si le joueur l'a trouvée
        const autres = [...Array(nbPortes).keys()].filter(p => p !== i);
        partie.restante = i === partie.voiture ? autres[Math.floor(Math.random() * autres.length)] : partie.voiture;
        message.textContent = typo(nbPortes === 3
          ? T("Le présentateur ouvre une autre porte : une chèvre. Gardez-vous votre porte ou prenez-vous la porte {0} ?", partie.restante + 1)
          : T("Le présentateur ouvre {0} portes : que des chèvres. Gardez-vous votre porte ou prenez-vous la porte {1} ?", nbPortes - 2, partie.restante + 1));
        dessiner();
      }

      function terminer(change) {
        if (change) partie.choix = partie.restante;
        partie.fini = true;
        const gagne = partie.choix === partie.voiture;
        const s = stats[nbPortes][change ? "changer" : "garder"];
        s[1]++;
        if (gagne) s[0]++;
        ecrire("montyHall", stats);
        noterPartie("monty-hall");
        message.textContent = typo(T(gagne ? "Gagné : la voiture était derrière la porte {0}." : "Perdu : la voiture était derrière la porte {0}.", partie.voiture + 1));
        dessiner();
        if (!zone.querySelector(".explication-monty")) expliquer();
      }

      function simulation() {
        let gardeGagne = 0;
        for (let k = 0; k < 1000; k++) if (Math.floor(Math.random() * nbPortes) === Math.floor(Math.random() * nbPortes)) gardeGagne++;
        message.textContent = typo(T("Sur 1 000 parties simulées à {0} portes : en gardant, {1} voitures ({2} %) ; en changeant, {3} ({4} %).", nbPortes, fr(gardeGagne), fr(gardeGagne / 10), fr(1000 - gardeGagne), fr((1000 - gardeGagne) / 10)));
      }

      function expliquer() {
        const bloc = el("div", "explication-monty");
        zone.appendChild(bloc);
        ajouterExplication(bloc, "Explication", [
          "Il faut changer : on gagne alors 2 fois sur 3. Le premier choix a 1 chance sur 3 d'être le bon, et l'ouverture des portes par le présentateur ne change pas cette probabilité, puisqu'il sait où est la voiture et ne montre que des chèvres. Les 2/3 restants se reportent sur l'autre porte fermée.",
          "La version à dix portes rend l'intuition évidente : votre premier choix a 1 chance sur 10 d'être le bon. Quand le présentateur ouvre huit portes en évitant soigneusement l'une d'elles, c'est celle-là qui cache la voiture, 9 fois sur 10.",
          "En 1990, Marilyn vos Savant publie la bonne réponse dans le magazine Parade. Elle reçoit environ 10 000 lettres affirmant qu'elle se trompe, dont près de 1 000 signées par des titulaires d'un doctorat."
        ], [["#biais/erreur-du-joueur", "Erreur du joueur"], ["#biais/taux-de-base", "Négligence du taux de base"]]);
        const total = k => stats[3][k][1] + stats[10][k][1], gagnes = k => stats[3][k][0] + stats[10][k][0];
        bloc.appendChild(calculEnDetail([
          "Vous choisissez la porte 1 ; le présentateur ouvre la porte 3, qui cache une chèvre. Notons V1, V2, V3 « la voiture est derrière la porte 1, 2, 3 », chacune de probabilité 1/3 au départ.",
          "Si la voiture est derrière la porte 1, le présentateur ouvre la 2 ou la 3 au hasard ; si elle est derrière la 2, il est obligé d'ouvrir la 3 ; si elle est derrière la 3, il ne l'ouvre jamais :",
          "= P(ouvre 3 | V1) = 1/2 ; P(ouvre 3 | V2) = 1 ; P(ouvre 3 | V3) = 0",
          "= P(V2 | ouvre 3) = (1 × 1/3) / (1/2 × 1/3 + 1 × 1/3 + 0 × 1/3) = (1/3) / (1/2) = 2/3",
          "Garder gagne donc 1 fois sur 3, changer 2 fois sur 3. Avec dix portes, le présentateur ouvre huit portes en évitant la voiture : garder gagne 1 fois sur 10, changer 9 fois sur 10.",
          (total("changer") + total("garder"))
            ? T("Vos parties : en changeant, {0} victoires sur {1} ; en gardant, {2} sur {3}. Sur peu de parties, le hasard peut masquer l'écart.", gagnes("changer"), total("changer"), gagnes("garder"), total("garder"))
            : "Jouez quelques parties : vos propres résultats s'afficheront ici."
        ]));
        // Pour aller plus loin : le présentateur ouvre une porte au hasard, et révèle une chèvre par chance
        const loin = el("div", "section");
        loin.append(el("h3", null, "Pour aller plus loin : le présentateur distrait"),
          paragraphe("Supposons que le présentateur ne sache pas où est la voiture : il ouvre au hasard l'une des deux autres portes, et il se trouve qu'elle cache une chèvre. Faut-il encore changer ? Ce n'est plus utile : changer et garder gagnent chacun une fois sur deux. Ce qui compte n'est pas la porte ouverte, mais la façon dont elle a été choisie."),
          paragraphe("Jeffrey Rosenthal a analysé cette variante et d'autres dans « Monty Hall, Monty Fall, Monty Crawl » (Math Horizons, 2008).", "source"));
        const resultatDistrait = paragraphe("");
        const simulerDistrait = el("button", "bouton secondaire", "Simuler 10 000 parties avec un présentateur distrait");
        simulerDistrait.addEventListener("click", () => {
          let retenues = 0, gainsEnChangeant = 0;
          for (let k = 0; k < 10000; k++) {
            const voiture = Math.floor(Math.random() * 3), choix = Math.floor(Math.random() * 3);
            const autres = [0, 1, 2].filter(p => p !== choix);
            const ouverte = autres[Math.floor(Math.random() * 2)];
            if (ouverte === voiture) continue;   // la voiture est apparue : partie écartée
            retenues++;
            if (autres.find(p => p !== ouverte) === voiture) gainsEnChangeant++;
          }
          resultatDistrait.textContent = typo(T("Sur {0} parties où une chèvre est apparue par hasard : en changeant, {1} victoires, soit {2} %.", fr(retenues), fr(gainsEnChangeant), fr(Math.round(1000 * gainsEnChangeant / retenues) / 10)));
        });
        loin.append(simulerDistrait, resultatDistrait);
        bloc.appendChild(loin);
      }

      nouvellePartie();
    }
  },

  // ---------------------------------------------------------------
  {
    id: "classiques",
    section: "raisonner",
    picto: "livre",
    couleur: "#8a3f8f",
    duree: "4 min",
    titre: "Problèmes classiques",
    resume: T("Linda, les deux maternités, le taxi, l'urne d'Ellsberg, Sally Clark… {0} problèmes célèbres, cinq par partie, avec les résultats des études originales.", PROBLEMES.length),
    lancer(zone) {
      deroulerNiveaux(zone, {
        id: "classiques", n: 5, libelle: "Problème", relancer: () => EXPERIENCES.find(e => e.id === "classiques").lancer(zone),
        // Problèmes à choix : ordre des options mélangé ; les paires (deux formulations d'un même choix, comparées par
        // position) gardent le leur
        tirer: niveau => (p => p.type === "choix" ? melangerOptions(p) : p)(tirerSelonNiveau("classiques", PROBLEMES, 1, niveau)[0]),
        estJuste: r => r !== false   // null : problème de préférence, sans réponse fausse
      }, (p, zone, fini) => {
        zone.appendChild(el("p", "consigne", p.titre));
        zone.appendChild(el("p", "cas", p.enonce));
        const conclure = (juste, retour, verdictTexte) => {
          retour.insertBefore(el("p", "verdict " + (juste === null ? "" : juste ? "juste" : "faux"), verdictTexte), retour.firstChild);
          retour.appendChild(paragraphe(p.explication));
          // Facultatif : un résultat sans source vérifiée n'est pas affiché (monte-carlo, tests/a-verifier.md)
          if (p.resultat) retour.appendChild(paragraphe(p.resultat, "source"));
          if (p.simulation === "maternites") retour.appendChild(simulationMaternites());
          if (p.liens) {
            const l = el("div", "voir-aussi");
            p.liens.forEach(([a, t]) => l.appendChild(lienVers(a, t)));
            retour.appendChild(l);
          }
          zone.appendChild(retour);
          fini(juste, retour);
        };

        if (p.type === "choix") {
          const boutons = p.options.map((texte, k) => {
            const b = boutonChoix(texte, k);
            b.addEventListener("click", () => {
              boutons.forEach(x => { x.disabled = true; });
              boutons[p.juste].classList.add("juste");
              if (k !== p.juste) b.classList.add("faux");
              conclure(k === p.juste, el("div", "retour-quiz"), k === p.juste ? T("Juste.") : T("Réponse : {0}", T(p.options[p.juste])));
            });
            zone.appendChild(b);
            return b;
          });
        } else if (p.type === "nombre") {
          const ligne = el("div", "ligne");
          const champ = el("input", "champ");
          champ.inputMode = "decimal";
          champ.setAttribute("aria-label", "Votre réponse");
          const ok = el("button", "bouton", "Valider");
          ok.dataset.valider = "1";
          ligne.append(champ, el("span", "source", p.unite), ok);
          zone.appendChild(ligne);
          ok.addEventListener("click", () => {
            const v = lireNombre(champ.value);
            if (isNaN(v)) { champ.focus(); return; }
            champ.disabled = true;
            ok.remove();
            const juste = Math.abs(v - p.reponse) <= p.tolerance;
            conclure(juste, el("div", "retour-quiz"), T(juste ? "Juste : environ {0}." : "Réponse : environ {0}.", fr(p.reponse) + " " + T(p.unite)));
          });
        } else {
          // Deux choix successifs : on vérifie leur cohérence
          let premier;
          const boutons = p.options.map((texte, k) => {
            const b = boutonChoix(texte, k);
            b.addEventListener("click", () => {
              premier = k;
              boutons.forEach(x => { x.disabled = true; });
              b.classList.add("choisi");
              second();
            });
            zone.appendChild(b);
            return b;
          });
          function second() {
            zone.appendChild(el("p", "cas second-enonce", p.enonce2));
            const boutons2 = p.options2.map((texte, k) => {
              const b = boutonChoix(texte, k);
              b.addEventListener("click", () => {
                boutons2.forEach(x => { x.disabled = true; });
                b.classList.add("choisi");
                const coherent = p.coherent(premier, k);
                conclure(coherent, el("div", "retour-quiz"), coherent
                  ? "Vos deux choix sont cohérents entre eux."
                  : T("Vos deux choix se contredisent : « {0} » puis « {1} ». C'est le choix le plus fréquent.", T(p.options[premier]), T(p.options2[k])));
              });
              zone.appendChild(b);
              return b;
            });
          }
        }
      }, resultats => {
        const bonnes = resultats.filter(r => r === true).length;
        afficherScore(zone, "classiques", bonnes, resultats.length);
        ajouterExplication(zone, "À retenir", [
          "Ces problèmes ont fondé l'étude des biais de jugement. Leur point commun : une réponse intuitive, appuyée sur la ressemblance, la formulation ou la certitude, l'emporte sur le calcul.",
          T("Les problèmes que vous n'avez pas encore vus passent en priorité : {0} en tout.", PROBLEMES.length)
        ], [["#biais", "Toutes les fiches de biais"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "classiques").lancer(zone), "Cinq autres problèmes");
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "depistage",
    section: "raisonner",
    picto: "arbre",
    couleur: "#a77a12",
    duree: "3 min",
    titre: "Tests positifs",
    resume: "Un test positif signifie-t-il qu'on est malade ? Quatre situations, réelles ou tirées au hasard, à résoudre en fréquences naturelles.",
    lancer(zone) {
      // Niveaux : 1, données en fréquences naturelles (« sur 1 000 personnes… ») ; 2, en pourcentages seulement,
      // un format qui rend le calcul bayésien bien plus difficile (Gigerenzer et Hoffrage, 1995) ; 3, deux tests successifs ;
      // 4, un second examen différent (autre fiabilité), positif lui aussi ; 5, un second examen différent, négatif.
      deroulerNiveaux(zone, {
        id: "depistage", n: 4, libelle: "Situation", relancer: () => EXPERIENCES.find(e => e.id === "depistage").lancer(zone),
        tirer: (niveau, i) => {
          const s = Object.assign({}, i === 0 ? tirerNouveaux("depistage", SCENARIOS_DEPISTAGE, 1)[0] : scenarioAuHasard());
          // Niveaux 4 et 5 : le second examen a sa propre fiabilité (chiffres fictifs)
          if (niveau >= 4) s.second = { sensibilite: melanger([0.9, 0.95, 0.99])[0], fauxPositifs: melanger([0.005, 0.01, 0.02])[0], positif: niveau === 4 };
          return s;
        }
      }, (s, zone, fini, niveau) => {
        const c = comptesDepistage(s);
        const accord = (n, nom) => T(n > 1 ? nom : nom.split(" ").map(m => m !== "sans" && m.endsWith("s") ? m.slice(0, -1) : m).join(" "));
        const deuxTests = niveau === 3;
        // Second examen : le même test répété (niveau 3), ou un autre examen (niveaux 4 et 5)
        const second = deuxTests ? { sensibilite: s.sensibilite, fauxPositifs: s.fauxPositifs, positif: true } : s.second || null;
        const pct2 = x => fr(Number((100 * x).toFixed(2))) + PC;
        if (niveau === 1) {
          zone.appendChild(el("p", "cas", T("Sur {0} personnes testées : {1} {2}, dont {3} avec un résultat positif ; {4} {5}, dont {6} avec un résultat positif quand même. Une personne a un résultat positif.", fr(s.population), fr(c.malades), accord(c.malades, s.noms[0]), fr(c.vraisPositifs), fr(c.sains), accord(c.sains, s.noms[1]), fr(c.fauxPositifs))));
        } else {
          zone.appendChild(el("p", "cas", T(s.contexte) + (deuxTests ? " " + T("Un second test, indépendant du premier et aussi fiable, donne lui aussi un résultat positif.")
            : second ? " " + T(second.positif ? "Un second examen, différent et indépendant du premier, est positif dans {0} des vrais cas et à tort dans {1} des autres. Il donne lui aussi un résultat positif."
              : "Un second examen, différent et indépendant du premier, est positif dans {0} des vrais cas et à tort dans {1} des autres. Il donne un résultat négatif.", pct2(second.sensibilite), pct2(second.fauxPositifs)) : "")));
        }
        zone.appendChild(paragraphe(s.question));
        const ligne = el("div", "ligne");
        const champ = el("input", "champ");
        champ.inputMode = "decimal";
        champ.setAttribute("aria-label", "Probabilité, en pourcentage");
        const ok = el("button", "bouton", "Valider");
        ok.dataset.valider = "1";
        ligne.append(champ, el("span", "source", "%"), ok);
        zone.appendChild(ligne);
        ok.addEventListener("click", () => {
          const v = lireNombre(champ.value);
          if (isNaN(v) || v < 0 || v > 100) { champ.focus(); return; }
          champ.disabled = true;
          ok.remove();
          // Après un premier test positif, la probabilité obtenue devient la prévalence du second
          const apres1 = s.sensibilite * s.prevalence / (s.sensibilite * s.prevalence + s.fauxPositifs * (1 - s.prevalence));
          // Second résultat positif : P(positif | cas) = sensibilité ; négatif : 1 − sensibilité (et de même pour les autres)
          const siCas = second ? (second.positif ? second.sensibilite : 1 - second.sensibilite) : 0;
          const siAutre = second ? (second.positif ? second.fauxPositifs : 1 - second.fauxPositifs) : 0;
          const apres2 = second ? siCas * apres1 / (siCas * apres1 + siAutre * (1 - apres1)) : apres1;
          const vrai = 100 * (second ? apres2 : c.vraisPositifs / (c.vraisPositifs + c.fauxPositifs));
          const juste = Math.abs(v - vrai) <= Math.max(3, vrai * 0.2);
          const retour = el("div", "retour-quiz");
          retour.appendChild(el("p", "verdict " + (juste ? "juste" : "faux"), T(juste ? "Juste : environ {0} %." : "Réponse : environ {0} %.", fr(vrai < 10 ? Number(vrai.toFixed(1)) : Math.round(vrai)))));
          retour.appendChild(messageGraphique(c.fauxPositifs > c.vraisPositifs
            ? T("Les faux positifs ({0}) sont plus nombreux que les vrais ({1}) : le groupe non concerné est si grand que son petit taux d'erreur l'emporte.", fr(c.fauxPositifs), fr(c.vraisPositifs))
            : T("Les vrais positifs ({0}) sont plus nombreux que les faux ({1}) : le cas est assez fréquent pour qu'un résultat positif soit le plus souvent juste.", fr(c.vraisPositifs), fr(c.fauxPositifs))));
          retour.appendChild(arbreFrequences(s, c));
          retour.appendChild(paragraphe(T(c.vraisPositifs > 1 ? "Sur {0} personnes : {1} {2}, dont {3} avec un résultat positif ; {4} {5}, dont {6} avec un résultat positif quand même. Sur {7} résultats positifs, {3} seulement correspondent à un vrai cas." : "Sur {0} personnes : {1} {2}, dont {3} avec un résultat positif ; {4} {5}, dont {6} avec un résultat positif quand même. Sur {7} résultats positifs, {3} seulement correspond à un vrai cas.", fr(s.population), fr(c.malades), accord(c.malades, s.noms[0]), fr(c.vraisPositifs), fr(c.sains), accord(c.sains, s.noms[1]), fr(c.fauxPositifs), fr(c.vraisPositifs + c.fauxPositifs))));
          if (s.resultat) retour.appendChild(paragraphe(s.resultat, "source"));
          const pc = x => fr(Number((100 * x).toPrecision(3))) + PC;
          const pPositif = s.sensibilite * s.prevalence + s.fauxPositifs * (1 - s.prevalence);
          retour.appendChild(calculEnDetail([
            "La formule de Bayes donne la probabilité d'un vrai cas sachant que le résultat est positif :",
            "= P(cas | positif) = P(positif | cas) × P(cas) / P(positif)",
            T("Ici : P(cas) = {0} ; P(positif | cas) = {1} ; P(positif | pas un cas) = {2}.", pc(s.prevalence), pc(s.sensibilite), pc(s.fauxPositifs)),
            T("= P(positif) = {0} × {1} + {2} × {3} = {4}", pc(s.sensibilite), pc(s.prevalence), pc(s.fauxPositifs), pc(1 - s.prevalence), pc(pPositif)),
            T("= P(cas | positif) = {0} / {1} = {2}", pc(s.sensibilite * s.prevalence), pc(pPositif), pc(s.sensibilite * s.prevalence / pPositif)),
            T("L'arbre fait le même calcul avec des effectifs : {0} / ({0} + {1}), à l'arrondi près. Le dénominateur compte tous les résultats positifs, vrais et faux : c'est là que le taux de base pèse.", fr(c.vraisPositifs), fr(c.fauxPositifs)),
            ...(second ? [
              T("Second test : la probabilité obtenue après le premier, {0}, devient la nouvelle prévalence.", pc(apres1)),
              T(second.positif ? "= P(cas | deux positifs) = {0} × {1} / ({0} × {1} + {2} × {3}) = {4}" : "= P(cas | positif puis négatif) = {0} × {1} / ({0} × {1} + {2} × {3}) = {4}", pc(siCas), pc(apres1), pc(siAutre), pc(1 - apres1), pc(apres2)),
              second.positif ? "Un second test positif rend le diagnostic bien plus probable : c'est pourquoi on confirme un dépistage positif par un autre examen, si possible indépendant du premier."
                : "Un second examen négatif fait retomber la probabilité : il manque rarement un vrai cas, donc son « non » pèse lourd. Un résultat ne se lit jamais seul, mais avec tout ce qu'on sait déjà."
            ] : [])
          ]));
          zone.appendChild(retour);
          fini(juste, retour);
        });
      }, resultats => {
        const bonnes = resultats.filter(Boolean).length;
        afficherScore(zone, "depistage", bonnes, resultats.length);
        ajouterExplication(zone, "La méthode des fréquences naturelles", [
          "Plutôt que de manipuler des pourcentages, imaginez un nombre de personnes (1 000 ou 10 000) et suivez-les dans l'arbre : combien sont concernées, combien sont détectées, combien sont signalées à tort. La réponse se lit alors directement.",
          "Quand la situation recherchée est rare, même un très bon test produit plus de fausses alertes que de vrais cas. Quand elle est fréquente, un résultat positif devient beaucoup plus fiable : le taux de base change tout.",
          "Gigerenzer et Hoffrage (1995) ont montré que présenter les données en fréquences naturelles plutôt qu'en probabilités améliore nettement les réponses."
        ], [["#biais/taux-de-base", "Négligence du taux de base"], ["#biais/procureur", "Sophisme du procureur"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "depistage").lancer(zone));
      }, "Situation");
    }
  },

  // ---------------------------------------------------------------
  {
    id: "anniversaires",
    section: "raisonner",
    picto: "calendrier",
    couleur: "#0e7c86",
    duree: "2 min",
    titre: "Le paradoxe des anniversaires",
    resume: "Combien de personnes faut-il réunir pour que deux d'entre elles aient probablement le même anniversaire ? Devinez, puis simulez.",
    lancer(zone) {
      zone.replaceChildren();
      zone.appendChild(el("p", "cas", "Combien de personnes faut-il réunir pour avoir plus d'une chance sur deux que deux d'entre elles aient le même anniversaire (jour et mois) ?"));
      const ligne = el("div", "ligne");
      const champ = el("input", "champ");
      champ.inputMode = "numeric";
      champ.setAttribute("aria-label", "Nombre de personnes");
      const ok = el("button", "bouton", "Valider");
      ok.dataset.valider = "1";
      ligne.append(champ, el("span", "source", "personnes"), ok);
      zone.appendChild(ligne);
      ok.addEventListener("click", () => {
        const v = Math.round(lireNombre(champ.value));
        if (isNaN(v) || v < 2) { champ.focus(); return; }
        champ.disabled = true;
        ok.remove();
        noterPartie("anniversaires");
        const retour = el("div", "retour-quiz");
        retour.appendChild(el("p", "verdict " + (Math.abs(v - 23) <= 2 ? "juste" : "faux"), T("Il suffit de 23 personnes : {0} %.", fr(Number((100 * probaAnniversaire(23)).toFixed(1))))));
        retour.appendChild(paragraphe(T("Avec {0} personnes, la probabilité est de {1} %. Avec 57 personnes, elle dépasse 99 %.", v, fr(Number((100 * probaAnniversaire(Math.min(v, 366))).toFixed(1))))));
        retour.appendChild(messageGraphique(T("La courbe monte bien plus vite que l'intuition : une chance sur deux dès 23 personnes, presque la certitude à 57.")));
        retour.appendChild(courbeAnniversaires(v));
        retour.appendChild(paragraphe("L'intuition pense à « quelqu'un qui a le même anniversaire que moi » : pour cela, il faudrait 253 personnes. Mais n'importe quelle paire convient, et 23 personnes forment 253 paires.", "source"));
        const sansPaire = n => 1 - probaAnniversaire(n);
        const n = Math.min(v, 366);
        const pc = x => fr(Number((100 * x).toFixed(1))) + PC;
        retour.appendChild(calculEnDetail([
          "On calcule d'abord la probabilité que tous les anniversaires soient différents : la deuxième personne doit éviter 1 date, la troisième 2 dates, et ainsi de suite.",
          "= P(tous différents) = 365/365 × 364/365 × 363/365 × … × (365 − n + 1)/365",
          "La probabilité d'au moins un anniversaire commun en est le complément : 1 − P(tous différents).",
          T("= Avec {0} personnes : 1 − {1} = {2}", n, fr(Number(sansPaire(n).toFixed(3))), pc(probaAnniversaire(n))),
          T("= Avec 22 personnes : 1 − {0} = {1} ; avec 23 : 1 − {2} = {3}", fr(Number(sansPaire(22).toFixed(3))), pc(probaAnniversaire(22)), fr(Number(sansPaire(23).toFixed(3))), pc(probaAnniversaire(23))),
          "23 est donc le plus petit groupe où la probabilité dépasse une chance sur deux. Chaque facteur est proche de 1, mais il y en a autant que de personnes, et 23 personnes forment 23 × 22 / 2 = 253 paires.",
          "On suppose les 365 jours équiprobables et l'on ignore le 29 février ; les naissances réelles, un peu inégales selon les jours, rendent les coïncidences très légèrement plus probables."
        ]));
        zone.appendChild(retour);
        zone.appendChild(simulationAnniversaires());
        // Pour aller plus loin : seuils calculés ici, jamais écrits à la main
        const moi = seuilAnniversaire(n => 1 - Math.pow(364 / 365, n));
        const unJour = seuilAnniversaire(n => probaAnniversaireProche(n, 1));
        const loin = el("div", "section");
        loin.append(el("h3", null, "Pour aller plus loin"),
          paragraphe(T("Même anniversaire que vous : chaque autre personne a une chance sur 365 de le partager. Il faut {0} autres personnes pour dépasser une chance sur deux, puisque 1 − (364/365)ⁿ ne passe 50 % qu'à n = {0}.", fr(moi))),
          paragraphe(T("Anniversaires à un jour près (le même jour ou deux jours voisins) : il suffit de {0} personnes pour que la probabilité dépasse une chance sur deux ({1} %), contre {2} % avec {3}.", unJour, fr(Number((100 * probaAnniversaireProche(unJour, 1)).toFixed(1))), fr(Number((100 * probaAnniversaireProche(unJour - 1, 1)).toFixed(1))), unJour - 1)),
          paragraphe("Calcul : on compte les façons de placer n anniversaires sur une année circulaire de 365 jours, deux à deux séparés d'au moins deux jours, puis on prend le complément.", "source"));
        zone.appendChild(loin);
        ajouterExplication(zone, "Ce que montre cet atelier", [
          "Les coïncidences sont bien plus fréquentes qu'on ne le croit, parce que le nombre de façons de coïncider croît très vite : c'est la combinatoire qui surprend, pas le hasard.",
          "Le même raisonnement explique pourquoi des événements « incroyables » arrivent régulièrement à quelqu'un quelque part : avec assez de personnes et d'occasions, l'improbable devient presque certain. Ce problème est souvent attribué au mathématicien Richard von Mises (1939)."
        ], [["#biais/apophenie", "Apophénie"], ["#sophismes/tireur-elite", "Sophisme du tireur d'élite"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "anniversaires").lancer(zone), "Recommencer");
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "citations",
    section: "philosopher",
    picto: "citation",
    couleur: "#7a5c2e",
    duree: "3 min",
    titre: "Qui l'a vraiment dit ?",
    resume: T("Voltaire, Einstein, Gandhi, Machiavel… Huit citations célèbres par partie : authentiques, empruntées, déformées ou inventées ? {0} citations vérifiées.", CITATIONS.length),
    lancer(zone) {
      const statuts = [["authentique", "Authentique : la formule est de lui"], ["empruntee", "Empruntée : il reprenait une formule plus ancienne"], ["deformee", "Déformée : l'original est différent"], ["apocryphe", "Inventée ou mal attribuée"]];
      const verdicts = { authentique: "Authentique.", empruntee: "Empruntée.", deformee: "Déformée.", apocryphe: "Inventée ou mal attribuée." };
      // Statuts répartis dans la partie (3 authentiques, 3 inventées, 1 déformée, 1 empruntée, dans un ordre tiré) : tirées
      // au hasard, près de la moitié étaient authentiques, et répondre toujours « Authentique » donnait 48 % (audit des
      // motifs, n° 11). Aucune réponse fixe ne dépasse plus 3 sur 8 ; à défaut de citation du statut prévu, une autre
      const plan = melanger(["authentique", "authentique", "authentique", "apocryphe", "apocryphe", "apocryphe", "deformee", "empruntee"]);
      deroulerNiveaux(zone, {
        id: "citations", n: 8, libelle: "Citation", relancer: () => EXPERIENCES.find(e => e.id === "citations").lancer(zone),
        tirer: (niveau, i) => tirerSelonNiveau("citations", CITATIONS.filter(c => c.statut === plan[i % plan.length]), 1, niveau)[0] || tirerSelonNiveau("citations", CITATIONS, 1, niveau)[0]
      }, (c, zone, fini) => {
        zone.appendChild(el("blockquote", "citation", "« " + c.texte + " »"));
        zone.appendChild(el("p", "auteur-citation", T("— attribuée à {0}", T(c.auteur))));
        zone.appendChild(el("p", "consigne", "Cette citation est-elle…"));
        const boutons = statuts.map(([statut, libelle], k) => {
          const b = boutonChoix(libelle, k);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            const bon = statuts.findIndex(([st]) => st === c.statut);
            boutons[bon].classList.add("juste");
            if (k !== bon) b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict " + (k === bon ? "juste" : "faux"), (k === bon ? T("Juste : ") : T("Non : ")) + minuscule1(T(verdicts[c.statut]))));
            retour.appendChild(paragraphe(c.explication));
            zone.appendChild(retour);
            fini(k === bon, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        const bonnes = resultats.filter(Boolean).length;
        afficherScore(zone, "citations", bonnes, resultats.length);
        ajouterExplication(zone, "Pourquoi tant de fausses citations ?", [
          "Une phrase circule d'autant mieux qu'elle est signée d'un grand nom : on prête à Einstein, Gandhi, Churchill, Voltaire ou Twain des centaines de mots qu'ils n'ont jamais prononcés. C'est l'argument d'autorité à l'état pur : la signature fait la valeur de la phrase.",
          "Les citations authentiques, elles, sont souvent coupées de leur contexte, ce qui en change le sens.",
          "Avant de citer : chercher l'œuvre, la date et le contexte ; se méfier des phrases trop bien tournées et des auteurs « aimants » ; consulter des sites spécialisés comme Wikiquote ou Quote Investigator, qui recherchent la première trace écrite."
        ], [["#sophismes/autorite", "Argument d'autorité"], ["#sophismes/hors-contexte", "Citation hors contexte"], ["#biais/faux-souvenirs", "Faux souvenirs"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "citations").lancer(zone), "Huit autres citations");
      });
    }
  },

  // ---------------------------------------------------------------
  {
    id: "pensee",
    section: "philosopher",
    picto: "pensee",
    couleur: "#44546a",
    duree: "5 min",
    titre: "Expériences de pensée",
    resume: "Le poulet de Russell, le navire de Thésée, la chambre chinoise… Quatre énigmes philosophiques par partie : votre réponse, puis celles des philosophes.",
    lancer(zone) {
      derouler(zone, tirerNouveaux("pensee", EXPERIENCES_PENSEE, 4), (x, zone, fini) => {
        zone.appendChild(el("p", "consigne", x.titre));
        zone.appendChild(el("p", "auteur-pensee", x.auteur));
        zone.appendChild(el("p", "cas", x.texte));
        zone.appendChild(el("p", "question-pensee", x.question));
        const boutons = x.options.map((texte, k) => {
          const b = boutonChoix(texte, k);
          b.addEventListener("click", () => {
            boutons.forEach(y => { y.disabled = true; });
            b.classList.add("choisi");
            const reponses = lire("reponsesPensee", {});
            reponses[x.id] = k;
            ecrire("reponsesPensee", reponses);
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict", T("Votre réponse : « {0} ».", T(texte))));
            retour.appendChild(paragraphe(x.discussion));
            retour.appendChild(paragraphe(x.critique, "encadre"));
            const l = el("div", "voir-aussi");
            l.style.marginTop = "10px";
            x.liens.forEach(([a, t]) => l.appendChild(lienVers(a, t)));
            retour.appendChild(l);
            zone.appendChild(retour);
            fini(true, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, () => {
        noterPartie("pensee");
        const vues = Object.keys(lire("reponsesPensee", {})).length;
        zone.appendChild(el("p", "consigne", "Fin de la série"));
        zone.appendChild(paragraphe(T(vues > 1 ? "Vous avez réfléchi à {0} expériences de pensée sur {1}." : "Vous avez réfléchi à {0} expérience de pensée sur {1}.", vues, EXPERIENCES_PENSEE.length)));
        ajouterExplication(zone, "À quoi servent les expériences de pensée ?", [
          "Elles isolent une question en imaginant une situation simple, souvent irréalisable, où un seul facteur varie. Galilée, Einstein ou Darwin s'en sont servis autant que les philosophes.",
          "Elles ont leurs limites : nos intuitions sur des cas extrêmes et inhabituels peuvent être peu fiables, et changer avec la formulation. Les philosophes discutent donc aussi de la valeur de ces intuitions.",
          "Le guide présente quelques outils de la philosophie utiles au quotidien : rasoir d'Ockham, charge de la preuve, réfutabilité."
        ], [["#guide/philosophie", "Outils philosophiques (guide)"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "pensee").lancer(zone), "Quatre autres expériences");
      }, "Expérience");
    }
  }
];

// ===================== Outils des expériences =====================

// Corrige une réponse au test de réflexion : « juste », « intuitive » ou « fausse »
function corrigerCRT(q, saisie) {
  const texte = normaliser(String(saisie).trim());
  if (q.texteLibre) {
    if (texte.includes(q.juste)) return "juste";
    if (texte.includes(q.intuitive)) return "intuitive";
    return "fausse";
  }
  let v = lireNombre(saisie);
  if (isNaN(v) && q.mots) {
    const trouve = Object.entries(q.mots).find(([, mots]) => mots.some(m => texte.split(/[^a-z0-9]+/).includes(m)));
    if (trouve) v = Number(trouve[0]);
  }
  if (q.euros && v > 0 && v < 1) v = Math.round(v * 100);   // réponse donnée en euros
  if (v === q.juste) return "juste";
  if (v === q.intuitive) return "intuitive";
  return "fausse";
}

// Simulation d'une année dans les deux maternités
function simulationMaternites() {
  const bloc = el("div", "simulation");
  const bouton = el("button", "bouton secondaire", "Simuler une année");
  const sortie = el("div");
  bouton.addEventListener("click", () => {
    const jours = n => {
      let compte = 0;
      for (let j = 0; j < 365; j++) {
        let garcons = 0;
        for (let k = 0; k < n; k++) if (Math.random() < 0.5) garcons++;
        if (garcons > 0.6 * n) compte++;
      }
      return compte;
    };
    const grande = jours(45), petite = jours(15);
    sortie.replaceChildren();
    barresComparees(sortie, [
      { nom: "Petite maternité (15 naissances par jour)", valeur: petite, texte: petite + " jours", forte: true },
      { nom: "Grande maternité (45 naissances par jour)", valeur: grande, texte: grande + " jours" }
    ]);
    bouton.textContent = "Simuler une autre année";
  });
  bloc.append(bouton, sortie);
  return bloc;
}

// Scénario de dépistage tiré au hasard, dans un contexte varié (chiffres fictifs)
function scenarioAuHasard() {
  const contextes = [
    { texte: (p, s, f) => T("Une maladie fictive touche {0} des personnes testées. Le test est positif chez {1} des malades, et à tort chez {2} des personnes en bonne santé. Une personne est testée positive.", p, s, f),
      question: "Quelle est la probabilité qu'elle soit malade ?", noms: ["malades", "bien portants"], courts: ["malades", "bien portants"], prevalences: [0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2] },
    { texte: (p, s, f) => T("Un logiciel de reconnaissance faciale surveille une gare. Parmi les voyageurs, {0} sont des personnes recherchées. Il donne l'alerte pour {1} des personnes recherchées, et par erreur pour {2} des autres voyageurs. Une alerte se déclenche.", p, s, f),
      question: "Quelle est la probabilité que la personne soit vraiment recherchée ?", noms: ["personnes recherchées", "autres voyageurs"], courts: ["recherchées", "autres voyageurs"], prevalences: [0.0005, 0.001, 0.002] },
    { texte: (p, s, f) => T("Dans une messagerie, {0} des courriels reçus sont des spams. Le filtre repère {1} des spams, et classe à tort {2} des courriels légitimes comme spams. Un courriel est classé comme spam.", p, s, f),
      question: "Quelle est la probabilité que ce soit vraiment un spam ?", noms: ["spams", "courriels légitimes"], courts: ["spams", "légitimes"], prevalences: [0.3, 0.5, 0.6] },
    { texte: (p, s, f) => T("Dans une banque, {0} des paiements par carte sont frauduleux. Le système d'alerte signale {1} des fraudes, et à tort {2} des paiements honnêtes. Un paiement est signalé.", p, s, f),
      question: "Quelle est la probabilité qu'il soit frauduleux ?", noms: ["paiements frauduleux", "paiements honnêtes"], courts: ["fraudes", "honnêtes"], prevalences: [0.001, 0.002, 0.005] }
  ];
  const c = melanger(contextes)[0];
  const prevalence = melanger(c.prevalences)[0];
  const sensibilite = melanger([0.8, 0.9, 0.95, 0.99])[0];
  const fauxPositifs = melanger([0.01, 0.02, 0.05, 0.1])[0];
  const population = prevalence >= 0.01 ? 10000 : prevalence >= 0.001 ? 100000 : 1000000;
  const pct = x => fr(Number((100 * x).toFixed(2))) + PC;
  return { contexte: c.texte(pct(prevalence), pct(sensibilite), pct(fauxPositifs)) + " " + T("(Chiffres fictifs.)"), question: c.question, prevalence, sensibilite, fauxPositifs, population, noms: c.noms, courts: c.courts };
}

function comptesDepistage(s) {
  const malades = Math.round(s.population * s.prevalence);
  const sains = s.population - malades;
  return { malades, sains, vraisPositifs: Math.round(malades * s.sensibilite), fauxPositifs: Math.round(sains * s.fauxPositifs) };
}

// Arbre de fréquences naturelles : population → concernés / non concernés → positifs
function arbreFrequences(s, c) {
  const g = svg("svg", { viewBox: "0 0 320 168", class: "arbre", role: "img", "aria-label": "Arbre de fréquences" });
  const boite = (x, y, texte, sous, classe) => {
    g.appendChild(svg("rect", { x: x - 52, y: y - 17, width: 104, height: 34, rx: 3, class: "arbre-boite " + (classe || "") }));
    g.appendChild(texteSvg(x, y - 2, texte, { class: "sch-texte sch-gras", "text-anchor": "middle" }));
    g.appendChild(texteSvg(x, y + 11, sous, { class: "sch-petit", "text-anchor": "middle" }));
  };
  const lien = (x1, y1, x2, y2) => g.appendChild(svg("line", { x1, y1: y1 + 17, x2, y2: y2 - 17, class: "sch-trait" }));
  lien(160, 20, 88, 84);
  lien(160, 20, 232, 84);
  lien(88, 84, 88, 148);
  lien(232, 84, 232, 148);
  boite(160, 20, fr(s.population), "personnes");
  boite(88, 84, fr(c.malades), s.courts[0]);
  boite(232, 84, fr(c.sains), s.courts[1]);
  boite(88, 148, fr(c.vraisPositifs), "positifs (vrais)", "arbre-vrai");
  boite(232, 148, fr(c.fauxPositifs), "positifs (faux)", "arbre-faux");
  // Proportion des vrais positifs parmi tous les positifs, en barre
  const bloc = el("div", "arbre-bloc");
  bloc.appendChild(g);
  const total = c.vraisPositifs + c.fauxPositifs;
  const barre = el("div", "barre-positifs");
  const vrais = el("span", "vrais");
  vrais.style.width = Math.max(0.8, 100 * c.vraisPositifs / total) + "%";
  barre.append(vrais, el("span", "faux"));
  bloc.appendChild(barre);
  bloc.appendChild(legende([["var(--rouge)", "vrais positifs"], ["var(--orange)", "fausses alertes"]]));
  return bloc;
}

// Probabilité qu'au moins deux personnes sur n partagent leur anniversaire (365 jours équiprobables)
// Probabilité qu'au moins deux des n personnes aient des anniversaires à moins de d + 1 jours l'un de l'autre
// (le même jour si d = 0 ; le même jour ou des jours voisins si d = 1), sur une année circulaire de N jours.
// Placements bien espacés sur un cercle : P(aucun) = (N − n·d − 1)! / ((N − n·(d + 1))! × N^(n − 1)).
function probaAnniversaireProche(n, d, N = 365) {
  if (n * (d + 1) > N) return 1;
  let p = 1;
  for (let j = N - n * (d + 1) + 1; j <= N - n * d - 1; j++) p *= j / N;
  return 1 - p;
}

// Plus petit nombre de personnes qui fait dépasser une chance sur deux
function seuilAnniversaire(proba) {
  let n = 1;
  while (proba(n) <= 0.5) n++;
  return n;
}

function probaAnniversaire(n) {
  let p = 1;
  for (let k = 0; k < n; k++) p *= (365 - k) / 365;
  return 1 - p;
}

function courbeAnniversaires(estimation) {
  const s = svg("svg", { viewBox: "0 0 320 200", class: "graphe", role: "img", "aria-label": "Probabilité d'un anniversaire commun selon la taille du groupe" });
  const x = n => 40 + 260 * n / 80, y = p => 170 - 150 * p;
  s.appendChild(svg("rect", { x: 40, y: 20, width: 260, height: 150, class: "graphe-fond" }));
  [0, 0.5, 1].forEach(p => {
    s.appendChild(svg("line", { x1: 40, y1: y(p), x2: 300, y2: y(p), class: "graphe-grille" }));
    s.appendChild(texteSvg(34, y(p) + 3.5, Math.round(100 * p) + PC, { class: "graphe-texte", "text-anchor": "end" }));
  });
  [0, 20, 40, 60, 80].forEach(n => s.appendChild(texteSvg(x(n), 186, String(n), { class: "graphe-texte", "text-anchor": "middle" })));
  const pts = [];
  for (let n = 0; n <= 80; n++) pts.push(x(n) + "," + y(probaAnniversaire(n)));
  s.appendChild(svg("polyline", { points: pts.join(" "), class: "courbe" }));
  s.appendChild(svg("line", { x1: x(23), y1: y(0), x2: x(23), y2: y(probaAnniversaire(23)), class: "graphe-diagonale" }));
  s.appendChild(svg("circle", { cx: x(23), cy: y(probaAnniversaire(23)), r: 5, class: "graphe-point" }));
  s.appendChild(texteSvg(x(23) + 8, y(probaAnniversaire(23)) + 14, "23", { class: "sch-texte sch-gras" }));
  if (estimation > 0 && estimation <= 80 && estimation !== 23) {
    s.appendChild(svg("circle", { cx: x(estimation), cy: y(probaAnniversaire(estimation)), r: 5, class: "graphe-point-partie" }));
    // En haut à gauche du point : la courbe, croissante, passe à sa droite et en dessous à sa gauche
    s.appendChild(texteSvg(x(estimation) - 7, y(probaAnniversaire(estimation)) - 7, "vous", { class: "sch-petit sch-gras", "text-anchor": "end" }));
  }
  return s;
}

// Simulation : un groupe de n personnes, avec leurs anniversaires sur une année
function simulationAnniversaires() {
  const bloc = el("div", "simulation");
  bloc.appendChild(el("p", "consigne", "Simulation"));
  const reglage = el("div", "ligne");
  const curseur = el("input", "curseur");
  curseur.type = "range";
  curseur.min = 5;
  curseur.max = 70;
  curseur.value = 23;
  curseur.setAttribute("aria-label", "Taille du groupe");
  const libelle = el("span", "source");
  reglage.append(curseur, libelle);
  const bouton = el("button", "bouton secondaire", "Former un groupe au hasard");
  const annee = el("div", "annee-anniversaires");
  const sortie = paragraphe("");
  const bilan = paragraphe("", "source");
  let groupes = 0, coincidences = 0;
  // Au-delà de 60 personnes, l'arrondi donnerait « 100 % » : une certitude que la probabilité n'atteint jamais
  const pourcentAnniv = n => { const p = 100 * probaAnniversaire(n); return Math.round(p) < 100 ? Math.round(p) : "> " + fr(99.9); };
  const majLibelle = () => { libelle.textContent = typo(T("{0} personnes (probabilité théorique : {1} %)", curseur.value, pourcentAnniv(Number(curseur.value)))); };
  curseur.addEventListener("input", () => { majLibelle(); groupes = 0; coincidences = 0; bilan.textContent = ""; });
  majLibelle();
  bouton.addEventListener("click", () => {
    const n = Number(curseur.value);
    const jours = Array.from({ length: n }, () => Math.floor(Math.random() * 365));
    const compte = {};
    jours.forEach(j => { compte[j] = (compte[j] || 0) + 1; });
    annee.replaceChildren();
    for (let j = 0; j < 365; j++) {
      const c = el("span", compte[j] > 1 ? "double" : compte[j] ? "simple" : null);
      annee.appendChild(c);
    }
    const communs = Object.values(compte).filter(c => c > 1).length;
    groupes++;
    if (communs) coincidences++;
    sortie.textContent = typo(communs ? T("Anniversaire commun : {0} (en rouge).", pluriel(communs, "date partagée", "dates partagées")) : T("Aucun anniversaire commun dans ce groupe."));
    bilan.textContent = typo(T("Groupes formés : {0} ; avec au moins un anniversaire commun : {1} ({2} %).", groupes, coincidences, Math.round(100 * coincidences / groupes)));
  });
  bloc.append(reglage, bouton, annee, sortie, bilan);
  return bloc;
}

// ===================== Affichage =====================

// Affiche l'expérience demandée (#tests/crt…)
function afficherExperiences(conteneur, id) {
  const exp = EXPERIENCES.find(e => e.id === id);
  const faites = lire("experiencesFaites", []);
  if (!faites.includes(exp.id)) ecrire("experiencesFaites", [...faites, exp.id]);
  ouvrirAtelier(conteneur, exp);
}
