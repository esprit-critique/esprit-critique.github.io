// app.js : logique de l'application (navigation, accueil, fiches, quiz, révisions, progression).
// Contenu : donnees.js. Illustrations : schemas.js. Ateliers : ateliers.js, chiffres.js, perception.js,
// experiences.js, avec leurs contenus dans jeux-donnees.js et pays.js.

// ===================== Protection contre l'encadrement =====================
// Un autre site ne doit pas pouvoir afficher celui-ci dans un cadre pour faire cliquer à l'insu du visiteur
// (« clickjacking ») ; GitHub Pages ne permet pas l'en-tête qui l'interdirait. Un cadre du même site (les bancs
// d'essai) reste permis : seul un parent d'une autre origine rend la lecture de top.location impossible.
(function refuserEncadrement() {
  try { void window.top.location.href; } catch (e) {
    document.body.textContent = "";
    const p = document.createElement("p");
    p.className = "sans-script";
    const a = document.createElement("a");
    a.href = location.href; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.textContent = "Ouvrir Esprit critique dans un nouvel onglet";
    p.append("Ce site ne s'affiche pas dans la page d'un autre site. ", a);
    document.body.appendChild(p);
    throw new Error("Esprit critique : affichage dans le cadre d'un autre site refusé");
  }
})();

// ===================== Vérification du chargement =====================
// Sur une connexion instable, un fichier peut ne pas arriver : on le dit clairement plutôt que d'afficher une page cassée.
(function verifierChargement() {
  // typeof dans une fonction protégée : une constante dont la déclaration a planté (fichier suivant d'un fichier
  // manquant) lève une erreur au lieu de rendre « undefined »
  const manquants = [
    [() => typeof BIAIS, "donnees.js"], [() => typeof NS_SVG, "schemas.js"], [() => typeof PAYS, "pays.js"], [() => typeof MONDE, "jeux-donnees.js"],
    [() => typeof PICTOS, "ateliers.js"], [() => typeof NOMS_NIVEAUX, "niveaux.js"], [() => typeof EXPERIENCES, "experiences.js"], [() => typeof JEUX, "chiffres.js"], [() => typeof gauss, "perception.js"], [() => typeof DEVIN_NIVEAUX, "devin.js"], [() => typeof devinAtelier, "devin-interface.js"], [() => typeof DEBATS, "debattre.js"], [() => typeof SYLLOGISMES, "raisonner.js"], [() => typeof testT, "pratiques.js"], [() => typeof INDICES, "indices.js"], [() => typeof SCHEMAS_SAUVEGARDE, "sauvegarde.js"], [() => typeof ILLUSIONS_DU_JOUR, "illusions.js"], [() => typeof TIRAGE, "tirage.js"], [() => typeof GRADES, "progression.js"], [() => typeof graphiqueBarres, "graphiques.js"], [() => typeof PIECE_MONDES, "piece-donnees.js"], [() => typeof pieceDuJour, "piece.js"], [() => typeof afficherPiece, "piece-interface.js"], [() => typeof gagner, "profil.js"], [() => typeof parcoursJourPlan, "parcours-jour.js"], [() => typeof PARCOURS, "parcours.js"], [() => typeof SYNCHRO, "coffre.js"], [() => typeof MESSAGES_ENLIGNE, "enligne.js"]
  ].filter(([type]) => { try { return type() === "undefined"; } catch (e) { return true; } }).map(([, fichier]) => fichier);
  if (!manquants.length) return;
  // Construit sans HTML ni gestionnaire en ligne : la CSP bloquait l'ancien onclick, le bouton ne faisait rien
  const creer = (balise, classe, texte) => { const e = document.createElement(balise); if (classe) e.className = classe; if (texte) e.textContent = texte; return e; };
  const section = creer("section", "vue"), carte = creer("article", "carte"), bouton = creer("button", "bouton", T("Recharger"));
  bouton.type = "button";
  bouton.addEventListener("click", () => location.reload());
  carte.append(creer("h2", "", T("Chargement incomplet")),
    creer("p", "", T("Une partie de l'application n'a pas pu être chargée ({0}). Vérifiez votre connexion à Internet, puis rechargez la page.", manquants.join(", "))), bouton);
  section.appendChild(carte);
  const attente = document.getElementById("chargement");   // message de chargement d'index.html : remplacé par celui-ci
  if (attente) attente.remove();
  document.querySelector("main").replaceChildren(section);
  throw new Error("Fichiers manquants : " + manquants.join(", "));
})();

// ===================== Données de base =====================

const TYPES = {
  biais: {
    fiches: BIAIS,
    categories: CATEGORIES_BIAIS,
    singulier: T("biais"),
    pluriel: T("Biais"),
    titreMecanisme: T("Mécanisme"),
    titreParade: T("Comment s'en prémunir"),
    consigneQuiz: T("Quel biais est à l'œuvre ?")
  },
  sophismes: {
    fiches: SOPHISMES,
    categories: CATEGORIES_SOPHISMES,
    singulier: T("sophisme"),
    pluriel: T("Sophismes"),
    titreMecanisme: T("Pourquoi l'argument est invalide"),
    titreParade: T("Comment répondre"),
    consigneQuiz: T("Quel sophisme est commis ?")
  }
};

// Couleur de chaque catégorie, définie dans donnees.js
const COULEURS = {};
[...CATEGORIES_BIAIS, ...CATEGORIES_SOPHISMES].forEach(c => { COULEURS[c.nom] = c.couleur; });

// Toutes les fiches, repérées par une clé "biais:ancrage" ou "sophismes:post-hoc"
const INDEX = new Map();
Object.entries(TYPES).forEach(([type, conf]) => {
  conf.fiches.forEach(fiche => INDEX.set(type + ":" + fiche.id, { type, fiche }));
});
const cleFiche = (type, fiche) => type + ":" + fiche.id;
const trouverFiche = (type, id) => (INDEX.get(type + ":" + id) || {}).fiche;

// Ordre d'affichage : catégorie par catégorie, comme dans la liste
const ORDRE = {};
Object.entries(TYPES).forEach(([type, conf]) => {
  ORDRE[type] = conf.categories.flatMap(cat => conf.fiches.filter(f => f.categorie === cat.nom));
});

// Notions proches (« lies » et « distinction », dans les deux sens).
// Elles ne sont jamais proposées comme mauvaise réponse : une situation pourrait leur correspondre aussi.
const PROCHES = new Map();
function relier(a, b) {
  if (!PROCHES.has(a)) PROCHES.set(a, new Set());
  if (!PROCHES.has(b)) PROCHES.set(b, new Set());
  PROCHES.get(a).add(b);
  PROCHES.get(b).add(a);
}
INDEX.forEach(({ fiche }, cle) => {
  (fiche.lies || []).forEach(l => relier(cle, l));
  if (fiche.distinction) relier(cle, fiche.distinction[0]);
});

// ===================== Outils =====================

const $ = id => document.getElementById(id);

// Typographie française (pas appliquée à la page anglaise) : espace fine insécable avant ; : ! ? % » et après «,
// pour que la ponctuation ne se retrouve jamais seule en début de ligne ; espace insécable avant « € »
function typo(texte) {
  if (LANGUE === "en") return String(texte); // anglais : ponctuation sans espace fine, milliers avec virgule
  return String(texte).replace(/ ([;:!?%»])/g, " $1").replace(/ €/g, " €").replace(/« /g, "« ").replace(/(\d) (?=\d{3}\b)/g, "$1 ");
}

// Crée un élément HTML avec une classe et un texte (textContent : aucun risque d'injection)
function el(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte !== undefined) e.textContent = typo(texte);
  return e;
}

const texteNoeud = texte => document.createTextNode(typo(texte));

function lienVers(adresse, texte, classe) {
  const a = el("a", classe, texte);
  a.href = adresse;
  return a;
}

// « Signaler une erreur » : un ticket GitHub prérempli avec l'adresse de la page, ce qui est faux et la source qui le
// montre (décision du 7 décembre 2026). Ouvert dans un autre onglet : la partie en cours n'est pas perdue
const ADRESSE_SIGNALEMENT = "https://github.com/esprit-critique/esprit-critique.github.io/issues/new";   // un lien, rien n'y est chargé
function lienSignaler(sujet, texte) {
  const a = el("a", "lien-signaler", texte || T("Signaler une erreur"));
  const corps = [T("Page : {0}", location.href), "", T("Ce qui est faux ou imprécis :"), "", T("La source qui le montre :"), ""].join("\n");
  a.href = ADRESSE_SIGNALEMENT + "?title=" + encodeURIComponent(T("Erreur : {0}", sujet)) + "&body=" + encodeURIComponent(corps);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  return a;
}

// Minuscules et sans accents, pour une recherche tolérante
function normaliser(texte) {
  return texte.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

// Mélange de Fisher-Yates ; « alea » permet un mélange reproductible (situation du jour)
function melanger(tableau, alea = Math.random) {
  const t = [...tableau];
  for (let i = t.length - 1; i > 0; i--) {
    const j = Math.floor(alea() * (i + 1));
    [t[i], t[j]] = [t[j], t[i]];
  }
  return t;
}

// Générateur pseudo-aléatoire reproductible (mulberry32) : même graine, même suite de nombres
function generateur(graine) {
  let a = graine >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Numéro du jour (heure locale), pour les révisions et la situation du jour
// Jour selon l'horloge de l'appareil
function jourAppareil() {
  const d = new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
}
// Jour du site : jamais avant le plus grand jour déjà vu (clé jourMax). Reculer l'horloge de l'appareil ne remet donc
// à zéro ni les plafonds du jour, ni les cartes du jour, ni la série : le site reste sur le dernier jour vu jusqu'à ce
// que la date réelle le rattrape. Un saut en avant ne se détecte pas hors ligne, mais il se paie ensuite : tant que la
// date réelle n'a pas rejoint le jour atteint, tous les jours comptent pour ce seul jour (SECURITE.md). Un jour vu à
// plus d'un an en avant (horloge remise à une date absurde) est ignoré, pour ne jamais figer le site durablement : un tel
// saut, lui, ne se paie pas (risque assumé, SECURITE.md).
function aujourdHui() {
  const j = jourAppareil(), max = lire("jourMax", 0);
  if (!Number.isInteger(max) || max > j + 366) { ecrire("jourMax", j); return j; }
  if (j > max) { ecrire("jourMax", j); return j; }
  return max;
}

// Le mot et son pluriel (« notion » / « notions ») sont cherchés dans le dictionnaire en anglais : 0 prend le pluriel en anglais.
// Pour un mot invariable en français (« cas »), le pluriel anglais est cherché sous « cas (pluriel) ».
const pluriel = (n, mot, motPluriel) => LANGUE === "en"
  ? n + " " + (n === 1 ? T(mot) : motPluriel === mot && DICTIONNAIRE.has(cleTexte(mot + " (pluriel)")) ? T(mot + " (pluriel)") : T(motPluriel || mot + "s"))
  : n + " " + (n > 1 ? (motPluriel || mot + "s") : mot);

// ===================== Sauvegarde locale =====================
// localStorage peut être indisponible (navigation privée) : chaque accès est protégé.

function lire(cle, defaut) {
  try {
    const v = localStorage.getItem(cle);
    return v === null ? defaut : JSON.parse(v);
  } catch (e) {
    return defaut;
  }
}

// Échec d'écriture (stockage plein ou refusé) : prévenu une fois par visite, sans bloquer le site
let ecritureEchouee = false;
function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, JSON.stringify(valeur));
    noterModification(cle);   // coffre.js : horodatage pour la synchronisation, seulement si un compte est actif
  } catch (e) {
    if (ecritureEchouee) return;
    ecritureEchouee = true;
    // annoncer() est défini plus bas dans app.js : différé, pour le cas d'un échec pendant le chargement
    setTimeout(() => annoncer("Votre progression n'a pas pu être enregistrée : le stockage du navigateur est plein ou bloqué. Enregistrez-la dans un fichier (guide, « Vos données ») pour ne pas la perdre."), 0);
  }
}

function effacer(cle) {
  try { localStorage.removeItem(cle); } catch (e) { /* rien */ }
}

// Toutes les clés enregistrées par l'application (pour l'effacement et la sauvegarde dans un fichier)
const CLES_SAUVEGARDE = [
  "pieceJour", "pieces", "pieceBilan",
  "acquis", "memoire", "records", "activite", "jour", "derniereFiche", "modeQuiz", "typeFiches", "erreurs",
  "experiencesFaites", "jeuxFaits", "etalonnage", "points", "resultatsAteliers", "vus", "confiance",
  "fourchettes", "illusions", "montyHall", "reponsesPensee", "ancrages", "hasardEcrit", "imprevisible", "devinHabitudes", "themePays", "vfJour",
  "duels", "certitudeQuiz", "certitudes", "erreursSures", "debats", "logique", "etudes", "previsions", "niveaux", "defiJour", "chrono", "theme", "reperages", "ceciteFaite", "bingo", "decisions", "bilanFormes", "grandTest", "reglages", "fichesLues",
  "maitrise", "lucidite", "distinctions", "objectif", "profil", "parcours", "jourMax", "partieEnCours", "quizEnCours", "vigilance", "transfert", "memeErreur", "parcoursJour"
];

// Forme attendue de chaque clé, pour vérifier une sauvegarde importée : une valeur d'une autre forme
// (un texte à la place d'un tableau…) bloquerait le site au chargement suivant. Elle est donc ignorée.
const FORMES_SAUVEGARDE = {
  tableau: ["acquis", "activite", "erreurs", "experiencesFaites", "jeuxFaits", "fourchettes", "illusions", "ancrages", "hasardEcrit", "imprevisible",
    "erreursSures", "debats", "logique", "etudes", "previsions", "reperages", "decisions", "fichesLues", "pieces", "memeErreur"],
  objet: ["memoire", "records", "jour", "etalonnage", "points", "resultatsAteliers", "vus", "confiance", "montyHall", "reponsesPensee",
    "vfJour", "duels", "certitudes", "niveaux", "defiJour", "chrono", "bingo", "bilanFormes", "grandTest", "reglages", "maitrise", "lucidite", "distinctions", "profil", "parcours", "devinHabitudes", "pieceJour", "pieceBilan", "partieEnCours", "quizEnCours", "vigilance", "transfert", "parcoursJour"],
  nombre: ["objectif", "jourMax"],
  texte: ["derniereFiche", "modeQuiz", "typeFiches", "themePays", "theme"],
  booleen: ["certitudeQuiz", "ceciteFaite"]
};
const formeDe = v => Array.isArray(v) ? "tableau" : v !== null && typeof v === "object" ? "objet" : typeof v === "string" ? "texte" : typeof v === "boolean" ? "booleen" : typeof v === "number" && isFinite(v) ? "nombre" : "autre";
// « grandTest » est en plus vérifié en profondeur (grand-test.js) : une version ancienne est acceptée si elle se migre
const formeValide = (cle, valeur) => (FORMES_SAUVEGARDE[formeDe(valeur)] || []).includes(cle) && (cle !== "grandTest" || grandTestImportable(valeur));

// Fiches marquées comme acquises par l'utilisateur
const acquis = new Set(lire("acquis", []).filter(c => INDEX.has(c)));

function basculerAcquis(cle) {
  if (acquis.has(cle)) acquis.delete(cle); else acquis.add(cle);
  ecrire("acquis", [...acquis]);
}

// ===================== Révision espacée (méthode Leitner) =====================
// Chaque fiche rencontrée au quiz a une « boîte » de 1 à 5. Bonne réponse à une révision due (ou à une notion
// nouvelle) : boîte suivante, révision plus tardive ; bonne réponse anticipée : comptée, sans changer la boîte.
// Erreur : retour en boîte 1, révision le lendemain (reponseLeitner, progression.js).
// memoire["biais:ancrage"] = { b: boîte, d: jour de la prochaine révision, n: réponses, j: justes }

const INTERVALLES = [0, 1, 3, 7, 14, 30]; // en jours, selon la boîte
const memoire = lire("memoire", {});

// Ancienne version : les erreurs du quiz étaient une simple liste. On les reprend en boîte 1.
(function migrerAnciennesErreurs() {
  const anciennes = lire("erreurs", null);
  if (!anciennes) return;
  anciennes.forEach(cle => {
    if (INDEX.has(cle) && !memoire[cle]) memoire[cle] = { b: 1, d: aujourdHui(), n: 1, j: 0 };
  });
  ecrire("memoire", memoire);
  effacer("erreurs");
})();

// « certitude » (facultative) : "sur", "plutot" ou "hasard". Une bonne réponse donnée au hasard ne fait pas
// monter la notion de boîte ; une erreur commise en étant sûr la ramène en boîte 1, comme toute erreur.
function enregistrerReponse(cle, juste, certitude) {
  const jour = aujourdHui(), avant = memoire[cle];
  const dueAujourdhui = !!avant && avant.n > 0 && avant.d === jour;
  // Règle de Leitner (progression.js) : la boîte ne monte que si la révision était due ou la notion nouvelle
  const { m, due, monte } = reponseLeitner(avant, juste, certitude, jour, INTERVALLES);
  memoire[cle] = m;
  ecrire("memoire", memoire);
  noterActivite();
  // Points de lucidité (profil.js) : montée de boîte, boîte 5, révision faite le jour prévu, erreur sûre corrigée
  // Seule une bonne réponse fait monter de boîte (une erreur place une notion nouvelle en boîte 1 : ce n'est pas une montée)
  if (monte) { gagner("boite", m.b, cle + ":" + m.n); if (m.b === 5) gagner("boite-5", 0, cle); }
  if (juste && dueAujourdhui) { gagner("revision-a-l-heure", 1, cle + ":" + m.n); compter("revisionsALHeure"); }
  // « Leçon retenue » : seulement quand la révision était due, donc une fois par échéance et non à chaque bonne
  // réponse du même jour
  if (juste && due && avant && lire("erreursSures", []).some(e => e.cle === cle)) compter("leconsRetenues");
}

// ===================== Mode sobre : accueil et séance (mode concentration) =====================
// Accueil réduit à une seule action suivante : les révisions dues (séance bornée), sinon la situation du jour, sinon
// une fiche pas encore lue ; puis un seul lien « Autres activités ». Ni salutation variée, ni série de jours, ni
// illusion, ni citation, ni colonne latérale : des détails attrayants mais hors de la tâche (guide, « Le mode sobre »).
function afficherAccueilSobre(zone) {
  const carte = el("article", "carte accueil-sobre");
  carte.appendChild(el("h1", "page-titre", "Aujourd'hui"));
  const dues = clesAReviser().length;
  const q = situationDuJour(), memo = lire("jour", null);
  const dejaRepondu = memo && memo.jour === aujourdHui() ? q.options.find(o => o.id === memo.choix) : null;
  const nonLue = [...INDEX.entries()].find(([cle]) => !(lire("fichesLues", []) || []).includes(cle));
  const pj = lire("activite", []).length ? parcoursJourEtat() : null;
  if (pj && !parcoursJourFini(pj)) {
    // Mode sobre : la prochaine étape du parcours du jour est l'unique action (sans liste ni points)
    const e = pj.e[pj.en];
    carte.append(el("h2", null, parcoursJourTitre(e)), el("p", "source", parcoursJourRaison(e)));
    carte.appendChild(lienVers("#parcours/jour", T("Continuer : étape {0} sur {1}", pj.en + 1, pj.e.length), "bouton"));
  } else if (dues) {
    carte.append(el("h2", null, T("{0} à revoir", pluriel(dues, "notion"))),
      el("p", "source", T("Une séance courte : les révisions dues, puis des notions proches mélangées ; {0} questions au plus, et vous pouvez vous arrêter à tout moment.", TAILLE_SEANCE)));
    const b = el("button", "bouton", "Commencer");
    b.type = "button";
    b.addEventListener("click", lancerSeance);
    carte.appendChild(b);
  } else if (!dejaRepondu) {
    carte.appendChild(el("h2", null, "Situation du jour"));
    rendreQuestion(carte, q, null, option => {
      if (dejaJoueAilleurs("jour", m => m.jour)) return q.options.find(o => o.id === lire("jour").choix);   // jouée dans un autre onglet : corriger la réponse enregistrée
      ecrire("jour", { jour: aujourdHui(), choix: option.id });
      enregistrerReponse(cleFiche(q.type, q.fiche), option === q.fiche);
      gagner("situation-jour", option === q.fiche);
      gagnerTroisCartes();   // comme l'accueil complet : la situation peut être la dernière des trois cartes du jour
    }, actions => {
      actions.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, "Lire la fiche", "bouton secondaire"));
      const fin = el("button", "bouton", "Terminer");
      fin.type = "button";
      fin.addEventListener("click", afficherAccueil);
      actions.appendChild(fin);
    });
  } else if (nonLue) {
    const { type, fiche } = nonLue[1];
    carte.append(el("h2", null, T("À lire : {0}", fiche.nom)), el("p", "source", "Aucune révision due aujourd'hui. Une fiche que vous n'avez pas encore lue :"));
    carte.appendChild(lienVers("#" + type + "/" + fiche.id, "Lire la fiche", "bouton"));
  } else {
    carte.append(el("h2", null, "Rien de prévu aujourd'hui"), el("p", "source", "Aucune révision due, toutes les fiches lues. Une séance de notions proches reste possible."));
    const b = el("button", "bouton secondaire", "Une séance de notions proches");
    b.type = "button";
    b.addEventListener("click", lancerSeance);
    carte.appendChild(b);
  }
  const prochaine = prochaineRevision();
  if (!dues && prochaine !== null) carte.appendChild(el("p", "source", prochaine - aujourdHui() <= 1 ? T("Prochaine révision demain.") : T("Prochaine révision dans {0} jours.", prochaine - aujourdHui())));
  // Les autres activités, repliées : un seul lien, natif (details), accessible au clavier
  const autres = el("details", "autres-activites");
  autres.appendChild(el("summary", "lien", "Autres activités"));
  const liste = el("ul", "liste-simple");
  [["#biais", T("Les {0} fiches", BIAIS.length + SOPHISMES.length)], ["#quiz", "Le quiz"], ["#defi", PIECE_VISIBLE ? "La pièce et le vrai ou faux du jour" : "Le défi et le vrai ou faux du jour"], ["#ateliers", "Les ateliers"], ["#parcours", "Les parcours"], ["#profil", "Profil et réglages"]]
    .forEach(([adresse, texte]) => { const li = el("li"); li.appendChild(lienVers(adresse, texte)); liste.appendChild(li); });
  autres.appendChild(liste);
  zone.append(carte, autres);
  // Demandés (« #defi », lien ci-dessus) : le défi et le vrai ou faux du jour, absents sinon de l'accueil sobre, où
  // rien ne permettait de les retrouver (audit d'expérience, décembre 2026)
  if (location.hash === "#defi") { autres.open = true; zone.append(PIECE_VISIBLE ? cartePieceDuJour() : carteDefiDuJour(), carteVraiFauxDuJour()); }
}

// Séance bornée : révisions dues d'abord (se souvenir vaut mieux que relire : Roediger et Karpicke, 2006), puis des
// paires de notions proches mélangées (alterner des catégories proches aide à les distinguer : Brunmair et Richter,
// 2019), puis une fin nette et un récapitulatif. Mode interne du quiz, jamais enregistré dans modeQuiz.
const TAILLE_SEANCE = 12, REVISIONS_SEANCE_MAX = 10;
// Début de la visite : la pause facultative est proposée au bout de 25 minutes (mode sobre)
const DEBUT_VISITE = Date.now();
function lancerSeance() {
  quiz.mode = "seance";
  nouvelleSerie();
  if (location.hash === "#quiz") afficherQuiz(); else location.hash = "quiz";
}
function serieDeSeance() {
  const revisions = clesAReviser().slice(0, REVISIONS_SEANCE_MAX).map(c => {
    const { type, fiche } = INDEX.get(c);
    const q = creerQuestion(type, fiche);
    const situations = (fiche.casSup && fiche.casSup.length ? fiche.casSup : [fiche.cas, fiche.cas2]).filter(Boolean);
    if (situations.length) q.cas = situations[(memoire[c] ? memoire[c].n : 0) % situations.length];
    return q;
  });
  return [...revisions, ...serieDeDuels().slice(0, Math.max(2, TAILLE_SEANCE - revisions.length))];
}
// Pause facultative, non modale, désactivable (reglages.pause === false) : au bout d'environ 25 minutes, des pauses à
// heure fixe donnent le même travail accompli avec une meilleure humeur que des pauses libres (Biwer et al., 2023)
function lignePause() {
  if (!modeSobre() || (lire("reglages", {}) || {}).pause === false || Date.now() - DEBUT_VISITE < 25 * 60000) return null;
  return el("p", "source pause-douce", "Une pause de quelques minutes ?");
}

// Fichier .ics des révisions prévues sur les 60 prochains jours (les révisions en retard comptent pour aujourd'hui)
function exporterRevisions() {
  const auj = aujourdHui();
  const parJour = {};
  Object.keys(memoire).filter(c => INDEX.has(c)).forEach(c => {
    const jour = Math.max(auj, memoire[c].d);
    if (jour < auj + 60) parJour[jour] = (parJour[jour] || 0) + 1;
  });
  const evenements = Object.keys(parJour).map(Number).sort((a, b) => a - b).map(jour => ({
    jour,
    titre: T("Esprit critique : {0} à réviser", pluriel(parJour[jour], "notion")),
    description: T("Révisions du quiz : {0}", URL_SITE + "#quiz/reviser"),
    url: URL_SITE + "#quiz"
  }));
  return fichierAgenda("revisions-esprit-critique.ics", evenements);
}

// Fiches dont la révision est due, les plus en retard d'abord
function clesAReviser() {
  const auj = aujourdHui();
  return Object.keys(memoire)
    .filter(c => INDEX.has(c) && memoire[c].d <= auj)
    .sort((a, b) => memoire[a].d - memoire[b].d || memoire[a].b - memoire[b].b);
}

// Révision avec moins de dix notions dues : la série est complétée, pour qu'il y ait toujours de quoi réviser. Moitié
// des notions déjà vues, les moins solides d'abord (petite boîte, révision la plus proche), moitié jamais vues au quiz,
// fiches déjà lues d'abord. Répondre juste avant l'heure compte sans faire avancer la notion (noterReponse), et une
// notion nouvelle entre dans la mémoire comme au quiz ordinaire.
function complementRevision(dues, n) {
  if (n <= 0) return [];
  const prises = new Set(dues), lues = new Set(lire("fichesLues", []) || []);
  const vues = Object.keys(memoire).filter(c => INDEX.has(c) && !prises.has(c))
    .sort((a, b) => memoire[a].b - memoire[b].b || memoire[a].d - memoire[b].d);
  const nouvelles = melanger([...INDEX.keys()].filter(c => !memoire[c])).sort((a, b) => lues.has(b) - lues.has(a));
  const moitie = Math.ceil(n / 2);
  const pris = [...vues.slice(0, moitie), ...nouvelles.slice(0, n - moitie)];
  // Une des deux réserves trop courte : l'autre comble
  const reste = [...vues.slice(moitie), ...nouvelles.slice(n - moitie)];
  return melanger([...pris, ...reste.slice(0, n - pris.length)]);
}

// En révision, une question du complément le dit, avant la réponse (une notion due n'a pas d'étiquette)
function etiquetteRevision(q) {
  if (quiz.mode !== "reviser" || q.reponse) return null;
  const m = memoire[cleFiche(q.type, q.fiche)];
  if (m && m.d <= aujourdHui()) return null;
  return el("span", "etiquette", m ? "Pour consolider" : "Nouvelle notion");
}

