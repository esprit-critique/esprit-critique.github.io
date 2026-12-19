// parcours.js : des parcours, suites d'étapes faites de contenus existants (refonte, lot 5). Rien n'est verrouillé :
// un parcours propose un ordre, il n'interdit rien. Une étape déjà faite avant de commencer est validée d'emblée.
// Étapes : "f:type:id" (lire une fiche : son pied atteint, fichesLues), "a:id" (un atelier : une partie enregistrée),
// "s" (une première série de quiz : dix notions rencontrées), "q" (quiz ciblé : cinq situations tirées des fiches du
// parcours, réussi à 4 sur 5). Clé parcours = { actif: id, quiz: { id: true } }.

const PARCOURS = [
  { id: "premiers-pas", titre: "Premiers pas",
    promesse: "Voir que nos yeux, puis nos raisonnements, peuvent nous tromper : un premier tour du site.",
    conclusion: "Vous avez vu l'essentiel : l'œil se trompe même quand on sait, et le raisonnement aussi. La suite se joue dans la vie courante : quand vous repérez une notion autour de vous, notez-la avec « Je l'ai repéré » sur sa fiche.",
    etapes: ["a:illusion", "f:biais:confirmation", "a:crt", "f:sophismes:homme-de-paille", "q", "s"] },
  { id: "chiffres", titre: "Les chiffres qui trompent",
    promesse: "Taux de base, petits échantillons, survivants et graphiques : apprendre à lire un chiffre avant d'y croire.",
    conclusion: "Un chiffre n'est jamais seul : il a un dénominateur, un échantillon, une sélection et une mise en page. Repérez la prochaine statistique trompeuse que vous croiserez, et notez-la sur la fiche du piège qu'elle tend.",
    etapes: ["f:biais:taux-de-base", "a:depistage", "f:biais:taille-echantillon", "a:correlation", "f:biais:regression-moyenne", "a:moniteur", "f:biais:survivant", "a:wald", "f:biais:simpson", "a:graphiques", "f:sophismes:correlation", "f:sophismes:cherry-picking", "a:fabriquer", "q"] },
  { id: "hasard", titre: "Le hasard n'a pas de mémoire",
    // « Imprévisible ? » (décembre 2026) ajouté juste avant le quiz : les étapes sont repérées par leur rang (points
    // « hasard:k »), et une insertion plus haut décalerait toutes celles que les visiteurs ont déjà faites
    promesse: "Séries, coïncidences, portes et anniversaires : ce que le hasard fait vraiment, et ce que nous croyons y voir.",
    conclusion: "Le hasard produit des séries, des grappes et des coïncidences bien plus souvent qu'on ne le croit. La prochaine fois qu'une série vous paraît trop belle pour être fortuite, demandez-vous combien de chances elle avait d'arriver à quelqu'un.",
    etapes: ["f:biais:erreur-du-joueur", "a:hasard", "f:biais:apophenie", "a:ecrire-hasard", "f:biais:illusion-controle", "a:monty-hall", "f:biais:conjonction", "a:anniversaires", "f:sophismes:tireur-elite", "f:sophismes:post-hoc", "a:classiques", "a:imprevisible", "q"] },
  { id: "savoir", titre: "Savoir ce que l'on sait",
    promesse: "Mesurer sa propre confiance : quand elle est justifiée, quand elle ne l'est pas.",
    conclusion: "Être sûr n'est pas avoir raison. Votre étalonnage se suit dans le profil ; pour le garder honnête, continuez d'indiquer votre certitude au quiz et de tenir un carnet de prévisions.",
    etapes: ["f:biais:surprecision", "a:vrai-faux", "f:biais:dunning-kruger", "a:intervalles", "f:biais:retrospectif", "a:foule", "f:biais:planification", "a:comprendre", "f:biais:angle-mort", "a:carnet", "q"] },
  { id: "decider", titre: "Décider sans se piéger",
    promesse: "Ancres, cadrages, pertes et coûts déjà engagés : les pièges qui se glissent dans nos choix.",
    conclusion: "Une bonne décision se juge à ce que l'on savait au moment de la prendre, pas à son résultat. Pour votre prochaine décision importante, faites l'atelier « Décision guidée », puis revenez-y à la date du bilan.",
    etapes: ["f:biais:ancrage", "a:ancre", "f:biais:cadrage", "f:biais:aversion-perte", "a:decision", "f:biais:couts-irrecuperables", "f:biais:statu-quo", "a:cecite", "f:biais:resultat", "q"] },
  { id: "debattre", titre: "Débattre sans tricher",
    promesse: "Reconnaître les sophismes des autres, et surtout les siens : repérer, réparer, reformuler.",
    conclusion: "Gagner un débat n'est pas avoir raison. Au prochain désaccord, essayez de reformuler l'argument de l'autre au mieux avant d'y répondre, et notez le sophisme que vous aurez repéré.",
    etapes: ["f:sophismes:homme-de-paille", "a:debat-truque", "f:sophismes:ad-hominem", "a:reparer", "f:sophismes:faux-dilemme", "a:reformuler", "f:sophismes:pente-glissante", "a:qui-prouve", "f:sophismes:popularite", "a:pyramide", "f:sophismes:sophisme-sophisme", "a:demonter", "q"] },
  { id: "info", titre: "Info ou intox",
    promesse: "Vérifier une source, une citation, une étude : les réflexes qui protègent de la désinformation.",
    conclusion: "Avant de partager, une minute suffit souvent : qui parle, d'où vient le chiffre, que disent les autres sources ? Notez la prochaine information douteuse que vous aurez démontée.",
    etapes: ["f:biais:verite-illusoire", "a:laterale", "f:biais:confirmation", "f:biais:raisonnement-motive", "a:citations", "f:biais:disponibilite", "a:monde", "f:biais:halo", "f:sophismes:hors-contexte", "f:sophismes:generalisation-hative", "a:etudes", "f:sophismes:autorite", "q"] },
  { id: "autres", titre: "Nous et les autres",
    promesse: "Le groupe, l'autorité et l'attribution : comment les autres pèsent sur notre jugement.",
    conclusion: "Penser par soi-même n'est pas penser seul : c'est savoir quand le groupe nous éclaire et quand il nous entraîne. Repérez la prochaine fois où vous vous rangerez à l'avis général sans l'examiner.",
    etapes: ["f:biais:conformisme", "a:plusieurs", "f:biais:pensee-groupe", "f:biais:attribution", "a:debat-a-deux", "f:biais:endogroupe", "f:biais:faux-consensus", "f:biais:autorite", "q"] },
  { id: "en-ligne", titre: "Ne pas se faire avoir en ligne",
    promesse: "Les leviers des arnaques, les signes qui trahissent un message, et des mots de passe qui résistent.",
    conclusion: "Une arnaque presse, menace ou promet, et demande ce qu'on ne demande jamais par message. Le bon réflexe passe toujours par un autre chemin : le numéro que vous connaissez, l'adresse que vous tapez vous-même. Notez le prochain message douteux que vous aurez démonté.",
    etapes: ["f:biais:autorite", "a:hameconnage", "f:biais:aversion-perte", "f:sophismes:ad-baculum", "a:laterale", "f:biais:conformisme", "f:sophismes:emotion", "a:mots-de-passe", "q"] },
  // Parcours ajoutés le 15 novembre 2026 : surtout des fiches et des ateliers qu'aucun parcours ne proposait encore
  { id: "monde", titre: "Le monde tel qu'il est",
    promesse: "Ordres de grandeur, causes de décès, pays et dates : confronter l'image du monde qu'on a en tête aux données.",
    conclusion: "Nos estimations penchent du côté de ce qui frappe : le rare, le récent, le spectaculaire. Avant d'avancer un chiffre, cherchez un ordre de grandeur et une source ; la réalité surprend souvent, dans un sens comme dans l'autre.",
    etapes: ["a:grandeurs", "f:biais:ancrage", "a:points", "a:mortalite", "f:biais:disponibilite", "a:pays", "f:biais:negativite", "a:chronologie", "a:nord", "q"] },
  { id: "memoire", titre: "Les tours de la mémoire",
    promesse: "Faux souvenirs, premières impressions, fins qui comptent double : ce que la mémoire garde, et ce qu'elle réécrit.",
    conclusion: "Un souvenir vif n'est pas un souvenir exact : la mémoire reconstruit à chaque rappel. Quand un détail vous paraît certain, demandez-vous d'où vous le tenez, et notez la prochaine fois que vous aurez surpris votre mémoire à réécrire.",
    etapes: ["f:biais:faux-souvenirs", "a:faux-souvenirs", "f:biais:retrospectif", "f:biais:primaute", "f:biais:pic-fin", "a:cecite", "f:biais:frequence", "f:biais:cryptomnesie", "q"] },
  { id: "logique", titre: "Raisonner sans faille",
    promesse: "Valide ou seulement convaincant ? Les erreurs de forme que l'on commet, même quand on connaît la logique.",
    conclusion: "Une conclusion qui vous plaît n'en est pas plus valide. Avant d'accepter un raisonnement, remplacez ses termes par des lettres : si la forme ne tient plus, l'argument non plus.",
    etapes: ["f:sophismes:affirmation-consequent", "a:wason", "f:sophismes:negation-antecedent", "a:logique", "f:biais:croyance-logique", "a:regle-246", "f:sophismes:petition-principe", "f:sophismes:ignorance", "a:douter-juste", "q"] },
  { id: "mots", titre: "Les mots qui manipulent",
    promesse: "Un mot qui change de sens, une question qui piège, une définition qui juge : quand le langage fait le travail de l'argument.",
    conclusion: "Quand une discussion tourne en rond, vérifiez que tout le monde parle de la même chose : définir les mots d'abord évite bien des malentendus. Notez le prochain glissement de sens que vous aurez repéré.",
    etapes: ["f:sophismes:equivoque", "f:sophismes:definition-persuasive", "f:sophismes:question-piege", "a:demonter", "f:sophismes:continuum", "f:sophismes:hareng-rouge", "f:sophismes:poteaux", "f:sophismes:brandolini", "q"] },
  { id: "soi", titre: "Se voir tel qu'on est",
    promesse: "Mérites et malchances, portraits flatteurs, bonheur prévu : les biais qui embellissent l'image qu'on se fait de soi.",
    conclusion: "On se voit plus clairement à travers des faits qu'à travers des impressions : comparez vos prévisions à ce qui arrive, et la façon dont vous expliquez vos succès à celle dont vous expliquez vos échecs.",
    etapes: ["f:biais:autocomplaisance", "a:comprendre", "f:biais:optimisme", "f:biais:barnum", "f:biais:malediction-savoir", "a:intervalles", "f:biais:prevision-affective", "f:biais:perseverance", "q"] },
  { id: "prix", titre: "Payer le juste prix",
    promesse: "Offres leurres, prix d'ancrage, « naturel » et « depuis toujours » : les leviers de la vente, et comment garder la tête froide.",
    conclusion: "Un prix se compare à d'autres prix, pas au chiffre qu'on vous montre à côté. Avant un achat, demandez-vous si vous le choisiriez encore sans l'offre qui l'entoure.",
    etapes: ["f:biais:leurre", "f:biais:dotation", "a:ancre", "f:biais:ikea", "f:biais:exposition", "f:sophismes:nature", "f:sophismes:tradition", "q"] },
  { id: "philosophe", titre: "Penser en philosophe",
    promesse: "Expériences de pensée, charge de la preuve, faux juste milieu : les outils des philosophes pour éprouver une idée.",
    conclusion: "La vérité d'une idée se juge sur ses raisons, non sur son origine ni sur ses conséquences. Quand une discussion bloque, demandez qui doit prouver quoi, et cherchez le cas qui ferait tomber la thèse.",
    etapes: ["a:pensee", "f:sophismes:genetique", "f:sophismes:consequences", "f:sophismes:vrai-ecossais", "f:sophismes:composition", "a:qui-prouve", "f:sophismes:juste-milieu", "f:sophismes:fausse-equivalence", "f:sophismes:nirvana", "f:biais:monde-juste", "q"] }
];

