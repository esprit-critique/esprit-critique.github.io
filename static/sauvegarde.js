// sauvegarde.js : validation profonde de la progression qui vient de l'extérieur (fichier importé, sauvegarde
// automatique restaurée, et plus tard synchronisation). Une valeur d'une autre forme bloquerait le site, et une clé
// « __proto__ » pourrait modifier les objets de base : chaque clé a son schéma, et un élément invalide est écarté
// seul, sans rejeter le reste. Les champs non décrits sont gardés (pour ne rien perdre d'une donnée légitime), mais
// bornés comme une valeur « libre ». Appelé seulement depuis des fonctions : INDEX et tousLesAteliers() viennent
// de scripts chargés après celui-ci.
//
// Grammaire d'un schéma :
//   "entier" (0 à 10⁹), "jour" (numéro de jour, 0 à 10⁶), "nombre" (fini), "texte", "booleen", "paire" ([entier, entier]),
//   "fiche" (clé d'une fiche existante, « biais:ancrage »), "id" (texte ou nombre), "libre" (toute valeur JSON bornée),
//   ["liste", schéma, longueur max], ["dico", schéma, nombre de clés max, contrôle des clés ("fiche", "atelier", "jour") ?],
//   { champ: schéma, …, "!": [champs obligatoires] } (objet : un champ invalide est retiré ; si c'est un champ obligatoire,
//   tout l'objet est écarté, car le code le lit sans vérifier).

const SAUVEGARDE_INTERDITS = new Set(["__proto__", "constructor", "prototype"]);
const SAUVEGARDE_BORNES = { texte: 20000, liste: 5000, dico: 5000, profondeur: 12 };

// Un historique de parties : jour et mesures, chacune facultative
const SCH_HISTORIQUE = ["liste", "nombre", 100];
const SCH_PARTIES = { n: "entier", record: "nombre", sur: "nombre", historique: SCH_HISTORIQUE, jour: "jour", reussites90: "entier", largeur: "entier" };
const SCH_MONTY = { garder: "paire", changer: "paire", "!": ["garder", "changer"] };