function prochaineRevision() {
  const jours = Object.keys(memoire).filter(c => INDEX.has(c)).map(c => memoire[c].d);
  return jours.length ? Math.min(...jours) : null;
}

// Jours d'activité, pour la série de jours consécutifs
function noterActivite() {
  const jours = new Set(lire("activite", []));
  jours.add(aujourdHui());
  ecrire("activite", [...jours].sort((a, b) => a - b).slice(-400));
}

function serieDeJours() {
  const jours = new Set(lire("activite", []));
  let j = aujourdHui();
  if (!jours.has(j)) j--; // la série reste valable tant qu'on n'a pas manqué hier
  let n = 0;
  while (jours.has(j)) { n++; j--; }
  return n;
}

function statistiques() {
  let n = 0, justes = 0;
  const parCategorie = {};
  Object.entries(memoire).forEach(([cle, m]) => {
    const r = INDEX.get(cle);
    if (!r) return;
    n += m.n;
    justes += m.j;
    const c = r.fiche.categorie;
    parCategorie[c] = parCategorie[c] || { n: 0, j: 0, type: r.type };
    parCategorie[c].n += m.n;
    parCategorie[c].j += m.j;
  });
  return { n, justes, parCategorie };
}

// ===================== Questions (quiz et situation du jour) =====================

// Quatre réponses : la bonne et trois leurres du même type, deux à deux par catégorie (la bonne et un leurre de sa
// catégorie ; deux leurres d'une autre). Aucune paire de notions proches parmi les quatre. Audit des motifs (10 décembre
// 2026) : avec trois réponses d'une catégorie et un intrus, on écartait l'intrus sans lire ; et deux leurres voisins
// entre eux se désignaient l'un l'autre comme leurres (46 % de bonnes réponses sans lire la situation).
// prefere (facultatif) : fiche → vrai pour les leurres à prendre d'abord, à règles égales
function choisirOptions(type, fiche, alea = Math.random, prefere = null) {
  const proche = (a, b) => (PROCHES.get(cleFiche(type, a)) || new Set()).has(cleFiche(type, b)) || (PROCHES.get(cleFiche(type, b)) || new Set()).has(cleFiche(type, a));
  const choix = [fiche];
  const admissible = f => !choix.includes(f) && choix.every(o => !proche(o, f));
  const ordonner = liste => { const l = melanger(liste, alea); return prefere ? [...l.filter(prefere), ...l.filter(f => !prefere(f))] : l; };
  const prendre = (liste, n) => { const pris = []; for (const f of ordonner(liste)) if (pris.length < n && admissible(f)) { choix.push(f); pris.push(f); } return pris; };
  const autres = TYPES[type].fiches.filter(f => f !== fiche);
  prendre(autres.filter(f => f.categorie === fiche.categorie), 1);
  const categories = melanger([...new Set(autres.map(f => f.categorie))].filter(c => c !== fiche.categorie), alea);
  // Avec une préférence : d'abord les catégories qui comptent le plus de notions préférées (tri stable : hasard gardé à égalité)
  if (prefere) { const n = c => autres.filter(f => f.categorie === c && prefere(f)).length; categories.sort((x, y) => Math.min(2, n(y)) - Math.min(2, n(x))); }
  for (const c of categories) {
    const pris = prendre(autres.filter(f => f.categorie === c), 2);
    if (pris.length === 2) break;
    pris.forEach(f => choix.splice(choix.indexOf(f), 1));   // une catégorie seule à un leurre recréerait un intrus
  }
  prendre(autres, 4 - choix.length);   // repli : catégories trop petites
  return melanger(choix, alea);
}

function creerQuestion(type, fiche, alea = Math.random) {
  const cas = fiche.cas2 && alea() < 0.5 ? fiche.cas2 : fiche.cas;
  return { type, fiche, cas, options: choisirOptions(type, fiche, alea) };
}

// « Aucun biais » (décision du 7 décembre 2026) : pour ne pas apprendre à voir des biais partout, chaque question des
// séries de quiz propose aussi « aucune erreur ici », en dernier ; et chaque question a, indépendamment, une chance sur
// huit d'être une situation saine (champ saine de la fiche à laquelle elle ressemble). Ni leur nombre ni leur place
// dans la série ne sont fixes : on ne peut pas deviner quand il y en a une.
let PART_SAINES = 1 / 8;   // « let » : les bancs la mettent à 0 pour garder des séries prévisibles
const AUCUNE_ERREUR = {
  biais: { id: "aucun", nom: "Aucun biais : le raisonnement tient", definition: "La conclusion découle de ce qui est observé ; il n'y a pas d'erreur de jugement." },
  sophismes: { id: "aucun", nom: "Aucun sophisme : l'argument tient", definition: "Les raisons avancées soutiennent vraiment la conclusion ; il n'y a pas d'erreur de raisonnement." }
};
const estAucuneErreur = option => option === AUCUNE_ERREUR.biais || option === AUCUNE_ERREUR.sophismes;
function avecAucuneErreur(q) {
  q.options = [...q.options.filter(o => !estAucuneErreur(o)), AUCUNE_ERREUR[q.type]];
  return q;
}
// Réponse défendable (décision du 7 décembre 2026) : pour certaines situations, une seconde notion se défend vraiment
// (DEFENDABLES, donnees.js : « type:id#n » → [notion défendable, explication], n = rang de la situation parmi cas, cas2
// et casSup). Elle figure parmi les propositions et vaut un demi-point, avec une explication qualitative ; elle ne
// compte pas pour la mémoire de la notion attendue.
function defendableDe(q) {
  if (q.saine || q.voisine || q.libre || q.paire || q.inverse || typeof DEFENDABLES === "undefined") return null;
  const e = DEFENDABLES[cleFiche(q.type, q.fiche) + "#" + (situationsDe(q.fiche).indexOf(q.cas) + 1)];
  const r = e && INDEX.get(e[0]);
  return r && r.type === q.type ? { fiche: r.fiche, explication: e[1] } : null;
}
// La notion défendable prend la place d'un leurre, sinon elle ne serait jamais proposée (les leurres évitent les
// notions proches)
function proposerDefendable(q) {
  const d = defendableDe(q);
  if (!d || q.options.includes(d.fiche)) return q;
  const leurres = q.options.map((o, i) => i).filter(i => q.options[i] !== q.fiche && !estAucuneErreur(q.options[i]));
  q.options = [...q.options];
  q.options[leurres[Math.floor(Math.random() * leurres.length)]] = d.fiche;
  return q;
}
// Demi-points : « 7,5 » en français
const nombreBonnes = n => Number.isInteger(n) ? pluriel(n, "bonne réponse", "bonnes réponses")
  : T(n < 2 ? "{0} bonne réponse" : "{0} bonnes réponses", LANGUE === "en" ? String(n) : String(n).replace(".", ","));

// La réponse attendue : « aucune erreur » pour une situation saine, la notion sinon
const reponseAttendue = q => q.inverse ? q.juste : q.paire ? (q.paire.fiche === q.fiche ? MEME_ERREUR : ERREURS_DIFFERENTES) : q.saine ? AUCUNE_ERREUR[q.type] : q.fiche;
function questionSaine(type, fiche) {
  return avecAucuneErreur({ type, fiche, cas: fiche.saine.cas, options: choisirOptions(type, fiche), saine: true });
}

// Focus porté sur un texte (verdict, consigne, titre) quand le contrôle actionné disparaît ou se désactive : sinon il
// tombait sur BODY, le clavier perdait sa place et le lecteur d'écran ne lisait rien. Sans défilement (montrer() s'en
// charge) ; pas d'anneau sur un texte (style.css, « .focus-texte »).
function focusSur(e) {
  if (!e) return;
  e.tabIndex = -1;
  e.classList.add("focus-texte");
  e.focus({ preventScroll: true });
}

// Filet commun aux ateliers : un bouton touché disparaît ou se désactive (« Valider », « Voir le bilan », « Commencer »)
// sans que l'atelier déplace le focus. On le porte sur ce qui vient d'apparaître : la correction, sinon le score, un
// titre, une consigne ; à défaut, l'en-tête de la question. Les éléments présents avant le clic sont écartés.
(function garderLeFocus() {
  const CIBLES = [".verdict", ".grand-score", "h2, h3", ".consigne, .cas", ".quiz-entete span"];
  let avant = null;
  document.addEventListener("click", e => {
    const vue = e.target.closest && e.target.closest("main > section");
    avant = vue && e.target.closest("button") ? { vue, deja: new Set(vue.querySelectorAll(CIBLES.join(", "))) } : null;
  }, true);
  // Le bouton a souvent déjà quitté la page quand le clic remonte jusqu'ici : la vue est retenue dès la capture
  document.addEventListener("click", () => {
    if (!avant) return;
    const { vue, deja } = avant;
    avant = null;
    setTimeout(() => {
      const a = document.activeElement;
      if (a && a !== document.body && a.isConnected && !a.disabled) return;
      if (!vue.isConnected || vue.hidden) return;
      for (const sel of CIBLES) {
        const nouveau = [...vue.querySelectorAll(sel)].find(x => x.offsetParent !== null && (!deja.has(x) || sel === ".quiz-entete span"));
        if (nouveau) return focusSur(nouveau);
      }
    }, 0);
  });
})();

// Affiche une question dans « carte ». « surReponse(option) » est appelé au premier clic ;
// « actions(zone) » ajoute les boutons de suite sous la correction.
// Avec « q.certitude », la certitude est demandée entre le choix et la correction ;
// « surReponse(option, certitude) » reçoit alors "sur", "plutot" ou "hasard".
function rendreQuestion(carte, q, reponseDejaDonnee, surReponse, actions) {
  if (q.libre) return rendreQuestionLibre(carte, q, reponseDejaDonnee, surReponse, actions);
  carte.style.setProperty("--c", "#2a8a5c");
  carte.appendChild(el("p", "consigne", q.consigne || TYPES[q.type].consigneQuiz));
  if (q.inverse) carte.append(el("p", "etiquette", q.fiche.nom), el("p", "cas", q.cas));
  else if (q.paire) carte.append(el("p", "etiquette", "Situation A"), el("p", "cas", q.cas), el("p", "etiquette", "Situation B"), el("p", "cas", q.paire.cas));
  else carte.appendChild(el("p", "cas", q.cas));

  const boutons = q.options.map((option, i) => {
    const b = el("button", "choix");
    b.append(el("kbd", null, String(i + 1)), el("span", null, option.nom));
    b.addEventListener("click", () => {
      if (carte.dataset.repondu) return;
      if (!q.certitude) {
        corriger(surReponse(option) || option);   // surReponse renvoie le choix enregistré si la partie a été jouée ailleurs
        return;
      }
      carte.dataset.repondu = "1";
      boutons.forEach(x => { x.disabled = true; });
      b.classList.add("choisi");
      demanderCertitude(option);
    });
    carte.appendChild(b);
    return b;
  });

  function demanderCertitude(option) {
    const bloc = el("div", "certitude");
    bloc.appendChild(el("p", "consigne", "Votre certitude ?"));
    const rangee = el("div", "certitude-boutons");
    NIVEAUX_CERTITUDE.forEach(([niveau, libelle], k) => {
      const b = el("button", "bouton secondaire");
      b.dataset.niveau = niveau;
      b.append(el("kbd", null, String(7 + k)), el("span", null, libelle));
      b.addEventListener("click", () => {
        bloc.remove();
        corriger(surReponse(option, niveau) || option);
      });
      rangee.appendChild(b);
    });
    bloc.appendChild(rangee);
    carte.appendChild(bloc);
    montrer(bloc);
    focusSur(bloc.querySelector(".consigne"));   // le choix vient d'être désactivé : Tab mène aux trois certitudes
  }

  function corriger(option) {
    carte.dataset.repondu = "1";
    const attendue = reponseAttendue(q);
    const juste = option === attendue;
    const defendable = !juste && defendableDe(q);
    const demi = !!defendable && option === defendable.fiche;
    // La couleur de la catégorie n'apparaît qu'après la réponse, pour ne pas donner d'indice
    carte.style.setProperty("--c", COULEURS[q.fiche.categorie]);
    boutons.forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("choisi");
      if (q.options[i] === attendue) b.classList.add("juste");
      else if (q.options[i] === option) b.classList.add(demi ? "defendable" : "faux");
    });
    const retour = el("div", "retour-quiz");
    if (q.saine) retour.append(...correctionSaine(q, option, juste));
    else if (q.paire) retour.append(...correctionPaire(q, juste));
    else if (q.inverse) retour.append(...correctionInverse(q, option, juste));
    else if (demi) retour.append(el("p", "verdict juste", T("Réponse défendable, un demi-point : {0}.", option.nom)), el("p", null, defendable.explication),
      el("p", "source", T("La réponse attendue : {0}. {1}", q.fiche.nom, q.fiche.definition)));
    else retour.append(
      el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Bonne réponse : {0}.", q.fiche.nom) : T("Réponse attendue : {0}.", q.fiche.nom)),
      el("p", null, q.fiche.definition)
    );
    if (!q.saine && !q.paire) retour.appendChild(casReelQuiz(q.fiche));
    if (!juste && !q.saine && !q.paire && !q.inverse && !demi) retour.appendChild(el("p", "source", estAucuneErreur(option)
      ? "Vous n'avez pas vu d'erreur : il y en avait une, et c'est elle que la notion décrit."
      : T("Votre réponse, « {0} », désigne autre chose : {1}", option.nom, option.definition)));
    // Duel entre notions proches : ce qui les distingue, et les deux fiches
    if (q.voisine) {
      const p = el("p", "distinction");
      // Le texte de la paire : celui de la fiche qui nomme l'autre (duel joué dans le sens inverse : celui de la voisine)
      const versVoisine = q.fiche.distinction && (INDEX.get(q.fiche.distinction[0]) || {}).fiche === q.voisine.fiche;
      p.append(el("strong", null, "Ce qui les distingue : "), document.createTextNode(typo((versVoisine ? q.fiche : q.voisine.fiche).distinction[1])));
      retour.appendChild(p);
      const liens = el("div", "voir-aussi");
      [[q.type, q.fiche], [q.voisine.type, q.voisine.fiche]].forEach(([t, f]) => liens.appendChild(lienVers("#" + t + "/" + f.id, f.nom)));
      retour.appendChild(liens);
    }
    const indice = q.saine || q.paire ? null : boutonIndice(carte, q);
    if (indice) retour.appendChild(indice);
    const zoneActions = el("div", "actions");
    actions(zoneActions);
    retour.appendChild(zoneActions);
    carte.appendChild(retour);
    // Le verdict à l'écran sans défiler, et le focus dessus (Entrée passe ensuite à la suite) ; pas au réaffichage
    if (!reponseDejaDonnee) { montrer(retour); focusSur(retour.querySelector(".verdict")); }
  }

  if (reponseDejaDonnee) corriger(reponseDejaDonnee);
}

// Correction du mode « Notion → situation » : la situation attendue, par son numéro (la couleur seule ne suffit pas),
// et la notion qu'illustrait la situation choisie
function correctionInverse(q, option, juste) {
  const rang = q.options.indexOf(q.juste) + 1;
  const elements = [el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Bonne réponse : la situation {0}.", rang) : T("Réponse attendue : la situation {0}.", rang))];
  if (!juste) {
    const p = el("p", "source");
    p.append(texteNoeud(T("Celle que vous avez choisie illustre une autre notion : ")), lienVers("#" + q.type + "/" + option.fiche.id, option.fiche.nom), texteNoeud(". " + option.fiche.definition));
    elements.push(p);
  }
  return elements;
}

// Correction d'une situation saine : pourquoi le raisonnement tient, et la notion à laquelle il ressemblait
function correctionSaine(q, option, juste) {
  const elements = [
    el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Bonne réponse : {0}.", AUCUNE_ERREUR[q.type].nom) : T("Réponse attendue : {0}.", AUCUNE_ERREUR[q.type].nom)),
    el("p", null, q.fiche.saine.explication)];
  const proche = el("p", "source");
  proche.append(texteNoeud(juste ? "Elle ressemblait à : " : "Elle ressemblait à la notion que vous avez vue, sans la commettre : "),
    lienVers("#" + q.type + "/" + q.fiche.id, q.fiche.nom), texteNoeud(". " + q.fiche.definition));
  elements.push(proche);
  if (!juste && option !== q.fiche) elements.push(el("p", "source", T("Votre réponse, « {0} », désigne autre chose : {1}", option.nom, option.definition)));
  return elements;
}

// « Même erreur ? » : la notion de chaque situation, et ce qui fait leur structure commune ou différente
function correctionPaire(q, juste) {
  const attendue = reponseAttendue(q), meme = attendue === MEME_ERREUR;
  const elements = [el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Bonne réponse : {0}.", attendue.nom) : T("Réponse attendue : {0}.", attendue.nom))];
  const ligne = (etiquette, f) => {
    const p = el("p");
    p.append(texteNoeud(etiquette), lienVers("#" + q.type + "/" + f.id, f.nom), texteNoeud(". " + f.definition));
    return p;
  };
  if (meme) elements.push(ligne(T("Les deux situations : "), q.fiche), el("p", "source", "Deux décors différents, une même structure : c'est elle qu'il faut reconnaître, pas le décor."));
  else elements.push(ligne(T("Situation A : "), q.fiche), ligne(T("Situation B : "), q.paire.fiche), el("p", "source", q.paire.fiche.categorie === q.fiche.categorie
    ? "Deux notions de la même famille, qui se ressemblent en surface : ce qui compte est la structure du raisonnement."
    // Repli de serieMemeErreur quand toute la famille est voisine (ad hominem) : l'autre notion vient d'une autre famille
    : "Deux erreurs différentes : ce qui compte est la structure du raisonnement, pas le décor."));
  return elements;
}

// Après la correction, le cas réel du jour de la notion (celebreDuJour) : la situation inventée trouve son pendant
// dans l'histoire. Fragment vide pour une fiche sans cas.
function casReelQuiz(fiche) {
  const [texte] = celebreDuJour(fiche);
  if (!texte) return document.createDocumentFragment();
  const p = el("p", "cas-reel");
  p.append(el("strong", null, "Dans la réalité : "), texteNoeud(texte));
  return p;
}

// ===================== Trouver l'indice =====================
// Après la correction, la situation se découpe en passages (après chaque virgule ou ponctuation) : on touche
// celui qui trahit la notion. INDICES (indices.js) donne le passage attendu, pour les champs cas et cas2.
function boutonIndice(carte, q) {
  const numero = q.cas === q.fiche.cas ? 1 : q.cas === q.fiche.cas2 ? 2 : 0;
  const indice = numero && INDICES[cleFiche(q.type, q.fiche) + "#" + numero];
  const p = carte.querySelector("p.cas");
  if (!indice || !p) return null;
  // typo() ne fait que remplacer des espaces par des espaces insécables : les positions restent les mêmes
  const espaces = t => t.replace(/[\u00a0\u202f]/g, " ");
  const texte = p.textContent;
  const debut = espaces(texte).indexOf(espaces(indice));
  if (debut < 0) return null;
  const fin = debut + indice.length;
  const b = el("button", "bouton secondaire", "Trouver l'indice");
  b.addEventListener("click", () => {
    const consigne = el("p", "consigne", "Touchez le passage qui trahit la notion.");
    b.replaceWith(consigne);
    // Coupure après une ponctuation suivie d'une espace, sauf si une autre ponctuation suit (« ! » ») ;
    // « 4,7 » n'est pas coupé
    const morceaux = [];
    let courant = "";
    for (let i = 0; i < texte.length; i++) {
      courant += texte[i];
      if (/\s/.test(texte[i]) && /[,;:.!?»”]/.test(texte[i - 1] || "") && i + 1 < texte.length && !/[»”!?;:]/.test(texte[i + 1])) {
        morceaux.push(courant);
        courant = "";
      }
    }
    if (courant) morceaux.push(courant);
    // Phrase sans ponctuation intérieure : un passage par mot
    if (morceaux.length < 3) morceaux.splice(0, morceaux.length, ...texte.match(/\S+\s*/g));
    p.replaceChildren();
    let pos = 0;
    // Un passage est un <span> qui joue le rôle de bouton, pas un <button> : Safari affiche toujours un bouton comme un
    // bloc (même en display: inline), qui ne passe pas à la ligne avec le texte et rogne l'espace final : « réunion,un ».
    // L'espace qui suit le passage reste hors de lui, en texte simple.
    const passages = morceaux.map(m => {
      const s = el("span", "passage");
      const mot = m.replace(/\s+$/, "");
      s.textContent = mot;
      s.setAttribute("role", "button");
      s.tabIndex = 0;
      s.dataset.debut = pos;
      s.dataset.fin = pos + m.length;
      pos += m.length;
      s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); s.click(); } });
      s.addEventListener("click", () => {
        const touche = Number(s.dataset.debut) < fin && Number(s.dataset.fin) > debut;
        // La situation, avec l'indice surligné
        p.replaceChildren();
        p.append(document.createTextNode(texte.slice(0, debut)), el("mark", "indice"), document.createTextNode(texte.slice(fin)));
        p.querySelector("mark").textContent = texte.slice(debut, fin);
        consigne.replaceWith(el("p", "verdict " + (touche ? "juste" : "faux"), touche ? "Bien vu : l'indice est surligné." : "Ce passage-là ne trahit pas la notion ; l'indice est surligné."));
        annoncer(touche ? "Bien vu." : "L'indice est surligné.");
      });
      p.appendChild(s);
      if (mot.length < m.length) p.appendChild(document.createTextNode(m.slice(mot.length)));
      return s;
    });
    passages[0].focus();
  });
  return b;
}

// ===================== Journal des repérages =====================
// « Je l'ai repéré » : l'utilisateur note qu'il a rencontré la notion dans la vie courante, avec une note facultative.
// reperages : [{ cle, j (jour), note }], les 300 derniers.
function journalReperage(cle) {
  const bloc = el("div", "reperage");
  const dessiner = () => {
    bloc.replaceChildren();
    const miens = lire("reperages", []).filter(r => r.cle === cle);
    const bouton = el("button", "bouton secondaire", "Je l'ai repéré");
    const note = el("input", "champ");
    note.placeholder = "Où ? (facultatif)";
    note.setAttribute("aria-label", "Où avez-vous repéré cette notion ? (facultatif)");
    note.maxLength = 140;
    bouton.addEventListener("click", () => {
      const tous = lire("reperages", []);
      tous.push({ cle, j: aujourdHui(), note: note.value.trim() });
      ecrire("reperages", tous.slice(-300));
      noterActivite();
      gagner("reperage", 0);
      annoncer("Repérage noté.");
      dessiner();
    });
    const ligne = el("div", "ligne");
    ligne.append(note, bouton);
    bloc.append(el("p", "consigne", "Dans la vie courante"), ligne);
    if (miens.length) {
      const dernier = miens[miens.length - 1];
      const date = new Date(dernier.j * 86400000).toLocaleDateString(LOCALE, { day: "numeric", month: "long", timeZone: "UTC" });
      bloc.appendChild(el("p", "source", (miens.length === 1 ? T("Repéré 1 fois, la dernière fois le {0}", date) : T("Repéré {0} fois, la dernière fois le {1}", miens.length, date)) + (dernier.note ? " : « " + dernier.note + " »" : "") + "."));
    }
  };
  dessiner();
  return bloc;
}

// ===================== Réponse libre =====================
// Toutes les appellations d'une fiche, sans accents, majuscules ni ponctuation : son nom et ses autres noms
const sansPonctuation = t => normaliser(t).replace(/[^a-z0-9]+/g, " ").trim();
const appellations = fiche => [fiche.nom, ...(fiche.autresNoms || "").split(",")].map(sansPonctuation).filter(Boolean);

// La fiche que désigne une réponse tapée, ou null
function ficheDeReponse(texte) {
  const t = sansPonctuation(texte);
  if (!t) return null;
  for (const r of INDEX.values()) if (appellations(r.fiche).includes(t)) return r.fiche;
  return null;
}

// Fiches proposées pendant la saisie : celles dont une appellation commence par le texte tapé, puis celles qui le contiennent
function suggestionsFiches(texte) {
  const t = sansPonctuation(texte);
  if (t.length < 2) return [];
  const fiches = [...INDEX.values()];
  const debut = fiches.filter(r => appellations(r.fiche).some(a => a.startsWith(t) || a.split(" ").some(m => m.startsWith(t))));
  const dedans = fiches.filter(r => !debut.includes(r) && appellations(r.fiche).some(a => a.includes(t)));
  return [...debut, ...dedans].slice(0, 6);
}

function rendreQuestionLibre(carte, q, reponseDejaDonnee, surReponse, actions) {
  carte.style.setProperty("--c", "#2a8a5c");
  carte.append(el("p", "consigne", "Quelle notion ? Tapez son nom"), el("p", "cas", q.cas));
  const bloc = el("div", "reponse-libre");
  const ligne = el("div", "ligne");
  const champ = el("input", "champ");
  champ.type = "text";
  champ.autocomplete = "off";
  champ.spellcheck = false;
  champ.placeholder = "Nom du biais ou du sophisme";
  const idListe = "suggestions-" + Math.random().toString(36).slice(2, 8);
  champ.setAttribute("role", "combobox");
  champ.setAttribute("aria-label", "Nom de la notion");
  champ.setAttribute("aria-autocomplete", "list");
  champ.setAttribute("aria-controls", idListe);
  champ.setAttribute("aria-expanded", "false");
  const valider = el("button", "bouton", "Valider");
  valider.dataset.valider = "1";
  ligne.append(champ, valider);
  const liste = el("ul", "suggestions");
  liste.id = idListe;
  liste.setAttribute("role", "listbox");
  liste.hidden = true;
  bloc.append(ligne, liste);
  carte.appendChild(bloc);
  let proposees = [], active = -1;

  const montrerSuggestions = () => {
    proposees = suggestionsFiches(champ.value);
    active = -1;
    liste.replaceChildren();
    proposees.forEach((r, k) => {
      const li = el("li", null, r.fiche.nom);
      li.id = idListe + "-" + k;
      li.setAttribute("role", "option");
      li.addEventListener("mousedown", e => { e.preventDefault(); choisir(k); });
      liste.appendChild(li);
    });
    liste.hidden = !proposees.length;
    champ.setAttribute("aria-expanded", String(!!proposees.length));
  };
  const surligner = k => {
    active = k;
    [...liste.children].forEach((li, i) => { li.classList.toggle("active", i === k); li.setAttribute("aria-selected", String(i === k)); });
    if (k >= 0) champ.setAttribute("aria-activedescendant", idListe + "-" + k); else champ.removeAttribute("aria-activedescendant");
  };
  const choisir = k => {
    champ.value = proposees[k].fiche.nom;
    liste.hidden = true;
    champ.setAttribute("aria-expanded", "false");
    champ.focus();
  };
  champ.addEventListener("input", montrerSuggestions);
  champ.addEventListener("keydown", e => {
    if (liste.hidden || !proposees.length) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      surligner((active + (e.key === "ArrowDown" ? 1 : proposees.length - 1)) % proposees.length);
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      e.stopPropagation();   // Entrée choisit la suggestion ; une seconde Entrée valide
      choisir(active);
    } else if (e.key === "Escape") {
      liste.hidden = true;
      champ.setAttribute("aria-expanded", "false");
    }
  });
  valider.addEventListener("click", () => {
    if (!champ.value.trim()) { champ.focus(); return; }
    const reponse = ficheDeReponse(champ.value) || { nom: champ.value.trim() };
    corriger(surReponse(reponse) || reponse);
  });

  function corriger(reponse) {
    carte.dataset.repondu = "1";
    champ.value = reponse.nom;
    champ.disabled = true;
    valider.remove();
    liste.hidden = true;
    const juste = reponse === q.fiche;
    carte.style.setProperty("--c", COULEURS[q.fiche.categorie]);
    const retour = el("div", "retour-quiz");
    retour.append(
      el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Bonne réponse : {0}.", q.fiche.nom) : T("Réponse attendue : {0}.", q.fiche.nom)),
      el("p", null, q.fiche.definition)
    );
    retour.appendChild(casReelQuiz(q.fiche));
    if (!juste) retour.appendChild(el("p", "source", reponse.definition
      ? T("Votre réponse, « {0} », désigne autre chose : {1}", reponse.nom, reponse.definition)
      : T("« {0} » ne correspond à aucune fiche. Les noms anglais et les autres appellations sont aussi acceptés.", reponse.nom)));
    const zoneActions = el("div", "actions");
    actions(zoneActions);
    retour.appendChild(zoneActions);
    carte.appendChild(retour);
  }
  if (reponseDejaDonnee) corriger(reponseDejaDonnee);
}