// Un parcours se dit en étapes, nombre exact, plutôt qu'en minutes : une durée calculée à 3 minutes par fiche
// n'était qu'un ordre de grandeur affiché comme un fait
function etapesParcours(p) { return T("{0} étapes", p.etapes.length); }

// Accès depuis la page Ateliers (un onglet de la navigation, sans en ajouter un) : les parcours commencés, le suivi en
// tête, puis ceux jamais commencés, trois lignes au plus, et le lien vers tous les parcours.
function blocParcoursAteliers() {
  const d = donneesParcours();
  const fait = p => avancementParcours(p, d);
  const enCours = PARCOURS.filter(p => fait(p) > 0 && fait(p) < p.etapes.length).sort((a, b) => (b.id === d.parcours.actif) - (a.id === d.parcours.actif));
  const choix = [...enCours, ...PARCOURS.filter(p => !fait(p))].slice(0, 3);
  const bloc = el("article", "carte bloc-parcours");
  bloc.append(el("h2", null, "Parcours guidés"),
    el("p", null, T("{0} parcours mêlent fiches et ateliers dans un ordre conseillé, avec un début et une fin.", PARCOURS.length)));
  const liste = el("ul", "liste-parcours");
  choix.forEach(p => {
    const li = el("li");
    li.append(lienVers("#parcours/" + p.id, p.titre, "lien-texte"), el("span", "source", fait(p) ? etapesSur(fait(p), p.etapes.length) : etapesParcours(p)));
    liste.appendChild(li);
  });
  bloc.append(liste, lienVers("#parcours", T("Voir les {0} parcours", PARCOURS.length), "bouton secondaire"));
  return bloc;
}

// Une étape est-elle faite ? (d : lectures, résultats, mémoire, quiz ciblés réussis)
function etapeFaite(etape, parcours, d) {
  const [genre, ...reste] = etape.split(":");
  if (genre === "f") return (d.fichesLues || []).includes(reste.join(":"));
  if (genre === "a") return !!(d.resultatsAteliers || {})[reste[0]];
  if (genre === "s") return Object.keys(d.memoire || {}).length >= 10;
  if (genre === "q") return !!((d.parcours || {}).quiz || {})[parcours.id];
  return false;
}
const donneesParcours = () => ({ fichesLues: lire("fichesLues", []), resultatsAteliers: lire("resultatsAteliers", {}), memoire: lire("memoire", {}), parcours: lire("parcours", {}) });
const avancementParcours = (p, d) => p.etapes.filter(e => etapeFaite(e, p, d)).length;
// « 1 étape sur 9 », « 3 étapes sur 9 »
const etapesSur = (n, total) => n <= 1 ? T("{0} étape sur {1}", n, total) : T("{0} étapes sur {1}", n, total);

// Libellé et adresse d'une étape
function descriptionEtape(etape, p) {
  const [genre, ...reste] = etape.split(":");
  if (genre === "f") {
    const r = INDEX.get(reste.join(":"));
    return { texte: T("Lire la fiche « {0} »", r.fiche.nom), adresse: "#" + r.type + "/" + r.fiche.id };
  }
  if (genre === "a") {
    const a = tousLesAteliers().find(x => x.atelier.id === reste[0]);
    return { texte: T("Atelier : {0}", T(a.atelier.titre)), adresse: a.adresse };
  }
  if (genre === "s") return { texte: T("Une première série de quiz"), adresse: "#quiz/tout" };
  return { texte: T("Quiz ciblé : cinq situations sur les notions du parcours, 4 sur 5 pour valider"), adresse: "#parcours/" + p.id + "/quiz" };
}

// Points des étapes faites (une fois par étape) et du parcours terminé (une fois)
function crediterParcours(p, d) {
  p.etapes.forEach((e, k) => { if (etapeFaite(e, p, d)) gagner("etape-parcours", 0, p.id + ":" + k); });
  if (avancementParcours(p, d) === p.etapes.length) gagner("parcours-termine", 0, p.id);
}

// Prochaine étape du parcours actif (ou de « Premiers pas » pour un nouveau visiteur) : l'action principale de l'accueil
function prochaineEtape() {
  const d = donneesParcours();
  const p = PARCOURS.find(x => x.id === d.parcours.actif && avancementParcours(x, d) < x.etapes.length);
  if (!p) return null;
  const e = p.etapes.find(x => !etapeFaite(x, p, d));
  return { parcours: p, ...descriptionEtape(e, p) };
}

