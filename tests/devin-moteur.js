// Banc « devin » : le moteur de l'atelier « Imprévisible ? » (static/devin.js), hors navigateur (Node.js).
//   node tests/devin-moteur.js RAPPORT
// Le moteur est chargé seul, sans le reste du site (il n'en dépend pas). Joueurs simulés à graine : les résultats sont
// reproductibles. Ce que l'on vérifie :
//   - la règle du jeu : prédiction arrêtée avant le choix, qui ne dépend d'aucun choix futur (aucune fuite) ;
//   - les lois (binomiale, Poisson-binomiale) contre un calcul exact en entiers (BigInt), fait ici indépendamment ;
//   - l'honnêteté : face à un joueur vraiment au hasard, la machine ne fait pas mieux que le hasard, et le bilan
//     n'annonce une faille que rarement (au plus 5 % des parties en théorie, correction de Holm) ;
//   - l'efficacité : face à des joueurs simulés qui ont une faille connue, la machine fait mieux que le hasard et
//     nomme cette faille ; un niveau plus haut lit mieux les joueurs qui réagissent au résultat.
const fs = require("fs"), vm = require("vm"), path = require("path");
const source = fs.readFileSync(path.join(__dirname, "..", "static", "devin.js"), "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(source + "\n;this.D = { DEVIN_NIVEAUX, DEVIN_NIVEAU_MAX, devinNouvellePartie, devinPredire, devinJouer, devinScore, devinFailles, devinTestsDeLaTache, devinRemarque, devinExpertDominant, devinCourbe, DEVIN_FAMILLES, devinHabitudes, devinBinomiale, devinPoissonBinomiale, devinQueue, devinAlea, devinBat, devinRangs };", ctx);
const D = ctx.D;

const lignes = [];
let reussies = 0, total = 0;
const ok = (libelle, condition, detail = "") => {
  total++;
  if (condition) reussies++;
  lignes.push((condition ? "OK    " : "ECHEC ") + libelle + (detail !== "" ? " : " + detail : ""));
};
const pc = x => (100 * x).toFixed(1) + " %";

// Une partie complète : joueur(historique, alea, partie) rend le choix, ou [choix, temps en ms]
function jouer(niveau, joueur, graine, coups) {
  const partie = D.devinNouvellePartie(niveau, graine);
  const r = D.devinAlea(graine * 7919 + 13);
  const n = coups || partie.coups;
  for (let t = 0; t < n; t++) {
    D.devinPredire(partie);
    const j = joueur(partie.historique, r, partie);
    if (Array.isArray(j)) D.devinJouer(partie, j[0], j[1]); else D.devinJouer(partie, j);
  }
  return partie;
}
// Série de parties : précision moyenne, part des parties où la machine bat nettement le hasard, failles trouvées
function serie(niveau, joueur, n = 300) {
  let precision = 0, nettes = 0, avecFaille = 0;
  const failles = {}, dominants = {}, parPartie = [];
  for (let g = 1; g <= n; g++) {
    const p = jouer(niveau, joueur, g);
    const s = D.devinScore(p);
    precision += s.k / s.n;
    if (s.p < 0.05) nettes++;
    const f = D.devinFailles(p.tache, p.historique);
    if (f.length) avecFaille++;
    const ids = new Set(f.map(x => x.id));
    ids.forEach(id => { failles[id] = (failles[id] || 0) + 1; });
    parPartie.push(ids);
    const d = D.devinExpertDominant(p).id;
    dominants[d] = (dominants[d] || 0) + 1;
  }
  // faille(a, b…) : part des parties où l'une au moins de ces failles est nommée
  const faille = (...liste) => parPartie.filter(ids => liste.some(id => ids.has(id))).length / n;
  return { precision: precision / n, nettes: nettes / n, avecFaille: avecFaille / n, faille, failles, dominants };
}

// ---------- Joueurs simulés ----------
const dernier = h => h[h.length - 1];
const J = {
  hasard: K => (h, r) => Math.floor(r() * K),
  // Change de côté avec la probabilité q (une pièce : 0,5)
  alterne: q => (h, r) => !h.length ? 0 : (r() < q ? 1 - dernier(h).c : dernier(h).c),
  // Alterne un peu trop et rompt presque toujours les séries de trois
  humain: () => (h, r) => { if (!h.length) return 0; const l = dernier(h).c; let s = 0; for (let i = h.length - 1; i >= 0 && h[i].c === l; i--) s++; return r() < (s >= 3 ? 0.9 : 0.6) ? 1 - l : l; },
  // Démasqué : change de côté ; pas démasqué : garde son côté
  reactif: () => (h, r) => { if (!h.length) return 0; const d = dernier(h); return d.ok ? (r() < 0.75 ? 1 - d.c : d.c) : (r() < 0.7 ? d.c : 1 - d.c); },
  // Pierre, feuille, ciseaux : passe au coup qui bat le sien ; ou rejoue après une victoire et, après une défaite, joue
  // ce qui aurait battu la machine
  cyclique: () => (h, r) => !h.length ? 0 : (r() < 0.6 ? (dernier(h).c + 1) % 3 : Math.floor(r() * 3)),
  revanche: () => (h, r) => { if (!h.length) return 0; const d = dernier(h); if (d.r === 1 && r() < 0.7) return d.c; if (d.r === -1 && r() < 0.7) return D.devinBat(d.m); return Math.floor(r() * 3); },
  // Cachette : couvre la grille (case parmi les trois moins récemment utilisées) ; ou fuit les cases fouillées
  couvre: () => (h, r) => { if (h.length && r() < 0.7) { const rg = D.devinRangs(h); const c = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => rg[x] < 3); return c[Math.floor(r() * 3)]; } return Math.floor(r() * 9); },
  fuit: () => (h, r) => { if (!h.length || r() >= 0.85) return Math.floor(r() * 9); const a = dernier(h).a; const c = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => !a.includes(x)); return c[Math.floor(r() * c.length)]; },
  // Au hasard, avec un temps de réponse : plus court quand il rejoue la même touche (coût de changement moteur), ce qui
  // ne rend pas ses choix prévisibles : le bilan ne doit pas lui prêter de faille de rythme
  hasardTemps: K => (h, r) => { const x = Math.floor(r() * K); return [x, (h.length && x === dernier(h).c ? 350 : 650) + 400 * r()]; },
  // Rééquilibre : sur six coups déséquilibrés, va vers le côté le moins joué
  reequilibre: () => (h, r) => { if (h.length < 6 || r() >= 0.85) return r() < 0.5 ? 0 : 1; const d = h.slice(-6).filter(c => c.c === 1).length; return d === 3 ? (r() < 0.5 ? 0 : 1) : d > 3 ? 0 : 1; },
  // Rythme : après un coup rapide, il change de côté ; après un coup lent, il joue au hasard
  rythme: () => (h, r) => { const vite = r() < 0.5, t = vite ? 300 + 100 * r() : 900 + 300 * r(); if (!h.length || !(dernier(h).t < 600)) return [r() < 0.5 ? 0 : 1, t]; return [r() < 0.85 ? 1 - dernier(h).c : dernier(h).c, t]; },
  // Se lasse : au hasard pendant les deux premiers tiers, puis alterne
  lasse: () => (h, r) => h.length < 67 || r() >= 0.9 ? (r() < 0.5 ? 0 : 1) : 1 - dernier(h).c,
  imite: () => (h, r) => !h.length || r() >= 0.65 ? Math.floor(r() * 3) : dernier(h).m,
  miroir: () => (h, r) => !h.length || r() >= 0.6 ? Math.floor(r() * 9) : 8 - dernier(h).c,
  // Les trois dépendances que les joueurs de Brockbank et Vul (2021) n'ont pas su briser, chacune tirée d'une table au
  // hasard (graine fixe) et suivie sept fois sur dix
  deuxCoups: table => (h, r) => h.length < 2 || r() >= 0.7 ? Math.floor(r() * 3) : table[h[h.length - 2].c * 3 + dernier(h).c],
  croise: table => (h, r) => !h.length || r() >= 0.7 ? Math.floor(r() * 3) : table[dernier(h).c * 3 + dernier(h).m],
  transitionResultat: table => (h, r) => { if (h.length < 2 || r() >= 0.7) return Math.floor(r() * 3); const tr = (dernier(h).c - h[h.length - 2].c + 3) % 3; return (dernier(h).c + table[tr * 3 + dernier(h).r + 1]) % 3; },
  // Anticipe : tient sa propre machine de niveau 2 et joue ce qui bat le coup qu'elle jouerait (un coup d'avance)
  anticipe: () => { let copie = null; return (h, r) => {
    if (!h.length) copie = D.devinNouvellePartie(2, 77);
    else D.devinJouer(copie, dernier(h).c);
    const p = D.devinPredire(copie);
    return r() < 0.75 ? D.devinBat(p.action[0]) : Math.floor(r() * 3);
  }; },
  // Change de manière tous les vingt coups : cyclique, puis revanche, puis rejoue toujours
  changeant: () => { const a = J.cyclique(), b = J.revanche(); return (h, r) => h.length < 20 ? a(h, r) : h.length < 40 ? b(h, r) : (!h.length || r() >= 0.8 ? Math.floor(r() * 3) : dernier(h).c); }
};
const tableAuHasard = graine => { const r = D.devinAlea(graine); return Array.from({ length: 9 }, () => Math.floor(r() * 3)); };

