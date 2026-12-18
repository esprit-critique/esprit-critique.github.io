// Banc « parcours-jour » : le moteur du parcours du jour (static/parcours-jour.js), hors navigateur (Node.js).
//   node tests/parcours-jour.js RAPPORT [APERCU]
// Joueurs fictifs simulés jour après jour, à graine fixe (résultats reproductibles), sur les vraies fiches
// (donnees.js) et les vrais jeux (MAITRISE_JEUX, progression.js). Vérifie les attendus et invariants du cahier des
// charges (tests/parcours-jour-cahier.md, section 5) ; écrit, si demandé, un aperçu lisible de 14 jours de plans pour
// six profils (tests/parcours-jour-apercu.md), à faire relire au propriétaire.
const fs = require("fs"), vm = require("vm"), path = require("path");
const lire = f => fs.readFileSync(path.join(__dirname, "..", "static", f), "utf8");
const ctx = {};
vm.createContext(ctx);
vm.runInContext(lire("donnees.js") + "\n" + lire("progression.js") + "\n" + lire("parcours-jour.js") +
  "\n;this.X = { BIAIS, SOPHISMES, MAITRISE_JEUX, parcoursJourPlan, parcoursJourMesure, parcoursJourFusion, parcoursJourEtapeFaite, PARCOURS_JOUR_RAISONS, PARCOURS_JOUR_DECOUVERTE, PARCOURS_JOUR_RESERVE };", ctx);
const X = ctx.X;

const lignes = [];
let reussies = 0, total = 0;
const ok = (libelle, condition, detail = "") => {
  total++;
  if (condition) reussies++;
  lignes.push((condition ? "OK    " : "ECHEC ") + libelle + (detail !== "" ? " : " + detail : ""));
};

