// parcours-jour.js : moteur du parcours du jour (cahier des charges : tests/parcours-jour-cahier.md). Fonctions pures,
// sans DOM ni stockage : l'interface rassemble les données du joueur dans un « contexte » et garde l'état rendu dans la
// clé parcoursJour. Mêmes données et même jour, même plan : le banc Node parcours-jour le vérifie sur des joueurs
// simulés.
//
// État (clé parcoursJour) :
//   j : jour du plan ; e : étapes ; f : rangs des étapes faites ; o : plan ouvert (au moins une étape commencée) ;
//   r : facteurs de durée personnels { q, f, a } (temps mesuré / temps estimé) ; k : facteur de budget (0,6 à 1,2) ;
//   h : [[jour, proposées, faites, minutes, justes, réponses], …] (30 derniers plans) ; d : jours de découverte faits ;
//   p : { id d'atelier ou "fiches": jour de fin de pause } (étapes sautées deux fois de suite).
// Étape : { g: genre, c: cible, r: raison, v: valeurs de la raison, m: minutes estimées }
//   g "q" (quiz) : c = { r: notions dues, n: notions nouvelles, u: duels } ;
//   g "f" (fiche, puis deux situations) : c = clé de fiche ; g "a" (atelier) : c = identifiant ; g "x" (expérience).

const PARCOURS_JOUR_BUDGET = 10;              // minutes, multipliées par k
const PARCOURS_JOUR_QUESTION = 40 / 60;       // minutes par question du quiz, avant le facteur personnel
const PARCOURS_JOUR_FICHE = 2 + 2 * 40 / 60;  // lire la fiche, puis ses deux situations
const PARCOURS_JOUR_ECART = 0.15;             // tolérance autour du budget
const PARCOURS_JOUR_ABSENCE = 7;              // jours sans activité qui font un plan de reprise
const PARCOURS_JOUR_INTERVALLES = [0, 1, 3, 7, 14, 30];   // copie d'INTERVALLES (app.js), que le moteur ne peut pas lire sous Node

// Raisons : liste fermée (cahier, section 4) ; l'interface les écrit avec T() et les valeurs v
const PARCOURS_JOUR_RAISONS = ["revoir", "sur", "lue", "nouvelle", "duel", "bas", "jamais", "parties", "absent", "suivi",
  "liee", "experience", "decouverte", "retour", "rien"];

// Découverte : trois plans fixes, identiques pour tous (cahier, section 3). Une notion de réserve remplace celle de la
// situation du jour si elle tombe dans le quiz.
const PARCOURS_JOUR_DECOUVERTE = [
  { etapes: [["a", "illusion"], ["f", "biais:confirmation"], ["a", "crt"]],
    nouvelles: ["biais:ancrage", "sophismes:ad-hominem", "sophismes:faux-dilemme", "sophismes:generalisation-hative"] },
  { etapes: [["f", "sophismes:homme-de-paille"], ["a", "qui-prouve"]], nouvelles: ["biais:halo", "sophismes:pente-glissante"] },
  { etapes: [["f", "biais:disponibilite"], ["a", "mortalite"]], nouvelles: ["sophismes:homme-de-paille"] }
];
const PARCOURS_JOUR_RESERVE = ["sophismes:cherry-picking", "biais:survivant", "biais:taux-de-base"];

// Tirage à graine (mulberry32) : départage les égalités sans dépendre de generateur() d'app.js
function parcoursJourAlea(graine) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const parcoursJourBorner = (x, a, b) => Math.max(a, Math.min(b, x));

// Durée d'un atelier : « 2 à 4 min » compte pour 3 min ; [min, max] ou un nombre ; 3 min sinon
function parcoursJourDureeAtelier(duree) {
  if (Array.isArray(duree)) return (duree[0] + duree[duree.length - 1]) / 2;
  if (typeof duree === "number") return duree;
  const fois = String(duree || "").match(/(\d+)\s*×\s*(\d+)/);   // « 2 × 8 min » : deux manches
  if (fois) return fois[1] * fois[2];
  const n = String(duree || "").match(/\d+/g);
  return n ? n.map(Number).reduce((s, x) => s + x, 0) / n.length : 3;
}

