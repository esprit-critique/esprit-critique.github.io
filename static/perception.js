// perception.js : ateliers sur la perception (illusions, hasard, corrélations, graphiques).
// Ils s'ajoutent au tableau JEUX de chiffres.js : leurs adresses sont #chiffres/…
// Toutes les figures sont dessinées ici, en SVG ; les données des graphiques sont fictives.

// ===================== Outils =====================

// Tirage selon une loi normale centrée réduite (méthode de Box-Muller)
function gauss() {
  const u = 1 - Math.random(), v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

function correlationDe(points) {
  const n = points.length;
  const mx = points.reduce((s, p) => s + p[0], 0) / n, my = points.reduce((s, p) => s + p[1], 0) / n;
  let sxy = 0, sxx = 0, syy = 0;
  points.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; });
  return sxy / Math.sqrt(sxx * syy);
}

const signe = x => (x > 0 ? "+" : x < 0 ? "−" : "") + fr(Math.abs(x));
const pourcent = x => signe(Math.round(x * 100)) + PC;

// Plus longue série de valeurs identiques, et nombre de changements, dans une suite de 0 et de 1
function series(suite) {
  let plusLongue = 1, courante = 1, changements = 0;
  for (let i = 1; i < suite.length; i++) {
    if (suite[i] === suite[i - 1]) courante++;
    else { changements++; courante = 1; }
    plusLongue = Math.max(plusLongue, courante);
  }
  return { plusLongue, changements };
}

// Probabilité qu'une suite de n lancers d'une pièce équilibrée n'ait aucune série plus longue que m :
// il y a 2 × (compositions de n en parts ≤ m) suites possibles sur 2^n.
function probaSeriesAuPlus(n, m) {
  const c = [1];
  for (let i = 1; i <= n; i++) {
    let s = 0;
    for (let j = 1; j <= Math.min(m, i); j++) s += c[i - j];
    c[i] = s;
  }
  return Math.min(1, 2 * c[n] / Math.pow(2, n));
}

// Loi binomiale B(n, 1/2) : probabilité d'obtenir au moins k (ou au plus k) succès
function binomialeDemi(n) {
  const p = [Math.pow(0.5, n)];
  for (let k = 1; k <= n; k++) p[k] = p[k - 1] * (n - k + 1) / k;
  return p;
}

// Rangée de cases pour une suite pile/face (1 = pile) ; « surligner » marque les séries d'au moins « seuil »
function casesSuite(suite, seuil) {
  const grille = el("div", "suite-cases");
  let debut = 0;
  const longueurs = suite.map(() => 0);
  for (let i = 1; i <= suite.length; i++) {
    if (i === suite.length || suite[i] !== suite[debut]) {
      for (let k = debut; k < i; k++) longueurs[k] = i - debut;
      debut = i;
    }
  }
  suite.forEach((v, i) => {
    const c = el("span", (v ? "pile" : "face") + (seuil && longueurs[i] >= seuil ? " serie" : ""), v ? "P" : "F");
    grille.appendChild(c);
  });
  return grille;
}

// ===================== Les ateliers =====================

