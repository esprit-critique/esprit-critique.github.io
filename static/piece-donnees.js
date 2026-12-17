// piece-donnees.js : données de « La pièce du jour » (lot P1, moteur ; rien n'est affiché tant que PIECE_VISIBLE est faux).
// Mondes (univers fictifs, sans aucun nom propre réel), formats (genres de documents et leurs zones), procédés (façons de
// tromper, avec leurs seuils) et leurres. Le moteur est dans piece.js ; le catalogue complet et ses décisions sont dans
// tests/piece-a-relire.md et tests/piece-journal.md.

// Relecture des textes par le propriétaire (sur le modèle de RELECTURE_GT) : tant qu'elle n'est pas déclarée, rien n'est publié
// Déclarée par le propriétaire le 1er décembre 2026, après lecture de tests/piece-a-relire.md
const RELECTURE_PIECE = { relu: true, date: "2026-12-07" };

// ===================== Mondes =====================
// Chaque monde fournit des groupes nominaux complets (articles et élisions compris) : les gabarits de piece.js les
// assemblent sans accorder. Un champ absent rend incompatibles les procédés qui en ont besoin (PIECE_PROCEDES.requiert).
// ordre : bornes de la valeur de départ de la série annuelle ; baisseVoulue : une baisse de la mesure est un succès ; collectivite : le monde peut produire un bulletin municipal.
// Procédés de la pré-réfutation (tests/propositions-pre-refutation.md) : discredit, trait prêté à ceux qui publient les chiffres
// (attaque-source) ; compteOfficiel, seul compte de la collectivité, que le bulletin donne (faux-compte) ; bouc, problème,
// groupe accusé et cause principale (bouc-emissaire) ; cachee, dessein prêté sans preuve et raison connue (intention-cachee).
// Ni crime, ni délit, ni groupe défini par une origine, un âge ou un métier (brief, D3).
const PIECE_MONDES = [
  { id: "bus", couleur: "#2b7bb9", rubrique: "Transports", collectivite: true,
    sujet: "la ligne 7", mesure: "la fréquentation de la ligne 7", unite: "voyageurs par jour", ordre: [1800, 3200],
    intervention: "la gratuité", acteur: "la mairie", acteurDe: "de la mairie", population: "les habitants",
    autreChangement: "des bus toutes les dix minutes au lieu de vingt",
    taux: "la part des déplacements faits en bus", debutant: ["les réservations du bus de nuit", "réservations"],
    expert: ["une spécialiste des transports urbains", "un chef cuisinier"],
    dilemme: ["la gratuité", "un centre-ville asphyxié", "un tarif réduit pour les jeunes"],
    peur: "le centre-ville finira paralysé", sondage: "Êtes-vous favorable à la gratuité de la ligne 7 ?",
    discredit: "de gens qui ne prennent jamais le bus", compteOfficiel: "Mairie_Infos",
    bouc: { probleme: "les retards de la ligne 7", groupe: ["des cars de tourisme garés aux arrêts", "aux cars de tourisme garés aux arrêts"], cause: ["des travaux du pont", "aux travaux du pont"] } },
  { id: "radar", baisseVoulue: true, couleur: "#c0601b", rubrique: "Vie locale", collectivite: true,
    sujet: "l'entrée du village", mesure: "le nombre de conducteurs en excès de vitesse à l'entrée du village", unite: "conducteurs par jour", ordre: [40, 90],
    intervention: "le radar pédagogique", acteur: "la commune", acteurDe: "de la commune", population: "les habitants",
    autreChangement: "un nouveau ralentisseur", taux: "la part des conducteurs en excès de vitesse",
    expert: ["un spécialiste de la sécurité routière", "une championne de natation"],
    dilemme: ["le radar", "des accidents à répétition", "un ralentisseur"],
    peur: "un drame finira par arriver", sondage: "Le radar pédagogique vous paraît-il utile ?",
    discredit: "de gens qui ne passent jamais par cette route", compteOfficiel: "Commune_Infos" },
  { id: "revision", couleur: "#2f6db5", rubrique: "Éducation",
    sujet: "l'application de révision", mesure: "le nombre de lycéens inscrits sur l'application de révision", unite: "inscrits", ordre: [800, 2500],
    intervention: "le nouveau mode quiz", acteur: "l'éditeur de l'application", acteurDe: "de l'éditeur de l'application", population: "les lycéens",
    autreChangement: "une réforme du baccalauréat", taux: "la part des lycéens qui révisent en ligne",
    debutant: ["les inscriptions au mode hors ligne", "inscriptions"],
    risque: ["d'échouer à l'examen", "les utilisateurs de l'application"],
    etude: { participants: "lycéens", pratique: "réviser avec l'application chaque jour", resultat: "la note en mathématiques", unite: "points sur 20", base: [9, 12], financeur: "l'éditeur de l'application" , elargi: "tous les élèves, de l'école primaire à l'université"},
    produit: { nom: "l'abonnement annuel", prix: [30, 60], clients: "lycéens" },
    expert: ["une professeure de mathématiques", "un footballeur"],
    dilemme: ["réviser avec l'application", "rater son année", "travailler avec un camarade"],
    peur: "vous risquez de tout perdre le jour de l'examen", sondage: "L'application vous aide-t-elle à réviser ?",
    discredit: "de gens qui n'ont pas mis les pieds dans un lycée depuis vingt ans" },
  { id: "infusion", couleur: "#1f8a70", rubrique: "Consommation", naturel: true,
    sujet: "l'infusion du soir", mesure: "les ventes de l'infusion du soir", unite: "boîtes par mois", ordre: [3000, 8000],
    intervention: "la nouvelle recette", acteur: "le fabricant", acteurDe: "du fabricant", population: "les clients",
    autreChangement: "une campagne de publicité à la radio", taux: "la part des clients qui rachètent une boîte",
    debutant: ["les abonnements à la livraison mensuelle", "abonnements"],
    risque: ["de se réveiller plusieurs fois par nuit", "les buveurs d'infusion"],
    etude: { participants: "adultes", pratique: "boire l'infusion chaque soir", resultat: "la durée de sommeil déclarée", unite: "heures", base: [6, 7], financeur: "le fabricant de l'infusion" , elargi: "tout le monde, enfants compris"},
    produit: { nom: "la boîte de cinquante sachets", prix: [6, 16], clients: "clients" },
    expert: ["un chercheur spécialiste du sommeil", "un acteur de cinéma"],
    dilemme: ["l'infusion du soir", "des nuits blanches", "se coucher à heure fixe"],
    peur: "votre fatigue ne fera que s'aggraver", sondage: "Recommanderiez-vous l'infusion du soir ?",
    discredit: "de gens qui n'ont jamais eu d'insomnie" },
  { id: "course", couleur: "#a77a12", rubrique: "Sport",
    sujet: "le club de course", mesure: "le nombre d'adhérents du club de course", unite: "adhérents", ordre: [150, 400],
    intervention: "l'entraînement du samedi", acteur: "le club", acteurDe: "du club", population: "les adhérents",
    autreChangement: "l'ouverture d'une nouvelle piste", taux: "la part des adhérents qui terminent un semi-marathon",
    distribution: ["la distance courue chaque semaine", "km", "un adhérent type"],
    risque: ["de se blesser dans l'année", "les adhérents"],
    etude: { participants: "coureurs", pratique: "suivre le programme du club", resultat: "le temps au 10 km", unite: "minutes", base: [50, 60], financeur: "la marque de chaussures du club", baisseEstMieux: true , elargi: "tous les sportifs, quel que soit leur sport"},
    produit: { nom: "l'adhésion annuelle", prix: [60, 150], clients: "adhérents" },
    expert: ["une entraîneuse d'athlétisme", "un pianiste"],
    dilemme: ["rejoindre le club", "rester sur son canapé", "courir avec des amis"],
    peur: "votre forme va décliner", sondage: "Êtes-vous satisfait de l'entraînement du samedi ?",
    discredit: "de gens qui n'ont jamais couru un marathon",
    bouc: { probleme: "l'attente aux vestiaires du club", groupe: ["des coureurs du groupe du samedi", "aux coureurs du groupe du samedi"], cause: ["de la fermeture d'une douche sur deux", "à la fermeture d'une douche sur deux"] },
    cachee: ["écarter en douce les débutants", "la piste est réservée aux scolaires en semaine"] },
  { id: "rue", couleur: "#c23b5a", rubrique: "Vie locale", collectivite: true,
    sujet: "la rue piétonne", mesure: "le chiffre d'affaires des commerces de la rue", unite: "milliers d'euros par mois", ordre: [300, 600],
    intervention: "la piétonnisation", acteur: "la mairie", acteurDe: "de la mairie", population: "les riverains",
    autreChangement: "l'ouverture d'un grand parking", taux: "la part des passants qui font un achat",
    distribution: ["le chiffre d'affaires mensuel des commerces", "milliers d'euros", "un commerce type"],
    expert: ["une urbaniste", "un astronaute"],
    dilemme: ["la piétonnisation", "la mort du commerce", "une circulation réservée aux livraisons"],
    peur: "les commerces fermeront les uns après les autres", sondage: "Êtes-vous favorable à la piétonnisation de la rue ?",
    discredit: "de gens qui n'ont jamais tenu un commerce", compteOfficiel: "Mairie_Infos",
    bouc: { probleme: "les embouteillages autour de la rue piétonne", groupe: ["des camionnettes de livraison", "aux camionnettes de livraison"], cause: ["des travaux de voirie", "aux travaux de voirie"] } },
  { id: "cantine", baisseVoulue: true, couleur: "#2a8a5c", rubrique: "Éducation", collectivite: true, naturel: true,
    sujet: "la cantine du collège", mesure: "le gaspillage à la cantine du collège", unite: "kilos par semaine", ordre: [80, 200],
    intervention: "le nouveau menu", acteur: "le collège", acteurDe: "du collège", population: "les élèves",
    autreChangement: "des assiettes plus petites", taux: "la part des plateaux terminés",
    debutant: ["les inscriptions à l'atelier cuisine", "inscriptions"],
    expert: ["une diététicienne", "un champion d'échecs"],
    dilemme: ["le nouveau menu", "des poubelles pleines", "des portions servies à la demande"],
    peur: "la cantine deviendra une décharge", sondage: "Le nouveau menu vous plaît-il ?",
    discredit: "de gens qui ne mangent jamais à la cantine", compteOfficiel: "College_Infos",
    cachee: ["faire des économies sur le dos des élèves", "il a été choisi par les élèves eux-mêmes, lors d'un vote"] },
  { id: "electricite", couleur: "#5b5bb5", rubrique: "Consommation",
    sujet: "le fournisseur d'électricité", mesure: "le nombre d'abonnés du fournisseur d'électricité", unite: "abonnés", ordre: [5000, 12000],
    intervention: "l'offre heures creuses", acteur: "le fournisseur", acteurDe: "du fournisseur", population: "les abonnés",
    autreChangement: "une hausse générale des tarifs", taux: "la part des abonnés satisfaits",
    debutant: ["les abonnés à l'offre verte", "abonnés"],
    distribution: ["la facture mensuelle", "euros", "un foyer type"],
    produit: { nom: "l'abonnement mensuel", prix: [12, 30], clients: "abonnés" },
    expert: ["un ingénieur en énergie", "une chanteuse"],
    dilemme: ["l'offre heures creuses", "des factures qui s'envolent", "réduire sa consommation"],
    peur: "vos factures vont exploser", sondage: "Êtes-vous satisfait de l'offre heures creuses ?",
    discredit: "de gens qui ne savent même pas lire une facture" },
  // Mondes 7, 8, 10 et 12 du vivier (tests/piece-a-relire.md), ajoutés le 2 décembre 2026. depuis : premier jour où
  // ils entrent dans la rotation (pieceMondesDu, piece.js) ; les pièces des jours précédents, déjà jouées, ne changent pas.
  { id: "covoiturage", couleur: "#0e7c86", rubrique: "Numérique", depuis: 20790,
    sujet: "l'application de covoiturage", mesure: "le nombre de téléchargements de l'application de covoiturage", unite: "téléchargements par mois", ordre: [4000, 9000],
    intervention: "la nouvelle version", acteur: "la jeune entreprise", acteurDe: "de la jeune entreprise", population: "les utilisateurs",
    autreChangement: "des trajets gratuits pour les étudiants", taux: "la part des trajets partagés",
    debutant: ["les inscriptions au covoiturage domicile-travail", "inscriptions"],
    distribution: ["la distance parcourue chaque mois", "km", "un utilisateur type"],
    produit: { nom: "l'abonnement premium", prix: [3, 9], clients: "utilisateurs" },
    expert: ["une spécialiste de la mobilité", "un chef d'orchestre"],
    dilemme: ["le covoiturage", "des embouteillages sans fin", "le train"],
    peur: "vos trajets vous coûteront une fortune", sondage: "Recommanderiez-vous l'application de covoiturage ?",
    discredit: "de gens qui n'ont jamais partagé une voiture" },
  { id: "lycee", couleur: "#44546a", rubrique: "Éducation", collectivite: true, depuis: 20790,
    sujet: "le lycée", mesure: "le nombre de candidats à l'entrée du lycée", unite: "candidats", ordre: [300, 700],
    intervention: "la section internationale", acteur: "le lycée", acteurDe: "du lycée", population: "les familles",
    autreChangement: "un nouveau bus scolaire", taux: "la part des élèves admis dans leur premier vœu",
    debutant: ["les inscriptions au club de robotique", "inscriptions"],
    etude: { participants: "lycéens", pratique: "suivre le tutorat du soir", resultat: "la moyenne générale", unite: "points sur 20", base: [10, 12], financeur: "l'entreprise de soutien scolaire qui assure le tutorat" , elargi: "tous les élèves, de l'école primaire à l'université"},
    expert: ["un conseiller d'orientation", "une pâtissière"],
    dilemme: ["la section internationale", "un lycée déserté", "de nouvelles options"],
    peur: "le lycée perdra ses meilleurs élèves", sondage: "Êtes-vous favorable à la section internationale ?",
    discredit: "de gens qui n'ont jamais enseigné", compteOfficiel: "Lycee_Infos" },
  { id: "mediatheque", couleur: "#9a4f9e", rubrique: "Culture", collectivite: true, depuis: 20790,
    sujet: "la médiathèque", mesure: "le nombre de prêts de la médiathèque", unite: "prêts par mois", ordre: [2000, 5000],
    intervention: "l'ouverture le dimanche", acteur: "la médiathèque", acteurDe: "de la médiathèque", population: "les habitants",
    autreChangement: "un rayon de bandes dessinées", taux: "la part des habitants inscrits à la médiathèque",
    debutant: ["les prêts de liseuses", "prêts"],
    expert: ["une bibliothécaire", "un joueur de rugby"],
    dilemme: ["l'ouverture le dimanche", "une médiathèque vide", "des horaires élargis en soirée"],
    peur: "la lecture disparaîtra du quartier", sondage: "Êtes-vous favorable à l'ouverture de la médiathèque le dimanche ?",
    discredit: "de gens qui n'ouvrent jamais un livre", compteOfficiel: "Mediatheque_Infos",
    cachee: ["vider les librairies du quartier", "c'est le jour que les habitants avaient le plus demandé lors de la consultation"] },
  { id: "portique", baisseVoulue: true, couleur: "#c2412d", rubrique: "Commerce", depuis: 20790,
    sujet: "la librairie", mesure: "le nombre de livres volés à la librairie", unite: "livres par mois", ordre: [30, 80],
    intervention: "le nouveau portique antivol", acteur: "la librairie", acteurDe: "de la librairie", population: "les clients",
    autreChangement: "une caméra à l'entrée", taux: "la part des alertes du portique qui révèlent un vrai vol",
    risque: ["de vol dans l'année", "les librairies équipées"],
    produit: { nom: "le portique antivol", prix: [800, 2000], clients: "libraires" },
    expert: ["un spécialiste de la sécurité des commerces", "une violoniste"],
    dilemme: ["le portique antivol", "des rayons pillés", "plus de vendeurs en rayon"],
    peur: "les vols ne feront qu'augmenter", sondage: "Le nouveau portique antivol vous dérange-t-il ?",
    discredit: "de gens qui n'ont jamais tenu une librairie" }
];