// Réussite au quiz des trois derniers plans (null sans réponse)
function parcoursJourReussite(h) {
  const l = (h || []).slice(-3), rep = l.reduce((s, x) => s + (x[5] || 0), 0);
  return rep ? l.reduce((s, x) => s + (x[4] || 0), 0) / rep : null;
}

// Nouvel état pour le jour « jour », à partir de l'état précédent (ou null) et du contexte :
//   memoire, lues (clés), acquis (clés), erreursSures ([{ cle, j }]), fiches ([{ cle, categorie }], toutes),
//   jeux ([{ id, domaine, duree, n, nNiveau, dernier, experience }], ateliers éligibles seulement),
//   domaines ({ domaine: 0 à 1 000 }), activite (jours joués), exclusFiches, exclusJeux, suivie (clé de fiche ou null),
//   nomSuivi, liens ({ clé de fiche: [ids d'ateliers] }), ancien (joueur d'avant le parcours du jour : pas de découverte)
// Le même jour, l'état existant est rendu tel quel : pas de second plan.
function parcoursJourPlan(etat, jour, c) {
  if (etat && etat.j === jour && Array.isArray(etat.e)) return etat;
  const avant = parcoursJourSuivant(etat, jour, c);
  const alea = parcoursJourAlea(jour * 2654435761 + 97);
  const veille = etat && Array.isArray(etat.e) ? etat.e : [];
  const etapes = avant.d < 3 ? parcoursJourDecouverte(avant.d, jour, c) : parcoursJourChoisir(avant, jour, c, alea, veille);
  return { ...avant, j: jour, e: etapes, f: [], o: false };
}

// Report de l'état d'un plan à l'autre : historique, facteur de budget, pauses échues
function parcoursJourSuivant(etat, jour, c) {
  const e = etat && typeof etat === "object" ? etat : null;
  const s = {
    r: { q: 1, f: 1, a: 1, ...(e && e.r) }, k: e && typeof e.k === "number" ? e.k : 1,
    h: (e && Array.isArray(e.h) ? e.h : []).slice(), d: e && typeof e.d === "number" ? e.d : c.ancien ? 3 : 0,
    p: { ...(e && e.p) }
  };
  if (e && Array.isArray(e.e) && e.j < jour) {
    const faites = (e.f || []).length;
    if (!s.h.some(x => x[0] === e.j)) s.h.push([e.j, e.e.length, faites, e.mn || 0, e.justes || 0, e.reponses || 0]);
    // Un plan jamais ouvert ne compte pas ; à moitié fait au moins, le budget tient
    if (e.o && faites < e.e.length / 2) s.k -= 0.1;
    const fins = s.h.slice(-3);
    if (fins.length === 3 && fins.every(x => x[1] && x[2] >= x[1]) && !(e.o && faites < e.e.length / 2)) s.k += 0.1;
    // Découverte : un jour joué compte dès qu'une de ses étapes est faite
    if (s.d < 3 && faites) s.d++;
  }
  s.k = Math.round(parcoursJourBorner(s.k, 0.6, 1.2) * 10) / 10;
  s.h = s.h.slice(-30);
  Object.keys(s.p).forEach(id => { if (!(s.p[id] > jour)) delete s.p[id]; });
  return s;
}

