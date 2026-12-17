// tirage.js : relancer le hasard (refonte, lot 3). Partout où le site tire au sort, on peut tirer de nouveau, sans
// retomber sur la même chose : sac de tirage, bandeau de tirage sur la fiche, mode « Cartes » (recto verso), carte
// « Au hasard » de l'accueil, atelier au hasard, défi libre (#defi/<graine>). Chargé avant app.js : les outils
// d'app.js (el, lire, INDEX, acquis…) ne sont appelés que dans des fonctions.

// ===================== Sac de tirage =====================
// Les éléments, mélangés, sont distribués un à un ; le sac se remélange quand il est vide. Jamais deux fois de suite
// le même élément, y compris à la jonction de deux cycles. « rang » : nombre d'éléments déjà tirés dans le cycle.
function sacDeTirage(elements, alea = Math.random) {
  let reste = [], dernier, rang = 0;
  return {
    taille: elements.length,
    get rang() { return rang; },
    tirer() {
      if (!reste.length) {
        reste = melanger(elements, alea);
        rang = 0;
        // On tire par la fin : si le premier tiré du nouveau cycle est le dernier de l'ancien, on l'échange
        if (reste.length > 1 && reste[reste.length - 1] === dernier) [reste[0], reste[reste.length - 1]] = [reste[reste.length - 1], reste[0]];
      }
      dernier = reste.pop();
      rang++;
      return dernier;
    }
  };
}

// ===================== Fiches lues =====================
// Une fiche est « lue » quand son pied a été atteint (clé fichesLues, tableau de clés de fiches)
function noterFicheLue(cle) {
  const lues = lire("fichesLues", []);
  if (!Array.isArray(lues) || lues.includes(cle)) return;
  lues.push(cle);
  ecrire("fichesLues", lues);
  gagner("fiche-lue", 0, cle);
}

// ===================== Tirage d'une fiche au hasard =====================
// En mémoire pour la session : périmètre choisi, historique des cartes tirées, sacs par périmètre
const TIRAGE = { actif: false, cle: null, historique: [], position: -1, perimetre: "tout", nouvelles: false, retourner: false, sacs: new Map() };

const PERIMETRES_TIRAGE = [
  ["tout", "Toutes les fiches, biais et sophismes mêlés"],
  ["type", "Le même type seulement"],
  ["categorie", "La même catégorie"],
  ["non-acquises", "Les fiches non acquises"],
  ["a-reviser", "Les fiches à réviser"]
];

// Clés du périmètre, à partir de la fiche en cours (son type, sa catégorie). Vide : toutes les fiches.
function clesDuPerimetre(perimetre, cleCourante) {
  const courante = INDEX.get(cleCourante);
  const toutes = [...INDEX.keys()];
  let cles = toutes;
  // Sans fiche en cours (tirage lancé depuis la liste) : le type de la liste (TIRAGE.type)
  const type = courante ? courante.type : TIRAGE.type;
  if (perimetre === "type" && type) cles = toutes.filter(c => INDEX.get(c).type === type);
  if (perimetre === "categorie" && courante) cles = toutes.filter(c => INDEX.get(c).fiche.categorie === courante.fiche.categorie);
  if (perimetre === "non-acquises") cles = toutes.filter(c => !acquis.has(c));
  if (perimetre === "a-reviser") cles = clesAReviser().filter(c => INDEX.has(c));
  return cles.length ? cles : toutes;
}

function sacDuTirage(cleCourante) {
  let cles = clesDuPerimetre(TIRAGE.perimetre, cleCourante);
  // « Privilégier les cartes jamais lues » : le sac ne contient que celles-là, tant qu'il en reste
  if (TIRAGE.nouvelles) {
    const lues = new Set(lire("fichesLues", []));
    const jamais = cles.filter(c => !lues.has(c));
    if (jamais.length) cles = jamais;
  }
  // Un sac par contenu : le même périmètre garde son sac d'une carte à l'autre (le compte « 3 sur 51 » continue)
  const nom = cles.join();
  if (!TIRAGE.sacs.has(nom)) TIRAGE.sacs.set(nom, sacDeTirage(cles));
  return TIRAGE.sacs.get(nom);
}