// ---------- Monde simulé ----------
const FICHES = [...X.BIAIS.map(f => ({ cle: "biais:" + f.id, categorie: f.categorie })), ...X.SOPHISMES.map(f => ({ cle: "sophismes:" + f.id, categorie: f.categorie }))];
const CLES = new Set(FICHES.map(f => f.cle));
// Jeux notés éligibles (ni Grand test, ni Planche de Galton, ni pièce, ni jeux à plusieurs) ; expériences : type « aucun »
const HORS = new Set(["piece", "galton", "melange", "duel", "carnet", "decision", "avant-apres"]);
// Durées affichées des ateliers (« 3 min », « 2 × 8 min »), lues dans leurs fichiers : l'identifiant le plus proche avant
const DUREES = {};
["chiffres", "debattre", "experiences", "perception", "pratiques", "raisonner", "enligne"].forEach(f => {
  for (const m of lire(f + ".js").matchAll(/id: "([a-z0-9-]+)"((?:(?!id: ")[\s\S]){0,800}?)duree: "([^"]+)"/g)) DUREES[m[1]] = m[3];
});
const JEUX = Object.entries(X.MAITRISE_JEUX).filter(([id, [, mode]]) => mode !== "aucun" && !HORS.has(id) && !id.startsWith("grand"))
  .map(([id, [domaine]]) => ({ id, domaine, duree: DUREES[id] || "3 min" }));
const EXPERIENCES = ["cecite", "fabriquer"].filter(id => X.MAITRISE_JEUX[id]).map(id => ({ id, domaine: X.MAITRISE_JEUX[id][0], duree: DUREES[id] || "3 min", experience: true }));
const DUREE_DE = id => DUREES[id] || "3 min";
const IDS = new Set([...JEUX, ...EXPERIENCES].map(j => j.id).concat(["illusion", "crt", "qui-prouve", "mortalite"]));
const DOMAINES = [...new Set(JEUX.map(j => j.domaine))];
const LIENS = { "biais:ancrage": ["ancre"], "biais:taux-de-base": ["depistage"], "biais:conjonction": ["classiques"] };
const INTERVALLES = [0, 1, 3, 7, 14, 30];

function alea(graine) {
  let a = graine >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Notion de la situation du jour : la même pour tous les joueurs ce jour-là
const situationDuJour = j => FICHES[Math.floor(alea(j * 31 + 7)() * FICHES.length)].cle;

function nouveauJoueur(nom, o = {}) {
  return { nom, memoire: {}, lues: [], activite: [], jeux: Object.fromEntries([...JEUX, ...EXPERIENCES].map(j => [j.id, { n: 0, nNiveau: 0, dernier: null, m: 0 }])),
    force: o.force || {}, vitesse: o.vitesse || 1, etat: null, ancien: !!o.ancien, rng: alea(o.graine || 1), journal: [] };
}
const scoreDomaine = (J, d) => { const l = JEUX.filter(j => j.domaine === d); return l.reduce((t, j) => t + J.jeux[j.id].m, 0) / l.length; };

function contexte(J, jour) {
  return {
    memoire: J.memoire, lues: J.lues, acquis: [], erreursSures: [], fiches: FICHES,
    jeux: [...JEUX, ...EXPERIENCES].map(j => ({ ...j, ...J.jeux[j.id] })),
    domaines: Object.fromEntries(DOMAINES.map(d => [d, scoreDomaine(J, d)])), activite: J.activite,
    exclusFiches: [situationDuJour(jour)], exclusJeux: ["piece"], suivie: null, liens: LIENS, ancien: J.ancien
  };
}

// Une journée : le joueur reçoit son plan, fait « part » des étapes (1 = toutes), le moteur mesure son temps
function journee(J, jour, part = 1) {
  const etat = X.parcoursJourPlan(J.etat, jour, contexte(J, jour));
  const plan = etat.e;
  J.journal.push({ jour, plan, k: etat.k, d: etat.d });
  let e = { ...etat, o: true }, justes = 0, reponses = 0, faites = 0;
  const aFaire = Math.round(plan.length * part);
  plan.forEach((s, rang) => {
    if (rang >= aFaire || s.g === "rien") return;
    if (s.g === "q") {
      s.c.r.forEach(k => { const m = J.memoire[k]; const retard = (jour - m.d) / Math.max(1, INTERVALLES[m.b]); const juste = J.rng() < 0.9 - 0.15 * Math.min(3, retard); repondre(J, k, juste, jour); reponses++; justes += juste; });
      s.c.n.forEach(k => { const juste = J.rng() < 0.6; repondre(J, k, juste, jour); reponses++; justes += juste; });
      for (let u = 0; u < s.c.u; u++) { const juste = J.rng() < 0.75; reponses++; justes += juste; }
    } else if (s.g === "f") {
      if (!J.lues.includes(s.c)) J.lues.push(s.c);
      if (!J.memoire[s.c]) repondre(J, s.c, J.rng() < 0.7, jour);
    } else {
      const g = J.jeux[s.c] || (J.jeux[s.c] = { n: 0, nNiveau: 0, dernier: null, m: 0 });   // ateliers de la découverte hors des jeux notés
      const f = J.force[s.dom || (JEUX.find(j => j.id === s.c) || {}).domaine] ?? 0.6;
      g.n++; g.nNiveau++; g.dernier = jour; g.m += (1000 * f - g.m) * 0.25;
    }
    // Temps réel : estimation de base (avant facteur personnel) × vitesse du joueur, à ± 20 %
    const cle = s.g === "q" ? "q" : s.g === "f" ? "f" : "a";
    const base = s.m / (e.r[cle] || 1);
    e = X.parcoursJourMesure(e, s, base * J.vitesse * (0.8 + 0.4 * J.rng()));
    e.f = [...(e.f || []), rang];
    faites++;
  });
  e.justes = justes; e.reponses = reponses;
  if (faites && J.activite[J.activite.length - 1] !== jour) J.activite.push(jour);
  J.etat = e;
  return { etat, plan, faites, minutesReelles: e.mn || 0 };
}
function repondre(J, k, juste, jour) {
  const m = J.memoire[k];
  if (!m) { J.memoire[k] = { b: 1, d: jour + 1, n: 1, j: juste ? 1 : 0 }; return; }
  m.n++; if (juste) m.j++;
  m.b = juste ? Math.min(5, m.b + 1) : 1;
  m.d = jour + INTERVALLES[m.b];
}
const minutes = plan => plan.reduce((t, s) => t + s.m, 0);
const signature = plan => JSON.stringify(plan.map(s => [s.g, s.c]));

// Invariants de chaque plan (cahier, section 5)
const defauts = [];
function invariants(J, jour, plan) {
  const cibles = [];
  plan.forEach(s => {
    if (s.g === "q") cibles.push(...s.c.r, ...s.c.n); else if (s.g !== "rien") cibles.push(s.c);
    if (!X.PARCOURS_JOUR_RAISONS.includes(s.r)) defauts.push(`${J.nom} j${jour} : raison inconnue ${s.r}`);
    if (s.g === "f" || s.g === "q") (s.g === "f" ? [s.c] : [...s.c.r, ...s.c.n]).forEach(k => { if (!CLES.has(k)) defauts.push(`${J.nom} j${jour} : fiche inconnue ${k}`); });
    if ((s.g === "a" || s.g === "x") && !IDS.has(s.c)) defauts.push(`${J.nom} j${jour} : atelier inconnu ${s.c}`);
    if (s.c === "piece") defauts.push(`${J.nom} j${jour} : la pièce dans le plan`);
  });
  if (new Set(cibles).size !== cibles.length) defauts.push(`${J.nom} j${jour} : doublon`);
  if (cibles.includes(situationDuJour(jour))) defauts.push(`${J.nom} j${jour} : notion de la situation du jour`);
  if (plan.length < 1 || plan.length > 5) defauts.push(`${J.nom} j${jour} : ${plan.length} étapes`);
}
function simuler(J, jours, debut = 1000, joue = () => 1) {
  for (let j = debut; j < debut + jours; j++) {
    const part = joue(j);
    if (part === 0) continue;
    const r = journee(J, j, part);
    invariants(J, j, r.plan);
  }
  return J;
}

// ---------- Profils ----------
const FORT_MONDE = Object.fromEntries(DOMAINES.map(d => [d, d === "monde" ? 0.95 : d === "debattre" ? 0.25 : 0.6]));

// Deux nouveaux venus : trois plans identiques, puis des plans différents
const A = simuler(nouveauJoueur("nouveau A", { graine: 1, force: FORT_MONDE }), 6);
const Bn = simuler(nouveauJoueur("nouveau B", { graine: 2, force: Object.fromEntries(DOMAINES.map(d => [d, 0.4])) }), 6);
// Jours 1 et 2 identiques en tout ; jour 3, mêmes étapes (ses révisions dépendent des réponses de la veille)
const sansRevisions = plan => JSON.stringify(plan.map(s => [s.g, s.g === "q" ? s.c.n : s.c]));
ok("nouveaux venus : 3 plans de découverte identiques", [0, 1].every(i => signature(A.journal[i].plan) === signature(Bn.journal[i].plan)) && sansRevisions(A.journal[2].plan) === sansRevisions(Bn.journal[2].plan) && A.journal.slice(0, 3).every(x => x.plan.every(s => s.r === "decouverte")),
  A.journal.slice(0, 3).map(x => signature(x.plan)).join(" / "));
ok("nouveaux venus : plans différents dès le jour 4", A.journal.slice(3).some((x, i) => signature(x.plan) !== signature(Bn.journal[3 + i].plan)));
ok("découverte, jour 1 : environ 10 min (8 à 11)", minutes(A.journal[0].plan) >= 8 && minutes(A.journal[0].plan) <= 11, minutes(A.journal[0].plan).toFixed(1));
ok("découverte : identifiants de « Premiers pas » présents", X.PARCOURS_JOUR_DECOUVERTE.every(D => D.etapes.every(([g, c]) => g === "f" ? CLES.has(c) : IDS.has(c)) && D.nouvelles.every(k => CLES.has(k))) && X.PARCOURS_JOUR_RESERVE.every(k => CLES.has(k)));

// Ancien joueur : pas de découverte
const ancien = nouveauJoueur("ancien", { ancien: true, graine: 3 });
FICHES.slice(0, 40).forEach((f, i) => { ancien.memoire[f.cle] = { b: 1 + i % 5, d: 990 + i % 20, n: 3, j: 2 }; });
JEUX.slice(0, 15).forEach(j => { Object.assign(ancien.jeux[j.id], { n: 6, nNiveau: 6, dernier: 990, m: 500 }); });
simuler(ancien, 3);
ok("ancien joueur : pas de découverte", ancien.journal.every(x => x.plan.every(s => s.r !== "decouverte")), signature(ancien.journal[0].plan));

// Joueur régulier, 150 jours
const reg = simuler(nouveauJoueur("régulier", { graine: 4 }), 150);
const adaptes = reg.journal.filter(x => x.d >= 3);
const ateliersDe = x => x.plan.filter(s => s.g === "a").map(s => s.c);
const domainesDe = x => x.plan.filter(s => s.g === "a").map(s => s.dom);
let trou = 0;
for (let i = 7; i <= adaptes.length; i++) { const vus = new Set(adaptes.slice(i - 7, i).flatMap(domainesDe)); if (DOMAINES.some(d => !vus.has(d))) trou++; }
ok("régulier : chaque domaine au moins une fois par 7 jours de jeu (95 % des fenêtres)", trou <= 0.05 * (adaptes.length - 6), `${trou} fenêtres incomplètes sur ${adaptes.length - 6}`);
ok("régulier : jamais le même atelier deux jours de suite", adaptes.every((x, i) => !i || !ateliersDe(x).some(a => ateliersDe(adaptes[i - 1]).includes(a))));
ok("régulier : 3 nouvelles notions par jour au plus", adaptes.every(x => x.plan.filter(s => s.g === "q").every(s => s.c.n.length <= 3)));
ok("régulier : les 90 notions rencontrées avant le jour 150", Object.keys(reg.memoire).length >= FICHES.length, `${Object.keys(reg.memoire).length} sur ${FICHES.length}`);
const dansLeBudget = adaptes.filter(x => Math.abs(minutes(x.plan) - 10 * x.k) <= 1.5 * x.k + 0.01).length;
ok("régulier : estimation dans 10 min × k ± 15 % sur 95 % des jours", dansLeBudget >= 0.95 * adaptes.length, `${dansLeBudget} sur ${adaptes.length}`);
ok("régulier : révisions à 60 % du budget au plus", adaptes.every(x => x.plan.filter(s => s.g === "q").every(s => s.c.r.length <= Math.max(1, Math.floor(0.6 * 10 * x.k / (40 / 60 * (reg.etat.r.q || 1))) + 2))));

// Fort en « monde », faible en « débattre »
const fm = simuler(nouveauJoueur("fort monde", { graine: 5, force: FORT_MONDE }), 120);
const compte = (J, d) => J.journal.filter(x => x.d >= 3).flatMap(domainesDe).filter(x => x === d).length;
ok("fort en monde, faible en débattre : débattre au moins 2 fois plus souvent", compte(fm, "debattre") >= 2 * compte(fm, "monde"), `débattre ${compte(fm, "debattre")}, monde ${compte(fm, "monde")}`);
const semaines = Math.floor(fm.journal.filter(x => x.d >= 3).length / 7);
ok("fort en monde : monde au moins une fois par semaine", compte(fm, "monde") >= semaines, `${compte(fm, "monde")} pour ${semaines} semaines`);

// Absent 30 jours
const abs = simuler(nouveauJoueur("absent", { graine: 6 }), 90, 1000, j => j >= 1040 && j < 1070 ? 0 : 1);
const reprise = abs.journal.find(x => x.jour === 1070);
ok("absent 30 jours : plan de reprise ≤ 0,7 B, sans nouvelle notion", reprise && minutes(reprise.plan) <= 7 * reprise.k + 0.6 && reprise.plan.every(s => s.g !== "q" || !s.c.n.length) && reprise.plan.some(s => s.r === "retour"),
  reprise && `${minutes(reprise.plan).toFixed(1)} min, ${signature(reprise.plan)}`);
ok("absent : le surplus de révisions n'allonge pas les plans (≤ 10 min × k + 15 %)", abs.journal.filter(x => x.jour > 1070).every(x => minutes(x.plan) <= 11.5 * x.k + 0.01), Math.max(...abs.journal.filter(x => x.jour > 1070).map(x => minutes(x.plan))).toFixed(1));

// Lent (× 2) et rapide (× 0,5) : après 5 plans, temps réel proche de 10 min × k
[["lent", 2], ["rapide", 0.5]].forEach(([nom, v], i) => {
  const J = simuler(nouveauJoueur(nom, { graine: 7 + i, vitesse: v }), 40);
  const derniers = J.journal.slice(-10).map(x => x.plan.reduce((t, s) => t + s.m / ((J.etat.r[s.g === "q" ? "q" : s.g === "f" ? "f" : "a"]) || 1) * v, 0));
  const moy = derniers.reduce((t, x) => t + x, 0) / derniers.length;
  ok(`${nom} (× ${v}) : temps simulé de 10 min × k ± 20 % après adaptation`, Math.abs(moy - 10 * J.etat.k) <= 2 * J.etat.k + 0.5, `${moy.toFixed(1)} min, k = ${J.etat.k}, r = ${JSON.stringify(J.etat.r)}`);
});

// Tricheur : même état, même plan ; pas de second plan le même jour
const tr = nouveauJoueur("tricheur", { graine: 9, ancien: true });
const p1 = X.parcoursJourPlan(null, 1000, contexte(tr, 1000)), p2 = X.parcoursJourPlan(null, 1000, contexte(tr, 1000));
ok("tricheur : mêmes données et même jour, même plan", signature(p1.e) === signature(p2.e));
ok("tricheur : le plan du jour est gardé (pas de second tirage)", X.parcoursJourPlan(p1, 1000, contexte(tr, 1000)) === p1);

// Tout maîtrisé : plan court, sans erreur
const tm = nouveauJoueur("tout maîtrisé", { graine: 10, ancien: true });
FICHES.forEach(f => { tm.memoire[f.cle] = { b: 5, d: 2000, n: 9, j: 9 }; tm.lues.push(f.cle); });
Object.values(tm.jeux).forEach(g => Object.assign(g, { n: 9, nNiveau: 9, dernier: 990, m: 1000 }));
let erreur = null, planTm = null;
try { planTm = journee(tm, 1000).plan; invariants(tm, 1000, planTm); } catch (e) { erreur = e.message; }
ok("tout maîtrisé : plan court, sans erreur", !erreur && planTm && minutes(planTm) <= 11.5, erreur || signature(planTm));

// Fusion de deux appareils
const base = X.parcoursJourPlan(null, 1000, contexte(tr, 1000));
const f1 = { ...base, f: [0], h: [[998, 3, 3, 9, 4, 5]] }, f2 = { ...base, f: [1], h: [[999, 3, 1, 4, 2, 3]] };
const fu = X.parcoursJourFusion(f1, f2);
ok("fusion, même plan : étapes faites réunies, historique réuni", JSON.stringify(fu.f) === "[0,1]" && fu.h.length === 2);
const autre = { ...base, j: 1001, f: [] };
ok("fusion : le jour le plus récent l'emporte", X.parcoursJourFusion(f1, autre).j === 1001 && X.parcoursJourFusion(autre, f1).j === 1001);
const diff = { ...base, e: base.e.slice(0, 1), f: [0, 1, 2] };
ok("fusion, plans différents le même jour : le plus avancé", X.parcoursJourFusion(f1, diff).f.length === 3);

// Mesure : pause ignorée, facteur borné
const etape = { g: "q", m: 4 };
ok("mesure : une étape de plus de 3 fois l'estimation est ignorée", X.parcoursJourMesure({ r: { q: 1 } }, etape, 13).r.q === 1);
let e = { r: { q: 1 } };
for (let i = 0; i < 30; i++) e = X.parcoursJourMesure(e, { g: "q", m: 4 * e.r.q }, 11.9);
ok("mesure : facteur personnel borné à 2", e.r.q <= 2 && e.r.q > 1.9, String(e.r.q));
ok("étape faite ailleurs : quiz sans duel validé quand rien n'est plus dû", X.parcoursJourEtapeFaite({ g: "q", c: { r: ["biais:ancrage"], n: [], u: 0 } }, 0, { f: [] }, { "biais:ancrage": { b: 2, d: 1003 } }, 1000));

// Schéma de la clé parcoursJour (sauvegarde.js) : un état réel passe intact ; une étape sans genre est écartée
vm.runInContext(lire("sauvegarde.js") + "\n;this.S = { SCHEMAS_SAUVEGARDE, nettoyerSauvegarde };", ctx);
const etatReel = JSON.parse(JSON.stringify(reg.etat));
const nettoye = ctx.S.nettoyerSauvegarde(ctx.S.SCHEMAS_SAUVEGARDE.parcoursJour, etatReel);
ok("schéma : un état réel du parcours du jour passe intact", JSON.stringify(nettoye) === JSON.stringify(etatReel), JSON.stringify(nettoye).slice(0, 160));
const abime = ctx.S.nettoyerSauvegarde(ctx.S.SCHEMAS_SAUVEGARDE.parcoursJour, { ...etatReel, e: [{ r: "revoir" }, ...etatReel.e.slice(1)], k: "x" });
ok("schéma : étape sans genre et facteur illisible écartés", abime && abime.e.length === etatReel.e.length - 1 && !("k" in abime), JSON.stringify(abime && abime.e.length));

ok("invariants de tous les plans (doublon, identifiants, programme du jour, raison, 1 à 5 étapes)", defauts.length === 0, defauts.slice(0, 5).join(" ; "));

// ---------- Aperçu lisible ----------
if (process.argv[3]) {
  const decrire = s => s.g === "q" ? `Réviser ${s.c.r.length}, nouvelles ${s.c.n.length}${s.c.u ? ", duels " + s.c.u : ""}` : s.g === "f" ? `Fiche ${s.c}` : s.g === "rien" ? "Rien d'urgent" : `${s.g === "x" ? "Expérience" : "Atelier"} ${s.c}${s.dom ? " (" + s.dom + ")" : ""}`;
  const out = ["# Parcours du jour : aperçu de 14 jours pour six profils", "", "Produit par `node tests/parcours-jour.js RAPPORT tests/parcours-jour-apercu.md` (simulation à graine fixe). À relire : les choix paraissent-ils justes ?", ""];
  [A, Bn, ancien, fm, abs, reg].forEach(J => {
    out.push(`## ${J.nom}`, "", "| Jour | Min | Étapes (raison) |", "|---|---|---|");
    J.journal.slice(0, 14).forEach(x => out.push(`| ${x.jour - 999} | ${minutes(x.plan).toFixed(1)} | ${x.plan.map(s => decrire(s) + " (" + s.r + (s.v && s.v.length ? " " + s.v.join(", ") : "") + ")").join(" ; ")} |`));
    out.push("");
  });
  fs.writeFileSync(process.argv[3], out.join("\n"));
}

lignes.push("", `RÉSUMÉ : ${reussies} / ${total} vérifications réussies`);
fs.writeFileSync(process.argv[2] || "/dev/stdout", lignes.join("\n") + "\n");