// Plan de découverte du jour n (0, 1 ou 2) : fixe, la notion de la situation du jour remplacée par une de réserve
function parcoursJourDecouverte(n, jour, c) {
  const D = PARCOURS_JOUR_DECOUVERTE[n], exclues = new Set(c.exclusFiches || []), memoire = c.memoire || {};
  const reserve = PARCOURS_JOUR_RESERVE.filter(k => !exclues.has(k) && !memoire[k]);
  const nouvelles = D.nouvelles.map(k => exclues.has(k) ? reserve.shift() : k).filter(k => k && !memoire[k]);
  // La fiche du jour apporte déjà sa notion (deux situations) : elle ne revient pas dans le quiz
  const duJour = new Set(D.etapes.map(([, cible]) => cible));
  const dues = Object.keys(memoire).filter(k => memoire[k].d <= jour && !exclues.has(k) && !duJour.has(k));
  const jeu = id => (c.jeux || []).find(j => j.id === id);
  const etapes = D.etapes.map(([g, cible]) => ({ g, c: cible, r: "decouverte", v: [n + 1],
    m: g === "f" ? PARCOURS_JOUR_FICHE : jeu(cible) ? parcoursJourDureeAtelier(jeu(cible).duree) : 2 }));
  if (dues.length || nouvelles.length) {
    const q = { g: "q", c: { r: dues, n: nouvelles, u: 0 }, r: "decouverte", v: [n + 1], m: (dues.length + nouvelles.length) * PARCOURS_JOUR_QUESTION };
    // Jour 1 : le quiz vient après les trois premières étapes ; ensuite, il ouvre le plan (révisions de la veille)
    if (n === 0) etapes.push(q); else etapes.unshift(q);
  }
  return etapes;
}