// Tire une carte. Le premier tirage ajoute une entrée d'historique (« retour » ramène à la page de départ) ;
// les suivants la remplacent.
function tirerCarte(perimetre) {
  if (perimetre) TIRAGE.perimetre = perimetre;
  const sac = sacDuTirage(TIRAGE.cle);
  let cle = sac.tirer();
  if (cle === TIRAGE.cle && sac.taille > 1) cle = sac.tirer();
  const premier = !TIRAGE.actif;
  TIRAGE.historique = TIRAGE.historique.slice(0, TIRAGE.position + 1).concat(cle);
  TIRAGE.position = TIRAGE.historique.length - 1;
  allerALaCarte(cle, premier);
}

function allerALaCarte(cle, nouvelleEntree) {
  const r = INDEX.get(cle);
  TIRAGE.actif = true;
  TIRAGE.cle = cle;
  TIRAGE.retourner = true;
  const adresse = "#" + r.type + "/" + r.fiche.id;
  if (nouvelleEntree) location.hash = adresse; else location.replace(adresse);
}

function carteTireePrecedente() {
  if (TIRAGE.position <= 0) return;
  TIRAGE.position--;
  allerALaCarte(TIRAGE.historique[TIRAGE.position], false);
}

// Bandeau de tirage, en tête de la fiche, seulement si l'on y est arrivé par un tirage ; sinon le tirage s'arrête
function bandeauTirage(cle) {
  if (!TIRAGE.actif || TIRAGE.cle !== cle) {
    Object.assign(TIRAGE, { actif: false, cle: null, historique: [], position: -1 });
    return null;
  }
  const sac = sacDuTirage(cle);
  const bandeau = el("section", "bandeau-tirage");
  bandeau.setAttribute("aria-label", "Tirage au hasard");
  bandeau.appendChild(el("p", "bandeau-tirage-titre", T("Tirage au hasard : carte {0} sur {1}", Math.max(1, sac.rang), sac.taille)));
  const reglages = el("div", "bandeau-tirage-reglages");
  const etiquette = el("label", "invisible", "Périmètre du tirage");
  const choix = el("select", "champ champ-perimetre");
  choix.id = "perimetre-tirage";
  etiquette.htmlFor = choix.id;
  PERIMETRES_TIRAGE.forEach(([valeur, texte]) => {
    const o = el("option", null, texte);
    o.value = valeur;
    o.selected = valeur === TIRAGE.perimetre;
    choix.appendChild(o);
  });
  choix.addEventListener("change", () => { TIRAGE.perimetre = choix.value; majCompte(); });
  const nouvelles = el("label", "case-tirage");
  const caseNouvelles = el("input");
  caseNouvelles.type = "checkbox";
  caseNouvelles.checked = TIRAGE.nouvelles;
  caseNouvelles.addEventListener("change", () => { TIRAGE.nouvelles = caseNouvelles.checked; majCompte(); });
  nouvelles.append(caseNouvelles, texteNoeud(" " + T("Privilégier les cartes jamais lues")));
  reglages.append(etiquette, choix, nouvelles);
  const majCompte = () => {
    const s = sacDuTirage(cle);
    bandeau.querySelector(".bandeau-tirage-titre").textContent = typo(T("Tirage au hasard : carte {0} sur {1}", s.rang, s.taille));
  };
  const actions = el("div", "actions");
  const precedente = el("button", "bouton secondaire", "Carte précédente");
  precedente.type = "button";
  precedente.disabled = TIRAGE.position <= 0;
  precedente.addEventListener("click", carteTireePrecedente);
  const autre = el("button", "bouton", "Tirer une autre carte");
  autre.type = "button";
  autre.dataset.tirer = "1";
  autre.setAttribute("aria-keyshortcuts", "R");
  autre.appendChild(el("kbd", null, "R"));
  autre.addEventListener("click", () => tirerCarte());
  actions.append(precedente, autre);
  bandeau.append(reglages, actions);
  return bandeau;
}