// Étape du parcours actif à faire après celle qu'on est en train de faire (adresse) : la première non faite ailleurs
function etapeApres(adresse) {
  const d = donneesParcours();
  const p = PARCOURS.find(x => x.id === d.parcours.actif && avancementParcours(x, d) < x.etapes.length);
  if (!p) return null;
  const e = p.etapes.map(x => ({ x, ...descriptionEtape(x, p) })).find(({ x, adresse: a }) => !etapeFaite(x, p, d) && a !== adresse);
  return e ? { parcours: p, texte: e.texte, adresse: e.adresse } : null;
}

// Bandeau « parcours en cours », en tête des fiches et des ateliers (et au bas des ateliers) : on peut quitter le
// parcours pour lire autre chose (une fiche liée, un autre atelier) sans perdre le fil, et la suite reste à un clic.
// Avant, la suite n'était qu'au bas des fiches qui sont des étapes, et en lien gris en haut des ateliers : peu visible.
function bandeauParcours(adresse) {
  const pj = bandeauParcoursJour(adresse);   // le parcours du jour passe avant le parcours thématique
  if (pj) return pj;
  const d = donneesParcours();
  const p = PARCOURS.find(x => x.id === d.parcours.actif && avancementParcours(x, d) < x.etapes.length);
  if (!p) return null;
  const rang = p.etapes.findIndex(e => descriptionEtape(e, p).adresse === adresse);
  const suite = etapeApres(adresse);
  const b = el("nav", "bandeau-parcours");
  b.setAttribute("aria-label", T("Parcours en cours"));
  b.appendChild(el("p", null, rang >= 0 ? T("Parcours « {0} » : cette page en est l'étape {1} sur {2}.", T(p.titre), rang + 1, p.etapes.length)
    : T("Parcours « {0} » en cours : {1}.", T(p.titre), etapesSur(avancementParcours(p, d), p.etapes.length))));
  const liens = el("p", "bandeau-parcours-liens");
  if (suite) liens.appendChild(lienVers(suite.adresse, T("Étape suivante : {0}", suite.texte), "bouton"));
  liens.appendChild(lienVers("#parcours/" + p.id, "Voir tout le parcours", "lien-texte"));
  b.appendChild(liens);
  return b;
}

// Pièce du jour publiée : son atelier entre dans « Info ou intox » et « Les chiffres qui trompent », avant le quiz ciblé
if (typeof PIECE_VISIBLE !== "undefined" && PIECE_VISIBLE) ["info", "chiffres"].forEach(id => {
  const p = PARCOURS.find(x => x.id === id);
  if (!p || p.etapes.includes("a:piece")) return;
  const q = p.etapes.indexOf("q");
  p.etapes.splice(q >= 0 ? q : p.etapes.length, 0, "a:piece");
});

// ===================== Pages =====================
function afficherParcours(id, sous) {
  const zone = $("vue-parcours");
  zone.replaceChildren();
  if (id === "jour") { afficherParcoursJour(zone); return; }
  const d = donneesParcours();
  const p = PARCOURS.find(x => x.id === id);
  if (!p) {
    // Les faits sous le titre, en une phrase
    const longueurs = PARCOURS.map(x => x.etapes.length);
    zone.append(el("h1", "page-titre", "Parcours"), el("p", "page-intro", T("{0} parcours de {1} à {2} étapes ; rien n'est verrouillé.", PARCOURS.length, Math.min(...longueurs), Math.max(...longueurs))));
    const grille = el("div", "cartes-grille");
    PARCOURS.forEach(x => {
      const n = avancementParcours(x, d), fini = n === x.etapes.length;
      const carte = lienVers("#parcours/" + x.id, undefined, "carte entree carte-parcours");
      carte.append(el("h2", null, x.titre), el("p", null, x.promesse), el("p", "source", fini ? T("Terminé ({0})", etapesParcours(x)) : n ? etapesSur(n, x.etapes.length) : etapesParcours(x)));
      const barre = el("div", "barre-maitrise");
      const rempli = el("div");
      rempli.style.setProperty("--part", n / x.etapes.length);
      barre.appendChild(rempli);
      carte.appendChild(barre);
      grille.appendChild(carte);
    });
    zone.appendChild(grille);
    return;
  }
  if (sous === "quiz") { quizCible(zone, p); return; }
  crediterParcours(p, d);
  const n = avancementParcours(p, d), fini = n === p.etapes.length;
  zone.append(lienVers("#parcours", "Retour à tous les parcours", "lien retour"), el("h1", "page-titre", p.titre));
  if (d.parcours.actif !== p.id && !fini) {
    const suivre = el("button", "bouton", "Suivre ce parcours");
    suivre.type = "button";
    suivre.addEventListener("click", () => { ecrire("parcours", { ...lire("parcours", {}), actif: p.id }); afficherParcours(p.id); annoncer(T("Parcours suivi : {0}. Sa prochaine étape est sur l'accueil.", p.titre)); });
    zone.appendChild(suivre);
  }
  zone.appendChild(el("p", "source", T("{0} étapes faites sur {1}.", n, p.etapes.length)));
  const chemin = el("ol", "chemin-parcours");
  let suivanteMise = false;
  p.etapes.forEach(e => {
    const fait = etapeFaite(e, p, d), { texte, adresse } = descriptionEtape(e, p);
    const li = el("li", "etape" + (fait ? " faite" : ""));
    const suivante = !fait && !suivanteMise;
    if (suivante) { li.classList.add("suivante"); suivanteMise = true; }
    li.append(el("span", "etape-etat", T("{0} : {1}", T(PHASES_ETAPES[e[0]] || "Combiner"), (fait ? T("Fait") : suivante ? T("Prochaine étape") : T("À faire")).toLowerCase())), lienVers(adresse, texte, suivante ? "bouton" : "lien-texte"));
    chemin.appendChild(li);
  });
  zone.appendChild(chemin);
  if (fini) zone.appendChild(sectionTransferer(p));
  if (fini) {
    const fin = el("article", "carte conclusion-parcours");
    const nom = prenomDuJoueur();
    fin.append(avecPersonnage(sceau(p, 56)), el("h2", null, T("Parcours terminé : {0}", p.titre)), el("p", "reaction", nom ? T("Bravo, {0} : un parcours de plus à votre actif.", nom) : T("Bravo : un parcours de plus à votre actif.")), el("p", null, p.conclusion), lienVers("#parcours", "Choisir un autre parcours", "bouton secondaire"));
    zone.appendChild(fin);
  }
}

// Découvrir, s'entraîner, combiner, transférer (priorité 3, note du propriétaire) : la phase de chaque étape, d'après son
// genre (fiche, atelier, quiz), et une section « Transférer » sous un parcours terminé. Pas d'étape de plus : un
// parcours déjà terminé ne le serait plus, et les points d'étape sont repérés par leur rang.
const PHASES_ETAPES = { f: "Découvrir", a: "S'entraîner", q: "Combiner", s: "Combiner" };
// Les documents « Vu ailleurs » (TRANSFERT, donnees.js) des notions du parcours, un à la fois, jusqu'au dernier
function sectionTransferer(p) {
  const section = el("section", "transferer-parcours");
  section.append(el("h2", null, "Transférer"), el("p", null, "Reconnaître ces notions ailleurs, sans qu'on vous les annonce : de courts documents comme on en croise tous les jours, certains sans aucune erreur."));
  const cles = new Set(p.etapes.filter(e => e.startsWith("f:")).map(e => e.slice(2)));
  const docs = typeof TRANSFERT === "undefined" ? [] : TRANSFERT.filter(x => cles.has(x.cle));
  const faits = lire("transfert", {}), vus = docs.filter(x => faits[x.id]).length;
  const restant = docs.find(x => !faits[x.id]);
  if (docs.length) section.appendChild(el("p", "source", T("Documents vus : {0} sur {1}.", vus, docs.length)));
  if (restant) {
    const carte = carteVuAilleurs(restant);
    // Une fois la réponse donnée, le document suivant, sans quitter la page
    carte.addEventListener("click", e => {
      if (!e.target.closest("button") || !lire("transfert", {})[restant.id] || carte.querySelector(".document-suivant")) return;
      const suite = el("button", "bouton document-suivant", "Document suivant");
      suite.addEventListener("click", () => section.replaceWith(sectionTransferer(p)));
      carte.appendChild(suite);
    });
    section.appendChild(carte);
  } else section.appendChild(el("p", null, docs.length ? "Vous avez vu tous les documents de ce parcours. D'autres viendront sur l'accueil, au fil de vos révisions, et le quiz « Même erreur ? » compare des situations de décors différents."
    : "Ce parcours n'a pas encore de document à lui. Le quiz « Même erreur ? » compare des situations de décors différents."));
  section.appendChild(lienVers("#quiz/meme", "Quiz « Même erreur ? »", "bouton secondaire"));
  return section;
}

