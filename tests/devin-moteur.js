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
vm.runInContext(source + "\n;this.D = { DEVIN_NIVEAUX, DEVIN_NIVEAU_MAX, devinNouvellePartie, devinPredire, devinJouer, devinScore, devinFailles, devinTestsDeLaTache, devinRemarque, devinExpertDominant, devinCourbe, devinBinomiale, devinPoissonBinomiale, devinQueue, devinAlea, devinBat, devinRangs };", ctx);
const D = ctx.D;

const lignes = [];
let reussies = 0, total = 0;
const ok = (libelle, condition, detail = "") => {
  total++;
  if (condition) reussies++;
  lignes.push((condition ? "OK    " : "ECHEC ") + libelle + (detail !== "" ? " : " + detail : ""));
};
const pc = x => (100 * x).toFixed(1) + " %";

// Une partie complète : joueur(historique, alea, partie) rend le choix
function jouer(niveau, joueur, graine, coups) {
  const partie = D.devinNouvellePartie(niveau, graine);
  const r = D.devinAlea(graine * 7919 + 13);
  const n = coups || partie.coups;
  for (let t = 0; t < n; t++) { D.devinPredire(partie); D.devinJouer(partie, joueur(partie.historique, r, partie)); }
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
  fuit: () => (h, r) => { if (!h.length || r() >= 0.85) return Math.floor(r() * 9); const a = dernier(h).a; const c = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(x => !a.includes(x)); return c[Math.floor(r() * c.length)]; }
};

// ---------- Règle du jeu ----------
ok("quatre niveaux", D.DEVIN_NIVEAU_MAX === 4 && [1, 2, 3, 4].every(n => !!D.DEVIN_NIVEAUX[n]));
ok("chaque niveau crée ses experts", [1, 2, 3, 4].every(n => { try { return D.devinNouvellePartie(n, 1).experts.length === D.DEVIN_NIVEAUX[n].experts.length; } catch (e) { return false; } }));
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
for (const niveau of [1, 2, 3, 4]) {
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
ok("aucune fuite : la prédiction d'un coup ne dépend d'aucun choix à venir (80 essais)", fuites === 0, fuites + " fuite(s)");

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
for (const niveau of [1, 2, 3, 4]) {
  const n = D.DEVIN_NIVEAUX[niveau];
  const s = serie(niveau, J.hasard(n.K), 1000);
  hasards[niveau] = s;
  const attendu = n.fouille / n.K;
  ok(`niveau ${niveau}, joueur au hasard : la machine devine au niveau du hasard (${pc(attendu)})`, Math.abs(s.precision - attendu) < 0.012, pc(s.precision));
  ok(`niveau ${niveau}, joueur au hasard : « mieux que le hasard » dans au plus 7 % des parties (test à 5 %)`, s.nettes <= 0.07, pc(s.nettes));
  ok(`niveau ${niveau}, joueur au hasard : une faille annoncée dans au plus 7 % des parties (Holm à 5 %)`, s.avecFaille <= 0.07, pc(s.avecFaille) + " " + JSON.stringify(s.failles));
}

// ---------- Efficacité : joueurs qui ont une faille connue ----------
const cas = [
  [1, "alterne à 80 %", J.alterne(0.8), 0.68, "alterne"],
  [1, "humain (alterne, rompt les séries)", J.humain(), 0.57, "alterne", 0.7, ["series"]],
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

const resume = `RÉSUMÉ : ${reussies} / ${total} vérifications réussies`;
const texte = [resume, ...lignes].join("\n") + "\n";
if (process.argv[2]) fs.writeFileSync(process.argv[2], texte);
process.stdout.write(texte);
process.exit(reussies === total ? 0 : 1);
