// pratiques.js : ateliers du lot 5. Les avions de Wald, La foule intérieure, Fabriquer un résultat, La cécité au choix,
// et d'autres ajoutés ensuite. Situations, études et personnages sont fictifs ; les études citées dans les bilans
// sont réelles et vérifiées.

PICTOS.avion = '<path d="M24 4c2 0 3 2 3 5v9l15 8v4l-15-4v9l5 4v3l-8-2-8 2v-3l5-4v-9L6 30v-4l15-8V9c0-3 1-5 3-5z" class="fond"/><path d="M24 4c2 0 3 2 3 5v9l15 8v4l-15-4v9l5 4v3l-8-2-8 2v-3l5-4v-9L6 30v-4l15-8V9c0-3 1-5 3-5z"/><circle cx="14" cy="25" r="1.6" class="plein"/><circle cx="33" cy="24" r="1.6" class="plein"/><circle cx="24" cy="33" r="1.6" class="plein"/>';

// ===================== Outils statistiques =====================

// Logarithme de la fonction gamma (approximation de Lanczos, g = 7, 9 coefficients)
function logGamma(x) {
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - logGamma(1 - x);
  x -= 1;
  let a = c[0];
  const t = x + 7.5;
  for (let i = 1; i < 9; i++) a += c[i] / (x + i);
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
}

// Fonction bêta incomplète régularisée I_x(a, b), par fraction continue (méthode de Lentz)
function betaIncomplete(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const facteur = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x > (a + 1) / (a + b + 2)) return 1 - betaIncomplete(1 - x, b, a);
  let f = 1, c = 1, d = 1 - (a + b) * x / (a + 1);
  if (Math.abs(d) < 1e-30) d = 1e-30;
  d = 1 / d;
  f = d;
  for (let m = 1; m <= 200; m++) {
    const m2 = 2 * m;
    let num = m * (b - m) * x / ((a + m2 - 1) * (a + m2));
    d = 1 + num * d; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d;
    c = 1 + num / c; if (Math.abs(c) < 1e-30) c = 1e-30;
    f *= d * c;
    num = -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1));
    d = 1 + num * d; if (Math.abs(d) < 1e-30) d = 1e-30; d = 1 / d;
    c = 1 + num / c; if (Math.abs(c) < 1e-30) c = 1e-30;
    const delta = d * c;
    f *= delta;
    if (Math.abs(delta - 1) < 1e-12) break;
  }
  return facteur * f / a;
}

// Test t de Student pour deux échantillons indépendants (variances supposées égales) : valeur p bilatérale
function testT(a, b) {
  const moy = t => t.reduce((s, x) => s + x, 0) / t.length;
  const ma = moy(a), mb = moy(b);
  const ss = (t, m) => t.reduce((s, x) => s + (x - m) ** 2, 0);
  const ddl = a.length + b.length - 2;
  const variance = (ss(a, ma) + ss(b, mb)) / ddl;
  const t = (ma - mb) / Math.sqrt(variance * (1 / a.length + 1 / b.length));
  return { t, ddl, p: betaIncomplete(ddl / (ddl + t * t), ddl / 2, 0.5), ecart: ma - mb };
}

// ===================== Les avions de Wald =====================
const SURVIVANTS = [
  { texte: "Les immeubles anciens du centre-ville sont solides : la plupart ont plus de cent ans et tiennent toujours debout.",
    options: ["On construisait mieux autrefois, avec des murs plus épais", "Les immeubles fragiles de la même époque ont disparu : on ne voit que ceux qui ont tenu", "Les immeubles anciens ont été si souvent renforcés lors des rénovations qu'ils sont devenus plus solides que les neufs"], juste: 1,
    explication: "Les immeubles qu'on peut observer aujourd'hui sont ceux qui ont résisté. Les autres, peut-être nombreux, ont disparu et ne comptent plus dans l'impression d'ensemble." },
  { texte: "Les chansons des années 1980 qu'on entend encore à la radio sont presque toutes excellentes. La musique était meilleure à l'époque.",
    options: ["Les radios ne repassent que les chansons qui ont plu ; les autres, bien plus nombreuses, sont oubliées", "Les musiciens des années 1980 étaient plus doués", "Les années 1980 ont réuni plus de grands compositeurs que les autres décennies, d'où ces nombreux succès"], juste: 0,
    explication: "On compare les meilleures chansons d'hier, filtrées par le temps, à toute la production d'aujourd'hui, pas encore filtrée." },
  { texte: "Une salle de sport interroge ses clients inscrits depuis plus de deux ans : 90 % se disent satisfaits. Elle en conclut que presque tous ses clients sont satisfaits.",
    options: ["90 % est une large majorité, sur un échantillon assez grand pour que le résultat soit fiable", "Les mécontents sont partis avant deux ans : l'enquête n'interroge que ceux qui sont restés", "Les clients se disent plus satisfaits qu'ils ne le sont"], juste: 1,
    explication: "En n'interrogeant que les clients restés, l'enquête écarte ceux qui avaient le plus de raisons d'être insatisfaits." },
  { texte: "Tous les champions d'échecs interrogés par un magazine jouaient déjà enfant. Le magazine en conclut que commencer tôt suffit pour devenir champion.",
    options: ["Les échecs demandent des milliers d'heures d'entraînement, qu'on n'accumule qu'en commençant très jeune", "Le magazine n'a pas interrogé ceux qui ont commencé enfant sans jamais devenir champions, bien plus nombreux qu'eux", "Les champions se souviennent mal de leur enfance et pensent avoir commencé plus tôt qu'en réalité"], juste: 1,
    explication: "Pour savoir si commencer tôt suffit, il faudrait regarder tous ceux qui ont commencé tôt, et pas seulement ceux qui ont réussi." }
];

// ===================== Fabriquer un résultat =====================
const MESURES_TISANE = [["sommeil", "la qualité du sommeil"], ["stress", "le niveau de stress"], ["humeur", "l'humeur"]];
// Un participant : sexe tiré au hasard, et trois mesures sans aucun effet de la tisane (loi normale centrée réduite)
const participantTisane = () => ({ femme: Math.random() < 0.5, sommeil: gauss(), stress: gauss(), humeur: gauss() });

// Analyse avec les choix du chercheur : mesure, sous-groupe, retrait des valeurs extrêmes (au-delà de 2 écarts-types)
function analyseTisane(donnees, choix) {
  const garder = p => choix.groupe === "tous" || (choix.groupe === "femmes") === p.femme;
  let a = donnees.tisane.filter(garder).map(p => p[choix.mesure]);
  let b = donnees.temoin.filter(garder).map(p => p[choix.mesure]);
  if (choix.extremes) { a = a.filter(x => Math.abs(x) <= 2); b = b.filter(x => Math.abs(x) <= 2); }
  if (a.length < 3 || b.length < 3) return null;
  return testT(a, b);
}

// Part des études « significatives » quand un chercheur essaie toutes ces options sur des données sans effet :
// 3 mesures × 3 sous-groupes × avec ou sans valeurs extrêmes, puis, faute de résultat, 10 participants de plus par groupe
function simulerChercheurs(n = 1000) {
  let significatives = 0;
  for (let k = 0; k < n; k++) {
    const d = { tisane: Array.from({ length: 20 }, participantTisane), temoin: Array.from({ length: 20 }, participantTisane) };
    const essayer = () => MESURES_TISANE.some(([m]) => ["tous", "femmes", "hommes"].some(g => [false, true].some(e => {
      const r = analyseTisane(d, { mesure: m, groupe: g, extremes: e });
      return r && r.p < 0.05;
    })));
    let trouve = essayer();
    if (!trouve) {
      for (let j = 0; j < 10; j++) { d.tisane.push(participantTisane()); d.temoin.push(participantTisane()); }
      trouve = essayer();
    }
    if (trouve) significatives++;
  }
  return significatives / n;
}

// ===================== La cécité au choix =====================
const AFFIRMATIONS_CECITE = [
  "Le petit-déjeuner est le repas le plus important de la journée.",
  "Un livre papier vaut mieux qu'un livre numérique.",
  "Les vacances à la montagne valent mieux que les vacances à la mer.",
  "Le café est meilleur que le thé.",
  "Il vaut mieux se lever tôt, même le week-end.",
  "Un film en version originale vaut mieux qu'un film doublé.",
  "Il vaut mieux vivre en ville qu'à la campagne.",
  "Avoir un animal de compagnie rend plus heureux.",
  "Il faut ranger sa maison tous les jours.",
  "Les jeux de société sont plus amusants en famille qu'entre amis.",
  "Il vaut mieux voyager en train qu'en avion quand c'est possible.",
  "La musique est plus agréable en concert qu'enregistrée."
];

// Échelle d'accord de 1 à 9, en boutons sur une ligne
function echelleNeuf(surChoix) {
  const bloc = el("div", "echelle-sept echelle-neuf");
  const rangee = el("div", "echelle-sept-boutons");
  let premier = true;
  const boutons = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => {
    const b = el("button", "choix", String(n));
    b.setAttribute("aria-label", n + " sur 9");
    // Comme echelleSept : un avis reste modifiable jusqu'à « Suivant »
    b.addEventListener("click", () => { marquerChoix(boutons, b); surChoix(n, premier); premier = false; });
    rangee.appendChild(b);
    return b;
  });
  const bornes = el("div", "echelle-sept-bornes");
  bornes.append(el("span", null, "Pas du tout d'accord"), el("span", null, "Tout à fait d'accord"));
  bloc.append(rangee, bornes);
  return bloc;
}
const sensAccord = n => n <= 3 ? "plutôt pas d'accord" : n >= 7 ? "plutôt d'accord" : "partagé";

// ===================== Ateliers =====================