const SCHEMAS_SAUVEGARDE = {
  acquis: ["liste", "fiche", 500],
  memoire: ["dico", { b: "boite", d: "jour", n: "entier", j: "entier" }, 500, "fiche"],
  records: ["dico", "nombre", 100],
  activite: ["liste", "jour", 2000],
  jour: { jour: "jour", choix: "id" },
  derniereFiche: "texte",
  modeQuiz: "texte",
  typeFiches: "texte",
  erreurs: ["liste", "texte", 500],
  experiencesFaites: ["liste", "id", 500],
  jeuxFaits: ["liste", "id", 500],
  etalonnage: ["dico", "libre", 100],
  points: { rapport: "nombre", avecRepere: "booleen" },
  resultatsAteliers: ["dico", Object.assign({ niveaux: ["dico", Object.assign({ "!": ["historique"] }, SCH_PARTIES), 10] }, SCH_PARTIES), 500, "atelier"],
  vus: ["dico", ["liste", "libre", 5000], 500],   // « libre » : deux ateliers y écrivent null (identifiant absent)
  confiance: ["dico", "paire", 20],
  fourchettes: "paire",
  illusions: ["liste", { j: "jour", avant: "nombre", apres: "nombre" }, 200],
  montyHall: { 3: SCH_MONTY, 10: SCH_MONTY, "!": ["3", "10"] },
  reponsesPensee: ["dico", "entier", 500],
  ancrages: ["liste", { j: "jour", h: "nombre", b: "nombre" }, 200],
  hasardEcrit: ["liste", { j: "jour", c: "entier", l: "entier" }, 200],
  imprevisible: ["liste", { j: "jour", v: "entier", n: "entier", k: "entier", "!": ["v", "n", "k"] }, 200],
  // Par tâche (gd, pfc, cachette) : parties retenues, poids des hypothèses, comptes des contextes (devin.js, devinHabitudes)
  devinHabitudes: ["dico", { n: "entier", p: ["dico", "nombre", 60], c: ["dico", ["dico", ["liste", "nombre", 9], 300], 60], "!": ["n"] }, 3],
  themePays: "texte",
  vfJour: { j: "jour", id: "id", r: "libre" },
  duels: ["dico", "paire", 2000],
  certitudeQuiz: "booleen",
  certitudes: ["dico", "paire", 10],
  erreursSures: ["liste", { cle: "fiche", j: "jour" }, 200],
  debats: ["liste", { j: "jour", d: "nombre", det: "entier", s: "entier", fa: "entier", r: "entier", id: "texte" }, 200],
  logique: ["liste", { j: "jour", l: "nombre", c: "nombre", rejet: "booleen", fautif: "booleen" }, 200],
  etudes: ["liste", { j: "jour" }, 200],
  previsions: ["liste", { id: "id", texte: "texte", p: "nombre", echeance: "jour", creee: "jour" }, 1000],
  niveaux: ["dico", { niveau: "entier", mode: "texte", parties: "entier", serie: "entier" }, 500],
  defiJour: { jour: "jour", score: "nombre" },
  pieceJour: { jour: "jour", niveau: "entier", v: "entier", note: "nombre", s: "texte", "!": ["jour", "note"],
    reponse: { o: ["liste", "id", 20], n: ["dico", "id", 20], m: ["liste", "id", 4], r: "booleen", c: "texte", x: ["liste", "nombre", 2], d: "libre" } },
  pieces: ["liste", { j: "jour", n: "entier", v: "entier", o: "texte", g: "texte", note: "nombre", e: "booleen", c: "texte",
    p: ["liste", "id", 8], t: ["liste", "id", 8], l: ["liste", "id", 8] }, 120],
  pieceBilan: { p: ["dico", ["liste", "entier", 4], 60], l: ["dico", ["liste", "entier", 2], 30] },
  chrono: ["dico", "nombre", 100],
  theme: "texte",
  reperages: ["liste", { cle: "fiche", j: "jour", note: "texte" }, 1000],
  ceciteFaite: "booleen",
  bingo: { graine: "id", cochees: ["liste", "entier", 100] },
  decisions: ["liste", { id: "id", texte: "texte", creee: "jour", bilan: "jour", bilanFait: "jour", issue: "texte", jugement: "texte" }, 200],
  bilanFormes: ["dico", { jour: "jour", score: "nombre" }, 20],
  grandTest: ["dico", "libre", 1000],
  reglages: { animations: "texte", sobre: "booleen", pause: "booleen" },
  fichesLues: ["liste", "fiche", 500],
  maitrise: { jours: ["dico", ["liste", "nombre", 10], 500, "jour"], meilleure: "nombre", depuis: "jour", grade: "grade" },
  lucidite: { total: "nombre", jours: ["dico", "nombre", 200, "jour"], compteurs: ["dico", "libre", 200], uniques: ["dico", "nombre", 2000],
    journal: ["liste", ["liste", "libre", 3], 60], rattrapage: "nombre", rattrapageVu: "booleen", cumuls: ["dico", "entier", 20] },
  distinctions: { obtenues: ["liste", "texte", 100], drapeaux: { embleme: "booleen", illusions: ["liste", "texte", 50], secrets: ["liste", "texte", 50] } },
  objectif: "entier",
  jourMax: "jour",   // plus grand jour vu (aujourdHui, app.js)
  // Partie d'atelier commencée et pas encore terminée (deroulerNiveaux, niveaux.js)
  partieEnCours: { id: "id", niveau: "entier", debut: "jour", reponses: "entier", justes: "entier", sur: "entier", "!": ["id", "reponses", "justes", "sur"] },
  // Série de quiz laissée en cours (app.js, sauverQuizEnCours) : fiches désignées par leur clé, rang de la situation
  quizEnCours: { j: "jour", mode: "texte", index: "entier", bonnes: "nombre", points: ["liste", "nombre", 30],
    q: ["liste", { f: "fiche", c: "entier", o: ["liste", "fiche", 4], v: "fiche", l: "booleen", r: "fiche", rl: "texte", n: "texte", a: "booleen", s: "booleen", ra: "booleen", "!": ["f", "o"] }, 30],
    "!": ["j", "mode", "index", "q"] },
  // Situations saines et option « aucune erreur » du quiz (app.js, noterVigilance)
  vigilance: { s: "paire", m: "paire" },
  transfert: ["dico", { j: "jour", r: "entier", c: "texte", "!": ["j", "r"] }, 200],
  // Parcours du jour (parcours-jour.js) : plan du jour, étapes faites, facteurs de durée, historique, découverte.
  // La cible d'une étape (fiche, atelier ou contenu du quiz) est libre ici : l'interface ignore un identifiant inconnu.
  parcoursJour: { j: "jour", e: ["liste", { g: "texte", c: "libre", r: "texte", v: ["liste", "libre", 4], m: "nombre", dom: "texte", "!": ["g", "r"] }, 5],
    f: ["liste", "entier", 5], fi: ["liste", "entier", 5], o: "booleen", r: { q: "nombre", f: "nombre", a: "nombre" }, k: "nombre",
    h: ["liste", ["liste", "nombre", 6], 30], d: "entier", p: ["dico", "jour", 100], mn: "nombre", t: ["liste", "nombre", 5], justes: "entier", reponses: "entier",
    gagne: "booleen", pts: "entier", q: "entier", qr: "entier", qo: "libre", qj: "libre", "!": ["j", "e"] },
  // Mode « Même erreur ? » du quiz (app.js) : [paires vues, paires justes], comptées dans le transfert
  memeErreur: "paire",
  profil: { pseudo: "texte", accueilFait: "booleen", piege: "texte", personnage: { forme: "texte", genre: "texte", equipement: "texte", fond: "texte" } },
  parcours: { actif: "texte", quiz: ["dico", "booleen", 50] }
};

// Identifiants d'ateliers acceptés : ceux de la liste des ateliers (le banc « ateliers » vérifie qu'il n'en manque aucun)
function sauvegardeAteliersConnus() {
  return new Set(tousLesAteliers().map(a => a.atelier.id));
}