// ---------- Règle du jeu ----------
ok("cinq niveaux", D.DEVIN_NIVEAU_MAX === 5 && [1, 2, 3, 4, 5].every(n => !!D.DEVIN_NIVEAUX[n]));
ok("chaque niveau crée ses experts", [1, 2, 3, 4, 5].every(n => { try { return D.devinNouvellePartie(n, 1).experts.length === D.DEVIN_NIVEAUX[n].experts.length; } catch (e) { return false; } }));
ok("chaque niveau ajoute des hypothèses (plus d'experts au niveau 4 qu'au niveau 1)", D.DEVIN_NIVEAUX[4].experts.length > D.DEVIN_NIVEAUX[1].experts.length && D.DEVIN_NIVEAUX[1].experts.every(e => D.DEVIN_NIVEAUX[4].experts.includes(e)));
const sans = D.devinNouvellePartie(1, 1);
let refuse = false;
try { D.devinJouer(sans, 0); } catch (e) { refuse = true; }
ok("jouer sans prédiction arrêtée est refusé", refuse);
D.devinPredire(sans);
refuse = false;
try { D.devinJouer(sans, 2); } catch (e) { refuse = true; }
ok("un choix hors des options est refusé", refuse);

// Déterminisme : même graine, mêmes choix, mêmes prédictions
const traces = graine => { const p = D.devinNouvellePartie(4, graine); const r = D.devinAlea(5); const t = []; for (let i = 0; i < 100; i++) { t.push(D.devinPredire(p).predit); D.devinJouer(p, r() < 0.5 ? 0 : 1); } return t.join(""); };
ok("déterminisme : même graine, mêmes prédictions", traces(3) === traces(3));