JEUX.push(
  // ---------------------------------------------------------------
  {
    id: "illusion",
    section: "perception",
    ordre: 1,
    picto: "illusion",
    couleur: "#1d4f91",
    duree: "3 min",
    titre: "L'illusion qui résiste",
    resume: "Réglez trois figures pour qu'elles paraissent égales, puis recommencez en connaissant le piège. Savoir suffit-il à ne plus se tromper ?",
    lancer(zone) {
      // Müller-Lyer au début et à la fin (la clé « illusions » compare ces deux réglages) ; entre les deux, deux figures
      // tirées parmi six, pour que chaque partie en montre d'autres (FIGURES_ILLUSION)
      const etapes = [
        { figure: "muller", inverse: false },
        ...melanger(Object.keys(FIGURES_ILLUSION).filter(f => f !== "muller")).slice(0, 2).map(figure => ({ figure })),
        { figure: "muller", inverse: Math.random() < 0.5, averti: true }
      ];
      const ecarts = [];
      let i = 0;

      function etape() {
        zone.replaceChildren();
        if (i >= etapes.length) return bilan();
        const e = etapes[i];
        entete(zone, i + 1, etapes.length, "Figure");
        zone.appendChild(el("p", "consigne", e.averti ? "Dernière figure : vous connaissez le piège" : "Réglez la figure"));
        zone.appendChild(el("p", "cas", consigneIllusion(e)));
        const figure = figureIllusion(e);
        zone.appendChild(figure.svg);
        const curseur = el("input", "curseur");
        curseur.type = "range";
        curseur.min = 0;
        curseur.max = 1000;
        curseur.value = Math.round(150 + Math.random() * 700);
        curseur.setAttribute("aria-label", "Taille de l'élément réglable");
        // Échelle décalée au hasard à chaque figure : la bonne position du curseur changeait sinon jamais (Jastrow et
        // contraste juste au milieu), et on « réussissait » sans regarder (audit des motifs du 16 décembre 2026, n° 9).
        // Les positions justes (0,33 à 0,70) restent dans la course [décalage, décalage + 0,8]
        const decalage = Math.random() * 0.2;
        const appliquer = () => figure.regler(decalage + 0.8 * curseur.value / 1000);
        curseur.addEventListener("input", appliquer);
        appliquer();
        zone.appendChild(curseurAvecBoutons(curseur, 4));
        const valider = el("button", "bouton large", e.figure === "contraste" ? "Ils me paraissent du même gris" : "Ils me paraissent égaux");
        valider.dataset.valider = "1";
        zone.appendChild(valider);
        valider.addEventListener("click", () => {
          valider.remove();
          curseur.disabled = true;
          const ecart = figure.reveler();
          ecarts.push(ecart);
          const retour = el("div", "retour-quiz");
          retour.appendChild(el("p", "verdict " + (Math.abs(ecart) < 0.04 ? "juste" : "faux"),
            Math.abs(ecart) < 0.04 ? T("Presque parfait : {0}.", pourcent(ecart)) : T("Écart : {0} par rapport à l'égalité réelle.", pourcent(ecart))));
          retour.appendChild(paragraphe(explicationIllusion(e, ecart)));
          if (e.averti) {
            const avant = Math.abs(ecarts[0]), apres = Math.abs(ecart);
            retour.appendChild(paragraphe(apres > avant * 0.7
              ? "Votre réglage reste décalé, alors que vous saviez que la figure trompe. Savoir qu'une illusion existe ne la fait pas disparaître."
              : "Votre écart a diminué : vous avez corrigé en connaissance de cause. Mais regardez à nouveau la figure : l'illusion est toujours là, vous l'avez seulement compensée."));
          }
          zone.appendChild(retour);
          retour.appendChild(boutonSuivant(i === etapes.length - 1 ? "Voir le bilan" : "Figure suivante", () => { i++; etape(); }));
        });
      }

      function bilan() {
        noterPartie("illusion");
        const historique = lire("illusions", []);
        const dernier = ecarts[etapes.length - 1];
        historique.push({ j: aujourdHui(), avant: Math.round(ecarts[0] * 1000) / 1000, apres: Math.round(Math.abs(dernier) * 1000) / 1000 });
        ecrire("illusions", historique.slice(-20));
        zone.appendChild(el("p", "consigne", "Bilan"));
        const tableau = el("table", "tableau");
        const tete = el("tr");
        tete.append(el("th", null, "Figure"), el("th", null, "Votre écart"));
        tableau.appendChild(tete);
        etapes.forEach((e, k) => {
          const tr = el("tr");
          tr.append(el("td", null, e.averti ? "Müller-Lyer, averti" : FIGURES_ILLUSION[e.figure].nom), el("td", null, pourcent(ecarts[k])));
          tableau.appendChild(tr);
        });
        zone.appendChild(tableau);
        const jouees = etapes.filter(e => !e.averti).map(e => T(FIGURES_ILLUSION[e.figure].origine));
        ajouterExplication(zone, "Ce que montrent ces figures", [
          T("Ces illusions sont parmi les plus étudiées de la psychologie : {0}. Elles ne disparaissent pas quand on sait que les éléments sont égaux : notre perception ne consulte pas nos connaissances.", jouees.join(", ")),
          "C'est la meilleure image de ce qu'est un biais cognitif. Le connaître ne suffit pas à l'éviter : il faut une méthode extérieure, comme une règle pour mesurer les traits. Pour le jugement, ce sont les statistiques, les listes de vérification, l'avis d'autrui.",
          "La force de l'illusion de Müller-Lyer varie selon les populations : Segall, Campbell et Herskovits (1966) l'ont trouvée plus faible chez des chasseurs-cueilleurs San du Kalahari que dans des échantillons européens. Ils l'attribuaient à l'habitude des environnements faits d'angles droits ; cette explication reste débattue."
        ], [["#biais/angle-mort", "Biais de l'angle mort"], ["#guide/difference", "Biais ou sophisme ? (guide)"]]);
        boutonRejouer(zone, () => JEUX.find(j => j.id === "illusion").lancer(zone));
      }

      etape();
    }
  },

  // ---------------------------------------------------------------
  {
    id: "hasard",
    section: "perception",
    picto: "hasard",
    couleur: "#9a4f9e",
    duree: "3 min",
    titre: "Le vrai hasard",
    resume: "Deux nuages de points, deux suites de pile ou face : lequel est vraiment aléatoire ? Le hasard fait plus de grappes qu'on ne le croit.",
    lancer(zone) {
      const types = melanger(["points", "points", "points", "points", "suite", "suite", "suite", "suite"]);
      deroulerNiveaux(zone, {
        id: "hasard", n: 8, libelle: "Manche", relancer: () => JEUX.find(j => j.id === "hasard").lancer(zone),
        tirer: (niveau, i) => ({ type: types[i], gauche: Math.random() < 0.5, p: PARAMETRES_HASARD[niveau] })
      }, (m, zone, fini) => {
        const vrai = m.type === "points" ? nuageHasard(m.p.points) : suiteHasard(m.p.suite);
        const faux = m.type === "points" ? nuageRegulier(m.p.points, m.p.ecart) : suiteHumaine(m.p.suite, m.p.alternance);
        const [a, b] = m.gauche ? [vrai, faux] : [faux, vrai];
        zone.appendChild(el("p", "cas", m.type === "points"
          ? "L'un de ces nuages a été tiré au hasard (chaque point placé indépendamment des autres). Lequel ?"
          : T("L'une de ces suites vient de {0} lancers d'une vraie pièce (P = pile, F = face). Laquelle ?", m.p.suite)));
        const duo = el("div", m.type === "points" ? "duo" : "duo-suites");
        const panneaux = [a, b].map((donnees, k) => {
          const fig = el("figure", "panneau");
          fig.appendChild(el("figcaption", null, k === 0 ? "A" : "B"));
          fig.appendChild(m.type === "points" ? dessinNuage(donnees) : casesSuite(donnees));
          duo.appendChild(fig);
          return fig;
        });
        zone.appendChild(duo);
        const boutons = ["A", "B"].map((texte, k) => {
          const bouton = boutonChoix(texte, k);
          bouton.addEventListener("click", () => repondre(k));
          zone.appendChild(bouton);
          return bouton;
        });
        function repondre(k) {
          const bon = m.gauche ? 0 : 1;
          const juste = k === bon;
          boutons.forEach((b, j) => {
            b.disabled = true;
            if (j === bon) b.classList.add("juste");
            else if (j === k) b.classList.add("faux");
          });
          panneaux[bon].classList.add("vrai-hasard");
          const retour = el("div", "retour-quiz");
          retour.appendChild(el("p", "verdict " + (juste ? "juste" : "faux"), (juste ? T("Juste : ") : T("Non : ")) + T("{0} est le vrai hasard.", bon === 0 ? "A" : "B")));
          if (m.type === "points") {
            [a, b].forEach((donnees, j) => quadriller(panneaux[j].querySelector("svg"), donnees));
            const sv = statsNuage(vrai), sf = statsNuage(faux);
            retour.appendChild(paragraphe(T("Sur une grille de 16 cases, le vrai hasard laisse {0} et forme {1} de 5 points ou plus. Dans l'autre nuage, cases vides : {2} ; grappes : {3}. Il a été fabriqué en interdisant aux points de trop se rapprocher, comme on le fait en imaginant le hasard.", pluriel(sv.vides, "case vide", "cases vides"), pluriel(sv.grappes, "grappe"), sf.vides, sf.grappes)));
          } else {
            panneaux.forEach((p, j) => { p.replaceChild(casesSuite([a, b][j], 4), p.lastChild); });
            const sv = series(vrai), sf = series(faux);
            retour.appendChild(paragraphe(T("Vraie pièce : plus longue série de {0}, {1} changements sur {2}. L'autre suite : plus longue série de {3}, {4} changements. Elle a été fabriquée en changeant de face 2 fois sur 3, comme le font spontanément la plupart des gens. Les séries de 4 ou plus sont encadrées.", sv.plusLongue, sv.changements, m.p.suite - 1, sf.plusLongue, sf.changements)));
          }
          zone.appendChild(retour);
          fini(juste, retour);
        }
      }, resultats => {
        const bonnes = resultats.filter(Boolean).length;
        afficherScore(zone, "hasard", bonnes, resultats.length);
        // Taux de réussite théorique d'un observateur qui applique une règle simple, par simulation
        const taux = Object.keys(PARAMETRES_HASARD).map(Number).map(n => [n, tauxObservateur(PARAMETRES_HASARD[n], "suite", 400), tauxObservateur(PARAMETRES_HASARD[n], "points", 150)]);
        zone.appendChild(calculEnDetail([
          "Un observateur qui applique une règle simple fait mieux que le hasard (50 %) à chaque niveau. Pour les suites, il choisit celle qui change le moins souvent de face ; pour les nuages, celui dont les deux points les plus proches le sont le plus, car le vrai hasard forme des grappes.",
          ...taux.map(([n, ts, tp]) => T("= Niveau {0} ({1} lancers, {2} points) : suites {3} %, nuages {4} %", n, PARAMETRES_HASARD[n].suite, PARAMETRES_HASARD[n].points, Math.round(100 * ts), Math.round(100 * tp))),
          "Ces taux sont estimés par simulation à chaque bilan : ils peuvent varier de quelques points d'une fois à l'autre."
        ]));
        ajouterExplication(zone, "Ce que montre ce jeu", [
          "Le vrai hasard produit des grappes, des vides et de longues séries. Nous attendons au contraire un hasard « bien réparti », et nous voyons des motifs là où il n'y en a pas : c'est l'illusion des séries.",
          "Pendant la Seconde Guerre mondiale, des Londoniens voyaient des cibles privilégiées dans les impacts des bombes volantes allemandes. Une analyse statistique de R. D. Clarke (1946) a montré que ces impacts suivaient très bien une répartition aléatoire."
        ], [["#biais/apophenie", "Apophénie"], ["#biais/erreur-du-joueur", "Erreur du joueur"], ["#chiffres/ecrire-hasard", "Atelier : écrire le hasard"]], [
          "En 2014, Spotify a modifié sa lecture aléatoire : des utilisateurs se plaignaient qu'elle ne paraissait pas aléatoire, notamment quand deux titres du même artiste se suivaient. Le nouvel algorithme les répartit volontairement. Apple avait déjà ajouté en 2005 un réglage de ce type à l'iPod.",
          "La « main chaude » du basket (Gilovich, Vallone et Tversky, 1985) a longtemps servi d'exemple d'illusion des séries ; une correction statistique de Miller et Sanjurjo (2018) a montré qu'un léger effet de main chaude pourrait exister. Le débat continue."
        ]);
        boutonRejouer(zone, () => JEUX.find(j => j.id === "hasard").lancer(zone));
      }, "Manche");
    }
  },

  // ---------------------------------------------------------------
  {
    id: "ecrire-hasard",
    section: "perception",
    picto: "pieces",
    couleur: "#c23b5a",
    duree: "2 min",
    titre: "Écrire le hasard",
    resume: "Inventez une suite de 50 pile ou face aussi aléatoire que possible. L'analyse dira si elle ressemble à une vraie pièce.",
    lancer(zone) {
      const N = 50;
      const suite = [];
      zone.replaceChildren();
      zone.appendChild(paragraphe("Imaginez que vous lancez une pièce 50 fois et notez les résultats, sans pièce réelle. Essayez d'écrire une suite qu'on ne pourrait pas distinguer d'une vraie."));
      const compteur = el("p", "consigne");
      const affichage = el("div", "suite-cases saisie");
      const rangee = el("div", "rangee-pieces");
      const pile = boutonChoix("Pile", 0), face = boutonChoix("Face", 1);
      pile.classList.add("piece");
      face.classList.add("piece");
      rangee.append(pile, face);
      const annuler = el("button", "lien", "Effacer le dernier");
      zone.append(compteur, affichage, rangee, annuler);
      zone.appendChild(paragraphe("Raccourcis : touches P et F, ou 1 et 2.", "source"));

      function maj() {
        compteur.textContent = typo(T("Lancer {0} / {1}", Math.min(suite.length + 1, N), N));
        affichage.replaceChildren();
        suite.forEach(v => affichage.appendChild(el("span", v ? "pile" : "face", v ? "P" : "F")));
        annuler.disabled = suite.length === 0;
        if (suite.length === N) analyser();
      }
      const ajouter = v => { if (suite.length < N) { suite.push(v); maj(); } };
      pile.addEventListener("click", () => ajouter(1));
      face.addEventListener("click", () => ajouter(0));
      annuler.addEventListener("click", () => { suite.pop(); maj(); });
      const clavier = e => {
        if (!document.body.contains(zone) || suite.length >= N) { document.removeEventListener("keydown", clavier); return; }
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (LANGUE === "en" ? (e.key === "h" || e.key === "H") : (e.key === "p" || e.key === "P")) { e.preventDefault(); ajouter(1); }
        if (LANGUE === "en" ? (e.key === "t" || e.key === "T") : (e.key === "f" || e.key === "F")) { e.preventDefault(); ajouter(0); }
        if (e.key === "Backspace") { e.preventDefault(); suite.pop(); maj(); }
      };
      document.addEventListener("keydown", clavier);
      maj();

      function analyser() {
        document.removeEventListener("keydown", clavier);
        noterPartie("ecrire-hasard");
        zone.replaceChildren();
        const { plusLongue, changements } = series(suite);
        const piles = suite.reduce((s, v) => s + v, 0);
        const suites = lire("hasardEcrit", []);
        suites.push({ j: aujourdHui(), c: changements, l: plusLongue });
        ecrire("hasardEcrit", suites.slice(-30));
        const loi = binomialeDemi(N - 1);
        const auMoins = k => loi.slice(k).reduce((s, p) => s + p, 0);
        const auPlus = k => loi.slice(0, k + 1).reduce((s, p) => s + p, 0);
        const pChangements = changements >= 24.5 ? auMoins(changements) : auPlus(changements);
        const pSerie = probaSeriesAuPlus(N, plusLongue);       // une vraie pièce ferait des séries au plus aussi courtes
        const pSerie5 = 1 - probaSeriesAuPlus(N, 4);

        zone.appendChild(el("p", "consigne", "Votre suite"));
        zone.appendChild(casesSuite(suite, 5));
        zone.appendChild(el("p", "consigne", "Une vraie suite de 50 lancers, tirée à l'instant"));
        zone.appendChild(casesSuite(suiteHasard(N), 5));
        zone.appendChild(paragraphe("Les séries de 5 identiques ou plus sont encadrées.", "source"));

        const constats = el("ul", "liste-simple");
        const frequence = p => p < 0.01 ? T("moins de 1 % des cas") : T("{0} % des cas", Math.round(100 * p));
        constats.appendChild(el("li", null, T(changements >= 25 ? "Changements de face : {0} sur 49. Une vraie pièce en fait 24,5 en moyenne ; elle en fait au moins {0} dans {1}." : "Changements de face : {0} sur 49. Une vraie pièce en fait 24,5 en moyenne ; elle en fait au plus {0} dans {1}.", changements, frequence(pChangements))));
        constats.appendChild(el("li", null, T("Plus longue série : {0}. Une vraie pièce fait une série d'au moins 5 identiques dans {1} % des cas.", plusLongue, Math.round(100 * pSerie5))));
        constats.appendChild(el("li", null, T("Piles : {0} sur 50.", piles)));
        zone.appendChild(constats);
        zone.appendChild(calculEnDetail([
          "Entre deux lancers successifs d'une vraie pièce, la face change avec une probabilité 1/2, indépendamment des autres lancers. Sur 50 lancers, il y a 49 transitions : le nombre de changements suit une loi binomiale.",
          "= Changements ~ B(49 ; 1/2) : moyenne 49 × 1/2 = 24,5 ; écart-type √(49 × 1/2 × 1/2) = 3,5",
          T(changements >= 25 ? "Votre suite en compte {0}. Une vraie pièce en fait au moins {0} dans {1} : la somme des probabilités binomiales correspondantes." : "Votre suite en compte {0}. Une vraie pièce en fait au plus {0} dans {1} : la somme des probabilités binomiales correspondantes.", changements, frequence(pChangements)),
          "Pour la plus longue série, on compte les suites de 50 lancers dont aucune série ne dépasse une longueur donnée (par récurrence sur la position et la longueur de la série en cours) :",
          T("= P(plus longue série ≤ 4 sur 50 lancers) = {0}, donc P(au moins une série de 5) = {1}", fr(Number(probaSeriesAuPlus(N, 4).toFixed(3))), fr(Number(pSerie5.toFixed(3)))),
          T(pSerie < 0.2 ? "= P(plus longue série ≤ {0}) = {1} : votre plus longue série, {0}, est plus courte que ce qu'une vraie pièce produit dans plus de 80 % des cas." : "= P(plus longue série ≤ {0}) = {1} : votre plus longue série, {0}, est plausible.", plusLongue, fr(Number(pSerie.toFixed(3))))
        ]));

        let verdict;
        if (changements >= 32 || (plusLongue <= 4 && pSerie < 0.2)) verdict = "Votre suite alterne trop : elle évite les longues séries qu'une vraie pièce produit souvent. C'est le défaut le plus répandu.";
        else if (changements <= 17) verdict = "Votre suite change rarement de face : elle contient plus de longues séries qu'une vraie pièce n'en produit.";
        else verdict = "Votre suite ressemble à une vraie : nombre de changements et longueur des séries sont plausibles. C'est plus rare qu'on ne le croit.";
        zone.appendChild(el("p", "verdict", verdict));

        ajouterExplication(zone, "Ce que montre cet atelier", [
          "Quand on demande d'inventer une suite aléatoire, la plupart des gens changent trop souvent de face et évitent les longues séries, qui leur paraissent « trop régulières » pour être dues au hasard (synthèses de Wagenaar, 1972, et de Falk et Konold, 1997).",
          "C'est la même intuition qui fait croire qu'après cinq « pile », « face » est plus probable : l'erreur du joueur. Une pièce n'a pas de mémoire.",
          "Ce défaut est utilisé pour repérer des données inventées : des suites trop régulières sont un indice de fraude."
        ], [["#biais/erreur-du-joueur", "Erreur du joueur"], ["#chiffres/hasard", "Atelier : le vrai hasard"]]);
        boutonRejouer(zone, () => JEUX.find(j => j.id === "ecrire-hasard").lancer(zone), "Recommencer");
      }
    }
  },

  // ---------------------------------------------------------------
  {
    id: "correlation",
    section: "perception",
    picto: "correlation",
    couleur: "#1f8a70",
    duree: "3 min",
    titre: "Corrélation à l'œil",
    resume: "Huit nuages de points : estimez le coefficient de corrélation, de −1 à +1. À quoi ressemble une corrélation de 0,3 ?",
    lancer(zone) {
      // Niveaux : 1, grands nuages (70 points), corrélations bien distinctes ; 2, 40 points ; 3, 25 points,
      // corrélations moyennes et proches les unes des autres, et souvent une valeur extrême à contre-courant.
      // 4, 20 points, et souvent une valeur extrême, à contre-courant ou dans le prolongement ; 5, des nuages où r
      // lui-même trompe : un lien fort mais courbe (r faible), ou deux groupes de tendance inverse à l'ensemble.
      // Le r affiché est toujours calculé exactement sur les points dessinés, valeur extrême comprise.
      deroulerNiveaux(zone, {
        id: "correlation", n: 8, libelle: "Nuage", relancer: () => JEUX.find(j => j.id === "correlation").lancer(zone),
        estJuste: x => Math.abs(x.estime - x.reel) <= 0.1, points: x => x.points, max: 2,
        tirer: niveau => {
          const signeAuHasard = Math.random() < 0.3 ? -1 : 1;
          if (niveau === 1) return { cible: signeAuHasard * melanger([0.05, 0.3, 0.6, 0.9])[0], n: 70 };
          if (niveau === 2) return { cible: signeAuHasard * melanger([0.2, 0.45, 0.6, 0.75])[0], n: 40 };
          if (niveau === 3) return { cible: signeAuHasard * (0.3 + 0.05 * Math.floor(Math.random() * 9)), n: 25, extreme: Math.random() < 0.7 };
          const moyenne = signeAuHasard * (0.25 + 0.05 * Math.floor(Math.random() * 11));
          const extreme = Math.random() < 0.8 ? (Math.random() < 0.5 ? "contre" : "prolongement") : false;
          if (niveau === 4 || Math.random() < 0.2) return { cible: moyenne, n: 20, extreme };
          return { cible: signeAuHasard, n: 30, forme: Math.random() < 0.5 ? "courbe" : "groupes" };
        }
      }, (tirage, zone, fini, niveau) => {
        const cible = tirage.cible;
        const points = tirage.forme ? nuageForme(tirage.forme, tirage.n, Math.sign(cible)) : nuageCorrele(cible, tirage.n);
        // Valeur extrême : un point loin du nuage, à l'opposé de la tendance (ou, au niveau 4, parfois dans son prolongement)
        if (tirage.extreme) points.push([2.8, (tirage.extreme === "prolongement" ? 2.8 : -2.8) * Math.sign(cible || 1)]);
        const r = correlationDe(points);
        zone.appendChild(el("p", "consigne", "Estimez la corrélation"));
        if (niveau <= 2) zone.appendChild(paragraphe("La corrélation r mesure à quel point les points s'alignent : +1 s'ils forment une ligne qui monte, −1 une ligne qui descend, 0 s'ils n'ont aucune tendance. Placez le curseur, puis validez.", "source"));
        const graphe = dessinCorrelation(points);
        zone.appendChild(graphe);
        const affichage = el("p", "valeur-curseur");
        const curseur = el("input", "curseur");
        curseur.type = "range";
        curseur.min = -100;
        curseur.max = 100;
        curseur.step = 5;
        curseur.value = 0;
        curseur.setAttribute("aria-label", "Coefficient de corrélation estimé");
        const lire = () => curseur.value / 100;
        const maj = () => { affichage.textContent = typo(T("Votre estimation : r = {0}", signe(Number(lire().toFixed(2))))); };
        curseur.addEventListener("input", maj);
        maj();
        const reperes = el("div", "reperes-curseur");
        ["−1", "0", "+1"].forEach(t => reperes.appendChild(el("span", null, t)));
        const valider = el("button", "bouton large", "Valider");
        valider.dataset.valider = "1";
        zone.append(affichage, curseurAvecBoutons(curseur, 5, affichage), reperes, valider);
        valider.addEventListener("click", () => {
          valider.remove();
          curseur.disabled = true;
          const erreur = Math.abs(lire() - r);
          const points3 = erreur <= 0.1 ? 2 : erreur <= 0.2 ? 1 : 0;
          tracerDroite(graphe, points);
          const retour = el("div", "retour-quiz");
          retour.appendChild(el("p", "verdict " + (points3 ? "juste" : "faux"), T("Corrélation réelle : r = {0}.", signe(Number(r.toFixed(2))))));
          retour.appendChild(paragraphe(T("Écart : {0}.", fr(Number(erreur.toFixed(2)))) + " " + T(["Plus de 0,2 d'écart : aucun point.", "Moins de 0,2 d'écart : 1 point.", "Moins de 0,1 d'écart : 2 points."][points3]) +
            " " + T("La droite tracée est celle qui résume le mieux le nuage (moindres carrés).") + (Math.abs(r) < 0.5 ? " " + T("Avec r = {0}, la droite n'explique que {1} % de la dispersion.", signe(Number(r.toFixed(2))), Math.round(100 * r * r)) : "")));
          if (tirage.extreme === "prolongement") retour.appendChild(paragraphe(T("Le point isolé, dans le prolongement du nuage, renforce r : sans lui, r = {0}.", signe(Number(correlationDe(points.slice(0, -1)).toFixed(2))))));
          if (tirage.extreme === "contre") retour.appendChild(paragraphe(T("Le point isolé, à contre-courant, affaiblit r : sans lui, r = {0}.", signe(Number(correlationDe(points.slice(0, -1)).toFixed(2))))));
          if (tirage.forme === "courbe") retour.appendChild(paragraphe("Le lien entre les deux variables est fort, mais il est courbe : r ne mesure que l'alignement sur une droite. Un r faible ne veut donc pas dire « pas de lien »."));
          if (tirage.forme === "groupes") {
            const moitie = points.length / 2;
            retour.appendChild(paragraphe(T("Le nuage réunit deux groupes. Dans chacun, la tendance est inverse de l'ensemble (r = {0} et r = {1}) : mélanger deux groupes peut renverser une corrélation, c'est le paradoxe de Simpson.",
              signe(Number(correlationDe(points.slice(0, moitie)).toFixed(2))), signe(Number(correlationDe(points.slice(moitie)).toFixed(2))))));
          }
          zone.appendChild(retour);
          fini({ estime: lire(), reel: r, points: points3 }, retour);
        });
      }, resultats => {
        const total = resultats.reduce((s, x) => s + x.points, 0);
        afficherScore(zone, "correlation", total, resultats.length * 2);
        const erreurMoyenne = resultats.reduce((s, x) => s + Math.abs(x.estime - x.reel), 0) / resultats.length;
        zone.appendChild(paragraphe(T("Écart moyen : {0}.", fr(Number(erreurMoyenne.toFixed(2))))));
        // Message : les estimations sont-elles plus loin de zéro (liens vus plus forts) ou plus près (liens vus plus faibles) ?
        const biaisForce = resultats.reduce((s, x) => s + Math.abs(x.estime) - Math.abs(x.reel), 0) / resultats.length;
        zone.appendChild(messageGraphique(biaisForce > 0.05 ? T("Vous voyez des liens plus forts qu'ils ne sont : vos estimations s'éloignent de zéro de {0} de plus que la réalité, en moyenne.", fr(Number(biaisForce.toFixed(2))))
          : biaisForce < -0.05 ? T("Vous voyez des liens plus faibles qu'ils ne sont : vos estimations sont plus proches de zéro que la réalité, de {0} en moyenne.", fr(Number((-biaisForce).toFixed(2))))
          : T("Vos points suivent la diagonale : vous jugez bien la force des liens.")));
        zone.appendChild(grapheEstimations(resultats));
        zone.appendChild(paragraphe("Chaque point est un nuage : en abscisse la vraie corrélation, en ordonnée votre estimation. Sur la diagonale, l'estimation est exacte.", "source"));
        ajouterExplication(zone, "Ce que montre ce jeu", [
          "Le coefficient r mesure à quel point un nuage s'aligne sur une droite : 0 pour aucune relation linéaire, +1 ou −1 pour un alignement parfait. Son carré, r², indique la part de la dispersion « expliquée » par la droite : r = 0,5 n'en explique que 25 %.",
          "Une corrélation, même forte, ne dit rien de la cause : les deux variables peuvent dépendre d'une troisième, ou l'effet aller dans l'autre sens."
        ], [["#sophismes/correlation", "Corrélation et causalité"], ["#biais/regression-moyenne", "Régression vers la moyenne"]], [
          "Les relations étudiées en sciences humaines sont souvent faibles : sur un siècle de psychologie sociale, l'effet typique correspond à r ≈ 0,21 (Richard, Bond et Stokes-Zoota, 2003). À l'œil, un tel nuage paraît presque informe.",
          "La présentation influence le jugement : un même nuage paraît plus corrélé quand on élargit les axes et qu'il occupe une plus petite partie du cadre (Cleveland, Diaconis et McGill, 1982).",
          "Une seule valeur extrême peut beaucoup changer r, surtout dans un petit nuage : un point isolé à contre-courant l'affaiblit nettement, un point isolé dans le prolongement le renforce. Au niveau 3, certains nuages en contiennent un : il faut le compter, comme le fait le calcul.",
          "Aux niveaux 4 et 5, r lui-même peut tromper : un lien fort mais courbe donne un r faible, et deux groupes réunis peuvent afficher une tendance opposée à celle de chacun (paradoxe de Simpson). D'où la règle : toujours regarder le nuage avant de croire le coefficient."
        ]);
        boutonRejouer(zone, () => JEUX.find(j => j.id === "correlation").lancer(zone));
      }, "Nuage");
    }
  },

  // ---------------------------------------------------------------
  {
    id: "graphiques",
    section: "perception",
    picto: "graphique",
    couleur: "#b8741a",
    duree: "4 min",
    titre: "Graphiques trompeurs",
    resume: "Axe tronqué, fenêtre choisie, double échelle, moyenne trompeuse… Huit graphiques à lire sans se faire piéger.",
    lancer(zone) {
      // Niveau 3 : deux graphiques sur huit (2e et 6e) combinent deux procédés, à trouver tous les deux ; deux doubles
      // tirés parmi trois, chacun une fois au plus par partie, et leurs graphiques ne reviennent pas parmi les questions simples
      const doubles = melanger(Object.keys(DOUBLES_PIEGES));
      deroulerNiveaux(zone, {
        id: "graphiques", n: 8, relancer: () => JEUX.find(j => j.id === "graphiques").lancer(zone),
        // Niveaux 4 et 5 : tous les pièges, sans distinction de niveau ; on nomme le ou les procédés
        tirer: (niveau, i) => niveau >= 4
          ? (x => Object.assign(x.creer(), { id: x.id, nommer: niveau }))(tirerSelonNiveau("graphiques-procedes", PIEGES_GRAPHIQUES, 1, niveau, x => x.id, () => niveau)[0])
          : niveau === 3 && i % 4 === 1
          ? (id => Object.assign(PIEGES_GRAPHIQUES.find(x => x.id === id).creer(), { double: id }))(doubles[(i - 1) / 4])
          : melangerOptions(tirerSelonNiveau("graphiques", niveau === 3 ? PIEGES_GRAPHIQUES.filter(x => !DOUBLES_PIEGES[x.id]) : PIEGES_GRAPHIQUES, 1, niveau, x => x.id)[0].creer())
      }, (p, zone, fini) => {
        if (p.double) return afficherDoublePiege(p, zone, fini);
        if (p.nommer) return afficherProcedesNiveau(p, zone, fini, p.nommer);
        zone.appendChild(el("p", "consigne", p.titre));
        const figure = el("figure", "figure-piege");
        figure.appendChild(p.trompeur());
        figure.appendChild(el("figcaption", null, p.legende || "Données fictives."));
        zone.appendChild(figure);
        zone.appendChild(el("p", "cas", p.question));
        const boutons = p.options.map((texte, k) => {
          const b = boutonChoix(texte, k);
          b.addEventListener("click", () => {
            boutons.forEach(x => { x.disabled = true; });
            boutons[p.juste].classList.add("juste");
            if (k !== p.juste) b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict " + (k === p.juste ? "juste" : "faux"), T(k === p.juste ? "Juste." : "Non.") + " " + T(p.piege)));
            if (p.honnete) {
              const f = el("figure", "figure-piege honnete");
              if (p.verite) f.appendChild(messageGraphique(p.verite));
              f.appendChild(p.honnete());
              f.appendChild(el("figcaption", null, "Les mêmes données, présentées honnêtement."));
              retour.appendChild(f);
            }
            retour.appendChild(paragraphe(p.explication));
            zone.appendChild(retour);
            fini(k === p.juste, retour);
          });
          zone.appendChild(b);
          return b;
        });
      }, resultats => {
        const bonnes = resultats.filter(Boolean).length;
        afficherScore(zone, "graphiques", bonnes, resultats.length);
        ajouterExplication(zone, "Se méfier des graphiques", [
          "Un graphique n'est jamais neutre : le choix de l'axe, de la période, de l'échelle et de l'indicateur change l'impression produite, sans qu'aucun chiffre soit faux.",
          "Quelques réflexes : regarder où commence l'axe vertical, chercher la période complète, vérifier si l'on compare des valeurs absolues ou relatives, des points de pourcentage ou des pourcentages, une moyenne ou une médiane.",
          "Références : Darrell Huff, « Comment mentir avec les statistiques » (1954) ; Alberto Cairo, « How Charts Lie » (2019)."
        ], [["#sophismes/cherry-picking", "Cueillette de cerises"], ["#biais/cadrage", "Effet de cadrage"]]);
        boutonRejouer(zone, () => JEUX.find(j => j.id === "graphiques").lancer(zone));
      }, "Graphique");
    }
  }
);