// Le sceau d'un parcours terminé : l'emblème dans un cercle, à la couleur de la première fiche du parcours
function sceau(p, taille) {
  const premiere = p.etapes.find(e => e.startsWith("f:"));
  const s = svg("svg", { viewBox: "0 0 40 40", class: "sceau", width: taille, height: taille, role: "img", "aria-label": T("Sceau du parcours « {0} »", p.titre) });
  s.style.setProperty("--c", premiere ? COULEURS[INDEX.get(premiere.slice(2)).fiche.categorie] : "var(--accent)");
  return dessinerSvg(s, '<circle cx="20" cy="20" r="17" class="sceau-cercle"/><circle cx="20" cy="20" r="13.5" class="sceau-cercle fin"/><path d="M13 15h14M13 25h14" class="sceau-trait"/><path d="M13 15l-3-3M13 15l-3 3M27 15l3-3M27 15l3 3M13 25l3-3M13 25l3 3M27 25l-3-3M27 25l-3 3" class="sceau-trait"/>');
}

// Quiz ciblé : cinq situations tirées des fiches du parcours, réussi à 4 sur 5
function quizCible(zone, p) {
  zone.append(lienVers("#parcours/" + p.id, T("Retour au parcours « {0} »", T(p.titre)), "lien retour"), el("h1", "page-titre", "Quiz ciblé"), el("p", "page-intro", "Cinq situations : quatre bonnes réponses valident l'étape."));
  const cles = p.etapes.filter(e => e.startsWith("f:")).map(e => e.slice(2));
  const tirees = melanger(cles.length >= 5 ? cles : [...cles, ...cles, ...cles]).slice(0, 5);
  const questions = tirees.map(cle => {
    const { type, fiche } = INDEX.get(cle);
    const q = creerQuestion(type, fiche);
    return { texte: q.cas, options: q.options.map(o => o.nom), juste: q.options.indexOf(q.fiche), explication: fiche.nom + " : " + fiche.definition };
  });
  const carte = el("article", "carte");
  const jeu = el("div");
  carte.appendChild(jeu);
  zone.appendChild(carte);
  derouler(jeu, questions, questionDeDefi, resultats => {
    const score = resultats.filter(Boolean).length;
    carte.replaceChildren();
    carte.append(el("p", "grand-score", score + " / 5"));
    if (score >= 4) {
      const e = lire("parcours", {});
      ecrire("parcours", { ...e, quiz: { ...(e.quiz || {}), [p.id]: true } });
      carte.appendChild(el("p", "verdict juste", "Étape validée."));
    } else carte.appendChild(el("p", null, "Il en faut quatre sur cinq : relisez les fiches du parcours, puis réessayez."));
    const actions = el("div", "actions");
    actions.appendChild(lienVers("#parcours/" + p.id, T("Revenir au parcours"), "bouton"));
    const encore = el("button", "bouton secondaire", "Réessayer");
    encore.type = "button";
    encore.addEventListener("click", () => afficherParcours(p.id, "quiz"));
    actions.appendChild(encore);
    carte.appendChild(actions);
  });
}

// Profil, onglet « Parcours » : avancementParcours et sceaux
function ongletParcours(panneau) {
  const d = donneesParcours();
  const grille = el("div", "distinctions");
  PARCOURS.forEach(p => {
    const n = avancementParcours(p, d), fini = n === p.etapes.length;
    const carte = el("div", "distinction-carte" + (fini ? " obtenue" : ""));
    if (fini) carte.appendChild(sceau(p, 40));
    carte.append(el("p", "distinction-nom", p.titre), el("p", "source", fini ? T("Terminé") : etapesSur(n, p.etapes.length)), lienVers("#parcours/" + p.id, fini ? T("Revoir") : T("Y aller"), "lien-discret"));
    grille.appendChild(carte);
  });
  panneau.appendChild(grille);
}

// ===================== Parcours du jour : interface =====================
// Moteur : parcours-jour.js ; cahier des charges et décisions : tests/parcours-jour-cahier.md. Le parcours se fait de
// A à Z sans repasser par l'accueil : la page #parcours/jour présente le plan, les transitions et le bilan ; chaque
// étape se joue sur sa page habituelle (quiz en mode interne « jour », fiche, atelier) sous une barre d'avancement
// qui remplace l'en-tête du site, et revient à la page du parcours une fois faite.

// Ateliers jamais proposés : jeux à plusieurs, outils, Planche de Galton, Grand test, pièce du jour (programme du jour)
const PARCOURS_JOUR_HORS = new Set(["piece", ...ATELIERS_HORS_THEME,
  ...THEMES_ATELIERS.filter(t => t.id === "plusieurs" || t.id === "outils").flatMap(t => t.ateliers)]);
// Début de l'étape en cours, dans cette visite seulement : une mesure ne survit pas à une fermeture (cahier, section 3)
let parcoursJourDebut = null;
// L'étape en cours (en) se recalcule à chaque lecture : elle n'est pas enregistrée (-1 quand tout est fait)
const parcoursJourEcrire = etat => { const { en, ...reste } = etat; ecrire("parcoursJour", reste); };
const parcoursJourEnCours = etat => (etat.e || []).findIndex((e, i) => !(etat.f || []).includes(i) && e.g !== "rien" && parcoursJourConnue(e));
const parcoursJourReelles = etat => (etat.e || []).filter(e => e.g !== "rien" && parcoursJourConnue(e));

function parcoursJourContexte(jour) {
  const memoire = lire("memoire", {}) || {}, res = lire("resultatsAteliers", {}) || {};
  const ids = tousLesAteliers().map(a => a.atelier.id);
  const jeux = tousLesAteliers().map(a => a.atelier).filter(a => MAITRISE_JEUX[a.id] && !PARCOURS_JOUR_HORS.has(a.id)).map(a => {
    const r = res[a.id] || {}, L = niveauAtelier(a.id).niveau;
    return { id: a.id, domaine: MAITRISE_JEUX[a.id][0], duree: a.duree, n: r.n || 0, nNiveau: ((r.niveaux || {})[L] || {}).n || 0,
      dernier: typeof r.jour === "number" ? r.jour : null, experience: MAITRISE_JEUX[a.id][1] === "aucun" };
  });
  const q = situationDuJour(), etape = prochaineEtape();
  const suivie = etape && /^#(biais|sophismes)\//.test(etape.adresse) ? etape.adresse.slice(1).replace("/", ":") : null;
  return {
    memoire, lues: lire("fichesLues", []) || [], acquis: lire("acquis", []) || [], erreursSures: lire("erreursSures", []) || [],
    fiches: [...INDEX.entries()].map(([cle, { fiche }]) => ({ cle, categorie: fiche.categorie })), jeux,
    domaines: maitrises(donneesProgression(), ids, INDEX.size).domaines, activite: lire("activite", []) || [],
    exclusFiches: [cleFiche(q.type, q.fiche)], exclusJeux: [], suivie, nomSuivi: etape ? T(etape.parcours.titre) : "",
    liens: Object.fromEntries(Object.entries(ATELIERS_DES_FICHES).map(([cle, l]) => [cle, l.map(a => a.split("/")[1])])),
    // Migration : un joueur d'avant le parcours du jour (10 notions ou 3 ateliers) ne repasse pas par la découverte
    ancien: Object.keys(memoire).length >= 10 || Object.keys(res).length >= 3
  };
}

// Cible encore connue (fiche supprimée, atelier masqué : l'étape est ignorée)
function parcoursJourConnue(e) {
  // Sauvegarde importée : le schéma laisse la cible libre ; une étape de forme inattendue est ignorée (sinon l'accueil
  // plantait sur c.r.every)
  if (!e || typeof e.m !== "number" || !isFinite(e.m)) return false;
  if (e.g === "q") return !!e.c && Array.isArray(e.c.r) && Array.isArray(e.c.n) && typeof e.c.u === "number"
    && [...e.c.r, ...e.c.n].every(k => typeof k === "string");
  if (e.g === "f") return INDEX.has(e.c);
  if (e.g === "rien") return true;
  return tousLesAteliers().some(a => a.atelier.id === e.c);
}