// Aucune fuite : deux suites identiques jusqu'au coup t, différentes ensuite, ont les mêmes prédictions jusqu'au coup t
let fuites = 0;
for (const niveau of [1, 2, 3, 4, 5]) {
  const K = D.DEVIN_NIVEAUX[niveau].K;
  for (let essai = 0; essai < 20; essai++) {
    const r = D.devinAlea(100 + essai);
    const suite = Array.from({ length: 40 }, () => Math.floor(r() * K));
    const t = 5 + Math.floor(r() * 30);
    const autre = suite.map((x, i) => (i >= t ? (x + 1) % K : x));
    const predictions = choix => { const p = D.devinNouvellePartie(niveau, 9); return choix.map(x => { const e = D.devinPredire(p); D.devinJouer(p, x); return e.action.join(",") + "/" + e.loi.map(v => v.toFixed(12)).join(","); }); };
    const a = predictions(suite), b = predictions(autre);
    for (let i = 0; i <= t; i++) if (a[i] !== b[i]) { fuites++; break; }
  }
}
ok("aucune fuite : la prédiction d'un coup ne dépend d'aucun choix à venir (100 essais)", fuites === 0, fuites + " fuite(s)");

// Résultats des coups
const pfc = jouer(2, J.hasard(3), 4);
ok("pierre-feuille-ciseaux : la machine joue ce qui bat sa prédiction", pfc.historique.every(c => c.a[0] === D.devinBat(c.m === undefined ? -1 : (c.a[0] + 2) % 3) && c.m === c.a[0]));
ok("pierre-feuille-ciseaux : perdu si et seulement si la machine a deviné", pfc.historique.every(c => (c.r === -1) === c.ok && [-1, 0, 1].includes(c.r)));
ok("pierre-feuille-ciseaux : nul si le joueur joue le coup de la machine, gagné s'il le bat", pfc.historique.every(c => (c.r === 0) === (c.c === c.m) && (c.r === 1) === (c.c === D.devinBat(c.m))));
const cachette = jouer(3, J.hasard(9), 4);
ok("cachette : trois cases fouillées, distinctes", cachette.historique.every(c => c.a.length === 3 && new Set(c.a).size === 3 && c.a.every(x => x >= 0 && x < 9)));
ok("cachette : trouvé si et seulement si la case est fouillée", cachette.historique.every(c => c.ok === c.a.includes(c.c)));
ok("courbe : une valeur par tranche de dix coups", D.devinCourbe(jouer(4, J.hasard(2), 2).historique).length === 10);