// ===================== Illusions d'optique =====================

// Figures réglables de « L'illusion qui résiste » : nom du bilan, origine (auteur et date, vérifiés : illusions.js pour
// Müller-Lyer, Ebbinghaus, Fick, Jastrow et Chevreul ; tests/propositions-illusions-reglables.md pour Ponzo et Delbœuf),
// consigne et explication. L'élément réglable est toujours à droite ou en bas.
// Delbœuf, 1865 : vérifié via Nicolas (American Journal of Psychology, 1995, PMID 8585601) et Urale et Schwarzkopf
// (Perception, 2023, PMC10291393), qui citent Delbœuf, Bulletins de l'Académie royale de Belgique, 19, 1865 (et non 1892).
// Ponzo : aucun découvreur affiché. Ponzo n'a pas découvert l'illusion qui porte son nom (Bertamini et Wade,
// Perception, 2023, PMID 37248612 ; Bertamini 2023, PMC10607661 : un seul auteur, d'où la prudence) ; « dite de Ponzo ».
// Usage de 1912 : vérifié via Bertamini (2023, PMC10607661) et Mruczek et al. (Frontiers in Human Neuroscience, 2022,
// PMC9519898), qui citent Ponzo (1912), Arch. ital. biol., 58, 327-329, non lu (tests/propositions-a-verifier-18.md).
const FIGURES_ILLUSION = {
  muller: { nom: "Müller-Lyer (traits)", origine: "Müller-Lyer (1889)",
    consigne: "Déplacez le curseur jusqu'à ce que le trait du bas paraisse exactement aussi long que celui du haut." },
  ebbinghaus: { nom: "Ebbinghaus (cercles)", origine: "Ebbinghaus (fin du XIXe siècle)",
    consigne: "Réglez le cercle central de droite pour qu'il paraisse exactement de la même taille que celui de gauche.",
    explication: "Entouré de grands cercles, un cercle paraît plus petit ; entouré de petits, il paraît plus grand. C'est l'illusion d'Ebbinghaus : notre perception des tailles est relative à l'entourage." },
  verticale: { nom: "Verticale-horizontale", origine: "l'illusion verticale-horizontale (Fick, 1851)",
    consigne: "Réglez la hauteur du trait vertical pour qu'il paraisse exactement aussi long que le trait horizontal.",
    explication: "Un trait vertical paraît plus long qu'un trait horizontal de même longueur, surtout quand il coupe celui-ci en son milieu. C'est l'illusion verticale-horizontale." },
  ponzo: { nom: "Ponzo (rails)", origine: "l'illusion dite de Ponzo",
    consigne: "Réglez le trait du bas pour qu'il paraisse exactement aussi long que celui du haut.",
    explication: "Deux traits de même longueur, placés entre deux lignes qui se rapprochent comme des rails vus au loin : celui qui est près du point de rencontre paraît plus long. C'est l'illusion dite de Ponzo. Elle porte le nom de Mario Ponzo, qui s'en servit en 1912 pour étudier pourquoi la Lune et le Soleil paraissent plus grands à l'horizon." },
  delboeuf: { nom: "Delbœuf (anneau)", origine: "Delbœuf (1865)",
    consigne: "Réglez le disque de droite pour qu'il paraisse exactement de la même taille que celui de gauche, entouré d'un anneau.",
    explication: "Un cercle entouré d'un anneau proche paraît plus grand qu'un cercle identique laissé seul. C'est l'illusion de Delbœuf, cousine de celle d'Ebbinghaus." },
  jastrow: { nom: "Jastrow (arcs)", origine: "Jastrow (1892)",
    consigne: "Réglez la forme du bas pour qu'elle paraisse exactement de la même taille que celle du haut.",
    explication: "Les deux formes sont identiques : le bord court de celle du haut, posé contre le bord long de celle du bas, fait paraître celle-ci plus grande. C'est l'illusion de Jastrow." },
  contraste: { nom: "Contraste simultané (gris)", origine: "le contraste simultané (Chevreul, 1839)",
    consigne: "Réglez le carré de droite pour que son gris paraisse exactement le même que celui du carré de gauche.",
    explication: "Sur un fond sombre, un gris paraît plus clair ; sur un fond clair, plus sombre. Pour égaler à l'œil le carré de gauche, on tend donc à trop éclaircir celui de droite. C'est le contraste simultané, décrit par Chevreul." }
};