// ===================== Défi du jour =====================
// Dix questions de niveau 2 et 3, tirées de plusieurs ateliers, les mêmes pour tout le monde ce jour-là
// (generateur(aujourdHui())). Une seule tentative par jour, enregistrée dans « defiJour ».
// graine (défi libre, tirage.js) : à la place du jour, pour des questions reproductibles et partageables
// Rotation sans remise des cartes du jour : chaque stock est mélangé une fois pour toutes (graine fixe), et chaque jour
// en prend les éléments suivants ; un élément ne revient qu'après le passage de tout le stock. Le tirage indépendant de chaque jour répétait vite (défi : 3 questions sur 10 déjà vues dès le
// 3e jour). Effective à partir du 16 novembre 2026 : les cartes déjà jouées avant gardent leur contenu et leur correction.
const ROTATION_DEPUIS = 20773;
// Rotation stable, à partir du 18 novembre 2026 : l'ancienne mélangeait tout le stock d'un coup, si bien qu'ajouter un
// élément rebattait tout l'ordre (une carte revenait trop tôt, la carte du jour changeait le jour d'une publication).
// Désormais chaque élément a son propre rang, tiré de son identifiant (indépendant des autres) ; chaque jour prend, parmi
// les éléments pas encore sortis du cycle, ceux de plus petit rang ; un élément ajouté plus tard porte « depuis » (le
// numéro du jour où il entre dans le tirage) : les jours d'avant ne bougent pas, et il rejoint le cycle en cours.
// Le 16 et le 17 novembre, déjà joués, gardent l'ancien tirage (tests/rotation.py vérifie ces trois propriétés).
const ROTATION_STABLE_DEPUIS = 20775;
const ETATS_ROTATION = new Map();
// Identifiant d'un élément tiré : question (id), situation du jour (type/fiche), paire célèbre (a/b), phrase (son texte)
const cleTirage = x => typeof x === "string" ? x : x.id || (x.fiche ? x.type + "/" + x.fiche.id : x.a + "/" + x.b);
// Jour d'entrée dans le tirage : sur l'élément, ou sur la fiche d'une situation du jour (0 : présent dès le début)
const depuisTirage = x => (typeof x === "object" && (x.depuis || (x.fiche && x.fiche.depuis))) || 0;
// Rang dans [0, 1) : hachage FNV-1a de l'identifiant, du cycle et du sel (le même rang sur tous les appareils)
function rangTirage(cle, cycle, sel) {
  let h = 2166136261;
  for (const c of cle + "|" + cycle + "|" + sel) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return (h >>> 0) / 4294967296;
}
// L'ancien tirage, gardé pour les jours déjà joués avant la rotation stable
function tirageAncien(liste, n, jour, sel) {
  const ordre = melanger(liste, generateur(sel));
  return Array.from({ length: Math.min(n, liste.length) }, (_, i) => ordre[(jour * n + i) % liste.length]);
}
// nAncien : combien l'ancien tirage prenait par jour, quand l'appel en prend désormais davantage (défi : 3, puis 6)
function tirerSansRemise(liste, n, jour, sel, nAncien = n) {
  // L'ancien tirage ne voit que le stock d'origine : un élément daté (« depuis ») le rebattrait, et avec lui toute la
  // suite, qui part de ce qu'il a sorti
  const origine = liste.filter(x => !depuisTirage(x));
  if (jour < ROTATION_STABLE_DEPUIS) return tirageAncien(origine, nAncien, jour, sel);
  // Rejoué jour par jour depuis le début ; l'état atteint est gardé (même stock, même sel, même n) pour repartir de là
  const cle = sel + "|" + n + "|" + nAncien + "|" + liste.map(x => cleTirage(x) + ":" + depuisTirage(x)).join(",");
  const memo = ETATS_ROTATION.get(cle);
  // Au départ, ce que l'ancien tirage a déjà sorti (16 et 17 novembre) compte comme sorti du premier cycle, et le
  // 17 comme la veille : pas de carte redonnée dans la même semaine au passage d'une rotation à l'autre
  const anciens = () => { const jours = []; for (let j = ROTATION_DEPUIS; j < ROTATION_STABLE_DEPUIS; j++) jours.push(tirageAncien(origine, nAncien, j, sel)); return jours; };
  let { cycle, sortis, pris, j: depart } = memo && memo.j <= jour + 1 ? { ...memo, sortis: new Set(memo.sortis), pris: memo.pris.slice() }
    : (jours => ({ cycle: 0, sortis: new Set(jours.flat().map(cleTirage)), pris: (jours[jours.length - 1] || []).slice(), j: ROTATION_STABLE_DEPUIS }))(anciens());
  if (memo && memo.j - 1 === jour) return memo.pris.slice();
  // Le stock est trié par rang une fois par cycle (et quand un élément y entre) ; chaque jour parcourt cet ordre
  const cles = new Map(liste.map(x => [x, cleTirage(x)]));
  let ordre = [], ordreCycle = -1, ordreTaille = -1, debut = 0;
  const datees = liste.some(x => depuisTirage(x));
  for (let j = depart; j <= jour; j++) {
    const dispo = datees ? liste.filter(x => depuisTirage(x) <= j) : liste, hier = new Set(pris.map(x => cles.get(x)));
    pris = [];
    while (pris.length < Math.min(n, dispo.length)) {
      if (ordreCycle !== cycle || ordreTaille !== dispo.length) {
        ordre = dispo.map(x => [rangTirage(cles.get(x), cycle, sel), x]).sort((a, b) => a[0] - b[0]).map(e => e[1]);
        [ordreCycle, ordreTaille, debut] = [cycle, dispo.length, 0];
      }
      // Le début de l'ordre est déjà sorti : on repart du premier élément encore libre
      while (debut < ordre.length && sortis.has(cles.get(ordre[debut]))) debut++;
      const libre = x => !sortis.has(cles.get(x)) && !pris.includes(x);
      // Jamais la carte de la veille le lendemain, quand on peut l'éviter (au passage d'un cycle à l'autre)
      const suite = ordre.slice(debut);
      let choisi = suite.find(x => libre(x) && !hier.has(cles.get(x))) || suite.find(libre);
      if (!choisi) {
        // Cycle épuisé : un nouveau commence (vide : ce qui est sorti aujourd'hui appartient encore à l'ancien)
        cycle++;
        sortis = new Set();
        continue;
      }
      pris.push(choisi);
      sortis.add(cles.get(choisi));
    }
  }
  ETATS_ROTATION.set(cle, { cycle, sortis, pris: pris.slice(), j: jour + 1 });
  return pris;
}

function questionsDuDefi(jour, graine) {
  const alea = generateur(graine !== undefined ? graine : jour * 7 + 2026);
  // Défi libre (graine) et jours d'avant la rotation : l'ancien tirage, pour que les liens partagés gardent leurs questions
  const rotation = graine === undefined && jour >= ROTATION_DEPUIS;
  const prendre = (liste, n, sel) => rotation ? tirerSansRemise(liste, n, jour, sel) : melanger(liste, alea).slice(0, n);
  const difficiles = l => l.filter(x => (x.niveau || 1) >= 2);
  const statuts = [["authentique", "Authentique"], ["empruntee", "Empruntée"], ["deformee", "Déformée"], ["apocryphe", "Inventée ou mal attribuée"]];
  // Ordre des options tiré à part : les défis déjà partagés gardent les mêmes questions
  const aleaOrdre = generateur((graine !== undefined ? graine : jour * 7 + 2026) + 1);
  const monde = prendre(difficiles(MONDE), 3, 11).map(m => melangerOptions({ texte: m.question, options: m.options, juste: m.juste, explication: m.explication }, aleaOrdre));
  // Rotation stable : six tirées, sans celles qui sont le vrai ou faux du jour à deux jours près, les trois premières gardées
  // (la même affirmation sortait parfois le même jour au défi et sur l'accueil)
  // (défis libres partagés par lien et jours d'avant la rotation stable : tirage inchangé)
  const stable = rotation && jour >= ROTATION_STABLE_DEPUIS;
  const voisins = stable ? new Set([-2, -1, 0, 1, 2].map(k => vraiFauxDuJour(jour + k).id)) : new Set();
  const vfTirees = stable ? tirerSansRemise(difficiles(VRAI_FAUX), 6, jour, 13, 3) : prendre(difficiles(VRAI_FAUX), 3, 13);
  const vfGardees = stable ? [...vfTirees.filter(a => !voisins.has(a.id)), ...vfTirees.filter(a => voisins.has(a.id))].slice(0, 3) : vfTirees;
  const vf = vfGardees.map(a => ({ consigne: "Cette affirmation est-elle vraie ou fausse ?", texte: a.texte, options: ["Vrai", "Faux"], juste: a.vrai ? 0 : 1, explication: a.explication }));
  const citations = prendre(difficiles(CITATIONS), 2, 17).map(c => ({ consigne: "Cette citation est-elle authentique, empruntée, déformée ou inventée ?", texte: T("« {0} » — attribuée à {1}", T(c.texte), c.auteur), options: statuts.map(([, l]) => l), juste: statuts.findIndex(([st]) => st === c.statut), explication: c.explication }));
  const chrono = prendre(PAIRES_CELEBRES, 2, 19).map(p => {
    const [a, b] = melanger([evenement(p.a), evenement(p.b)], alea);
    return { texte: "Lequel a eu lieu en premier ?", options: [a.nom, b.nom], juste: momentEvenement(a) < momentEvenement(b) ? 0 : 1, explication: p.note };
  });
  return melanger([...monde, ...vf, ...citations, ...chrono], alea);
}

// Les trois cartes du jour faites (situation, défi, vrai ou faux) : un bonus, une fois par jour
function gagnerTroisCartes() {
  // La pièce du jour remplace le défi quand son drapeau est levé
  const j = aujourdHui(), s = lire("jour", null), d = lire(PIECE_VISIBLE ? "pieceJour" : "defiJour", null), v = lire("vfJour", null);
  if (s && s.jour === j && d && d.jour === j && v && v.j === j) gagner("trois-cartes", 0);
}

// Une question du défi (du jour ou libre) : choix, correction, explication
function questionDeDefi(q, zone, fini) {
  if (q.consigne) zone.appendChild(el("p", "consigne", q.consigne));
  zone.appendChild(el("p", "cas", q.texte));
  const boutons = q.options.map((texte, k) => {
    const b = boutonChoix(texte, k);
    b.addEventListener("click", () => {
      boutons.forEach(x => { x.disabled = true; });
      boutons[q.juste].classList.add("juste");
      if (k !== q.juste) b.classList.add("faux");
      const retour = el("div", "retour-quiz");
      retour.append(el("p", "verdict " + (k === q.juste ? "juste" : "faux"), k === q.juste ? T("Juste.") : T("Réponse : {0}.", T(q.options[q.juste]))), paragraphe(q.explication));
      zone.appendChild(retour);
      fini(k === q.juste, retour);
    });
    zone.appendChild(b);
    return b;
  });
}

function carteDefiDuJour() {
  const jour = aujourdHui();
  const carte = el("article", "carte defi-jour");
  carte.style.setProperty("--c", "#a8432e");
  const date = new Date().toLocaleDateString(LOCALE, { day: "numeric", month: "long" });
  const texteDePartage = score => T("Défi Esprit critique du {0} : {1} / 10.", date, score) + " " + location.origin + location.pathname;
  const memo = lire("defiJour", null);

  const resultat = score => {
    carte.replaceChildren();
    carte.append(el("h2", null, "Défi du jour"), el("p", "grand-score", score + " / 10"),
      el("p", "source", "Un nouveau défi demain, le même pour tout le monde."));
    const partager = el("button", "bouton secondaire", "Partager mon résultat");
    partager.addEventListener("click", async () => {
      const texte = texteDePartage(score);
      try {
        if (navigator.share) { await navigator.share({ text: texte }); return; }
        await navigator.clipboard.writeText(texte);
        annoncer(T("Résultat copié : {0}", texte));
      } catch (erreur) {
        if (erreur && erreur.name === "AbortError") return;
        annoncer(texte);
      }
    });
    // Défier quelqu'un : un défi libre (questions fixées par son numéro), à jouer puis à envoyer avec son score
    const defier = lienVers("#defi/" + grainePourDefi(), "Défier un ami", "bouton secondaire");
    carte.append(partager, defier, lienVers("#defi/perso", "Créer un défi sur mesure", "lien-texte"));
  };

  if (memo && memo.jour === jour) { resultat(memo.score); return carte; }
  carte.append(el("h2", null, "Défi du jour : dix questions difficiles"),
    el("p", "source", "Monde en chiffres, vrai ou faux, citations et chronologie, aux niveaux 2 et 3. Une seule tentative par jour, et les mêmes questions pour tout le monde."));
  const commencer = el("button", "bouton", "Relever le défi");
  commencer.addEventListener("click", () => {
    const zone = el("div");
    carte.replaceChildren();
    // Partie en cours : le changement de jour (minuit, retour sur la page) attend qu'elle soit finie pour redessiner
    carte.classList.add("partie-en-cours");
    carte.append(el("h2", null, "Défi du jour"), zone);
    // La tentative compte dès le début (0 / 10 si la partie est quittée) : sinon, recharger la page après avoir lu les
    // corrections permettait de rejouer le défi en connaissant les réponses (audit du 10 décembre 2026, T7)
    ecrire("defiJour", { jour, score: 0 });
    derouler(zone, questionsDuDefi(jour), questionDeDefi, resultats => {
      carte.classList.remove("partie-en-cours");
      const score = resultats.filter(Boolean).length;
      ecrire("defiJour", { jour, score });
      noterActivite();
      gagner("defi-jour", score);
      gagnerTroisCartes();
      resultat(score);
      carte.scrollIntoView({ block: "start" });
    });
  });
  carte.appendChild(commencer);
  return carte;
}

// ===================== Accueil =====================

function situationDuJour() {
  const jour = aujourdHui();
  const toutes = [...INDEX.values()];
  const alea = generateur(jour * 7919 + 17);
  const tire = toutes[Math.floor(alea() * toutes.length)];
  const { type, fiche } = jour >= ROTATION_DEPUIS ? tirerSansRemise(toutes, 1, jour, 23)[0] : tire;
  return creerQuestion(type, fiche, alea);
}

// L'emblème de Müller-Lyer en grand : toucher le dessin révèle que les deux traits ont la même longueur.
// Mêmes classes que l'emblème de l'en-tête (embleme-trait, embleme-ailette, embleme-guide, revele).
function ouverture() {
  const bloc = el("div", "ouverture");
  const bouton = el("button", "ouverture-dessin");
  bouton.setAttribute("aria-pressed", "false");
  bouton.setAttribute("aria-label", "Vérifier : afficher des repères verticaux aux extrémités des traits");
  const dessin = svg("svg", { viewBox: "0 0 40 28", class: "embleme", "aria-hidden": "true" });
  dessin.append(svg("path", { class: "embleme-guide", d: "M10 2v24M30 2v24" }), svg("path", { class: "embleme-trait", d: "M10 8h20M10 20h20" }),
    svg("path", { class: "embleme-ailette", d: "M10 8 5 3M10 8l-5 5M30 8l5-5M30 8l5 5M10 20l5-5M10 20l5 5M30 20l-5-5M30 20l-5 5" }));
  bouton.appendChild(dessin);
  bouton.addEventListener("click", () => {
    const revele = dessin.classList.toggle("revele");
    bouton.setAttribute("aria-pressed", String(revele));
    if (revele) annoncer("Les repères le montrent : les deux traits ont la même longueur.");
  });
  const texte = el("p", null, "Ces deux traits ont la même longueur.");
  texte.appendChild(el("small", null, "Le savoir ne change rien à ce que l'on voit : c'est tout le problème des biais. Touchez pour vérifier."));
  bloc.append(bouton, texte);
  return bloc;
}

// Piège de l'ouverture (décision du 7 décembre 2026) : un fait vrai, donné sans source sur le ton assuré d'un « Le
// saviez-vous ? » ordinaire, rien ne signale le test. Quelle que soit la réaction, la carte révèle qu'on vient de croire
// le site sur parole, puis donne la source. Jamais de faux fait : qui part avant la révélation n'emporte rien de faux.
// Une seule fois par visiteur (profil.piege garde la réaction).
// Fait et source contre-vérifiés le 7 décembre 2026 (tests/propositions-gt-sources-3.md, vf-tardigrade-espace) :
// Jönsson et al. (2008), Current Biology, 18, R729-R731 ; ESA, mission Foton-M3, septembre 2007.
function carteSaviezVous() {
  if ((lire("profil", {}) || {}).piege) return null;
  const carte = el("article", "carte saviez-vous");
  carte.append(el("h2", null, "Le saviez-vous ? Des animaux ont survécu dans le vide spatial, sans aucune protection."),
    el("p", null, "En 2007, des chercheurs ont exposé de minuscules animaux au vide de l'espace, pendant un vol en orbite autour de la Terre. Une partie d'entre eux a survécu. C'est scientifiquement démontré."));
  const actions = el("div", "actions");
  [["etonne", "Étonnant !"], ["savait", "Je le savais"], ["source", "D'où vient ce fait ?"]].forEach(([reaction, texte]) => {
    const b = el("button", "bouton secondaire", texte);
    b.type = "button";
    b.addEventListener("click", () => reveler(reaction));
    actions.appendChild(b);
  });
  carte.appendChild(actions);
  function reveler(reaction) {
    ecrire("profil", { ...(lire("profil", {}) || {}), piege: reaction });
    actions.remove();
    const doute = reaction === "source";
    const titre = el("h3", null, doute ? "Bon réflexe : c'était la bonne question." : "Vous venez de nous croire sur parole.");
    titre.tabIndex = -1;
    const suite = el("div", "actions");
    suite.append(lienVers("#guide/cas", "Les cas célèbres et leurs sources", "bouton secondaire"), lienSignaler(T("Le saviez-vous ?")));
    carte.append(titre,
      el("p", null, doute ? "Nous n'avions donné aucune source, exprès : ce « Le saviez-vous ? » était un test. Vous l'avez passé."
        : "Ce fait est vrai. Mais nous n'avions donné aucune source : rien ne vous permettait de le savoir. Un site qui se trompe, ou qui veut tromper, a exactement le même ton assuré."),
      el("p", "source", "Source : Jönsson et al. (2008), Current Biology, 18 ; Agence spatiale européenne, mission Foton-M3. Ces animaux sont des tardigrades, longs de moins d'un millimètre."),
      el("p", null, "Sur ce site, chaque fait porte sa source. Ne nous croyez pas sur parole : vérifiez-nous, et signalez ce qui cloche."),
      suite);
    titre.focus();
    annoncer(titre.textContent);
  }
  return carte;
}

// Bouton du quiz sur l'accueil : « Reprendre » seulement si une série est vraiment en cours dans cette visite (elle ne
// survit pas à un rechargement) ; sinon « Continuer » promettait une reprise et relançait une série neuve
function libelleEntreeQuiz() {
  if (quiz.serie.length && quiz.index > 0 && quiz.index < quiz.serie.length) return T("Reprendre le quiz : question {0} sur {1}", quiz.index + 1, quiz.serie.length);
  const gardee = !quiz.serie.length ? lire("quizEnCours", null) : null;   // série gardée avant un rechargement
  if (gardee && gardee.j === aujourdHui() && Array.isArray(gardee.q) && gardee.index < gardee.q.length) return T("Reprendre le quiz : question {0} sur {1}", gardee.index + 1, gardee.q.length);
  return Object.keys(memoire).length ? T("Une nouvelle série de quiz") : T("Commencer le quiz : 10 situations");
}