// Pseudonymes du réseau fictif et prénoms des témoins (épicènes), listés dans tests/piece-a-relire.md
const PIECE_COMPTES = ["Ruelle_Verte", "Quai_Nord", "Petit_Pont", "Lanterne_42", "Moulin_Bleu", "Pavé_Mouillé"];
const PIECE_PRENOMS = ["Camille", "Sacha", "Alix", "Lou", "Noa", "Charlie", "Dominique", "Claude"];

// ===================== Formats =====================
// Zones touchables de chaque format, dans l'ordre de lecture ; niveau : premier niveau où le format paraît ;
// conclusion : la zone qui porte l'affirmation de la pièce (tolérée pour un piège qui la rend non établie ou contredite) ;
// cle : zones toujours gardées (elles portent les chiffres de la pièce, et « Chiffrer » s'y appuie) ; requiert : champ du monde indispensable.
const PIECE_FORMATS = {
  breve: { nom: "Brève", niveau: 1, conclusion: "titre", cle: ["chapo"],
    zones: ["titre", "chapo", "figure-axe", "figure-trace", "figure-legende", "phrase-contexte", "phrase-chiffre", "phrase-changement", "phrase-citation", "source"] },
  publicite: { nom: "Publicité", niveau: 1, conclusion: "slogan", cle: ["prix", "petites-lignes"], requiert: "produit",
    zones: ["slogan", "chiffre-cle", "caution", "temoignage", "prix", "petites-lignes", "source"] },
  sondage: { nom: "Sondage", niveau: 2, conclusion: "commentaire", cle: ["barres"],
    zones: ["question", "barres", "commentaire", "fiche-effectif", "fiche-dates", "fiche-recueil", "source"] },
  reseau: { nom: "Publication", niveau: 2, conclusion: "texte", cle: ["image-legende"],
    zones: ["compte", "texte", "image-chiffre", "image-legende", "partages", "reponse", "reponse-2", "reponse-3", "date"] },
  etude: { nom: "Communiqué d'étude", niveau: 3, conclusion: "conclusion", cle: ["methode-effectif"], requiert: "etude",
    zones: ["titre", "resultat", "methode-effectif", "methode-comparaison", "methode-recrutement", "methode-financeur", "tableau", "conclusion", "source"] },
  bulletin: { nom: "Bulletin municipal", niveau: 3, conclusion: "citation", cle: ["chiffres"], requiert: "collectivite",
    zones: ["bandeau", "bilan-avant", "bilan-apres", "chiffres", "citation", "phrase-changement", "phrase-option", "objectif-initial", "objectif-verdict", "source"] }
};