function consigneIllusion(e) {
  return FIGURES_ILLUSION[e.figure].consigne;
}

function explicationIllusion(e, ecart) {
  if (e.figure === "muller") return Math.abs(ecart) < 0.04 ? T("Les deux traits horizontaux sont de même longueur : les pointes tournées vers l'extérieur allongent le trait, celles tournées vers l'intérieur le raccourcissent. C'est l'illusion de Müller-Lyer (1889).") : T("Les deux traits horizontaux auraient dû être de même longueur : les pointes tournées vers l'extérieur allongent le trait, celles tournées vers l'intérieur le raccourcissent. C'est l'illusion de Müller-Lyer (1889).");
  return FIGURES_ILLUSION[e.figure].explication;
}

// Construit une figure réglable : regler(t) avec t entre 0 et 1, reveler() renvoie l'écart relatif
function figureIllusion(e) {
  const s = svg("svg", { viewBox: "0 0 320 200", class: "illusion", role: "img", "aria-label": "Figure à régler" });
  const encre = { class: "illusion-trait" };
  if (e.figure === "muller") {
    const L = 150;
    // En haut : pointes vers l'extérieur (le trait paraît plus long), sauf figure inversée
    const haut = { y: 62, long: L, exterieur: !e.inverse };
    const bas = { y: 142, long: L, exterieur: !!e.inverse };
    const groupes = [haut, bas].map(t => {
      const g = svg("g");
      s.appendChild(g);
      return g;
    });
    const dessiner = () => {
      [haut, bas].forEach((t, k) => {
        const g = groupes[k];
        g.replaceChildren();
        const x1 = 160 - t.long / 2, x2 = 160 + t.long / 2;
        g.appendChild(svg("line", Object.assign({ x1, y1: t.y, x2, y2: t.y }, encre)));
        const d = t.exterieur ? -1 : 1;            // sens des pointes
        [[x1, 1], [x2, -1]].forEach(([x, cote]) => {
          [-1, 1].forEach(v => g.appendChild(svg("line", Object.assign({ x1: x, y1: t.y, x2: x + d * cote * 20, y2: t.y + v * 16, class: "illusion-trait ailette" }))));
        });
      });
    };
    return {
      svg: s,
      regler(t) { bas.long = 70 + 190 * t; dessiner(); },
      reveler() {
        s.classList.add("revelee");
        [160 - L / 2, 160 + L / 2].forEach(x => s.appendChild(svg("line", { x1: x, y1: 40, x2: x, y2: 165, class: "illusion-guide" })));
        return (bas.long - L) / L;
      }
    };
  }
  if (e.figure === "ebbinghaus") {
    const R = 17;
    const gauche = svg("g"), droite = svg("g");
    s.append(gauche, droite);
    // À gauche : cercle central entouré de grands cercles
    gauche.appendChild(svg("circle", { cx: 82, cy: 100, r: R, class: "illusion-disque" }));
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      gauche.appendChild(svg("circle", { cx: 82 + 52 * Math.cos(a), cy: 100 + 52 * Math.sin(a), r: 25, class: "illusion-entourage ailette" }));
    }
    // À droite : cercle central réglable entouré de petits cercles
    const centre = svg("circle", { cx: 242, cy: 100, r: R, class: "illusion-disque" });
    droite.appendChild(centre);
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      droite.appendChild(svg("circle", { cx: 242 + 33 * Math.cos(a), cy: 100 + 33 * Math.sin(a), r: 7, class: "illusion-entourage ailette" }));
    }
    let r = R;
    return {
      svg: s,
      regler(t) { r = 9 + 17 * t; centre.setAttribute("r", r); },
      reveler() {
        s.classList.add("revelee");
        s.appendChild(svg("circle", { cx: 242, cy: 100, r: R, class: "illusion-guide-cercle" }));
        return (r - R) / R;
      }
    };
  }
  if (e.figure === "ponzo") {
    // Deux rails qui se rejoignent vers le haut ; trait du haut fixe (près du point de rencontre), trait du bas réglable
    const L = 50, yHaut = 55, yBas = 160;
    s.append(svg("line", Object.assign({ x1: 70, y1: 190, x2: 148, y2: 10 }, encre, { class: "illusion-trait ailette" })),
      svg("line", Object.assign({ x1: 250, y1: 190, x2: 172, y2: 10 }, encre, { class: "illusion-trait ailette" })),
      svg("line", Object.assign({ x1: 160 - L / 2, y1: yHaut, x2: 160 + L / 2, y2: yHaut }, encre)));
    const bas = svg("line", Object.assign({ y1: yBas, y2: yBas }, encre));
    s.appendChild(bas);
    let long = L;
    return {
      svg: s,
      regler(t) { long = 25 + 75 * t; bas.setAttribute("x1", 160 - long / 2); bas.setAttribute("x2", 160 + long / 2); },
      reveler() {
        s.classList.add("revelee");
        [160 - L / 2, 160 + L / 2].forEach(x => s.appendChild(svg("line", { x1: x, y1: yHaut - 12, x2: x, y2: yBas + 12, class: "illusion-guide" })));
        return (long - L) / L;
      }
    };
  }
  if (e.figure === "delboeuf") {
    // À gauche, un disque entouré d'un anneau proche ; à droite, un disque seul, réglable
    const R = 22;
    s.append(svg("circle", { cx: 90, cy: 100, r: R, class: "illusion-disque" }), svg("circle", { cx: 90, cy: 100, r: 31, class: "illusion-anneau ailette" }));
    const seul = svg("circle", { cx: 230, cy: 100, r: R, class: "illusion-disque" });
    s.appendChild(seul);
    let r = R;
    return {
      svg: s,
      regler(t) { r = 12 + 22 * t; seul.setAttribute("r", r); },
      reveler() {
        s.classList.add("revelee");
        s.appendChild(svg("circle", { cx: 230, cy: 100, r: R, class: "illusion-guide-cercle" }));
        return (r - R) / R;
      }
    };
  }
  if (e.figure === "jastrow") {
    // Deux portions d'anneau (arc extérieur de rayon 130, intérieur de 80, à l'échelle k) : celle du haut fixe, celle
    // du bas réglable, posée sous le bord court de la première. Même dessin que l'illusion du jour (illusions.js)
    const forme = (y, k, classe) => svg("path", { class: classe, d: "M" + (160 - 65 * k) + " " + y + "A" + 130 * k + " " + 130 * k + " 0 0 1 " + (160 + 65 * k) + " " + y
      + "L" + (160 + 40 * k) + " " + (y + 25 * k) + "A" + 80 * k + " " + 80 * k + " 0 0 0 " + (160 - 40 * k) + " " + (y + 25 * k) + "Z" });
    const yBas = 112;
    s.appendChild(forme(52, 1, "ill-forme"));
    let k = 1, bas = forme(yBas, k, "ill-forme");
    s.appendChild(bas);
    return {
      svg: s,
      regler(t) { k = 0.7 + 0.6 * t; const neuf = forme(yBas, k, "ill-forme"); bas.replaceWith(neuf); bas = neuf; },
      reveler() {
        s.classList.add("revelee");
        s.appendChild(forme(yBas, 1, "illusion-guide-forme"));
        return k - 1;
      }
    };
  }
  if (e.figure === "contraste") {
    // Deux fonds, sombre et clair (couleurs fixes, quel que soit le thème) ; carré de gauche au gris de référence,
    // carré de droite réglable du plus sombre au plus clair (variable CSS --gris : pas de style en ligne)
    const REF = [138, 131, 120];
    s.append(svg("rect", { x: 20, y: 30, width: 140, height: 140, class: "ill-fond-sombre" }), svg("rect", { x: 160, y: 30, width: 140, height: 140, class: "ill-fond-clair" }),
      svg("rect", { x: 65, y: 75, width: 50, height: 50, class: "ill-gris" }));
    const regle = svg("rect", { x: 205, y: 75, width: 50, height: 50, class: "illusion-gris-regle" });
    s.appendChild(regle);
    let f = 1;
    return {
      svg: s,
      regler(t) { f = 0.6 + 0.8 * t; regle.style.setProperty("--gris", "rgb(" + REF.map(c => Math.min(255, Math.round(c * f))).join(", ") + ")"); },
      reveler() {
        s.classList.add("revelee");
        // Le gris de référence, prolongé jusque dans le carré réglé : la différence se voit sans les fonds
        s.appendChild(svg("rect", { x: 115, y: 94, width: 115, height: 12, class: "ill-gris illusion-pont" }));
        return f - 1;
      }
    };
  }
  // Illusion verticale-horizontale : un T renversé
  const L = 150;
  s.appendChild(svg("line", Object.assign({ x1: 160 - L / 2, y1: 180, x2: 160 + L / 2, y2: 180 }, encre)));
  const verticale = svg("line", Object.assign({ x1: 160, y1: 180, x2: 160, y2: 180 - L }, encre));
  s.appendChild(verticale);
  let h = L;
  return {
    svg: s,
    regler(t) { h = 80 + 100 * t; verticale.setAttribute("y2", 180 - h); },
    reveler() {
      s.classList.add("revelee");
      // Le trait horizontal, redressé à côté du vertical, pour comparer
      s.appendChild(svg("line", { x1: 196, y1: 180, x2: 196, y2: 180 - L, class: "illusion-guide" }));
      return (h - L) / L;
    }
  };
}