function afficherAccueil() {
  const zone = $("vue-accueil");
  zone.replaceChildren();
  if (modeSobre()) {
    zone.classList.remove("large");
    // La présentation demandée (lien du guide) reste accessible en mode sobre, au-dessus de l'accueil réduit
    if (location.hash === "#accueil/presentation") zone.appendChild(carteBienvenue(true));
    afficherAccueilSobre(zone);
    return;
  }
  zone.classList.add("large");
  const date = new Date().toLocaleDateString(LOCALE, { weekday: "long", day: "numeric", month: "long" });
  const resultats = lire("resultatsAteliers", {});
  const nouveau = !lire("activite", []).length && !Object.keys(formeDe(resultats) === "objet" ? resultats : {}).length;

  // 1. Ouverture : la date, la série de jours, l'action principale du moment
  const tete = el("div", "accueil-tete");
  const serie = serieDeJours();
  const ligneDate = el("p", "date-du-jour", date.charAt(0).toUpperCase() + date.slice(1));
  if (serie > 0) ligneDate.appendChild(el("span", "serie-jours", serie > 1 ? T("{0} jours d'affilée", serie) : T("1 jour d'affilée")));
  // Salutation du jour (profil.js) : l'avatar du joueur à gauche de la date, du titre et de la phrase ; le toucher mène
  // au choix du personnage
  const salut = salutation(nouveau);
  // Nouveau venu : le titre dit ce qu'est le site (le plus lourd de l'écran ne disait que bonjour) ; la salutation
  // rejoint la ligne de la date. Ensuite, le titre redevient la salutation du jour (DESIGN.md, « Accueil »)
  if (nouveau) ligneDate.appendChild(texteNoeud(". " + salut.titre));
  const avatar = lienVers("#profil/reglages", undefined, "lien-avatar");
  avatar.setAttribute("aria-label", T("Modifier votre personnage"));
  avatar.appendChild(personnageDuJoueur(88));
  const textesSalut = el("div", "salut-textes");
  textesSalut.append(ligneDate, el("h1", "page-titre salut", nouveau ? T("Repérer les biais et les sophismes") : salut.titre), el("p", "salut-phrase", salut.phrase));
  const ligneSalut = el("div", "salut-accueil");
  ligneSalut.append(avatar, textesSalut);
  tete.appendChild(ligneSalut);
  // Nouveau visiteur (aucune activité, aucun atelier) : l'accueil en trois écrans (profil.js), sinon l'emblème en grand.
  // #accueil/presentation (bouton ci-dessous, lien du guide) le rouvre à la demande
  const presentation = location.hash === "#accueil/presentation";
  const bienvenue = nouveau || presentation ? carteBienvenue(presentation) : null;
  // Le sommaire chiffré du site est passé dans le guide (phraseDuSite) : sous la salutation, il faisait une seconde
  // phrase d'explication sous un titre (demande du propriétaire, décembre 2026)
  const appel = el("div", "appel-action");
  // Nouveau venu : l'action principale tout de suite, au-dessus de la présentation (elle n'apparaissait qu'à son
  // 4e écran). Même effet que le bouton de la présentation : le parcours devient actif, la présentation est close
  if (nouveau) {
    const commencer = lienVers("#parcours/jour", T("Commencer : découverte, jour {0}", 1), "bouton");
    commencer.addEventListener("click", () => { ecrire("profil", { ...(lire("profil", {}) || {}), accueilFait: true }); });
    appel.append(commencer, lienVers("#quiz", "Plutôt le quiz", "bouton secondaire"));
    tete.appendChild(appel);
  }
  if (bienvenue) tete.appendChild(bienvenue);
  else if (nouveau) tete.appendChild(ouverture());
  // Les cinq premiers jours d'activité, un bouton pour revoir la présentation ; ensuite, elle reste dans le guide
  else if (lire("activite", []).length < 5) tete.appendChild(lienVers("#accueil/presentation", "Présenter le site", "bouton secondaire presenter-site"));
  const nbAReviser = clesAReviser().length;
  // Le parcours du jour (dans « Le programme du jour », plus bas) a pris la place de l'action du parcours thématique
  // et du bouton « Suivre un parcours » ; sa prochaine étape thématique entre dans le plan (créneau « Découvrir »)
  if (nouveau) { /* appel déjà posé, au-dessus de la présentation */ }
  else appel.appendChild(nbAReviser
    ? lienVers("#quiz/reviser", T("Réviser les notions dues ({0})", nbAReviser), "bouton")
    : lienVers("#quiz", libelleEntreeQuiz(), "bouton"));
  if (!nouveau) appel.appendChild(lienVers("#" + (lire("typeFiches", "biais") === "sophismes" ? "sophismes" : "biais"), T("Parcourir les {0} fiches", BIAIS.length + SOPHISMES.length), "bouton secondaire"));
  if (!nouveau) tete.appendChild(appel);
  zone.appendChild(tete);

  // 2. Le programme du jour : les trois cartes quotidiennes, avec leur état ; puis deux colonnes sur ordinateur
  const q = situationDuJour();
  const memo = lire("jour", null);
  const dejaRepondu = memo && memo.jour === aujourdHui() ? q.options.find(o => o.id === memo.choix) : null;
  const defi = lire("defiJour", null), vf = lire("vfJour", null);
  const colonnes = el("div", "deux-colonnes");
  const principal = el("div", "colonne-principale");
  const laterale = el("aside", "colonne-laterale");
  laterale.setAttribute("aria-label", "L'illusion du jour, révisions et progression");
  colonnes.append(principal, laterale);
  const carteJour = el("article", "carte");
  const carteDefi = PIECE_VISIBLE ? cartePieceDuJour() : carteDefiDuJour(), carteVF = carteVraiFauxDuJour();
  const piece = PIECE_VISIBLE ? lire("pieceJour", null) : null;
  const programme = programmeDuJour([
    ["Situation du jour", !!dejaRepondu, carteJour],
    PIECE_VISIBLE ? ["La pièce du jour", !!(piece && piece.jour === aujourdHui()), carteDefi] : ["Défi du jour", !!(defi && defi.jour === aujourdHui()), carteDefi],
    ["Vrai ou faux du jour", !!(vf && vf.j === aujourdHui()), carteVF]
  ]);

  // Situation du jour : la même pour tout le monde, une par jour
  carteJour.appendChild(el("h2", null, "Situation du jour"));
  rendreQuestion(carteJour, q, dejaRepondu, option => {
    if (dejaJoueAilleurs("jour", m => m.jour)) return q.options.find(o => o.id === lire("jour").choix);   // jouée dans un autre onglet : corriger la réponse enregistrée
    ecrire("jour", { jour: aujourdHui(), choix: option.id });
    enregistrerReponse(cleFiche(q.type, q.fiche), option === q.fiche);
    gagner("situation-jour", option === q.fiche);
    gagnerTroisCartes();
  }, actions => {
    actions.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, "Lire la fiche", "bouton secondaire"));
    actions.appendChild(lienVers("#quiz", "Continuer au quiz", "bouton"));
  });
  // Nouveau venu : la situation d'abord (une question à moins de deux écrans, au lieu de deux), le programme ensuite.
  // Le Grand test (45 à 60 minutes, grand-test-interface.js) passe après les trois cartes du jour, pour tout le monde
  // Découverte allégée (décision du 7 décembre 2026) : tant que le visiteur n'a rien fait, l'accueil se limite aux deux
  // boutons, à la présentation, à la situation du jour et au « Le saviez-vous ? » ; le reste vient après sa première
  // activité (une réponse suffit)
  if (nouveau) principal.append(carteJour, el("p", "source suite-accueil", "Après votre première réponse, l'accueil s'enrichit : la pièce du jour, le vrai ou faux, les révisions et votre progression."));
  else principal.append(programme, carteJour);
  const piege = carteSaviezVous();
  if (piege) principal.appendChild(piege);
  // Défi du jour, puis vrai ou faux du jour
  if (!nouveau) {
    principal.append(carteDefi, carteVF);
    const vu = carteVuAilleurs();   // après le vrai ou faux : rien ne le distingue d'une autre activité du jour
    if (vu) principal.appendChild(vu);
    if (typeof GRAND_TEST_VISIBLE !== "undefined" && GRAND_TEST_VISIBLE) principal.appendChild(carteGrandTest());
  }
  zone.appendChild(colonnes);

  // Révisions
  const dues = clesAReviser().length;
  const carteRevision = el("article", "carte");
  carteRevision.style.setProperty("--c", "#2a8a5c");
  if (dues > 0) {
    carteRevision.appendChild(el("h2", null, T("{0} à revoir aujourd'hui", pluriel(dues, "notion"))));
    carteRevision.appendChild(el("p", "source", "Les notions reviennent après 1, 3, 7, 14 puis 30 jours, tant que vous y répondez correctement le jour venu. Une bonne réponse avant ce jour compte, mais ne fait pas avancer la notion : c'est l'espacement qui aide à retenir."));
    const b = el("button", "bouton", "Réviser maintenant");
    b.addEventListener("click", () => lancerQuiz("reviser"));
    carteRevision.appendChild(b);
  } else if (Object.keys(memoire).length === 0) {
    carteRevision.append(dessinVide(), el("h2", null, "Pas encore de révision"));
    carteRevision.appendChild(el("p", "source", "Chaque notion rencontrée au quiz est ensuite reprogrammée : plus tôt si vous vous trompez, plus tard si vous répondez juste."));
    const b = el("button", "bouton", "Commencer une série");
    b.addEventListener("click", () => lancerQuiz("tout"));
    carteRevision.appendChild(b);
  } else {
    const prochaine = prochaineRevision() - aujourdHui();
    carteRevision.appendChild(el("h2", null, "Aucune révision aujourd'hui"));
    carteRevision.appendChild(el("p", "source", prochaine === 1 ? T("Prochaine révision demain.") : T("Prochaine révision dans {0} jours.", prochaine)));
    const b = el("button", "bouton secondaire", "Une série de découverte");
    b.addEventListener("click", () => lancerQuiz("tout"));
    carteRevision.appendChild(b);
  }
  // Rappels dans l'agenda : un événement par jour où au moins une notion est due, sur 60 jours
  const programmees = Object.keys(memoire).filter(c => INDEX.has(c));
  if (programmees.length) {
    const agenda = el("button", "bouton secondaire", "Ajouter mes révisions à mon agenda");
    agenda.addEventListener("click", () => exporterRevisions());
    // Les deux boutons dans une même rangée : même largeur, côte à côte quand ils tiennent, l'un sous l'autre sinon
    const rangee = el("div", "actions actions-revision");
    rangee.append(carteRevision.lastChild, agenda);
    carteRevision.append(rangee, el("p", "source", "Le fichier reflète les révisions prévues aujourd'hui ; il ne se met pas à jour ensuite. Le refaire après quelques séries."));
  }
  // Visiteur sans aucune progression : ni maîtrise à 0, ni tuiles à 0 (comme l'état vide unique du profil) ; elles
  // viennent à la première activité. Une fiche marquée acquise ou une notion au quiz suffit à les montrer
  const vierge = nouveau && !acquis.size && !Object.keys(memoire).length;
  if (!vierge) [carteProgressionAccueil(), carteBilanSemaine()].forEach(c => { if (c) laterale.appendChild(c); });
  // « Au hasard » dans la colonne principale : les deux colonnes finissent à peu près ensemble sur ordinateur
  if (!nouveau) {
    principal.appendChild(carteAuHasard());
    laterale.append(carteIllusionDuJour(), carteRevision);
  }

  // Progression
  const stats = statistiques();
  const carteProgression = el("article", "carte");
  carteProgression.appendChild(el("h2", null, "Votre progression"));
  const tuiles = el("div", "tuiles");
  [
    [acquis.size + " / " + INDEX.size, T("fiches acquises")],
    [stats.n ? Math.round(100 * stats.justes / stats.n) + PC : "—", stats.n ? T("de réussite sur {0}", pluriel(stats.n, "réponse")) : T("de réussite au quiz")],
    [String(serieDeJours()), serieDeJours() > 1 ? T("jours d'affilée") : T("jour d'affilée")]
  ].forEach(([nombre, libelle]) => {
    const t = el("div", "tuile");
    t.append(el("span", "tuile-nombre", nombre), el("span", "tuile-libelle", libelle));
    tuiles.appendChild(t);
  });
  carteProgression.appendChild(tuiles);

  const categories = Object.entries(stats.parCategorie)
    .filter(([, s]) => s.n >= 3)
    .sort((a, b) => a[1].j / a[1].n - b[1].j / b[1].n);
  if (categories.length > 0) {
    carteProgression.appendChild(el("p", "consigne", "À renforcer en priorité"));
    categories.slice(0, 4).forEach(([nom, s]) => {
      const ligne = el("div", "barre-ligne");
      ligne.style.setProperty("--c", COULEURS[nom]);
      ligne.appendChild(el("div", "barre-nom", T("{0} ({1}) : {2} % de réussite", nom, TYPES[s.type].singulier, Math.round(100 * s.j / s.n))));
      const fond = el("div", "barre-fond");
      const barre = el("div", "barre");
      barre.style.width = Math.max(2, 100 * s.j / s.n) + "%";
      barre.style.background = COULEURS[nom];
      fond.appendChild(barre);
      ligne.appendChild(fond);
      carteProgression.appendChild(ligne);
    });
  } else {
    carteProgression.appendChild(el("p", "source", "Après quelques séries de quiz, vos catégories les plus fragiles apparaîtront ici."));
  }
  if (!vierge) laterale.appendChild(carteProgression);

  // Suggestions
  const suggestions = [];
  const derniere = INDEX.get(lire("derniereFiche", ""));
  if (derniere) suggestions.push(["#" + derniere.type + "/" + derniere.fiche.id, "Reprendre la lecture", derniere.fiche.nom, numeroFiche(derniere.type, derniere.fiche)]);
  const conseil = atelierConseille();
  if (conseil) suggestions.push([conseil.adresse, resultatAtelier(conseil.atelier.id) ? "Atelier à reprendre" : "Atelier à essayer", conseil.atelier.titre, null]);
  const nonAcquises = [...INDEX.entries()].filter(([cle]) => !acquis.has(cle));
  if (nonAcquises.length) {
    const [, r] = nonAcquises[Math.floor(generateur(aujourdHui())() * nonAcquises.length)];
    suggestions.push(["#" + r.type + "/" + r.fiche.id, "Une fiche à découvrir", r.fiche.nom, numeroFiche(r.type, r.fiche)]);
  }
  // Sous les deux colonnes : sur téléphone, après l'illusion, les révisions et la progression (ordre du brief)
  if (suggestions.length && !nouveau) {
    zone.appendChild(el("h3", "titre-bloc", "À explorer"));
    // Renvois façon index de livre (« voir B 10, Ancrage ») plutôt qu'une grille de cartes
    const liste = el("ul", "renvois");
    suggestions.forEach(([adresse, surtitre, titre, cote]) => {
      const lien = lienVers(adresse, undefined, "renvoi");
      if (cote) { cote.firstChild.textContent += ", "; lien.appendChild(cote); }
      lien.appendChild(texteNoeud(titre));
      const li = el("li");
      // « Voir » et le lien dans un même bloc : à 390 px, « Voir » ne reste pas seul en bout de ligne
      const suite = el("span", "renvoi-suite");
      suite.append(el("i", "renvoi-voir", "Voir"), " ", lien);
      li.append(el("span", "renvoi-motif", surtitre), " ", suite);
      liste.appendChild(li);
    });
    zone.appendChild(liste);
  }
}

// Le programme du jour : une case par carte quotidienne, « fait » ou « commencer » (en toutes lettres, pas seulement en
// couleur) ; toucher une case amène à sa carte
function programmeDuJour(cartes) {
  const bloc = el("nav", "programme");
  bloc.setAttribute("aria-label", "Le programme du jour");
  bloc.appendChild(el("h2", null, T("Le programme du jour : {0} sur 3", cartes.filter(([, fait]) => fait).length)));
  const liste = el("div", "programme-cases");
  cartes.forEach(([titre, fait, carte]) => {
    const b = el("button", "programme-case" + (fait ? " fait" : ""));
    b.type = "button";
    // « Commencer » : la ligne entière ouvre l'activité ; le nom accessible dit l'activité et son état d'un seul tenant
    const etat = fait ? "Fait" : "Commencer";
    b.append(el("span", "programme-titre", titre), el("span", "programme-etat", etat));
    b.setAttribute("aria-label", typo(T("{0} : {1}", T(titre), T(etat))));
    b.addEventListener("click", () => {
      carte.scrollIntoView({ behavior: animationsReduites() ? "auto" : "smooth", block: "start" });
      const cible = carte.querySelector("button:not(:disabled), a");
      if (cible) cible.focus({ preventScroll: true });
    });
    liste.appendChild(b);
  });
  bloc.appendChild(liste);
  // Le parcours du jour, fondu dans le même bloc (décision du propriétaire : un seul « programme du jour ») ; un
  // nouveau venu ne voit la liste qu'après sa première activité (accueil allégé)
  if (lire("activite", []).length) bloc.appendChild(parcoursJourAccueil());
  return bloc;
}

// Carte « Vrai ou faux du jour » de l'accueil
// Carte du jour déjà jouée dans un autre onglet (la page affichée date d'avant) : la réponse enregistrée est gardée ;
// la remplacer permettait de rejouer en connaissant la correction et comptait la notion deux fois (audit, T6)
function dejaJoueAilleurs(cle, jourDe) { const m = lire(cle, null); return !!m && jourDe(m) === aujourdHui(); }

// Le vrai ou faux du jour (aussi écarté du défi du même jour et des jours voisins)
function vraiFauxDuJour(jour) {
  return jour >= ROTATION_DEPUIS ? tirerSansRemise(VRAI_FAUX, 1, jour, 29)[0] : VRAI_FAUX[Math.floor(generateur(jour * 104729 + 3)() * VRAI_FAUX.length)];
}
function carteVraiFauxDuJour() {
  const jour = aujourdHui();
  const a = vraiFauxDuJour(jour);
  const memo = lire("vfJour", null);
  const carte = el("article", "carte vf-jour");
  carte.style.setProperty("--c", "#5b5bb5");
  carte.appendChild(el("h2", null, "Vrai ou faux du jour"));
  carte.appendChild(el("p", "cas", a.texte));
  const boutons = [["Vrai", true], ["Faux", false]].map(([texte, valeur]) => {
    const b = el("button", "choix", texte);
    b.addEventListener("click", () => {
      if (dejaJoueAilleurs("vfJour", m => m.j)) return focusSur(corriger(lire("vfJour").r).querySelector(".verdict"));
      ecrire("vfJour", { j: jour, id: a.id, r: valeur });
      gagner("vf-jour", valeur === a.vrai);
      gagnerTroisCartes();
      focusSur(corriger(valeur).querySelector(".verdict"));   // les deux boutons sont désactivés : le focus va au verdict
    });
    carte.appendChild(b);
    return b;
  });
  function corriger(valeur) {
    const juste = valeur === a.vrai;
    boutons.forEach(b => { b.disabled = true; });
    boutons[a.vrai ? 0 : 1].classList.add("juste");
    if (!juste) boutons[valeur ? 0 : 1].classList.add("faux");
    const retour = el("div", "retour-quiz");
    retour.append(el("p", "verdict " + (juste ? "juste" : "faux"), juste ? (a.vrai ? T("Bonne réponse : c'est vrai.") : T("Bonne réponse : c'est faux.")) : (a.vrai ? T("Eh non : c'est vrai.") : T("Eh non : c'est faux."))),
      el("p", null, a.explication), el("p", "source", T("Source : {0}.", T(a.source))));
    const actions = el("div", "actions");
    actions.appendChild(lienVers("#chiffres/vrai-faux", "Douze autres, avec votre degré de certitude", "bouton secondaire"));
    retour.appendChild(actions);
    carte.appendChild(retour);
    return retour;
  }
  if (memo && memo.j === jour && memo.id === a.id) corriger(memo.r);
  return carte;
}

// ===================== Vu ailleurs (transfert) =====================
// Transfert (priorité 3, décision du 7 décembre 2026) : un court document fictif (TRANSFERT, donnees.js), présenté
// comme on le croiserait ailleurs, sans nommer de notion. Il ne vient qu'une fois la notion bien retenue (boîte 3 ou
// plus : au moins deux bonnes réponses espacées, donc des jours après la première rencontre) : c'est la mesure
// différée. Un document par jour, jamais deux fois le même ; certains sont sains, pour ne pas apprendre que « quelque
// chose cloche » toujours. transfert : id → { j : jour, r : 0 manqué, 1 erreur vue mais pas nommée, 2 juste }
function documentVuAilleurs(jour) {
  if (typeof TRANSFERT === "undefined") return null;
  const faits = lire("transfert", {});
  const duJour = TRANSFERT.find(d => faits[d.id] && faits[d.id].j === jour);
  if (duJour) return duJour;
  const libres = TRANSFERT.filter(d => !faits[d.id] && INDEX.has(d.cle) && ((memoire[d.cle] || {}).b || 0) >= 3);
  return libres.length ? melanger(libres, generateur(jour * 104729 + 7))[0] : null;
}

// choisi : un document imposé (section « Transférer » d'un parcours terminé, parcours.js) au lieu de celui du jour
function carteVuAilleurs(choisi) {
  const jour = aujourdHui(), d = choisi || documentVuAilleurs(jour);
  if (!d) return null;
  const { type, fiche } = INDEX.get(d.cle);
  const carte = el("article", "carte vu-ailleurs");
  carte.style.setProperty("--c", "#8a5a2b");
  carte.append(el("h2", null, "Vu ailleurs"), el("p", "source", T("{0}, document fictif", d.genre)));
  d.texte.split("\n").forEach(ligne => carte.appendChild(el("p", "cas", ligne)));
  carte.appendChild(el("p", "consigne", "Qu'en pensez-vous ?"));
  const boutons = [];
  // Déjà répondu dans un autre onglet : montrer cette réponse-là, sans l'écraser
  const dejaFait = () => { const f = lire("transfert", {})[d.id]; return f && f.j === jour ? f : null; };
  const bouton = (texte, action) => { const b = el("button", "choix", texte); b.addEventListener("click", () => dejaFait() ? (marquer(dejaFait().c), focusSur(corriger(dejaFait().r).querySelector(".verdict"))) : action()); carte.appendChild(b); boutons.push(b); return b; };
  // c : bouton de la première étape (« t » ça tient, « c » quelque chose cloche), pour le remarquer après rechargement
  function finir(r, c) {
    ecrire("transfert", { ...lire("transfert", {}), [d.id]: { j: jour, r, c } });
    noterActivite();
    focusSur(corriger(r).querySelector(".verdict"));
  }
  // Mauvaise réponse à la première étape : l'autre bouton marqué juste, sinon la bonne réponse ne se voyait pas
  const tient = bouton("Ça tient", () => { tient.classList.add(d.saine ? "juste" : "faux"); if (!d.saine) cloche.classList.add("juste"); finir(d.saine ? 2 : 0, "t"); });
  const cloche = bouton("Quelque chose cloche", () => {
    cloche.classList.add(d.saine ? "faux" : "choisi");
    if (d.saine) { tient.classList.add("juste"); return finir(0, "c"); }
    // Seconde étape : nommer l'erreur, parmi des notions de la même famille (comme au quiz), ou avouer ne pas savoir
    boutons.forEach(b => { b.disabled = true; });
    carte.appendChild(el("p", "consigne", "Laquelle ?"));
    // Leurres pris d'abord parmi les notions bien retenues (boîte 3 ou plus), comme la bonne : sinon la seule notion
    // maîtrisée des quatre était la réponse (72 à 93 %, audit des motifs du 10 décembre 2026)
    const memoire = lire("memoire", {});
    const options = choisirOptions(type, fiche, generateur(jour), f => ((memoire[cleFiche(type, f)] || {}).b || 0) >= 3);
    // La bonne notion marquée juste, le choix erroné marqué faux : sans cela, une mauvaise réponse ne se voyait pas
    const nommer = (b, r) => { finir(r, "c"); boutonsNoms.forEach(([x, o]) => { if (o === fiche) x.classList.add("juste"); }); if (r < 2 && b) b.classList.add("faux"); };
    const boutonsNoms = options.map(o => { const b = bouton(o.nom, () => nommer(b, o === fiche ? 2 : 1)); return [b, o]; });
    focusSur(boutonsNoms[0][0]);
    bouton("Je ne saurais pas la nommer", () => nommer(null, 1));
  });
  function corriger(r) {
    boutons.forEach(b => { b.disabled = true; });
    const verdict = d.saine ? (r ? T("Bien vu : ce document tient.") : T("Fausse alerte : ce document tient."))
      : r === 2 ? T("Bien vu : {0}.", fiche.nom) : r === 1 ? T("Il y avait bien une erreur : {0}.", fiche.nom) : T("Quelque chose clochait : {0}.", fiche.nom);
    const retour = el("div", "retour-quiz");
    retour.append(el("p", "verdict " + (r ? "juste" : "faux"), verdict), el("p", null, d.explication),
      el("p", "source", d.saine ? "Certains documents de cette rubrique ne contiennent aucune erreur : savoir le dire compte autant que repérer une erreur."
        : "Vous aviez rencontré cette notion dans sa fiche. La reconnaître ailleurs, des jours plus tard et sans qu'on vous l'annonce, c'est ce qu'on appelle le transfert."));
    const actions = el("div", "actions");
    actions.appendChild(lienVers("#" + type + "/" + fiche.id, d.saine ? "La fiche à laquelle il ressemblait" : "Relire la fiche", "bouton secondaire"));
    retour.appendChild(actions);
    carte.appendChild(retour);
    return retour;
  }
  // Réponse déjà donnée aujourd'hui (rechargement, autre onglet) : remarquer le bouton choisi comme au premier clic
  const marquer = c => {
    if (c === "t") { tient.classList.add(d.saine ? "juste" : "faux"); if (!d.saine) cloche.classList.add("juste"); }
    else if (c === "c") { cloche.classList.add(d.saine ? "faux" : "juste"); if (d.saine) tient.classList.add("juste"); }
  };
  const fait = lire("transfert", {})[d.id];
  if (fait && fait.j === jour) { marquer(fait.c); corriger(fait.r); }
  return carte;
}

// ===================== Fiches =====================

const etat = {
  type: lire("typeFiches", "biais"),               // dernier type consulté
  recherche: "",
  categorie: { biais: "Toutes", sophismes: "Toutes" }, // "Toutes", une catégorie ou "À revoir"
  defilement: { biais: 0, sophismes: 0 }
};
if (!TYPES[etat.type]) etat.type = "biais";

// Numéro de catalogue : « B 10 » à l'écran, « Biais numéro 10 » pour les lecteurs d'écran
function numeroFiche(type, f, classe) {
  const n = el("span", classe);
  n.append(el("span", null, (type === "biais" ? "B" : "S") + "\u00a0" + f.num), el("span", "invisible", type === "biais" ? T("Biais numéro {0}, ", f.num) : T("Sophisme numéro {0}, ", f.num)));
  n.firstChild.setAttribute("aria-hidden", "true");
  return n;
}

// Recherche par numéro : « B 10 », « b10 », « S7 »
function rechercheNumero(q) {
  const m = q.match(/^([bs])\s*(\d+)$/);
  return m ? { type: m[1] === "b" ? "biais" : "sophismes", num: Number(m[2]) } : null;
}
function correspondRecherche(type, f, q) {
  const n = rechercheNumero(q);
  return n ? n.type === type && f.num === n.num : texteRecherche(f).includes(q);
}

// La barre de recherche de l'en-tête filtre la liste des fiches quand celle-ci est affichée (pas de menu déroulant) ;
// ailleurs, elle cherche dans tout le site (recherche.js)
function rechercheDansFiches() {
  return !$("vue-fiches").hidden && !$("outils-liste").hidden;
}

function texteRecherche(f) {
  return normaliser([f.nom, f.autresNoms || "", f.definition, f.categorie, f.source, f.celebre || "", f.celebre2 || ""].join(" "));
}

function fichesFiltrees(type) {
  const q = normaliser(etat.recherche.trim());
  const cat = etat.categorie[type];
  return TYPES[type].fiches.filter(f => {
    if (cat === "À revoir" && acquis.has(cleFiche(type, f))) return false;
    if (cat !== "Toutes" && cat !== "À revoir" && f.categorie !== cat) return false;
    return !q || correspondRecherche(type, f, q);
  });
}

function afficherSegment(type) {
  const zone = $("segment-type");
  zone.replaceChildren();
  Object.entries(TYPES).forEach(([t, conf]) => {
    const a = lienVers("#" + t, undefined, t === type ? "actif" : "");
    a.append(texteNoeud(conf.pluriel + " "), el("small", null, String(conf.fiches.length)));
    if (t === type) a.setAttribute("aria-current", "page");
    zone.appendChild(a);
  });
}

function afficherFiltres(type) {
  const zone = $("filtres");
  zone.replaceChildren();
  ["Toutes", ...TYPES[type].categories.map(c => c.nom), "À revoir"].forEach(nom => {
    const puce = el("button", "puce" + (etat.categorie[type] === nom ? " active" : ""));
    puce.setAttribute("aria-pressed", String(etat.categorie[type] === nom));   // le filtre actif, sans se fier à la couleur
    if (COULEURS[nom]) {
      puce.style.setProperty("--c", COULEURS[nom]);
      puce.style.setProperty("--sur-c", "#ffffff");
      puce.appendChild(el("span", "pastille"));
    }
    puce.appendChild(texteNoeud(nom));
    puce.addEventListener("click", () => {
      etat.categorie[type] = nom;
      const auClavier = document.activeElement === puce;
      afficherFiltres(type);
      afficherListe(type);
      // Les puces sont redessinées : sans cela, le focus clavier retombait au début de la page
      if (auClavier) zone.querySelector(".puce.active")?.focus();
    });
    zone.appendChild(puce);
  });
}

function afficherListe(type) {
  const zone = $("liste");
  zone.replaceChildren();
  $("vue-fiches").classList.remove("large");
  const fiches = fichesFiltrees(type);

  if (fiches.length === 0) {
    const autre = type === "biais" ? "sophismes" : "biais";
    const q = normaliser(etat.recherche.trim());
    const ailleurs = q ? TYPES[autre].fiches.filter(f => correspondRecherche(autre, f, q)).length : 0;
    zone.appendChild(el("p", "vide", etat.categorie[type] === "À revoir" && !q
      ? "Toutes les fiches de cette section sont acquises."
      : "Aucune fiche ne correspond."));
    if (ailleurs) {
      const p = el("p", "vide");
      const lien = lienVers("#" + autre, T("{0} parmi les {1}", pluriel(ailleurs, "résultat"), TYPES[autre].pluriel.toLowerCase()));
      lien.addEventListener("click", () => { etat.garderRecherche = true; });
      p.appendChild(lien);
      zone.appendChild(p);
    }
    return;
  }

  TYPES[type].categories.forEach(cat => {
    const groupe = fiches.filter(f => f.categorie === cat.nom);
    if (groupe.length === 0) return;
    const bloc = el("section", "groupe");
    bloc.style.setProperty("--c", cat.couleur);
    const entete = el("div", "groupe-entete");
    const nom = el("div", "groupe-nom");
    nom.append(glypheCategorie(cat), texteNoeud(cat.nom), el("span", "nombre", String(groupe.length)));
    entete.append(nom, el("p", "groupe-description", cat.description));
    const liste = el("div", "groupe-liste");
    groupe.forEach(f => {
      const ligne = lienVers("#" + type + "/" + f.id, undefined, "ligne-fiche");
      const corps = el("span", "lf-corps");
      const nom = el("span", "lf-nom");
      nom.append(numeroFiche(type, f, "lf-num"), texteNoeud(f.nom));
      // Le titre de la dernière fiche ouverte se prolonge en titre de sa page (et inversement) : même nom de transition
      if (cleFiche(type, f) === lire("derniereFiche", "")) nom.style.setProperty("view-transition-name", "titre-fiche");
      corps.append(nom, el("span", "lf-def", f.definition));
      const etatFiche = el("span", "lf-etat", acquis.has(cleFiche(type, f)) ? "✓" : "");
      if (acquis.has(cleFiche(type, f))) etatFiche.setAttribute("aria-label", "acquise");
      ligne.append(corps, etatFiche);
      liste.appendChild(ligne);
    });
    bloc.append(entete, liste);
    zone.appendChild(bloc);
  });
}

function majProgression(type) {
  const fiches = TYPES[type].fiches;
  const n = fiches.filter(f => acquis.has(cleFiche(type, f))).length;
  $("texte-progression").textContent = n + " / " + fiches.length + " acquises";
  $("jauge").style.width = (100 * n / fiches.length) + "%";
}