// Plan adapté (cahier, section 3) : réviser, nouvelles notions, duel, découvrir, s'entraîner
function parcoursJourChoisir(s, jour, c, alea, veille) {
  const memoire = c.memoire || {}, exclues = new Set(c.exclusFiches || []);
  const activite = (c.activite || []).filter(j => j < jour);
  const retour = activite.length > 0 && jour - activite[activite.length - 1] >= PARCOURS_JOUR_ABSENCE;
  const B = PARCOURS_JOUR_BUDGET * s.k * (retour ? 0.7 : 1);
  const tq = PARCOURS_JOUR_QUESTION * s.r.q;
  const etapes = [];
  const departage = new Map();
  const tirage = k => { if (!departage.has(k)) departage.set(k, alea()); return departage.get(k); };

  // 1. Réviser : erreurs sûres d'abord, puis retard relatif
  const sures = new Set((c.erreursSures || []).map(x => x.cle));
  const retard = k => (jour - memoire[k].d) / Math.max(1, PARCOURS_JOUR_INTERVALLES[memoire[k].b] || 1);
  const dues = Object.keys(memoire).filter(k => memoire[k].d <= jour && !exclues.has(k))
    .sort((a, b) => sures.has(b) - sures.has(a) || retard(b) - retard(a) || tirage(a) - tirage(b));
  // Reprise : jusqu'à 80 % du budget, en laissant la place d'un atelier ; sinon 60 %
  const capRev = Math.max(dues.length ? 1 : 0, Math.floor((retour ? Math.min(0.8 * B, B - 3 * s.r.a) : 0.6 * B) / tq));
  const revues = dues.slice(0, capRev);

  // 2. Nouvelles notions, dosées par la réussite récente et la charge des sept prochains jours
  let nbNouv = 0;
  if (!retour && revues.length === dues.length) {
    const reussite = parcoursJourReussite(s.h);
    nbNouv = reussite === null ? 2 : reussite < 0.65 ? 1 : reussite > 0.85 ? 3 : 2;
    const capacite = Math.floor(0.6 * B / tq);
    const charge = Object.keys(memoire).filter(k => memoire[k].d > jour && memoire[k].d <= jour + 7).length / 7;
    if (charge > capacite) nbNouv = 0; else if (charge > 0.8 * capacite) nbNouv = Math.min(nbNouv, 1);
  }
  const lues = new Set(c.lues || []), acquis = new Set(c.acquis || []);
  const parCategorie = {};
  (c.fiches || []).forEach(f => { if (memoire[f.cle]) parCategorie[f.categorie] = (parCategorie[f.categorie] || 0) + 1; });
  const nouvelles = (c.fiches || []).filter(f => !memoire[f.cle] && !exclues.has(f.cle))
    .sort((a, b) => acquis.has(a.cle) - acquis.has(b.cle) || lues.has(b.cle) - lues.has(a.cle)
      || (parCategorie[a.categorie] || 0) - (parCategorie[b.categorie] || 0) || tirage(a.cle) - tirage(b.cle))
    .slice(0, nbNouv).map(f => f.cle);

  // 3. Duel de notions proches, dès dix notions rencontrées
  const rencontrees = Object.keys(memoire).length;
  const reussite = parcoursJourReussite(s.h);
  const duels = retour || rencontrees < 10 ? 0 : reussite !== null && reussite > 0.85 ? 2 : 1;

  if (revues.length || nouvelles.length || duels) {
    const raison = revues.some(k => sures.has(k)) ? "sur" : revues.length ? "revoir" : nouvelles.some(k => lues.has(k)) ? "lue" : nouvelles.length ? "nouvelle" : "duel";
    const enRetard = revues.filter(k => memoire[k].d < jour);
    const v = raison === "revoir" ? [revues.length, enRetard.length, enRetard.length ? Math.max(...enRetard.map(k => jour - memoire[k].d)) : 0]
      : raison === "sur" ? [revues.filter(k => sures.has(k)).length] : [];
    etapes.push({ g: "q", c: { r: revues, n: nouvelles, u: duels }, r: retour ? "retour" : raison, v,
      m: (revues.length + nouvelles.length + duels) * tq });
  }
  const minutes = () => etapes.reduce((t, e) => t + e.m, 0);

  // 5. S'entraîner (choisi avant « Découvrir », qui peut prendre la fiche liée à l'atelier retenu)
  const ateliers = parcoursJourAteliers(s, jour, c, retour, B - minutes(), tirage, veille, retour ? 1 : 2, new Set(), true);
  // 4. Découvrir
  const decouvrir = retour ? null : parcoursJourDecouvrir(s, jour, c, ateliers, exclues, nouvelles, tirage);
  if (decouvrir) etapes.push(decouvrir);
  ateliers.forEach(a => etapes.push(a));

  // Total visé : B ± 15 %. Trop long : le second atelier, puis la découverte, puis les duels et les nouvelles notions
  // partent, jamais les révisions. Trop court : d'autres ateliers (domaines pas encore pris), puis des duels.
  const haut = B * (1 + PARCOURS_JOUR_ECART), bas = B * (1 - PARCOURS_JOUR_ECART);
  const retirer = g => { const i = etapes.map(e => e.g).lastIndexOf(g); if (i >= 0) etapes.splice(i, 1); };
  const quiz = etapes.find(e => e.g === "q");
  if (minutes() > haut && etapes.filter(e => e.g === "a").length > 1) retirer("a");
  if (minutes() > haut && decouvrir && etapes.length > 1) { retirer("f"); retirer("x"); }
  while (minutes() > haut && quiz && (quiz.c.u || quiz.c.n.length)) {
    if (quiz.c.u) quiz.c.u--; else quiz.c.n.pop();
    quiz.m -= tq;
  }
  if (!retour) {
    const deja = new Set(etapes.filter(e => e.g === "a").flatMap(e => [e.c, "dom:" + e.dom]));
    parcoursJourAteliers(s, jour, c, false, haut - minutes(), tirage, veille, 5 - etapes.length, deja, false)
      .forEach(a => { if (minutes() < bas && etapes.length < 5) etapes.push(a); });
    while (minutes() < bas && quiz && rencontrees >= 10 && quiz.c.u < 3) { quiz.c.u++; quiz.m += tq; }
  }
  if (!etapes.length) etapes.push({ g: "rien", c: null, r: "rien", v: [], m: 0 });
  return etapes.slice(0, 5);
}