// ---------- Lois ----------
const C = (n, k) => { let r = 1n; for (let i = 1n; i <= BigInt(k); i++) r = r * (BigInt(n) - i + 1n) / i; return r; };
// P(X ≥ k) pour X ~ B(n, a/b), exact en entiers
const queueExacte = (n, k, a, b) => { let num = 0n; for (let i = k; i <= n; i++) num += C(n, i) * BigInt(a) ** BigInt(i) * BigInt(b - a) ** BigInt(n - i); return Number(num * 10n ** 15n / BigInt(b) ** BigInt(n)) / 1e15; };
for (const [n, k, a, b] of [[60, 39, 1, 2], [100, 60, 1, 2], [45, 22, 1, 3], [36, 18, 1, 3], [36, 9, 1, 9]]) {
  const calcul = D.devinQueue(D.devinBinomiale(n, a / b), k, "haut"), exact = queueExacte(n, k, a, b);
  ok(`binomiale : P(X ≥ ${k}) pour B(${n}, ${a}/${b})`, Math.abs(calcul - exact) < 1e-10, calcul + " contre " + exact);
}
ok("binomiale : somme des probabilités égale à 1", [10, 60, 100].every(n => Math.abs(D.devinBinomiale(n, 1 / 3).reduce((a, b) => a + b, 0) - 1) < 1e-12));
ok("bilatéral, loi symétrique : le double de la queue", Math.abs(D.devinQueue(D.devinBinomiale(60, 0.5), 39) - 2 * queueExacte(60, 39, 1, 2)) < 1e-10);
const pb = D.devinPoissonBinomiale(new Array(30).fill(0.25)), bi = D.devinBinomiale(30, 0.25);
ok("Poisson-binomiale à probabilités égales : la binomiale", pb.every((v, k) => Math.abs(v - bi[k]) < 1e-12));

// ---------- Honnêteté : joueurs vraiment au hasard ----------
const hasards = {};
for (const niveau of [1, 2, 3, 4, 5]) {
  const n = D.DEVIN_NIVEAUX[niveau];
  const s = serie(niveau, J.hasard(n.K), 1000);
  hasards[niveau] = s;
  const attendu = n.fouille / n.K;
  ok(`niveau ${niveau}, joueur au hasard : la machine devine au niveau du hasard (${pc(attendu)})`, Math.abs(s.precision - attendu) < 0.012, pc(s.precision));
  ok(`niveau ${niveau}, joueur au hasard : « mieux que le hasard » dans au plus 7 % des parties (test à 5 %)`, s.nettes <= 0.07, pc(s.nettes));
  ok(`niveau ${niveau}, joueur au hasard : une faille annoncée dans au plus 7 % des parties (Holm à 5 %)`, s.avecFaille <= 0.07, pc(s.avecFaille) + " " + JSON.stringify(s.failles));
}

