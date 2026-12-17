// devin-interface.js : atelier « Imprévisible ? » (#chiffres/imprevisible), interface du moteur devin.js.
// Avant chaque choix, le moteur arrête sa prédiction à partir des seuls coups passés (devinPredire) ; la page la
// dit notée, face cachée, la révèle après le choix, puis dresse le bilan : score contre hasard, failles, courbe, poids
// des hypothèses. Niveaux 1 à 3 : les failles au bilan ; niveaux 4 et 5 : aussi en direct, tous les dix coups.
// Le temps de chaque choix est mesuré (de l'affichage du coup au clic) : il sert à l'hypothèse « rythme » et au bilan, et
// n'est pas enregistré. Les habitudes retenues d'une partie à l'autre sont gardées sur l'appareil (« devinHabitudes »).
// Une partie n'est pas enregistrée en cours de route : quitter la page l'abandonne (rien à reprendre).

const DEVIN_ID = "imprevisible";
// Noms des choix (minuscules : ils entrent dans des phrases)
const DEVIN_CHOIX = { gd: ["gauche", "droite"], pfc: ["pierre", "feuille", "ciseaux"] };
// Touches en plus des chiffres (app.js : 1 à 9 choisissent le bouton de ce rang) : flèches, initiales
const DEVIN_TOUCHES = {
  gd: { ArrowLeft: 0, ArrowRight: 1, g: 0, d: 1 },
  pfc: { p: 0, f: 1, c: 2 }
};
const DEVIN_TOUCHES_EN = { gd: { ArrowLeft: 0, ArrowRight: 1, l: 0, r: 1 }, pfc: { r: 0, p: 1, s: 2 } };
const DEVIN_CASES = ["en haut à gauche", "en haut", "en haut à droite", "à gauche", "au centre", "à droite", "en bas à gauche", "en bas", "en bas à droite"];
const DEVIN_PRESENTATION = {
  1: ["Gauche ou droite", "Choisissez gauche ou droite, le plus imprévisiblement possible. Avant chacun de vos choix, la machine note sa prédiction ; elle vous la montre juste après."],
  2: ["Pierre, feuille, ciseaux", "La machine joue ce qui bat le coup qu'elle vous prédit : si elle vous a deviné, vous perdez la manche. Elle choisit son coup avant vous."],
  3: ["La cachette", "Cachez-vous dans l'une des neuf cases : la machine en fouille trois, choisies avant votre choix."],
  4: ["Le duel", "Gauche ou droite, contre une machine qui va plus loin : elle tient compte de vos réactions à ses réussites, de vos enchaînements, et se demande si vous cherchez à la déjouer. Tous les dix coups, elle dit ce qu'elle a remarqué."],
  5: ["Le stratège", "Pierre, feuille, ciseaux contre la machine la plus fine : elle cherche vos enchaînements à toutes les longueurs, tient compte de vos réactions et de votre rythme, et se demande si vous avez un ou deux coups d'avance sur elle. Tous les dix coups, elle dit ce qu'elle a remarqué."]
};
// Ce sur quoi s'appuie chaque hypothèse de la machine (bilan : « ce qu'elle pense de vous »)
const DEVIN_HYPOTHESES = {
  uniforme: "rien : vous choisissez au hasard",
  frequence: "vos choix les plus fréquents",
  suite1: "votre dernier choix", suite2: "vos deux derniers choix", suite3: "vos trois derniers choix",
  suite4: "vos quatre derniers choix", suite5: "vos cinq derniers choix", suite6: "vos six derniers choix",
  alternance: "votre tendance à changer ou à garder",
  serie: "la longueur de vos séries",
  resultat: "votre réaction au résultat du coup précédent",
  resultat2: "votre réaction aux deux derniers résultats",
  contre: "votre réaction à son dernier coup",
  equilibre: "votre envie de rééquilibrer vos choix",
  correspondance: "les enchaînements que vous avez déjà joués",
  zone: "vos zones préférées : coins, bords, centre",
  voisinage: "vos déplacements d'une case à l'autre",
  voisinageTrouve: "vos déplacements, selon que vous avez été trouvé ou non",
  recence: "les cases que vous délaissez",
  fouille: "votre réaction à ses fouilles",
  fouilleTrouve: "votre réaction à ses fouilles, selon que vous avez été trouvé ou non",
  croise: "votre dernier coup et le sien, ensemble",
  transitionResultat: "votre façon de changer de coup, selon votre dernier changement et son résultat",
  arbre: "vos enchaînements, à toutes les longueurs",
  arbreJoint: "vos changements et leurs résultats, à toutes les longueurs",
  miroir: "ce que vous croyez qu'elle va jouer",
  rythme: "votre réaction après un coup rapide ou lent",
  sosie1: "l'idée que vous anticipez une machine plus simple",
  sosie2: "l'idée que vous avez deux coups d'avance sur une machine plus simple"
};
// Familles de motifs du bilan (DEVIN_FAMILLES, devin.js) : nom et ce qu'elles regardent
const DEVIN_NOMS_FAMILLES = {
  preferences: ["Préférences", "un choix plus fréquent que les autres"],
  enchainements: ["Enchaînements", "ce que vous jouez après ce que vous venez de jouer"],
  reactions: ["Réactions", "ce que vous faites après sa réussite ou son échec"],
  equilibre: ["Rééquilibrage", "corriger un déséquilibre, comme si le hasard devait compenser"],
  rythme: ["Rythme", "ce que vous faites après un coup rapide ou lent"],
  evolution: ["Fin de partie", "votre jeu sur le dernier tiers de la partie"]
};