// État du jour : le plan gardé, ou un nouveau plan ; les étapes faites ailleurs sont validées ; en = étape en cours
function parcoursJourEtat() {
  const jour = aujourdHui();
  let etat = lire("parcoursJour", null);
  if (!etat || etat.j !== jour) etat = parcoursJourPlan(etat, jour, { ...parcoursJourContexte(jour), jour });
  // Les étapes inconnues restent dans le plan (les rangs de f et fi ne glissent pas) ; elles sont seulement sautées
  const memoire = lire("memoire", {}) || {};
  const e = Array.isArray(etat.e) ? etat.e : [];
  const f = e.map((x, i) => i).filter(i => parcoursJourConnue(e[i]) && e[i].g !== "rien" && parcoursJourEtapeFaite(e[i], i, etat, memoire, jour));
  etat = { ...etat, e, f };
  const suivante = parcoursJourEnCours(etat);
  etat.en = suivante;
  // Points du parcours fini : une fois par jour, pas en mode sobre ; ici, car une étape de quiz peut se valider par les
  // données (plus rien de dû) avant la fin de sa série
  if (suivante < 0 && parcoursJourReelles(etat).length && !etat.gagne) { etat.gagne = true; etat.pts = modeSobre() ? 0 : gagner("parcours-jour", 0, String(jour)) || 0; }
  // Écrire seulement si l'état a changé : chaque écriture planifie une synchronisation
  const { en, ...aGarder } = etat;
  if (JSON.stringify(aGarder) !== JSON.stringify(lire("parcoursJour", null))) parcoursJourEcrire(etat);
  return etat;
}
const parcoursJourFini = etat => etat.en < 0;
const parcoursJourAdresse = e => e.g === "f" ? "#" + e.c.replace(":", "/") : e.g === "a" || e.g === "x" ? (tousLesAteliers().find(a => a.atelier.id === e.c) || {}).adresse : "#quiz";

// Titre court d'une étape
function parcoursJourTitre(e) {
  if (e.g === "q") {
    const n = e.c.r.length + e.c.n.length + e.c.u;
    return e.c.r.length ? T("Réviser : {0}", pluriel(n, "question")) : T("Découvrir au quiz : {0}", pluriel(n, "question"));
  }
  if (e.g === "f") { const r = INDEX.get(e.c); return T("Découvrir : fiche « {0} »", r ? r.fiche.nom : e.c); }
  if (e.g === "rien") return T("Rien d'urgent aujourd'hui");
  const a = tousLesAteliers().find(x => x.atelier.id === e.c);
  return T(e.g === "x" ? "Expérience : « {0} »" : "S'entraîner : « {0} »", a ? T(a.atelier.titre) : e.c);
}

// Raison, en une phrase, avec la donnée réelle (liste fermée du cahier, section 4)
function parcoursJourRaison(e) {
  const nomDom = d => { const x = DOMAINES.find(([id]) => id === d); return x ? T(x[1]) : d; };
  const v = e.v || [];
  switch (e.r) {
    case "revoir": return v[1] ? T("Le jour prévu pour revoir ces notions, dont {0} en retard de {1} jours au plus.", v[1], v[2]) : T("Le jour prévu pour revoir ces notions.");
    case "sur": return T("Vous vous étiez trompé en étant sûr : à revoir d'abord.");
    case "lue": return T("Vous avez lu sa fiche : la retrouver en situation aide à la retenir.");
    case "nouvelle": return T("Une notion que vous n'avez pas encore rencontrée.");
    case "duel": return T("Deux notions proches, à ne pas confondre.");
    case "bas": return T("« {0} » est votre domaine le plus bas ({1} sur 1 000).", nomDom(v[0]), v[1]);
    case "jamais": return T("Jamais joué : il compte pour zéro dans « {0} » tant qu'on ne l'essaie pas.", nomDom(v[0]));
    case "parties": return v[0] > 1 ? T("Encore {0} parties à ce niveau pour que votre score y compte pleinement.", v[0]) : T("Encore une partie à ce niveau pour que votre score y compte pleinement.");
    case "absent": return T("Dernière partie dans ce domaine il y a {0} jours.", v[0]);
    case "suivi": return T("Prochaine étape de votre parcours « {0} ».", v[0]);
    case "liee": return T("La notion que l'atelier suivant met à l'épreuve.");
    case "experience": return T("Une expérience que vous n'avez pas encore faite.");
    case "decouverte": return T("Découverte, jour {0} sur 3 : le même début pour tous.", v[0]);
    case "retour": return T("Bon retour : une reprise plus courte, sur ce qui a pu s'effacer.");
    default: return T("Rien d'urgent aujourd'hui : vos révisions sont à jour.");
  }
}
const parcoursJourMinutes = etat => Math.max(1, Math.round(etat.e.reduce((t, e) => t + e.m, 0)));

// Lancer l'étape en cours depuis la page du parcours
function parcoursJourLancer() {
  const etat = parcoursJourEtat();
  if (parcoursJourFini(etat)) return;
  const e = etat.e[etat.en];
  parcoursJourDebut = { rang: etat.en, t: Date.now() };
  parcoursJourEcrire({ ...etat, o: true });
  if (e.g === "q") { lancerQuizJour(etat.en); return; }
  location.hash = parcoursJourAdresse(e).slice(1);
}

// Étape faite : mesure du temps (même visite), points du parcours fini (une fois par jour, pas en mode sobre)
// fi : étapes terminées dans l'interface (une seule mesure et un seul décompte par étape), à côté de f, étapes faites
function parcoursJourFinir(rang, justes, reponses) {
  let etat = parcoursJourEtat();
  if (!(rang >= 0 && rang < etat.e.length) || (etat.fi || []).includes(rang)) return etat;
  if (parcoursJourDebut && parcoursJourDebut.rang === rang) {
    const avant = etat.mn || 0;
    etat = parcoursJourMesure(etat, etat.e[rang], (Date.now() - parcoursJourDebut.t) / 60000);
    // Mesure retenue (une pause probable est ignorée par parcoursJourMesure) : gardée par étape pour la frise du bilan
    if ((etat.mn || 0) > avant) { const t = (etat.t || []).slice(0, etat.e.length); while (t.length < etat.e.length) t.push(0); t[rang] = Math.round(((etat.mn || 0) - avant) * 10) / 10; etat = { ...etat, t }; }
  }
  parcoursJourDebut = null;
  const { q, ...sansQuiz } = etat;
  parcoursJourEcrire({ ...(q === rang ? sansQuiz : etat), f: [...new Set([...etat.f, rang])].sort((a, b) => a - b), fi: [...(etat.fi || []), rang], o: true,
    justes: (etat.justes || 0) + (justes || 0), reponses: (etat.reponses || 0) + (reponses || 0) });
  return parcoursJourEtat();
}

// Atelier ou expérience fini hors abandon (noterPartie, ateliers.js) : l'étape en cours est faite
function parcoursJourAtelierFini(id) {
  const etat = lire("parcoursJour", null);
  if (!etat || etat.j !== aujourdHui() || !Array.isArray(etat.e)) return;
  const rang = (etat.e || []).findIndex((e, i) => (e.g === "a" || e.g === "x") && e.c === id && !(etat.fi || []).includes(i));
  if (rang < 0) return;
  parcoursJourFinir(rang);
  document.querySelectorAll(".bandeau-pj").forEach(b => { const n = bandeauParcoursJour(location.hash); if (n) b.replaceWith(n); });
  parcoursJourChrome(location.hash);
}