// ===================== Hasard =====================

const nuageHasard = n => Array.from({ length: n }, () => [Math.random(), Math.random()]);

// Points « trop bien répartis » : un nouveau point ne peut pas être trop près des autres
// facteur : écart minimal imposé entre les points ; plus il est petit, moins le nuage « trop régulier » se repère
function nuageRegulier(n, facteur = 0.85) {
  let distance = facteur / Math.sqrt(n);
  for (;;) {
    const points = [];
    for (let essai = 0; essai < 6000 && points.length < n; essai++) {
      const p = [Math.random(), Math.random()];
      if (points.every(q => (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2 > distance * distance)) points.push(p);
    }
    if (points.length === n) return points;
    distance *= 0.92;
  }
}

const suiteHasard = n => Array.from({ length: n }, () => (Math.random() < 0.5 ? 1 : 0));

// Suite « humaine » : on change de face 2 fois sur 3 au lieu d'une fois sur 2
// alternance : probabilité de changer de face, au lieu de 1/2 pour une vraie pièce
// Le vrai hasard, par niveau : plus les nuages et les suites sont petits, et moins les imitations sont caricaturales,
// plus il est difficile de les distinguer. Chaque niveau reste faisable mieux qu'au hasard : voir tauxObservateur().
const PARAMETRES_HASARD = {
  1: { points: 40, ecart: 0.85, suite: 30, alternance: 0.67 },
  2: { points: 32, ecart: 0.7, suite: 24, alternance: 0.63 },
  3: { points: 25, ecart: 0.6, suite: 20, alternance: 0.6 },
  // Niveaux 4 et 5 : la règle de l'observateur réussit encore 71 % et 64 % des suites (simulation, 20 000 essais) ;
  // les nuages imités respectent un écart minimal plus faible, donc se distinguent moins à l'œil
  4: { points: 20, ecart: 0.45, suite: 16, alternance: 0.6 },
  5: { points: 16, ecart: 0.35, suite: 12, alternance: 0.58 }
};

// Taux de réussite d'un observateur qui applique une règle simple, estimé par simulation :
// pour les suites, choisir celle qui change le moins souvent de face ; pour les nuages, celui dont les deux points
// les plus proches le sont le plus (le hasard forme des grappes). Égalité : pile ou face.
function tauxObservateur(p, type, essais = 400) {
  let bons = 0;
  const changementsDe = s => s.reduce((t, x, k) => t + (k && x !== s[k - 1] ? 1 : 0), 0);
  const plusProches = pts => Math.min(...pts.flatMap((a, i) => pts.slice(i + 1).map(b => Math.hypot(a[0] - b[0], a[1] - b[1]))));
  for (let k = 0; k < essais; k++) {
    let a, b;
    if (type === "suite") { a = changementsDe(suiteHasard(p.suite)); b = changementsDe(suiteHumaine(p.suite, p.alternance)); }
    else { b = plusProches(nuageRegulier(p.points, p.ecart)); a = plusProches(nuageHasard(p.points)); }
    bons += a < b ? 1 : a === b ? 0.5 : 0;
  }
  return bons / essais;
}

function suiteHumaine(n, alternance = 0.67) {
  const s = [Math.random() < 0.5 ? 1 : 0];
  while (s.length < n) s.push(Math.random() < alternance ? 1 - s[s.length - 1] : s[s.length - 1]);
  return s;
}

function dessinNuage(points) {
  const s = svg("svg", { viewBox: "0 0 160 160", class: "nuage-petit", role: "img", "aria-label": "Nuage de points" });
  s.appendChild(svg("rect", { x: 0, y: 0, width: 160, height: 160, class: "graphe-fond" }));
  points.forEach(([x, y]) => s.appendChild(svg("circle", { cx: 6 + 148 * x, cy: 6 + 148 * y, r: 3.2, class: "point-nuage" })));
  return s;
}

function statsNuage(points) {
  const cases = Array(16).fill(0);
  points.forEach(([x, y]) => { cases[Math.min(3, Math.floor(x * 4)) + 4 * Math.min(3, Math.floor(y * 4))]++; });
  return { cases, vides: cases.filter(c => c === 0).length, grappes: cases.filter(c => c >= 5).length };
}

// Superpose la grille 4 × 4 : cases vides et grappes mises en évidence
function quadriller(s, points) {
  const { cases } = statsNuage(points);
  cases.forEach((c, k) => {
    const x = 6 + 37 * (k % 4), y = 6 + 37 * Math.floor(k / 4);
    if (c === 0 || c >= 5) s.insertBefore(svg("rect", { x, y, width: 37, height: 37, class: c === 0 ? "case-vide" : "case-grappe" }), s.children[1]);
  });
  for (let k = 1; k < 4; k++) {
    s.appendChild(svg("line", { x1: 6 + 37 * k, y1: 6, x2: 6 + 37 * k, y2: 154, class: "grille-nuage" }));
    s.appendChild(svg("line", { x1: 6, y1: 6 + 37 * k, x2: 154, y2: 6 + 37 * k, class: "grille-nuage" }));
  }
}

// ===================== Corrélation =====================

// Nuages des niveaux 4 et 5, où r trompe. sens : +1 ou −1, sens de la tendance d'ensemble.
// « courbe » : y dépend fortement de x, mais en arc (parabole) ; r reste faible.
// « groupes » : deux groupes décalés dans le sens de la tendance, chacun de pente opposée ; les n/2 premiers points
// forment le premier groupe (le retour calcule r dans chaque groupe).
function nuageForme(forme, n, sens) {
  if (forme === "courbe") {
    const penche = sens * (0.05 + 0.1 * Math.random());
    // x répartis régulièrement (avec un léger désordre) : un tirage déséquilibré inclinerait l'arc et gonflerait r
    return Array.from({ length: n }, (_, k) => {
      const x = -2 + 4 * (k + 0.2 + 0.6 * Math.random()) / n;
      return [x, -0.6 * x * x + penche * x + 0.3 * gauss()];
    });
  }
  return Array.from({ length: n }, (_, k) => {
    const c = k < n / 2 ? -1.2 : 1.2, x = c + 0.5 * gauss();
    return [x, sens * c - sens * 0.7 * (x - c) + 0.25 * gauss()];
  });
}

// Nuage de n points de corrélation proche de r (variables normales)
function nuageCorrele(r, n) {
  return Array.from({ length: n }, () => {
    const x = gauss();
    return [x, r * x + Math.sqrt(1 - r * r) * gauss()];
  });
}

// Échelles d'un nuage : chaque axe couvre l'étendue des données, avec une marge
function echellesNuage(points) {
  const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
  const bornes = t => { const a = Math.min(...t), b = Math.max(...t), m = (b - a) * 0.08; return [a - m, b + m]; };
  const [x0, x1] = bornes(xs), [y0, y1] = bornes(ys);
  return { x: v => 20 + 270 * (v - x0) / (x1 - x0), y: v => 270 - 250 * (v - y0) / (y1 - y0), x0, x1 };
}

function dessinCorrelation(points) {
  const s = svg("svg", { viewBox: "0 0 300 290", class: "graphe", role: "img", "aria-label": "Nuage de points" });
  const e = echellesNuage(points);
  s.appendChild(svg("rect", { x: 20, y: 20, width: 270, height: 250, class: "graphe-fond" }));
  s.appendChild(svg("path", { d: "M20 20V270H290", class: "sch-trait" }));
  points.forEach(([x, y]) => s.appendChild(svg("circle", { cx: e.x(x), cy: e.y(y), r: 3.6, class: "graphe-point" })));
  return s;
}

// Droite des moindres carrés, tracée sur le nuage
function tracerDroite(s, points) {
  const n = points.length;
  const mx = points.reduce((a, p) => a + p[0], 0) / n, my = points.reduce((a, p) => a + p[1], 0) / n;
  let sxy = 0, sxx = 0;
  points.forEach(([x, y]) => { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; });
  const pente = sxy / sxx;
  const e = echellesNuage(points);
  let [xa, ya, xb, yb] = [e.x(e.x0), e.y(my + pente * (e.x0 - mx)), e.x(e.x1), e.y(my + pente * (e.x1 - mx))];
  // La droite s'arrête au bord du graphique (y de 20 à 270) plutôt que d'en sortir
  const couper = (y, yAutre, x, xAutre) => {
    const borne = y < 20 ? 20 : y > 270 ? 270 : y;
    return borne === y ? [x, y] : [x + (xAutre - x) * (borne - y) / (yAutre - y), borne];
  };
  [xa, ya] = couper(ya, yb, xa, xb);
  [xb, yb] = couper(yb, ya, xb, xa);
  s.appendChild(svg("line", { x1: xa, y1: ya, x2: xb, y2: yb, class: "droite-regression" }));
}

// Bilan : estimation de l'utilisateur en fonction de la vraie corrélation
function grapheEstimations(resultats) {
  const s = svg("svg", { viewBox: "0 0 300 300", class: "graphe", role: "img", "aria-label": "Vos estimations comparées aux vraies corrélations" });
  const p = v => 30 + 250 * (v + 1) / 2;
  s.appendChild(svg("rect", { x: 30, y: 20, width: 250, height: 250, class: "graphe-fond" }));
  [-1, -0.5, 0, 0.5, 1].forEach(v => {
    s.appendChild(svg("line", { x1: p(v), y1: 20, x2: p(v), y2: 270, class: "graphe-grille" }));
    s.appendChild(svg("line", { x1: 30, y1: 290 - p(v), x2: 280, y2: 290 - p(v), class: "graphe-grille" }));
    s.appendChild(texteSvg(p(v), 284, signe(v), { class: "graphe-texte", "text-anchor": "middle" }));
    s.appendChild(texteSvg(25, 294 - p(v), signe(v), { class: "graphe-texte", "text-anchor": "end" }));
  });
  s.appendChild(svg("line", { x1: p(-1), y1: 290 - p(-1), x2: p(1), y2: 290 - p(1), class: "graphe-diagonale" }));
  resultats.forEach(r => s.appendChild(svg("circle", { cx: p(r.reel), cy: 290 - p(r.estime), r: 5, class: "graphe-point" })));
  return s;
}

// ===================== Graphiques trompeurs =====================

// Graphique en barres. barres : [{ libelle, valeur, forte }] ; min et max : bornes de l'axe vertical
function grapheBarres(barres, min, max, options = {}) {
  // Quatre unités de marge à gauche et à droite : les graduations longues (« 54,25 % ») restent dans le cadre
  const s = svg("svg", { viewBox: "-4 0 308 210", class: "graphe graphe-barres", role: "img", "aria-label": options.titre || "Graphique en barres" });
  const y = v => 180 - 160 * (v - min) / (max - min);
  s.appendChild(svg("rect", { x: 44, y: 20, width: 246, height: 160, class: "graphe-fond" }));
  const pas = options.pas || (max - min) / 4;
  for (let v = min; v <= max + 1e-9; v += pas) {
    s.appendChild(svg("line", { x1: 44, y1: y(v), x2: 290, y2: y(v), class: "graphe-grille" }));
    s.appendChild(texteSvg(38, y(v) + 3.5, fr(Number(v.toFixed(2))) + (options.unite || ""), { class: "graphe-texte", "text-anchor": "end" }));
  }
  const largeur = 246 / barres.length;
  barres.forEach((b, k) => {
    const x = 44 + largeur * k + largeur * 0.22;
    const haut = y(Math.max(min, b.valeur));
    s.appendChild(svg("rect", { x, y: haut, width: largeur * 0.56, height: Math.max(0, 180 - haut), class: b.forte ? "barre-svg forte" : "barre-svg" }));
    s.appendChild(texteSvg(x + largeur * 0.28, 196, b.libelle, { class: "graphe-texte", "text-anchor": "middle" }));
  });
  if (options.tronque) s.appendChild(svg("path", { d: "M38 172l12-4M38 178l12-4", class: "sch-trait" }));
  s.appendChild(svg("path", { d: "M44 20V180H290", class: "sch-trait" }));
  return s;
}

// Graphique en courbe. series : [{ points: [[x, y]…], classe }] ; inverse : axe vertical inversé
function grapheCourbe(series, xmin, xmax, ymin, ymax, options = {}) {
  const s = svg("svg", { viewBox: "-4 0 308 210", class: "graphe", role: "img", "aria-label": options.titre || "Graphique en courbe" });
  const x = v => 44 + 236 * (v - xmin) / (xmax - xmin);
  const y = v => options.inverse ? 20 + 160 * (v - ymin) / (ymax - ymin) : 180 - 160 * (v - ymin) / (ymax - ymin);
  s.appendChild(svg("rect", { x: 44, y: 20, width: 236, height: 160, class: "graphe-fond" }));
  const pas = (ymax - ymin) / 4;
  for (let v = ymin; v <= ymax + 1e-9; v += pas) {
    s.appendChild(svg("line", { x1: 44, y1: y(v), x2: 280, y2: y(v), class: "graphe-grille" }));
    s.appendChild(texteSvg(38, y(v) + 3.5, fr(Math.round(v)), { class: "graphe-texte", "text-anchor": "end" }));
  }
  const etiquettes = options.etiquettesX || [xmin, xmax];
  etiquettes.forEach(v => s.appendChild(texteSvg(x(v), 196, String(v), { class: "graphe-texte", "text-anchor": "middle" })));
  if (options.axeDroit) {
    const [a, b] = options.axeDroit.bornes;
    for (let k = 0; k <= 4; k++) {
      const v = a + (b - a) * k / 4;
      s.appendChild(texteSvg(286, 180 - 160 * k / 4 + 3.5, fr(Math.round(v)), { class: "graphe-texte graphe-texte-b", "text-anchor": "start" }));
    }
  }
  series.forEach(serie => {
    const yy = serie.echelle || y;
    s.appendChild(svg("polyline", { points: serie.points.map(([a, b]) => x(a) + "," + yy(b)).join(" "), class: serie.classe || "courbe" }));
  });
  s.appendChild(svg("path", { d: "M44 20V180H280", class: "sch-trait" }));
  return s;
}

const entier = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

// Chaque piège crée des données au hasard, une version trompeuse et une version honnête
// Procédés trompeurs, nommés aux niveaux 3 à 5. Les cinq premiers servent au niveau 3 (graphiques à deux procédés) ;
// les suivants complètent la liste des niveaux 4 et 5, où chaque piège porte ses procédés (« procedes »), et
// ceux qu'on ne compte pas faux s'ils sont cochés en plus (« toleres » : l'axe de la courbe inversée ne part pas de
// zéro, ce qui n'est pas un défaut pour une courbe).
const PROCEDES = ["Axe vertical qui ne commence pas à zéro", "Fenêtre de temps choisie", "Deux axes verticaux d'échelles différentes", "Valeurs cumulées", "Moyenne au lieu de la médiane",
  "Axe vertical inversé", "Pourcentage au lieu de points de pourcentage", "Risque relatif sans le risque absolu", "Image agrandie dans les deux dimensions",
  "Axe horizontal à intervalles irréguliers", "Nombres bruts au lieu de taux"];
// Niveau 3 : graphiques qui cumulent deux procédés. Clé : identifiant du piège dont on reprend le graphique trompeur.
const DOUBLES_PIEGES = {
  "fenetre": { justes: [0, 1], explication: "Le graphique ne montre que six années, choisies pour leur baisse, et son axe vertical commence bien au-dessus de zéro, ce qui amplifie encore la baisse." },
  "double-axe": { justes: [2, 0], explication: "Chaque courbe a son propre axe, et celui de gauche commence à 880 : on peut ainsi faire se croiser n'importe quelles courbes. Sur une échelle commune partant de zéro, B reste autour de 5 % de A." },
  "cumul-double-axe": { justes: [3, 2], explication: "La courbe de l'application additionne les téléchargements depuis 2016 : elle monte forcément, même quand chaque année en compte moins. Et chaque courbe a son propre axe, si bien qu'on peut les faire se croiser où l'on veut. Année par année et sur une même échelle, le magazine se vend toujours bien davantage." }
};

// Niveau 3 : deux procédés à cocher parmi les cinq premiers
function afficherDoublePiege(p, zone, fini) {
  const d = DOUBLES_PIEGES[p.double];
  afficherProcedes(p, zone, fini, { justes: d.justes, toleres: [], explication: d.explication, options: [0, 1, 2, 3, 4], annonce: true });
}

// Niveaux 4 et 5 : nommer le ou les procédés du graphique. Niveau 4 : nombre annoncé, la bonne réponse et trois
// autres procédés ; niveau 5 : les onze procédés, sans dire combien il y en a.
function afficherProcedesNiveau(p, zone, fini, niveau) {
  const autres = melanger(PROCEDES.map((_, k) => k).filter(k => !p.procedes.includes(k) && !(p.toleres || []).includes(k)));
  const options = niveau === 4 ? melanger([...p.procedes, ...autres.slice(0, 3)]) : PROCEDES.map((_, k) => k);
  const double = DOUBLES_PIEGES[p.id];
  afficherProcedes(p, zone, fini, { justes: p.procedes, toleres: p.toleres || [], explication: double ? double.explication : p.explication, options, annonce: niveau === 4 });
}

// Choix des procédés, puis validation. annonce : le nombre de procédés est dit et limite les choix ; sinon, on coche
// librement, et la réponse est juste si elle contient tous les procédés et aucun autre (hors procédés tolérés).
function afficherProcedes(p, zone, fini, { justes, toleres, explication, options, annonce }) {
  const nombre = justes.length;
  zone.appendChild(el("p", "consigne", p.titre));
  if (p.affirmation) zone.appendChild(el("p", "cas", p.affirmation));
  const figure = el("figure", "figure-piege");
  figure.appendChild(p.trompeur());
  figure.appendChild(el("figcaption", null, p.legende || "Données fictives."));
  zone.appendChild(figure);
  // Quand le piège tient à un chiffre annoncé (moyenne, pourcentage), c'est la présentation qui trompe, pas le dessin
  zone.appendChild(el("p", "cas", p.affirmation
    ? (annonce ? "Quel procédé trompeur cette présentation utilise-t-elle ?" : "Quels procédés trompeurs cette présentation utilise-t-elle ? Cochez-les tous, et seulement eux.")
    : !annonce ? "Quels procédés trompeurs ce graphique utilise-t-il ? Cochez-les tous, et seulement eux."
    : nombre === 2 ? "Ce graphique cumule deux procédés trompeurs. Lesquels ? (deux réponses)" : "Quel procédé trompeur ce graphique utilise-t-il ?"));
  const choisis = new Set();
  const valider = el("button", "bouton large", !annonce ? "Valider mes réponses" : nombre === 2 ? "Valider mes deux réponses" : "Valider ma réponse");
  valider.dataset.valider = "1";
  valider.disabled = true;
  const boutons = options.map((k, rang) => {
    const b = boutonChoix(PROCEDES[k], rang);
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      if (choisis.has(k)) choisis.delete(k);
      else if (!annonce || choisis.size < nombre) choisis.add(k);
      else if (nombre === 1) { choisis.clear(); choisis.add(k); }
      boutons.forEach((x, j) => { x.classList.toggle("choisi", choisis.has(options[j])); x.setAttribute("aria-pressed", String(choisis.has(options[j]))); });
      valider.disabled = annonce ? choisis.size !== nombre : choisis.size === 0;
    });
    zone.appendChild(b);
    return b;
  });
  zone.appendChild(valider);
  valider.addEventListener("click", () => {
    valider.remove();
    boutons.forEach((b, j) => {
      const k = options[j];
      b.disabled = true;
      b.classList.remove("choisi");
      if (justes.includes(k)) b.classList.add("juste");
      else if (choisis.has(k) && !toleres.includes(k)) b.classList.add("faux");
    });
    const trouves = justes.filter(k => choisis.has(k)).length;
    const enTrop = [...choisis].filter(k => !justes.includes(k) && !toleres.includes(k)).length;
    const juste = trouves === nombre && !enTrop;
    const retour = el("div", "retour-quiz");
    retour.appendChild(el("p", "verdict " + (juste ? "juste" : "faux"), juste ? (nombre === 2 ? T("Juste : les deux procédés.") : T("Juste."))
      : enTrop && trouves === nombre ? T("Tous les procédés trouvés, mais {0} en trop.", enTrop)
      : nombre === 2 ? (trouves === 1 ? T("Un procédé sur deux.") : T("Aucun des deux procédés.")) : T("Non.")));
    if (p.piege && !DOUBLES_PIEGES[p.double || ""]) retour.appendChild(paragraphe(p.piege));
    if (p.honnete) {
      const f = el("figure", "figure-piege honnete");
      if (p.verite) f.appendChild(messageGraphique(p.verite));
      f.appendChild(p.honnete());
      f.appendChild(el("figcaption", null, "Les mêmes données, présentées honnêtement."));
      retour.appendChild(f);
    }
    retour.appendChild(paragraphe(explication));
    zone.appendChild(retour);
    fini(juste, retour);
  });
}