const devinNom = (tache, x) => tache === "cachette" ? T("case {0}", x + 1) : T(DEVIN_CHOIX[tache][x]);
// « une fois sur deux » pour les proportions simples, un pourcentage sinon
function devinPart(p) {
  const simples = [[1 / 2, "une fois sur deux"], [1 / 3, "une fois sur trois"], [2 / 3, "deux fois sur trois"], [1 / 9, "une fois sur neuf"], [4 / 9, "quatre fois sur neuf"]];
  const s = simples.find(([v]) => Math.abs(v - p) < 1e-9);
  return s ? T(s[1]) : T("{0} des fois", Math.round(100 * p) + PC);
}
// Probabilité lisible : « moins d'une partie sur mille », « 3 parties sur mille », « 12 % des parties »
function devinProba(p) {
  if (p < 0.001) return T("moins d'une partie sur mille");
  if (p < 0.0015) return T("une partie sur mille");
  if (p < 0.01) return T("{0} parties sur mille", Math.round(1000 * p));
  return T("{0} des parties", Math.round(100 * p) + PC);
}
// « p = 0,005 », ou « p < 0,001 » (en deçà, trois chiffres après la virgule ne diraient plus rien)
const devinP = p => p < 0.001 ? "p < " + fr(0.001) : "p = " + fr(Number(p.toPrecision(2)));