// Le retournement (DESIGN.md) à l'arrivée sur une carte tirée ; l'état final est la carte affichée
function retournerALArrivee(carte) {
  if (!TIRAGE.retourner) return;
  TIRAGE.retourner = false;
  animer(carte, [{ transform: "perspective(1200px) rotateY(-90deg)", opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 420 });
}

// ===================== Mode « Cartes » (recto verso) =====================
// Au recto une situation, au verso le nom, la définition et le lien vers la fiche. Auto-évaluation : rien n'est
// enregistré (ni révision, ni point). Suivante dans l'ordre de la liste (→), une autre au hasard (R), retourner (espace).
function afficherCartes(type) {
  const zone = $("liste");
  zone.replaceChildren();
  $("vue-fiches").classList.remove("large");
  const fiches = fichesFiltrees(type).length ? fichesFiltrees(type) : TYPES[type].fiches;
  const sac = sacDeTirage(fiches);
  let fiche = sac.tirer(), verso = false;
  // Faits en étiquette au-dessus du titre, pas de phrase grise dessous (décembre 2026) ; le bouton « Retourner » dit le reste
  zone.append(lienVers("#" + type, type === "biais" ? "Retour à la liste des biais" : "Retour à la liste des sophismes", "lien retour"), el("p", "surtitre", T("Auto-évaluation · rien n'est enregistré")), el("h1", "page-titre", "Cartes"));
  const carte = el("article", "carte carte-recto-verso a-indice");
  carte.setAttribute("aria-live", "polite");
  const actions = el("div", "actions actions-cartes");
  const retourner = el("button", "bouton", "Retourner");
  retourner.type = "button";
  retourner.dataset.retourner = "1";
  retourner.setAttribute("aria-keyshortcuts", "Space");
  const suivante = el("button", "bouton secondaire", "Suivante");
  suivante.type = "button";
  suivante.dataset.suivant = "1";
  const autre = el("button", "bouton secondaire", "Une autre au hasard");
  autre.type = "button";
  autre.dataset.tirer = "1";
  actions.append(retourner, suivante, autre);
  const dessiner = () => {
    carte.replaceChildren();
    carte.style.setProperty("--c", COULEURS[fiche.categorie]);
    const situations = [fiche.cas, fiche.cas2, ...(fiche.casSup || [])].filter(Boolean);
    if (!verso) {
      carte.append(el("p", "surtitre", T("Recto : quel {0} ?", TYPES[type].singulier)), el("p", "cas", situations[Math.floor(Math.random() * situations.length)]));
    } else {
      carte.append(numeroFiche(type, fiche, "numero-fiche indice-coin"), el("p", "surtitre", T("Verso : {0}", fiche.categorie)), el("h2", "carte-verso-nom", fiche.nom),
        el("p", "fiche-definition", fiche.definition), lienVers("#" + type + "/" + fiche.id, "Lire la fiche", "lien-discret"));
    }
    retourner.textContent = typo(verso ? T("Revoir le recto") : T("Retourner"));
    animer(carte, [{ transform: "perspective(1200px) rotateY(-90deg)", opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 320 });
  };
  retourner.addEventListener("click", () => { verso = !verso; dessiner(); });
  suivante.addEventListener("click", () => { fiche = fiches[(fiches.indexOf(fiche) + 1) % fiches.length]; verso = false; dessiner(); });
  autre.addEventListener("click", () => { fiche = sac.tirer(); verso = false; dessiner(); });
  zone.append(carte, actions);
  dessiner();
}

// ===================== Accueil : une carte au hasard =====================
// Une fiche tirée du sac de toutes les fiches, avec « Une autre » ; l'ouvrir n'est pas un tirage (pas de bandeau)
const SAC_ACCUEIL = { sac: null };
function carteAuHasard() {
  if (!SAC_ACCUEIL.sac) SAC_ACCUEIL.sac = sacDeTirage([...INDEX.keys()]);
  const carte = el("article", "carte carte-hasard a-indice");
  const dessiner = () => {
    const { type, fiche } = INDEX.get(SAC_ACCUEIL.sac.tirer());
    carte.replaceChildren();
    carte.style.setProperty("--c", COULEURS[fiche.categorie]);
    carte.append(numeroFiche(type, fiche, "numero-fiche indice-coin"), el("p", "surtitre", "Au hasard"),
      el("h2", null, fiche.nom), el("p", "source", fiche.definition));
    const actions = el("div", "actions");
    actions.appendChild(lienVers("#" + type + "/" + fiche.id, "Lire la fiche", "bouton secondaire"));
    const autre = el("button", "bouton secondaire", "Une autre");
    autre.type = "button";
    autre.addEventListener("click", () => { dessiner(); carte.querySelector("button").focus(); });
    actions.appendChild(autre);
    carte.appendChild(actions);
    animer(carte, [{ transform: "perspective(1200px) rotateY(-90deg)", opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 320 });
  };
  dessiner();
  return carte;
}

// ===================== Ateliers : un atelier au hasard =====================
const SAC_ATELIERS = { sac: null };
function atelierAuHasard() {
  const bloc = el("div", "atelier-hasard");
  const bouton = el("button", "bouton secondaire", "Un atelier au hasard");
  bouton.type = "button";
  const resultat = el("div", "atelier-hasard-resultat");
  resultat.setAttribute("aria-live", "polite");
  bouton.addEventListener("click", () => {
    if (!SAC_ATELIERS.sac) SAC_ATELIERS.sac = sacDeTirage(tousLesAteliers());
    const { atelier, adresse } = SAC_ATELIERS.sac.tirer();
    resultat.replaceChildren();
    const carte = lienVers(adresse, undefined, "carte entree atelier");
    carte.style.setProperty("--c", atelier.couleur);
    const cadre = el("span", "picto-cadre");
    cadre.appendChild(pictogramme(atelier.picto));
    const corps = el("div", "atelier-corps");
    corps.append(el("h2", null, atelier.titre), el("p", null, atelier.resume));
    carte.append(cadre, corps);
    resultat.appendChild(carte);
    bouton.textContent = typo(T("Un autre atelier au hasard"));
    animer(carte, [{ transform: "perspective(1200px) rotateY(-90deg)", opacity: 0.3 }, { transform: "none", opacity: 1 }], { duration: 320 });
  });
  bloc.append(bouton, resultat);
  return bloc;
}

// ===================== Défi libre (#defi/<graine>) =====================
// Dix questions tirées d'une graine : rejouables, partageables (même mécanisme que #bingo/<graine>), sans rien
// enregistrer dans le défi du jour. C'est la manière de se mesurer à des amis sans serveur.
function grainePourDefi(texte) {
  return /^\d{1,9}$/.test(texte || "") ? Number(texte) : 1 + Math.floor(Math.random() * 999999998);
}

// scoreAmi : score de la personne qui a envoyé le défi (#defi/<graine>/<score>). L'adresse peut venir de n'importe qui :
// seul un entier de 0 à 10 est accepté, et jamais de texte libre (pas de prénom), qui ferait afficher au site un message
// choisi par un inconnu
function afficherDefiLibre(texte, scoreAmi) {
  const graine = grainePourDefi(texte);
  const ami = /^(10|\d)$/.test(scoreAmi || "") ? Number(scoreAmi) : null;
  // Adresse incorrecte : le défi seul, sans score (un score ne vaut que pour les questions du défi qu'il accompagne)
  if (String(graine) !== texte || (scoreAmi !== undefined && ami === null)) { location.replace("#defi/" + graine); return; }
  const zone = $("vue-accueil");
  zone.replaceChildren();
  zone.classList.remove("large");
  zone.append(lienVers("#accueil", "Retour à l'accueil", "lien retour"),
    el("p", "surtitre", T("Défi n° {0} · le même pour tous", graine) + (ami !== null ? " · " + T("score à battre : {0} / 10", ami) : "")),
    el("h1", "page-titre", "Défi libre"));
  const carte = el("article", "carte defi-jour");
  carte.style.setProperty("--c", "#a8432e");
  zone.appendChild(carte);
  const adresse = location.origin + location.pathname + "#defi/" + graine;
  const relancer = () => { location.hash = "defi/" + grainePourDefi(); };
  const partager = async texteAPartager => {
    try {
      if (navigator.share) { await navigator.share({ text: texteAPartager }); return; }
      await navigator.clipboard.writeText(texteAPartager);
      annoncer(T("Copié : {0}", texteAPartager));
    } catch (erreur) {
      if (erreur && erreur.name === "AbortError") return;
      annoncer(texteAPartager);
    }
  };
  const actionsDefi = score => {
    const actions = el("div", "actions");
    const autre = el("button", "bouton", "Un autre défi");
    autre.type = "button";
    autre.dataset.tirer = "1";
    autre.addEventListener("click", relancer);
    // Après la partie, le lien porte le score : la personne défiée verra le score à battre
    const partage = el("button", "bouton secondaire", score === undefined ? "Partager ce défi" : "Défier un ami");
    partage.type = "button";
    partage.addEventListener("click", () => partager(score === undefined
      ? T("Un défi Esprit critique, dix questions : {0}", adresse)
      : T("Défi Esprit critique n° {0} : {1} / 10. Ferez-vous mieux ? {2}", graine, score, adresse + "/" + score)));
    actions.append(autre, partage, lienVers("#defi/perso", "Créer un défi sur mesure", "bouton secondaire"));
    return actions;
  };
  const commencer = el("button", "bouton", "Commencer");
  commencer.type = "button";
  commencer.addEventListener("click", () => {
    // Marqué dès le début, et non au bilan : sinon on lisait les corrections, on quittait avant la fin et on rejouait le
    // même défi à 10/10 (audit du 10 décembre 2026). Les marques les plus anciennes sont purgées pour que « uniques »
    // reste sous sa borne d'import (2 000) : l'import n'en garde que les premières, et les « une fois » récents sauteraient
    const e = lire("lucidite", {}), u = { ...(e.uniques || {}) }, debut = "defi-libre-debut|" + graine;
    const dejaCommence = !!(u[debut] || u["defi-libre|" + graine]);
    if (!u[debut]) {
      u[debut] = aujourdHui();
      const defis = Object.keys(u).filter(k => k.startsWith("defi-libre")).sort((a, b) => u[a] - u[b]);
      defis.slice(0, Math.max(0, defis.length - 600)).forEach(k => delete u[k]);
      ecrire("lucidite", { ...e, uniques: u });
    }
    const jeu = el("div");
    carte.replaceChildren();
    carte.append(el("p", "surtitre", T("Défi libre n° {0}", graine)), jeu);
    derouler(jeu, questionsDuDefi(0, graine), questionDeDefi, resultats => {
      const score = resultats.filter(Boolean).length;
      noterActivite();
      const dejaPaye = dejaCommence || !!(lire("lucidite", {}).uniques || {})["defi-libre|" + graine];
      const bloque = !dejaPaye && gainBloque(lire("lucidite", {}), "defi-libre", aujourdHui(), String(graine));
      const points = dejaPaye ? 0 : gagner("defi-libre", score, String(graine));
      carte.replaceChildren();
      carte.append(el("p", "surtitre", T("Défi libre n° {0}", graine)), el("p", "grand-score", score + " / 10"));
      const lignePts = (dejaPaye && !modeSobre() ? el("p", "source", "Pas de points pour cette partie : ce défi a déjà été commencé une fois. Un autre défi libre, oui.") : lignePoints(points, bloque, "deux défis libres par jour au plus."));
      if (lignePts) carte.appendChild(lignePts);
      if (ami !== null) carte.appendChild(el("p", "source", score > ami ? T("Défi relevé : vous faites mieux que le score à battre ({0} / 10).", ami)
        : score === ami ? T("Égalité avec le score à battre ({0} / 10).", ami) : T("Le score à battre tient bon : {0} / 10.", ami)));
      carte.appendChild(actionsDefi(score));
      carte.scrollIntoView({ block: "start" });
    });
  });
  carte.append(el("p", "surtitre", T("Défi libre n° {0}", graine)), el("h2", null, "Dix questions difficiles"),
    el("p", "source", "Monde en chiffres, vrai ou faux, citations et chronologie, aux niveaux 2 et 3."), commencer, actionsDefi());
}

// ===================== Défi sur mesure (#defi/perso, #defi/perso/<code>[/<score>]) =====================
// On choisit des fiches (de 1 à toutes), le site fabrique un lien ; chacun répond aux mêmes situations, dans le même
// ordre, avec les mêmes propositions. Code : <biais>.<sophismes>-<graine>, où chaque partie est la liste des fiches
// cochées, un bit par numéro de fiche (B 1 = premier bit), en base64 « URL ». Les numéros ne sont jamais réattribués :
// un lien reste valable si des fiches sont ajoutées. Le code ne contient ni nom ni réponse, sans être secret pour autant.
const DEFI_PERSO_FORME = /^([A-Za-z0-9_-]{0,24})\.([A-Za-z0-9_-]{0,24})-(\d{1,9})$/;

function bitsDefiPerso(nums) {
  const octets = new Uint8Array(Math.ceil((Math.max(0, ...nums)) / 8));
  nums.forEach(n => { octets[(n - 1) >> 3] |= 1 << ((n - 1) & 7); });
  return btoa(String.fromCharCode(...octets)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function numsDefiPerso(texte) {
  const octets = atob(texte.replace(/-/g, "+").replace(/_/g, "/"));
  const nums = [];
  for (let i = 0; i < octets.length; i++) for (let k = 0; k < 8; k++) if (octets.charCodeAt(i) & (1 << k)) nums.push(i * 8 + k + 1);
  return nums;
}
function codeDefiPerso(cles, graine) {
  const nums = type => cles.filter(c => c.startsWith(type + ":")).map(c => INDEX.get(c).fiche.num);
  return bitsDefiPerso(nums("biais")) + "." + bitsDefiPerso(nums("sophismes")) + "-" + graine;
}
// Adresse venue de n'importe qui : forme stricte, puis seules les fiches qui existent ; sinon null
function decoderDefiPerso(code) {
  const m = DEFI_PERSO_FORME.exec(code || "");
  if (!m) return null;
  try {
    const cles = [];
    [["biais", m[1]], ["sophismes", m[2]]].forEach(([type, bits]) => numsDefiPerso(bits).forEach(n => {
      const fiche = TYPES[type].fiches.find(f => f.num === n);
      if (fiche) cles.push(cleFiche(type, fiche));
    }));
    return cles.length ? { cles, graine: Number(m[3]) } : null;
  } catch (erreur) { return null; }
}

// Une question du défi sur mesure : la situation, quatre fiches proposées, la correction et le lien vers la fiche
function questionDefiPerso(q, zone, fini) {
  zone.append(el("p", "consigne", TYPES[q.type].consigneQuiz), el("p", "cas", q.cas));
  const juste = q.options.indexOf(q.fiche);
  const boutons = q.options.map((f, k) => {
    const b = boutonChoix(f.nom, k);
    b.addEventListener("click", () => {
      boutons.forEach(x => { x.disabled = true; });
      boutons[juste].classList.add("juste");
      if (k !== juste) b.classList.add("faux");
      const retour = el("div", "retour-quiz");
      retour.append(el("p", "verdict " + (k === juste ? "juste" : "faux"), k === juste ? T("Juste.") : T("Réponse : {0}.", q.fiche.nom)),
        paragraphe(q.fiche.definition), lienVers("#" + q.type + "/" + q.fiche.id, T("Lire la fiche : {0}", q.fiche.nom), "lien-texte"));
      zone.appendChild(retour);
      fini(k === juste, retour);
    });
    zone.appendChild(b);
    return b;
  });
}

function afficherDefiPerso(code, scoreAmi) {
  const zone = $("vue-accueil");
  zone.replaceChildren();
  zone.classList.remove("large");
  zone.append(lienVers("#accueil", "Retour à l'accueil", "lien retour"), el("h1", "page-titre", "Défi sur mesure"));
  if (code === undefined || code === "") return choisirFichesDefiPerso(zone);
  const defi = decoderDefiPerso(code);
  const n = defi ? defi.cles.length : 0;
  const ami = defi && /^\d{1,2}$/.test(scoreAmi || "") && Number(scoreAmi) <= n ? Number(scoreAmi) : null;
  // Adresse incorrecte : retour au choix des fiches ; score impossible : le défi seul
  if (!defi) { location.replace("#defi/perso"); return; }
  if (scoreAmi !== undefined && ami === null) { location.replace("#defi/perso/" + code); return; }
  const adresse = location.origin + location.pathname + "#defi/perso/" + code;
  zone.querySelector("h1").before(el("p", "surtitre", T("{0} sur des fiches choisies · les mêmes pour tous", pluriel(n, "question"))
    + (ami !== null ? " · " + T("score à battre : {0} / {1}", ami, n) : "")));
  const carte = el("article", "carte defi-jour");
  carte.style.setProperty("--c", "#a8432e");
  zone.appendChild(carte);
  const partager = async texte => {
    try {
      if (navigator.share) { await navigator.share({ text: texte }); return; }
      await navigator.clipboard.writeText(texte);
      annoncer(T("Copié : {0}", texte));
    } catch (erreur) {
      if (erreur && erreur.name === "AbortError") return;
      annoncer(texte);
    }
  };
  const boutonPartage = score => {
    const b = el("button", "bouton secondaire", score === undefined ? "Partager ce défi" : "Défier un ami");
    b.type = "button";
    b.addEventListener("click", () => partager(score === undefined
      ? T("Un défi sur mesure Esprit critique, {0} : {1}", pluriel(n, "question"), adresse)
      : T("Défi sur mesure Esprit critique : {0} / {1}. Ferez-vous mieux ? {2}", score, n, adresse + "/" + score)));
    return b;
  };
  const commencer = el("button", "bouton", "Commencer");
  commencer.type = "button";
  commencer.addEventListener("click", () => {
    const jeu = el("div");
    carte.replaceChildren(el("p", "surtitre", "Défi sur mesure"), jeu);
    const alea = generateur(defi.graine);
    const questions = melanger(defi.cles, alea).map(cle => { const r = INDEX.get(cle); return creerQuestion(r.type, r.fiche, alea); });
    derouler(jeu, questions, questionDefiPerso, resultats => {
      const score = resultats.filter(Boolean).length;
      noterActivite();
      carte.replaceChildren(el("p", "surtitre", "Défi sur mesure"), el("p", "grand-score", score + " / " + n));
      if (ami !== null) carte.appendChild(el("p", "source", score > ami ? T("Défi relevé : vous faites mieux que le score à battre ({0} / {1}).", ami, n)
        : score === ami ? T("Égalité avec le score à battre ({0} / {1}).", ami, n) : T("Le score à battre tient bon : {0} / {1}.", ami, n)));
      const actions = el("div", "actions");
      actions.append(boutonPartage(score), lienVers("#defi/perso", "Créer un autre défi", "bouton secondaire"));
      carte.appendChild(actions);
      carte.scrollIntoView({ block: "start" });
    }, "Question");
  });
  const actions = el("div", "actions");
  actions.append(commencer, boutonPartage());
  carte.append(el("p", "surtitre", "Défi sur mesure"), el("h2", null, pluriel(n, "question")), actions);
}

// Choix des fiches : de une à toutes, par type et par catégorie ; raccourcis pour tout cocher ou tirer au hasard
function choisirFichesDefiPerso(zone) {
  // La consigne dans la carte du formulaire, pas en phrase grise sous le titre de la page
  const carte = el("article", "carte");
  carte.appendChild(el("p", "consigne", "Cochez les notions : une question par fiche, puis un lien à partager"));
  const cases = new Map();
  const compte = el("p", "source");
  compte.setAttribute("aria-live", "polite");
  const creer = el("button", "bouton", "Créer le défi");
  creer.type = "button";
  const maj = () => {
    const n = [...cases.values()].filter(c => c.checked).length;
    compte.textContent = typo(n ? pluriel(n, "question") : T("Aucune fiche choisie"));
    creer.disabled = !n;
  };
  const raccourcis = el("div", "raccourcis-fiches");
  const raccourci = (texte, action) => {
    const b = el("button", "puce", texte);
    b.type = "button";
    b.addEventListener("click", () => { action(); maj(); });
    raccourcis.appendChild(b);
  };
  raccourci("Tous les biais", () => cases.forEach((c, cle) => { if (cle.startsWith("biais:")) c.checked = true; }));
  raccourci("Tous les sophismes", () => cases.forEach((c, cle) => { if (cle.startsWith("sophismes:")) c.checked = true; }));
  raccourci("Dix au hasard", () => { const choix = new Set(melanger([...cases.keys()]).slice(0, 10)); cases.forEach((c, cle) => { c.checked = choix.has(cle); }); });
  raccourci("Tout effacer", () => cases.forEach(c => { c.checked = false; }));
  carte.appendChild(raccourcis);
  Object.entries(TYPES).forEach(([type, conf]) => {
    const groupe = el("fieldset", "choix-fiches");
    groupe.appendChild(el("legend", "consigne", conf.pluriel));
    conf.categories.forEach(cat => {
      groupe.appendChild(el("p", "source", cat.nom));
      const ligne = el("div", "cases-fiches");
      conf.fiches.filter(f => f.categorie === cat.nom).forEach(f => {
        const label = el("label", "case-tirage");
        const c = el("input");
        c.type = "checkbox";
        c.addEventListener("change", maj);
        cases.set(cleFiche(type, f), c);
        label.append(c, el("span", null, f.nom));
        ligne.appendChild(label);
      });
      groupe.appendChild(ligne);
    });
    carte.appendChild(groupe);
  });
  creer.addEventListener("click", () => {
    const cles = [...cases].filter(([, c]) => c.checked).map(([cle]) => cle);
    if (cles.length) location.hash = "defi/perso/" + codeDefiPerso(cles, grainePourDefi());
  });
  const bas = el("div", "actions");
  bas.append(creer, compte);
  carte.appendChild(bas);
  zone.appendChild(carte);
  maj();
}