// Au hasard, mais plus rapide quand il rejoue la même touche : aucune faille de rythme ne doit lui être prêtée
for (const niveau of [1, 2, 3]) {
  const n = D.DEVIN_NIVEAUX[niveau];
  const s = serie(niveau, J.hasardTemps(n.K), 500);
  ok(`niveau ${niveau}, joueur au hasard plus rapide quand il rejoue : une faille annoncée dans au plus 7 % des parties`, s.avecFaille <= 0.07, pc(s.avecFaille) + " " + JSON.stringify(s.failles));
}
// Familles : chaque test produit appartient à une famille, une seule
const ids = new Set();
for (const [niveau, joueur] of [[1, J.hasardTemps(2)], [2, J.hasardTemps(3)], [3, J.hasardTemps(9)]]) {
  const p = jouer(niveau, joueur, 3);
  D.devinTestsDeLaTache(p.tache, p.historique).forEach(t => ids.add(t.id));
}
const familles = Object.values(D.DEVIN_FAMILLES).flat();
ok("familles : chaque motif testé appartient à une famille, une seule", [...ids].every(id => familles.filter(f => f === id).length === 1), [...ids].filter(id => !familles.includes(id)).join(", "));

// ---------- Efficacité : joueurs qui ont une faille connue ----------
const cas = [
  [1, "alterne à 80 %", J.alterne(0.8), 0.68, "alterne"],
  // 65 % et non plus 70 % : les motifs ajoutés en décembre 2026 (équilibre, fin de partie) font deux tests de plus, que
  // la correction de Holm paie en puissance
  [1, "humain (alterne, rompt les séries)", J.humain(), 0.57, "alterne", 0.65, ["series", "equilibre"]],
  [1, "rééquilibre", J.reequilibre(), 0.53, "equilibre", 0.7],
  [1, "change de côté après un coup rapide", J.rythme(), 0.55, "rythme", 0.6],
  [1, "se lasse (alterne en fin de partie)", J.lasse(), 0.55, "fin", 0.5, ["alterne"]],
  [2, "imite le coup de la machine", J.imite(), 0.5, "imite"],
  [3, "symétrique de la case précédente", J.miroir(), 0.45, "miroir"],
  [2, "cyclique", J.cyclique(), 0.55, "cycle"],
  [2, "revanche (rejoue après victoire, contre après défaite)", J.revanche(), 0.55, "contre"],
  [3, "couvre la grille", J.couvre(), 0.5, "recence"],
  [3, "fuit les cases fouillées", J.fuit(), 0.4, "fouille"],
  [4, "alterne à 80 %", J.alterne(0.8), 0.68, "alterne"],
  [4, "réactif (démasqué : change ; sinon garde)", J.reactif(), 0.62, "demasque"]
];
// Le joueur « humain » a deux failles faibles qui se recouvrent (il change de côté six fois sur dix, et presque toujours
// après trois coups identiques) : en 100 coups, l'une ou l'autre est nommée, pas toujours la même ; la plus fréquente
// doit rester l'alternance.
for (const [niveau, nom, joueur, seuil, faille, part = 0.8, voisines = []] of cas) {
  const s = serie(niveau, joueur, 200);
  const libelle = [faille, ...voisines].map(f => "« " + f + " »").join(" ou ");
  ok(`niveau ${niveau}, ${nom} : précision moyenne d'au moins ${pc(seuil)}`, s.precision >= seuil, pc(s.precision));
  ok(`niveau ${niveau}, ${nom} : faille ${libelle} nommée dans au moins ${pc(part)} des parties`, s.faille(faille, ...voisines) >= part, pc(s.faille(faille, ...voisines)) + " " + JSON.stringify(s.failles));
  ok(`niveau ${niveau}, ${nom} : c'est la faille nommée le plus souvent`, Object.values(s.failles).every(v => v <= s.failles[faille]));
}
// Un niveau plus haut entre plus loin dans la tête : il exploite la réaction au résultat, que le niveau 1 ignore
const r1 = serie(1, J.reactif(), 200), r4 = serie(4, J.reactif(), 200);
ok("joueur réactif : le niveau 4 le devine bien mieux que le niveau 1", r4.precision >= r1.precision + 0.08, pc(r1.precision) + " puis " + pc(r4.precision));
// Face à un joueur simple, le niveau 4 paie ses hypothèses en plus (il lui faut quelques coups pour les écarter) : on
// tolère un point et demi de moins que le niveau 1, pas davantage.
const h1 = serie(1, J.humain(), 200), h4 = serie(4, J.humain(), 200);
ok("joueur « humain » : le niveau 4 presque aussi bon que le niveau 1 (1,5 point d'écart au plus)", h4.precision >= h1.precision - 0.015, pc(h1.precision) + " puis " + pc(h4.precision));
const alt = serie(1, J.alterne(0.8), 100);
ok("joueur qui alterne : l'hypothèse qui pèse le plus parle d'alternance", ((alt.dominants.alternance || 0) + (alt.dominants.suite1 || 0)) / 100 >= 0.8, JSON.stringify(alt.dominants));