// Quiz en mode interne « jour » (app.js) : la série de l'étape en cours ; pour une fiche, ses deux situations
// Rang du quiz du parcours en cours (q, retenu au lancement), s'il vaut encore pour le plan du jour
function parcoursJourQuiz() {
  const etat = lire("parcoursJour", null);
  if (!etat || etat.j !== aujourdHui() || !Number.isInteger(etat.q) || (etat.fi || []).includes(etat.q)) return -1;
  const e = (etat.e || [])[etat.q];
  return e && (e.g === "q" || e.g === "f") && parcoursJourConnue(e) ? etat.q : -1;
}
function serieParcoursJour() {
  const etat = parcoursJourEtat();
  const e = etat.e[parcoursJourQuiz()];
  if (!e) return [];
  const question = (cle, rang) => {
    const r = INDEX.get(cle);
    if (!r) return null;
    const q = creerQuestion(r.type, r.fiche);
    const situations = [...(r.fiche.casSup && r.fiche.casSup.length ? r.fiche.casSup : []), r.fiche.cas, r.fiche.cas2].filter(Boolean);
    if (rang !== undefined && situations.length) q.cas = situations[rang % situations.length];
    return q;
  };
  if (e.g === "f") {
    const r = INDEX.get(e.c);
    return r ? [r.fiche.cas, r.fiche.cas2 || (r.fiche.casSup || [])[0]].filter(Boolean).map(cas => { const q = creerQuestion(r.type, r.fiche); q.cas = cas; return q; }) : [];
  }
  if (e.g !== "q") return [];
  const memoire = lire("memoire", {}) || {};
  // Révision : une situation qui change d'une fois à l'autre (casSup), comme la séance
  return [...e.c.r.map(k => question(k, (memoire[k] || {}).n || 0)), ...e.c.n.map(k => question(k)), ...serieDeDuels().slice(0, e.c.u)].filter(Boolean);
}
// Lancer le quiz de l'étape rang. Une seule place pour une série en cours (quizEnCours) : la série ordinaire laissée
// en cours est mise de côté (qo) et rendue en sortant ; la série du parcours quittée en route est gardée (qj, avec son
// rang qr) et reprend où on l'avait laissée. q : rang du quiz du parcours lancé (seule condition de sa reprise).
function lancerQuizJour(rang) {
  const etat = parcoursJourEtat(), enCours = lire("quizEnCours", null);
  const qo = enCours && enCours.mode !== "jour" ? enCours : etat.qo;
  const { qj, qr, ...reste } = etat;
  if (qr === rang && qj) ecrire("quizEnCours", qj);
  else if (enCours && (enCours.mode !== "jour" || etat.q !== rang)) effacer("quizEnCours");
  parcoursJourEcrire({ ...reste, q: rang, ...(qo ? { qo } : {}) });
  quiz.mode = "jour";
  quiz.serie = [];
  if (!reprendreQuizEnCours()) nouvelleSerie();
  if (location.hash === "#quiz") afficherQuiz(); else location.hash = "quiz";
}
// Sortie du quiz du parcours : fin de l'étape (garder = false) ou « Quitter » (garder = true : série gardée pour plus
// tard). Le quiz revient au mode choisi, avec sa série ordinaire rendue.
function quitterQuizJour(garder) {
  const actif = quiz.mode === "jour";
  if (actif) { quiz.mode = lire("modeQuiz", "tout"); quiz.serie = []; }
  const etat = lire("parcoursJour", null);
  if (!etat || (!actif && !Number.isInteger(etat.q))) return;
  const { q, qo, qj, qr, ...reste } = etat;
  const enCours = lire("quizEnCours", null);
  const garde = garder && Number.isInteger(q) && enCours && enCours.mode === "jour" ? { qj: enCours, qr: q } : garder && qj ? { qj, qr } : {};
  effacer("quizEnCours");
  if (qo) ecrire("quizEnCours", qo);
  ecrire("parcoursJour", { ...reste, ...garde });
}

// Fin de la série du mode « jour » (bilan du quiz) : l'étape est faite, retour au parcours
function bilanQuizJour(zone) {
  const n = quiz.serie.length;
  // L'étape du quiz, retenue au lancement (et non l'étape en cours au moment du bilan : un quiz sans duel est déjà
  // validé par les données à sa dernière réponse) ; rien si le plan a changé entre-temps (minuit)
  const rang = parcoursJourQuiz();
  if (rang >= 0) parcoursJourFinir(rang, quiz.bonnes, n);
  const carte = el("article", "carte bilan-seance");
  carte.append(el("p", "consigne", rang >= 0 ? "Étape faite" : "Série finie"), el("h2", null, T("{0} sur {1}", fr(quiz.bonnes), fr(n))));
  const ratees = quiz.serie.filter(q => q.reponse !== reponseAttendue(q));
  if (ratees.length) {
    carte.appendChild(el("p", "consigne", "À revoir"));
    const ul = el("ul", "liste-simple");
    // Noms sans lien : un lien menait hors du parcours, sans retour (elles reviendront en révision)
    ratees.forEach(q => ul.appendChild(el("li", null, q.fiche.nom)));
    carte.appendChild(ul);
  }
  const lu = lire("parcoursJour", null), resteRien = !lu || !Array.isArray(lu.e) || parcoursJourEnCours(lu) < 0;
  const suite = el("button", "bouton", resteRien ? "Voir le bilan" : "Étape suivante");
  suite.type = "button";
  suite.dataset.suivant = "1";
  suite.addEventListener("click", () => { quitterQuizJour(false); location.hash = "parcours/jour"; });
  const actions = el("div", "actions");
  actions.appendChild(suite);
  carte.appendChild(actions);
  zone.appendChild(carte);
}

// Bandeau en tête (et au bas) des fiches et des ateliers qui sont l'étape en cours ; il passe avant celui du parcours
// thématique (bandeauParcours)
function bandeauParcoursJour(adresse) {
  const etat = lire("parcoursJour", null);
  if (!etat || etat.j !== aujourdHui() || !Array.isArray(etat.e)) return null;
  const rang = etat.e.findIndex(e => e.g !== "q" && e.g !== "rien" && parcoursJourAdresse(e) === adresse);
  if (rang < 0) return null;
  const e = etat.e[rang], fait = (etat.f || []).includes(rang), courante = rang === parcoursJourEnCours(etat);
  const b = el("nav", "bandeau-parcours bandeau-pj");
  b.setAttribute("aria-label", T("Parcours du jour"));
  b.appendChild(el("p", null, T("Parcours du jour : étape {0} sur {1}.", rang + 1, etat.e.length) + " "
    + (fait ? T("Étape faite.") : e.g === "f" ? T("Lisez la fiche, puis vérifiez avec deux situations.") : e.g === "x" ? T("Faites l'expérience jusqu'au bout.") : T("Une partie complète, au niveau qui vous convient."))));
  const liens = el("p", "bandeau-parcours-liens");
  if (fait) liens.appendChild(lienVers("#parcours/jour", parcoursJourEnCours(etat) < 0 ? "Voir le bilan" : "Étape suivante", "bouton"));
  else if (e.g === "f" && courante) {
    const v = el("button", "bouton", "Étape suivante : deux situations");
    v.type = "button";
    v.addEventListener("click", () => { if (!parcoursJourDebut) parcoursJourDebut = { rang, t: Date.now() }; lancerQuizJour(rang); });
    liens.appendChild(v);
  }
  liens.appendChild(lienVers("#parcours/jour", "Voir le parcours", "lien-texte"));
  b.appendChild(liens);
  return b;
}

// Barre d'avancement : elle remplace l'en-tête du site pendant le parcours (page du parcours, ou page de l'étape en
// cours). « Quitter » ramène à l'accueil ; le parcours reprend où on l'a laissé.
function parcoursJourChrome(adresse) {
  const lu = lire("parcoursJour", null);
  const etat = lu && Array.isArray(lu.e) ? { ...lu, en: parcoursJourEnCours(lu) } : lu;
  let barre = document.getElementById("pj-barre");
  const actif = !!etat && etat.j === aujourdHui() && Array.isArray(etat.e) && (adresse === "#parcours/jour"
    || (adresse === "#quiz" && quiz.mode === "jour")   // mode posé seulement par lancerQuizJour ou une reprise acceptée
    || (etat.en >= 0 && etat.e[etat.en] && etat.e[etat.en].g !== "q" && parcoursJourAdresse(etat.e[etat.en]) === adresse));
  document.body.classList.toggle("pj-actif", actif);
  document.documentElement.classList.toggle("pj-actif", actif);   // marge de défilement sous la barre (style.css)
  if (!actif) { if (barre) barre.hidden = true; return; }
  if (!barre) {
    barre = el("nav", "pj-barre");
    barre.id = "pj-barre";
    barre.setAttribute("aria-label", T("Avancement du parcours du jour"));
    const main = document.querySelector("main");
    main.parentNode.insertBefore(barre, main);
  }
  barre.hidden = false;
  barre.replaceChildren();
  const points = el("ol", "pj-points");
  etat.e.forEach((e, i) => {
    const fait = (etat.f || []).includes(i), courant = i === etat.en;
    const li = el("li", "invisible");
    li.appendChild(el("span", "invisible", T("Étape {0} : {1}", i + 1, T(fait ? "faite" : courant ? "en cours" : "à faire"))));
    points.appendChild(li);
  });
  const fini = parcoursJourFini(etat);
  const quitter = lienVers("#accueil", "Quitter", "lien-texte pj-quitter");
  // Quitter : le quiz du parcours laissé en cours se reprendra depuis la page du parcours, pas depuis l'onglet Quiz
  quitter.addEventListener("click", () => quitterQuizJour(true));
  const frise = !parcoursJourReelles(etat).length ? el("span") : parcoursJourFrise(etat.e.map((e, i) => [e.m, (etat.f || []).includes(i) ? "fait" : i === etat.en ? "courant" : "avenir"]), 12, 10);
  frise.setAttribute("aria-hidden", "true");
  barre.append(el("p", "pj-titre", fini ? T("Parcours du jour : fini") : T("Parcours du jour : étape {0} sur {1}", etat.en + 1, etat.e.length)), points, frise, quitter);
}

