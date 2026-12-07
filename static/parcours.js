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

// Durée estimée d'un parcours, en minutes : la durée affichée de chaque atelier (« 4 min »), 3 minutes par fiche et par
// quiz ciblé, 5 pour la première série. shortcut: une fiche longue prend plus de 3 minutes ; c'est un ordre de grandeur.
function dureeParcours(p) {
  return p.etapes.reduce((s, e) => {
    if (e.startsWith("a:")) {
      const a = tousLesAteliers().find(x => x.atelier.id === e.slice(2));
      return s + (parseInt(a && a.atelier.duree, 10) || 4);
    }
    return s + (e === "s" ? 5 : 3);
  }, 0);
}
function libelleDuree(p) {
  const m = Math.round(dureeParcours(p) / 5) * 5;
  if (m < 60) return T("environ {0} min", m);
  return m % 60 ? T("environ {0} h {1}", Math.floor(m / 60), String(m % 60).padStart(2, "0")) : T("environ {0} h", m / 60);
}

// Accès depuis la page Ateliers (un onglet de la navigation, sans en ajouter un) : les parcours commencés, le suivi en
// tête, puis ceux jamais commencés, trois lignes au plus, et le lien vers tous les parcours.
function blocParcoursAteliers() {
  const d = donneesParcours();
  const fait = p => avancementParcours(p, d);
  const enCours = PARCOURS.filter(p => fait(p) > 0 && fait(p) < p.etapes.length).sort((a, b) => (b.id === d.parcours.actif) - (a.id === d.parcours.actif));
  const choix = [...enCours, ...PARCOURS.filter(p => !fait(p))].slice(0, 3);
  const bloc = el("article", "carte bloc-parcours");
  bloc.append(el("p", "surtitre", "Parcours guidés"),
    el("p", null, T("{0} parcours mêlent fiches et ateliers dans un ordre conseillé, avec un début et une fin.", PARCOURS.length)));
  const liste = el("ul", "liste-parcours");
  choix.forEach(p => {
    const li = el("li");
    li.append(lienVers("#parcours/" + p.id, p.titre, "lien-texte"), el("span", "source", fait(p) ? etapesSur(fait(p), p.etapes.length) : libelleDuree(p)));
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
const etapesSur = (n, total) => n === 1 ? T("1 étape sur {0}", total) : T("{0} étapes sur {1}", n, total);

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
  if (suite) liens.appendChild(lienVers(suite.adresse, T("Étape suivante : {0}", suite.texte) + " →", "bouton"));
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
  const d = donneesParcours();
  const p = PARCOURS.find(x => x.id === id);
  if (!p) {
    // Les faits au-dessus du titre, en étiquette, plutôt qu'une phrase grise dessous (décembre 2026)
    const durees = PARCOURS.map(x => Math.round(dureeParcours(x) / 5) * 5);
    zone.append(el("p", "surtitre", T("{0} parcours · de {1} à {2} min · rien n'est verrouillé", PARCOURS.length, Math.min(...durees), Math.max(...durees))), el("h1", "page-titre", "Parcours"));
    const grille = el("div", "cartes-grille");
    PARCOURS.forEach(x => {
      const n = avancementParcours(x, d), fini = n === x.etapes.length;
      const carte = lienVers("#parcours/" + x.id, undefined, "carte entree carte-parcours");
      carte.append(el("p", "surtitre", (fini ? T("Terminé") : n ? etapesSur(n, x.etapes.length) : T("{0} étapes", x.etapes.length)) + " · " + libelleDuree(x)), el("h2", null, x.titre), el("p", null, x.promesse));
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
  zone.append(lienVers("#parcours", "← Tous les parcours", "lien retour"), el("p", "surtitre", T("Parcours · {0}", libelleDuree(p))), el("h1", "page-titre", p.titre));
  if (d.parcours.actif !== p.id && !fini) {
    const suivre = el("button", "bouton", "Suivre ce parcours");
    suivre.type = "button";
    suivre.addEventListener("click", () => { ecrire("parcours", { ...lire("parcours", {}), actif: p.id }); afficherParcours(p.id); annoncer(T("Parcours suivi : {0}. Sa prochaine étape est sur l'accueil.", p.titre)); });
    zone.appendChild(suivre);
  }
  zone.appendChild(el("p", "source", T("{0} étapes faites sur {1}.", n, p.etapes.length) + " " + T("Durée : {0}.", libelleDuree(p))));
  const chemin = el("ol", "chemin-parcours");
  let suivanteMise = false;
  p.etapes.forEach(e => {
    const fait = etapeFaite(e, p, d), { texte, adresse } = descriptionEtape(e, p);
    const li = el("li", "etape" + (fait ? " faite" : ""));
    const suivante = !fait && !suivanteMise;
    if (suivante) { li.classList.add("suivante"); suivanteMise = true; }
    li.append(el("span", "etape-etat", T("{0} · {1}", T(PHASES_ETAPES[e[0]] || "Combiner"), fait ? T("Fait") : suivante ? T("Prochaine étape") : T("À faire"))), lienVers(adresse, texte, suivante ? "bouton" : "lien-texte"));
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
  zone.append(lienVers("#parcours/" + p.id, T("← {0}", p.titre), "lien retour"), el("p", "surtitre", T("5 situations · 4 bonnes réponses valident l'étape")), el("h1", "page-titre", "Quiz ciblé"));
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