// Le stratège (niveau 5) contre le niveau 2, sur des joueurs plus fins : les dépendances complexes de Brockbank et Vul,
// le joueur qui anticipe une machine, celui qui change de manière en cours de partie. Le niveau 2 lit déjà les deux
// premières (deux derniers coups, coup de la machine) : le niveau 5 ne doit pas y perdre plus d'un point. Il doit
// nettement gagner là où le niveau 2 est aveugle.
const fins = [
  ["coup selon ses deux coups précédents", () => J.deuxCoups(tableAuHasard(11)), -0.01],
  ["coup selon son coup et celui de la machine", () => J.croise(tableAuHasard(12)), -0.01],
  ["changement selon le changement et le résultat précédents", () => J.transitionResultat(tableAuHasard(13)), 0.05],
  ["anticipe une machine de niveau 2", () => J.anticipe(), 0.3],
  ["change de manière tous les vingt coups", () => J.changeant(), -0.01]
];
for (const [nom, fabrique, marge] of fins) {
  const parties = n => { let somme = 0; for (let g = 1; g <= 150; g++) { const p = jouer(n, fabrique(), g, 60); somme += p.historique.filter(c => c.ok).length / 60; } return somme / 150; };
  const p2 = parties(2), p5 = parties(5);
  ok(marge > 0 ? `niveau 5, joueur qui ${nom} : au moins ${Math.round(100 * marge)} points de mieux que le niveau 2` : `niveau 5, joueur qui ${nom} : pas plus d'un point de moins que le niveau 2`, p5 >= p2 + marge, pc(p2) + " puis " + pc(p5));
}

// ---------- Habitudes d'une partie à l'autre ----------
// Trois parties pour apprendre, puis une quatrième : avec les habitudes, la machine lit le joueur dès les premiers coups
function avecHabitudes(niveau, fabrique, graine, retenir = true) {
  let hab = null;
  for (let k = 0; k < 4; k++) {
    const partie = D.devinNouvellePartie(niveau, graine * 10 + k, retenir ? hab : null);
    const r = D.devinAlea(graine * 7919 + k), joueur = fabrique();
    const n = k < 3 ? partie.coups : 20;
    for (let t = 0; t < n; t++) { D.devinPredire(partie); const j = joueur(partie.historique, r, partie); D.devinJouer(partie, Array.isArray(j) ? j[0] : j, Array.isArray(j) ? j[1] : undefined); }
    if (k < 3) hab = JSON.parse(JSON.stringify(D.devinHabitudes(partie, hab)));   // comme après un passage par le stockage
    else return partie.historique.filter(c => c.ok).length / 20;
  }
}
for (const [niveau, nom, fabrique, gain] of [[1, "alterne à 80 %", () => J.alterne(0.8), 0.05], [5, "changement selon le changement et le résultat", () => J.transitionResultat(tableAuHasard(13)), 0.05]]) {
  let sans = 0, avec = 0;
  for (let g = 1; g <= 100; g++) { sans += avecHabitudes(niveau, fabrique, g, false); avec += avecHabitudes(niveau, fabrique, g); }
  ok(`habitudes, niveau ${niveau}, joueur qui ${nom} : sur les vingt premiers coups, au moins ${Math.round(100 * gain)} points de mieux`, avec / 100 >= sans / 100 + gain, pc(sans / 100) + " puis " + pc(avec / 100));
}
{
  let avec = 0;
  for (let g = 1; g <= 400; g++) avec += avecHabitudes(2, () => J.hasard(3), g);
  ok("habitudes, joueur au hasard : la machine reste au niveau du hasard sur les vingt premiers coups (33,3 %)", Math.abs(avec / 400 - 1 / 3) < 0.02, pc(avec / 400));
  const p = jouer(3, J.hasard(9), 5), hab = D.devinHabitudes(p, null), json = JSON.stringify(hab);
  ok("habitudes : ni les coups ni les temps ne sont gardés, et la taille reste bornée", !/"t"|"historique"/.test(json) && json.length < 60000, json.length + " caractères");
  let refuse = false;
  try { for (const junk of [{ n: 2, p: { frequence: "x" }, c: { frequence: { "": [1, 2, 3] }, suite1: 5 } }, { n: 1, c: null }, 7, "x"]) { const q = D.devinNouvellePartie(1, 1, junk); D.devinPredire(q); D.devinJouer(q, 0); } } catch (e) { refuse = true; }
  ok("habitudes : une valeur stockée de forme inattendue est ignorée, sans erreur", !refuse);
}