// Le schéma d'un argument, composé comme en logique : les prémisses l'une sous l'autre, un trait, puis la conclusion
// (ligne qui commence par « Donc » ou « Alors » ; « So », « Then » ou « Therefore » en anglais). Les lettres majuscules isolées, avec une éventuelle apostrophe
// (P'), sont les variables, en italique (<var>).
function schemaArgument(lignes) {
  const bloc = el("div", "forme");
  let conclusion = false;
  lignes.forEach(ligne => {
    const p = el("p");
    if (!conclusion && (LANGUE === "en" ? /^(So|Then|Therefore)\b/ : /^(Donc|Alors)\b/).test(ligne)) { p.className = "conclusion"; conclusion = true; }
    // Sans recherche arrière dans l'expression régulière (absente de Safari avant la version 16.4)
    const texte = typo(ligne);
    let pos = 0;
    for (const m of texte.matchAll(/(^|[^\p{L}'’])([A-Z](?:['’′](?!\p{L}))?)(?![\p{L}'’])/gu)) {
      const debut = m.index + m[1].length;
      p.append(document.createTextNode(texte.slice(pos, debut)), el("var", null, m[2]));
      pos = debut + m[2].length;
    }
    p.appendChild(document.createTextNode(texte.slice(pos)));
    bloc.appendChild(p);
  });
  return bloc;
}

// Une section de fiche : un intertitre h3 (facultatif) et son contenu ; rien si le contenu est vide
// Un seul cas célèbre par fiche, pour ne pas la surcharger : celebre et celebre2 alternent d'un jour à l'autre,
// décalés par le numéro de la fiche pour qu'elles ne changent pas toutes ensemble. Le même cas toute la journée (on le
// retrouve en revenant), et les deux vus en deux jours, ce qu'un tirage au hasard ne garantit pas. Rend [texte, source].
function celebreDuJour(fiche) {
  return fiche.celebre2 && (aujourdHui() + fiche.num) % 2 ? [fiche.celebre2, fiche.celebre2Source] : [fiche.celebre, fiche.celebreSource];
}

// Le cas du jour, suivi de sa source quand elle est enregistrée (null sans cas : creerSection n'affiche rien)
function blocCelebre(fiche) {
  const [texte, source] = celebreDuJour(fiche);
  if (!texte || !source) return texte || null;
  const bloc = el("div");
  bloc.append(el("p", "celebre", texte), el("p", "source", T("Source : {0}.", source)));
  return bloc;
}

function creerSection(titre, contenu, classe) {
  if (!contenu) return null;
  const s = el("div", "section");
  if (titre) s.appendChild(el("h3", null, titre));
  s.appendChild(typeof contenu === "string" ? el("p", classe, contenu) : contenu);
  return s;
}

// Un groupe de sections, sous un intertitre h2 (sans intertitre : le groupe de tête, qui suit le chapô).
// Un groupe sans aucune section ne s'affiche pas.
function ajouterGroupe(parent, titre, sections) {
  const presentes = sections.filter(Boolean);
  if (!presentes.length) return null;
  const groupe = el(titre ? "section" : "div", titre ? "groupe-fiche" : "tete-fiche");
  if (titre) groupe.appendChild(el("h2", null, titre));
  // Groupe de tête : intertitre réservé aux lecteurs d'écran (h1, h2, puis h3), placé dans la première section pour
  // ne rien changer aux marges
  else presentes[0].prepend(el("h2", "invisible", "L'essentiel"));
  groupe.append(...presentes);
  parent.appendChild(groupe);
  return groupe;
}

function niveauMemoire(b) {
  const n = el("span", "niveau");
  n.setAttribute("aria-label", "niveau " + b + " sur 5");
  for (let i = 1; i <= 5; i++) n.appendChild(el("i", i <= b ? "plein" : null));
  return n;
}

function afficherFiche(type, fiche) {
  const cle = cleFiche(type, fiche);
  const conf = TYPES[type];
  const zone = $("liste");
  zone.replaceChildren();
  // Sur ordinateur large : la carte (colonne de lecture) et un rail collant à côté
  $("vue-fiches").classList.add("large");
  // Carte ouverte depuis une partie : le retour naturel est la partie, au point où on l'a laissée
  if (partieMiseDeCote) zone.appendChild(lienVers(partieMiseDeCote.adresse, T("Retour à la partie : {0}", T(partieMiseDeCote.titre)), "lien retour"));
  else zone.appendChild(lienVers("#" + type, type === "biais" ? "Retour à la liste des biais" : "Retour à la liste des sophismes", "lien retour"));

  const carte = el("article", "carte carte-fiche a-indice");
  // Adresse imprimée au bas de la fiche (style.css, @media print) : sur papier, on retrouve la page
  carte.dataset.adresse = location.origin + location.pathname + "#" + type + "/" + fiche.id;
  carte.style.setProperty("--c", COULEURS[fiche.categorie]);

  const entete = el("div", "entete-carte");
  const badge = el("span", "badge", "✓ Acquise");
  const etiquette = el("span", "etiquette-numero");
  // L'indice « B 10 » en coin, comme sur une carte à jouer ; le badge « Acquise » suit l'étiquette
  etiquette.append(el("span", "etiquette", conf.singulier + " — " + fiche.categorie), badge);
  entete.appendChild(etiquette);
  carte.appendChild(numeroFiche(type, fiche, "numero-fiche indice-coin"));
  // En-tête de la fiche, fermé par le trait de Müller-Lyer : la définition en est le chapô
  const enteteFiche = el("div", "entete-fiche");
  const titreFiche = el("h1", "fiche-titre", fiche.nom);
  titreFiche.style.setProperty("view-transition-name", "titre-fiche");
  enteteFiche.append(entete, titreFiche);
  if (fiche.autresNoms) enteteFiche.appendChild(el("p", "autres-noms", fiche.autresNoms));
  // Étymologie : une ligne discrète sous les autres noms, seulement si elle éclaire la notion (DESIGN.md)
  if (fiche.etymologie) enteteFiche.appendChild(el("p", "etymologie", fiche.etymologie));
  enteteFiche.appendChild(el("p", "fiche-definition", fiche.definition));
  carte.appendChild(enteteFiche);

  // Le contenu en quatre temps, après le groupe de tête (schéma, illustration, mécanisme) qui suit le chapô
  let illustration = null;
  // Object.hasOwn : la clé doit être un schéma de l'objet, jamais une propriété héritée (alerte CodeQL)
  if (typeof SCHEMAS !== "undefined" && Object.hasOwn(SCHEMAS, cle)) {
    const { svg, legende } = SCHEMAS[cle]();
    const figure = el("figure", "schema");
    figure.append(svg, el("figcaption", null, legende));
    illustration = creerSection("Illustration", figure);
  }
  ajouterGroupe(carte, null, [creerSection("Schéma de l'argument", fiche.forme && schemaArgument(fiche.forme)), illustration, creerSection(conf.titreMecanisme, fiche.mecanisme)]);
  ajouterGroupe(carte, "En pratique", [creerSection("Exemple", fiche.exemple, "encadre"), creerSection("Cas célèbre", blocCelebre(fiche), "celebre")]);
  let distinction = null;
  if (fiche.distinction) {
    const [cible, texte] = fiche.distinction;
    const r = INDEX.get(cible);
    if (r) {
      // « ≠ Notion voisine », puis le critère qui les distingue ; le signe est caché aux lecteurs d'écran
      const bloc = el("div", "distinction");
      const contre = el("p", "contre");
      const signe = el("span", null, "≠ ");
      signe.setAttribute("aria-hidden", "true");
      contre.append(signe, el("span", "invisible", "À ne pas confondre avec : "), lienVers("#" + r.type + "/" + r.fiche.id, r.fiche.nom + (r.type !== type ? " (" + TYPES[r.type].singulier + ")" : "")));
      bloc.append(contre, el("p", null, texte.charAt(0).toUpperCase() + texte.slice(1)));
      distinction = creerSection("Ne pas confondre", bloc);
    }
  }
  ajouterGroupe(carte, "Se défendre", [creerSection(conf.titreParade, fiche.parade), distinction]);
  let eprouver = null;
  const ateliers = ateliersDeLaFiche(cle);
  if (ateliers.length) {
    const liste = el("div", "ateliers-fiche");
    ateliers.forEach(({ atelier, adresse }) => {
      const lien = lienVers(adresse, undefined, "atelier-lie");
      lien.style.setProperty("--c", atelier.couleur);
      const cadre = el("span", "picto-cadre petit");
      cadre.appendChild(pictogramme(atelier.picto));
      lien.append(cadre, el("span", null, atelier.titre));
      liste.appendChild(lien);
    });
    eprouver = creerSection("À éprouver soi-même", liste);
  }
  // Les exercices ont leurs propres consignes : pas d'intertitre en plus
  ajouterGroupe(carte, "S'entraîner", [creerSection(null, entrainementFiche(type, fiche)), eprouver]);
  let voirAussi = null;
  // Les liens dans les deux sens, comme PROCHES pour le quiz : une fiche citée par une autre la cite aussi
  const voisines = [...new Set([...(fiche.lies || []), ...[...INDEX].filter(([, r]) => (r.fiche.lies || []).includes(cle)).map(([k]) => k)])];
  if (voisines.length) {
    const voir = el("div", "voir-aussi");
    voisines.forEach(l => {
      const r = INDEX.get(l);
      if (r) voir.appendChild(lienVers("#" + r.type + "/" + r.fiche.id, r.fiche.nom + (r.type !== type ? " (" + TYPES[r.type].singulier + ")" : "")));
    });
    voirAussi = creerSection("Voir aussi", voir);
  }
  const signaler = el("p", "source");
  signaler.appendChild(lienSignaler(fiche.nom, T("Une erreur dans cette fiche ? Signalez-la")));
  ajouterGroupe(carte, "Aller plus loin", [creerSection("Source", fiche.source, "source"), voirAussi, creerSection(null, signaler)]);

  // Pied : acquis et mémorisation
  const pied = el("div", "pied-fiche");
  const bouton = el("button", "bouton-acquis");
  function majBouton() {
    const oui = acquis.has(cle);
    bouton.classList.toggle("oui", oui);
    bouton.textContent = oui ? "✓ Acquise — retirer" : "Marquer comme acquise";
    bouton.setAttribute("aria-pressed", String(oui));
    badge.hidden = !oui;
  }
  bouton.addEventListener("click", () => { basculerAcquis(cle); majBouton(); });
  majBouton();
  pied.appendChild(bouton);
  const m = memoire[cle];
  if (m) {
    const info = el("span", "memoire-fiche", T("Quiz : {0} / {1}", m.j, m.n) + ", " + T("mémorisation"));
    info.appendChild(niveauMemoire(m.b));
    const ecart = m.d - aujourdHui();
    info.appendChild(texteNoeud(", " + (ecart <= 0 ? T("à revoir aujourd'hui") : T("à revoir dans {0}", pluriel(ecart, "jour")))));
    pied.appendChild(info);
  }
  carte.appendChild(pied);
  const reperage = journalReperage(cle);
  carte.appendChild(reperage);
  // Indice repris tête-bêche au bas de la carte, comme sur une carte à jouer : décoratif, l'indice du haut suffit
  // aux lecteurs d'écran
  const indiceBas = el("span", "indice-bas", (type === "biais" ? "B" : "S") + " " + fiche.num);
  indiceBas.setAttribute("aria-hidden", "true");
  carte.appendChild(indiceBas);

  // Fiches précédente et suivante, dans l'ordre de la liste
  const ordre = ORDRE[type];
  const i = ordre.indexOf(fiche);
  const suivante = i < ordre.length - 1 ? ordre[i + 1] : null;
  const nav = el("nav", "suivantes");
  nav.setAttribute("aria-label", "Fiches voisines");
  if (i > 0) nav.appendChild(lienVers("#" + type + "/" + ordre[i - 1].id, T("Fiche précédente : {0}", ordre[i - 1].nom)));
  if (suivante) nav.appendChild(lienVers("#" + type + "/" + suivante.id, T("Fiche suivante : {0}", suivante.nom)));

  // Rail (ordinateur large) : sommaire des groupes, carte suivante, carte au hasard
  const allerA = cible => () => cible.scrollIntoView({ behavior: animationsReduites() ? "auto" : "smooth", block: "start" });
  const rail = el("aside", "rail-fiche");
  rail.setAttribute("aria-label", "Sommaire de la fiche");
  rail.appendChild(el("h2", "etiquette", "Sur cette fiche"));
  const sommaire = el("ul", "sommaire-fiche");
  carte.querySelectorAll("h2:not(.invisible)").forEach(h => {
    const b = el("button", "lien", h.textContent);
    b.type = "button";
    b.addEventListener("click", allerA(h));
    const li = el("li");
    li.appendChild(b);
    sommaire.appendChild(li);
  });
  rail.appendChild(sommaire);
  // Fiche étape du parcours du jour : ni carte suivante ni carte au hasard, qui faisaient sortir du parcours
  const etapeDuJour = typeof bandeauParcoursJour === "function" && !!bandeauParcoursJour("#" + type + "/" + fiche.id);
  if (suivante && !etapeDuJour) rail.appendChild(lienVers("#" + type + "/" + suivante.id, T("Carte suivante : {0}", suivante.nom), "bouton secondaire large"));
  if (!etapeDuJour) {
    const hasard = el("button", "bouton secondaire large", "Une carte au hasard");
    hasard.type = "button";
    hasard.addEventListener("click", () => tirerCarte(TIRAGE.actif ? undefined : "tout"));
    rail.appendChild(hasard);
  }
  // Image de la carte, à partager (profil.js)
  const partage = el("button", "bouton secondaire", "Partager cette carte");
  partage.type = "button";
  partage.addEventListener("click", () => partagerFiche(type, fiche).catch(e => annoncer(e.message)));
  pied.appendChild(partage);
  const miseEnPage = el("div", "fiche-mise-en-page");
  const colonne = el("div", "fiche-colonne");
  // Arrivée par un tirage au hasard (tirage.js) : bandeau de tirage et retournement ; sinon le tirage s'arrête
  const bandeau = bandeauTirage(cle);
  if (bandeau) colonne.appendChild(bandeau);
  const enParcours = typeof bandeauParcours === "function" ? bandeauParcours("#" + type + "/" + fiche.id) : null;
  if (enParcours) colonne.appendChild(enParcours);
  colonne.append(carte, nav);
  retournerALArrivee(carte);
  // Parcours en cours dont cette fiche est une étape : dire si elle compte déjà, et mener à la suite. Sans cela, l'étape
  // semblait ignorée (la lecture ne compte qu'après un temps minimal) et rien sur la fiche ne menait à la suite du parcours
  const parcoursFiche = el("div", "parcours-fiche");
  const majParcoursFiche = () => {
    // Fiche étape du parcours du jour : le même bandeau au pied (la suite après la lecture), et rien qui mène ailleurs
    const pj = typeof bandeauParcoursJour === "function" ? bandeauParcoursJour("#" + type + "/" + fiche.id) : null;
    if (pj) { parcoursFiche.replaceChildren(pj); return; }
    const d = typeof donneesParcours === "function" ? donneesParcours() : null;
    const p = d && PARCOURS.find(x => x.id === d.parcours.actif && x.etapes.includes("f:" + cle));
    if (!p) { parcoursFiche.replaceChildren(); return; }
    const lue = (d.fichesLues || []).includes(cle), suite = etapeApres("#" + type + "/" + fiche.id);
    parcoursFiche.replaceChildren(el("p", "source", lue ? T("Parcours « {0} » : fiche lue, étape validée.", T(p.titre))
      : T("Parcours « {0} » : la fiche comptera comme lue une fois son bas atteint, après un temps de lecture.", T(p.titre))));
    if (suite) parcoursFiche.appendChild(lienVers(suite.adresse, T("Continuer le parcours : {0}", suite.texte), lue ? "bouton" : "bouton secondaire"));
  };
  majParcoursFiche();
  pied.appendChild(parcoursFiche);
  // Fiche lue quand son pied est atteint (fichesLues), et pas avant une durée de lecture minimale (progression.js) :
  // descendre d'un coup au bas de la fiche ne la marque plus lue. Si l'on quitte la fiche avant, rien n'est noté.
  if ("IntersectionObserver" in window) {
    const debut = Date.now(), duree = dureeLectureMin(carte.textContent.length);
    const lecteur = new IntersectionObserver(entrees => {
      if (!entrees.some(e => e.isIntersecting)) return;
      lecteur.disconnect();
      setTimeout(() => { if (pied.isConnected) { noterFicheLue(cle); majParcoursFiche(); } }, Math.max(0, debut + duree - Date.now()));
    });
    lecteur.observe(pied);
  }
  // Mode sobre : une colonne, sans rail latéral pendant la lecture (les liens « Voir aussi » restent en fin de fiche)
  if (modeSobre()) { miseEnPage.classList.add("sans-rail"); miseEnPage.append(colonne); } else miseEnPage.append(colonne, rail);
  zone.appendChild(miseEnPage);

  // Barre d'actions collante (téléphone) : acquise, « Je l'ai repéré », carte suivante
  const barre = el("div", "barre-fiche");
  barre.setAttribute("role", "toolbar");
  barre.setAttribute("aria-label", "Actions de la fiche");
  const acquise = el("button", "bouton secondaire");
  acquise.type = "button";
  const majAcquise = () => { acquise.textContent = typo(acquis.has(cle) ? T("✓ Acquise") : T("Acquise ?")); acquise.setAttribute("aria-pressed", String(acquis.has(cle))); };
  acquise.addEventListener("click", () => { bouton.click(); majAcquise(); });
  bouton.addEventListener("click", majAcquise);
  majAcquise();
  // Libellé distinct du bouton du bas, qui enregistre : celui-ci ne fait que descendre au champ « Où ? »
  const repere = el("button", "bouton secondaire", "Repéré ?");
  repere.type = "button";
  repere.addEventListener("click", () => {
    reperage.scrollIntoView({ behavior: animationsReduites() ? "auto" : "smooth", block: "center" });
    const champ = reperage.querySelector("input");
    if (champ) champ.focus({ preventScroll: true });
  });
  barre.append(acquise, repere);
  // Pas de « Fiche suivante » sur une fiche étape du parcours du jour : la suite est celle du parcours
  if (suivante && !(typeof bandeauParcoursJour === "function" && bandeauParcoursJour("#" + type + "/" + fiche.id))) barre.appendChild(lienVers("#" + type + "/" + suivante.id, T("Fiche suivante"), "bouton"));
  colonne.appendChild(barre);

  ecrire("derniereFiche", cle);
}

// Depuis la liste : tirage parmi les fiches du type affiché (sac de tirage, bandeau sur la fiche : tirage.js)
function tirerAuHasard() {
  TIRAGE.type = etat.type;
  tirerCarte("type");
}

// ===================== Quiz =====================

const TAILLE_SERIE = 10;
const MODES_QUIZ = [["tout", "Tout"], ["biais", "Biais"], ["sophismes", "Sophismes"], ["reviser", "À réviser"], ["proches", "Notions proches"], ["meme", "Même erreur ?"], ["inverse", "Notion → situation"], ["libre", "Réponse libre"], ["chrono", "Chrono 60 s"]];
// Modes repliés sous « Autres façons de jouer » (afficherFiltresQuiz) : on y joue autrement, on n'y choisit pas quoi réviser
const MODES_QUIZ_AUTRES = ["proches", "meme", "inverse", "libre", "chrono"];
const NIVEAUX_CERTITUDE = [["sur", "Sûr"], ["plutot", "Plutôt sûr"], ["hasard", "Au hasard"]];

// Situations exclues du mode « Notions proches » : elles conviennent aussi à la notion voisine,
// la fiche étant une forme particulière de sa voisine. Détail :
// tests/paires-douteuses.md. « #1 » désigne le champ cas, « #2 » le champ cas2.
const SITUATIONS_DOUTEUSES = new Set([
  "biais:procureur#1", "biais:procureur#2", "biais:planification#1", "biais:planification#2",
  "sophismes:tu-quoque#1", "sophismes:tu-quoque#2"
]);

// Sens inverse d'une paire non réciproque (Y contre X, quand X a Y pour voisine mais pas l'inverse) : situations de Y
// qui conviendraient aussi à X, écartées après relecture (audit des motifs, 11 décembre 2026). Clé « Y#k>X ».
const DUELS_INVERSES_DOUTEUX = new Set([
  "sophismes:post-hoc#1>biais:regression-moyenne", "sophismes:post-hoc#2>biais:regression-moyenne",
  "sophismes:generalisation-hative#1>biais:taille-echantillon", "sophismes:generalisation-hative#2>biais:taille-echantillon",
  "biais:dotation#1>biais:aversion-perte", "biais:dotation#2>biais:aversion-perte",
  "biais:aversion-perte#1>biais:statu-quo", "biais:aversion-perte#2>biais:statu-quo",
  "biais:retrospectif#1>biais:resultat", "biais:disponibilite#1>biais:negativite",
  "biais:confirmation#2>biais:raisonnement-motive", "biais:surprecision#2>biais:optimisme",
  "sophismes:ad-hominem#1>sophismes:genetique", "sophismes:ad-hominem#2>sophismes:genetique"
]);

// Mode « Notions proches » : une situation de la fiche X, et deux réponses, X et sa voisine (champ distinction).
// Une paire se joue dans les deux sens : avec la seule voisine de X, X gagnait toujours sa paire quand la voisine ne
// renvoyait pas à X (40 paires sur 64 : on répondait juste en retenant le gagnant de chaque paire, audit des motifs).
// Priorité aux paires jamais jouées ou souvent confondues ; une situation ne revient pas deux fois dans une série.
function serieDeDuels() {
  const duels = lire("duels", {});
  // clePaire : la fiche qui nomme l'autre, sous laquelle le résultat du duel est rangé (noterDuel)
  const candidat = (cle, type, fiche, voisine, garder, clePaire = cle) => {
    const situations = [[fiche.cas, 1], [fiche.cas2, 2]].filter(([cas, k]) => cas && !SITUATIONS_DOUTEUSES.has(cle + "#" + k) && garder(k));
    if (!situations.length) return null;
    const [n, j] = duels[clePaire] || [0, 0];
    return { cle, type, fiche, voisine, situations, poids: (n ? j / n : -0.5) + Math.random() * 1.2 };
  };
  const parFiche = [...INDEX.entries()].flatMap(([cle, { type, fiche }]) => {
    const cleVoisine = fiche.distinction && fiche.distinction[0], voisine = cleVoisine && INDEX.get(cleVoisine);
    if (!voisine) return [];
    const direct = candidat(cle, type, fiche, voisine, () => true);
    const reciproque = voisine.fiche.distinction && voisine.fiche.distinction[0] === cle;
    const inverse = reciproque ? null : candidat(cleVoisine, voisine.type, voisine.fiche, { type, fiche },
      k => !DUELS_INVERSES_DOUTEUX.has(cleVoisine + "#" + k + ">" + cle), cle);
    return [direct, inverse].filter(Boolean);
  });
  const vues = new Set();
  return parFiche.sort((a, b) => a.poids - b.poids)
    .filter(x => (x.choisie = melanger(x.situations)[0][0]) && !vues.has(x.choisie) && vues.add(x.choisie))
    .slice(0, TAILLE_SERIE).map(x => ({
    type: x.type, fiche: x.fiche, voisine: x.voisine,
    cas: x.choisie,
    options: melanger([x.fiche, x.voisine.fiche]),
    consigne: CONSIGNE_DUEL
  }));
}
const CONSIGNE_DUEL = "Laquelle de ces deux notions proches décrit la situation ?";

// Mode « Même erreur ? » (transfert, décision du 7 décembre 2026) : deux situations de décors différents ; est-ce la même
// erreur ? Comparer deux exemples aide à dégager la structure commune, au lieu de retenir le décor. Une chance sur deux :
// deux situations de la même fiche, ou de deux fiches de la même famille, ni voisines (PROCHES) ni défendables l'une
// pour l'autre (DEFENDABLES). Pas de boîte de révision ni de reprise après rechargement : comme les duels, un choix à deux.
const MEME_ERREUR = { id: "meme", nom: "La même erreur", definition: "" };
const ERREURS_DIFFERENTES = { id: "differentes", nom: "Deux erreurs différentes", definition: "" };
const CONSIGNE_MEME = "Ces deux situations commettent-elles la même erreur ?";
// La situation « cas » de la fiche f se défend-elle aussi comme exemple de « autre » (DEFENDABLES) ?
function defendablePour(type, f, cas, autre) {
  const e = typeof DEFENDABLES !== "undefined" && DEFENDABLES[cleFiche(type, f) + "#" + (situationsDe(f).indexOf(cas) + 1)];
  return !!e && e[0] === cleFiche(type, autre);
}
// Ressemblance de surface entre deux textes : part des mots de quatre lettres ou plus en commun (Jaccard), plus un
// bonus si les deux ont la même forme (citation entre guillemets, ou récit). Sert à choisir des leurres qui ressemblent
// autant que la bonne réponse : sinon les mots communs et la forme désignaient la réponse (audit des motifs, n° 12)
const motsDeSurface = t => new Set(String(t).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z]{4,}/g) || []);
const estCitationSurface = t => /^[«"“]/.test(String(t).trim());
function ressemblanceSurface(a, b) {
  const x = motsDeSurface(a), y = motsDeSurface(b);
  let n = 0;
  x.forEach(m => { if (y.has(m)) n++; });
  return (x.size + y.size - n ? n / (x.size + y.size - n) : 0) + (estCitationSurface(a) === estCitationSurface(b) ? 0.1 : 0);
}

function serieMemeErreur() {
  const situationsUtiles = f => situationsDe(f).filter(Boolean);
  return melanger([...INDEX.values()].filter(r => situationsUtiles(r.fiche).length >= 2)).slice(0, TAILLE_SERIE).map(({ type, fiche }) => {
    const [cas, casB] = melanger(situationsUtiles(fiche));
    let paire = { fiche, cas: casB };
    if (Math.random() < 0.5) {
      const proches = PROCHES.get(cleFiche(type, fiche)) || new Set();
      const autres = TYPES[type].fiches.filter(f => f !== fiche && !proches.has(cleFiche(type, f)));
      const famille = autres.filter(f => f.categorie === fiche.categorie);
      // Parmi quelques situations d'autres fiches, celle qui ressemble le plus à la première (mots, forme) : deux
      // situations d'une même fiche se ressemblent, et « peu de mots communs → différentes » se devinait (72 %)
      const candidats = melanger(famille.length ? famille : autres).slice(0, 6)
        .flatMap(f2 => situationsUtiles(f2).filter(c => !defendablePour(type, f2, c, fiche) && !defendablePour(type, fiche, cas, f2)).map(c => ({ fiche: f2, cas: c })));
      if (candidats.length) paire = candidats.reduce((m, c) => ressemblanceSurface(cas, c.cas) > ressemblanceSurface(cas, m.cas) ? c : m);
    }
    return { type, fiche, cas, paire, options: [MEME_ERREUR, ERREURS_DIFFERENTES], consigne: CONSIGNE_MEME };
  });
}

// Mode « Notion → situation » (décision du 10 décembre 2026) : le quiz à l'envers. La notion est donnée, nom et
// définition ; une seule des quatre situations l'illustre. Les trois autres viennent de fiches du même type, ni voisines
// (PROCHES, dans un sens ou dans l'autre) ni défendables pour elle (DEFENDABLES) : aucune ne peut aussi l'illustrer.
// Hors des boîtes de révision et sans reprise après rechargement, comme « Même erreur ? ».
const CONSIGNE_INVERSE = "Quelle situation illustre cette notion ?";
function serieInverse() {
  const utiles = f => situationsDe(f).filter(Boolean);
  const voisines = (type, a, b) => (PROCHES.get(cleFiche(type, a)) || new Set()).has(cleFiche(type, b));
  return melanger([...INDEX.values()]).slice(0, TAILLE_SERIE).map(({ type, fiche }) => {
    // Leurres pris parmi les situations qui partagent le plus de mots avec le nom et la définition (six meilleures sur
    // douze tirées, puis trois au hasard) : la situation la plus proche en mots était la bonne dans 43 % des cas
    const notion = fiche.nom + " " + fiche.definition;
    const leurres = melanger(melanger(TYPES[type].fiches.filter(f => f !== fiche && !voisines(type, fiche, f) && !voisines(type, f, fiche)))
      .map(f => ({ nom: melanger(utiles(f)).find(c => !defendablePour(type, f, c, fiche)), fiche: f }))
      .filter(o => o.nom).slice(0, 12).sort((x, y) => ressemblanceSurface(notion, y.nom) - ressemblanceSurface(notion, x.nom)).slice(0, 6)).slice(0, 3);
    const juste = { nom: melanger(utiles(fiche))[0], fiche };
    return { type, fiche, inverse: true, juste, cas: fiche.definition, options: melanger([juste, ...leurres]), consigne: CONSIGNE_INVERSE };
  });
}

// ===================== Série de quiz en cours =====================
// Gardée sur cet appareil (clé quizEnCours ; jamais synchronisée : CLES_APPAREIL, coffre.js), pour qu'un rechargement
// ou une fermeture ne la perde plus : on la retrouve le même jour, à la question où on l'avait laissée (audit
// d'expérience, décembre 2026). Les fiches sont désignées par leur clé (INDEX), la situation par son rang parmi cas,
// cas2 et casSup. Le chrono n'est pas gardé : une partie de 60 secondes ne se reprend pas.
const situationsDe = f => [f.cas, f.cas2, ...(f.casSup || [])];
let cleDeFiche = null;   // fiche → clé, construit à la première sauvegarde
function sauverQuizEnCours() {
  if (quiz.mode === "chrono" || quiz.mode === "meme" || quiz.mode === "inverse" || !quiz.serie.length || quiz.index >= quiz.serie.length || !quiz.serie.some(q => q.reponse)) { effacer("quizEnCours"); return; }
  if (!cleDeFiche) cleDeFiche = new Map([...INDEX.entries()].map(([cle, r]) => [r.fiche, cle]));
  ecrire("quizEnCours", {
    j: aujourdHui(), mode: quiz.mode, index: quiz.index, bonnes: quiz.bonnes, points: (quiz.points || []).map(x => x || 0),
    q: quiz.serie.map(q => {
      const e = { f: cleDeFiche.get(q.fiche), c: Math.max(0, situationsDe(q.fiche).indexOf(q.cas)), o: q.options.filter(o => !estAucuneErreur(o)).map(o => cleDeFiche.get(o)) };
      if (q.options.some(estAucuneErreur)) e.a = true;
      if (q.saine) e.s = true;
      if (q.voisine) e.v = cleDeFiche.get(q.voisine.fiche);
      if (q.libre) e.l = true;
      if (q.reponse) { if (cleDeFiche.has(q.reponse)) e.r = cleDeFiche.get(q.reponse); else if (estAucuneErreur(q.reponse)) e.ra = true; else e.rl = String(q.reponse.nom || ""); }
      if (q.niveau) e.n = q.niveau;
      return e;
    })
  });
}
// Rend vrai si une série du jour a été retrouvée ; une série illisible (fiche disparue…) est oubliée
function reprendreQuizEnCours() {
  const s = lire("quizEnCours", null);
  if (!s || s.j !== aujourdHui() || !(s.mode === "seance" || s.mode === "jour" || MODES_QUIZ.some(([m]) => m === s.mode && m !== "chrono" && m !== "meme" && m !== "inverse"))) { effacer("quizEnCours"); return false; }
  // Seulement la série du mode affiché (une séance n'est jamais écrite dans modeQuiz : elle se reprend telle quelle)
  if (s.mode !== quiz.mode && s.mode !== "seance" && s.mode !== "jour") return false;
  // Série du parcours du jour : seulement s'il a été lancé depuis le parcours (parcours.js), pas depuis l'onglet Quiz
  if (s.mode === "jour" && parcoursJourQuiz() < 0) return false;
  const serie = (s.q || []).map(e => {
    const r = INDEX.get(e.f), options = (e.o || []).map(k => INDEX.get(k));
    if (!r || !options.length || options.some(x => !x)) return null;
    const q = { type: r.type, fiche: r.fiche, cas: situationsDe(r.fiche)[e.c] || r.fiche.cas, options: options.map(x => x.fiche) };
    if (e.v) { const v = INDEX.get(e.v); if (!v) return null; q.voisine = v; q.consigne = CONSIGNE_DUEL; }
    if (e.l) q.libre = true;
    if (e.s) { if (!r.fiche.saine) return null; q.saine = true; q.cas = r.fiche.saine.cas; }
    if (e.a || e.s) avecAucuneErreur(q);
    if (e.r && INDEX.get(e.r)) q.reponse = INDEX.get(e.r).fiche; else if (e.ra && e.a) q.reponse = AUCUNE_ERREUR[q.type]; else if (e.rl) q.reponse = { nom: e.rl };
    if (e.n) q.niveau = e.n;
    return q;
  });
  if (!serie.length || serie.some(q => !q) || !(s.index < serie.length)) { effacer("quizEnCours"); return false; }
  Object.assign(quiz, { mode: s.mode, serie, index: s.index, bonnes: s.bonnes || 0, points: s.points || [], pointsDonnes: false });
  return true;
}

// Vigilance (vigilance) : s = [situations saines vues, reconnues saines] ; m = [questions avec une erreur, où l'on a
// répondu « aucune erreur »]. Fausses alertes : s[0] - s[1] ; erreurs manquées : m[1]
function noterVigilance(q, option) {
  const v = lire("vigilance", {});
  const [n, k] = (q.saine ? v.s : v.m) || [0, 0];
  const compte = q.saine ? option === reponseAttendue(q) : estAucuneErreur(option);
  v[q.saine ? "s" : "m"] = [n + 1, k + (compte ? 1 : 0)];
  ecrire("vigilance", v);
}

function noterDuel(cle, juste) {
  const duels = lire("duels", {});
  const [n, j] = duels[cle] || [0, 0];
  duels[cle] = [n + 1, j + (juste ? 1 : 0)];
  ecrire("duels", duels);
}

// Taux de réussite par niveau de certitude, et dernières erreurs commises en étant sûr
function noterCertitude(cle, certitude, juste) {
  const stats = lire("certitudes", {});
  const [n, j] = stats[certitude] || [0, 0];
  stats[certitude] = [n + 1, j + (juste ? 1 : 0)];
  ecrire("certitudes", stats);
  if (certitude === "sur" && !juste && cle) {
    const liste = lire("erreursSures", []).filter(e => e.cle !== cle);
    liste.push({ cle, j: aujourdHui() });
    ecrire("erreursSures", liste.slice(-30));
  }
}
const ANCIENS_MODES = { "les deux": "tout", "erreurs": "reviser" };

const quiz = {
  mode: ANCIENS_MODES[lire("modeQuiz", "tout")] || lire("modeQuiz", "tout"),
  serie: [],   // questions : { type, fiche, cas, options, reponse }
  index: 0,
  bonnes: 0
};
if (!MODES_QUIZ.some(([m]) => m === quiz.mode)) quiz.mode = "tout";

function nouvelleSerie() {
  let choisies;
  quiz.points = [];
  quiz.pointsDonnes = false;
  if (quiz.mode === "seance") {
    quiz.serie = serieDeSeance();
    quiz.index = 0;
    quiz.bonnes = 0;
    return;
  }
  // Parcours du jour (parcours.js) : la série de l'étape en cours ; sans étape de quiz, retour au mode choisi
  if (quiz.mode === "jour") {
    quiz.serie = serieParcoursJour();
    quiz.index = 0;
    quiz.bonnes = 0;
    if (quiz.serie.length) return;
    quiz.mode = lire("modeQuiz", "tout");
  }
  if (quiz.mode === "inverse") {
    quiz.serie = serieInverse();
    quiz.index = 0;
    quiz.bonnes = 0;
    return;
  }
  if (quiz.mode === "meme") {
    quiz.serie = serieMemeErreur();
    quiz.index = 0;
    quiz.bonnes = 0;
    return;
  }
  if (quiz.mode === "proches") {
    quiz.serie = serieDeDuels();
    quiz.index = 0;
    quiz.bonnes = 0;
    return;
  }
  if (quiz.mode === "reviser") {
    const dues = clesAReviser().slice(0, TAILLE_SERIE);
    choisies = [...dues, ...complementRevision(dues, TAILLE_SERIE - dues.length)].map(c => INDEX.get(c));
  } else {
    // Priorité aux notions jamais vues ou mal mémorisées, avec une part de hasard
    choisies = [...INDEX.values()]
      .filter(r => quiz.mode === "tout" || quiz.mode === "libre" || r.type === quiz.mode)
      .map(r => ({ r, poids: (memoire[cleFiche(r.type, r.fiche)] ? memoire[cleFiche(r.type, r.fiche)].b : -1) + Math.random() * 2.5 }))
      .sort((a, b) => a.poids - b.poids)
      .slice(0, TAILLE_SERIE)
      .map(x => x.r);
    choisies = melanger(choisies);
  }
  quiz.serie = choisies.map(r => creerQuestion(r.type, r.fiche));
  // Les situations d'une notion se succèdent d'une réponse à l'autre, au lieu d'être tirées au hasard : on ne retrouve
  // pas la bonne réponse à la seule vue d'un texte déjà lu. Séries ordinaires : cas et cas2, qui ont leur passage
  // à trouver (INDICES) ; révision : les deux situations supplémentaires (casSup), jamais montrées ailleurs.
  quiz.serie.forEach(q => {
    const m = memoire[cleFiche(q.type, q.fiche)];
    const f = q.fiche;
    const situations = (quiz.mode === "reviser" && f.casSup && f.casSup.length ? f.casSup : [f.cas, f.cas2]).filter(Boolean);
    if (situations.length) q.cas = situations[(m ? m.n : 0) % situations.length];
  });
  // Réponse libre : la situation seule ; retrouver le nom de mémoire est plus exigeant que le reconnaître
  if (quiz.mode === "libre") quiz.serie.forEach(q => { q.libre = true; });
  else { ajouterSituationsSaines(); quiz.serie.forEach(proposerDefendable); }
  quiz.index = 0;
  quiz.bonnes = 0;
}

// Chaque question, sauf une notion due en révision, a une chance sur huit de céder sa place à une situation saine d'une
// fiche du même mode, pas déjà dans la série ; toutes reçoivent l'option « aucune erreur »
function ajouterSituationsSaines() {
  const dues = new Set(quiz.mode === "reviser" ? clesAReviser() : []);
  const prises = new Set(quiz.serie.map(q => q.fiche));
  const candidates = [...INDEX.values()].filter(r => r.fiche.saine && (quiz.mode === "tout" || quiz.mode === "reviser" || r.type === quiz.mode));
  quiz.serie = quiz.serie.map(q => {
    if (Math.random() >= PART_SAINES || dues.has(cleFiche(q.type, q.fiche))) return avecAucuneErreur(q);
    const libres = candidates.filter(r => !prises.has(r.fiche));
    if (!libres.length) return avecAucuneErreur(q);
    const r = libres[Math.floor(Math.random() * libres.length)];
    prises.add(r.fiche);
    return questionSaine(r.type, r.fiche);
  });
}

function lancerQuiz(mode) {
  effacer("quizEnCours");   // nouvelle série demandée : l'ancienne, gardée, ne doit pas revenir au rechargement
  quiz.mode = mode;
  ecrire("modeQuiz", mode);
  nouvelleSerie();
  if (location.hash === "#quiz") afficherQuiz(); else location.hash = "quiz";
}

function afficherFiltresQuiz() {
  const zone = $("filtres-quiz");
  zone.replaceChildren();
  document.querySelectorAll(".option-certitude, .autres-modes").forEach(o => o.remove());
  if (quiz.mode === "jour") return;   // quiz du parcours du jour : une puce en lançait un autre et perdait la série
  // Une rangée pour ce que l'on révise (tout, biais, sophismes, notions dues) ; les autres façons de jouer repliées
  // dessous : sept puces mêlées repoussaient la question sous le pli du téléphone (audit d'expérience, décembre 2026).
  // Mode sobre : pas de « Chrono » (choix de conception : le site entraîne la réflexion lente, pas la vitesse)
  const autres = el("details", "autres-modes");
  const sommaire = el("summary", "lien", "Autres façons de jouer");
  const rangee = el("div", "puces");
  autres.append(sommaire, rangee);
  MODES_QUIZ.filter(([mode]) => !(mode === "chrono" && modeSobre())).forEach(([mode, libelle]) => {
    const texte = mode === "reviser" ? T("{0} ({1})", T(libelle), clesAReviser().length) : libelle;
    const puce = el("button", "puce" + (quiz.mode === mode ? " active" : ""), texte);
    puce.setAttribute("aria-pressed", String(quiz.mode === mode));
    puce.addEventListener("click", () => lancerQuiz(mode));
    if (MODES_QUIZ_AUTRES.includes(mode)) rangee.appendChild(puce); else zone.appendChild(puce);
  });
  // Un autre mode actif : la section reste ouverte, et le sommaire dit lequel
  const actif = MODES_QUIZ.find(([mode]) => mode === quiz.mode && MODES_QUIZ_AUTRES.includes(mode));
  if (actif) { autres.open = true; sommaire.textContent = typo(T("Autres façons de jouer : {0}", T(actif[1]))); }
  zone.after(autres);
  // Option : indiquer sa certitude avant la correction
  const option = el("label", "option-certitude");
  const case_ = el("input");
  case_.type = "checkbox";
  case_.checked = lire("certitudeQuiz", true);
  case_.addEventListener("change", () => ecrire("certitudeQuiz", case_.checked));
  option.append(case_, document.createTextNode(" Indiquer ma certitude"));
  if (quiz.mode !== "libre" && quiz.mode !== "chrono") autres.after(option);   // ces modes ne demandent pas de certitude
}

function afficherQuiz() {
  sauverQuizEnCours();
  afficherFiltresQuiz();
  const zone = $("zone-quiz");
  zone.replaceChildren();
  // Mode chrono : situations tirées au hasard, quatre propositions, 60 secondes (masqué en mode sobre)
  if (quiz.mode === "chrono" && modeSobre()) { quiz.mode = "tout"; nouvelleSerie(); }
  if (quiz.mode === "chrono") {
    const fiches = [...INDEX.values()];
    partieChrono(zone, {
      cle: "quiz", titre: "Quiz chrono", relancer: () => lancerQuiz("tout"), retour: "Revenir au quiz", demarrer: true,
      tirer: () => {
        const r = fiches[Math.floor(Math.random() * fiches.length)];
        const q = creerQuestion(r.type, r.fiche);
        return { texte: q.cas, options: q.options.map(o => o.nom), juste: q.options.indexOf(q.fiche) };
      }
    });
    return;
  }

  if (quiz.serie.length === 0) {
    const carte = el("article", "carte");
    if (quiz.mode === "reviser") {
      carte.append(dessinVide(), el("h2", null, "Rien à réviser aujourd'hui"));
      const prochaine = prochaineRevision();
      carte.appendChild(el("p", null, prochaine === null
        ? "Les notions rencontrées au quiz reviendront ici au bon moment : après 1, 3, 7, 14 puis 30 jours tant que vous y répondez juste, dès le lendemain en cas d'erreur. Une bonne réponse avant ce moment compte, mais ne fait pas avancer la notion."
        : (prochaine - aujourdHui() === 1 ? T("Prochaine révision demain.") : T("Prochaine révision dans {0} jours.", prochaine - aujourdHui()))));
      const b = el("button", "bouton", "Une série de découverte");
      b.addEventListener("click", () => lancerQuiz("tout"));
      carte.appendChild(b);
    } else {
      carte.appendChild(el("p", null, "Aucune question disponible."));
    }
    zone.appendChild(carte);
    return;
  }

  if (quiz.index >= quiz.serie.length) {
    afficherBilan(zone);
    return;
  }

  const q = quiz.serie[quiz.index];
  const entete = el("div", "quiz-entete");
  // Référence gardée : en séance, « S'arrêter ici » vient après le compteur, qui n'est donc plus le dernier enfant
  const compteur = el("span", "compteur-bonnes", nombreBonnes(quiz.bonnes));
  entete.append(el("span", null, T("Question {0} / {1}", quiz.index + 1, quiz.serie.length)), compteur);
  const etiquette = etiquetteRevision(q);
  if (etiquette) entete.appendChild(etiquette);
  const jauge = el("div", "jauge");
  const rempli = el("div");
  rempli.style.width = (100 * quiz.index / quiz.serie.length) + "%";
  rempli.style.background = "var(--vert)";
  jauge.appendChild(rempli);
  jauge.style.marginBottom = "14px";
  // Séance : « S'arrêter ici » toujours visible, une fin nette plutôt qu'une tâche laissée en suspens
  if (quiz.mode === "seance") {
    const arret = el("button", "lien arret-seance", "S'arrêter ici");
    arret.type = "button";
    arret.addEventListener("click", () => {
      const faites = quiz.serie.filter(x => x.reponse).length;
      if (!faites) { quiz.serie = []; quiz.mode = lire("modeQuiz", "tout"); effacer("quizEnCours"); location.hash = "accueil"; return; }
      quiz.serie = quiz.serie.slice(0, faites);
      quiz.index = faites;
      afficherQuiz();
    });
    entete.appendChild(arret);
  }
  const pause = lignePause();
  if (pause) zone.appendChild(pause);

  const carte = el("article", "carte");
  if (!q.reponse) q.certitude = !q.libre && lire("certitudeQuiz", true);
  rendreQuestion(carte, q, q.reponse, (option, certitude) => {
    q.reponse = option;
    q.niveau = certitude;
    const juste = option === reponseAttendue(q);
    const d = !juste && defendableDe(q), demi = !!d && option === d.fiche;
    const cle = cleFiche(q.type, q.fiche);
    if (q.options.some(estAucuneErreur)) noterVigilance(q, option);
    if (juste) quiz.bonnes++; else if (demi) quiz.bonnes += 0.5;
    // Barème des points de lucidité (progression.js) : il paie l'étalonnage ; réponse libre juste : 12
    quiz.points = quiz.points || [];
    quiz.points[quiz.index] = q.libre ? (juste ? 12 : 0) : (demi ? Math.round(pointsReponse(BAREME_QUIZ, certitude || "aucune", true) / 2) : pointsReponse(q.voisine || q.paire ? BAREME_DUEL : BAREME_QUIZ, certitude || "aucune", juste));
    // Les duels n'entrent pas dans les boîtes de révision : un choix entre deux est trop facile
    // Une situation saine n'entre pas dans les boîtes : elle n'exerce pas la notion à laquelle elle ressemble
    // Résultat rangé sous la fiche qui nomme l'autre (sa paire) : un duel joué dans le sens inverse compte pour la même paire
    if (q.voisine) { noterDuel(q.fiche.distinction && (INDEX.get(q.fiche.distinction[0]) || {}).fiche === q.voisine.fiche ? cle : cleFiche(q.voisine.type, q.voisine.fiche), juste); noterActivite(); } else if (q.saine || q.paire || q.inverse || demi) noterActivite(); else enregistrerReponse(cle, juste, certitude);
    if (q.paire) { const [n, k] = lire("memeErreur", [0, 0]); ecrire("memeErreur", [n + 1, k + (juste ? 1 : 0)]); }
    if (certitude) noterCertitude(q.saine || q.paire || q.inverse || demi ? null : cle, certitude, juste || demi);
    compteur.textContent = nombreBonnes(quiz.bonnes);
    sauverQuizEnCours();
  }, actions => {
    actions.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, "Voir la fiche", "bouton secondaire"));
    const fin = quiz.index === quiz.serie.length - 1;
    const suivante = el("button", "bouton", fin ? "Voir le bilan" : "Question suivante");
    suivante.dataset.suivant = "1";
    suivante.addEventListener("click", () => {
      quiz.index++;
      afficherQuiz();
      // Haut de la nouvelle question, sous l'en-tête collant : le titre et les filtres restent au-dessus, hors du chemin.
      // Immédiat, et répété à l'image suivante : interrompt le défilement doux vers la correction.
      const aligner = () => {
        const entete = document.querySelector(".entete");
        const haut = entete && getComputedStyle(entete).position === "sticky" ? entete.getBoundingClientRect().bottom : 0;
        window.scrollTo({ top: window.scrollY + $("zone-quiz").getBoundingClientRect().top - haut - 8, behavior: "instant" });
      };
      aligner();
      requestAnimationFrame(aligner);
      focusSur(document.querySelector("#zone-quiz .cas, #zone-quiz .grand-score, #zone-quiz h2"));   // la nouvelle situation, ou le bilan
    });
    actions.appendChild(suivante);
  });
  zone.append(entete, jauge, carte);
}