// Texte d'une faille : titre (le sens de l'écart) et constat chiffré. Les tests sont bilatéraux : une proportion
// au-dessus ou au-dessous de l'attendu est une régularité, et le titre dit laquelle.
function devinTexteFaille(tache, f) {
  const plus = f.k / f.n > f.attendu;
  const nombres = [f.k, f.n, devinPart(f.attendu)];
  const gd = DEVIN_CHOIX.gd, pfc = DEVIN_CHOIX.pfc;
  const textes = {
    gd: {
      alterne: () => [plus ? "Vous changez de côté trop souvent" : "Vous restez trop souvent du même côté",
        T("Vous changez de côté {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      cote: () => [T("Vous préférez « {0} »", T(gd[f.detail.choix])),
        T("Vous choisissez « {0} » {1} fois sur {2} ; au hasard, ce serait {3}.", T(gd[f.detail.choix]), ...nombres)],
      series: () => [plus ? "Après trois fois le même côté, vous continuez" : "Après trois fois le même côté, vous rompez la série",
        T("Après trois choix identiques, vous continuez {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      demasque: () => [plus ? "Deviné, vous changez de côté" : "Deviné, vous gardez votre côté",
        T("Juste après avoir été deviné, vous changez de côté {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      rate: () => [plus ? "Quand elle se trompe, vous changez de côté" : "Quand elle se trompe, vous gardez votre côté",
        T("Juste après une erreur de la machine, vous changez de côté {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      motif: () => {
        const [a, b] = f.detail.paire.map(x => T(gd[x]));
        return [T("Après « {0}, {1} », vous allez plutôt vers « {2} »", a, b, T(gd[plus ? 1 : 0])),
          T("Après « {0}, {1} », vous choisissez « droite » {2} fois sur {3} ; au hasard, ce serait {4}.", a, b, ...nombres)];
      },
      equilibre: () => [plus ? "Vous rééquilibrez vos choix" : "Vous accentuez les déséquilibres",
        T("Après six coups déséquilibrés (quatre au moins du même côté), vous allez vers le côté le moins joué {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      rythme: () => f.detail.vitesse === "vite"
        ? [plus ? "Après un coup joué vite, vous changez de côté" : "Après un coup joué vite, vous gardez votre côté",
          T("Après un coup joué plus vite que d'habitude, vous changez de côté {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)]
        : [plus ? "Après un coup joué lentement, vous changez de côté" : "Après un coup joué lentement, vous gardez votre côté",
          T("Après un coup joué plus lentement que d'habitude, vous changez de côté {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      fin: () => devinTexteFin(plus, nombres, "devine")
    },
    pfc: {
      favori: () => [T(plus ? "Vous jouez souvent « {0} »" : "Vous évitez « {0} »", T(pfc[f.detail.choix])),
        T("Vous jouez « {0} » {1} fois sur {2} ; au hasard, ce serait {3}.", T(pfc[f.detail.choix]), ...nombres)],
      repete: () => [plus ? "Vous rejouez souvent le même coup" : "Vous évitez de rejouer le même coup",
        T("Vous rejouez le coup précédent {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      cycle: () => {
        const ordre = f.detail.sens === 1 ? "pierre → feuille → ciseaux" : "pierre → ciseaux → feuille";
        return [T(plus ? "Vous tournez dans l'ordre {0}" : "Vous évitez l'ordre {0}", T(ordre)),
          T(f.detail.sens === 1 ? "Vous passez au coup qui bat votre coup précédent {0} fois sur {1} ; au hasard, ce serait {2}." : "Vous passez au coup que bat votre coup précédent {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)];
      },
      victoire: () => [plus ? "Après une victoire, vous rejouez le même coup" : "Après une victoire, vous changez de coup",
        T("Après une manche gagnée, vous rejouez le même coup {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      defaite: () => [plus ? "Après une défaite, vous changez de coup" : "Après une défaite, vous gardez votre coup",
        T("Après une manche perdue, vous changez de coup {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      contre: () => [plus ? "Vous jouez ce qui aurait battu la machine au tour d'avant" : "Vous évitez ce qui aurait battu la machine au tour d'avant",
        T("Vous jouez le coup qui aurait battu le sien à la manche précédente {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      imite: () => [plus ? "Vous rejouez le coup que la machine vient de jouer" : "Vous évitez le coup que la machine vient de jouer",
        T("Vous jouez le coup que la machine a joué à la manche précédente {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      egalite: () => [plus ? "Après une égalité, vous changez de coup" : "Après une égalité, vous gardez votre coup",
        T("Après une égalité, vous changez de coup {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      equilibre: () => [plus ? "Vous rééquilibrez vos coups" : "Vous délaissez les coups peu joués",
        T("Vous jouez l'un des coups les moins joués de vos six dernières manches {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      rythme: () => f.detail.vitesse === "vite"
        ? [plus ? "Après un coup joué vite, vous rejouez le même coup" : "Après un coup joué vite, vous changez de coup",
          T("Après un coup joué plus vite que d'habitude, vous rejouez le même coup {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)]
        : [plus ? "Après un coup joué lentement, vous rejouez le même coup" : "Après un coup joué lentement, vous changez de coup",
          T("Après un coup joué plus lentement que d'habitude, vous rejouez le même coup {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      fin: () => devinTexteFin(plus, nombres, "devine")
    },
    cachette: {
      zone: () => {
        const z = f.detail.zone;
        return [T(plus ? "Vous préférez {0}" : "Vous évitez {0}", T(["les coins", "le milieu des bords", "le centre"][z])),
          T(["Vous vous cachez dans un coin {0} fois sur {1} ; au hasard, ce serait {2}.", "Vous vous cachez au milieu d'un bord {0} fois sur {1} ; au hasard, ce serait {2}.", "Vous vous cachez au centre {0} fois sur {1} ; au hasard, ce serait {2}."][z], ...nombres)];
      },
      repete: () => [plus ? "Vous revenez dans la même cachette" : "Vous évitez de reprendre la même cachette",
        T("Vous reprenez la case précédente {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      voisin: () => [plus ? "Vous vous déplacez peu" : "Vous évitez les cases voisines",
        T("Vous passez à une case voisine de la précédente {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      fouille: () => [plus ? "Vous retournez là où elle vient de fouiller" : "Vous fuyez les cases qu'elle vient de fouiller",
        T("Vous choisissez l'une des trois cases qu'elle vient de fouiller {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      recence: () => [plus ? "Vous allez vers les cases délaissées" : "Vous évitez les cases délaissées",
        T("Vous choisissez l'une des trois cases les moins récemment prises {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      trouve: () => [plus ? "Trouvé, vous partez loin" : "Trouvé, vous restez près",
        T("Juste après avoir été trouvé, vous partez vers une case non voisine {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      miroir: () => [plus ? "Vous passez à la case symétrique" : "Vous évitez la case symétrique",
        T("Vous choisissez la case symétrique de la précédente par rapport au centre {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      ligne: () => [plus ? "Vous restez sur la même ligne ou la même colonne" : "Vous changez de ligne et de colonne",
        T("Vous passez à une autre case de la même ligne ou de la même colonne {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      rythme: () => f.detail.vitesse === "vite"
        ? [plus ? "Après un coup joué vite, vous restez près" : "Après un coup joué vite, vous partez loin",
          T("Après un coup joué plus vite que d'habitude, vous restez sur la même case ou une case voisine {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)]
        : [plus ? "Après un coup joué lentement, vous restez près" : "Après un coup joué lentement, vous partez loin",
          T("Après un coup joué plus lentement que d'habitude, vous restez sur la même case ou une case voisine {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)],
      fin: () => devinTexteFin(plus, nombres, "trouve")
    }
  };
  const [titre, detail] = textes[tache][f.id]();
  return { titre: T(titre), detail };
}

// Évolution : la réussite de la machine sur le dernier tiers (deviné, ou trouvé à la cachette)
function devinTexteFin(plus, nombres, verbe) {
  return [plus ? "En fin de partie, vous devenez plus prévisible" : "En fin de partie, vous la déjouez",
    T(verbe === "trouve" ? "Sur le dernier tiers de la partie, elle vous a trouvé {0} fois sur {1} ; au hasard, ce serait {2}." : "Sur le dernier tiers de la partie, elle vous a deviné {0} fois sur {1} ; au hasard, ce serait {2}.", ...nombres)];
}

// ===================== Atelier =====================
function devinAtelier(zone) {
  zone.replaceChildren();
  const { niveau } = niveauAtelier(DEVIN_ID);
  zone.appendChild(choixNiveau(DEVIN_ID, () => devinAtelier(zone), { sansPoints: true,
    texteAuto: "Auto : vous passez au niveau suivant dès que la machine ne fait pas nettement mieux que le hasard." }));
  const [titre, consigne] = DEVIN_PRESENTATION[niveau];
  zone.append(el("h2", "devin-titre", T("Niveau {0} : {1}", niveau, T(titre))), paragraphe(consigne));
  // Habitudes retenues pour ce jeu (gauche ou droite, pierre-feuille-ciseaux, cachette) : le dire, et pouvoir les oublier
  const tache = DEVIN_NIVEAUX[niveau].tache, hab = lire("devinHabitudes", {})[tache];
  if (hab && hab.n) {
    const memoire = el("div", "devin-memoire");
    const oublier = el("button", "bouton secondaire", "Oublier mes habitudes");
    oublier.type = "button";
    oublier.addEventListener("click", () => {
      const toutes = lire("devinHabitudes", {});
      delete toutes[tache];
      ecrire("devinHabitudes", toutes);
      devinAtelier(zone);
      annoncer(T("Habitudes oubliées : la machine repart de zéro."));
    });
    memoire.append(paragraphe(T(hab.n > 1 ? "La machine se souvient de vos habitudes à ce jeu, retenues sur {0} parties, sur cet appareil seulement : elle commence avec ce qu'elle a appris de vous." : "La machine se souvient de vos habitudes à ce jeu, retenues sur une partie, sur cet appareil seulement : elle commence avec ce qu'elle a appris de vous.", hab.n), "source"), oublier);
    zone.appendChild(memoire);
  } else zone.appendChild(paragraphe("La machine retiendra vos habitudes d'une partie à l'autre, sur cet appareil seulement.", "source"));
  devinPartie(zone, niveau);
}

function devinPartie(zone, niveau) {
  const habitudes = lire("devinHabitudes", {})[DEVIN_NIVEAUX[niveau].tache] || null;
  const partie = devinNouvellePartie(niveau, 1 + Math.floor(Math.random() * 2147483646), habitudes);
  const { tache, coups, minimum } = partie;
  let derniereRemarque = null, finie = false, debut = performance.now();

  const tete = el("div", "quiz-entete");
  const compteur = el("span");
  tete.appendChild(compteur);
  const jauge = el("div", "jauge devin-jauge"), rempli = el("div");
  jauge.appendChild(rempli);
  const tableau = el("p", "devin-tableau");
  // Prédiction du coup à venir : notée, pas montrée. Le dernier coup : révélé, avec son issue (lu par les lecteurs d'écran)
  const scellee = el("div", "devin-scellee");
  const jeton = el("span", "devin-jeton", "?");
  jeton.setAttribute("aria-hidden", "true");
  const textes = el("div", "devin-textes");
  const etatPrediction = el("p", "devin-etat");
  const revelation = el("p", "devin-revelation");
  revelation.setAttribute("role", "status");
  textes.append(etatPrediction, revelation);
  scellee.append(jeton, textes);

  // Boutons : de la classe « choix », pour que les touches 1 à 9 les actionnent (app.js), dans l'ordre de lecture
  const boutons = [];
  const plateau = el("div", tache === "cachette" ? "devin-grille" : partie.K > 2 ? "devin-boutons devin-trois" : "devin-boutons");
  plateau.style.setProperty("--n", partie.K);
  plateau.setAttribute("role", "group");
  plateau.setAttribute("aria-label", tache === "cachette" ? T("Grille de neuf cases") : T("Votre choix"));
  for (let x = 0; x < partie.K; x++) {
    const b = el("button", "choix");
    b.type = "button";
    if (tache === "cachette") {
      b.append(el("kbd", null, String(x + 1)), el("span", "devin-marque"));
      b.setAttribute("aria-label", T("Case {0}, {1}", x + 1, T(DEVIN_CASES[x])));
    } else {
      const nom = T(DEVIN_CHOIX[tache][x]);
      b.append(el("kbd", null, String(x + 1)), el("span", null, tache === "gd" ? (x ? nom + " →" : "← " + nom) : nom));
    }
    b.addEventListener("click", () => jouer(x));
    boutons.push(b);
    plateau.appendChild(b);
  }
  const trace = el("div", "devin-trace");
  trace.setAttribute("aria-hidden", "true");   // résumé visuel ; le tableau et la révélation disent la même chose en texte
  // Remarque du niveau 4 : lue par les lecteurs d'écran grâce à la région qui l'entoure, présente dès le début ;
  // pas d'annoncer(), dont le bandeau flottant couvrirait le score pendant trois secondes et doublerait le texte
  const remarque = el("p", "devin-remarque"), regionRemarque = el("div");
  remarque.hidden = true;
  regionRemarque.setAttribute("role", "status");
  regionRemarque.appendChild(remarque);
  const bilanAvant = el("button", "bouton secondaire devin-avant", "Voir le bilan maintenant");
  bilanAvant.type = "button";
  bilanAvant.hidden = true;
  bilanAvant.addEventListener("click", () => terminer());
  const aide = paragraphe(tache === "gd" ? "Touches : ← et →, ou 1 et 2." : tache === "pfc" ? "Touches : 1, 2, 3 ou P, F, C." : "Touches : 1 à 9, dans l'ordre de lecture.", "source");
  // Les boutons juste sous le score : sur téléphone, score, boutons et révélation tiennent ensemble à l'écran
  zone.append(tete, jauge, tableau, plateau, scellee, regionRemarque, trace, bilanAvant, aide);

  const clavier = e => {
    // Partie abandonnée (autre page, ou niveau changé : la zone est la même, mais ses boutons ont été remplacés) : sans
    // ce contrôle, l'ancienne partie, écoutée la première, prendrait les touches de la nouvelle
    if (finie || !plateau.isConnected) { document.removeEventListener("keydown", clavier, true); return; }
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || (e.target.matches && e.target.matches("input, textarea, select"))) return;
    const table = (LANGUE === "en" ? DEVIN_TOUCHES_EN : DEVIN_TOUCHES)[tache] || {};
    const x = table[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (x !== undefined) { e.preventDefault(); e.stopImmediatePropagation(); jouer(x); }
  };
  // Phase de capture : « → » passerait sinon aussi au raccourci « suivant » d'app.js
  document.addEventListener("keydown", clavier, true);

  function afficher() {
    const h = partie.historique, s = devinScore(partie);
    compteur.textContent = T("Coup {0} / {1}", Math.min(h.length + 1, coups), coups) + ", " + T("niveau {0}", niveau);
    rempli.style.width = (100 * h.length / coups) + "%";
    // Pendant la partie : le score de la machine, et ce qu'il serait face à un joueur parfaitement au hasard
    tableau.replaceChildren(el("span", "devin-score", h.length ? T("{0} / {1}", s.k, s.n) : "0"),
      el("span", null, h.length ? T(tache === "pfc" ? "manches où elle vous a deviné ({0})." : tache === "cachette" ? "fois où elle vous a trouvé ({0})." : "coups devinés par la machine ({0}).", Math.round(100 * s.k / s.n) + PC) + " " + T("Au hasard : {0}.", Math.round(100 * s.hasard) + PC)
        : T("Au hasard, la machine devinerait {0} de vos choix.", Math.round(100 * s.hasard) + PC)));
    etatPrediction.textContent = typo(T("Prédiction du coup {0} : notée, face cachée.", h.length + 1));
    bilanAvant.hidden = h.length < minimum;
  }

  function jouer(x) {
    if (finie || !partie.engagee) return;
    const prevu = partie.engagee;
    const coup = devinJouer(partie, x, performance.now() - debut);
    const n = partie.historique.length;
    // Révélation de la prédiction qui vient d'être jouée
    let texte;
    if (tache === "gd") texte = T("Vous : {0}. Prédiction : {1}.", devinNom(tache, x), devinNom(tache, prevu.predit)) + " " + (coup.ok ? T("Deviné.") : T("Raté pour elle."));
    else if (tache === "pfc") texte = T("Vous : {0}. Elle vous prédisait {1} et a joué {2}.", devinNom(tache, x), devinNom(tache, prevu.predit), devinNom(tache, coup.m)) + " " + T(coup.r === 1 ? "Gagné." : coup.r === 0 ? "Égalité." : "Perdu : deviné.");
    else texte = T("Vous : case {0}. Elle a fouillé les cases {1}.", x + 1, coup.a.map(c => c + 1).sort((a, b) => a - b).join(", ")) + " " + (coup.ok ? T("Trouvé.") : T("Pas trouvé."));
    revelation.textContent = typo(texte);
    jeton.textContent = coup.ok ? "✓" : "✗";
    jeton.classList.toggle("devine", coup.ok);
    animer(jeton, [{ transform: "rotateY(90deg)" }, { transform: "none" }], { duration: 220 });
    // Cachette : les cases fouillées et la vôtre restent marquées jusqu'au coup suivant (forme et texte, pas la couleur seule)
    if (tache === "cachette") boutons.forEach((b, c) => {
      const fouillee = coup.a.includes(c), ici = c === x;
      b.classList.toggle("fouillee", fouillee);
      b.classList.toggle("ici", ici);
      b.querySelector(".devin-marque").textContent = typo([ici ? T("vous") : "", fouillee ? T("fouillée") : ""].filter(Boolean).join(", "));
    });
    const marque = el("span", coup.ok ? "devine" : null, tache === "cachette" ? String(x + 1) : devinNom(tache, x).charAt(0).toUpperCase());
    trace.appendChild(marque);
    while (trace.childNodes.length > n - Math.max(0, (Math.ceil(n / 10) - 2) * 10)) trace.firstChild.remove();
    // Niveaux 4 et 5 : ce que la machine remarque, tous les dix coups (constat sur les trente derniers coups)
    if (partie.second) {
      const r = devinRemarque(partie, derniereRemarque);
      if (r) {
        const minuscule = t => t.charAt(0).toLowerCase() + t.slice(1), m = Math.min(n, DEVIN_FENETRE);
        const ancienne = devinTexteFaille(tache, r.faille);
        const phrase = T("Coup {0}.", n) + " " + (r.type === "faille"
          ? T("Sur vos {0} derniers coups, une habitude ressort : « {1} ».", m, minuscule(ancienne.titre)) + " " + ancienne.detail
          : T("Habitude corrigée : « {0} » ne se voit plus sur vos {1} derniers coups.", minuscule(ancienne.titre), m) + (r.actuelle ? " " + devinTexteFaille(tache, r.actuelle).detail : ""));
        remarque.textContent = typo(phrase);
        remarque.hidden = false;
        derniereRemarque = r.type === "faille" ? r.faille : null;
      }
    }
    if (n >= coups) { terminer(); return; }
    devinPredire(partie);
    afficher();
    devinCadrer(tete, scellee);
    debut = performance.now();
  }

  function terminer() {
    if (finie) return;
    finie = true;
    document.removeEventListener("keydown", clavier, true);
    devinBilan(zone, partie);
  }

  devinPredire(partie);
  afficher();
}

// Garde à l'écran le jeu en cours (de l'en-tête de la partie à la révélation) : sur téléphone, la consigne au-dessus
// le pousse sous la barre de navigation. Défilement immédiat, et seulement s'il en manque un morceau : celui qui fait
// défiler la page pour lire n'est ramené qu'au coup suivant.
function devinCadrer(haut, bas) {
  const entete = document.querySelector(".entete");
  const plafond = entete && getComputedStyle(entete).position === "sticky" ? entete.getBoundingClientRect().bottom : 0;
  const plancher = window.innerHeight - (window.innerWidth < 760 ? 70 : 0);
  const t = haut.getBoundingClientRect().top, b = bas.getBoundingClientRect().bottom;
  if (b > plancher - 8 || t < plafond) window.scrollBy({ top: t - plafond - 8, behavior: "instant" });
}

// ===================== Bilan =====================
function devinBilan(zone, partie) {
  const { tache, niveau } = partie;
  const h = partie.historique, s = devinScore(partie);
  zone.replaceChildren();
  // Enregistrement : points d'atelier sans note (gagner contre la machine dépend d'elle autant que de vous), et
  // l'historique des parties, lu par le bilan et le portrait
  const place = el("div");
  noterPartie(DEVIN_ID, undefined, undefined, undefined, (points, bloque, limite) => { const l = lignePoints(points, bloque, limite); if (l) place.replaceWith(l); });
  const parties = lire("imprevisible", []);
  parties.push({ j: aujourdHui(), v: niveau, n: s.n, k: s.k });
  ecrire("imprevisible", parties.slice(-200));
  // Habitudes : retenues pour la partie suivante à ce jeu (pas pour une partie trop courte, qui ne dit presque rien)
  if (h.length >= partie.minimum) {
    const toutes = lire("devinHabitudes", {});
    toutes[tache] = devinHabitudes(partie, toutes[tache]);
    ecrire("devinHabitudes", toutes);
  }

  zone.append(el("p", "consigne", T("Bilan du niveau {0} ({1})", niveau, T(DEVIN_PRESENTATION[niveau][0]).toLowerCase())),
    el("p", "grand-score", T("{0} / {1}", s.k, s.n)), place);
  const attendu = s.n * s.hasard;
  zone.appendChild(paragraphe(T(tache === "pfc" ? "Manches où la machine vous a deviné : {0} sur {1} ({2}). Face à un joueur parfaitement au hasard, elle en devinerait {3} en moyenne ({4})." : "Coups où la machine vous a deviné : {0} sur {1} ({2}). Face à un joueur parfaitement au hasard, elle en devinerait {3} en moyenne ({4}).",
    s.k, s.n, Math.round(100 * s.k / s.n) + PC, fr(Number(attendu.toFixed(1))), Math.round(100 * s.hasard) + PC)));
  // Verdict : test unilatéral (la machine fait-elle mieux que le hasard ?), et l'autre côté (l'a-t-on déjouée ?)
  const pBas = devinBinomiale(s.n, s.hasard).slice(0, s.k + 1).reduce((a, b) => a + b, 0);   // P(au plus k devinés)
  const verdict = s.p < 0.001 ? ["faux", "La machine vous a lu : elle fait bien mieux que le hasard."]
    : s.p < 0.05 ? ["faux", "La machine fait nettement mieux que le hasard : vos choix ont des régularités."]
    : pBas < 0.05 ? ["juste", "Vous l'avez déjouée : elle fait nettement moins bien que le hasard. Vous avez anticipé ses prédictions."]
    : ["juste", "La machine ne fait pas nettement mieux que le hasard : vous lui avez échappé, cette fois."];
  zone.appendChild(el("p", "verdict " + verdict[0], verdict[1]));
  zone.appendChild(paragraphe(T("Si vous aviez choisi vraiment au hasard, elle aurait fait au moins aussi bien dans {0}.", devinProba(s.p)), "source"));

  // Niveau automatique : échapper à la machine fait monter d'un niveau
  const reglage = niveauAtelier(DEVIN_ID);
  enregistrerNiveau(DEVIN_ID, { parties: reglage.parties + 1 });
  if (reglage.mode === "auto" && s.p >= 0.05) {
    if (niveau < DEVIN_NIVEAU_MAX) {
      enregistrerNiveau(DEVIN_ID, { niveau: niveau + 1, serie: 0 });
      zone.appendChild(el("p", "verdict juste", T("Niveau suivant : {0}.", T(DEVIN_PRESENTATION[niveau + 1][0]))));
    } else zone.appendChild(paragraphe("Vous avez échappé au niveau le plus difficile. Recommencez : une fois peut être de la chance, deux fois beaucoup moins."));
  }

  // Ce que la machine a trouvé : failles retenues après correction de Holm, rangées par famille de motifs. Une famille
  // sans faille nette n'est pas un brevet de hasard : rien ne s'y écarte assez du hasard pour l'affirmer.
  const failles = devinFailles(tache, h), tests = devinTestsDeLaTache(tache, h), testes = tests.length;
  zone.appendChild(el("h2", "devin-titre", "Ce que la machine a trouvé"));
  zone.appendChild(paragraphe(failles.length
    ? T(failles.length > 1 ? "{0} habitudes nettes parmi les {1} comportements testés, famille par famille :" : "Une habitude nette parmi les {1} comportements testés, famille par famille :", failles.length, testes)
    : T("Aucune régularité nette parmi les {0} comportements testés : aucun ne s'écarte assez du hasard pour l'affirmer, compte tenu du nombre de tests. Famille par famille :", testes)));
  const familles = el("ul", "liste-simple devin-failles");
  Object.keys(DEVIN_FAMILLES).forEach(fam => {
    const testees = tests.filter(t => devinFamille(t.id) === fam);
    if (!testees.length) return;   // famille sans test à ce jeu ou sur cette partie (trop courte pour « fin de partie »)
    const [nom, regarde] = DEVIN_NOMS_FAMILLES[fam];
    const li = el("li");
    li.append(el("strong", null, T(nom)), texteNoeud(" (" + T(regarde) + ") : "));
    const trouvees = failles.filter(f => devinFamille(f.id) === fam);
    if (!trouvees.length) li.appendChild(texteNoeud(T("rien de net.")));
    trouvees.forEach((f, i) => {
      const t = devinTexteFaille(tache, f);
      if (i) li.appendChild(texteNoeud(" "));
      li.append(el("em", null, t.titre + "."), texteNoeud(" " + typo(t.detail) + " "), el("span", "source", "(" + devinP(f.p) + ")"));
    });
    familles.appendChild(li);
  });
  zone.appendChild(familles);

  // Courbe : réussite de la machine par tranche de dix coups, et la ligne du hasard
  const courbe = devinCourbe(h);
  if (courbe.length >= 2) {
    zone.appendChild(el("h2", "devin-titre", "Elle apprend"));
    zone.appendChild(devinDessinCourbe(courbe, s.hasard));
    zone.appendChild(paragraphe(T("Coups devinés par tranche de dix : {0}. La ligne pointillée : le hasard ({1}).", courbe.map(r => Math.round(100 * r) + PC).join(LANGUE === "en" ? ", " : " ; "), Math.round(100 * s.hasard) + PC), "source"));
  }

  // Ce qu'elle pense de vous : les hypothèses qui pèsent le plus à la fin
  zone.appendChild(el("h2", "devin-titre", "Ce qu'elle pense de vous"));
  zone.appendChild(paragraphe("Elle fait tourner plusieurs hypothèses à la fois ; chacune gagne du poids quand elle prédit bien vos choix. À la fin de la partie, elle vous prédit surtout d'après :"));
  const poids = el("ul", "devin-poids");
  devinPoids(partie).slice(0, 4).forEach(({ id, poids: w }) => {
    const li = el("li");
    const barre = el("span", "devin-barre");
    // Une part non nulle reste visible (2 % au moins) ; une part nulle, vide
    const pc = Math.round(100 * w);
    barre.style.setProperty("--part", (pc ? Math.max(2, pc) : 0) + "%");
    li.append(el("span", "devin-libelle", T(DEVIN_HYPOTHESES[id] || id)), barre, el("span", "devin-part", pc + PC));
    poids.appendChild(li);
  });
  zone.appendChild(poids);
  if (partie.second && partie.K === 3) {
    // Rotations du second étage : 0 comme prédit, 2 un coup d'avance (bat son coup), 1 deux coups d'avance
    const r = devinExpertDominant(partie).rotations.map(w => Math.round(100 * w) + PC);
    zone.appendChild(paragraphe(T("Ses soupçons à la fin : vous jouez comme elle le prédit ({0}), vous avez un coup d'avance sur elle ({1}), vous en avez deux ({2}).", r[0], r[2], r[1]), "source"));
  } else if (partie.second) {
    const { inverse } = devinExpertDominant(partie);
    zone.appendChild(paragraphe(T("Son soupçon « il lit mes prédictions et les déjoue » pèse {0} à la fin.", Math.round(100 * inverse) + PC), "source"));
  }
  if (partie.habitudes) zone.appendChild(paragraphe("Elle a commencé cette partie avec ce qu'elle avait retenu de vos parties précédentes à ce jeu.", "source"));

  // Vos parties à ce niveau
  const memes = parties.filter(x => x.v === niveau && x.n > 0).slice(-8);
  if (memes.length > 1) zone.appendChild(paragraphe(T("Vos dernières parties à ce niveau, coups devinés : {0}.", memes.map(x => Math.round(100 * x.k / x.n) + PC).join(LANGUE === "en" ? ", " : " ; ")), "source"));

  zone.appendChild(calculEnDetail([
    "Avant chacun de vos choix, la machine calcule sa prédiction à partir de vos seuls coups passés, et ne la change plus. Le banc d'essai du site vérifie qu'aucune prédiction ne dépend d'un coup à venir.",
    "Chaque hypothèse donne une probabilité à chaque choix possible. Après votre choix, son poids est multiplié par la probabilité qu'elle lui donnait, avec un léger oubli du passé pour suivre un joueur qui change de manière. La prédiction est le choix le plus probable selon le mélange pondéré.",
    ...(partie.second && partie.K === 2 ? ["Au niveau 4, un second étage met en concurrence cette prédiction et son contraire : si vous déjouez systématiquement la machine, c'est le contraire qui prend le poids."] : []),
    ...(partie.second && partie.K === 3 ? [
      "Au niveau 5, certaines hypothèses sont des arbres de contexte : elles pèsent ensemble tous les enchaînements possibles, du plus court au plus long, et chaque situation retient la longueur qui la prédit le mieux. D'autres font tourner en elles une machine plus simple, pour reconnaître le joueur qui croit la déjouer en l'anticipant.",
      "Un second étage met en concurrence trois lectures de la prédiction : vous jouez comme prévu, vous jouez ce qui bat son coup (un coup d'avance), ou ce qui bat sa parade (deux coups d'avance). À chaque coup, une petite part du poids revient aux hypothèses écartées : si vous changez de manière, elle vous suit en quelques coups."] : []),
    "Le temps de chaque choix est mesuré, mais seul celui des coups déjà joués sert : celui du coup en cours n'est connu qu'une fois le choix fait. Les habitudes retenues d'une partie à l'autre sont le poids des hypothèses et des comptes (« après une défaite, il change 7 fois sur 10 ») ; ni vos coups ni vos temps ne sont gardés.",
    T("Si vous choisissez au hasard, chaque coup est deviné avec la probabilité {0}, indépendamment des autres : le nombre de coups devinés suit une loi binomiale.", fr(Number(s.hasard.toFixed(3)))),
    T("= Devinés ~ B({0} ; {1}) : moyenne {2}", s.n, fr(Number(s.hasard.toFixed(3))), fr(Number(attendu.toFixed(1)))),
    T("= P(au moins {0} devinés) : {1}", s.k, devinP(s.p)),
    T("Chaque faille est un test de l'hypothèse « vous choisissez au hasard, sans tenir compte du passé » : la proportion observée suit alors une loi binomiale (ou de Poisson-binomiale, quand la probabilité attendue change d'un coup à l'autre). Le p d'une faille est la probabilité, sous cette hypothèse, d'un écart au moins aussi grand. {0} tests ici ; la correction de Holm garde à 5 % le risque d'annoncer au moins une fausse faille à quelqu'un qui joue vraiment au hasard.", testes)
  ]));

  // Audit de densité du 11 décembre 2026 (coupe C) : l'essentiel visible, les études dans « Pour aller plus loin », replié
  const explication = ajouterExplication(zone, "Ce que montre cet atelier", [
    "Choisir au hasard est presque impossible : on évite les longues séries, on alterne trop, on réagit à ce qui vient de se passer. Une machine qui se contente de compter vos habitudes en tire parti. Elle ne lit que vos coups : rien d'autre.",
    "Être imprévisible ne demande pas d'être astucieux, mais de ne suivre aucune règle : ni « changer après une défaite », ni « ne jamais rejouer la même chose ». La seule défense sûre est un vrai tirage au sort (une pièce, un dé)."
  ], [["#biais/erreur-du-joueur", "Erreur du joueur"], ["#chiffres/ecrire-hasard", "Atelier : écrire le hasard"], ["#chiffres/hasard", "Atelier : le vrai hasard"]]);
  explication.insertBefore(calculEnDetail([
    "Quand on demande d'inventer une suite aléatoire, la plupart des gens changent trop souvent de face et évitent les longues séries, qui leur paraissent « trop régulières » pour être dues au hasard (synthèses de Wagenaar, 1972, et de Falk et Konold, 1997).",
    // Contre-vérifié le 3 décembre 2026 (tests/propositions-imprevisible.md, pfc-wang-2014) : article lu en texte
    // intégral (PMC5376050) ; Dyson et al., Scientific Reports, 6, 20479, 2016, confirme le changement après une défaite
    // Vérifié sur la source primaire le 4 décembre 2026 : Brockbank et Vul, « Humans fail to outwit adaptive rock, paper,
    // scissors opponents », Proceedings of the Annual Meeting of the Cognitive Science Society, 43, 2021 (texte intégral,
    // escholarship.org/uc/item/1rc5v2nn) : 194 étudiants, 300 manches, huit programmes ; les deux plus simples
    // contre-exploités, les trois plus complexes gagnants (t(24) = 2,44 ; t(19) = 4,36 ; t(25) = 5,68)
    // Vérifié sur la source primaire le 15 décembre 2026 : Scott Aaronson, notes de cours « PHYS771 Lecture 18: Free
    // Will » (scottaaronson.com/democritus/lec18.html ; livre : Quantum Computing Since Democritus, Cambridge University
    // Press, 2013, chap. 19) : touches « f » ou « d », « about 70% », puis « between 70% and 80% » dans son cours
    // (tests/propositions-imprevisible.md, oracle-aaronson ; « fait la même chose » plutôt que « le principe vient de »)
    ...(tache === "gd" ? ["Un petit programme décrit par l'informaticien Scott Aaronson fait la même chose : on appuie « au hasard » sur la touche F ou la touche D, et il devine la suivante d'après les précédentes. Dans un de ses cours, raconte-t-il, il devinait juste sept à huit fois sur dix : une anecdote, sans protocole publié, avec d'autres joueurs et un autre programme que la machine de ce site."] : []),
    ...(niveau === 5 ? ["Dans une expérience publiée en 2021, des étudiants ont joué 300 manches de pierre-feuille-ciseaux contre l'un de huit programmes, chacun exploitant une régularité différente de leurs coups. Ils ont battu les deux plus simples, qui comptaient seulement la façon dont ils passaient d'un coup au suivant, mais ont perdu, régulièrement, contre les trois qui regardaient leurs deux coups précédents, leur coup et celui de l'adversaire, ou leur dernier changement et son résultat (Brockbank et Vul, Cognitive Science Society). Le niveau 5 cherche ces trois régularités."] : []),
    ...(tache === "pfc" ? ["Dans une expérience publiée en 2014, 360 étudiants, par groupes de six, ont joué 300 manches de pierre-feuille-ciseaux. Chaque coup revenait à peu près une fois sur trois, comme au hasard, mais les choix dépendaient du résultat de la manche précédente. Après une victoire, rejouer le même coup était, des trois choix possibles, le plus fréquent ; après une défaite, dans quatre des cinq variantes du jeu (le gain d'une victoire changeait de l'une à l'autre), les joueurs changeaient plus souvent de coup qu'ils ne le gardaient (Wang, Xu et Zhou, Scientific Reports)."] : []),
  ], "Pour aller plus loin"), explication.querySelector(".voir-aussi"));
  boutonRejouer(zone, () => devinAtelier(zone), "Rejouer");
}

// Barres de la courbe d'apprentissage, et ligne du hasard (pointillée : pas de couleur seule)
function devinDessinCourbe(courbe, hasard) {
  const L = 320, H = 150, g = 40, d = 8, haut = 10, bas = 24;   // g : place des « 100 % », sans rognure
  const s = svg("svg", { viewBox: `0 0 ${L} ${H}`, class: "devin-courbe", role: "img", "aria-label": T("Coups devinés par tranche de dix coups") });
  const y = v => haut + (1 - v) * (H - haut - bas);
  [0, 0.5, 1].forEach(v => {
    s.appendChild(svg("line", { x1: g, x2: L - d, y1: y(v), y2: y(v), class: "devin-repere" }));
    s.appendChild(texteSvg(g - 4, y(v) + 4, Math.round(100 * v) + PC, { "text-anchor": "end" }));
  });
  const pas = (L - g - d) / courbe.length;
  courbe.forEach((v, i) => {
    s.appendChild(svg("rect", { x: g + i * pas + pas * 0.18, y: y(v), width: pas * 0.64, height: Math.max(0, y(0) - y(v)), class: "devin-barre-courbe" }));
    s.appendChild(texteSvg(g + (i + 0.5) * pas, H - 8, String((i + 1) * 10), { "text-anchor": "middle" }));
  });
  s.appendChild(svg("line", { x1: g, x2: L - d, y1: y(hasard), y2: y(hasard), class: "devin-ligne-hasard" }));
  return s;
}

JEUX.push({
  id: DEVIN_ID,
  section: "perception",
  picto: "devin",
  couleur: "#5b4b9a",
  duree: "2 à 4 min",
  titre: "Imprévisible ?",
  resume: "Une machine note sa prédiction avant chacun de vos choix : gauche ou droite, pierre-feuille-ciseaux, cachette. Puis elle vous dit quelles habitudes vous ont trahi.",
  lancer(zone) { devinAtelier(zone); }
});