// ===================== Mentions exigées (brief, § 4.4) =====================
// Une pièce saine les porte toutes ; aux niveaux 4 et 5, une pièce piégée peut en omettre une (un « manque »), que le
// joueur signale par « Il manque quelque chose ». role : la zone qui la porte, par format. effet : sur le verdict, le
// même que celui du procédé voisin (source vague : source-absente ; financeur : conflit ; effectif trop petit :
// petit-echantillon ; donnée sans date : perime). La comparaison d'une étude n'en est pas une : sans elle, le verdict
// dépendrait de ce que le joueur suppose du protocole.
const PIECE_MENTIONS = {
  source: { nom: "La source des chiffres", effet: "non-etablie", formats: { breve: "source", bulletin: "source", sondage: "source", etude: "source" },
    pourquoi: "Sans source, rien ne permet de vérifier d'où viennent les chiffres." },
  financeur: { nom: "Le financeur de l'étude", effet: "aucun", formats: { etude: "methode-financeur" },
    pourquoi: "Savoir qui paie une étude ne la rend ni juste ni fausse, mais dit qui pourrait avoir intérêt à son résultat." },
  effectif: { nom: "Le nombre de personnes interrogées", effet: "non-etablie", formats: { sondage: "fiche-effectif" },
    pourquoi: "Sans l'effectif, impossible de savoir si l'écart dépasse le hasard de l'échantillon." },
  dates: { nom: "La date de l'enquête", effet: "non-etablie", formats: { sondage: "fiche-dates" },
    pourquoi: "Sans date, rien ne dit que l'opinion mesurée est encore celle d'aujourd'hui." }
};
const pieceMentionsFormat = format => Object.keys(PIECE_MENTIONS).filter(id => PIECE_MENTIONS[id].formats[format]);