EXPERIENCES.push(
  // ---------------------------------------------------------------
  {
    id: "wald",
    section: "raisonner",
    picto: "avion",
    couleur: "#44546a",
    duree: "3 min",
    titre: "Les avions de Wald",
    resume: "Les avions qui reviennent de mission sont criblés d'impacts. Où renforcer le blindage ? Puis quatre autres situations où l'on ne voit que les survivants.",
    lancer(zone) {
      const etapes = [{ wald: true }, ...melanger(SURVIVANTS).map(s => melangerOptions(s))];
      derouler(zone, etapes, (e, zone, fini) => {
        let q = e;   // la question posée : celle de Wald, ou une situation de SURVIVANTS (options déjà mélangées)
        if (e.wald) {
          zone.appendChild(el("p", "cas", "Pendant la Seconde Guerre mondiale, on relève les impacts de balles sur les bombardiers qui rentrent de mission. Ils sont nombreux sur les ailes et le fuselage, rares sur les moteurs et le poste de pilotage. Où faut-il renforcer le blindage ?"));
          const schema = SCHEMAS["biais:survivant"]();
          const figure = el("figure", "figure-piege");
          figure.appendChild(schema.svg);
          figure.appendChild(el("figcaption", null, "Schéma illustratif : les impacts relevés sur les avions revenus."));
          zone.appendChild(figure);
          q = melangerOptions({ options: ["Sur les ailes et le fuselage, là où les impacts sont nombreux", "Sur les moteurs et le poste de pilotage, là où les impacts sont rares", "Partout de la même façon"], juste: 1,
            explication: "Les avions observés sont ceux qui sont revenus. S'ils portent peu d'impacts sur les moteurs, c'est que les avions touchés là ne sont pas revenus : c'est là qu'il faut blinder. Les impacts visibles montrent au contraire les endroits où un avion peut être touché et rentrer quand même." });
        } else zone.appendChild(el("p", "cas", e.texte));
        zone.appendChild(el("p", "consigne", e.wald ? "Votre choix" : "Quelle remarque montre le mieux le défaut de ce raisonnement ?"));
        const boutons = q.options.map((t, k) => {
          const b = boutonChoix(t, k);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[q.juste].classList.add("juste");
            if (k !== q.juste) b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.append(el("p", "verdict " + (k === q.juste ? "juste" : "faux"), k === q.juste ? T("Juste.") : T("Réponse : {0}.", minuscule1(T(q.options[q.juste])))), paragraphe(q.explication));
            zone.appendChild(retour);
            fini(k === q.juste, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        afficherScore(zone, "wald", resultats.filter(Boolean).length, resultats.length);
        ajouterExplication(zone, "Ce qu'on ne voit pas", [
          "Le biais du survivant consiste à tirer des conclusions des seuls cas qui ont franchi un filtre (les avions revenus, les entreprises qui ont réussi, les immeubles encore debout), en oubliant ceux que le filtre a éliminés.",
          "L'histoire des avions est attribuée au statisticien Abraham Wald, qui travaillait pour l'armée américaine. L'idée est fondée, mais l'anecdote a été enjolivée : ses mémorandums ne font aucune recommandation de blindage, et aucun croquis d'avion de sa main n'est connu (Feature Column de l'American Mathematical Society, 2016)."
        ], [["#biais/survivant", "Biais du survivant"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "wald").lancer(zone));
      }, "Situation", { id: "wald" });
    }
  },
  // ---------------------------------------------------------------
  {
    id: "fabriquer",
    section: "raisonner",
    picto: "graphique",
    couleur: "#b8741a",
    duree: "5 min",
    titre: "Fabriquer un résultat",
    resume: "Une tisane sans aucun effet, quarante participants. Changez de mesure, de sous-groupe, retirez des valeurs, ajoutez des participants… jusqu'à obtenir un résultat « significatif ».",
    lancer(zone) {
      zone.replaceChildren();
      const donnees = { tisane: Array.from({ length: 20 }, participantTisane), temoin: Array.from({ length: 20 }, participantTisane) };
      const choix = { mesure: "sommeil", groupe: "tous", extremes: false };
      let ajouts = 0, analyses = 0;
      const essais = new Set();
      zone.appendChild(paragraphe("Vous êtes chercheur. Vingt participants ont bu une tisane, vingt autres de l'eau chaude. Les données sont simulées : la tisane n'a aucun effet, sur rien. Votre but, pourtant : un résultat « significatif », c'est-à-dire p < 0,05. La valeur p répond à la question : si la tisane ne faisait rien, quelle serait la probabilité de voir, par hasard, un écart au moins aussi grand entre les deux groupes ? Plus elle est petite, moins le hasard explique bien l'écart."));
      const controles = el("div", "controles-tisane");
      const resultat = el("div", "resultat-tisane");
      resultat.setAttribute("aria-live", "polite");
      zone.append(controles, resultat);
      const puces = (titre, valeurs, cle) => {
        const bloc = el("div");
        bloc.appendChild(el("p", "consigne", titre));
        const rangee = el("div", "puces puces-theme");
        valeurs.forEach(([v, libelle]) => {
          const b = el("button", "puce" + (choix[cle] === v ? " active" : ""), libelle);
          b.setAttribute("aria-pressed", String(choix[cle] === v));
          b.addEventListener("click", () => { choix[cle] = v; dessiner(); });
          rangee.appendChild(b);
        });
        bloc.appendChild(rangee);
        return bloc;
      };
      const dessiner = () => {
        controles.replaceChildren();
        controles.append(puces("Mesure", MESURES_TISANE.map(([m, l]) => [m, T(l).replace(/^(la|le|l')\s?/, "")]), "mesure"),
          puces("Participants", [["tous", "Tous"], ["femmes", "Femmes seulement"], ["hommes", "Hommes seulement"]], "groupe"),
          puces("Valeurs extrêmes (au-delà de 2 écarts-types)", [[false, "Gardées"], [true, "Retirées"]], "extremes"));
        const ajouter = el("button", "bouton secondaire", T("Ajouter 10 participants par groupe") + (ajouts ? " " + T("({0} par groupe)", 20 + 10 * ajouts) : ""));
        ajouter.disabled = ajouts >= 2;
        ajouter.addEventListener("click", () => {
          ajouts++;
          for (let j = 0; j < 10; j++) { donnees.tisane.push(participantTisane()); donnees.temoin.push(participantTisane()); }
          dessiner();
        });
        controles.appendChild(ajouter);
        const r = analyseTisane(donnees, choix);
        const cle = JSON.stringify(choix) + ajouts;
        if (!essais.has(cle)) { essais.add(cle); analyses++; }
        resultat.replaceChildren();
        if (!r) { resultat.appendChild(paragraphe("Trop peu de participants dans ce sous-groupe.")); return; }
        const sig = r.p < 0.05;
        resultat.append(el("p", "grand-score p-valeur" + (sig ? " significatif" : ""), "p = " + fr(Number(r.p.toFixed(3)))),
          paragraphe(T("Différence entre les groupes, sur {0} : {1} écart-type.", T(MESURES_TISANE.find(([m]) => m === choix.mesure)[1]), signe(Number(r.ecart.toFixed(2)))) + " " + pluriel(analyses, "analyse essayée", "analyses essayées") + "."));
        if (sig) resultat.appendChild(el("p", "verdict juste", "« Significatif ! » La tisane semble agir… sur des données où elle n'a aucun effet."));
        const conclure = el("button", "bouton large", sig ? "Publier ce résultat" : "Abandonner et voir le bilan");
        conclure.dataset.valider = "1";
        conclure.addEventListener("click", () => bilan(sig));
        resultat.appendChild(conclure);
      };
      const bilan = publie => {
        noterPartie("fabriquer", publie ? 1 : 0, 1);
        zone.replaceChildren();
        zone.appendChild(el("p", "consigne", "Bilan"));
        zone.appendChild(paragraphe(publie
          ? T("Vous avez obtenu un résultat « significatif » en {0}, sans fraude : seulement des choix d'analyse, chacun défendable isolément.", pluriel(analyses, "analyse"))
          : T("Vous n'avez pas obtenu de résultat significatif en {0}. Un chercheur obstiné y serait souvent parvenu.", pluriel(analyses, "analyse"))));
        const part = simulerChercheurs(1000);
        zone.appendChild(el("p", "grand-score", Math.round(100 * part) + PC));
        zone.appendChild(paragraphe(T("Sur 1 000 études simulées à l'instant, toutes sur une tisane sans effet, un chercheur qui essaie les trois mesures, les trois sous-groupes, avec ou sans valeurs extrêmes, puis ajoute dix participants par groupe faute de résultat, obtient p < 0,05 dans {0} % des cas. Avec une seule analyse fixée d'avance, ce serait 5 %.", Math.round(100 * part))));
        // Réplication (inventaire de la méthode scientifique, 7 décembre 2026) : la même analyse, fixée cette fois, sur de
        // nouveaux participants. Sans effet réel, le résultat ne revient qu'une fois sur vingt
        if (publie) {
          const replique = el("button", "bouton secondaire", "Répliquer : même analyse, nouveaux participants");
          const sortie = el("div");
          sortie.setAttribute("aria-live", "polite");
          replique.addEventListener("click", () => {
            const n = 20 + 10 * ajouts;
            const r2 = analyseTisane({ tisane: Array.from({ length: n }, participantTisane), temoin: Array.from({ length: n }, participantTisane) }, choix);
            replique.disabled = true;
            if (!r2) { sortie.appendChild(paragraphe("Trop peu de participants dans ce sous-groupe.")); return; }
            sortie.append(el("p", "grand-score p-valeur" + (r2.p < 0.05 ? " significatif" : ""), "p = " + fr(Number(r2.p.toFixed(3)))),
              paragraphe(r2.p < 0.05 ? "Encore « significatif », par pur hasard : sans effet réel, cela arrive une fois sur vingt. Une deuxième réplication le dirait."
                : "Le résultat disparaît : avec une analyse fixée d'avance et de nouvelles données, la tisane ne fait plus rien. C'est pourquoi un résultat ne vaut que s'il se réplique."));
          });
          zone.append(replique, sortie);
        }
        ajouterExplication(zone, "Les degrés de liberté du chercheur", [
          "Simmons, Nelson et Simonsohn (2011) ont montré qu'en combinant quelques libertés d'analyse de ce genre, on obtient un faux positif dans 61 % des cas. Ils ont ainsi « démontré » qu'écouter une chanson des Beatles rajeunissait les auditeurs.",
          "Les remèdes : déclarer à l'avance la mesure, l'échantillon et l'analyse (préenregistrement), publier toutes les analyses essayées, et se méfier d'un résultat isolé, surtout s'il est surprenant.",
          "Le biais de publication aggrave le problème : si vingt laboratoires testent la même tisane et que seul celui qui obtient « p < 0,05 » publie, la littérature ne contient que ce faux positif. Les dix-neuf résultats nuls restent dans les tiroirs, et l'effet paraît établi."
        ], [["#sophismes/cherry-picking", "Cueillette de cerises"], ["#sophismes/tireur-elite", "Sophisme du tireur d'élite"], ["#biais/taille-echantillon", "Taille de l'échantillon"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "fabriquer").lancer(zone), "Nouvelles données");
      };
      dessiner();
    }
  },
  // ---------------------------------------------------------------
  {
    id: "foule",
    section: "confiance",
    picto: "intervalle",
    couleur: "#2f6db5",
    duree: "4 min",
    titre: "La foule intérieure",
    resume: "Estimez six quantités. Puis supposez que votre première estimation soit fausse, et faites-en une seconde. La moyenne des deux est-elle plus juste ?",
    lancer(zone) {
      const questions = tirerNouveaux("foule", ETALONNAGE.filter(q => !estAnnee(q)), 6);
      const premieres = [];
      zone.replaceChildren();
      // Tour 1 : premières estimations, puis tour 2 : estimations « dialectiques »
      const etapes = [...questions.map(q => ({ q, tour: 1 })), ...questions.map(q => ({ q, tour: 2 }))];
      derouler(zone, etapes, (e, zone, fini) => {
        const q = e.q;
        zone.append(el("p", "consigne", "Votre estimation :"), el("p", "cas", T(q.q) + (q.unite ? " " + T("(en {0})", T(q.unite)) : "")));
        if (e.tour === 2) {
          const p1 = premieres[questions.indexOf(q)];
          zone.appendChild(paragraphe(T("Votre première estimation : {0}. Supposez qu'elle soit fausse. Pourquoi le serait-elle ? Était-elle plutôt trop haute ou trop basse ? Faites une seconde estimation, différente, à partir de cette nouvelle hypothèse.", fr(p1)), "consigne-longue"));
        }
        const ligne = el("div", "ligne");
        const champ = el("input", "champ");
        champ.inputMode = "decimal";
        champ.setAttribute("aria-label", e.tour === 1 ? "Votre estimation" : "Votre seconde estimation");
        const ok = el("button", "bouton", "Valider");
        ok.dataset.valider = "1";
        ligne.append(champ, ok);
        zone.appendChild(ligne);
        ok.addEventListener("click", () => {
          const v = lireNombre(champ.value);
          if (isNaN(v) || v <= 0) { champ.focus(); return; }
          champ.disabled = true;
          ok.remove();
          if (e.tour === 1) premieres.push(v); else e.seconde = v;
          const retour = el("div", "retour-quiz");
          retour.appendChild(paragraphe(e.tour === 1 ? "Noté. La réponse viendra au second tour." : "Noté.", "source"));
          zone.appendChild(retour);
          fini(e.tour === 2 ? { q, premiere: premieres[questions.indexOf(q)], seconde: v } : null, retour);
        });
      }, resultats => {
        const paires = resultats.filter(Boolean);
        // Erreur en ordres de grandeur ; la moyenne des deux estimations est leur moyenne géométrique
        const erreur = (v, q) => Math.abs(Math.log10(v / q.v));
        const lignes = paires.map(r => {
          const moyenne = Math.sqrt(r.premiere * r.seconde);
          return { ...r, moyenne, e1: erreur(r.premiere, r.q), e2: erreur(r.seconde, r.q), em: erreur(moyenne, r.q) };
        });
        // Une moyenne compte si elle bat la première ET tombe à moins d'un facteur 10 de la vérité : sans la seconde
        // condition, deux estimations absurdes (0,000000001 puis 0,000000002) donnaient 6 sur 6 (audit des motifs du
        // 16 décembre 2026, n° 1)
        const mieux = lignes.filter(l => l.em < l.e1 && l.em < 1).length;
        const moy = k => lignes.reduce((s, l) => s + l[k], 0) / lignes.length;
        afficherScore(zone, "foule", mieux, lignes.length);
        zone.appendChild(paragraphe(T("La moyenne de vos deux estimations a fait mieux que la première, et à moins d'un facteur 10 de la vérité, dans {0} cas sur {1}. Erreur moyenne, en ordres de grandeur (1 : un facteur 10 d'écart) : première estimation {2}, seconde {3}, moyenne des deux {4}.", mieux, lignes.length, fr(Number(moy("e1").toFixed(2))), fr(Number(moy("e2").toFixed(2))), fr(Number(moy("em").toFixed(2))))));
        const liste = el("ul", "liste-simple");
        lignes.forEach(l => liste.appendChild(el("li", null, T("{0} : {1} ; vous : {2} puis {3}, moyenne {4}", T(l.q.q), fr(l.q.v) + (l.q.unite ? " " + T(l.q.unite) : ""), fr(l.premiere), fr(l.seconde), fr(Number(l.moyenne.toPrecision(3)))))));
        zone.appendChild(liste);
        ajouterExplication(zone, "La foule intérieure", [
          "La moyenne de plusieurs estimations indépendantes est souvent plus juste que chacune, parce que leurs erreurs se compensent en partie. Une seule personne peut imiter cet effet : Herzog et Hertwig (2009) ont montré qu'une seconde estimation faite après avoir cherché pourquoi la première serait fausse, moyennée avec elle, est plus juste qu'une simple seconde estimation.",
          "Le gain existe, mais il reste modeste : sur 1,2 million d'estimations, van Dolder et van den Assem (2018) trouvent qu'il est bien inférieur à celui que procure l'avis d'une autre personne. Demander à quelqu'un d'autre reste le meilleur moyen."
        ], [["#biais/surprecision", "Excès de précision"], ["#biais/ancrage", "Effet d'ancrage"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "foule").lancer(zone));
      }, "Estimation");
    }
  },
  // ---------------------------------------------------------------
  {
    id: "cecite",
    section: "philosopher",
    picto: "pensee",
    couleur: "#8a3f8f",
    duree: "5 min",
    titre: "La cécité au choix",
    resume: "Donnez votre avis sur douze affirmations sans enjeu, puis expliquez quelques-unes de vos réponses. À ne faire qu'une fois : le principe se dévoile à la fin.",
    lancer(zone) {
      zone.replaceChildren();
      const dejaFait = lire("ceciteFaite", false);
      const reponses = [];
      const commencer = () => derouler(zone, AFFIRMATIONS_CECITE, (a, zone, fini) => {
        zone.appendChild(el("p", "cas", T("« {0} »", T(a))));
        zone.appendChild(echelleNeuf((n, premier) => {
          if (!premier) { reponses[reponses.length - 1] = n; return; }
          reponses.push(n); const r = el("div", "retour-quiz"); zone.appendChild(r); fini(n, r);
        }));
      }, () => justifier(), "Affirmation");
      if (dejaFait) {
        zone.appendChild(paragraphe("Vous avez déjà fait cette expérience : vous en connaissez le principe, qui ne peut plus vous surprendre. Vous pouvez la refaire, ou la proposer à quelqu'un d'autre.", "source"));
        const b = el("button", "bouton", "Recommencer quand même");
        b.addEventListener("click", commencer);
        zone.appendChild(b);
        return;
      }
      commencer();

      // Quatre réponses à justifier, dont deux inversées en secret (n devient 10 − n), prises parmi les réponses nettes
      // (un 5 inversé reste 5) : il y en a deux dès que deux réponses ne sont pas des 5. Les autres réponses montrées sont
      // nettes elles aussi, tant qu'il y en a, pour que rien ne distingue les inversées.
      function justifier() {
        const tous = AFFIRMATIONS_CECITE.map((a, k) => k);
        const nettes = melanger(tous.filter(k => reponses[k] !== 5));
        const inversees = new Set(nettes.slice(0, 2));
        const autres = [...nettes.slice(2), ...melanger(tous.filter(k => reponses[k] === 5))];
        const choisies = melanger([...inversees, ...autres.slice(0, 4 - inversees.size)]);
        const signalees = new Set();
        zone.replaceChildren();
        zone.appendChild(el("p", "consigne", "Vos réponses"));
        zone.appendChild(paragraphe("Voici quatre de vos réponses. Pour chacune, expliquez en une phrase pourquoi vous pensez cela."));
        choisies.forEach(k => {
          const affichee = inversees.has(k) ? 10 - reponses[k] : reponses[k];
          const bloc = el("div", "question-test");
          bloc.append(el("p", "cas", T("« {0} »", T(AFFIRMATIONS_CECITE[k]))), paragraphe(T("Votre réponse : {0} sur 9 ({1}).", affichee, T(sensAccord(affichee)))));
          const texte = el("textarea", "champ champ-texte");
          texte.rows = 2;
          texte.setAttribute("aria-label", "Pourquoi ?");
          texte.placeholder = "Pourquoi ?";
          const pasMoi = el("button", "lien-bouton", "Ce n'est pas ce que j'ai répondu");
          pasMoi.addEventListener("click", () => { signalees.add(k); pasMoi.textContent = "Signalé"; pasMoi.disabled = true; });
          bloc.append(texte, pasMoi);
          zone.appendChild(bloc);
        });
        const fin = el("button", "bouton large", "Terminer");
        fin.dataset.valider = "1";
        fin.addEventListener("click", () => reveler(choisies, inversees, signalees));
        zone.appendChild(fin);
      }

      function reveler(choisies, inversees, signalees) {
        ecrire("ceciteFaite", true);
        const reperees = [...inversees].filter(k => signalees.has(k)).length;
        // Chaque fausse alerte retire une inversion repérée : tout signaler donnait 2 sur 2 sans rien relire (audit des
        // motifs du 16 décembre 2026, n° 3)
        const fausses = [...signalees].filter(k => !inversees.has(k)).length, score = Math.max(0, reperees - fausses);
        // Que des 5 (ou un seul avis net) : rien ou presque à inverser ; la partie compte, sans note si rien n'a été testé
        if (inversees.size) noterPartie("cecite", score, inversees.size); else noterPartie("cecite");
        zone.replaceChildren();
        zone.appendChild(el("p", "consigne", "Révélation"));
        if (inversees.size) zone.appendChild(el("p", "grand-score", score + " / " + inversees.size));
        zone.appendChild(paragraphe(inversees.size === 2 ? T("Deux des quatre réponses affichées avaient été inversées : on vous montrait l'avis contraire du vôtre. Vous en avez signalé {0}.", reperees)
          : inversees.size === 1 ? T(reperees ? "Une des quatre réponses affichées avait été inversée : on vous montrait l'avis contraire du vôtre. Vous l'avez signalée." : "Une des quatre réponses affichées avait été inversée : on vous montrait l'avis contraire du vôtre. Vous ne l'avez pas signalée.")
          : T("Vous avez répondu 5 (ni d'accord ni pas d'accord) partout : une telle réponse, inversée, reste la même. Rien n'a donc pu être inversé, et l'expérience n'a rien testé : elle demande des avis nets.")));
        const liste = el("ul", "liste-simple");
        [...inversees].forEach(k => liste.appendChild(el("li", null, T("« {0} » : vous aviez répondu {1}, on vous a montré {2}.", T(AFFIRMATIONS_CECITE[k]), reponses[k], 10 - reponses[k]) + " " + T(signalees.has(k) ? "Repéré." : "Non repéré."))));
        zone.appendChild(liste);
        if (fausses && inversees.size) zone.appendChild(paragraphe(T(fausses === 1 ? "Vous avez aussi signalé une réponse affichée telle que vous l'aviez donnée : cette fausse alerte retire une inversion repérée du score." : "Vous avez aussi signalé {0} réponses affichées telles que vous les aviez données : chaque fausse alerte retire une inversion repérée du score.", fausses)));
        ajouterExplication(zone, "Défendre un choix qu'on n'a pas fait", [
          "Hall, Johansson et Strandberg (2012) ont fait remplir à 160 personnes un questionnaire d'opinions morales, puis leur ont montré certaines réponses inversées en secret. 69 % n'ont pas repéré au moins une des deux inversions, et 53 % ont défendu sans ambiguïté l'avis opposé au leur.",
          "Nous connaissons nos raisons moins bien que nous le croyons : face à une réponse qu'on nous attribue, nous construisons souvent une justification après coup. Ici, sur des sujets sans enjeu et avec un seul essai, le résultat ne mesure rien de précis : c'est une démonstration, pas un test.",
          "Cette expérience ne se fait qu'une fois : maintenant que vous en connaissez le principe, vous seriez sur vos gardes. Vous pouvez la proposer à quelqu'un d'autre."
        ], [["#biais/raisonnement-motive", "Raisonnement motivé"], ["#biais/perseverance", "Persévérance des croyances"]]);
      }
    }
  }
);

// Liens depuis les fiches
[["biais:survivant", "#tests/wald"], ["sophismes:cherry-picking", "#tests/fabriquer"], ["sophismes:tireur-elite", "#tests/fabriquer"], ["biais:taille-echantillon", "#tests/fabriquer"],
 ["biais:surprecision", "#tests/foule"], ["biais:raisonnement-motive", "#tests/cecite"]].forEach(([cle, adresse]) => {
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), adresse])];
});

// ===================== Bingo des sophismes =====================
// Grille de 16 sophismes tirée d'une graine : la même graine donne la même grille (adresse #bingo/<graine>),
// pour jouer à plusieurs pendant un débat télévisé ou un repas de famille. On coche ce qu'on entend.
// Graine demandée par l'adresse #bingo/<graine> (sinon, une nouvelle grille au hasard)
let grainePourBingo = null;

function grilleBingo(graine) {
  return melanger(SOPHISMES, generateur(graine)).slice(0, 16);
}

// Lignes, colonnes et diagonales de la grille 4 × 4 (aussi lues par la distinction « Bingo », progression.js)
const BINGO_LIGNES = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15], [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15], [0, 5, 10, 15], [3, 6, 9, 12]];

function afficherBingo(zone, graine) {
  graine = Number(graine) || Math.floor(Math.random() * 1e6);
  const fiches = grilleBingo(graine);
  const memo = lire("bingo", {});
  const cochees = new Set(memo.graine === graine ? memo.cochees : []);
  zone.replaceChildren();
  zone.appendChild(paragraphe("Pendant un débat, une émission ou un repas, cochez chaque sophisme que vous entendez. Une ligne, une colonne ou une diagonale complète : bingo. Avec la même adresse, chacun a la même grille."));
  const grille = el("div", "bingo-grille");
  grille.setAttribute("role", "group");
  grille.setAttribute("aria-label", "Grille de bingo des sophismes");
  const message = el("p", "verdict");
  message.setAttribute("aria-live", "polite");
  // Une grille où l'on a coché au moins une case compte comme une partie (ateliers essayés), une seule fois
  let notee = cochees.size > 0;
  const maj = () => {
    ecrire("bingo", { graine, cochees: [...cochees] });
    if (!notee && cochees.size) { notee = true; noterPartie("bingo"); }
    const bingo = BINGO_LIGNES.some(l => l.every(k => cochees.has(k)));
    message.textContent = bingo ? T("Bingo : une ligne complète.") : T("{0} sur 16.", pluriel(cochees.size, "case cochée", "cases cochées"));
  };
  fiches.forEach((f, k) => {
    const b = el("button", "bingo-case" + (cochees.has(k) ? " cochee" : ""), f.nom);
    b.setAttribute("aria-pressed", String(cochees.has(k)));
    b.addEventListener("click", () => {
      if (cochees.has(k)) cochees.delete(k); else cochees.add(k);
      b.classList.toggle("cochee", cochees.has(k));
      b.setAttribute("aria-pressed", String(cochees.has(k)));
      maj();
    });
    grille.appendChild(b);
  });
  zone.append(grille, message);
  maj();
  const adresse = location.origin + location.pathname + "#bingo/" + graine;
  zone.appendChild(paragraphe(T("Grille n° {0} : {1}", graine, adresse), "source bingo-adresse"));
  const actions = el("div", "actions");
  const nouvelle = el("button", "bouton secondaire", "Nouvelle grille");
  nouvelle.addEventListener("click", () => { location.hash = "bingo/" + Math.floor(Math.random() * 1e6); });
  const imprimer = el("button", "bouton secondaire", "Imprimer");
  imprimer.addEventListener("click", () => window.print());
  const partager = el("button", "bouton secondaire", "Partager cette grille");
  partager.addEventListener("click", async () => {
    try {
      if (navigator.share) { await navigator.share({ text: T("Bingo des sophismes : {0}", adresse) }); return; }
      await navigator.clipboard.writeText(adresse);
      annoncer("Adresse copiée.");
    } catch (e) { if (!e || e.name !== "AbortError") annoncer(adresse); }
  });
  actions.append(nouvelle, imprimer, partager);
  zone.appendChild(actions);
  const legende = el("details", "calcul-detail");
  legende.appendChild(el("summary", null, "Les seize sophismes de cette grille"));
  const ul = el("ul", "liste-simple");
  fiches.forEach(f => { const li = el("li"); li.append(lienVers("#sophismes/" + f.id, f.nom), texteNoeud(" : " + f.definition)); ul.appendChild(li); });
  legende.appendChild(ul);
  zone.appendChild(legende);
}

// ===================== Qui doit prouver ? =====================
// Situations fictives. reponse : 0 celui qui affirme ; 1 celui qui doute ; 2 les deux, chacun pour ce qu'il affirme ;
// 3 personne, c'est une question de goût. niveau (1 par défaut) : 2, il faut voir qu'un « doute » affirme le contraire,
// qu'un résultat établi est contesté, ou démêler un goût d'un fait ; chaque niveau mêle les quatre réponses.
const OPTIONS_PREUVE = ["Celui qui affirme", "Celui qui doute", "Les deux, chacun pour ce qu'il affirme", "Personne : c'est une affaire de goût"];
const QUI_PROUVE = [
  { texte: "Léo : « Ce bracelet magnétique soulage les douleurs articulaires. » Julie : « J'en doute. »", reponse: 0,
    explication: "C'est à Léo, qui affirme un effet, d'apporter des preuves. Julie n'a rien à démontrer en doutant." },
  { texte: "Nora : « Ce restaurant est le meilleur du quartier. » Paul : « Je préfère celui d'en face. »", reponse: 3,
    explication: "Il s'agit de goûts : aucun des deux n'a de preuve à fournir, même si chacun peut donner ses raisons." },
  { texte: "Marc : « Le nouveau logiciel fait gagner une heure par jour. » Inès : « Faux, il en fait perdre une. »", reponse: 2,
    explication: "Inès ne se contente pas de douter : elle affirme le contraire. Chacun doit appuyer sa propre affirmation." },
  { niveau: 2, texte: "Un vendeur : « Prouvez-moi que ce complément ne marche pas, et je vous rembourse. »", reponse: 0,
    explication: "Le vendeur renverse la charge de la preuve : c'est à lui, qui vante un effet, de le démontrer." },
  { texte: "Sami : « Il a plu toute la journée hier à Lyon. » Clara : « Je ne crois pas. »", reponse: 0,
    explication: "Sami affirme un fait vérifiable ; c'est à lui de le montrer, par exemple avec un relevé météo. Le doute de Clara n'affirme rien." },
  { texte: "Mathilde : « La Terre tourne autour du Soleil, comme l'établissent des siècles d'observations astronomiques. » Bob : « Je n'y crois pas, prouve-le. »", reponse: 1,
    explication: "Mathilde énonce un fait établi depuis des siècles, et dont les preuves sont accessibles à tous : elles ont déjà été apportées. Celui qui conteste un résultat aussi solide doit expliquer en quoi il serait faux." },
  { texte: "Emma : « Le bleu est la plus belle couleur. » Tom : « Pas du tout, c'est le vert. »", reponse: 3,
    explication: "Préférences esthétiques : il n'y a rien à prouver, seulement des goûts à échanger." },
  { texte: "Un élu : « Cette mesure a fait baisser les cambriolages de 30 %. » Un journaliste : « Sur quelles données ? »", reponse: 0,
    explication: "L'élu avance un chiffre et une cause : à lui de montrer les données et la méthode. La question du journaliste n'affirme rien." },
  { niveau: 2, texte: "Yasmine : « Ce médicament est efficace : il a passé un essai comparatif publié. » Karim : « Je pense que l'essai est truqué. »", reponse: 2,
    explication: "Chacun affirme quelque chose. Yasmine doit pouvoir montrer l'essai qu'elle cite. Karim ne se contente pas de douter : accuser de trucage est une affirmation, qu'il doit étayer à son tour." },
  { texte: "Ali : « Je pense que la réunion de demain va être annulée. » Rose : « Pourquoi ? »", reponse: 0,
    explication: "Une simple prévision, mais c'est quand même à Ali de dire sur quoi il s'appuie, s'il veut être cru." },
  { texte: "Une station météo relève −3 °C cette nuit-là, et Yanis en conclut qu'il a gelé. Léa : « Je n'y crois pas, prouve-le. »", reponse: 1,
    explication: "Yanis s'appuie sur une mesure que chacun peut consulter. Si Léa la conteste, c'est à elle de dire en quoi la mesure serait fausse." },
  { texte: "Chloé : « Ce film est trop long. » Hugo : « Moi, je n'ai pas vu le temps passer. »", reponse: 3,
    explication: "Chacun décrit ce qu'il a ressenti : il n'y a rien à prouver, seulement des impressions à partager." },
  { texte: "Un fabricant : « Notre lessive lave plus blanc que toutes les autres. » Une association de consommateurs : « Rien ne le montre. »", reponse: 0,
    explication: "Le fabricant affirme une supériorité mesurable : à lui de publier les essais comparatifs. L'association n'affirme rien en le relevant." },
  { texte: "Zoé : « Ce vieux pont supportera le passage des camions. » Malik : « Non, il s'effondrera. »", reponse: 2,
    explication: "Malik ne doute pas seulement : il prédit l'effondrement. Chacun doit appuyer sa prédiction, par exemple sur un calcul de charge." },
  { niveau: 2, texte: "Inès : « Il existe une forme de vie sur d'autres planètes. » Bruno : « On ne peut pas l'affirmer aujourd'hui. »", reponse: 0,
    explication: "Inès affirme une existence ; Bruno constate seulement qu'elle n'est pas démontrée. Ne pas croire n'est pas affirmer le contraire." },
  { niveau: 2, texte: "Hélène : « Le café de ce matin était meilleur que celui d'hier. » Karim : « Je les ai trouvés pareils. »", reponse: 3,
    explication: "Deux impressions de goût : aucune preuve à fournir, même si chacun peut dire ce qu'il a remarqué." },
  { niveau: 2, texte: "Le procureur : « L'accusé était sur les lieux du vol. » L'avocat de la défense : « Rien ne le prouve. »", reponse: 0,
    explication: "C'est à l'accusation d'établir les faits : la défense n'a pas à prouver l'innocence de son client." },
  { niveau: 2, texte: "Le garagiste montre à Léon son pneu crevé, avec le clou planté dedans. Léon : « Je ne crois pas que ce soit ce clou. Prouvez-le. »", reponse: 1,
    explication: "Le garagiste a déjà montré sa preuve. Pour la refuser, Léon doit dire pourquoi elle ne vaudrait rien, ou proposer une autre cause." },
  { niveau: 2, texte: "Paul : « Ce médicament a été autorisé après des essais publiés. » Max : « Ces essais sont truqués. »", reponse: 2,
    explication: "Paul peut montrer l'autorisation et les essais. Max ne se contente pas de douter : accuser de trucage est une affirmation, qu'il doit appuyer à son tour." },
  { texte: "Rose : « La vanille est meilleure que le chocolat. » Jules : « Prouve-le ! »", reponse: 3,
    explication: "Une préférence ne se prouve pas : exiger une preuve n'a pas de sens ici." },
  // Ajouts du 22 novembre 2026 (lot 2), contre-vérifiés par l'agent verificateur-sources
  { niveau: 2, texte: "Sarah partage une vidéo : « Voici les inondations d'hier dans notre ville. » Adam : « Cette vidéo a été tournée il y a cinq ans, dans un autre pays. »", reponse: 2,
    explication: "Chacun affirme une date et un lieu précis. Sarah doit pouvoir dire d'où vient la vidéo ; Adam, montrer l'original plus ancien." },
  { niveau: 2, texte: "Hugo : « Il n'y a aucun poisson dans cet étang. » Lou : « Qu'en sais-tu ? »", reponse: 0,
    explication: "Affirmer une absence, c'est affirmer quelque chose : c'est à Hugo de dire sur quoi il s'appuie, une pêche, un inventaire. Lou ne fait que poser une question." },
  { niveau: 2, texte: "Un institut de géophysique annonce un séisme de magnitude 6, enregistré par des dizaines de stations dont les relevés sont publics. Un internaute : « Je n'y crois pas, prouvez-le. »", reponse: 1,
    explication: "Les preuves sont déjà là, publiques et concordantes. Pour les rejeter, l'internaute doit dire en quoi tous ces relevés seraient faux." },
  // Avalanches d'affirmations (loi de Brandolini, décision du 7 décembre 2026) : la charge de la preuve ne passe pas à
  // celui qui doute parce qu'on lui en lance beaucoup. Situations fictives
  { niveau: 2, texte: "Dans un débat, un invité enchaîne douze affirmations sur les éoliennes en deux minutes, puis lance à l'ingénieure en face : « Vous ne pouvez en réfuter aucune, donc j'ai raison. »", reponse: 0,
    explication: "C'est à l'invité d'appuyer chacune de ses douze affirmations. Les réfuter toutes prendrait bien plus de temps qu'il n'en a fallu pour les lancer : c'est la loi de Brandolini. La riposte utile : demander la source de l'affirmation la plus importante, plutôt que courir après les douze." },
  { niveau: 2, texte: "Un service météorologique publie un siècle de relevés de température, concordants et consultables par tous. En une heure, un blogueur publie quinze objections et écrit : « Tant qu'on ne m'a pas répondu point par point, rien n'est prouvé. »", reponse: 1,
    explication: "Les relevés sont publics et concordants : en les contestant, le blogueur affirme qu'ils sont faux, et c'est à lui de dire pourquoi. Exiger une réponse à chaque objection renverse la charge de la preuve : les écrire lui a pris une heure, y répondre prendrait des semaines (loi de Brandolini)." },
  { niveau: 2, texte: "Un adversaire d'Inès publie dix affirmations. Inès publie dix messages pour les démentir, chacun en affirmant le contraire. Le lendemain, l'adversaire en publie trente nouvelles.", reponse: 2,
    explication: "En démentant, Inès affirme à son tour : chacun doit appuyer ce qu'il avance. Mais démentir point par point est une course perdue d'avance (loi de Brandolini) : Inès gagnerait à rappeler que c'est à l'adversaire d'appuyer ses affirmations, et à n'en traiter qu'une, la plus importante, jusqu'au bout." },
];

// ===================== Niveau 3 : quelle preuve pèse le plus ? =====================
// Deux éléments de preuve fictifs sur une même question (tests/propositions-niveaux-preuve.md, contre-vérifié le
// 10 décembre 2026). reponse : 0 la preuve A ; 1 la preuve B ; 2 elles se valent ; 3 aucune ne permet de conclure.
// La hiérarchie n'est pas appliquée mécaniquement : un essai mal fait, une autre population, une méta-analyse d'études
// biaisées ou un critère intermédiaire la corrigent, sinon « l'essai gagne toujours » répondrait sans réfléchir.
// Principes des explications :
//   - hiérarchie pour juger l'effet d'un traitement : OCEBM 2011 Levels of Evidence, ligne « Does this intervention
//     help? » (revue systématique d'essais randomisés ; essai randomisé ; cohorte non randomisée ; séries de cas,
//     cas-témoins ; raisonnement sur le mécanisme), vérifié via Spahn et al. (2019), Critical Care 23 : 98, tableau 2,
//     qui cite OCEBM Levels of Evidence Working Group (2011), et via le document introductif traduit (Howick et al.) ;
//   - correction selon la qualité (risque de biais, incohérence, preuve indirecte, imprécision, biais de publication ;
//     hausse notamment pour un effet très grand ou une relation dose-effet) : Balshem et al. (2011), J Clin Epidemiol
//     64 : 401-406, et GRADE Handbook, tableaux 5.2 et 5.3 (Guyatt et al. 2008, BMJ 336 : 924, non lu en entier) ;
//   - une revue systématique ne vaut que ses études (« a lens through which evidence is viewed ») : Murad et al. (2016),
//     Evidence-Based Medicine 21 : 125-127 ;
//   - sans groupe de comparaison, des témoignages ne mesurent pas un effet : Evans, Thornton, Chalmers, Glasziou,
//     Testing Treatments, « What are fair tests of treatments? ».
const OPTIONS_POIDS = ["La preuve A", "La preuve B", "Elles se valent", "Aucune ne permet de conclure"];
const CONSIGNE_POIDS = "Choisissez « Aucune ne permet de conclure » quand aucune des deux ne suffit à trancher, même si l'une est moins faible que l'autre.";
const PREUVES = [
  { id: "tisane", sujet: "Une tisane guérit-elle le rhume plus vite ?", reponse: 1,
    a: "Cent vingt clients disent avoir guéri en trois jours.",
    b: "Un essai tire au sort 400 malades : tisane ou boisson au même goût, sans que personne sache laquelle. Guérison aussi rapide.",
    explication: "Sans comparaison, cent vingt témoignages ne disent pas ce qui serait arrivé sans tisane : un rhume guérit souvent seul en quelques jours. L'essai à l'aveugle compare deux groupes semblables." },
  { id: "migraine", sujet: "Ce médicament prévient-il la migraine ?", reponse: 1,
    a: "Un essai tiré au sort, 30 patients, arrêté tôt, sans aveugle : il montre un effet.",
    b: "Trois grands essais tirés au sort, en double aveugle, 6 000 patients en tout : aucun effet.",
    explication: "Les deux sont des essais tirés au sort. Mais le premier est petit, ouvert et arrêté tôt : trois défauts qui gonflent les effets. Les trois grands essais en double aveugle pèsent bien plus." },
  { id: "engrais", sujet: "Cet engrais donne-t-il plus de tomates ?", reponse: 1,
    a: "En laboratoire, il double la croissance de cellules de tomate cultivées en boîte.",
    b: "Dans vingt jardins tirés au sort, les plants traités ne donnent pas plus de tomates.",
    explication: "La cellule en boîte n'est pas la plante au jardin : c'est une preuve indirecte. L'essai dans les jardins mesure directement ce qu'on veut savoir, la récolte." },
  { id: "regime", sujet: "Ce régime protège-t-il le cœur ?", reponse: 1,
    a: "Une méta-analyse de douze petites études sans groupe témoin, financées par le fabricant.",
    b: "Un grand essai tiré au sort, indépendant, qui suit les participants cinq ans.",
    explication: "Additionner douze études sans groupe témoin ne retire pas leur défaut : une méta-analyse ne vaut que ce que valent les études qu'elle réunit. L'essai tiré au sort pèse plus." },
  { id: "vaccin", sujet: "Ce vaccin protège-t-il les enfants ?", reponse: 0,
    a: "Une méta-analyse de dix essais tirés au sort, en double aveugle, 12 000 enfants en tout, aux résultats concordants.",
    b: "Un essai tiré au sort, en double aveugle, sur 800 enfants.",
    explication: "Ici, les études réunies sont bonnes et concordent : leur synthèse pèse plus qu'un seul essai du même type." },
  { id: "tabac", sujet: "Fumer augmente-t-il le risque de cancer du poumon ?", reponse: 0,
    a: "De grandes études de cohorte suivent des centaines de milliers de personnes : risque bien plus élevé chez les fumeurs, d'autant plus qu'ils fument.",
    b: "Un médecin dit n'avoir jamais remarqué de lien chez ses patients.",
    explication: "On ne tire pas au sort des fumeurs. Mais un effet très grand, qui croît avec la dose, relève la confiance qu'on accorde à des études d'observation. L'impression d'un praticien, sans comparaison ni comptage, ne pèse presque rien." },
  { id: "somnifere", sujet: "Ce somnifère aide-t-il les personnes âgées à dormir ?", reponse: 3,
    a: "Un essai tiré au sort, une seule nuit, sur des étudiants de 20 ans en bonne santé qui dorment bien.",
    b: "Une étude de cohorte, 30 000 personnes de plus de 75 ans : ceux qui prennent le somnifère, souvent plus malades, ne dorment qu'un peu mieux.",
    explication: "L'essai porte sur d'autres personnes, dans d'autres conditions, une seule nuit : il dit peu de la personne âgée qui en prend chaque soir. La cohorte porte sur la bonne population, mais sans tirage au sort : ceux qui prennent le somnifère diffèrent des autres, et l'effet est trop modeste pour écarter cette différence. Ni l'une ni l'autre ne tranche." },
  { id: "meditation", sujet: "Cette application de méditation réduit-elle le stress ?", reponse: 2,
    a: "Un essai tiré au sort, 500 salariés, application ou liste d'attente : stress un peu plus bas.",
    b: "Un essai tiré au sort, 480 salariés, même protocole, dans une autre ville : même résultat.",
    explication: "Deux essais de même plan et de même taille, qui concordent : aucun ne pèse plus que l'autre. Ensemble, ils pèsent plus que chacun ; tous deux comparent toutefois à une liste d'attente, sans aveugle, ce qui tend à gonfler l'effet." },
  { id: "creme", sujet: "Cette crème atténue-t-elle les rides ?", reponse: 3,
    a: "Des photos avant et après de dix clientes.",
    b: "Un sondage : 90 % des acheteuses sont satisfaites.",
    explication: "Des photos choisies et la satisfaction des acheteuses ne mesurent pas l'effet de la crème : aucune comparaison avec des personnes qui ne l'ont pas utilisée." },
  { id: "tension", sujet: "Ce médicament contre l'hypertension évite-t-il des accidents ?", reponse: 1,
    a: "Un essai tiré au sort montre qu'il baisse la tension de 10 mmHg.",
    b: "Un essai tiré au sort, de même taille, montre qu'il réduit les accidents vasculaires cérébraux.",
    explication: "La tension est un critère intermédiaire ; ce qu'on veut éviter, ce sont les accidents. Le second essai mesure directement ce qui compte." },
  { id: "complement", sujet: "Ce complément améliore-t-il la mémoire ?", reponse: 0,
    a: "Un essai tiré au sort, en double aveugle, 1 200 personnes, enregistré à l'avance : aucun effet.",
    b: "Un professeur réputé explique pourquoi le complément devrait agir sur les neurones.",
    explication: "Un mécanisme plausible n'est pas une preuve d'effet : le raisonnement sur le mécanisme est le dernier niveau de preuve, et la réputation de celui qui l'expose n'y change rien." },
  { id: "lecture", sujet: "Cette nouvelle méthode de lecture fait-elle mieux que l'habituelle ?", reponse: 0,
    a: "Une étude tire au sort quarante classes : nouvelle méthode ou méthode habituelle.",
    b: "Une étude compare deux écoles qui ont choisi chacune leur méthode.",
    explication: "Sans tirage au sort, les écoles qui choisissent la nouvelle méthode peuvent différer de bien d'autres façons. Le tirage au sort rend les deux groupes comparables." },
  { id: "antidouleur", sujet: "Cet antidouleur soulage-t-il mieux qu'un placebo ?", reponse: 3,
    a: "Une revue systématique de vingt essais, dont les résultats divergent fortement sans explication.",
    b: "Un seul petit essai, ouvert, sans groupe placebo.",
    explication: "La revue pèse un peu plus que l'essai, mais ses résultats divergent sans explication ; l'essai, ouvert et sans placebo, ne compare rien de sûr. Aucune ne permet de conclure." },
  // Audit de cohérence du 16 décembre 2026 : l'explication disait que la cohorte « ne suffit pas » à établir l'effet,
  // ce qui, selon CONSIGNE_POIDS, appelait « Aucune ne permet de conclure » ; elle dit désormais pourquoi elle tranche
  { id: "ecrans", sujet: "Les écrans le soir réduisent-ils le sommeil des adolescents ?", reponse: 0,
    a: "Une grande cohorte suivie trois ans, qui tient compte des horaires et du milieu familial.",
    b: "Une enquête d'un jour auprès de 200 adolescents volontaires.",
    explication: "Même sans tirage au sort, une cohorte suivie dans le temps, qui tient compte des principaux facteurs, pèse plus qu'une photographie d'un jour sur des volontaires. Elle permet une conclusion provisoire, à confirmer par d'autres études : assez pour trancher, pas pour clore la question." }
];

// ===================== La pyramide du désaccord =====================
// D'après l'essai de Paul Graham, « How to Disagree » (2008) : sept façons de répondre, de la moins à la plus utile.
const NIVEAUX_GRAHAM = ["Insulte", "Attaque personnelle", "Réponse au ton", "Contradiction", "Contre-argument", "Réfutation", "Réfutation du point central"];
// Ce que fait chaque étage (d'après Graham), et ce qui sépare deux étages voisins : c'est le critère à vérifier quand
// on hésite entre eux. Chaque affirmation contient un point central et un point secondaire, pour que la réfutation
// (d'un point cité) et la réfutation du point central visent des cibles différentes.
const DEFINITIONS_GRAHAM = [
  "Injurier la personne, sans rien dire de son idée.",
  "Mettre en cause qui parle (ses intérêts, sa compétence, sa vie) au lieu de ce qu'il dit.",
  "Critiquer la façon dont c'est dit, pas ce qui est dit.",
  "Affirmer le contraire, sans raison ni preuve.",
  "Donner une raison ou une preuve contre la position, souvent sur un autre point que ceux qu'elle avance.",
  "Citer ce que l'autre a dit et montrer en quoi c'est faux.",
  "Montrer que l'affirmation dont dépend toute la conclusion est fausse ou douteuse, et que la conclusion tombe avec elle."
];
const FRONTIERES_GRAHAM = [
  "L'insulte ne contient rien ; l'attaque personnelle avance au moins un trait de la personne comme raison de rejeter son avis.",
  "L'attaque personnelle vise qui parle ; la réponse au ton, comment il parle.",
  "La réponse au ton ne dit rien de l'idée ; la contradiction prend au moins position sur elle.",
  "La contradiction affirme le contraire sans raison ; le contre-argument en donne une.",
  "Le contre-argument apporte une autre raison ; la réfutation reprend ce que l'autre a dit et montre que c'est faux.",
  "La réfutation montre qu'un point est faux ; la réfutation du point central vise celui dont dépend la conclusion, et montre qu'elle tombe avec lui."
];
// Audit des motifs du 16 décembre 2026 (n° 6) : ranger les répliques par longueur donnait le bon étage 10 fois sur 14 ;
// les longueurs ne suivent plus les étages, et l'insulte n'est plus la plus courte
const PYRAMIDES = [
  { affirmation: "Clara : « La ville devrait remplacer le parking de la place du marché par un jardin. Les commerces n'y perdraient rien : la plupart des clients du marché viennent à pied, d'après le comptage de l'an dernier. En plus, un jardin coûterait moins cher à entretenir qu'un parking. »",
    repliques: [
      ["Vous êtes ridicule, Clara, franchement ridicule, et vous le savez très bien.", 0],
      ["Vous dites ça parce que vous n'avez pas de voiture.", 1],
      ["Votre ton donneur de leçons, dès qu'on parle de la place du marché, est franchement insupportable.", 2],
      ["Non, je ne suis pas d'accord du tout : les commerces y perdraient, j'en suis certain.", 3],
      ["Les livreurs doivent pouvoir se garer près du marché.", 4],
      ["Vous dites qu'un jardin « coûterait moins cher à entretenir » : selon le budget de la ville, les espaces verts coûtent deux fois plus au mètre carré que les parkings.", 5],
      ["Tout repose sur un comptage fait un mardi matin : sans comptage un samedi, jour d'affluence, rien ne dit que les commerces n'y perdraient pas.", 6]
    ] },
  { affirmation: "Hugo : « Le collège devrait commencer les cours à 9 heures au lieu de 8 heures : les adolescents dorment trop peu, et le sommeil compte pour apprendre. Le lycée voisin l'a fait l'an dernier sans aucune difficulté. »",
    repliques: [
      ["Pauvre naïf, franchement : quelle proposition ridicule et puérile.", 0],
      ["Facile à dire pour quelqu'un qui n'a jamais eu à se lever tôt.", 1],
      ["Votre ton péremptoire ne me plaît pas.", 2],
      ["Je ne suis pas d'accord : commencer à 9 heures serait une mauvaise idée, voilà tout.", 3],
      ["Beaucoup de parents commencent le travail à 8 h 30 et ne pourraient plus déposer leurs enfants.", 4],
      ["Vous dites que le lycée voisin l'a fait « sans aucune difficulté » : il a pourtant dû réorganiser tous ses transports scolaires, d'après le compte rendu de son conseil d'administration.", 5],
      ["Tout suppose qu'un début à 9 heures fasse gagner du sommeil. Si les adolescents se couchent une heure plus tard, la mesure ne sert à rien.", 6]
    ] }
];

// ===================== Décision guidée =====================
// Les huit vérifications du guide (« Avant une décision importante »), en parcours, avec une date de bilan.
const VERIFICATIONS_DECISION = [
  ["Quels arguments contre votre choix avez-vous cherchés ?", "#biais/confirmation", "confirmation"],
  ["Que sait-on de la fréquence habituelle de ce genre de situation ?", "#biais/taux-de-base", "taux de base"],
  ["Quelle était votre estimation avant d'entendre le premier chiffre ?", "#biais/ancrage", "ancrage"],
  ["Continueriez-vous si vous n'aviez encore rien investi ?", "#biais/couts-irrecuperables", "coûts irrécupérables"],
  ["Reformulez les options autrement : votre préférence change-t-elle ?", "#biais/cadrage", "cadrage"],
  ["Combien de temps des projets comparables ont-ils pris ?", "#biais/planification", "planification"],
  ["Quels avis indépendants avez-vous recueillis avant toute discussion de groupe ?", "#biais/pensee-groupe", "pensée de groupe"],
  ["Qu'attendez-vous exactement de cette décision ? Notez-le pour pouvoir la juger plus tard.", "#biais/resultat", "biais du résultat"]
];

// Ateliers de cette seconde partie
EXPERIENCES.push(
  // ---------------------------------------------------------------
  {
    id: "bingo",
    section: "debattre",
    picto: "grille",
    couleur: "#c0601b",
    duree: "un débat",
    titre: "Bingo des sophismes",
    resume: "Une grille de seize sophismes à cocher pendant un débat ou un repas. Partagez l'adresse : chacun a la même grille. Elle s'imprime aussi.",
    lancer(zone) { afficherBingo(zone, grainePourBingo); grainePourBingo = null; }
  },
  // ---------------------------------------------------------------
  {
    id: "qui-prouve",
    section: "debattre",
    picto: "balance",
    couleur: "#3d6b4f",
    duree: "3 min",
    titre: "Qui doit prouver ?",
    resume: "Dans un désaccord, qui doit apporter des preuves : celui qui affirme, celui qui doute, les deux, ou personne ? Au niveau 3, quelle preuve pèse le plus. Dix situations.",
    lancer(zone) {
      // Niveaux 1 et 2 : qui doit prouver (QUI_PROUVE, les moins récemment vues d'abord) ; niveau 3 : quelle preuve
      // pèse le plus (PREUVES), sur une clé de « vus » à part
      // Chaque réponse revient deux ou trois fois par partie : « celui qui affirme » répondait à 38 % des situations, et
      // le choisir toujours rapportait plus que le hasard
      const plan = melanger([0, 1, 2, 3, 0, 1, 2, 3, ...melanger([0, 1, 2, 3]).slice(0, 2)]);
      deroulerNiveaux(zone, {
        id: "qui-prouve", n: 10, libelle: "Situation", relancer: () => EXPERIENCES.find(x => x.id === "qui-prouve").lancer(zone),
        tirer: (niveau, i) => niveau >= 3
          ? Object.assign({ poids: true }, tirerSelonNiveau("qui-prouve:3", PREUVES, 1, 3, x => x.id, () => 3)[0])
          : tirerSelonNiveau("qui-prouve", QUI_PROUVE.filter(q => q.reponse === plan[i % plan.length]), 1, niveau, q => q.texte)[0] || tirerSelonNiveau("qui-prouve", QUI_PROUVE, 1, niveau, q => q.texte)[0]
      }, (q, zone, fini) => {
        const options = q.poids ? OPTIONS_POIDS : OPTIONS_PREUVE;
        if (q.poids) {
          zone.appendChild(el("p", "consigne", q.sujet));
          const pa = el("p", "cas"), pb = el("p", "cas");
          pa.append(el("strong", null, T("Preuve A : ")), texteNoeud(q.a));
          pb.append(el("strong", null, T("Preuve B : ")), texteNoeud(q.b));
          zone.append(pa, pb, el("p", "consigne", "Quelle preuve pèse le plus ?"), el("p", "source", CONSIGNE_POIDS));
        } else zone.append(el("p", "cas", q.texte), el("p", "consigne", "Qui doit apporter des preuves ?"));
        const boutons = options.map((t, k) => {
          const b = boutonChoix(t, k);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[q.reponse].classList.add("juste");
            if (k !== q.reponse) b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.append(el("p", "verdict " + (k === q.reponse ? "juste" : "faux"), (k === q.reponse ? T("Juste : ") : T("Réponse : ")) + T(options[q.reponse]).toLowerCase() + "."), paragraphe(q.explication));
            zone.appendChild(retour);
            fini(k === q.reponse, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        afficherScore(zone, "qui-prouve", resultats.filter(Boolean).length, resultats.length);
        ajouterExplication(zone, "La charge de la preuve", [
          "C'est à celui qui affirme d'apporter des preuves, pas aux autres de démontrer qu'il a tort. Douter n'est pas affirmer le contraire : celui qui dit « je n'en sais rien » n'a rien à prouver.",
          "Mais contester un résultat solidement établi, c'est affirmer quelque chose à son tour : il faut alors dire pourquoi les preuves existantes seraient fausses. Et pour une affaire de goût, il n'y a rien à prouver, seulement des raisons à échanger.",
          "Face à une avalanche d'affirmations, ne courez pas après chacune : réfuter demande bien plus de temps que lancer (loi de Brandolini). Rappelez à qui revient la preuve, et examinez à fond l'affirmation la plus importante."
        ], [["#sophismes/ignorance", "Appel à l'ignorance"], ["#sophismes/brandolini", "Mitraillage d'arguments"], ["#biais/regression-moyenne", "Régression vers la moyenne"], ["#sophismes/generalisation-hative", "Généralisation hâtive"], ["#guide/philosophie", "Outils philosophiques"]], [
          "Toutes les preuves ne se valent pas. Pour juger un effet, une comparaison tirée au sort pèse plus qu'une observation, qui pèse plus que des témoignages ; mais un essai petit ou mal fait, une autre population ou des études discordantes font baisser ce classement. Une synthèse ne vaut que ce que valent les études qu'elle réunit."
        ]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "qui-prouve").lancer(zone));
      });
    }
  },
  // ---------------------------------------------------------------
  {
    id: "pyramide",
    section: "debattre",
    picto: "chronologie",
    couleur: "#5b5bb5",
    duree: "4 min",
    titre: "La pyramide du désaccord",
    resume: "De l'insulte à la réfutation du point central : sept façons de répondre à un argument. Classez quatorze répliques.",
    lancer(zone) {
      const etapes = melanger(PYRAMIDES).flatMap(p => melanger(p.repliques).map(([texte, niveau]) => ({ affirmation: p.affirmation, texte, niveau })));
      derouler(zone, etapes, (r, zone, fini) => {
        zone.appendChild(paragraphe(r.affirmation, "source"));
        zone.appendChild(el("p", "cas", T("Réponse : « {0} »", T(r.texte))));
        zone.appendChild(el("p", "consigne", "À quel étage de la pyramide est cette réponse ?"));
        const boutons = NIVEAUX_GRAHAM.map((t, k) => {
          const b = boutonChoix(t, k);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[r.niveau].classList.add("juste");
            if (k !== r.niveau) b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict " + (k === r.niveau ? "juste" : "faux"), (k === r.niveau ? T("Juste : ") : T("Réponse : ")) + T(NIVEAUX_GRAHAM[r.niveau]).toLowerCase() + "."));
            retour.appendChild(paragraphe(DEFINITIONS_GRAHAM[r.niveau]));
            // Erreur d'un étage : le critère qui sépare les deux ; plus loin, ce que fait l'étage choisi
            if (Math.abs(k - r.niveau) === 1) retour.appendChild(paragraphe(FRONTIERES_GRAHAM[Math.min(k, r.niveau)]));
            else if (k !== r.niveau) retour.appendChild(paragraphe(T("Votre choix, « {0} » : {1}", T(NIVEAUX_GRAHAM[k]), T(DEFINITIONS_GRAHAM[k])), "source"));
            zone.appendChild(retour);
            fini(k === r.niveau, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        afficherScore(zone, "pyramide", resultats.filter(Boolean).length, resultats.length);
        ajouterExplication(zone, "Monter dans la pyramide", [
          "Paul Graham propose, dans un essai de 2008 (« How to Disagree »), de classer les réponses à un désaccord : l'insulte, l'attaque personnelle, la réponse au ton, la simple contradiction, le contre-argument, la réfutation (citer ce que l'autre a dit et montrer en quoi c'est faux), enfin la réfutation du point central. C'est un essai, pas une étude, mais la grille aide à repérer les réponses qui esquivent le fond.",
          "Une réponse vive peut être une bonne réfutation, et une réponse polie, une esquive : c'est le contenu qui compte, pas le ton."
        ], [["#sophismes/ad-hominem", "Attaque personnelle"], ["#sophismes/hareng-rouge", "Diversion"], ["#guide/debattre", "Débattre honnêtement"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "pyramide").lancer(zone));
      }, "Réponse", { id: "pyramide" });
    }
  },
  // ---------------------------------------------------------------
  {
    id: "decision",
    section: "confiance",
    picto: "calendrier",
    couleur: "#0e7c86",
    duree: "10 min",
    titre: "Décision guidée",
    resume: "Une décision importante à prendre ? Huit questions pour l'examiner, ce que vous en attendez, et une date pour en faire le bilan.",
    lancer(zone) {
      const decisions = () => lire("decisions", []);
      const auj = aujourdHui();
      const dateDe = jour => new Date(jour * 86400000).toLocaleDateString(LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
      const relancer = () => EXPERIENCES.find(x => x.id === "decision").lancer(zone);
      zone.replaceChildren();
      // Bilans arrivés à échéance : on sépare la qualité de la décision de celle du résultat
      decisions().filter(d => !d.bilanFait && d.bilan <= auj).forEach(d => {
        const bloc = el("div", "prevision a-resoudre");
        bloc.append(el("p", "consigne", "Bilan à faire"), el("p", "cas", d.texte), paragraphe(T("Ce que vous attendiez : « {0} »", d.reponses[7] || T("non noté")), "source"));
        const issue = el("textarea", "champ champ-texte");
        issue.rows = 2; issue.maxLength = 1000; issue.placeholder = "Qu'est-il arrivé ?"; issue.setAttribute("aria-label", "Qu'est-il arrivé ?");
        bloc.appendChild(issue);
        bloc.appendChild(el("p", "consigne", "Avec ce que vous saviez alors, la décision était-elle bonne, quel que soit le résultat ?"));
        const actions = el("div", "actions");
        [["bonne", "Bonne décision"], ["mauvaise", "Mauvaise décision"], ["incertain", "Je ne sais pas"]].forEach(([v, t]) => {
          const b = el("button", "bouton secondaire", t);
          b.addEventListener("click", () => {
            const l = decisions();
            const x = l.find(y => y.id === d.id);
            Object.assign(x, { bilanFait: auj, issue: issue.value.trim(), jugement: v });
            ecrire("decisions", l);
            noterPartie("decision");
            relancer();
          });
          actions.appendChild(b);
        });
        bloc.appendChild(actions);
        zone.appendChild(bloc);
      });

      zone.appendChild(el("p", "consigne", "Nouvelle décision"));
      const texte = el("textarea", "champ champ-texte");
      texte.rows = 2;
      texte.maxLength = 300;   // les décisions sont gardées dans le navigateur : textes bornés
      texte.placeholder = "La décision à prendre";
      texte.setAttribute("aria-label", "La décision à prendre");
      const commencer = el("button", "bouton large", "Examiner cette décision");
      commencer.dataset.valider = "1";
      zone.append(texte, commencer);
      commencer.addEventListener("click", () => {
        if (!texte.value.trim()) { texte.focus(); return; }
        const sujet = texte.value.trim();
        const reponses = [];
        derouler(zone, VERIFICATIONS_DECISION, ([question, lien, nom], zone, fini) => {
          zone.appendChild(el("p", "consigne", sujet));
          zone.appendChild(el("p", "cas", question));
          const champ = el("textarea", "champ champ-texte");
          champ.rows = 3;
          champ.maxLength = 1000;
          champ.setAttribute("aria-label", question);
          const ok = el("button", "bouton", "Noter");
          ok.dataset.valider = "1";
          zone.append(champ, ok, paragraphe("", "source"));
          zone.lastChild.appendChild(lienVers(lien, T("En savoir plus : {0}", T(nom))));
          ok.addEventListener("click", () => {
            reponses.push(champ.value.trim());
            champ.disabled = true;
            ok.remove();
            const r = el("div", "retour-quiz");
            zone.appendChild(r);
            fini(true, r);
          });
        }, () => {
          zone.appendChild(el("p", "consigne", "Date du bilan"));
          zone.appendChild(paragraphe("Choisissez une date où vous pourrez juger la décision : le bilan vous attendra ici, et vous pourrez l'ajouter à votre agenda."));
          const date = el("input", "champ");
          date.type = "date";
          date.setAttribute("aria-label", "Date du bilan");
          date.value = new Date((auj + 90) * 86400000).toISOString().slice(0, 10);
          // Bornes : Safari remplit l'année chiffre à chiffre (0002, 0020…), une saisie interrompue donnerait un bilan en l'an 2
          const iso = j => new Date(j * 86400000).toISOString().slice(0, 10);
          date.min = iso(auj + 1);
          date.max = iso(auj + 3650);
          const enregistrer = el("button", "bouton large", "Enregistrer");
          enregistrer.dataset.valider = "1";
          zone.append(date, enregistrer);
          enregistrer.addEventListener("click", () => {
            const jour = Math.round(Date.parse(date.value + "T00:00:00Z") / 86400000);
            if (isNaN(jour) || jour <= auj || jour > auj + 3650) { enregistrer.textContent = T("Date entre demain et dans dix ans"); date.focus(); return; }
            const l = decisions();
            l.push({ id: Date.now().toString(36), texte: sujet, creee: auj, bilan: jour, reponses });
            ecrire("decisions", l.slice(-50));
            // Compte comme essayé dès l'enregistrement : le bilan, lui aussi noté, peut attendre des mois
            noterPartie("decision");
            zone.replaceChildren();
            zone.appendChild(el("p", "verdict juste", T("Décision enregistrée. Bilan prévu le {0}.", dateDe(jour))));
            const agenda = el("button", "bouton secondaire", "Ajouter le bilan à mon agenda");
            agenda.addEventListener("click", () => fichierAgenda("bilan-decision.ics", [{ jour, titre: T("Bilan de décision : {0}", sujet), description: T("Faites le bilan sur {0}", URL_SITE + "#tests/decision"), url: URL_SITE + "#tests/decision" }]));
            zone.appendChild(agenda);
            ajouterExplication(zone, "Juger la décision, pas seulement le résultat", [
              "Une bonne décision peut mal tourner, et une mauvaise réussir par chance. Noter avant ce que l'on sait et ce que l'on attend permet, au bilan, de juger la décision avec les informations qu'on avait, sans le biais rétrospectif ni le biais du résultat."
            ], [["#biais/resultat", "Biais du résultat"], ["#biais/retrospectif", "Biais rétrospectif"], ["#guide/decision", "Avant une décision importante"]]);
            boutonRejouer(zone, relancer, "Retour à mes décisions");
          });
        }, "Question");
      });

      // Décisions déjà examinées
      const passees = decisions();
      if (passees.length) {
        zone.appendChild(el("p", "consigne", "Vos décisions"));
        const ul = el("ul", "liste-simple");
        passees.slice().reverse().forEach(d => ul.appendChild(el("li", null, d.texte + " — " + (d.bilanFait ? T("bilan fait : {0}", T(({ bonne: "bonne décision", mauvaise: "mauvaise décision", incertain: "jugement incertain" })[d.jugement])) : T("bilan le {0}", dateDe(d.bilan))))));
        zone.appendChild(ul);
      }
    }
  }
);

[["sophismes:ignorance", "#tests/qui-prouve"], ["sophismes:ad-hominem", "#tests/pyramide"], ["sophismes:hareng-rouge", "#tests/pyramide"],
 ["biais:resultat", "#tests/decision"], ["biais:confirmation", "#tests/decision"]].forEach(([cle, adresse]) => {
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), adresse])];
});

// ===================== Comprenez-vous vraiment ? =====================
// Protocole de Rozenblit et Keil (2002) : noter sa compréhension de 1 à 7, l'expliquer pas à pas, noter
// à nouveau, répondre à une question qui demande le mécanisme, noter une dernière fois.
// Mécanismes vérifiés sur Wikipédia (articles « Fermeture à glissière », « Réfrigérateur », « Chasse d'eau »,
// « Serrure à goupilles », « Bicyclette »).
const MECANISMES = [
  { objet: "une fermeture éclair",
    question: "Que fait le curseur quand on le fait glisser vers le haut ?",
    options: ["Ses deux gorges rapprochent les dents des deux bandes, décalées, qui s'emboîtent alors",
      "Il presse les dents des deux bandes l'une contre l'autre, et elles tiennent ensuite par simple frottement",
      "Il accroche chaque dent à un petit œillet placé juste en face, sur la bande opposée",
      "Il tord légèrement chaque dent au passage, et elle se bloque ensuite contre sa voisine"],
    explication: "Deux bandes de tissu portent des dents, décalées d'une bande à l'autre. Le curseur a deux gorges qui se rejoignent : en montant, il guide les dents des deux bandes l'une vers l'autre et les engrène ; en descendant, il les sépare.",
    source: "Wikipédia, « Fermeture à glissière »." },
  { objet: "un réfrigérateur",
    question: "D'où vient le froid à l'intérieur ?",
    options: ["Un fluide s'y évapore en prenant de la chaleur, puis la rejette à l'arrière en se condensant",
      "Le moteur fabrique de l'air froid, qu'un ventilateur souffle ensuite en continu à l'intérieur",
      "Un gaz très froid, chargé une fois pour toutes en usine, se réchauffe lentement au fil des années",
      "Les parois isolantes absorbent la chaleur des aliments et l'évacuent peu à peu vers l'extérieur"],
    explication: "Le réfrigérateur ne fabrique pas de froid : il déplace de la chaleur. Un fluide frigorigène s'évapore dans l'appareil en prenant de la chaleur ; le compresseur le comprime, ce qui l'échauffe ; il se condense dans la grille ou les tuyaux de l'arrière, où il cède cette chaleur à la pièce, puis revient s'évaporer.",
    source: "Wikipédia, « Réfrigérateur »." },
  { objet: "une chasse d'eau",
    question: "Qu'est-ce qui arrête le remplissage du réservoir ?",
    options: ["Le flotteur, qui remonte avec le niveau de l'eau et referme le robinet d'arrivée",
      "Une minuterie intégrée au robinet, réglée en usine sur la contenance exacte du réservoir",
      "La pression de l'eau accumulée, qui finit par repousser l'eau du tuyau d'arrivée",
      "L'obturateur, qui en retombant au fond du réservoir coupe aussi l'arrivée d'eau"],
    explication: "Le levier soulève l'obturateur du fond du réservoir : l'eau descend dans la cuvette en quelques secondes et l'obturateur se repose. Le flotteur, descendu avec le niveau, a ouvert le robinet d'arrivée ; en remontant avec l'eau, il le referme. Un tube de trop-plein évacue l'eau si le flotteur ferme mal.",
    source: "Wikipédia, « Chasse d'eau »." },
  { objet: "une serrure à clé plate (serrure à goupilles)",
    question: "Pourquoi le cylindre ne tourne-t-il qu'avec la bonne clé ?",
    options: ["Des goupilles à ressort le bloquent ; seule la bonne clé les aligne toutes au bord du cylindre",
      "La clé contient un petit code magnétique que la serrure lit avant de libérer le cylindre",
      "Les crans de la clé s'emboîtent dans des encoches du cylindre et l'entraînent, comme un engrenage",
      "La clé pousse directement le pêne, à condition d'avoir exactement la bonne longueur et la bonne épaisseur"],
    explication: "Des paires de goupilles, poussées par des ressorts, traversent à la fois le cylindre et le corps de la serrure, et l'empêchent de tourner. Chaque cran de la clé soulève une paire à une hauteur précise : avec la bonne clé, toutes les séparations s'alignent sur la limite du cylindre, qui peut alors tourner. Un cran trop court ou trop long laisse une goupille en travers.",
    source: "Wikipédia, « Serrure à goupilles »." },
  { objet: "un vélo",
    question: "Que relie la chaîne ?",
    options: ["Le plateau du pédalier au pignon de la roue arrière",
      "Le pédalier aux deux roues, pour répartir l'effort",
      "La roue avant à la roue arrière, pour qu'elles tournent ensemble",
      "Le pédalier à la roue avant, qui entraîne tout le vélo"],
    explication: "Les pédales font tourner le plateau du pédalier ; la chaîne transmet ce mouvement au pignon de la roue arrière, seule motrice. La roue avant, libre, sert à diriger : une chaîne qui la relierait empêcherait de tourner le guidon.",
    source: "Wikipédia, « Bicyclette »." }
];

EXPERIENCES.push(
  {
    id: "comprendre",
    section: "confiance",
    picto: "pensee",
    couleur: "#2f6db5",
    duree: "8 min",
    titre: "Comprenez-vous vraiment ?",
    resume: "Notez votre compréhension de cinq objets du quotidien, puis expliquez-en trois pas à pas et répondez à une question sur chacun. Votre note change-t-elle ?",
    lancer(zone) {
      const notes = {};
      const expliques = melanger(MECANISMES.map((m, k) => k)).slice(0, 3);
      const echelle = surChoix => echelleSept("Je n'en ai qu'une idée vague", "Je pourrais l'expliquer en détail", surChoix);
      // Étapes : cinq premières notes, puis, pour chacun des trois objets, explication et question diagnostique
      const etapes = [...MECANISMES.map((m, k) => ({ k, type: "note" })),
        ...expliques.flatMap(k => [{ k, type: "expliquer" }, { k, type: "diagnostic" }])];
      derouler(zone, etapes, (e, zone, fini) => {
        const m = MECANISMES[e.k];
        const n = notes[e.k] || (notes[e.k] = []);
        if (e.type === "note") {
          zone.appendChild(el("p", "cas", T("Comment comprenez-vous le fonctionnement d'{0} ?", T(m.objet))));
          zone.appendChild(echelle((v, premier) => { if (premier) { n.push(v); fini(null, zone); } else n[n.length - 1] = v; }));
          return;
        }
        if (e.type === "expliquer") {
          zone.appendChild(el("p", "cas", T("Expliquez, étape par étape, comment fonctionne {0}.", T(m.objet))));
          zone.appendChild(paragraphe("Écrivez comme pour quelqu'un qui n'en a jamais vu : chaque pièce, et ce qu'elle fait. Personne d'autre ne lira votre texte.", "consigne-longue"));
          const texte = el("textarea", "champ champ-texte");
          texte.rows = 5;
          texte.setAttribute("aria-label", "Votre explication");
          const ok = el("button", "bouton", "J'ai fini");
          ok.dataset.valider = "1";
          zone.append(texte, ok);
          ok.addEventListener("click", () => {
            texte.disabled = true;
            ok.remove();
            zone.appendChild(paragraphe("Après avoir écrit votre explication, comment jugez-vous maintenant votre compréhension ?"));
            zone.appendChild(echelle((v, premier) => { if (premier) { n.push(v); fini(null, zone); } else n[n.length - 1] = v; }));
          });
          return;
        }
        // Question diagnostique, puis l'explication de référence et une dernière note
        zone.appendChild(el("p", "cas", T("{0} : {1}", majuscule1(T(m.objet)), T(m.question))));
        const ordre = melanger([0, 1, 2, 3]);
        const boutons = ordre.map((o, i) => {
          const b = boutonChoix(m.options[o], i);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[ordre.indexOf(0)].classList.add("juste");
            if (o !== 0) b.classList.add("faux");
            e.juste = o === 0;
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict " + (e.juste ? "juste" : "faux"), e.juste ? "Juste." : "Pas tout à fait."));
            retour.appendChild(paragraphe(m.explication));
            retour.appendChild(paragraphe(m.source, "source"));
            retour.appendChild(paragraphe("Et maintenant, comment jugez-vous votre compréhension de départ ?"));
            retour.appendChild(echelle((v, premier) => { if (premier) { n.push(v); fini({ k: e.k, juste: e.juste }, retour); } else n[n.length - 1] = v; }));
            zone.appendChild(retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        const diag = resultats.filter(Boolean);
        const justes = diag.filter(r => r.juste).length;
        const baisses = expliques.filter(k => notes[k][2] < notes[k][0]).length;
        afficherScore(zone, "comprendre", justes, diag.length, T("{0} / {1} aux questions", justes, diag.length));
        const liste = el("ul", "liste-simple");
        expliques.forEach(k => liste.appendChild(el("li", null, T("{0} : {1} sur 7", majuscule1(T(MECANISMES[k].objet)), notes[k].join(" → ")))));
        zone.appendChild(paragraphe("Vos notes, avant d'expliquer, après l'explication, puis après la question :"));
        zone.appendChild(liste);
        zone.appendChild(paragraphe(baisses === 0 ? T("Votre note n'a baissé pour aucun des trois objets : votre première estimation était peut-être déjà prudente.") : T("Votre note a baissé pour {0}. Une baisse est le résultat le plus fréquent.", T(baisses === 3 ? "les trois objets" : baisses === 2 ? "deux des trois objets" : "un des trois objets"))));
        ajouterExplication(zone, "L'illusion de profondeur explicative", [
          "Rozenblit et Keil (2002) ont fait noter à des étudiants leur compréhension d'objets courants (fermeture éclair, chasse d'eau, serrure à cylindre…), puis la leur ont fait expliquer pas à pas et répondre à une question précise. Leurs notes ont baissé après l'explication, puis encore après la question : nous confondons la familiarité avec un objet et la compréhension de son mécanisme. Cette illusion est plus forte pour les mécanismes que pour les faits (une capitale) ou les procédures (une recette)."
        ], [["#biais/dunning-kruger", "Effet Dunning-Kruger"], ["#biais/surprecision", "Excès de précision"]], [
          "Lawson (2006) a demandé de compléter le dessin d'un vélo : beaucoup de participants ont commis des erreurs graves, comme faire passer la chaîne autour de la roue avant aussi bien que de la roue arrière.",
          "Fernbach et ses collègues (2013) ont trouvé qu'expliquer le détail d'une politique publique rendait les avis moins tranchés. Mais Crawford et Ruscio (2021), en trois réplications préenregistrées, n'ont pas retrouvé cet effet sur la modération des opinions : la baisse de la compréhension ressentie, elle, reste bien établie."
        ]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "comprendre").lancer(zone));
      }, "Étape");
    }
  }
);

[["biais:dunning-kruger", "#tests/comprendre"], ["biais:surprecision", "#tests/comprendre"]].forEach(([cle, adresse]) => {
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), adresse])];
});

// ===================== Démonter un argument =====================
// Arguments fictifs. Chaque phrase a un rôle ; « appui » est l'indice de la phrase qu'elle soutient
// (raison), conteste (objection) ou défend (réponse) ; null pour la conclusion et le hors-sujet.
const ROLES_ARGUMENT = ["Conclusion", "Raison", "Objection", "Réponse à une objection", "Hors sujet"];
// Confusions entre deux rôles proches (clé : « rôle attendu-rôle choisi ») : le critère qui les sépare
const CONFUSIONS_ROLES = {
  "0-1": "C'est la conclusion : les autres phrases la soutiennent, et elle ne soutient rien d'autre.",
  "1-0": "Elle est peut-être elle-même appuyée par une autre phrase, mais ce n'est pas la conclusion du texte : elle sert à en soutenir une autre.",
  "1-3": "Une réponse à une objection défend la conclusion contre une critique formulée juste avant. Celle-ci apporte un appui direct, sans répondre à aucune critique.",
  "3-1": "Elle soutient bien la conclusion, mais indirectement : elle n'apporte pas de raison nouvelle, elle neutralise une objection.",
  "2-3": "Elle critique la conclusion ; une réponse, au contraire, défendrait la conclusion contre une critique.",
  "3-2": "Elle commence parfois par « mais » ou « pourtant », mais elle ne critique pas la conclusion : elle répond à la critique.",
  "1-4": "Retirez-la : la conclusion perd un appui. Une phrase hors sujet, elle, peut disparaître sans rien changer.",
  "4-1": "Elle peut être vraie et parler du même sujet, mais la retirer ne change rien à l'argument : elle ne soutient pas la conclusion."
};
// Audit des motifs du 16 décembre 2026 (n° 11) : le hors-sujet était la phrase la plus courte dans trois textes sur
// quatre ; il ne l'est plus que dans un
const ARGUMENTS_A_DEMONTER = [
  { titre: "La rue du Marché",
    phrases: [
      { t: "La rue du Marché date du XVIIIe siècle.", role: 4, appui: null },
      { t: "La commune devrait la rendre piétonne.", role: 0, appui: null },
      { t: "Le bruit et la pollution des voitures y gênent les riverains chaque jour.", role: 1, appui: 1 },
      { t: "Dans les rues voisines rendues piétonnes, les commerçants disent avoir gagné des clients.", role: 1, appui: 1 },
      { t: "On objectera que les livraisons deviendraient impossibles.", role: 2, appui: 1 },
      { t: "Pourtant, des créneaux de livraison tôt le matin suffisent dans les rues voisines.", role: 3, appui: 4 }
    ] },
  { titre: "Les entraînements du soir",
    phrases: [
      { t: "Le club de natation devrait avancer ses entraînements du soir de 20 heures à 18 heures.", role: 0, appui: null },
      { t: "À 20 heures, beaucoup de jeunes nageurs arrivent fatigués et se couchent tard.", role: 1, appui: 0 },
      { t: "De plus, le bassin est libre dès 18 heures depuis que l'aquagym a changé d'horaire.", role: 1, appui: 0 },
      { t: "Certes, des parents qui travaillent jusqu'à 18 heures ne pourront plus accompagner leurs enfants.", role: 2, appui: 0 },
      { t: "Mais un covoiturage entre familles, déjà proposé par plusieurs parents, réglerait la plupart des cas.", role: 3, appui: 3 },
      { t: "Le club fêtera ses quarante ans l'an prochain, avec une grande soirée prévue dans la salle des fêtes.", role: 4, appui: null }
    ] },
  { titre: "La bibliothèque le dimanche",
    phrases: [
      { t: "Près d'un inscrit sur trois travaille du lundi au samedi, d'après le registre de la bibliothèque.", role: 1, appui: 1 },
      { t: "Pour beaucoup d'inscrits, le dimanche est donc le seul jour où venir.", role: 1, appui: 2 },
      { t: "C'est pourquoi la bibliothèque doit rester ouverte le dimanche.", role: 0, appui: null },
      { t: "Ouvrir le dimanche coûte cher en heures majorées, répondra-t-on.", role: 2, appui: 2 },
      { t: "Fermer le lundi matin, où presque personne ne vient, compenserait ce coût.", role: 3, appui: 3 },
      { t: "La bibliothèque a été repeinte au printemps, et ses rayonnages de bandes dessinées ont été entièrement réorganisés.", role: 4, appui: null }
    ] },
  { titre: "Les téléphones en classe",
    phrases: [
      { t: "Les notifications interrompent l'attention, même quand on n'y répond pas.", role: 1, appui: 2 },
      { t: "Les téléphones ont beaucoup changé en vingt ans.", role: 4, appui: null },
      { t: "Le collège devrait donc demander aux élèves de déposer leur téléphone à l'entrée des salles.", role: 0, appui: null },
      { t: "Mais, disent certains, les élèves en ont besoin pour prévenir leurs parents.", role: 2, appui: 2 },
      { t: "Ils le récupèrent à chaque pause, et le secrétariat peut joindre les familles en cas d'urgence.", role: 3, appui: 3 }
    ] }
];

// L'arbre de l'argument : la conclusion en haut, sous chaque phrase ce qui la soutient ou la conteste
function arbreArgument(arg) {
  const branche = k => {
    const p = arg.phrases[k];
    const li = el("li", "role-" + p.role);
    li.append(el("span", "arbre-role", ROLES_ARGUMENT[p.role]), texteNoeud(" " + p.t));
    const enfants = arg.phrases.map((q, j) => j).filter(j => arg.phrases[j].appui === k);
    if (enfants.length) {
      const ul = el("ul");
      enfants.forEach(j => ul.appendChild(branche(j)));
      li.appendChild(ul);
    }
    return li;
  };
  const bloc = el("div", "arbre-argument");
  const racine = el("ul");
  racine.appendChild(branche(arg.phrases.findIndex(p => p.role === 0)));
  bloc.appendChild(racine);
  const hors = arg.phrases.filter(p => p.role === 4);
  if (hors.length) bloc.appendChild(paragraphe(T("Hors de l'arbre : {0} Ces phrases ne soutiennent ni ne contestent rien.", hors.map(p => T("« {0} »", T(p.t))).join(" ")), "source"));
  return bloc;
}

EXPERIENCES.push(
  {
    id: "demonter",
    section: "debattre",
    picto: "arbre",
    couleur: "#a2502a",
    duree: "4 min",
    titre: "Démonter un argument",
    resume: "Un court texte fictif, phrase par phrase : conclusion, raison, objection, réponse ou hors sujet ? Puis l'arbre de l'argument apparaît.",
    lancer(zone) {
      const arg = tirerNouveaux("demonter", ARGUMENTS_A_DEMONTER, 1)[0];
      derouler(zone, arg.phrases.map((p, k) => k), (k, zone, fini) => {
        const p = arg.phrases[k];
        zone.appendChild(el("p", "consigne", T("« {0} » (texte fictif)", T(arg.titre))));
        // Le texte entier, la phrase à classer mise en évidence
        const texte = el("p", "texte-argument");
        arg.phrases.forEach((q, j) => {
          texte.appendChild(el(j === k ? "mark" : "span", null, q.t));
          if (j < arg.phrases.length - 1) texte.appendChild(texteNoeud(" "));
        });
        zone.appendChild(texte);
        zone.appendChild(el("p", "consigne", "Quel est le rôle de la phrase surlignée ?"));
        const boutons = ROLES_ARGUMENT.map((t, r) => {
          const b = boutonChoix(t, r);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[p.role].classList.add("juste");
            if (r !== p.role) b.classList.add("faux");
            const cible = p.appui === null ? "" : " " + T("« {0} »", T(arg.phrases[p.appui].t));
            const detail = [
              T("C'est la conclusion que tout le texte veut établir."),
              T("Elle soutient :") + cible,
              T("Elle conteste :") + cible,
              T("Elle répond à l'objection :") + cible,
              T("Elle ne soutient ni ne conteste rien : la retirer ne change pas l'argument.")
            ][p.role];
            const retour = el("div", "retour-quiz");
            retour.append(el("p", "verdict " + (r === p.role ? "juste" : "faux"), (r === p.role ? T("Juste : ") : T("Réponse : ")) + T(ROLES_ARGUMENT[p.role]).toLowerCase() + "."), paragraphe(detail));
            if (r !== p.role && CONFUSIONS_ROLES[p.role + "-" + r]) retour.appendChild(paragraphe(CONFUSIONS_ROLES[p.role + "-" + r]));
            zone.appendChild(retour);
            fini(r === p.role, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        const justes = resultats.filter(Boolean).length;
        afficherScore(zone, "demonter", justes, resultats.length);
        zone.appendChild(el("p", "consigne", "L'arbre de l'argument"));
        zone.appendChild(arbreArgument(arg));
        ajouterExplication(zone, "Lire la structure avant de juger", [
          "Un argument se compose d'une conclusion et des raisons qui la soutiennent ; un bon texte examine aussi les objections et y répond. Les mots de liaison (« donc », « c'est pourquoi », « certes », « mais ») guident, mais l'ordre des phrases ne suit pas toujours la logique : la conclusion n'est pas forcément au début.",
          "Dessiner l'arbre permet de voir ce qui porte la conclusion. On peut alors vérifier chaque raison, repérer une objection restée sans réponse, et écarter ce qui ne fait que remplir le texte."
        ], [["#sophismes/hareng-rouge", "Hareng rouge"], ["#sophismes/homme-de-paille", "Homme de paille"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "demonter").lancer(zone), "Un autre argument");
      }, "Phrase", { id: "demonter" });
    }
  }
);

[["sophismes:hareng-rouge", "#tests/demonter"], ["sophismes:homme-de-paille", "#tests/demonter"]].forEach(([cle, adresse]) => {
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), adresse])];
});

// ===================== Lecture latérale =====================
// Sites, organismes et résultats de recherche entièrement fictifs. verdict : indice dans VERDICTS_SITE.
const VERDICTS_SITE = ["Fiable pour cette information", "Engagé : à croiser avec d'autres sources", "Peu fiable"];
const SITES_FICTIFS = [
  { nom: "Observatoire européen de la nutrition de l'enfant",
    affirmation: "« Aucune étude sérieuse ne montre que les boissons sucrées favorisent le surpoids des enfants. »",
    apropos: "Un logo sobre, une adresse en .org, un comité scientifique de douze membres présentés avec leurs titres, une rubrique « Nos publications » bien fournie et une charte d'indépendance en pied de page.",
    ailleurs: [
      "Un registre public des représentants d'intérêts : l'Observatoire y est financé à 90 % par une fédération de fabricants de boissons.",
      "Un article d'un quotidien national : son président a dirigé pendant dix ans le service marketing d'un fabricant de sodas.",
      "Une revue de synthèse universitaire sur le sujet, qui conclut au contraire à un lien entre boissons sucrées et surpoids."
    ],
    verdict: 2,
    explication: "Le site soigne toutes les apparences d'un organisme scientifique, mais il est financé par les fabricants concernés, sans le dire, et contredit les synthèses indépendantes. Rien de cela ne se voyait en restant sur le site.",
    voisin: "Pas seulement « engagé » : une source engagée affiche son orientation et ses financeurs. Celle-ci cache les siens, et son affirmation est contredite par les synthèses indépendantes." },
  { nom: "Le Courrier de la Vallée",
    affirmation: "« Le pont de la départementale sera fermé trois semaines à partir du 4 mars pour travaux. »",
    apropos: "Une mise en page datée, des publicités envahissantes, des photos de qualité inégale. La page « Qui sommes-nous » se limite à une adresse et un numéro de téléphone.",
    ailleurs: [
      "Une encyclopédie en ligne : quotidien régional fondé il y a plus de soixante-dix ans, avec une rédaction d'une trentaine de journalistes.",
      "Le site de la préfecture du département : l'arrêté de fermeture du pont, aux mêmes dates.",
      "Plusieurs médias régionaux qui citent régulièrement ses informations locales."
    ],
    verdict: 0,
    explication: "L'apparence du site est peu engageante, mais il s'agit d'un journal établi, et l'information est confirmée par la source officielle. La qualité de la mise en page ne dit rien de la fiabilité.",
    voisin: "Pas besoin de croiser davantage : c'est déjà fait. Le journal est établi, et l'arrêté de la préfecture confirme l'information mot pour mot."
  },
  { nom: "Santé Nature Vérité",
    affirmation: "« Une cure de vitamine C à haute dose guérit la grippe en quarante-huit heures. »",
    apropos: "Des témoignages chaleureux, un médecin en blouse blanche sur la page d'accueil, des références à des « études récentes » et un bandeau « Information libre et indépendante ».",
    ailleurs: [
      "Un service public d'enregistrement des noms de domaine : site créé il y a huit mois, propriétaire anonyme.",
      "Un site de vérification des faits : plusieurs de ses articles ont été démentis ; le médecin de la photo est une image vendue par une banque d'images.",
      "Une boutique en ligne liée au site, qui vend des compléments de vitamine C."
    ],
    verdict: 2,
    explication: "Le site vend les produits qu'il recommande, son auteur est inconnu et ses affirmations ont déjà été démenties. Le mot « indépendant » sur un site ne prouve rien : c'est ce que d'autres disent de lui qui compte.",
    voisin: "Pas seulement « engagé » : il vend ce qu'il recommande sans le dire, son auteur est anonyme, et ses articles ont déjà été démentis."
  },
  { nom: "Laboratoire d'hydrologie de l'université de Valmont",
    affirmation: "« Le niveau moyen de la nappe phréatique de la région a baissé de deux mètres en trente ans. »",
    apropos: "Une page austère, une liste de chercheurs avec leurs publications, des jeux de données téléchargeables et la méthode de mesure décrite en détail.",
    ailleurs: [
      "Une encyclopédie en ligne : l'université de Valmont est un établissement public ; le laboratoire est rattaché à un organisme national de recherche.",
      "Une revue scientifique à comité de lecture, qui a publié l'étude sur la nappe phréatique.",
      "Un article de presse régionale qui cite l'étude et interroge un hydrologue d'un autre laboratoire, qui juge les mesures solides."
    ],
    verdict: 0,
    explication: "Laboratoire public, étude publiée dans une revue à comité de lecture et jugée solide par un spécialiste extérieur : pour cette information, la source est fiable.",
    voisin: "Rien n'indique un parti pris à compenser : l'étude a été relue par des spécialistes avant publication, et un hydrologue d'un autre laboratoire la juge solide."
  },
  { nom: "Institut pour la liberté d'entreprendre",
    affirmation: "« Baisser les impôts sur les entreprises augmenterait l'emploi de 3 % en cinq ans. »",
    apropos: "Un site professionnel, des rapports en PDF avec graphiques, des « chercheurs associés » et une citation d'un prix Nobel d'économie en page d'accueil.",
    ailleurs: [
      "Une encyclopédie en ligne : groupe de réflexion qui défend ouvertement la baisse des impôts et la réduction de la dépense publique ; ses financeurs sont des entreprises et des fondations privées, dont la liste est publiée.",
      "Un article de presse économique : son chiffre de 3 % vient d'un modèle fondé sur des hypothèses favorables ; d'autres économistes obtiennent un effet bien plus faible.",
      "Les rapports d'un organisme public de prévision, qui donnent une fourchette large et incertaine."
    ],
    verdict: 1,
    explication: "Ce groupe ne cache ni son orientation ni ses financeurs : ses rapports peuvent être utiles, mais ils défendent une thèse. Son chiffre est l'hypothèse haute d'un débat ; il faut le croiser avec des sources aux positions différentes.",
    voisin: "Pas « peu fiable » : il affiche son orientation et ses financeurs, et son chiffre vient d'un modèle réel. Pas « fiable » non plus pour ce chiffre : c'est l'hypothèse haute, que d'autres économistes contestent."
  },
  { nom: "Collectif citoyen pour l'air pur",
    affirmation: "« La pollution de l'air près de l'école des Tilleuls dépasse les seuils recommandés trois jours sur quatre. »",
    apropos: "Un site militant, des photos de manifestations, des appels à signer une pétition et un ton alarmé.",
    ailleurs: [
      "Le site de l'organisme régional de surveillance de la qualité de l'air : sa station la plus proche, à deux kilomètres, ne dépasse les seuils qu'un jour sur dix.",
      "Un article de presse locale : le collectif a installé ses propres capteurs bon marché devant l'école ; un ingénieur rappelle que leurs mesures peuvent être faussées par l'humidité.",
      "Un rapport du même organisme régional, qui juge utile une campagne de mesure près de l'école, faute de station sur place."
    ],
    verdict: 1,
    explication: "Le collectif défend une cause et ses capteurs sont imprécis, mais la question est légitime et la station officielle est loin. Ni à rejeter, ni à croire telle quelle : il faut croiser, et attendre des mesures fiables sur place.",
    voisin: "Pas « peu fiable » : la question est sérieuse, et l'organisme officiel lui-même juge utile de mesurer près de l'école. Pas « fiable » : ses capteurs bon marché peuvent se tromper, et la station officielle dit autre chose."
  },
  // Ajouts du 2 décembre 2026 : satire, statistique publique, communiqué d'un fabricant, faux journal local, blog d'une
  // spécialiste, site d'avis truqués, association de patients. Tout est inventé (noms, lieux, chiffres).
  { nom: "L'Écho farceur",
    affirmation: "« Le gouvernement va interdire les chaussettes dépareillées dès l'an prochain. »",
    apropos: "La mise en page d'un grand quotidien : rubriques, photos d'actualité, signatures de journalistes. Tout en bas de la page, en petits caractères : « Toute ressemblance avec la réalité serait fâcheuse ».",
    ailleurs: [
      "Une encyclopédie en ligne : site parodique qui publie de fausses nouvelles pour faire rire, et le revendique.",
      "Un site de vérification des faits : l'article a été partagé des milliers de fois par des lecteurs qui l'ont pris au sérieux ; aucun projet de ce genre n'existe.",
      "Le journal officiel des lois : aucun texte sur le sujet."
    ],
    verdict: 2,
    explication: "C'est une satire : le site n'a pas pour but d'informer, et il le dit à qui cherche. Pris au premier degré, il est la source la moins fiable qui soit, même s'il ne trompe pas exprès.",
    voisin: "Pas « engagé » : il ne défend aucune cause, il plaisante. Pour s'informer, il ne vaut rien." },
  { nom: "Office régional de la statistique de Valmont",
    affirmation: "« Le taux de chômage de la région s'établit à 7,4 % au dernier trimestre. »",
    apropos: "Un site austère, des tableaux à rallonge, des notes de méthode, un calendrier de publication annoncé un an à l'avance.",
    ailleurs: [
      "Une encyclopédie en ligne : organisme public dont l'indépendance professionnelle est garantie par la loi ; ses méthodes sont publiées et vérifiées par un comité extérieur.",
      "Plusieurs quotidiens nationaux de sensibilités différentes, qui reprennent le chiffre de 7,4 %.",
      "Un organisme international de statistique, qui obtient pour la région un chiffre très proche avec sa propre méthode."
    ],
    verdict: 0,
    explication: "Organisme public indépendant, méthode publiée, chiffre repris par des médias opposés et retrouvé par un organisme international : pour ce chiffre, la source est fiable.",
    voisin: "Pas seulement « à croiser » : le croisement est fait. Les journaux de tous bords et un organisme international aboutissent au même chiffre." },
  { nom: "Espace presse d'un fabricant de trottinettes électriques",
    affirmation: "« Nos trottinettes sont les plus sûres du marché. »",
    apropos: "Des vidéos soignées, un « laboratoire de sécurité » maison, des récompenses affichées en page d'accueil et des citations de clients enthousiastes.",
    ailleurs: [
      "Le registre des entreprises : c'est le site officiel du fabricant lui-même.",
      "Une association de consommateurs : dans son essai comparatif de douze trottinettes, ce modèle se classe sixième pour la sécurité.",
      "Un site spécialisé : les « récompenses » affichées sont décernées par un salon où les exposants paient pour concourir."
    ],
    verdict: 1,
    explication: "Le fabricant parle de son propre produit : on sait d'où il parle, et c'est utile pour connaître ses caractéristiques. Mais « les plus sûres du marché » est un argument de vente, que l'essai indépendant ne confirme pas.",
    voisin: "Pas « peu fiable » : le site ne cache pas qui il est, et ses fiches techniques peuvent être justes. Pas « fiable » pour cette phrase : l'essai indépendant le classe sixième sur douze." },
  { nom: "Info Pays de Brume",
    affirmation: "« Le maire sortant a doublé les impôts locaux pendant son mandat. »",
    apropos: "Un site d'informations locales : météo, faits divers, résultats sportifs, plusieurs dizaines d'articles par jour. Aucun nom de journaliste.",
    ailleurs: [
      "Une enquête d'un quotidien régional : le site appartient à la même société qu'une quarantaine de sites identiques dans d'autres régions ; ses articles sont produits automatiquement.",
      "Le même article : cette société est payée par l'équipe de campagne d'un candidat adverse.",
      "Le budget de la commune, publié en ligne : les impôts locaux ont augmenté de 4 % en six ans."
    ],
    verdict: 2,
    explication: "Le site imite un journal local, mais c'est un outil de campagne qui cache son financeur, et son affirmation est fausse d'après le budget publié.",
    voisin: "Pas seulement « engagé » : un média engagé affiche son camp. Celui-ci se fait passer pour un journal neutre, cache qui le paie, et son chiffre est faux." },
  { nom: "Le carnet d'une glaciologue",
    affirmation: "« Le glacier du mont Valmont a perdu près d'un tiers de sa surface depuis 1990. »",
    apropos: "Un blog personnel à la mise en page simple, des photos prises en montagne, des billets longs et peu fréquents. Pas de logo ni de comité.",
    ailleurs: [
      "Le site de l'université de Valmont : l'autrice y est chercheuse en glaciologie et dirige les relevés sur ce glacier.",
      "Une revue scientifique à comité de lecture : son article sur l'évolution du glacier, avec les mesures année par année.",
      "Le réseau public de surveillance des glaciers : ses relevés donnent la même évolution."
    ],
    verdict: 0,
    explication: "Un blog n'est pas forcément moins fiable qu'un grand site : celui-ci est tenu par la spécialiste qui mesure ce glacier, et ses chiffres sont publiés et confirmés par le réseau public.",
    voisin: "Rien à compenser : elle parle de son propre domaine, et le réseau public de surveillance confirme ses chiffres." },
  { nom: "Les Avis du Coin",
    affirmation: "« 98 % des patients recommandent la clinique dentaire des Tilleuls. »",
    apropos: "Des centaines d'avis cinq étoiles, des photos souriantes, un badge « Meilleur praticien de l'année » et un bouton pour prendre rendez-vous.",
    ailleurs: [
      "Le site de l'autorité de protection des consommateurs : la plateforme a été condamnée à une amende pour faux avis.",
      "Un article de presse : une agence vend des lots de cinquante avis positifs, publiés par les mêmes comptes sur plusieurs sites.",
      "Les conditions d'utilisation de la plateforme : le badge et la première place sont réservés aux établissements qui paient un abonnement."
    ],
    verdict: 2,
    explication: "Les avis peuvent être achetés, le badge est payant et la plateforme a déjà été condamnée : le pourcentage ne dit rien de la qualité de la clinique.",
    voisin: "Pas seulement « à croiser » : rien ne garantit que ces avis viennent de vrais patients, et la plateforme a déjà été condamnée pour faux avis." },
  { nom: "Association régionale des migraineux",
    affirmation: "« Dans la région, obtenir un rendez-vous chez un neurologue prend souvent plus de six mois. »",
    apropos: "Des témoignages de patients, un forum d'entraide, des appels aux dons et une rubrique « Nos combats » pour obtenir plus de consultations.",
    ailleurs: [
      "Une encyclopédie en ligne : association de patients reconnue, financée par les dons et, pour un quart, par un laboratoire qui vend un traitement de la migraine ; la liste de ses financeurs est publiée.",
      "Un rapport de l'agence régionale de santé : le délai médian est de quatre mois, mais un patient sur cinq attend plus de six mois.",
      "Un article de presse régionale qui interroge des neurologues : ils confirment que les délais sont longs."
    ],
    verdict: 1,
    explication: "L'association défend les patients, ouvertement, et déclare ses financeurs. Son constat va dans le bon sens, mais « souvent plus de six mois » grossit le trait : le rapport officiel donne quatre mois en médiane.",
    voisin: "Pas « peu fiable » : elle déclare ses financeurs, et les délais sont bel et bien longs. Pas « fiable » telle quelle : le rapport officiel donne quatre mois en médiane, pas six."
  }
];

EXPERIENCES.push(
  {
    id: "laterale",
    section: "debattre",
    picto: "carte",
    couleur: "#3d6b4f",
    duree: "5 min",
    titre: "Lecture latérale",
    resume: "Quatre sites inventés, une affirmation chacun. Rester sur le site pour l'examiner, ou chercher ce que d'autres en disent ? Puis jugez leur fiabilité.",
    lancer(zone) {
      // Les sites n'ont pas d'identifiant : le nom en tient lieu (sans lui, tous passaient pour déjà vus après une partie)
      const sites = tirerNouveaux("laterale", SITES_FICTIFS, 4, s => s.nom);
      // Temps passé à juger chaque site (loi de Brandolini, décision du 7 décembre 2026) : gardé pour le bilan de cette
      // partie seulement, rien n'est enregistré ; une partie reprise après rechargement n'a que les sites joués depuis
      const durees = [];
      derouler(zone, sites, (s, zone, fini) => {
        const debut = Date.now();
        // Le caractère fictif et le sens des trois jugements sont dits une fois, au premier site
        if (s === sites[0]) {
          const intro = el("div", "encadre-lecture intro-laterale");
          intro.appendChild(paragraphe("Tous les sites, organismes et résultats de recherche de ce jeu sont inventés. Pour chacun, vous pouvez examiner le site lui-même, ou chercher ce que d'autres en disent, avant de juger.", "source"));
          const legende = el("ul", "liste-simple source");
          [["Fiable pour cette information", "la source est sérieuse et ce qu'elle avance est confirmé."],
            ["Engagé", "elle défend une position ou un intérêt, sans le cacher ; elle peut exagérer : utile, mais à croiser."],
            ["Peu fiable", "elle cache qui elle est ou qui la paie, ou ce qu'elle avance est inventé ou démenti."]].forEach(([mot, sens]) => {
            const li = el("li");
            li.append(el("strong", null, mot), texteNoeud(" : " + T(sens)));
            legende.appendChild(li);
          });
          intro.appendChild(legende);
          zone.appendChild(intro);
        }
        zone.appendChild(el("p", "consigne", T("Site : « {0} »", T(s.nom))));
        zone.appendChild(el("p", "cas", s.affirmation));
        let ailleursVu = false, verdictDonne = false, cherche = false;
        const actions = el("div", "ligne actions-lecture");
        const voirSite = el("button", "bouton secondaire", "Examiner le site");
        const voirAilleurs = el("button", "bouton secondaire", "Chercher ce que d'autres en disent");
        actions.append(voirSite, voirAilleurs);
        zone.appendChild(actions);
        const blocSite = el("div", "encadre-lecture"), blocAilleurs = el("div", "encadre-lecture");
        voirSite.addEventListener("click", () => {
          voirSite.disabled = true;
          blocSite.append(el("p", "consigne", "Sur le site"), paragraphe(s.apropos));
          actions.after(blocSite);
        });
        const montrerAilleurs = () => {
          if (ailleursVu) return;
          ailleursVu = true;
          voirAilleurs.disabled = true;
          blocAilleurs.appendChild(el("p", "consigne", "Ailleurs, en cherchant le nom du site"));
          const ul = el("ul", "liste-simple");
          s.ailleurs.forEach(t => ul.appendChild(el("li", null, t)));
          blocAilleurs.appendChild(ul);
          verdictTitre.before(blocAilleurs);
        };
        voirAilleurs.addEventListener("click", () => { if (!verdictDonne) cherche = true; montrerAilleurs(); });
        const verdictTitre = el("p", "consigne", "Votre jugement sur cette source");
        zone.appendChild(verdictTitre);
        const boutons = VERDICTS_SITE.map((t, k) => {
          const b = boutonChoix(t, k);
          b.addEventListener("click", () => {
            verdictDonne = true;
            durees.push((Date.now() - debut) / 1000);
            boutons.forEach(x => { x.disabled = true; });
            boutons[s.verdict].classList.add("juste");
            if (k !== s.verdict) b.classList.add("faux");
            montrerAilleurs();
            const retour = el("div", "retour-quiz");
            retour.append(el("p", "verdict " + (k === s.verdict ? "juste" : "faux"), (k === s.verdict ? T("Juste : ") : T("Réponse : ")) + minuscule1(T(VERDICTS_SITE[s.verdict])) + "."), paragraphe(s.explication));
            // Ce qui sépare ce verdict du verdict voisin : le point qui fait basculer la décision
            if (s.voisin) retour.appendChild(paragraphe(s.voisin));
            // Jugé sans chercher : les résultats viennent de s'afficher, on le signale pour qu'ils soient lus
            if (!cherche) retour.appendChild(paragraphe("Vous avez jugé sans chercher ailleurs : les résultats de recherche viennent de s'afficher plus haut. Ce sont eux qui tranchent.", "source"));
            zone.appendChild(retour);
            fini({ juste: k === s.verdict, cherche }, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        const justes = resultats.filter(r => r.juste).length;
        const cherches = resultats.filter(r => r.cherche).length;
        afficherScore(zone, "laterale", justes, resultats.length);
        zone.appendChild(paragraphe(cherches === 0 ? T("Pour aucun des {0} sites, vous n'avez cherché ce que d'autres en disaient avant de juger.", resultats.length) : cherches === resultats.length ? T("Pour les {0} sites, vous avez cherché ce que d'autres en disaient avant de juger.", resultats.length) : T("Pour {0} sites sur {1}, vous avez cherché ce que d'autres en disaient avant de juger.", cherches, resultats.length)));
        if (durees.length) zone.appendChild(paragraphe(T("Vous avez mis en moyenne {0} secondes à juger chaque site, alors que son affirmation se lit, et s'écrit, en quelques secondes. Vérifier prend toujours plus de temps qu'affirmer : c'est l'asymétrie que décrit la loi de Brandolini.", Math.round(durees.reduce((a, b) => a + b, 0) / durees.length))));
        ajouterExplication(zone, "Lire en largeur, pas en profondeur", [
          "Wineburg et McGrew (2019) ont observé 45 internautes expérimentés évaluer des sites réels : 10 historiens docteurs, 10 vérificateurs de faits professionnels et 25 étudiants de Stanford. Historiens et étudiants restaient sur le site et se laissaient souvent prendre à des signes faciles à imiter : logo officiel, nom de domaine, présentation soignée. Les vérificateurs, eux, quittaient le site après un coup d'œil et ouvraient d'autres onglets pour savoir qui était derrière : ils arrivaient à des conclusions mieux fondées, bien plus vite.",
          "La question utile n'est pas « ce site a-t-il l'air sérieux ? » mais « que disent de lui des sources indépendantes ? » : qui le finance, qui l'écrit, que vaut ce qu'il avance ailleurs."
        ], [["#biais/halo", "Effet de halo"], ["#sophismes/autorite", "Argument d'autorité"]]);
        zone.appendChild(verifierCeSite());
        boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "laterale").lancer(zone), "D'autres sites");
      }, "Site", { id: "laterale", points: r => r && r.juste ? 1 : 0 });
    }
  }
);

// « Vérifiez-nous » (décision du 7 décembre 2026) : après les sites inventés, un vrai cas de ce site-ci et la source
// qu'il cite. Le joueur la cherche lui-même, hors du site, et dit ce qu'il a trouvé : ni note ni points, le but est le
// geste de vérifier ; un écart s'envoie aussitôt par « Signaler une erreur ».
function verifierCeSite() {
  const c = melanger(casSources())[0];
  const bloc = el("div", "encadre-lecture verification-source");
  bloc.append(el("p", "consigne", "Et ce site-ci ?"),
    paragraphe("Les quatre sites étaient inventés. Celui-ci ne l'est pas : appliquez-lui la même méthode. Voici un cas tiré d'une de nos fiches, avec la source que nous citons. Cherchez cette source hors de ce site, et voyez si elle dit bien ce que nous affirmons."),
    el("p", "consigne", T("Fiche : {0}", c.fiche.nom)), el("p", "cas", c.texte), el("p", "source", T("Source : {0}.", c.source)));
  const reponses = [
    ["La source confirme le cas", "Bien : vous ne nous avez pas crus sur parole. Gardez ce réflexe ici aussi, surtout quand un fait vous plaît.", false],
    ["Elle ne dit pas tout à fait cela", "Merci : c'est exactement ce que nous voulons savoir. Dites-nous ce qui cloche, avec la source qui le montre.", true],
    ["Je n'ai pas trouvé la source", "Une source introuvable est déjà une information. Cherchez les auteurs et l'année, ou un titre entre guillemets ; si elle reste introuvable, signalez-le.", true]];
  const boutons = reponses.map(([texte, retour, signaler]) => {
    const b = el("button", "bouton secondaire", texte);
    b.type = "button";
    b.addEventListener("click", () => {
      boutons.forEach(x => { x.disabled = true; });
      b.setAttribute("aria-pressed", "true");
      const p = paragraphe(retour);
      if (signaler) p.append(texteNoeud(" "), lienSignaler(T("cas célèbre de la fiche « {0} »", c.fiche.nom)));
      bloc.appendChild(p);
      annoncer(p.textContent);
    });
    return b;
  });
  const ligne = el("div", "actions");
  ligne.append(...boutons);
  bloc.appendChild(ligne);
  return bloc;
}

[["biais:halo", "#tests/laterale"], ["sophismes:autorite", "#tests/laterale"]].forEach(([cle, adresse]) => {
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), adresse])];
});

// ===================== Bilan avant et après =====================
// Deux formes parallèles de 20 questions : les mêmes 20 notions (10 biais, 10 sophismes), la situation du champ cas
// pour la forme A et celle du champ cas2 pour la forme B, chacune avec ses propres leurres : avec les mêmes options,
// qui se souvenait de la correction de A répondait à B sans lire la situation, et le progrès mesuré en était faussé
// (audit des motifs du 16 décembre 2026, n° 12). Tirage fixe (generateur(2026), puis 2027 pour les leurres de B) :
// tout le monde passe les mêmes formes. Résultats dans « bilanFormes ».
function formesParalleles() {
  const alea = generateur(2026);
  const sures = type => TYPES[type].fiches.filter(f => f.cas && f.cas2
    && !SITUATIONS_DOUTEUSES.has(cleFiche(type, f) + "#1") && !SITUATIONS_DOUTEUSES.has(cleFiche(type, f) + "#2"));
  const notions = ["biais", "sophismes"].flatMap(type => melanger(sures(type), alea).slice(0, 10).map(fiche => ({ type, fiche })));
  notions.forEach(n => { n.options = choisirOptions(n.type, n.fiche, alea); });
  const aleaB = generateur(2027), optionsB = new Map(notions.map(n => [n, choisirOptions(n.type, n.fiche, aleaB)]));
  const forme = (champ, graine, options) => melanger(notions, generateur(graine)).map(n => ({ ...n, cas: n.fiche[champ], ...(options ? { options: options.get(n) } : {}) }));
  return { A: forme("cas", 1), B: forme("cas2", 2, optionsB) };
}

EXPERIENCES.push(
  {
    id: "avant-apres",
    section: "confiance",
    picto: "calendrier",
    couleur: "#2f6db5",
    duree: "2 × 8 min",
    titre: "Bilan avant et après",
    resume: "Vingt situations à identifier maintenant, vingt autres sur les mêmes notions dans quelques semaines : avez-vous progressé ?",
    lancer(zone) {
      const passe = lire("bilanFormes", {});
      zone.replaceChildren();
      const dateDe = j => new Date(j * 86400000).toLocaleDateString(LOCALE, { day: "numeric", month: "long", year: "numeric" });
      zone.appendChild(paragraphe("La forme A se passe au début ; la forme B, sur les mêmes vingt notions avec d'autres situations, après quelques semaines de pratique. Ces deux formes n'ont pas été validées : rien ne garantit qu'elles soient de même difficulté, et un écart de quelques points peut tenir au hasard.", "consigne-longue"));
      ["A", "B"].forEach(f => {
        if (passe[f]) zone.appendChild(paragraphe(T("Forme {0} : {1} / 20, le {2}.", f, passe[f].score, dateDe(passe[f].jour)), "source"));
      });
      if (passe.A && passe.B) {
        const d = passe.B.score - passe.A.score;
        zone.appendChild(el("p", "grand-score", (d > 0 ? "+" : d < 0 ? "−" : "") + Math.abs(d)));
        zone.appendChild(paragraphe(Math.abs(d) <= 3 ? "Un écart de 3 points ou moins ne permet pas de conclure : avec 20 questions, il est à la portée du hasard." : d > 0 ? "Un progrès net, sous réserve que les deux formes soient de difficulté comparable." : "Un recul net : la forme B est peut-être plus difficile, ou certaines notions se sont effacées."));
      }
      const forme = !passe.A ? "A" : !passe.B ? "B" : null;
      if (passe.A && !passe.B && aujourdHui() - passe.A.jour < 14) zone.appendChild(paragraphe("Pour mesurer un progrès, attendez de préférence deux semaines au moins après la forme A, en pratiquant entre-temps.", "source"));
      if (forme) {
        const b = el("button", "bouton large", T("Commencer la forme {0}", forme));
        b.dataset.suivant = "1";
        b.addEventListener("click", () => passer(forme));
        zone.appendChild(b);
      } else {
        const b = el("button", "bouton secondaire", "Effacer et recommencer");
        b.addEventListener("click", () => { ecrire("bilanFormes", {}); EXPERIENCES.find(x => x.id === "avant-apres").lancer(zone); });
        zone.appendChild(b);
      }

      function passer(forme) {
        derouler(zone, formesParalleles()[forme], (q, zone, fini) => {
          zone.appendChild(el("p", "consigne", T(q.type === "biais" ? "Quel biais cette situation illustre-t-elle ?" : "Quel sophisme cette situation illustre-t-elle ?")));
          zone.appendChild(el("p", "cas", q.cas));
          const boutons = q.options.map((o, k) => {
            const b = boutonChoix(o.nom, k);
            b.addEventListener("click", () => {
              boutons.forEach(x => { x.disabled = true; });
              boutons[q.options.indexOf(q.fiche)].classList.add("juste");
              if (o !== q.fiche) b.classList.add("faux");
              const retour = el("div", "retour-quiz");
              retour.appendChild(el("p", "verdict " + (o === q.fiche ? "juste" : "faux"), o === q.fiche ? T("Juste.") : T("Réponse : {0}.", q.fiche.nom)));
              zone.appendChild(retour);
              fini(o === q.fiche, retour);
            });
            zone.appendChild(b);
            return b;
          });
        }, resultats => {
          const score = resultats.filter(Boolean).length;
          ecrire("bilanFormes", { ...lire("bilanFormes", {}), [forme]: { jour: aujourdHui(), score } });
          noterPartie("avant-apres");   // comme les autres ateliers sans score : la partie compte au profil
          zone.replaceChildren();
          zone.appendChild(el("p", "consigne", T("Forme {0}", forme)));
          zone.appendChild(el("p", "grand-score", score + " / 20"));
          if (forme === "A") {
            zone.appendChild(paragraphe("Revenez dans quelques semaines pour la forme B. Vous pouvez noter la date dans votre agenda."));
            const agenda = el("button", "bouton secondaire", "Ajouter un rappel à l'agenda");
            agenda.addEventListener("click", () => fichierAgenda("bilan-forme-b.ics", [{ jour: aujourdHui() + 21, titre: T("Esprit critique : bilan, forme B"), description: URL_SITE + "#tests/avant-apres", url: URL_SITE + "#tests/avant-apres" }]));
            zone.appendChild(agenda);
          }
          ajouterExplication(zone, "Mesurer un progrès", [
            "Repasser le même test mesure surtout le souvenir des réponses. Deux formes parallèles évitent cet écueil, à condition d'être aussi difficiles l'une que l'autre, ce qui se vérifie d'ordinaire en les faisant passer à de nombreuses personnes. Ces deux formes-ci ne l'ont pas été : prenez l'écart comme une indication, pas comme une mesure."
          ], [["#portrait", "Votre portrait"]]);
          boutonRejouer(zone, () => EXPERIENCES.find(x => x.id === "avant-apres").lancer(zone), "Retour au bilan");
        }, "Question");
      }
    }
  }
);