function afficherBilan(zone) {
  const n = quiz.serie.length;
  // Une seule fois par série : un réaffichage du bilan ne redonne pas de points
  if (!quiz.pointsDonnes) {
    quiz.pointsDonnes = true;
    quiz.bloque = gainBloque(lire("lucidite", {}), "quiz", aujourdHui());
    quiz.pointsGagnes = gagner("quiz", totalSerie(quiz.points || []), String(Date.now()));
  }
  if (quiz.mode === "seance") { bilanSeance(zone); return; }
  if (quiz.mode === "jour") { bilanQuizJour(zone); return; }
  const ratees = quiz.serie.filter(q => q.paire || q.inverse ? q.reponse !== reponseAttendue(q) : !q.saine && q.reponse !== q.fiche && !(defendableDe(q) && q.reponse === defendableDe(q).fiche));
  const faussesAlertes = quiz.serie.filter(q => q.saine && q.reponse !== reponseAttendue(q));
  const records = lire("records", {});
  const ancien = records[quiz.mode];
  if (quiz.mode !== "reviser" && n === TAILLE_SERIE && (ancien === undefined || quiz.bonnes > ancien)) {
    records[quiz.mode] = quiz.bonnes;
    ecrire("records", records);
  }

  const carte = el("article", "carte");
  carte.style.setProperty("--c", "#2a8a5c");
  carte.appendChild(avecPersonnage(el("p", "consigne", quiz.mode === "reviser" ? "Bilan de la révision" : "Bilan de la série"), el("p", "reaction", reactionBilan(n ? quiz.bonnes / n : 0))));
  carte.appendChild(el("p", "grand-score", (LANGUE === "en" ? String(quiz.bonnes) : String(quiz.bonnes).replace(".", ",")) + " / " + n));
  const lignePts = lignePoints(quiz.pointsGagnes, quiz.bloque, "100 points de quiz par jour au plus.");
  if (lignePts) carte.appendChild(lignePts);

  const ratio = quiz.bonnes / n;
  let message;
  if (ratio === 1) message = "Sans faute.";
  else if (ratio >= 0.8) message = "Très bonne maîtrise.";
  else if (ratio >= 0.5) message = "Des bases solides ; quelques notions à revoir.";
  else message = "Les fiches ci-dessous méritent une relecture.";
  carte.appendChild(el("p", null, message));
  if (quiz.mode !== "reviser" && ancien !== undefined && !modeSobre()) {
    carte.appendChild(el("p", "source", T("Meilleur score précédent dans ce mode : {0} / {1}.", ancien, TAILLE_SERIE)));
  }
  if (ratees.length > 0) {
    carte.appendChild(el("p", "consigne", quiz.mode === "proches" || quiz.mode === "meme" ? "Paires à revoir" : quiz.mode === "inverse" ? "Notions à revoir" : "Reviendront demain"));
    const ul = el("ul", "liste-simple");
    ratees.forEach(q => {
      const li = el("li");
      li.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, q.fiche.nom));
      if (q.paire && q.paire.fiche !== q.fiche) {
        li.appendChild(document.createTextNode(" / "));
        li.appendChild(lienVers("#" + q.type + "/" + q.paire.fiche.id, q.paire.fiche.nom));
      }
      if (q.voisine) {
        li.appendChild(document.createTextNode(" / "));
        li.appendChild(lienVers("#" + q.voisine.type + "/" + q.voisine.fiche.id, q.voisine.fiche.nom));
      }
      ul.appendChild(li);
    });
    carte.appendChild(ul);
  }
  // Situations saines prises pour une erreur : la fiche à laquelle elles ressemblaient, pour voir la différence
  if (faussesAlertes.length) {
    carte.appendChild(el("p", "consigne", "Fausses alertes"));
    const ul = el("ul", "liste-simple");
    faussesAlertes.forEach(q => {
      const li = el("li", null, "Le raisonnement tenait ; il ressemblait à : ");
      li.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, q.fiche.nom));
      ul.appendChild(li);
    });
    carte.appendChild(ul);
  }
  // Votre score face au hasard (pas pour la réponse libre : rien à deviner). Après la liste à revoir : ce qui sert
  // à la prochaine séance d'abord, la lecture statistique du score ensuite
  if (quiz.mode !== "libre" && !modeSobre()) carte.appendChild(blocFaceAuHasard(Math.floor(quiz.bonnes), n, quiz.mode === "proches" || quiz.mode === "meme" ? 0.5 : 1 / ((quiz.serie[0] || {}).options || [1, 2, 3, 4]).length));
  if (quiz.serie.some(q => !q.saine && !q.paire && !q.inverse && q.niveau === "sur" && q.reponse !== q.fiche) && quiz.mode !== "proches") {
    carte.appendChild(el("p", "source", "Les erreurs commises en étant sûr reviennent dès demain : on les corrige mieux que les autres (Butterfield et Metcalfe, 2001), mais elles réapparaissent si la correction est oubliée (Butler, Fazio et Marsh, 2011)."));
  }

  const actions = el("div", "actions");
  const encore = el("button", "bouton", "Nouvelle série");
  encore.dataset.suivant = "1";
  encore.addEventListener("click", () => { nouvelleSerie(); afficherQuiz(); focusSur(document.querySelector("#zone-quiz .cas")); });
  actions.appendChild(encore);
  const dues = clesAReviser().length;
  if (dues > 0 && quiz.mode !== "reviser") {
    const revoir = el("button", "bouton secondaire", T("Réviser ({0})", dues));
    revoir.addEventListener("click", () => lancerQuiz("reviser"));
    actions.appendChild(revoir);
  }
  carte.appendChild(actions);
  zone.appendChild(carte);
}

// Récapitulatif sobre d'une séance : notions revues, prochaine révision, phrase de clôture, « Terminer ». Proposer de
// choisir soi-même un moment (fichier d'agenda) plutôt qu'un rappel : ni notification ni relance.
function bilanSeance(zone) {
  const n = quiz.serie.length, ratees = quiz.serie.filter(q => q.reponse !== q.fiche);
  const carte = el("article", "carte bilan-seance");
  carte.append(el("p", "consigne", "Fin de la séance"), el("h2", null, T("{0}, {1}", pluriel(n, "question revue", "questions revues"), pluriel(quiz.bonnes, "juste", "justes"))));
  if (ratees.length) {
    carte.appendChild(el("p", "consigne", "À revoir"));
    const ul = el("ul", "liste-simple");
    ratees.forEach(q => { const li = el("li"); li.appendChild(lienVers("#" + q.type + "/" + q.fiche.id, q.fiche.nom)); ul.appendChild(li); });
    carte.appendChild(ul);
  }
  const prochaine = prochaineRevision();
  if (prochaine !== null) carte.appendChild(el("p", null, prochaine <= aujourdHui() ? T("D'autres révisions restent dues aujourd'hui.")
    : prochaine - aujourdHui() === 1 ? T("Prochaine révision demain.") : T("Prochaine révision dans {0} jours.", prochaine - aujourdHui())));
  carte.appendChild(el("p", "source", "C'est tout pour aujourd'hui. Les notions reviendront au moment prévu : c'est l'espacement qui fait le travail."));
  const actions = el("div", "actions");
  const terminer = el("button", "bouton", "Terminer");
  terminer.type = "button";
  terminer.dataset.suivant = "1";
  terminer.addEventListener("click", () => { quiz.serie = []; quiz.mode = lire("modeQuiz", "tout"); effacer("quizEnCours"); location.hash = "accueil"; });
  const moment = el("button", "bouton secondaire", "Choisir un moment pour la prochaine révision");
  moment.type = "button";
  moment.addEventListener("click", () => exporterRevisions());
  actions.append(terminer, moment);
  carte.append(actions, el("p", "source", "Un fichier d'agenda, avec les jours de vos prochaines révisions : vous y choisissez l'heure. Le site n'envoie aucun rappel."));
  zone.appendChild(carte);
}