// ===================== Niveaux (brief, § 4.7) =====================
// zones [min, max] ; pieges [min, max] ; saines : part de pièces sans piège sur 20 jours ; leurres [min, max] ;
// familles permises ; intensite ; choix : nombre de procédés proposés pour « Nommer », dont voisins ; chiffrer : mode ;
// manques [min, max] : mentions exigées omises sur une pièce piégée
const PIECE_NIVEAUX = {
  1: { zones: [4, 5], pieges: [1, 1], saines: 0, leurres: [0, 0], familles: ["G", "R"], intensite: "forte", choix: 3, voisins: 0, chiffrer: null, annonce: true },
  2: { zones: [5, 7], pieges: [1, 1], saines: 5, leurres: [1, 1], familles: ["G", "C", "R"], intensite: "forte", choix: 4, voisins: 0, chiffrer: null },
  3: { zones: [7, 9], pieges: [1, 2], saines: 4, leurres: [2, 2], familles: ["G", "C", "M", "R", "S"], intensite: "moyenne", choix: 5, voisins: 1, chiffrer: "choix" },
  4: { zones: [9, 12], pieges: [1, 3], saines: 3, leurres: [2, 3], familles: ["G", "C", "M", "R", "S"], intensite: "faible", choix: 6, voisins: 2, chiffrer: "libre", manques: [0, 1] },
  // Niveau 5 : un dossier de deux feuilles ; règles par feuille (zones 12 à 16, pièges ordinaires 0 à 2 plus un procédé
  // « dossier », leurres 2 à 4, manques 0 à 2 en tout). choix « famille » : « Nommer » propose toute la famille
  5: { zones: [6, 8], pieges: [0, 1], saines: 2, leurres: [1, 2], familles: ["G", "C", "M", "R", "S"], intensite: "faible", choix: "famille", voisins: 2, chiffrer: "libre", manques: [0, 1], dossier: true }
};