// ---------- Remarques en direct (niveau 4) ----------
// Alterne à 85 % pendant cinquante coups, puis joue au hasard : la machine le remarque, puis constate la correction
let remarques = 0, corrections = 0;
for (let g = 1; g <= 50; g++) {
  const p = D.devinNouvellePartie(4, g);
  const r = D.devinAlea(g);
  let derniere = null, vue = false, corrigee = false;
  for (let t = 0; t < 100; t++) {
    D.devinPredire(p);
    D.devinJouer(p, t < 50 ? J.alterne(0.85)(p.historique, r) : J.hasard(2)(p.historique, r));
    const rq = D.devinRemarque(p, derniere);
    if (rq && rq.type === "faille") { derniere = rq.faille; if (t < 55 && rq.faille.id === "alterne") vue = true; }
    if (rq && rq.type === "corrigee") { if (t >= 55 && rq.faille.id === "alterne") corrigee = true; derniere = null; }
  }
  if (vue) remarques++;
  if (vue && corrigee) corrections++;
}
ok("remarques : l'alternance est annoncée pendant qu'elle dure (au moins 90 % des parties)", remarques >= 45, remarques + " / 50");
ok("remarques : sa correction est constatée ensuite (au moins 70 % de ces parties)", corrections >= 0.7 * remarques, corrections + " / " + remarques);
let remarquesHasard = 0;
for (let g = 1; g <= 200; g++) {
  const p = D.devinNouvellePartie(4, 1000 + g);
  const r = D.devinAlea(g);
  for (let t = 0; t < 100; t++) { D.devinPredire(p); D.devinJouer(p, J.hasard(2)(p.historique, r)); if (D.devinRemarque(p, null)) { remarquesHasard++; break; } }
}
ok("remarques : rares face à un joueur au hasard (au plus 25 % des parties)", remarquesHasard <= 50, remarquesHasard + " / 200");

// ---------- Vitesse ----------
const debut = Date.now();
for (let g = 0; g < 20; g++) jouer(4, J.hasard(2), g);
const parPartie = (Date.now() - debut) / 20;
ok("vitesse : une partie de 100 coups au niveau 4 en moins de 40 ms", parPartie < 40, parPartie.toFixed(1) + " ms");
const debut5 = Date.now();
for (let g = 0; g < 20; g++) jouer(5, J.hasardTemps(3), g);
const parPartie5 = (Date.now() - debut5) / 20;
ok("vitesse : une partie de 60 coups au niveau 5 en moins de 60 ms", parPartie5 < 60, parPartie5.toFixed(1) + " ms");

const resume = `RÉSUMÉ : ${reussies} / ${total} vérifications réussies`;
const texte = [resume, ...lignes].join("\n") + "\n";
if (process.argv[2]) fs.writeFileSync(process.argv[2], texte);
process.stdout.write(texte);
process.exit(reussies === total ? 0 : 1);