// ===================== Navigation =====================
// L'adresse après # décide de ce qui est affiché : #accueil, #biais, #biais/ancrage, #quiz,
// #ateliers, #chiffres/monde, #tests/crt, #guide, #guide/methode…
// Le bouton « retour » du navigateur fonctionne, et chaque page a son propre lien.

// La pièce du jour (piece-interface.js) n'a de route que si son drapeau est levé : sinon #piece est une adresse inconnue
// Sans prototype : « #constructor » ou « #toString » trouvaient sinon une valeur héritée d'Object.prototype et
// donnaient une page vide, ni accueil ni « Cette page n'existe pas » (audit de sécurité du 10 décembre 2026)
const ONGLET_DE = Object.assign(Object.create(null), { ...(PIECE_VISIBLE ? { piece: "accueil" } : {}), parcours: "parcours", profil: "profil", accueil: "accueil", biais: "fiches", sophismes: "fiches", cartes: "fiches", quiz: "quiz", ateliers: "ateliers", chiffres: "ateliers", tests: "ateliers", portrait: "ateliers", guide: "guide", bingo: "ateliers" });
const SECTION_DE = Object.assign(Object.create(null), { ...(PIECE_VISIBLE ? { piece: "vue-piece" } : {}), parcours: "vue-parcours", profil: "vue-profil", accueil: "vue-accueil", biais: "vue-fiches", sophismes: "vue-fiches", cartes: "vue-fiches", quiz: "vue-quiz", ateliers: "vue-ateliers", chiffres: "vue-chiffres", tests: "vue-tests", portrait: "vue-portrait", guide: "vue-guide", bingo: "vue-tests" });
let precedent = { vue: null, id: null, titre: "" };
// Partie d'atelier quittée pour lire une carte : { adresse, titre, defilement }. Elle reste dans sa section, masquée ;
// y revenir (lien en tête de la carte, ou bouton Retour) la retrouve au même point au lieu de la relancer de zéro.
// Abandonnée dès qu'on va ailleurs que sur des cartes.
let partieMiseDeCote = null;
let rechercheEnFiches = false;   // la barre de l'en-tête filtrait-elle la liste à l'affichage précédent ?

function afficherPage() {
  // Une adresse mal formée (« %E0 ») ne doit pas bloquer la page : on garde alors le texte brut
  let adresse = location.hash.slice(1);
  try { adresse = decodeURIComponent(adresse); } catch (erreur) { /* adresse laissée telle quelle */ }
  let [vue, id] = adresse.split("/");
  // Raccourcis de l'application installée (manifest.webmanifest) : une fiche au hasard, le défi du jour
  if (vue === "hasard") {
    const [, r] = melanger([...INDEX.entries()])[0];
    location.replace("#" + r.type + "/" + r.fiche.id);
    return;
  }
  // Quitter les fiches arrête un tirage au hasard (tirage.js) : revenir ensuite sur la même fiche n'est pas un tirage
  if (!((vue === "biais" || vue === "sophismes") && id)) TIRAGE.actif = false;
  const versDefi = vue === "defi" && !id;
  const defiLibre = vue === "defi" && id !== undefined ? id : null;
  // Adresse inconnue (#inexistant, #biais/inexistant, #tests/inexistant) : la page la plus proche, et un message
  // dans la zone d'annonce, lue par les lecteurs d'écran
  const inconnue = (vue && vue !== "defi" && !ONGLET_DE[vue]) || ((vue === "biais" || vue === "sophismes") && id && !trouverFiche(vue, id))
    || ((vue === "chiffres" || vue === "tests") && id && !(vue === "chiffres" ? JEUX : EXPERIENCES).some(a => a.id === id))
    || (vue === "ateliers" && id && !themeAtelier(id));
  if (inconnue) setTimeout(() => annoncer(T("Cette page n'existe pas.")), 0);
  if (!ONGLET_DE[vue]) vue = "accueil";
  // Sans identifiant, les jeux et les expériences renvoient à la liste des ateliers
  if ((vue === "chiffres" || vue === "tests") && !(vue === "chiffres" ? JEUX : EXPERIENCES).some(a => a.id === id)) vue = "ateliers";

  const ancienneVue = precedent.vue;
  // Mémorise la position dans la liste avant de la quitter
  if ((precedent.vue === "biais" || precedent.vue === "sophismes") && !precedent.id) {
    etat.defilement[precedent.vue] = window.scrollY;
  }

  document.querySelectorAll(".onglet").forEach(o => {
    const actif = o.dataset.onglet === ONGLET_DE[vue];
    o.classList.toggle("actif", actif);
    if (actif) o.setAttribute("aria-current", "page"); else o.removeAttribute("aria-current");
  });
  Object.values(SECTION_DE).forEach(s => { $(s).hidden = s !== SECTION_DE[vue]; });
  // Relance la petite animation d'apparition, seulement là où elle existe : avec les transitions de vue, le navigateur
  // fait le fondu et l'animation CSS est désactivée (style.css). Sans lecture de géométrie (offsetWidth forçait une
  // mise en page au milieu des écritures) : le même mouvement que @keyframes entree, par animer().
  const section = $(SECTION_DE[vue]);
  if ((precedent.vue !== vue || precedent.id !== id) && typeof document.startViewTransition !== "function") {
    animer(section, [{ opacity: 0, transform: "translateY(4px)" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "ease-out" });
  }

  let titre = "";
  let defilement = 0;

  const versCarte = (vue === "biais" || vue === "sophismes") && !!id && !inconnue;
  if (versCarte && ["chiffres", "tests", "bingo", "piece"].includes(precedent.vue)) {
    partieMiseDeCote = { adresse: "#" + precedent.vue + (precedent.id ? "/" + precedent.id : ""), titre: precedent.titre, defilement: window.scrollY };
  }
  let reprise = false;
  if (partieMiseDeCote && "#" + vue + (id ? "/" + id : "") === partieMiseDeCote.adresse) {
    reprise = true;
    defilement = partieMiseDeCote.defilement;
    partieMiseDeCote = null;
  } else if (!versCarte) partieMiseDeCote = null;

  if (vue === "accueil" && defiLibre !== null) {
    // #defi/perso : défi sur mesure (tirage.js) ; sinon défi libre (#defi/<graine>)
    if (defiLibre === "perso") { afficherDefiPerso(adresse.split("/")[2], adresse.split("/")[3]); titre = T("Défi sur mesure"); }
    else { afficherDefiLibre(defiLibre, adresse.split("/")[2]); titre = T("Défi libre"); }
  } else if (vue === "accueil") {
    afficherAccueil();
    // Retour sur l'accueil (bouton Retour, rechargement) : la position notée dans cette entrée d'historique
    const memo = history.state && history.state.defilement;
    if (!versDefi && !id && typeof memo === "number" && memo >= 0) defilement = memo;
    if (versDefi) setTimeout(() => { const c = document.querySelector(".defi-jour"); if (c) c.scrollIntoView({ block: "start" }); }, 0);
  }

  if (vue === "biais" || vue === "sophismes") {
    if (etat.type !== vue) {
      if (!etat.garderRecherche) etat.recherche = "";
      etat.type = vue;
      ecrire("typeFiches", vue);
    }
    etat.garderRecherche = false;
    document.querySelector('.onglet[data-onglet="fiches"]').href = "#" + vue;
    const fiche = id ? trouverFiche(vue, id) : null;
    $("outils-liste").hidden = !!fiche;
    $("lien-cartes").href = "#cartes/" + vue;
    if (fiche) {
      afficherFiche(vue, fiche);
      titre = fiche.nom;
    } else {
      titre = TYPES[vue].pluriel;
      afficherSegment(vue);
      afficherFiltres(vue);
      afficherListe(vue);
      majProgression(vue);
      if (precedent.vue === vue) defilement = etat.defilement[vue];
    }
  }

  if (vue === "piece") { afficherPiece(id); titre = T("La pièce du jour"); }
  // D'un onglet du profil à l'autre, la page ne remonte pas en haut (on vient de toucher les onglets, plus bas)
  if (vue === "profil") { afficherPageProfil(id); titre = T("Profil"); if (precedent.vue === "profil") defilement = null; }
  if (vue === "parcours") { afficherParcours(id, adresse.split("/")[2]); titre = T("Parcours"); }

  if (vue === "cartes") {
    const type = id === "sophismes" ? "sophismes" : "biais";
    $("outils-liste").hidden = true;
    document.querySelector('.onglet[data-onglet="fiches"]').href = "#" + type;
    afficherCartes(type);
    titre = T("Cartes");
  }

  if (vue === "quiz") {
    titre = "Quiz";
    // #quiz/proches ouvre directement un mode
    if (id && id !== quiz.mode && MODES_QUIZ.some(([m]) => m === id)) {
      quiz.mode = id;
      ecrire("modeQuiz", id);
      quiz.serie = [];
      effacer("quizEnCours");   // un autre mode choisi : la série laissée en cours est abandonnée
    }
    // Une séance (mode sobre) ne se relance pas depuis l'onglet Quiz : finie, ou mode sobre quitté, on revient au mode
    // choisi par l'utilisateur (« seance » n'est jamais écrit dans modeQuiz)
    if (quiz.mode === "seance" && (quiz.index >= quiz.serie.length || !modeSobre())) { quiz.mode = lire("modeQuiz", "tout"); quiz.serie = []; }
    // Série du parcours du jour finie : l'onglet Quiz revient au mode choisi (« jour » n'est jamais écrit dans modeQuiz)
    if (quiz.mode === "jour" && quiz.index >= quiz.serie.length && quiz.serie.length) { quiz.mode = lire("modeQuiz", "tout"); quiz.serie = []; }
    // Nouvelle série si aucune n'est en cours, ou si la précédente est terminée
    // Après un rechargement, la série du jour laissée en cours est reprise (reprendreQuizEnCours)
    if ((quiz.serie.length === 0 && !reprendreQuizEnCours()) || (precedent.vue !== "quiz" && quiz.index >= quiz.serie.length)) nouvelleSerie();
    afficherQuiz();
  }

  // #ateliers/<thème> : la page d'un thème (ateliers.js) ; un thème inconnu ramène à la page des ateliers
  if (vue === "ateliers") {
    const theme = id ? themeAtelier(id) : null;
    if (theme) { titre = theme.titre; afficherThemeAteliers(theme); } else { titre = "Ateliers"; afficherAteliers(); }
  }
  if (vue === "portrait") { titre = "Votre portrait"; afficherPortrait(); }
  // #tests/logique/3 : l'atelier ouvert d'emblée au niveau 3, adresse partageable (note du 7 décembre 2026) ; le niveau
  // reste choisi, comme après un clic sur sa puce
  const niveauDemande = Number(adresse.split("/")[2]);
  if ((vue === "chiffres" || vue === "tests") && !reprise && Number.isInteger(niveauDemande) && niveauDemande >= 1 && niveauDemande <= niveauMax(id)) {
    enregistrerNiveau(id, { mode: "choisi", niveau: niveauDemande, serie: 0 });
  }
  if (vue === "chiffres") { if (!reprise) afficherChiffres($("vue-chiffres"), id); titre = JEUX.find(j => j.id === id).titre; }
  if (vue === "tests") { if (!reprise) afficherExperiences($("vue-tests"), id); titre = EXPERIENCES.find(e => e.id === id).titre; }
  // #bingo/<graine> : la grille du bingo des sophismes correspondant à cette graine, à partager
  if (vue === "bingo") {
    grainePourBingo = id;
    if (!reprise) ouvrirAtelier($("vue-tests"), EXPERIENCES.find(e => e.id === "bingo"));
    titre = "Bingo des sophismes";
  }

  if (vue === "guide") {
    titre = "Guide";
    const cible = id && $("g-" + id);
    if (cible) {
      defilement = null;
      // Après la mise en page (image suivante) ; le minuteur rattrape une image retardée, ce que Chrome fait dans une page
      // ou un cadre en arrière-plan (contrôle instable des bancs en intégration continue). Défiler deux fois vers la même
      // ancre ne change rien.
      const viser = () => cible.scrollIntoView({ block: "start" });
      requestAnimationFrame(viser);
      setTimeout(viser, 50);
    }
  }

  // Barre de l'en-tête : filtre de la liste des fiches, ou recherche dans tout le site.
  // Quitter la page Fiches efface le filtre (ouvrir une fiche puis revenir à la liste le conserve).
  if (vue !== "biais" && vue !== "sophismes") etat.recherche = "";
  const champ = $("recherche-globale");
  const dansFiches = rechercheDansFiches();
  if (dansFiches) {
    $("resultats-globaux").hidden = true;   // menu de la recherche globale éventuellement resté ouvert
    champ.setAttribute("aria-expanded", "false");
    champ.removeAttribute("aria-activedescendant");
    champ.value = etat.recherche;
    champ.placeholder = vue === "biais" ? "Chercher un biais, un cas…" : "Chercher un sophisme, un cas…";
  } else {
    if (rechercheEnFiches) champ.value = "";
    champ.placeholder = "Chercher";
  }
  rechercheEnFiches = dansFiches;

  document.title = (titre ? T(titre) + " – " : "") + "Esprit critique";
  parcoursJourChrome("#" + adresse);   // barre du parcours du jour à la place de l'en-tête, sur ses pages
  const autreVue = precedent.vue !== null && (precedent.vue !== vue || precedent.id !== id);
  precedent = { vue, id, titre };
  // Retour arrière (ou avant) vers une page déjà vue : la position notée dans son entrée d'historique (noterPosition).
  // Pas dans les jeux, le quiz ni la pièce, qui se redessinent à neuf et n'ont plus la même hauteur.
  const memoire = history.state && history.state.defilement;
  if (defilement === 0 && !reprise && typeof memoire === "number" && memoire > 0 && VUES_POSITION_GARDEE.includes(vue)) defilement = memoire;
  if (defilement !== null) window.scrollTo(0, defilement);
  // Nouvelle vue : le focus va à son titre, que le lecteur d'écran lit (recommandation courante pour une application
  // d'une page : BBC GEL, Lighthouse). Avant, il restait sur l'onglet actionné ou tombait sur BODY. Pas au premier
  // affichage, ni d'un onglet du profil à l'autre, ni vers une ancre du guide ou le défi, ni pendant une saisie.
  const actif = document.activeElement;
  const saisie = actif && actif.matches && actif.matches("input, textarea, select");
  if (autreVue && !saisie && !reprise && !versDefi && !(vue === "guide" && id) && !(vue === "profil" && ancienneVue === "profil")) {
    focusSur([...section.querySelectorAll("h1")].find(h => h.offsetParent));
  }
}

// ===================== Branchements =====================

// Lien d'évitement : le focus passe au contenu, sans toucher à l'adresse (« #contenu » n'est pas une page)
document.querySelector(".lien-evitement").addEventListener("click", e => { e.preventDefault(); $("contenu").focus(); });

// Position dans la page, gardée dans son entrée d'historique : tout clic (lien, bouton qui change de page) la note avant
// de partir, comme l'ouverture d'un résultat de recherche au clavier (recherche.js), et le bouton Retour la retrouve au
// lieu de remonter en haut. Un onglet crée une entrée neuve, sans position : il ramène en haut, comme on l'attend.
const VUES_POSITION_GARDEE = ["accueil", "biais", "sophismes", "guide", "ateliers", "parcours", "profil", "cartes"];
function noterPosition() {
  // Safari limite le nombre d'appels à replaceState (une centaine en 30 s) et lève alors une erreur : sans conséquence
  if (VUES_POSITION_GARDEE.includes(precedent.vue)) try { history.replaceState({ ...(history.state || {}), defilement: Math.round(window.scrollY) }, ""); } catch (e) { /* position non notée */ }
}
document.addEventListener("click", noterPosition, true);

// En-tête collant (ordinateur) : sa hauteur, pour que le défilement vers un élément qui reçoit le focus (ou une ancre)
// s'arrête dessous (scroll-padding-top, style.css). 0 quand il défile avec la page (téléphone, fenêtre basse).
function majHautEntete() {
  const entete = document.querySelector(".entete");
  const collant = entete && getComputedStyle(entete).position === "sticky";
  document.documentElement.style.setProperty("--haut-entete", (collant ? Math.ceil(entete.getBoundingClientRect().height) + 8 : 0) + "px");
}
majHautEntete();
if (typeof ResizeObserver === "function") new ResizeObserver(majHautEntete).observe(document.querySelector(".entete"));

// Transition de vue entre deux pages quand le navigateur la connaît (amélioration progressive, DESIGN.md « Mouvement »)
window.addEventListener("hashchange", () => transitionDeVue(afficherPage));

// Le lendemain, une page restée ouverte (onglet, ou application installée que l'iPhone met en veille sans la
// recharger) garderait les cartes du jour d'avant : au retour sur la page, l'accueil se redessine si le jour a changé
let jourAccueilAffiche = aujourdHui();
function accueilDuNouveauJour() {
  if (document.visibilityState !== "visible" || aujourdHui() === jourAccueilAffiche) return;
  // Un défi commencé avant minuit n'est pas effacé : l'accueil sera redessiné au prochain retour sur la page
  if (precedent.vue === "accueil" && document.querySelector(".partie-en-cours")) return;
  jourAccueilAffiche = aujourdHui();
  if (precedent.vue === "accueil") afficherPage();
}
document.addEventListener("visibilitychange", accueilDuNouveauJour);
window.addEventListener("pageshow", accueilDuNouveauJour);
// Écran resté allumé sur l'accueil pendant minuit : aucun retour sur la page ne viendrait le redessiner ; un minuteur
// réveille la vérification une seconde après minuit (heure locale), puis se reprogramme pour le lendemain
function delaiAvantMinuit(maintenant = new Date()) {
  return new Date(maintenant.getFullYear(), maintenant.getMonth(), maintenant.getDate() + 1, 0, 0, 1) - maintenant;
}
(function programmerMinuit() { setTimeout(() => { accueilDuNouveauJour(); programmerMinuit(); }, delaiAvantMinuit()); })();

$("recherche-globale").addEventListener("input", e => {
  if (!rechercheDansFiches()) return;
  etat.recherche = e.target.value;
  afficherListe(etat.type);
});

$("btn-hasard").addEventListener("click", tirerAuHasard);

$("btn-verif").addEventListener("click", () => {
  document.querySelectorAll("#verif input").forEach(c => { c.checked = false; });
});

// ===================== Sauvegardes automatiques =====================
// Dans le navigateur, sans rien envoyer : une copie de la progression par jour (au premier passage de la journée),
// et une copie juste avant une opération qui la remplace (import d'un fichier, restauration). Les quatre dernières
// sont gardées dans la clé « sauvegardesAuto », hors de CLES_SAUVEGARDE : elles ne partent pas dans le fichier exporté.
const MAX_SAUVEGARDES_AUTO = 4;

// La progression actuelle : toutes les clés enregistrées
function etatActuel() {
  const cles = {};
  CLES_SAUVEGARDE.forEach(cle => {
    const v = lire(cle, undefined);
    if (v !== undefined) cles[cle] = v;
  });
  return cles;
}

function sauvegardesAuto() {
  const liste = lire("sauvegardesAuto", []);
  return Array.isArray(liste) ? liste.filter(s => s && formeDe(s.cles) === "objet" && typeof s.jour === "number") : [];
}

function sauvegarderAuto(motif) {
  const cles = etatActuel();
  if (!Object.keys(cles).length) return;   // rien à sauvegarder (première visite)
  const liste = sauvegardesAuto();
  // Une seule copie quotidienne par jour ; les copies « avant … » s'ajoutent
  if (motif === "quotidienne" && liste.some(s => s.jour === aujourdHui() && s.motif === "quotidienne")) return;
  liste.push({ jour: aujourdHui(), motif, heure: new Date().toTimeString().slice(0, 5), cles });
  ecrire("sauvegardesAuto", liste.slice(-MAX_SAUVEGARDES_AUTO));
}

// Remplace la progression par celle d'une copie, nettoyée en profondeur (sauvegarde.js) : seuls les éléments valides restent
function remplacerProgression(cles) {
  const { valides } = validerSauvegarde(cles);
  // Le plus grand jour vu est propre à l'appareil : un fichier importé ne le change pas (ni vers l'avant, ni vers l'arrière)
  const jourMax = lire("jourMax", undefined);
  CLES_SAUVEGARDE.forEach(effacer);
  Object.entries(valides).forEach(([cle, valeur]) => { if (cle !== "jourMax") ecrire(cle, valeur); });
  if (jourMax !== undefined) ecrire("jourMax", jourMax);
  // Synchronisation active : le prochain envoi remplace le coffre au lieu d'y fusionner, sinon les clés absentes de la
  // copie reviendraient du coffre (coffre.js, synchroniser)
  if (SYNCHRO.actif) { try { localStorage.setItem("remplacementLocal", "1"); } catch (e) { /* la fusion habituelle aura lieu */ } }
}

function afficherSauvegardesAuto() {
  const zone = $("sauvegardes-auto");
  if (!zone) return;
  zone.replaceChildren();
  const liste = sauvegardesAuto();
  zone.appendChild(el("p", "source", liste.length
    ? "Sauvegardes automatiques, gardées dans ce navigateur :"
    : "Sauvegardes automatiques : une copie de votre progression sera faite chaque jour, dans ce navigateur."));
  if (!liste.length) return;
  const ul = el("ul", "liste-simple");
  liste.slice().reverse().forEach(s => {
    const li = el("li");
    const date = new Date(s.jour * 86400000).toLocaleDateString(LOCALE, { day: "numeric", month: "long", timeZone: "UTC" });
    li.appendChild(texteNoeud(date + (s.heure ? ", " + s.heure : "") + " (" + ({ quotidienne: "copie du jour", "avant import": "avant un import", "avant restauration": "avant une restauration" }[s.motif] || "copie") + ") "));
    const b = el("button", "lien", "Restaurer");
    b.setAttribute("aria-label", T("Restaurer la sauvegarde du {0}", date));
    b.addEventListener("click", () => {
      if (!confirm(T("Remplacer votre progression actuelle par la sauvegarde du {0} ?", date))) return;
      sauvegarderAuto("avant restauration");
      remplacerProgression(s.cles);
      location.hash = "accueil";
      location.reload();
    });
    li.appendChild(b);
    ul.appendChild(li);
  });
  zone.appendChild(ul);
}

sauvegarderAuto("quotidienne");
afficherSauvegardesAuto();

$("btn-effacer").addEventListener("click", async () => {
  if (!confirm("Effacer toute votre progression (fiches acquises, quiz, révisions, ateliers), sauvegardes automatiques comprises ? Cette action est définitive.")) return;
  // Synchronisation active : sans déconnexion, le coffre redonnerait au rechargement tout ce qui vient d'être effacé
  // (la fusion prend la valeur distante d'une clé absente). Cet appareil est donc déconnecté, et la copie en ligne
  // supprimée si la personne le veut ; si cette suppression échoue, rien n'est effacé.
  const synchro = await lireEtatSynchro().catch(() => null);
  if (synchro) {
    const enLigne = confirm(T("Votre progression est aussi synchronisée. Supprimer aussi la copie en ligne ? (Annuler : cet appareil est seulement déconnecté de la synchronisation ; la copie en ligne reste accessible avec votre code sur vos autres appareils.)"));
    try {
      await (enLigne ? supprimerCopieEnLigne() : deconnecterAppareil());
    } catch (e) {
      annoncer(T("La copie en ligne n'a pas pu être supprimée ({0}) : rien n'a été effacé. Réessayez une fois en ligne.", e.message));
      return;
    }
  }
  CLES_SAUVEGARDE.forEach(effacer);
  effacer("sauvegardesAuto");
  effacer("horodatages");
  effacer("remplacementLocal");
  location.hash = "accueil";
  location.reload();
});

// Sauvegarde dans un fichier, pour transférer sa progression d'un appareil à l'autre
$("btn-exporter").addEventListener("click", () => {
  const donnees = { application: "Esprit critique", version: 1, date: new Date().toISOString(), cles: etatActuel() };
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(new Blob([JSON.stringify(donnees)], { type: "application/json" }));
  lien.download = "esprit-critique-" + new Date().toISOString().slice(0, 10) + ".json";
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(lien.href), 2000);
  annoncer("Progression enregistrée dans un fichier.");
});

$("fichier-import").addEventListener("change", e => {
  const fichier = e.target.files[0];
  if (!fichier) return;
  // Une sauvegarde pèse quelques dizaines de kilo-octets : au-delà de 5 Mo, ce n'en est pas une
  if (fichier.size > 5e6) { annoncer("Ce fichier est trop gros pour être une sauvegarde d'Esprit critique."); e.target.value = ""; return; }
  const lecteur = new FileReader();
  lecteur.onload = () => {
    let donnees;
    try { donnees = JSON.parse(lecteur.result); } catch (erreur) { donnees = null; }
    if (!donnees || donnees.application !== "Esprit critique" || formeDe(donnees.cles) !== "objet") {
      annoncer("Ce fichier n'est pas une sauvegarde d'Esprit critique.");
      return;
    }
    // Seules les clés connues, de la forme attendue, sont reprises, et dans chacune les seuls éléments valides
    const { valides, ecartees } = validerSauvegarde(donnees.cles);
    const date = new Date(donnees.date);
    if (!confirm(T("Remplacer votre progression actuelle par celle du fichier{0} ?", isNaN(date) ? "" : " (" + date.toLocaleDateString(LOCALE) + ")")
      + (ecartees ? " " + T("{0} élément(s) illisible(s) seront ignorés.", ecartees) : ""))) return;
    sauvegarderAuto("avant import");
    remplacerProgression(valides);
    location.hash = "accueil";
    location.reload();
  };
  lecteur.readAsText(fichier);
  e.target.value = "";
});

// Petit message temporaire : en haut de l'écran sur téléphone (en bas, il couvrait l'explication que montrer() venait
// d'amener là, et la barre de la fiche), en bas sur ordinateur (style.css, .annonce)
let minuterieAnnonce;
function annoncer(texte) {
  const a = $("annonce");
  a.textContent = typo(texte);
  a.hidden = false;
  a.classList.remove("visible");
  void a.offsetWidth;
  a.classList.add("visible");
  clearTimeout(minuterieAnnonce);
  minuterieAnnonce = setTimeout(() => { a.classList.remove("visible"); setTimeout(() => { a.hidden = true; }, 300); }, 3200);
}

// Partager le site : menu de partage du téléphone, ou copie du lien
// Pied de page : l'aide des raccourcis, que la seule touche « ? » ne faisait pas découvrir
$("btn-raccourcis").addEventListener("click", () => afficherRaccourcis());
$("btn-partager").addEventListener("click", async () => {
  const adresse = location.origin + location.pathname;
  const donnees = { title: "Esprit critique", text: "Biais cognitifs et sophismes : fiches, quiz et ateliers fondés sur des données réelles.", url: adresse };
  try {
    if (navigator.share) { await navigator.share(donnees); return; }
    await navigator.clipboard.writeText(adresse);
    annoncer(T("Lien copié : {0}", adresse));
  } catch (erreur) {
    if (erreur && erreur.name === "AbortError") return;   // partage annulé par l'utilisateur
    annoncer(T("Lien du site : {0}", adresse));
  }
});

// ===================== États vides (DESIGN.md) =====================
// Un petit dessin au trait de la grammaire de l'emblème : deux traits en pointillé, ailettes à peine tracées, en
// attente de contenu. Décoratif : la phrase qui suit dit pourquoi c'est vide et l'action qui le remplira.
function dessinVide() {
  const s = svg("svg", { viewBox: "0 0 120 48", class: "dessin-vide", "aria-hidden": "true" });
  return dessinerSvg(s, '<path d="M30 14h60M30 34h60" class="pointille"/><path d="M30 14 22 7M30 14l-8 7M90 14l8-7M90 14l8 7M30 34l8-7M30 34l8 7M90 34l-8-7M90 34l-8 7" class="ailettes"/><circle cx="60" cy="24" r="2.5"/>');
}