// ===================== Procédés en service (lot P1) =====================
// formats : { format: [zone du piège, zones de preuve…] } ; niveau : premier niveau ; requiert : champ du monde ;
// effet : sur le verdict (aucun, non-etablie, contredite) ; seuils : [piège si, sain si] et intensités, repris de
// tests/piece-a-relire.md ; fiche : notion liée (vérifiée contre INDEX par le banc) ou atelier.
const PIECE_PROCEDES = {
  "axe-tronque": { nom: "Axe qui ne part pas de zéro", famille: "G", niveau: 1, effet: "aucun", fiche: "atelier:graphiques",
    formats: { breve: ["figure-axe", "figure-trace"], sondage: ["barres"] }, voisins: ["axe-inverse", "fenetre"], incompatibles: ["axe-inverse"],
    intensites: { forte: 4, moyenne: 2.5, faible: 1.5 },
    trompe: "L'axe commence au-dessus de zéro : les barres paraissent bien plus inégales que les valeurs." },
  "fenetre": { nom: "Période choisie", famille: "G", niveau: 1, effet: "contredite", fiche: "sophismes:cherry-picking",
    formats: { breve: ["figure-trace", "phrase-contexte"] }, voisins: ["cumul", "axe-tronque"], incompatibles: ["cumul", "regression"],
    intensites: { forte: 1 / 6, moyenne: 1 / 4, faible: 1 / 3 },
    trompe: "La période montrée est choisie : sur toute la période que cite la pièce, la tendance va dans l'autre sens." },
  "cumul": { nom: "Valeurs cumulées présentées comme une hausse", famille: "G", niveau: 1, effet: "contredite", fiche: "atelier:graphiques",
    formats: { breve: ["figure-trace", "figure-legende"] }, voisins: ["fenetre", "axe-tronque"], incompatibles: ["fenetre", "axe-inverse"],
    intensites: { forte: 0.7, moyenne: 0.8, faible: 0.9 },
    trompe: "Un total cumulé ne peut que monter ; les valeurs de chaque année, elles, baissent." },
  "axe-inverse": { nom: "Axe inversé", famille: "G", niveau: 1, effet: "contredite", fiche: "atelier:graphiques",
    formats: { breve: ["figure-axe"] }, voisins: ["axe-tronque", "cumul"], incompatibles: ["axe-tronque", "cumul", "fenetre"],
    trompe: "L'axe est gradué de haut en bas : ce qui semble monter descend." },
  "relatif-sans-absolu": { nom: "Risque relatif sans le risque absolu", famille: "C", niveau: 2, effet: "aucun", fiche: "biais:cadrage", requiert: "risque",
    formats: { publicite: ["chiffre-cle", "petites-lignes"] }, voisins: ["pourcentage-sans-base", "points-pourcentage"], incompatibles: ["pourcentage-sans-base"],
    intensites: { forte: 0.1, moyenne: 0.5, faible: 1 },
    trompe: "Une baisse de moitié d'un risque minuscule reste minuscule : seuls les nombres de cas, avec et sans, disent l'écart réel." },
  "pourcentage-sans-base": { nom: "Pourcentage sur une base minuscule", famille: "C", niveau: 2, effet: "non-etablie", fiche: "biais:taille-echantillon", requiert: "debutant",
    formats: { publicite: ["chiffre-cle", "petites-lignes"], reseau: ["image-chiffre", "reponse"] }, voisins: ["relatif-sans-absolu", "petit-echantillon"], incompatibles: ["relatif-sans-absolu"],
    intensites: { forte: 5, moyenne: 10, faible: 20 },
    trompe: "Un pourcentage spectaculaire calculé sur quelques unités ne dit presque rien." },
  "points-pourcentage": { nom: "Pour cent et points de pourcentage confondus", famille: "C", niveau: 2, effet: "aucun", fiche: "atelier:graphiques",
    formats: { sondage: ["commentaire"], breve: ["phrase-chiffre"] }, voisins: ["relatif-sans-absolu", "moyenne-mediane"], incompatibles: [],
    trompe: "Passer de 10 % à 15 %, c'est 5 points de plus, mais une hausse de 50 %." },
  "moyenne-mediane": { nom: "Moyenne tirée par une valeur extrême", famille: "C", niveau: 2, effet: "contredite", fiche: "atelier:graphiques", requiert: "distribution",
    formats: { breve: ["phrase-chiffre", "phrase-contexte"], reseau: ["texte", "reponse"] }, voisins: ["points-pourcentage", "petit-echantillon"], incompatibles: ["points-pourcentage"],
    intensites: { forte: 3, moyenne: 2, faible: 1.5 },
    trompe: "Quelques valeurs extrêmes tirent la moyenne ; le cas typique est la médiane, citée sur la pièce." },
  "petit-echantillon": { nom: "Échantillon trop petit pour conclure", famille: "C", niveau: 2, effet: "non-etablie", fiche: "biais:taille-echantillon",
    formats: { sondage: ["fiche-effectif"], etude: ["methode-effectif"] }, voisins: ["pourcentage-sans-base", "auto-selection"], incompatibles: ["survivant"],
    intensites: { forte: 8, moyenne: 15, faible: 30 },
    trompe: "Sur si peu de personnes, le hasard suffit à produire l'écart observé." },
  "sans-temoin": { nom: "Aucun groupe de comparaison", famille: "M", niveau: 3, effet: "non-etablie", fiche: null,
    formats: { etude: ["methode-comparaison"] }, voisins: ["correlation", "auto-selection"], incompatibles: ["correlation"],
    trompe: "Sans groupe de comparaison, rien ne dit que le changement ne serait pas arrivé de toute façon." },
  // Ajouté le 11 décembre 2026 (méthode scientifique, priorité 3) ; textes relus par le propriétaire le 11 décembre
  // (tests/piece-a-relire.md, section 11) : en service le 12 décembre 2026 (jour 20799)
  "sans-aveugle": { nom: "Sans placebo, chacun sait son groupe", famille: "M", niveau: 4, effet: "non-etablie", fiche: null, depuis: 20799,
    formats: { etude: ["methode-comparaison"] }, voisins: ["sans-temoin", "auto-selection"], incompatibles: ["sans-temoin", "correlation"],
    trompe: "Qui se sait dans le groupe qui reçoit quelque chose s'attend à un effet, et cette attente suffit à changer le résultat." },
  // Ajouté le 11 décembre 2026 (lire une étude) ; relu le 11 décembre (piece-a-relire, section 12) : en service le 12
  "conclusion-elargie": { nom: "Conclusion étendue à d'autres que les participants", famille: "M", niveau: 4, effet: "non-etablie", fiche: "sophismes:generalisation-hative", depuis: 20799,
    formats: { etude: ["conclusion", "methode-recrutement"] }, voisins: ["auto-selection", "petit-echantillon"], incompatibles: ["auto-selection"],
    trompe: "L'étude n'a suivi qu'une population ; rien ne dit que l'effet serait le même chez d'autres." },
  // Ajouté le 11 décembre 2026 (lire une étude : taille de l'effet) ; relu par le propriétaire le 11 décembre
  // (tests/piece-a-relire.md, section 13) : en service le 12 décembre 2026 (jour 20799)
  "effet-minuscule": { nom: "Effet minuscule présenté comme net", famille: "C", niveau: 4, effet: "contredite", fiche: null, depuis: 20799,
    formats: { etude: ["titre", "resultat"] }, voisins: ["relatif-sans-absolu", "moyenne-mediane"], incompatibles: ["correlation", "survivant", "sans-temoin"],
    trompe: "L'écart entre les groupes est minuscule : « nettement » ne décrit pas ce que l'étude a mesuré." },
  "survivant": { nom: "Seuls ceux qui sont restés sont comptés", famille: "M", niveau: 3, effet: "non-etablie", fiche: "biais:survivant",
    formats: { etude: ["resultat", "methode-effectif"] }, voisins: ["auto-selection", "petit-echantillon"], incompatibles: ["petit-echantillon"],
    intensites: { forte: 0.6, moyenne: 0.45, faible: 0.3 },
    trompe: "Seuls ceux qui sont restés sont comptés ; ceux qui ont abandonné auraient changé le résultat." },
  "auto-selection": { nom: "Volontaires non représentatifs", famille: "M", niveau: 3, effet: "non-etablie", fiche: null,
    formats: { sondage: ["fiche-recueil"], etude: ["methode-recrutement"] }, voisins: ["survivant", "petit-echantillon"], incompatibles: [],
    trompe: "Des volontaires ne ressemblent pas à l'ensemble de la population." },
  "correlation": { nom: "Corrélation présentée comme une cause", famille: "M", niveau: 3, effet: "non-etablie", fiche: "sophismes:correlation",
    formats: { etude: ["titre", "methode-comparaison"] }, voisins: ["post-hoc", "sans-temoin"], incompatibles: ["sans-temoin"],
    trompe: "La méthode n'observe qu'une association ; le titre en fait une cause." },
  "post-hoc": { nom: "« Après, donc à cause de »", famille: "M", niveau: 3, effet: "non-etablie", fiche: "sophismes:post-hoc", requiert: "autreChangement",
    formats: { breve: ["titre", "phrase-changement"], bulletin: ["citation", "phrase-changement"], reseau: ["texte", "reponse"] }, voisins: ["correlation", "regression"], incompatibles: ["regression", "bouc-emissaire", "intention-cachee"],
    trompe: "Un autre changement est arrivé au même moment : l'ordre des dates ne désigne pas la cause." },
  "regression": { nom: "Retour à la normale pris pour un effet", famille: "M", niveau: 3, effet: "non-etablie", fiche: "biais:regression-moyenne",
    formats: { bulletin: ["bilan-avant", "chiffres"] }, voisins: ["post-hoc", "fenetre"], incompatibles: ["post-hoc", "fenetre", "critere-deplace"],
    intensites: { forte: 2, moyenne: 1.75, faible: 1.5 },
    trompe: "On a agi après une valeur exceptionnelle : un retour à la normale était attendu de toute façon." },
  "critere-deplace": { nom: "Objectif changé après coup", famille: "M", niveau: 3, effet: "contredite", fiche: "sophismes:poteaux",
    formats: { bulletin: ["objectif-verdict", "objectif-initial"] }, voisins: ["fenetre", "regression"], incompatibles: ["regression"],
    intensites: { forte: 0.5, moyenne: 0.65, faible: 0.8 },
    trompe: "L'objectif annoncé au départ n'est pas atteint ; la réussite est mesurée à un objectif choisi après coup." },
  "autorite": { nom: "Autorité hors de son domaine", famille: "R", niveau: 1, effet: "non-etablie", fiche: "sophismes:autorite",
    formats: { breve: ["phrase-citation"], publicite: ["caution"], bulletin: ["citation"] }, voisins: ["popularite", "faux-dilemme"], incompatibles: ["attaque-source"],
    trompe: "La personne est compétente, mais dans un autre domaine." },
  "popularite": { nom: "« Tout le monde le fait »", famille: "R", niveau: 1, effet: "non-etablie", fiche: "sophismes:popularite", requiert: "produit",
    formats: { publicite: ["slogan"], reseau: ["texte"] }, voisins: ["autorite", "nature"], incompatibles: ["nature", "peur", "faux-dilemme"],
    trompe: "Qu'un produit soit très utilisé ne prouve pas qu'il fasse ce qu'il promet." },
  "faux-dilemme": { nom: "Deux options, comme s'il n'y en avait pas d'autres", famille: "R", niveau: 1, effet: "non-etablie", fiche: "sophismes:faux-dilemme",
    formats: { publicite: ["slogan", "petites-lignes"], reseau: ["texte", "reponse"], bulletin: ["citation", "phrase-option"] }, voisins: ["peur", "popularite"], incompatibles: ["popularite", "nature", "peur", "contradiction"],
    trompe: "La pièce elle-même cite une troisième possibilité." },
  "nature": { nom: "« Naturel, donc bon »", famille: "R", niveau: 1, effet: "non-etablie", fiche: "sophismes:nature", requiert: "naturel",
    formats: { publicite: ["slogan"], reseau: ["texte"] }, voisins: ["popularite", "peur"], incompatibles: ["popularite", "peur", "faux-dilemme"],
    trompe: "« Naturel » ne veut dire ni sans risque, ni efficace." },
  "peur": { nom: "Appel à la peur", famille: "R", niveau: 1, effet: "non-etablie", fiche: "sophismes:emotion",
    formats: { publicite: ["slogan"], reseau: ["texte"], bulletin: ["citation"] }, voisins: ["faux-dilemme", "nature"], incompatibles: ["popularite", "nature", "faux-dilemme"],
    trompe: "La menace n'est appuyée sur aucune donnée, et la conclusion en est tirée quand même." },
  // Procédés de la pré-réfutation : techniques du jeu Bad News (Roozenbeek et van der Linden, Palgrave Communications,
  // 2019) et des vidéos de Roozenbeek et al. (Science Advances, 2022), sources relues dans tests/propositions-pre-refutation.md.
  // Seules leurs formes décidables sur la page sont retenues ; polarisation et trolls, qui supposent une intention, sont écartés.
  "attaque-source": { nom: "Attaquer la source au lieu des chiffres", famille: "R", niveau: 2, effet: "non-etablie", fiche: "sophismes:ad-hominem", requiert: "discredit",
    formats: { reseau: ["texte", "image-legende"] }, voisins: ["autorite", "contradiction"], incompatibles: ["autorite"],
    trompe: "Les chiffres critiqués sont sur la pièce, et personne n'en conteste aucun : on s'en prend seulement à ceux qui les ont publiés." },
  "contradiction": { nom: "Deux affirmations qui s'excluent", famille: "R", niveau: 2, effet: "non-etablie", fiche: null,
    formats: { reseau: ["texte", "reponse", "compte"] }, voisins: ["faux-dilemme", "attaque-source"], incompatibles: ["faux-dilemme"],
    trompe: "Le même compte avance deux raisons qui ne peuvent pas être vraies ensemble, pour la même conclusion." },
  "bouc-emissaire": { nom: "Un groupe désigné comme seul coupable", famille: "R", niveau: 3, effet: "contredite", fiche: "sophismes:cause-unique", requiert: "bouc",
    formats: { reseau: ["texte", "reponse"] }, voisins: ["post-hoc", "intention-cachee"], incompatibles: ["post-hoc"],
    intensites: { forte: 10, moyenne: 20, faible: 30 },
    trompe: "Un seul groupe est accusé de tout ; la pièce montre qu'il ne pèse qu'une petite part du problème." },
  "intention-cachee": { nom: "Un dessein caché, prouvé par le silence", famille: "R", niveau: 3, effet: "non-etablie", fiche: "sophismes:ignorance", requiert: "cachee",
    formats: { reseau: ["texte", "reponse"] }, voisins: ["post-hoc", "attaque-source"], incompatibles: ["post-hoc"],
    trompe: "Aucune preuve du dessein secret : l'absence de démenti est prise pour une preuve, alors qu'une raison connue est donnée sur la pièce." },
  "prix-barre": { nom: "Prix de référence gonflé", famille: "R", niveau: 1, effet: "contredite", fiche: "biais:ancrage", requiert: "produit",
    formats: { publicite: ["prix", "petites-lignes"] }, voisins: ["relatif-sans-absolu", "popularite"], incompatibles: [],
    intensites: { forte: 2, moyenne: 1.6, faible: 1.3 },
    trompe: "Le prix barré n'a jamais été pratiqué : l'ancien prix réel est dans les petites lignes." },
  "source-absente": { nom: "Chiffre sans source vérifiable", famille: "S", niveau: 3, effet: "non-etablie", fiche: null,
    formats: { breve: ["source"], publicite: ["source"], bulletin: ["source"] }, voisins: ["perime", "conflit"], incompatibles: ["perime"],
    trompe: "« Des experts » ou « une étude récente » : impossible de vérifier." },
  "conflit": { nom: "Étude financée par celui qu'elle avantage", famille: "S", niveau: 3, effet: "aucun", fiche: null,
    formats: { etude: ["methode-financeur"] }, voisins: ["source-absente", "auto-selection"], incompatibles: [],
    trompe: "L'étude se dit indépendante, mais son financeur vend le produit étudié." },
  "perime": { nom: "Donnée ancienne présentée comme actuelle", famille: "S", niveau: 3, effet: "non-etablie", fiche: null,
    formats: { breve: ["source"], publicite: ["source"], bulletin: ["source"] }, voisins: ["source-absente", "fenetre"], incompatibles: ["source-absente"],
    intensites: { forte: 10, moyenne: 7, faible: 5 },
    trompe: "La donnée date de plusieurs années, et elle est présentée comme actuelle." },
  // Procédés « dossier » (niveau 5) : posés sur la première feuille, prouvés par la seconde ; ils ne se décident qu'en
  // recoupant les deux. formats vide : jamais tirés pour une pièce seule. dossier.a / dossier.b : zone par format
  "circulaire": { nom: "Deux sources qui se citent l'une l'autre", famille: "S", niveau: 5, effet: "non-etablie", fiche: null, formats: {},
    dossier: { a: { breve: "source", bulletin: "source", sondage: "source", etude: "source", publicite: "source" }, b: { breve: "source", bulletin: "source", sondage: "source", etude: "source", publicite: "source" } },
    voisins: ["source-absente", "perime"], incompatibles: [],
    trompe: "Chaque pièce donne l'autre pour source : aucune des deux ne dit d'où viennent les chiffres." },
  "citation-tronquee": { nom: "Citation coupée de son contexte", famille: "S", niveau: 5, effet: "contredite", fiche: "sophismes:hors-contexte", formats: {},
    dossier: { a: { breve: "phrase-citation", bulletin: "citation" }, b: { breve: "phrase-citation", bulletin: "citation", reseau: "reponse-2" } },
    voisins: ["autorite", "source-absente"], incompatibles: [],
    trompe: "La citation est coupée : la phrase complète, dans l'autre pièce, dit presque le contraire." },
  // Usurpation (badge « impersonation » de Bad News) : seulement en dossier, car seul le bulletin de la collectivité, sur
  // l'autre feuille, dit quel est le vrai compte ; deux comptes qui s'accusent ne se départagent pas sur une seule pièce.
  // Effet « aucun » : le faux compte reprend les mêmes chiffres que le bulletin, qui les établit
  "faux-compte": { nom: "Compte qui se fait passer pour un autre", famille: "S", niveau: 5, effet: "aucun", fiche: null, requiert: "compteOfficiel", formats: {},
    dossier: { a: { reseau: "compte" }, b: { bulletin: "bandeau" } },
    voisins: ["source-absente", "circulaire"], incompatibles: [],
    trompe: "Le nom du compte imite celui de l'organisme, à un mot près : le bulletin, dans l'autre pièce, donne son seul vrai compte." }
};