// Phrase d'ouverture : le fil qui relie les étapes du jour
function parcoursJourFil(etat) {
  if (etat.e.some(e => e.r === "decouverte")) return T("Découverte, jour {0} sur 3 : le même début pour tous.", etat.e[0].v[0]);
  if (etat.e.some(e => e.r === "retour")) return T("Bon retour : une reprise plus courte, sur ce qui a pu s'effacer.");
  const doms = etat.e.filter(e => e.dom).map(e => e.dom);
  const nomDom = d => { const x = DOMAINES.find(([id]) => id === d); return x ? T(x[1]) : d; };
  if (doms.length >= 2 && doms.every(d => d === doms[0])) return T("Aujourd'hui : « {0} ».", nomDom(doms[0]));
  return T("Aujourd'hui : revoir ce qui s'efface, découvrir, puis s'entraîner là où vous êtes le plus bas.");
}

// Page #parcours/jour : plan, transition après une étape, bilan à la fin
function afficherParcoursJour(zone) {
  const etat = parcoursJourEtat();
  const fini = parcoursJourFini(etat);
  zone.appendChild(el("h1", "page-titre", "Le programme du jour"));
  if (fini && parcoursJourReelles(etat).length) { zone.appendChild(bilanParcoursJour(etat)); return; }
  if (!parcoursJourReelles(etat).length) {
    // Rien d'urgent : une phrase et de quoi continuer librement (l'ancienne page n'avait aucun bouton)
    zone.appendChild(el("p", "page-intro", T("Rien d'urgent aujourd'hui : vos révisions sont à jour.")));
    const actions = el("div", "actions");
    actions.append(lienVers("#accueil", "Retour à l'accueil", "bouton"), lienVers("#quiz", "Continuer librement : le quiz", "bouton secondaire"), lienVers("#ateliers", "Les ateliers", "bouton secondaire"));
    zone.appendChild(actions);
    return;
  }
  zone.appendChild(el("p", "page-intro", T("Votre parcours : environ {0} min. {1}", parcoursJourMinutes(etat), parcoursJourFil(etat))));
  // Transition : ce qui vient d'être fait, puis l'étape suivante et sa raison
  const derniere = (etat.fi || []).length ? etat.fi[etat.fi.length - 1] : -1;
  if (derniere >= 0 && !fini) {
    const t = el("article", "carte pj-transition");
    t.append(el("p", "consigne", T("Fait : {0}", parcoursJourTitre(etat.e[derniere]))));
    const e = etat.e[etat.en];
    t.append(el("h2", null, T("Étape {0} sur {1} : {2}", etat.en + 1, etat.e.length, parcoursJourTitre(e))), el("p", null, parcoursJourRaison(e)),
      el("p", "source", T("Environ {0} min.", Math.max(1, Math.round(e.m)))));
    const go = el("button", "bouton", "C'est parti");
    go.type = "button";
    go.dataset.suivant = "1";
    go.addEventListener("click", parcoursJourLancer);
    t.appendChild(go);
    zone.appendChild(t);
  }
  const liste = el("ol", "pj-liste");
  etat.e.forEach((e, i) => {
    if (!parcoursJourConnue(e)) return;
    const fait = etat.f.includes(i);
    const li = el("li", "pj-etape" + (fait ? " fait" : "") + (i === etat.en ? " courant" : ""));
    const tete = el("p", "pj-etape-tete");
    tete.append(el("span", "pj-etape-titre", parcoursJourTitre(e) + (e.m ? T(", {0} min", Math.max(1, Math.round(e.m))) : "")),
      el("span", "pj-etape-etat", T(fait ? "Fait" : i === etat.en ? "En cours" : "À faire")));
    li.append(tete, el("p", "source", parcoursJourRaison(e)));
    liste.appendChild(li);
  });
  zone.appendChild(liste);
  // La frise de la barre ne s'explique pas d'elle-même (question du propriétaire, 18 décembre)
  zone.appendChild(el("p", "source", T("La frise en haut : un motif = une minute prévue ; trait vert plein = fait, trait épais = en cours, pointillés = à venir.")));
  if (!fini && derniere < 0) {
    const go = el("button", "bouton", etat.o ? T("Reprendre : étape {0}", etat.en + 1) : T("C'est parti : étape {0}", etat.en + 1));
    go.type = "button";
    go.addEventListener("click", parcoursJourLancer);
    zone.appendChild(go);
  }
  if (etat.e.some(e => e.r === "decouverte")) {
    const passer = el("button", "lien", "Je connais déjà : passer la découverte");
    passer.type = "button";
    // Seule exception au plan gardé du jour : quitter la découverte recalcule le plan, cette fois adapté
    passer.addEventListener("click", () => {
      const jour = aujourdHui();
      parcoursJourEcrire(parcoursJourPlan({ ...etat, d: 3, e: null, j: null }, jour, { ...parcoursJourContexte(jour), jour }));
      afficherParcours("jour");
      parcoursJourChrome("#parcours/jour");
      const titre = zone.querySelector(".page-titre");   // le bouton a disparu : le focus va au titre
      if (titre) focusSur(titre);
    });
    zone.appendChild(el("p", null)).appendChild(passer);
  }
  zone.appendChild(el("p", "source pj-guide")).appendChild(lienVers("#guide/parcours-jour", "Comment est choisi votre parcours du jour", "lien-texte"));
}