// ===================== Glyphes de catégorie (DESIGN.md) =====================
// Quatorze glyphes au trait, dans le vocabulaire de l'emblème (lignes, ailettes, points) : en-têtes de catégorie,
// codex, distinctions. Décoratifs : le nom de la catégorie est toujours écrit à côté. Clé : le champ « glyphe » de la catégorie (donnees.js), stable dans les deux langues.
const GLYPHES_CATEGORIE = {
  "probabilites": '<path d="M3 20h18"/><path d="M4 17c4 0 4.5-10 8-10s4 10 8 10"/><path d="M12 7v13" class="pointille"/>',
  "decision": '<path d="M12 21v-8"/><path d="M12 13 6 7M12 13l6-6"/><path d="M6 7h3.5M6 7v3.5M18 7h-3.5M18 7v3.5"/>',
  "memoire-et-attention": '<path d="M3 12c3.5-5.5 14.5-5.5 18 0-3.5 5.5-14.5 5.5-18 0z"/><circle cx="12" cy="12" r="2.6"/>',
  "croyances": '<path d="M4 5.5h16v10h-8l-4.5 3.5v-3.5H4z"/><path d="M8 10.5h8"/>',
  "social": '<circle cx="6" cy="17" r="2.4"/><circle cx="18" cy="17" r="2.4"/><circle cx="12" cy="6.5" r="2.4"/><path d="M8 15.4l2.6-6.6M16 15.4l-2.6-6.6M8.4 17h7.2"/>',
  "image-de-soi": '<ellipse cx="12" cy="9.5" rx="6" ry="7"/><path d="M12 16.5V22M9 22h6"/><path d="M9.5 7.5l2 2"/>',
  "attaque-personnelle": '<path d="M2.5 12h10"/><path d="M9.5 8.5 13 12l-3.5 3.5"/><circle cx="18" cy="12" r="3.5"/>',
  "appel-illegitime": '<path d="M4 9.5v5h3l7.5 4.5v-14L7 9.5z"/><path d="M18 9c1.3 1.6 1.3 4.4 0 6"/>',
  "esquive": '<path d="M4 19c7 0 6-13 16-13"/><path d="M16.5 3 20 6l-3.5 3"/><path d="M4 19h4" class="pointille"/>',
  "fausse-comparaison": '<path d="M12 4v15M7 20h10"/><path d="M4 9.5 20 6"/><path d="M4 9.5l-2 5h4zM20 6l-2 5h4z"/>',
  "causalite": '<circle cx="5.5" cy="12" r="3"/><circle cx="18.5" cy="12" r="3"/><path d="M9 12h6M12.5 9.5 15 12l-2.5 2.5"/>',
  "generalisation": '<circle cx="5" cy="12" r="2.2"/><path d="M8 12h12M8 12l11-6.5M8 12l11 6.5"/>',
  "logique-et-preuve": '<path d="M5 6h14M5 10.5h14"/><path d="M5 14.5h14" class="epais"/><path d="M5 19h9"/>',
  "langage": '<path d="M6 7c-2 1.5-2 4.5 0 5.5M6 12.5c0 2-1 3.5-2.5 4.5M14 7c-2 1.5-2 4.5 0 5.5M14 12.5c0 2-1 3.5-2.5 4.5"/><path d="M17.5 17h3"/>'
};
function glypheCategorie(categorie) {
  const s = svg("svg", { viewBox: "0 0 24 24", class: "glyphe", "aria-hidden": "true" });
  return dessinerSvg(s, GLYPHES_CATEGORIE[categorie.glyphe] || "");
}

// ===================== Réglages et mouvement (DESIGN.md, « Mouvement ») =====================
// reglages = { animations: "auto" | "reduites", sobre, pause }
// Choix effectif : celui de l'utilisateur ; sans choix, « réduites » en mode sobre (concentration), « auto » sinon.
// Relu à chaque fois : le mode sobre se règle ailleurs (profil.js), et une copie gardée au chargement l'écrasait
function choixAnimations() {
  const r = lire("reglages", {}) || {};
  return r.animations === "auto" || r.animations === "reduites" ? r.animations : r.sobre ? "reduites" : "auto";
}
function animationsReduites() {
  return choixAnimations() === "reduites" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
// Le réglage réduit pose data-animations="reduites", que style.css traite comme prefers-reduced-motion ; le mode
// sobre pose la classe « sobre » sur la page (style.css)
function appliquerAnimations() {
  if (choixAnimations() === "reduites") document.documentElement.dataset.animations = "reduites";
  else delete document.documentElement.dataset.animations;
  document.documentElement.classList.toggle("sobre", modeSobre());
  document.querySelectorAll(".bouton-sobre").forEach(b => b.setAttribute("aria-pressed", String(modeSobre())));
  document.querySelectorAll("[data-animations-choix]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.animationsChoix === choixAnimations())));
}
document.querySelectorAll("[data-animations-choix]").forEach(b => b.addEventListener("click", () => {
  ecrire("reglages", { ...(lire("reglages", {}) || {}), animations: b.dataset.animationsChoix });
  appliquerAnimations();
}));
appliquerAnimations();
// Bouton de l'en-tête : le mode sobre s'active et se quitte de partout, pas seulement depuis le profil. Seules les pages
// sans partie en cours sont redessinées : redessiner un jeu ou un quiz perdrait la partie (et la compterait abandonnée) ;
// ailleurs, le changement vaut dès l'écran suivant.
document.querySelectorAll(".bouton-sobre").forEach(b => b.addEventListener("click", () => {
  choisirModeSobre(!modeSobre());
  const vue = location.hash.slice(1).split("/")[0];
  if (["", "accueil", "profil", "biais", "sophismes", "cartes", "guide", "ateliers"].includes(vue)) { const y = window.scrollY; afficherPage(); window.scrollTo(0, y); }
  annoncer(modeSobre() ? T("Mode sobre activé : l'essentiel, sans points ni distractions.") : T("Mode sobre quitté."));
}));

// Point d'entrée unique des animations lancées par script (element.animate n'est pas arrêté par la règle CSS) :
// rien quand le mouvement doit être réduit. L'appelant pose d'abord l'état final ; l'animation y mène, et cet état
// reste juste même si elle n'a pas lieu ou est interrompue.
function animer(element, images, options) {
  if (!element || typeof element.animate !== "function" || animationsReduites()) return null;
  return element.animate(images, Object.assign({ duration: 280, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" }, options));
}
// Changement de page : transition de vue quand le navigateur la connaît et que le mouvement n'est pas réduit. Pas dans
// un cadre (les bancs d'essai) : la mise à jour y attendrait une capture d'écran que le cadre ne fait pas toujours.
function transitionDeVue(majDom) {
  if (typeof document.startViewTransition !== "function" || animationsReduites() || window.top !== window) { majDom(); return; }
  // Deux changements d'adresse rapprochés interrompent la transition : son rejet est attendu, pas une erreur
  const transition = document.startViewTransition(majDom);
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
}

// Article du guide « Lire une pièce » (piece-interface.js) : seulement quand la pièce du jour est publiée
if (PIECE_VISIBLE) pieceArticleGuide();
// Guide, « Cas célèbres et leurs sources » : les deux cas de chaque fiche (elle n'en montre qu'un par jour), avec leur
// source vérifiée. Un cas sans source enregistrée n'y figure pas. Chaque cas a son ancre (#guide/cas-<type>-<id>[-2]),
// où mène la recherche (recherche.js, dernier groupe de résultats).
function casSources() {
  const liste = [];
  Object.entries(TYPES).forEach(([type, conf]) => conf.fiches.forEach(f => [["celebre", ""], ["celebre2", "-2"]].forEach(([champ, suffixe]) => {
    if (f[champ] && f[champ + "Source"]) liste.push({ type, fiche: f, texte: f[champ], source: f[champ + "Source"], ancre: "cas-" + type + "-" + f.id + suffixe });
  })));
  return liste;
}
(function articleCasCelebres() {
  const sommaire = document.querySelector("#vue-guide .sommaire"), avant = $("g-lexique");
  if (!sommaire || !avant) return;
  const li = el("li");
  li.appendChild(lienVers("#guide/cas", "Cas célèbres et leurs sources"));
  const ref = sommaire.querySelector('a[href="#guide/lexique"]');
  if (ref) ref.parentNode.before(li); else sommaire.appendChild(li);
  const art = el("article", "carte");
  art.id = "g-cas";
  art.append(el("h2", null, "Cas célèbres et leurs sources"),
    el("p", null, "Les cas réels des fiches, avec la source qui les rattache à la notion. Une fiche qui en a deux n'en montre qu'un par jour : les voici tous les deux."));
  const verifiez = el("p", null, "Ne nous croyez pas sur parole : ces sources sont là pour être vérifiées. Une erreur ? ");
  verifiez.appendChild(lienSignaler(T("Cas célèbres"), T("Signalez-la")));
  art.appendChild(verifiez);
  casSources().forEach(c => {
    const bloc = el("div", "cas-source");
    bloc.id = "g-" + c.ancre;
    const titre = el("h3");
    titre.appendChild(lienVers("#" + c.type + "/" + c.fiche.id, c.fiche.nom));
    bloc.append(titre, el("p", null, c.texte), el("p", "source", T("Source : {0}.", c.source)));
    art.appendChild(bloc);
  });
  avant.before(art);
})();
// Ce que contient le site, en tête du guide (la phrase était sous la salutation de l'accueil) ; chiffres à jour
function phraseDuSite() {
  return T("{0} biais et {1} sophismes, un quiz qui revient sur vos erreurs, et {2} ateliers en {3} thèmes, des chiffres du monde à la vérification d'une information.", BIAIS.length, SOPHISMES.length, tousLesAteliers().length, THEMES_ATELIERS.length);
}
if ($("guide-site")) $("guide-site").prepend(texteNoeud(phraseDuSite() + " "));
// Guide (plus de 30 écrans sur téléphone) : sous chaque article, un lien qui remonte au sommaire. Hors de l'article,
// pour que la recherche (recherche.js, texte de l'article) ne trouve pas « sommaire » partout
document.querySelectorAll("#vue-guide article.carte[id^='g-']").forEach(article => {
  const p = el("p", "retour-sommaire");
  p.appendChild(lienVers("#guide", "Revenir au sommaire", "lien-discret"));
  article.after(p);
});

// Fil de mémoire sous l'en-tête : un trait d'encre par notion apprise au quiz, sur la longueur de tout le catalogue.
// Chaque trait pâlit et s'amincit à mesure que sa révision approche (boîtes de Leitner, memoire) : la courbe de
// l'oubli rendue visible, plutôt qu'une barre qui ne fait que monter. Aucun progrès offert au départ : un fil vide
// reste vide (effet du progrès offert, Nunes et Drèze, 2006). Toucher le fil ouvre sa légende et l'action utile.
function dessinerFilMemoire() {
  const entete = document.querySelector(".entete");
  if (!entete) return;
  let fil = $("fil-memoire"), legende = $("fil-legende");
  if (!fil) {
    fil = el("button", "fil-memoire");
    fil.id = "fil-memoire";
    fil.type = "button";
    fil.setAttribute("aria-expanded", "false");
    fil.setAttribute("aria-controls", "fil-legende");
    legende = el("div", "fil-legende");
    legende.id = "fil-legende";
    legende.hidden = true;
    fil.addEventListener("click", () => {
      legende.hidden = !legende.hidden;
      fil.setAttribute("aria-expanded", String(!legende.hidden));
    });
    entete.after(fil, legende);
  }
  const auj = aujourdHui();
  const apprises = Object.keys(memoire).filter(c => INDEX.has(c))
    // Les plus fraîches à gauche, celles qui s'effacent à droite
    .map(c => [c, Math.min(1, Math.max(0, (memoire[c].d - auj) / (INTERVALLES[memoire[c].b] || 1)))])
    .sort((a, b) => b[1] - a[1]);
  const dues = apprises.filter(([, f]) => f === 0).length;
  const traits = el("span", "fil-traits");
  traits.setAttribute("aria-hidden", "true");
  apprises.forEach(([, f]) => {
    const t = el("span", f === 0 ? "efface" : null);
    t.style.setProperty("--frais", f.toFixed(2));
    traits.appendChild(t);
  });
  const reste = el("span", "fil-reste");
  reste.style.setProperty("--part", Math.max(0, INDEX.size - apprises.length));
  traits.appendChild(reste);
  fil.replaceChildren(traits);

  let phrase;
  if (!apprises.length) phrase = T("Votre fil de mémoire est vide. Chaque notion apprise au quiz y laissera un trait, qui pâlira jusqu'à sa révision.");
  else if (dues) phrase = T("{0} sur {1} s'effacent : leur révision est due.", pluriel(dues, "notion"), apprises.length);
  else {
    const dans = prochaineRevision() - auj;
    phrase = T("{0} sur {1}, toutes encore fraîches. Prochaine révision dans {2}.", pluriel(apprises.length, "notion"), INDEX.size, pluriel(dans, "jour"));
  }
  fil.setAttribute("aria-label", T("Fil de mémoire : {0}", phrase));
  legende.replaceChildren(el("p", null, phrase),
    el("p", "source", "Chaque trait est une notion apprise ; il pâlit à mesure que l'oubli approche, et reprend son encre à chaque révision réussie."));
  if (dues) {
    const b = el("button", "bouton", "Réviser maintenant");
    b.type = "button";
    b.addEventListener("click", () => { legende.hidden = true; fil.setAttribute("aria-expanded", "false"); lancerSeance(); });
    legende.appendChild(b);
  } else if (!apprises.length) legende.appendChild(lienVers("#quiz", "Commencer un quiz", "bouton"));
}
dessinerFilMemoire();
window.addEventListener("hashchange", dessinerFilMemoire);

// Thème : automatique (selon l'appareil), clair ou sombre. Le script de l'en-tête l'applique avant l'affichage.
function appliquerTheme(choix) {
  if (choix === "light" || choix === "dark") document.documentElement.dataset.theme = choix;
  else delete document.documentElement.dataset.theme;
  document.querySelectorAll("[data-theme-choix]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.themeChoix === (choix || "auto"))));
  // Couleur de la barre du navigateur, sur téléphone
  const sombre = choix === "dark" || (choix !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => { m.content = sombre ? "#151515" : "#f4f4f2"; });
}
document.querySelectorAll("[data-theme-choix]").forEach(b => b.addEventListener("click", () => {
  const choix = b.dataset.themeChoix;
  if (choix === "auto") effacer("theme"); else ecrire("theme", choix);
  appliquerTheme(choix);
  if (choix === "dark") trouverSecret("noctambule");   // secret (profil.js)
}));
appliquerTheme(lire("theme", "auto"));

// Langue : la page française (/) et la page anglaise (/en/) ont les mêmes adresses après le « # ».
// Le choix est mémorisé : la page française renvoie vers l'anglaise (script de l'en-tête) si l'on a choisi l'anglais.
function majLiensLangue() {
  document.querySelectorAll("[data-langue]").forEach(a => {
    const racine = a.dataset.langue === LANGUE ? "./" : (LANGUE === "en" ? "../" : "en/");
    a.href = racine + location.hash;
  });
}
document.querySelectorAll("[data-langue]").forEach(a => a.addEventListener("click", () => ecrire("langue", a.dataset.langue)));
window.addEventListener("hashchange", majLiensLangue);
majLiensLangue();

// ===================== Scripts chargés à la demande =====================
// Les plus lourds, inutiles au premier affichage, ne se chargent qu'à l'ouverture de l'atelier qui s'en sert : les
// données du Grand test (≈ 73 Kio compressés) et les contours des pays (≈ 39 Kio). Trusted Types (CSP « trusted-types
// esprit-critique ») : l'adresse d'un script passe par la seule règle nommée, qui n'accepte que cette liste fermée,
// écrite ici en dur, et l'adresse du service worker ; rien n'est calculé à partir de l'adresse de la page (SECURITE.md).
const ADRESSE_SW = LANGUE === "en" ? "../sw.js" : "sw.js";
const SCRIPTS_DIFFERES = {
  "grand-test": LANGUE === "en" ? ["../grand-test-donnees.js", "grand-test-donnees.js"] : ["grand-test-donnees.js"],
  "pays-formes": [LANGUE === "en" ? "../pays-formes.js" : "pays-formes.js"]
};
const POLITIQUE_TT = window.trustedTypes ? trustedTypes.createPolicy("esprit-critique", { createScriptURL: u => {
  if (u !== ADRESSE_SW && !Object.values(SCRIPTS_DIFFERES).some(l => l.includes(u))) throw new TypeError("Adresse de script refusée : " + u);
  return u;
} }) : null;
const adresseScript = u => POLITIQUE_TT ? POLITIQUE_TT.createScriptURL(u) : u;
const chargementsDifferes = {};
// Charge un groupe de scripts, dans l'ordre, une seule fois ; rend une promesse. Un échec (hors ligne sans copie) est
// oublié, pour qu'une nouvelle tentative recommence
function chargerDiffere(nom) {
  if (!chargementsDifferes[nom]) {
    chargementsDifferes[nom] = SCRIPTS_DIFFERES[nom].reduce((avant, src) => avant.then(() => new Promise((ok, echec) => {
      const s = document.createElement("script");
      s.src = adresseScript(src);
      s.onload = ok;
      s.onerror = () => echec(new Error(src));
      document.body.appendChild(s);
    })), Promise.resolve());
    chargementsDifferes[nom].catch(() => { delete chargementsDifferes[nom]; });
  }
  return chargementsDifferes[nom];
}

// Mode hors ligne : le service worker garde une copie du site (sw.js). Seulement en HTTPS ou en local.
// Seulement pour la page elle-même, pas dans un cadre (les bancs d'essai chargent le site dans un cadre)
if ("serviceWorker" in navigator && window.top === window && (location.protocol === "https:" || location.hostname === "localhost")) {
  navigator.serviceWorker.register(adresseScript(ADRESSE_SW)).catch(() => { /* hors ligne indisponible : le site fonctionne normalement */ });
}

// Verdicts longs (plus d'une ligne environ) : italique en 17 px au lieu de 19, moins fatigant à lire
new MutationObserver(mutations => mutations.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType !== 1) return;
  [n, ...n.querySelectorAll(".verdict")].forEach(v => {
    if (v.classList.contains("verdict") && v.textContent.length > 48) v.classList.add("verdict-long");
  });
}))).observe(document.querySelector("main"), { childList: true, subtree: true });

// L'emblème est une illusion de Müller-Lyer : un clic montre que les deux traits sont égaux
document.querySelector(".marque").addEventListener("click", () => {
  const embleme = document.querySelector(".embleme");
  if (embleme.classList.contains("revele")) return;
  embleme.classList.add("revele");
  noterDrapeau("embleme");
  annoncer("Les deux traits de l'emblème ont la même longueur. Le savoir ne change rien à ce que vous voyez.");
  setTimeout(() => embleme.classList.remove("revele"), 3400);
});

// Clavier : 1 à 4 pour répondre, Entrée ou → pour passer à la suite
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const cible = e.target;
  // Dans les ateliers, Entrée passe au champ suivant, puis valide
  if (e.key === "Enter" && cible.matches && cible.matches("input.champ")) {
    const zone = cible.closest(".carte") || document;
    const champs = [...zone.querySelectorAll("input.champ:not(:disabled)")];
    const i = champs.indexOf(cible);
    e.preventDefault();
    if (i >= 0 && i < champs.length - 1 && champs[i + 1].value === "") { champs[i + 1].focus(); return; }
    const bouton = zone.querySelector("[data-valider]:not(:disabled)");
    if (bouton) bouton.click();
    return;
  }
  // Sur un curseur, Entrée valide
  if (e.key === "Enter" && cible.matches && cible.matches("input[type=range]")) {
    const bouton = (cible.closest(".carte") || document).querySelector("[data-valider]:not(:disabled)");
    if (bouton) { e.preventDefault(); bouton.click(); }
    return;
  }
  if (cible.matches && cible.matches("input, textarea, select")) return;
  if (e.key === "?") { e.preventDefault(); afficherRaccourcis(); return; }
  // « / » : la recherche, comme sur la plupart des sites (hors d'un champ : vérifié plus haut)
  if (e.key === "/" && $("recherche-globale")) { e.preventDefault(); $("recherche-globale").focus(); return; }
  const section = document.querySelector("main > section:not([hidden])");
  if (!section) return;
  // Certitude au quiz : 7 Sûr, 8 Plutôt sûr, 9 Au hasard (les touches 1 à 5 restent aux réponses)
  const certitude = /^[789]$/.test(e.key) && section.querySelectorAll(".certitude [data-niveau]")[Number(e.key) - 7];
  if (certitude) {
    e.preventDefault();
    certitude.click();
  } else if (/^[1-9]$/.test(e.key)) {
    // Sur l'accueil, un défi en cours passe avant la situation du jour
    const portee = section.querySelector(".defi-jour .choix:not(:disabled)") ? section.querySelector(".defi-jour") : section;
    const choix = portee.querySelectorAll(".choix:not(:disabled)");
    if (choix[Number(e.key) - 1]) { e.preventDefault(); choix[Number(e.key) - 1].click(); }
  } else if (PIECE_VISIBLE && (e.key === "p" || e.key === "P") && !e.metaKey && !e.ctrlKey && !e.altKey
    && section.id !== "vue-chiffres" && section.id !== "vue-tests") {   // dans un atelier, P peut être une réponse (« pile »)
    e.preventDefault();
    location.hash = "#piece";
  } else if (e.key === "r" || e.key === "R") {
    const tirer = section.querySelector("[data-tirer]:not(:disabled)");
    if (tirer) { e.preventDefault(); tirer.click(); }
  } else if (e.key === " " && !cible.matches("a, button")) {
    const retourner = section.querySelector("[data-retourner]");
    if (retourner) { e.preventDefault(); retourner.click(); }
  } else if (e.key === "Enter" || e.key === "ArrowRight") {
    const suite = section.querySelector("[data-suivant]");
    if (suite && !cible.matches("a, button")) { e.preventDefault(); suite.click(); }
  }
});

// Aide des raccourcis clavier (touche « ? ») : une boîte de dialogue native, fermée par Échap ou par son bouton
const RACCOURCIS = [["1 à 9", "Choisir la réponse de ce rang"], ["7, 8, 9", "Certitude : sûr, plutôt sûr, au hasard"], ["Entrée ou →", "Question suivante, valider"],
  ["R", "Tirer une autre carte, un autre défi"], ...(PIECE_VISIBLE ? [["P", "Ouvrir la pièce du jour"]] : []), ["Espace", "Retourner une carte (mode « Cartes »)"],
  ["/", "Aller à la recherche"], ["↑ ↓, Entrée, Échap", "Dans la recherche : parcourir les résultats, ouvrir, fermer"], ["?", "Afficher cette aide"]];
function afficherRaccourcis() {
  let boite = document.querySelector(".aide-raccourcis");
  if (!boite) {
    boite = el("dialog", "aide-raccourcis");
    boite.setAttribute("aria-labelledby", "titre-raccourcis");
    const titre = el("h2", null, "Raccourcis clavier");
    titre.id = "titre-raccourcis";
    const liste = el("dl", "liste-raccourcis");
    RACCOURCIS.forEach(([touche, action]) => liste.append(el("dt", null, touche), el("dd", null, action)));
    const fermer = el("button", "bouton", "Fermer");
    fermer.type = "button";
    fermer.addEventListener("click", () => boite.close());
    boite.append(titre, liste, fermer);
    document.body.appendChild(boite);
  }
  if (!boite.open) boite.showModal();
}

// Installation : quand le navigateur la propose (beforeinstallprompt), un bouton discret dans les réglages du profil
let invitationInstallation = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); invitationInstallation = e; });
function boutonInstallation() {
  if (!invitationInstallation) return null;
  const b = el("button", "bouton secondaire", "Installer l'application");
  b.type = "button";
  b.addEventListener("click", async () => {
    invitationInstallation.prompt();
    await invitationInstallation.userChoice.catch(() => null);
    invitationInstallation = null;
    b.remove();
  });
  return b;
}

// Hors ligne complet : le service worker n'enregistre d'office que la langue visitée ; ce bouton lui fait enregistrer
// les deux. Résultat écrit sous le bouton et annoncé ; deux minutes au plus (service worker absent ou réseau coupé)
function boutonHorsLigne() {
  if (!("serviceWorker" in navigator)) return null;
  // Une section à part, comme « Synchroniser mes appareils » : sans intitulé ni marge, le bouton semblait en faire partie
  const bloc = el("section", "hors-ligne");
  bloc.append(el("h3", "titre-bloc", "Hors ligne"),
    el("p", "source", "Le site fonctionne sans connexion une fois chargé, dans la langue visitée. Ce bouton enregistre aussi l'autre langue."));
  const b = el("button", "bouton secondaire", "Tout garder pour le hors-ligne");
  b.type = "button";
  const etat = el("p", "source");
  const dire = texte => { etat.textContent = typo(texte); annoncer(texte); };
  b.addEventListener("click", async () => {
    b.disabled = true;
    dire(T("Enregistrement en cours…"));
    let ecoute = null, minuterie = null;
    try {
      const reponse = await Promise.race([
        navigator.serviceWorker.ready.then(r => new Promise(ok => {
          ecoute = e => { if (e.data && e.data.type === "tout-garder") ok(e.data); };
          navigator.serviceWorker.addEventListener("message", ecoute);
          r.active.postMessage({ type: "tout-garder" });
        })),
        new Promise((ok, ko) => { minuterie = setTimeout(() => ko(new Error("délai")), 120000); })
      ]);
      dire(reponse.manquants ? T("{0} fichiers n'ont pas pu être enregistrés : vérifiez votre connexion, puis réessayez.", reponse.manquants)
        : T("Tout est enregistré : le site fonctionne hors ligne, en français et en anglais."));
    } catch (erreur) {
      dire(T("L'enregistrement hors ligne n'a pas abouti : vérifiez votre connexion, puis réessayez."));
    }
    clearTimeout(minuterie);
    if (ecoute) navigator.serviceWorker.removeEventListener("message", ecoute);
    b.disabled = false;
  });
  bloc.append(b, etat);
  return bloc;
}

// Applique la typographie française au texte fixe de la page (guide, titres)
(function typographierPage() {
  const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let noeud;
  while ((noeud = marcheur.nextNode())) {
    if (!noeud.parentElement.closest("script, style")) noeud.nodeValue = typo(noeud.nodeValue);
  }
})();

// ===================== Premier affichage =====================
document.querySelector('.onglet[data-onglet="fiches"]').href = "#" + etat.type;
if (!location.hash) history.replaceState(null, "", "#accueil");
// Maîtrise et points (profil.js) : la progression passée convertie une fois en points, puis la photographie du jour
rattraperProgression();
cloreAbandon();   // partie laissée inachevée à la visite précédente (niveaux.js)
majMaitrise(false);
afficherPage();
// Le message statique « Chargement… » (index.html), visible tant que les scripts arrivaient, n'a plus lieu d'être
const messageChargement = document.getElementById("chargement");
if (messageChargement) messageChargement.remove();
// Synchronisation chiffrée (coffre.js) : rien si SYNCHRO_URL est vide ou si aucun compte n'est actif sur cet appareil
demarrerSynchro();