// Ateliers du jour : domaine négligé (aucune partie sur les sept derniers jours d'activité), sinon le plus bas ;
// jamais le domaine de la veille s'il y a un autre candidat ; dans le domaine, un jeu jamais joué d'abord
function parcoursJourAteliers(s, jour, c, retour, reste, tirage, planVeille, max, deja, premier) {
  const veille = new Set(), domVeille = new Set();
  planVeille.forEach(e => { if (e.g === "a") { veille.add(e.c); domVeille.add(e.dom); } });
  const exclus = new Set(c.exclusJeux || []);
  const jeux = (c.jeux || []).filter(j => !j.experience && !exclus.has(j.id) && !deja.has(j.id) && !deja.has("dom:" + j.domaine) && j.dernier !== jour && !veille.has(j.id) && !(s.p[j.id] > jour));
  if (!jeux.length) return [];
  const doms = [...new Set(jeux.map(j => j.domaine))];
  const activite = (c.activite || []).filter(j => j < jour);
  const seuil = activite.length >= 7 ? activite[activite.length - 7] : -Infinity;
  const dernierDom = d => Math.max(-Infinity, ...(c.jeuxTous || c.jeux).filter(j => j.domaine === d && j.n).map(j => j.dernier || -Infinity));
  const joues = d => (c.jeuxTous || c.jeux).filter(j => j.domaine === d).reduce((t, j) => t + (j.n || 0), 0);
  const score = d => (c.domaines || {})[d] || 0;
  let ordre = doms.slice().sort((a, b) => retour ? joues(b) - joues(a) || tirage(a) - tirage(b)
    : ((dernierDom(a) < seuil) === (dernierDom(b) < seuil) ? 0 : dernierDom(a) < seuil ? -1 : 1) || score(a) - score(b) || tirage(a) - tirage(b));
  if (ordre.length > 1) ordre = [...ordre.filter(d => !domVeille.has(d)), ...ordre.filter(d => domVeille.has(d))];
  const pris = [];
  for (const dom of ordre) {
    if (pris.length >= max) break;
    if (premier && pris.length === 1 && reste < 6) break;
    // Remplissage : seulement un jeu utile (jamais joué, pas encore compté pleinement, ou domaine sous 900) ; sans rien
    // d'utile, le plan reste court (cahier, section 5)
    const candidats = jeux.filter(j => j.domaine === dom && (premier || !j.n || (j.nNiveau || 0) < 5 || score(dom) < 900))
      .sort((a, b) => (a.n > 0) - (b.n > 0) || ((a.nNiveau || 0) >= 5) - ((b.nNiveau || 0) >= 5) || (a.dernier || 0) - (b.dernier || 0) || tirage(a.id) - tirage(b.id));
    const j = candidats.find(x => parcoursJourDureeAtelier(x.duree) * s.r.a <= reste + 0.5) || (premier && !pris.length ? candidats[0] : null);
    if (!j) continue;
    const m = parcoursJourDureeAtelier(j.duree) * s.r.a;
    const negl = dernierDom(dom) < seuil && dernierDom(dom) > -Infinity;
    const [r, v] = retour ? ["retour", []] : !j.n ? ["jamais", [dom]] : negl ? ["absent", [jour - dernierDom(dom)]]
      : (j.nNiveau || 0) < 5 ? ["parties", [5 - (j.nNiveau || 0)]] : ["bas", [dom, Math.round(score(dom))]];
    pris.push({ g: "a", c: j.id, dom, r, v, m });
    reste -= m;
  }
  return pris;
}