const PIEGES_GRAPHIQUES = [
  {
    id: "axe-tronque",
    creer() {
      const v1 = entier(400, 600) / 10;
      const v2 = Math.round(v1 * (1 + entier(30, 70) / 1000) * 10) / 10;
      const hausse = Math.round(100 * (v2 - v1) / v1);
      const min = Math.floor(v1) - 1, max = Math.ceil(v2) + 0.5;
      return {
        titre: "Taux de satisfaction des clients",
        trompeur: () => grapheBarres([{ libelle: "2024", valeur: v1 }, { libelle: "2025", valeur: v2, forte: true }], min, max, { unite: PC, tronque: true, pas: (max - min) / 4 }),
        honnete: () => grapheBarres([{ libelle: "2024", valeur: v1 }, { libelle: "2025", valeur: v2, forte: true }], 0, 100, { unite: PC, pas: 25 }),
        question: "D'après ce graphique, comment la satisfaction a-t-elle évolué ?",
        options: ["Elle a environ triplé, à en juger par la hauteur des barres", T("Elle a progressé de {0} points, soit environ {1} %", fr(Number((v2 - v1).toFixed(1))), hausse), "Elle a à peu près doublé d'une année sur l'autre"],
        juste: 1,
        piege: T("L'axe vertical commence à {0} %, et non à zéro.", fr(min)),
        procedes: [0],
        verite: T("Axe depuis zéro : une hausse de {0} %, à peine visible.", hausse),
        explication: T("Un axe qui ne commence pas à zéro grossit les écarts : la barre de 2025 paraît bien plus haute alors que la valeur n'a augmenté que de {0} %. Pour des barres, dont on compare les longueurs, l'axe doit partir de zéro.", hausse)
      };
    }
  },
  {
    id: "fenetre",
    creer() {
      // Série de 30 ans en hausse, avec du bruit ; on montre une fenêtre de 6 ans en baisse
      let serie, debut;
      do {
        serie = [];
        let v = 50;
        for (let k = 0; k < 30; k++) { v += 1.6 + 4.5 * gauss(); serie.push(v); }
        debut = -1;
        for (let k = 8; k <= 22; k++) if (serie[k + 5] < serie[k] - 6) { debut = k; break; }
      } while (debut < 0 || serie[29] < serie[0] + 25);
      const annees = serie.map((v, k) => [1996 + k, v]);
      const fenetre = annees.slice(debut, debut + 6);
      const ymin = Math.floor(Math.min(...annees.map(p => p[1])) / 10) * 10, ymax = Math.ceil(Math.max(...annees.map(p => p[1])) / 10) * 10;
      const fmin = Math.floor(Math.min(...fenetre.map(p => p[1])) - 2), fmax = Math.ceil(Math.max(...fenetre.map(p => p[1])) + 2);
      return {
        titre: "Nombre d'adhérents d'une association (en milliers)",
        trompeur: () => grapheCourbe([{ points: fenetre }], fenetre[0][0], fenetre[5][0], fmin, fmax, { etiquettesX: [fenetre[0][0], fenetre[5][0]] }),
        honnete: () => grapheCourbe([{ points: annees }, { points: fenetre, classe: "courbe-fenetre" }], 1996, 2025, ymin, ymax, { etiquettesX: [1996, 2005, 2015, 2025] }),
        question: "D'après ce graphique, quelle est la tendance de long terme ?",
        // Leurres aussi longs que la bonne réponse : « on ne peut pas savoir » ne doit pas se reconnaître à sa longueur
        options: ["À la baisse, comme le montre toute la courbe", "Impossible à dire avec ce seul graphique", "À la hausse, malgré un creux sur la fin"],
        juste: 1,
        piege: "Six années ne disent rien de la tendance de long terme.",
        procedes: [1, 0],
        verite: "Sur trente ans, les adhérents augmentent : la baisse montrée (trait rouge épais) n'est qu'un creux passager.",
        explication: "Sur trente ans, le nombre d'adhérents a nettement augmenté ; la courbe montrée n'en est qu'un extrait, choisi parce qu'il baissait. Avant de conclure, il faut demander pourquoi la période commence et finit là."
      };
    }
  },
  // Audit des motifs du 16 décembre 2026 (n° 5) : la bonne réponse était la plus courte des trois pour « cumul »,
  // « points-pourcentage », « risque-relatif » et « nombres-bruts » (« la plus courte » gagnait 49 à 56 % des fois) ; elle est
  // désormais la plus courte pour 6 pièges sur 11, la moyenne pour 2, la plus longue pour 3 (les nombres tirés
  // changent les longueurs : mesuré sur les tirages, aucune des trois ne dépasse 42 % ; elles faisaient jusqu'à 56 %)
  {
    id: "cumul",
    creer() {
      const annuel = [];
      let v = entier(120, 160);
      for (let k = 0; k < 8; k++) { annuel.push(Math.round(v)); v *= 0.86 + Math.random() * 0.06; }
      const cumul = annuel.map((x, k) => annuel.slice(0, k + 1).reduce((s, y) => s + y, 0));
      const max = Math.ceil(cumul[7] / 100) * 100;
      return {
        titre: "Ventes cumulées d'un modèle de vélo depuis son lancement",
        trompeur: () => grapheCourbe([{ points: cumul.map((c, k) => [2018 + k, c]) }], 2018, 2025, 0, max, { etiquettesX: [2018, 2021, 2025] }),
        honnete: () => grapheBarres(annuel.map((a, k) => ({ libelle: String(2018 + k).slice(2), valeur: a, forte: k === 7 })), 0, Math.ceil(annuel[0] / 50) * 50, { pas: Math.ceil(annuel[0] / 50) * 50 / 4 }),
        question: "Les ventes annuelles sont-elles en hausse ?",
        options: ["Oui, nettement : la courbe ne cesse de monter", "Non : chaque année, elles reculent par rapport à la précédente", "On ne peut pas le savoir sans autre source"],
        juste: 1,
        piege: "Une courbe de cumul monte toujours, même quand chaque année est moins bonne que la précédente.",
        procedes: [3],
        verite: "Année par année, les ventes baissent.",
        explication: "La pente de la courbe, de plus en plus faible, trahit la baisse : les ventes annuelles ont reculé d'environ 10 % par an (barres ci-dessus, années 2018 à 2025). Une présentation en cumul peut ainsi masquer de mauvais chiffres annuels."
      };
    }
  },
  {
    id: "double-axe",
    creer() {
      const a = [], b = [];
      for (let k = 0; k < 10; k++) {
        a.push(900 + 8 * k + 6 * gauss());
        b.push(40 + 5 * k + 1.5 * gauss());
      }
      const yA = v => 180 - 160 * (v - 880) / (1000 - 880);
      const yB = v => 180 - 160 * (v - 20) / (110 - 20);
      return {
        titre: "Chiffre d'affaires de deux entreprises (millions d'euros)",
        trompeur: () => grapheCourbe([
          { points: a.map((v, k) => [2016 + k, v]), echelle: yA },
          { points: b.map((v, k) => [2016 + k, v]), echelle: yB, classe: "courbe-b" }
        ], 2016, 2025, 880, 1000, { etiquettesX: [2016, 2020, 2025], axeDroit: { bornes: [20, 110] } }),
        honnete: () => grapheCourbe([
          { points: a.map((v, k) => [2016 + k, v]) },
          { points: b.map((v, k) => [2016 + k, v]), classe: "courbe-b" }
        ], 2016, 2025, 0, 1000, { etiquettesX: [2016, 2020, 2025] }),
        legende: "Courbe pleine : entreprise A (axe de gauche). Courbe pointillée : entreprise B (axe de droite). Données fictives.",
        question: "L'entreprise B a-t-elle dépassé l'entreprise A ?",
        options: ["Oui, vers 2020, quand les deux courbes se croisent", "Non : B reste plus de dix fois plus petite", "Oui, en 2025, où sa courbe passe au-dessus"],
        juste: 1,
        piege: "Les deux courbes n'utilisent pas la même échelle.",
        procedes: [2, 0],
        verite: "Sur une échelle commune, B reste très loin derrière A : les courbes ne se croisent jamais.",
        explication: "Avec deux axes verticaux, on peut faire se croiser n'importe quelles courbes en choisissant les bornes de chaque axe. Sur une échelle commune, B reste autour de 5 % de A."
      };
    }
  },
  // Audit des motifs du 16 décembre 2026 (n° 7) : les deux autres doubles du niveau 3 comptaient tous deux « axe qui ne
  // commence pas à zéro » ; celui-ci n'en a pas (les deux axes partent de zéro), pour que le cocher d'office ne paie plus
  {
    id: "cumul-double-axe",
    creer() {
      // Ventes annuelles du magazine en baisse lente ; téléchargements annuels de l'application dix fois moindres et en
      // baisse eux aussi. Leur cumul, sur son propre axe, finit au-dessus du magazine sans que rien n'ait été dépassé.
      const mag = [], appli = [];
      let m = entier(110, 130), t = entier(11, 14);
      for (let k = 0; k < 10; k++) { mag.push(Math.round(m)); appli.push(Math.round(t)); m *= 0.94 + Math.random() * 0.02; t *= 0.92 + Math.random() * 0.04; }
      const cumul = appli.map((x, k) => appli.slice(0, k + 1).reduce((s, y) => s + y, 0));
      const L = Math.ceil(cumul[9] / 10) * 10 + 10, R = Math.ceil(mag[0] / 10) * 10 + 10;
      const yA = v => 180 - 160 * v / L, yB = v => 180 - 160 * v / R;
      return {
        titre: "Ventes du magazine papier et téléchargements de son application (en milliers)",
        trompeur: () => grapheCourbe([
          { points: cumul.map((v, k) => [2016 + k, v]), echelle: yA },
          { points: mag.map((v, k) => [2016 + k, v]), echelle: yB, classe: "courbe-b" }
        ], 2016, 2025, 0, L, { etiquettesX: [2016, 2020, 2025], axeDroit: { bornes: [0, R] } }),
        honnete: () => grapheCourbe([
          { points: appli.map((v, k) => [2016 + k, v]) },
          { points: mag.map((v, k) => [2016 + k, v]), classe: "courbe-b" }
        ], 2016, 2025, 0, R, { etiquettesX: [2016, 2020, 2025] }),
        legende: "Courbe pleine : téléchargements de l'application (axe de gauche). Courbe pointillée : ventes du magazine (axe de droite). Données fictives.",
        question: "L'application a-t-elle dépassé le magazine ?",
        options: ["Oui, depuis que les deux courbes se sont croisées", "Non : chaque année, le magazine se vend beaucoup plus", "Oui, et son avance se creuse un peu plus chaque année"],
        juste: 1,
        piege: "La courbe de l'application additionne les téléchargements depuis 2016, sur un axe qui n'est pas celui du magazine.",
        procedes: [3, 2],
        verite: "Année par année et sur une même échelle, l'application reste loin derrière le magazine, et ses téléchargements baissent.",
        explication: T("La courbe de l'application cumule les téléchargements depuis 2016 : elle monte forcément, alors que chaque année en compte moins ({0} mille en 2016, {1} mille en 2025). Et chaque courbe a son propre axe : on peut les faire se croiser où l'on veut.", appli[0], appli[9])
      };
    }
  },
  {
    id: "points-pourcentage",
    creer() {
      const t1 = entier(3, 6), t2 = t1 + entier(1, 3);
      const relatif = Math.round(100 * (t2 - t1) / t1);
      return {
        titre: "Taux de chômage dans une région",
        trompeur: () => grapheBarres([{ libelle: "2024", valeur: t1 }, { libelle: "2025", valeur: t2, forte: true }], 0, 10, { unite: PC, pas: 2.5 }),
        honnete: null,
        question: T("Le taux passe de {0} % à {1} %. De combien a-t-il augmenté ?", t1, t2),
        options: [T("De {0} %, tout simplement", t2 - t1), t2 - t1 > 1 ? T("De {0} points, soit une hausse de {1} %", t2 - t1, relatif) : T("De {0} point, soit une hausse de {1} %", t2 - t1, relatif), T("De {0} points, d'après la hauteur des barres", relatif)],
        juste: 1,
        piege: "Il faut distinguer points de pourcentage et pourcentage.",
        procedes: [6],
        affirmation: T("Titre d'un article : « Le chômage bondit de {0} % ! »", relatif),
        explication: T("L'écart entre deux taux se mesure en points ({0}), la variation relative en pourcentage (+{1} %). Selon l'effet recherché, on choisira l'un ou l'autre : l'écart en points paraît anodin, « +{1} % » alarmant.", t2 - t1, relatif)
      };
    }
  },
  {
    id: "moyenne-mediane",
    creer() {
      const salaires = Array.from({ length: 19 }, () => entier(19, 27) * 100);
      const patron = entier(35, 45) * 1000;
      const tous = [...salaires, patron].sort((x, y) => x - y);
      const moyenne = Math.round(tous.reduce((s, x) => s + x, 0) / tous.length / 10) * 10;
      const mediane = Math.round((tous[9] + tous[10]) / 2 / 10) * 10;
      const classes = [[1500, 2000], [2000, 2500], [2500, 3000], [3000, 10000], [10000, 50000]];
      const effectifs = classes.map(([a, b]) => tous.filter(x => x >= a && x < b).length);
      return {
        titre: "Salaires mensuels nets dans une entreprise de 20 personnes",
        trompeur: () => grapheBarres(classes.map(([a, b], k) => ({ libelle: k === 4 ? "> 10 k" : fr(a / 1000) + "-" + fr(b / 1000) + " k", valeur: effectifs[k], forte: k === 4 })), 0, 20, { pas: 5 }),
        honnete: null,
        legende: "Nombre de salariés par tranche de salaire. Données fictives.",
        question: T("L'entreprise annonce un salaire moyen de {0} €. Combien gagne un salarié typique ?", fr(moyenne)),
        options: [T("Environ {0} €", fr(moyenne)), T("Environ {0} €", fr(mediane)), T("Environ {0} €", fr(Math.round(patron / 1000) * 1000))],
        juste: 1,
        piege: "La moyenne est tirée vers le haut par un seul salaire très élevé.",
        procedes: [4],
        affirmation: T("La direction annonce : « Salaire moyen : {0} € ».", fr(moyenne)),
        explication: T("La moitié des salariés gagne moins de {0} € (c'est la médiane). La moyenne, {1} €, dépasse le salaire de 19 salariés sur 20 à cause du salaire du dirigeant. Pour des revenus, la médiane décrit mieux la situation typique.", fr(mediane), fr(moyenne))
      };
    }
  },
  {
    id: "axe-inverse",
    creer() {
      const points = [];
      let v = 40;
      for (let k = 0; k < 12; k++) { v += (k < 5 ? 0.5 : 3) + 1.5 * gauss(); points.push([2014 + k, v]); }
      const ymin = 30, ymax = Math.ceil(Math.max(...points.map(p => p[1])) / 10) * 10 + 10;
      return {
        titre: "Nombre d'accidents sur une route (par an)",
        trompeur: () => grapheCourbe([{ points }], 2014, 2025, ymin, ymax, { inverse: true, etiquettesX: [2014, 2019, 2025] }),
        honnete: () => grapheCourbe([{ points }], 2014, 2025, ymin, ymax, { etiquettesX: [2014, 2019, 2025] }),
        question: "Depuis 2019, le nombre d'accidents a-t-il augmenté ou diminué ?",
        options: ["Il a nettement diminué", "Il a augmenté", "Il est resté stable"],
        juste: 1,
        piege: "L'axe vertical est inversé : les valeurs augmentent vers le bas.",
        procedes: [5], toleres: [0],
        verite: "Axe dans le bon sens : les accidents augmentent nettement depuis 2019.",
        explication: "La courbe descend, mais l'axe est gradué de haut en bas. En 2014, un graphique de l'agence Reuters sur les morts par arme à feu en Floride, construit avec un axe inversé, a été largement lu à l'envers."
      };
    }
  },
  {
    id: "risque-relatif",
    creer() {
      const base = entier(1, 3);
      return {
        titre: "« Ce médicament double le risque de thrombose »",
        trompeur: () => grapheBarres([{ libelle: "Sans", valeur: 1 }, { libelle: "Avec", valeur: 2, forte: true }], 0, 2, { pas: 0.5 }),
        honnete: () => grilleRisque(base, base * 2),
        legende: "Risque relatif (base 1 sans le médicament). Données fictives.",
        question: T("Sans le médicament, {0} cas pour 10 000 personnes en un an ; avec le médicament, {1} cas. Sur 10 000 personnes traitées pendant un an, combien de cas supplémentaires ?", base, base * 2),
        options: [String(base), String(base * 100), String(base * 2)],
        juste: 0,
        piege: "« Doubler » un risque très faible le laisse très faible.",
        procedes: [7],
        verite: T("Sur 10 000 personnes : {0} sans le médicament, {1} avec. Le risque double, mais reste très faible.", pluriel(base, "cas", "cas"), base * 2),
        explication: T("Le risque relatif (×2) impressionne ; le risque absolu (+{0} pour 10 000) permet de décider. En 1995, l'annonce au Royaume-Uni d'un risque de thrombose « doublé » avec certaines pilules contraceptives a conduit de nombreuses femmes à arrêter leur contraception, suivie d'une hausse des grossesses non désirées et des avortements.", base)
      };
    }
  },
  {
    id: "pictogramme",
    creer() {
      const v1 = entier(2, 5) * 10;
      return {
        titre: "Production de lait d'une coopérative (millions de litres)",
        trompeur: () => grapheBidons(v1, true),
        honnete: () => grapheBidons(v1, false),
        legende: T("À gauche : {0} millions de litres. À droite : {1} millions. Données fictives.", v1, 2 * v1),
        question: "Ce dessin représente-t-il fidèlement le rapport entre les deux productions ?",
        options: ["Oui, il le représente fidèlement", "Non : il l'exagère", "Non : il le minimise"],
        juste: 1,
        piege: "La production double, mais le bidon est agrandi dans les deux dimensions : sa surface est multipliée par quatre.",
        procedes: [8],
        verite: "Deux bidons identiques au lieu d'un : la production double, ni plus ni moins.",
        explication: "L'œil compare les surfaces, pas les hauteurs. Doubler la hauteur et la largeur d'une image la fait paraître quatre fois plus grande. Une représentation fidèle aligne des images identiques, ou utilise des barres."
      };
    }
  },
  {
    // Barres espacées régulièrement pour des années qui ne le sont pas : une hausse régulière paraît s'emballer
    id: "intervalles",
    creer() {
      const pente = entier(20, 40) / 10, base = entier(40, 60);
      const annees = [2000, 2001, 2002, 2003, 2010, 2020, 2025];
      const valeur = a => Math.round((base + pente * (a - 2000)) * 10) / 10;
      const max = Math.ceil(valeur(2025) / 20) * 20;
      return {
        titre: "Abonnés d'une médiathèque (en centaines)",
        trompeur: () => grapheBarres(annees.map((a, k) => ({ libelle: String(a).slice(2), valeur: valeur(a), forte: k === annees.length - 1 })), 0, max, { pas: max / 4 }),
        honnete: () => grapheCourbe([{ points: annees.map(a => [a, valeur(a)]) }], 2000, 2025, 0, max, { etiquettesX: [2000, 2010, 2020, 2025] }),
        question: "D'après ce graphique, la hausse des abonnés s'est-elle accélérée à la fin ?",
        options: ["Oui, nettement : les dernières barres montent bien plus vite que les premières", "Non : la hausse est régulière, mais les dernières barres couvrent bien plus d'années",
          "Non : elle a ralenti, puisque les dernières barres sont moins nombreuses"],
        juste: 1,
        piege: "Les quatre premières barres sont à un an d'écart, les suivantes à sept, dix puis cinq ans.",
        procedes: [9],
        verite: T("Années à leur vraie place : environ {0} abonnés de plus chaque année, du début à la fin.", fr(Math.round(pente * 100))),
        explication: "Des barres placées à égale distance invitent à lire le temps de façon régulière. Ici, l'écart entre deux barres passe d'un an à dix : la marche entre deux barres grandit, alors que la hausse annuelle ne change pas. Lisez toujours les étiquettes de l'axe horizontal avant de juger d'un rythme."
      };
    }
  },
  {
    // Les grandes villes ont le plus d'accidents parce qu'elles ont le plus d'habitants
    id: "nombres-bruts",
    creer() {
      const villes = [["Grandville", entier(180, 240) * 1000], ["Moyenbourg", entier(60, 90) * 1000], ["Petitbois", entier(15, 25) * 1000]];
      const taux = [entier(30, 40) / 10, entier(42, 52) / 10, entier(60, 75) / 10];   // accidents pour 1 000 habitants
      const nombres = villes.map(([, h], k) => Math.round(h * taux[k] / 1000));
      const max = Math.ceil(nombres[0] / 200) * 200, maxTaux = 8;
      return {
        titre: "Accidents de la route l'an dernier, par ville",
        legende: T("Habitants : Grandville {0}, Moyenbourg {1}, Petitbois {2}. Données fictives.", fr(villes[0][1]), fr(villes[1][1]), fr(villes[2][1])),
        trompeur: () => grapheBarres(villes.map(([n], k) => ({ libelle: n.slice(0, 5) + ".", valeur: nombres[k], forte: k === 0 })), 0, max, { pas: max / 4 }),
        honnete: () => grapheBarres(villes.map(([n], k) => ({ libelle: n.slice(0, 5) + ".", valeur: taux[k], forte: k === 2 })), 0, maxTaux, { pas: 2 }),
        question: "Dans quelle ville un habitant a-t-il le plus de risques d'avoir un accident ?",
        options: ["À Grandville, qui compte de loin le plus d'accidents", "À Petitbois, une fois les accidents rapportés au nombre d'habitants", "À Moyenbourg, qui se situe entre les deux autres"],
        juste: 1,
        piege: "Le graphique compte les accidents sans les rapporter au nombre d'habitants.",
        procedes: [10],
        verite: T("Pour 1 000 habitants : Grandville {0}, Moyenbourg {1}, Petitbois {2}.", fr(taux[0]), fr(taux[1]), fr(taux[2])),
        explication: "Plus une ville a d'habitants, plus elle compte d'accidents, même si chacun y court moins de risques. Pour comparer des risques, il faut un taux : le nombre d'accidents divisé par le nombre d'habitants. C'est la petite ville qui a le taux le plus élevé."
      };
    }
  }
];