// Bilan : temps passé, notions revues, domaines avant et après (toile), plans des derniers jours, demain
function bilanParcoursJour(etat) {
  const carte = el("article", "carte pj-bilan");
  const tete = el("div", "pj-bilan-tete");
  const a = anneau(1, 72, "pj-anneau");
  tete.append(a, el("div", null));
  tete.lastChild.append(el("p", "consigne", "Parcours du jour fini"), el("h2", null, T("Étapes faites : {0} sur {1}", etat.f.length, etat.e.length)));
  carte.appendChild(tete);
  // Célébration sobre : l'anneau se remplit (animer() ne fait rien si le mouvement est réduit)
  const valeur = a.querySelector(".anneau-valeur");
  if (valeur) animer(valeur, [{ strokeDasharray: "0 100" }, { strokeDasharray: "100 100" }], { duration: 700 });
  const ul = el("ul", "liste-simple");
  if (etat.mn) ul.appendChild(el("li", null, T("Temps passé : environ {0} min.", Math.max(1, Math.round(etat.mn)))));
  if (etat.reponses) ul.appendChild(el("li", null, T("Questions : {0} justes sur {1}.", etat.justes || 0, etat.reponses)));
  const memoire = lire("memoire", {}) || {}, demain = aujourdHui() + 1;
  const aRevoir = Object.keys(memoire).filter(k => INDEX.has(k) && memoire[k].d <= demain).length;
  ul.appendChild(el("li", null, aRevoir ? T("Demain : {0} à revoir.", pluriel(aRevoir, "notion")) : T("Demain : aucune révision prévue.")));
  if (!modeSobre() && etat.pts > 0) ul.appendChild(el("li", null, T("+{0} points de lucidité pour le parcours fini.", etat.pts)));
  carte.appendChild(ul);
  // Domaines : maintenant, contre la photo la plus récente d'avant aujourd'hui (maitrise.jours)
  const ids = tousLesAteliers().map(x => x.atelier.id);
  const m = maitrises(donneesProgression(), ids, INDEX.size).domaines;
  const jours = (lire("maitrise", {}) || {}).jours || {};
  const veille = Object.keys(jours).map(Number).filter(j => j < aujourdHui()).sort((x, y) => y - x)[0];
  const avant = veille !== undefined ? DOMAINES.map(([, ], i) => jours[veille][i + 1] || 0) : null;
  const touches = DOMAINES.map(([d, nom], i) => avant && m[d] !== avant[i] ? T("« {0} » : de {1} à {2}", T(nom), avant[i], m[d]) : null).filter(Boolean);
  if (touches.length) carte.appendChild(el("p", null, T("Domaines touchés : {0}.", touches.join(" ; "))));
  carte.appendChild(graphiqueToile(T("Vos six domaines, avant et après le parcours"), DOMAINES.map(([, nom]) => T(nom)), DOMAINES.map(([d]) => m[d]), avant, 1000,
    avant ? T("Trait plein : maintenant. Pointillés : votre dernière photo, avant aujourd'hui.") : null));
  carte.appendChild(parcoursJourGraphiqueFrise(etat));
  // Les sept derniers plans : étapes faites sur proposées
  const h = [...(etat.h || []).slice(-6), [etat.j, etat.e.length, etat.f.length]];
  if (h.length > 1) carte.appendChild(graphiqueBarres(T("Vos derniers parcours : étapes faites"),
    h.map(x => [x[0] === etat.j ? T("Aujourd'hui") : new Date(x[0] * 86400000).toLocaleDateString(LOCALE, { weekday: "short", day: "numeric", timeZone: "UTC" }), x[2] || 0]), 5));
  const actions = el("div", "actions");
  actions.append(lienVers("#accueil", "Retour à l'accueil", "bouton"), lienVers("#quiz", "Continuer librement : le quiz", "bouton secondaire"), lienVers("#ateliers", "Les ateliers", "bouton secondaire"));
  carte.appendChild(actions);
  return carte;
}

// Frise grecque : un méandre par minute ; les étapes se suivent, séparées par un trait. etapes = [[minutes, état]] ;
// états « fait » (trait plein vert), « courant » (plein, couleur d'accent), « avenir » (pointillé : la forme, pas
// seulement la couleur, dit ce qui reste) ; « mesure » et « prevu » pour le bilan
function parcoursJourFrise(etapes, u, h, y0) {
  y0 = y0 || 0;
  const unites = etapes.map(([m]) => Math.max(1, Math.round(m || 0)));
  const total = unites.reduce((a, b) => a + b, 0), ecart = u / 2;
  const s = svg("svg", { viewBox: `0 0 ${total * u + (etapes.length - 1) * ecart} ${h + 2 + y0}`, class: "pj-frise" });
  let x = 0;
  etapes.forEach(([, etat], i) => {
    const g = svg("g", { class: "frise-" + etat });
    let d = `M${x} ${y0 + h} h${unites[i] * u}`;
    for (let k = 0; k < unites[i]; k++) {
      const a = x + k * u, p = u / 20;   // motif dessiné sur 20 × 16, mis à l'échelle
      d += ` M${a + 2 * p} ${y0 + h} V${y0 + 1} H${a + 17 * p} V${y0 + h * 0.75} H${a + 8 * p} V${y0 + h * 0.4} H${a + 13 * p}`;
    }
    g.appendChild(svg("path", { d }));
    s.appendChild(g);
    x += unites[i] * u + ecart;
  });
  return s;
}

// Bilan : la frise prévue et, si le temps a été mesuré, la frise réelle, sur la même échelle (un motif = une minute)
function parcoursJourGraphiqueFrise(etat) {
  const t = etat.t || [], mesure = etat.e.some((_, i) => t[i] > 0);
  const u = 16, h = 14, gauche = 74, ligne = 40;
  const lignes = [[T("Prévu"), etat.e.map(e => [e.m, "prevu"])]];
  if (mesure) lignes.push([T("Mesuré"), etat.e.map((e, i) => [t[i] || 0, t[i] > 0 ? "mesure" : "avenir"])]);
  const largeurs = lignes.map(([, l]) => l.reduce((a, [m]) => a + Math.max(1, Math.round(m || 0)) * u, 0) + (l.length - 1) * u / 2);
  const L = Math.max(...largeurs), max = Math.ceil(Math.max(...lignes.map(([, l]) => l.reduce((a, [m]) => a + Math.max(1, Math.round(m || 0)), 0))));
  const s = svg("svg", { viewBox: `0 0 ${gauche + L + 28} ${lignes.length * ligne + 22}`, class: "pj-frise-bilan", role: "img",
    "aria-label": T("Durée de chaque étape, prévue et mesurée") });
  lignes.forEach(([nom, etapes], r) => {
    const y = r * ligne + 14;
    const libelle = svg("text", { x: 0, y: y + h, class: "graphe-texte" });
    libelle.textContent = nom;
    s.appendChild(libelle);
    const f = parcoursJourFrise(etapes, u, h);
    const g = svg("g", { transform: `translate(${gauche} ${y})` });
    [...f.childNodes].forEach(n => g.appendChild(n));
    // Numéro de chaque étape au-dessus de son début
    let x = 0;
    etapes.forEach(([m], i) => {
      const n = svg("text", { x, y: -3, class: "graphe-texte pj-frise-num" });
      n.textContent = String(i + 1);
      g.appendChild(n);
      x += Math.max(1, Math.round(m || 0)) * u + u / 2;
    });
    s.appendChild(g);
  });
  // Échelle en minutes, sous les frises (sans les écarts entre étapes : graduations indicatives toutes les 5 min)
  const yA = lignes.length * ligne + 8;
  s.appendChild(svg("line", { x1: gauche, y1: yA, x2: gauche + max * u, y2: yA, class: "grille-toile" }));
  for (let m = 0; m <= max; m += 5) {
    const tx = svg("text", { x: gauche + m * u, y: yA + 13, class: "graphe-texte", "text-anchor": m ? "middle" : "start" });
    tx.textContent = T("{0} min", m);
    s.appendChild(tx);
  }
  const noms = etat.e.map(e => parcoursJourConnue(e) ? parcoursJourTitre(e) : "—");
  return blocGraphique(T("Votre parcours, minute par minute"), s, [T("Étape"), T("Prévu (min)"), T("Mesuré (min)")],
    etat.e.map((e, i) => [(i + 1) + ". " + noms[i], Math.round(e.m), t[i] > 0 ? t[i] : "—"]), "pj-graphique-frise",
    T("Un motif de la frise = une minute. Les étapes sont numérotées dans l'ordre du parcours."));
}

// Accueil : le parcours sous les trois cartes du jour, dans « Le programme du jour »
function parcoursJourAccueil() {
  const etat = parcoursJourEtat();
  const bloc = el("div", "pj-accueil");
  const fini = parcoursJourFini(etat), vide = !parcoursJourReelles(etat).length;
  if (vide) { bloc.append(el("p", "pj-accueil-titre", T("Rien d'urgent aujourd'hui")), el("p", "source", T("Rien d'urgent aujourd'hui : vos révisions sont à jour."))); return bloc; }
  bloc.appendChild(el("p", "pj-accueil-titre", fini ? T("Votre parcours : fini") : T("Votre parcours : environ {0} min", parcoursJourMinutes(etat))));
  const ol = el("ol", "programme-cases pj-liste-courte");
  etat.e.forEach((e, i) => {
    if (!parcoursJourConnue(e)) return;
    const fait = etat.f.includes(i);
    // Mêmes lignes à cocher que les trois cartes du jour : un seul programme, pas deux listes de styles différents
    const li = el("li", "programme-case pj-ligne" + (fait ? " fait" : ""));
    li.append(el("span", "programme-titre", parcoursJourTitre(e)), el("span", "programme-etat", T(fait ? "Fait" : "À faire")));
    ol.appendChild(li);
  });
  bloc.appendChild(ol);
  bloc.appendChild(lienVers("#parcours/jour", fini ? T("Voir le bilan") : etat.o ? T("Continuer : étape {0}", etat.en + 1) : T("Commencer le parcours"), fini ? "bouton secondaire" : "bouton"));
  return bloc;
}