// Valeur nettoyée selon le schéma, ou undefined si elle est invalide
function nettoyerSauvegarde(schema, v, profondeur = 0, contexte = {}) {
  if (profondeur > SAUVEGARDE_BORNES.profondeur) return undefined;
  const entier = (min, max) => Number.isInteger(v) && v >= min && v <= max ? v : undefined;
  if (typeof schema === "string") switch (schema) {
    case "entier": return entier(0, 1e9);
    case "jour": return entier(0, 1e6);
    // Bornes propres (audit du 10 décembre 2026, T9) : boîte de révision 0 à 5, rang d'un grade existant
    case "boite": return entier(0, 5);
    case "grade": return entier(0, typeof GRADES === "undefined" ? 1e9 : GRADES.length - 1);
    case "nombre": return typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= 1e12 ? v : undefined;
    case "texte": return typeof v === "string" && v.length <= SAUVEGARDE_BORNES.texte ? v : undefined;
    case "booleen": return typeof v === "boolean" ? v : undefined;
    case "paire": return Array.isArray(v) && v.length === 2 && v.every(x => Number.isInteger(x) && x >= 0 && x <= 1e9) ? [v[0], v[1]] : undefined;
    case "fiche": return typeof v === "string" && INDEX.has(v) ? v : undefined;
    case "id": return typeof v === "string" ? nettoyerSauvegarde("texte", v) : nettoyerSauvegarde("nombre", v);
    case "libre":
      if (v === null || typeof v === "boolean") return v;
      if (typeof v === "number") return nettoyerSauvegarde("nombre", v);
      if (typeof v === "string") return nettoyerSauvegarde("texte", v);
      return nettoyerSauvegarde(Array.isArray(v) ? ["liste", "libre", SAUVEGARDE_BORNES.liste] : ["dico", "libre", SAUVEGARDE_BORNES.dico], v, profondeur, contexte);
    default: return undefined;
  }
  if (Array.isArray(schema)) {
    const [genre, sous, max, cles] = schema;
    if (genre === "liste") {
      if (!Array.isArray(v)) return undefined;
      // Les plus récents sont à la fin : au-delà de la longueur maximale, on garde la fin
      return v.slice(-max).map(x => nettoyerSauvegarde(sous, x, profondeur + 1, contexte)).filter(x => x !== undefined);
    }
    if (genre === "dico") {
      if (v === null || typeof v !== "object" || Array.isArray(v)) return undefined;
      const sortie = {};
      const ateliers = cles === "atelier" ? (contexte.ateliers = contexte.ateliers || sauvegardeAteliersConnus()) : null;
      // Clés « jour » : entiers sous leur forme canonique seulement. « toString », « 1e400 » ou « 01 » donnaient, lus
      // comme des nombres, une entrée absente, et photographier() plantait à chaque chargement (audit de sécurité du
      // 10 décembre 2026). Les clés entières s'énumèrent dans l'ordre croissant : on garde les plus récentes
      const entrees = cles === "jour" ? Object.entries(v).filter(([k]) => /^(0|[1-9]\d{0,6})$/.test(k)).slice(-max) : Object.entries(v).slice(0, max);
      for (const [k, x] of entrees) {
        if (SAUVEGARDE_INTERDITS.has(k) || k.length > 200) continue;
        if (cles === "fiche" && !INDEX.has(k)) continue;
        if (ateliers && !ateliers.has(k)) continue;
        const r = nettoyerSauvegarde(sous, x, profondeur + 1, contexte);
        if (r !== undefined) sortie[k] = r;
      }
      return sortie;
    }
    return undefined;
  }
  // Objet à champs nommés : les champs décrits suivent leur schéma, les autres sont gardés comme valeurs libres
  if (v === null || typeof v !== "object" || Array.isArray(v)) return undefined;
  const sortie = {};
  for (const [k, x] of Object.entries(v).slice(0, SAUVEGARDE_BORNES.dico)) {
    if (SAUVEGARDE_INTERDITS.has(k) || k.length > 200) continue;
    const r = nettoyerSauvegarde(k !== "!" && Object.prototype.hasOwnProperty.call(schema, k) ? schema[k] : "libre", x, profondeur + 1, contexte);
    if (r !== undefined) sortie[k] = r;
  }
  return (schema["!"] || []).every(k => k in sortie) ? sortie : undefined;
}

// Progression nettoyée : { cle: valeur } pour les seules clés connues et valides ; « ecartees » compte les clés refusées
function validerSauvegarde(cles) {
  const valides = {};
  let ecartees = 0;
  if (cles === null || typeof cles !== "object" || Array.isArray(cles)) return { valides, ecartees: 1 };
  const contexte = {};
  for (const [cle, valeur] of Object.entries(cles)) {
    const schema = SCHEMAS_SAUVEGARDE[cle];
    const r = schema && CLES_SAUVEGARDE.includes(cle) ? nettoyerSauvegarde(schema, valeur, 0, contexte) : undefined;
    // En plus, la forme de premier niveau (FORMES_SAUVEGARDE) et, pour grandTest, la vérification propre au Grand test
    if (r === undefined || !formeValide(cle, r)) ecartees++;
    else valides[cle] = r;
  }
  return { valides, ecartees };
}