// ===================== Leurres =====================
// Zones honnêtes rédigées pour paraître suspectes : format → zone ; imite : le procédé qu'elles rappellent ; requiert : champ du monde
const PIECE_LEURRES = {
  "ton-vif": { formats: { publicite: "slogan", reseau: "texte", bulletin: "bandeau" }, imite: "peur",
    pourquoi: "Le ton est vif, mais le fait est exact et aucune conclusion n'en est tirée." },
  "chiffre-rond": { formats: { breve: "phrase-chiffre" }, imite: "source-absente",
    pourquoi: "Un chiffre rond n'est pas suspect en soi : celui-ci est exact et sa source est donnée." },
  "expert-domaine": { formats: { breve: "phrase-citation", publicite: "caution", bulletin: "citation", reseau: "reponse-3" }, imite: "autorite",
    pourquoi: "La personne parle de son propre domaine : son avis compte, sans suffire à prouver." },
  "courbe-non-nulle": { formats: { breve: "figure-axe" }, imite: "axe-tronque",
    pourquoi: "Pour une courbe, un axe qui ne part pas de zéro est l'usage : on lit une évolution, pas une proportion." },
  "pourcentage-base": { formats: { publicite: "chiffre-cle", reseau: "image-chiffre" }, imite: "pourcentage-sans-base", requiert: "debutant",
    pourquoi: "Le pourcentage est accompagné de sa base, et la base est grande." },
  "grand-echantillon": { formats: { sondage: "fiche-effectif", etude: "methode-effectif" }, imite: "petit-echantillon",
    pourquoi: "Un grand effectif, tiré au sort : la méthode permet la conclusion." },
  "associe": { formats: { etude: "titre" }, imite: "correlation",
    pourquoi: "Le titre parle d'un lien observé : il ne prétend pas à une cause." },
  "popularite-fait": { formats: { publicite: "slogan", reseau: "texte" }, imite: "popularite", requiert: "produit",
    pourquoi: "Le nombre d'utilisateurs est cité comme un fait ; rien n'en est conclu sur la qualité." },
  "source-datee": { formats: { breve: "source", publicite: "source", bulletin: "source", sondage: "source", etude: "source", reseau: "reponse-2" }, imite: "source-absente",
    pourquoi: "La source est nommée, datée, et récente." },
  "hausse-reelle": { formats: { breve: "figure-axe" }, imite: "axe-tronque",
    pourquoi: "La hausse est spectaculaire, mais l'axe part de zéro : elle est réelle." },
  "critique-methode": { formats: { reseau: "reponse-2" }, imite: "attaque-source",
    pourquoi: "La réponse demande une vérification ; elle ne rejette pas les chiffres à cause de qui les publie." },
  "compte-authentique": { formats: { reseau: "compte" }, imite: "faux-compte", requiert: "compteOfficiel",
    pourquoi: "Le nom du compte est bien celui de l'organisme, et rien ne le dément." },
  "deux-avis": { formats: { reseau: "reponse-3" }, imite: "contradiction",
    pourquoi: "Deux comptes différents ne sont pas d'accord : chacun peut être cohérent." }
};