// Découvrir : la prochaine étape du parcours suivi, ou une fiche liée à l'atelier retenu, ou une fiche nouvelle ;
// un jour sur trois, une expérience jamais faite. Plus de fiche pendant 7 jours après trois fiches sautées.
function parcoursJourDecouvrir(s, jour, c, ateliers, exclues, dejaPrises, tirage) {
  const memoire = c.memoire || {}, lues = new Set(c.lues || []), prises = new Set(dejaPrises);
  if (jour % 3 === 0) {
    const x = (c.jeux || []).filter(j => j.experience && !j.n && !(s.p[j.id] > jour)).sort((a, b) => tirage(a.id) - tirage(b.id))[0];
    if (x) return { g: "x", c: x.id, dom: x.domaine, r: "experience", v: [], m: parcoursJourDureeAtelier(x.duree) * s.r.a };
  }
  if (s.p.fiches > jour) return null;
  const libre = k => k && !lues.has(k) && !exclues.has(k) && !prises.has(k);
  const m = PARCOURS_JOUR_FICHE * s.r.f;
  if (libre(c.suivie)) return { g: "f", c: c.suivie, r: "suivi", v: [c.nomSuivi || ""], m };
  const liees = Object.keys(c.liens || {}).filter(k => libre(k) && ateliers.some(a => c.liens[k].includes(a.c)));
  if (liees.length) return { g: "f", c: liees.sort((a, b) => tirage(a) - tirage(b))[0], r: "liee", v: [], m };
  const f = (c.fiches || []).filter(x => libre(x.cle) && !memoire[x.cle]).sort((a, b) => tirage(a.cle) - tirage(b.cle))[0];
  return f ? { g: "f", c: f.cle, r: "nouvelle", v: [], m } : null;
}

// Mesure d'une étape finie : moyenne mobile (α = 0,3) du rapport temps mesuré / temps estimé, bornée à [0,5 ; 2] ;
// une mesure de plus de trois fois l'estimation (pause probable) est ignorée
function parcoursJourMesure(etat, etape, minutesMesurees) {
  const cle = etape.g === "q" ? "q" : etape.g === "f" ? "f" : "a";
  const base = etape.m / ((etat.r || {})[cle] || 1);
  if (!(base > 0) || !(minutesMesurees > 0) || minutesMesurees > 3 * etape.m) return etat;
  const r = { q: 1, f: 1, a: 1, ...etat.r };
  r[cle] = Math.round(parcoursJourBorner(0.7 * r[cle] + 0.3 * minutesMesurees / base, 0.5, 2) * 100) / 100;
  return { ...etat, r, mn: Math.round(((etat.mn || 0) + minutesMesurees) * 10) / 10 };
}

// Étape faite : marquée par l'interface à sa fin (quiz fini, fiche et ses deux situations, partie d'atelier hors
// abandon), ou, pour un quiz sans duel, faite ailleurs (plus aucune notion due, les nouvelles rencontrées)
function parcoursJourEtapeFaite(etape, rang, etat, memoire, jour) {
  if ((etat.f || []).includes(rang)) return true;
  if (etape.g !== "q" || etape.c.u) return false;
  const m = memoire || {};
  return etape.c.r.every(k => !m[k] || m[k].d > jour) && etape.c.n.every(k => m[k]);
}

// Fusion de deux états (deux appareils) : le jour le plus récent l'emporte ; à jour égal, étapes faites réunies si le
// plan est le même, sinon le plan le plus avancé ; historique réuni par jour
function parcoursJourFusion(a, b) {
  if (!a || !b) return a || b;
  const h = {};
  [...(a.h || []), ...(b.h || [])].forEach(x => { if (!h[x[0]] || x[2] > h[x[0]][2]) h[x[0]] = x; });
  const histo = Object.values(h).sort((x, y) => x[0] - y[0]).slice(-30);
  let r;
  if (a.j !== b.j) r = a.j > b.j ? a : b;
  else if (JSON.stringify(a.e) === JSON.stringify(b.e)) r = { ...a, f: [...new Set([...(a.f || []), ...(b.f || [])])].sort((x, y) => x - y), o: a.o || b.o };
  else r = (a.f || []).length >= (b.f || []).length ? a : b;
  return { ...r, h: histo, d: Math.max(a.d || 0, b.d || 0) };
}