// Deux bidons : agrandis dans les deux dimensions (trompeur) ou répétés (honnête)
function grapheBidons(v1, trompeur) {
  const s = svg("svg", { viewBox: "0 0 300 190", class: "graphe", role: "img", "aria-label": "Pictogrammes de bidons de lait" });
  const bidon = (x, yBas, h) => {
    const l = h * 0.62;
    const g = svg("g", { class: "bidon" });
    g.appendChild(svg("path", { d: `M${x - l / 2} ${yBas} v${-h * 0.72} q0 ${-h * 0.1} ${l * 0.2} ${-h * 0.14} h${l * 0.6} q${l * 0.2} ${h * 0.04} ${l * 0.2} ${h * 0.14} v${h * 0.72} z` }));
    g.appendChild(svg("rect", { x: x - l * 0.2, y: yBas - h, width: l * 0.4, height: h * 0.12 }));
    s.appendChild(g);
  };
  if (trompeur) {
    bidon(80, 175, 70);
    bidon(205, 175, 140);
  } else {
    bidon(60, 175, 70);
    [150, 200].forEach(x => bidon(x, 175, 70));
    s.appendChild(texteSvg(60, 95, "×1", { class: "sch-texte sch-gras", "text-anchor": "middle" }));
    s.appendChild(texteSvg(175, 95, "×2", { class: "sch-texte sch-gras", "text-anchor": "middle" }));
  }
  s.appendChild(svg("line", { x1: 10, y1: 175, x2: 290, y2: 175, class: "sch-trait" }));
  return s;
}

// 10 000 personnes en grille de 100 × 100 : les cas apparaissent en couleur
function grilleRisque(avant, apres) {
  const bloc = el("div", "risque-duo");
  [["Sans le médicament", avant], ["Avec le médicament", apres]].forEach(([titre, n]) => {
    const fig = el("figure", "panneau");
    fig.appendChild(el("figcaption", null, T("{0} : {1} sur 10 000", T(titre), n)));
    const s = svg("svg", { viewBox: "0 0 100 100", class: "grille-10000", role: "img", "aria-label": titre });
    s.appendChild(svg("rect", { x: 0, y: 0, width: 100, height: 100, class: "grille-fond" }));
    // Positions dispersées mais toujours dans le cadre (pas de 37 et 23 modulo 80 et 76)
    for (let k = 0; k < n; k++) s.appendChild(svg("rect", { x: 10 + (17 + 37 * k) % 80, y: 12 + (41 + 23 * k) % 76, width: 1.6, height: 1.6, class: "grille-cas" }));
    fig.appendChild(s);
    bloc.appendChild(fig);
  });
  bloc.appendChild(paragraphe("Chaque carré gris représente 10 000 personnes ; chaque point rouge, un cas. Il faut chercher pour les voir.", "source"));
  return bloc;
}
