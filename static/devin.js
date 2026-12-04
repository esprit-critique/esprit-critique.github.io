// devin.js : moteur de l'atelier « Imprévisible ? » (interface : devin-interface.js). Fonctions pures, sans DOM ni
// stockage ni texte affiché : le banc « devin » (tests/devin-moteur.js) les teste sous Node, contre des joueurs simulés.
//
// Le joueur choisit « au hasard » ; avant chacun de ses choix, la machine arrête sa prédiction (cachée, révélée après).
// Elle n'a aucune donnée sur d'autres joueurs : elle apprend sur celui-ci, pendant la partie, et retient d'une partie à
// l'autre ses habitudes (devinHabitudes), sur l'appareil seulement.
//
// Principe : un mélange d'experts. Chaque expert est une hypothèse sur la façon de jouer (« il change de côté plus
// souvent qu'une pièce », « il rejoue le coup qui vient de gagner »…) ; il donne une loi de probabilité sur le prochain
// choix, apprise en comptant ce que le joueur a fait dans la même situation. La machine pondère les experts selon leur
// réussite récente (mélange bayésien avec oubli : un expert qui se trompe perd vite son poids, et un joueur qui change
// de manière est suivi) et joue le choix le plus probable. Monter d'un niveau, c'est ajouter des hypothèses plus fines.
//
// Honnêteté : face à un joueur vraiment au hasard, toute prédiction a une chance sur K d'être juste, quoi que fasse la
// machine. Le score de la machine suit alors une loi binomiale : c'est l'hypothèse nulle des tests du bilan.

// ===================== Niveaux =====================
// tache : gd (gauche ou droite), pfc (pierre, feuille, ciseaux), cachette (une case parmi 9, la machine en fouille 3).
// coups : longueur d'une partie ; minimum : coups avant lesquels le bilan n'est pas proposé. Avec 60 choix à deux
// options, un joueur prédit à 65 % est distingué du hasard (p ≈ 0,014) ; à 60 %, il faut une centaine de coups
// (p ≈ 0,028) : d'où 100 coups à gauche ou droite, où un joueur ordinaire est prédit vers 58 à 60 % (simulation du
// banc « devin » : à 60 coups, sa faille n'était nommée qu'une fois sur trois). La longueur est un compromis entre la
// durée (environ une seconde par coup) et la netteté du verdict.
// oubli : facteur appliqué au log-poids des experts à chaque coup (plus il est petit, plus la machine suit un joueur qui
// change de manière) ; memoire : facteur appliqué aux comptes d'un contexte à chaque nouveau passage.
const DEVIN_NIVEAUX = {
  1: { tache: "gd", K: 2, fouille: 1, coups: 100, minimum: 40, oubli: 0.98, memoire: 1,
    experts: ["uniforme", "frequence", "suite1", "suite2", "suite3", "alternance"] },
  2: { tache: "pfc", K: 3, fouille: 1, coups: 45, minimum: 24, oubli: 0.97, memoire: 0.98,
    experts: ["uniforme", "frequence", "suite1", "suite2", "alternance", "resultat", "contre", "equilibre"] },
  3: { tache: "cachette", K: 9, fouille: 3, coups: 36, minimum: 18, oubli: 0.97, memoire: 0.98,
    experts: ["uniforme", "frequence", "zone", "voisinage", "voisinageTrouve", "recence", "fouille", "fouilleTrouve", "suite1"] },
  // Le duel : tout ce qui précède pour deux options, des enchaînements plus longs, la reconnaissance d'une suite déjà
  // jouée, et un second étage qui se demande si le joueur cherche à déjouer la prédiction (il en joue alors l'inverse)
  4: { tache: "gd", K: 2, fouille: 1, coups: 100, minimum: 40, oubli: 0.98, memoire: 0.99, second: true,
    experts: ["uniforme", "frequence", "suite1", "suite2", "suite3", "suite4", "suite5", "suite6", "alternance", "serie",
      "resultat", "resultat2", "contre", "equilibre", "correspondance"] },
  // Le stratège : pierre, feuille, ciseaux, avec en plus les trois dépendances que les joueurs de Brockbank et Vul
  // (2021) n'ont pas su briser (le coup selon ses deux coups précédents, selon son coup et celui de l'adversaire, le
  // changement selon le changement et le résultat précédents), des arbres de contexte de toutes longueurs, le rythme du
  // joueur et un second étage à trois rotations (le joueur a zéro, un ou deux coups d'avance). partage remplace l'oubli :
  // à chaque coup, une petite part du poids revient aux hypothèses écartées (« fixed share », Herbster et Warmuth, 1998),
  // si bien qu'un joueur qui change de manière est suivi en quelques coups sans que la machine oublie ce qu'elle a appris.
  5: { tache: "pfc", K: 3, fouille: 1, coups: 60, minimum: 30, oubli: 1, partage: 0.02, memoire: 0.98, second: true, prioriSecond: [0, -3, -3],
    experts: ["uniforme", "frequence", "suite1", "suite2", "alternance", "resultat", "resultat2", "contre", "equilibre",
      "croise", "transitionResultat", "correspondance", "arbre", "arbreJoint", "miroir", "rythme", "sosie1", "sosie2"] }
};
const DEVIN_NIVEAU_MAX = 5;

// ===================== Outils =====================
// Générateur pseudo-aléatoire à graine (mulberry32) : départage des ex aequo, reproductible pour les bancs
function devinAlea(graine) {
  let a = (graine >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Cachette : grille 3 × 3, cases 0 à 8 de gauche à droite et de haut en bas. Zones : coins, bords, centre.
const DEVIN_ZONE = [0, 1, 0, 1, 2, 1, 0, 1, 0];   // 0 coin, 1 bord, 2 centre
const DEVIN_TAILLE_ZONE = [4, 4, 1];
// Voisines d'une case (déplacement d'une case, diagonales comprises), sans la case elle-même
const devinVoisines = c => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(d => d !== c && Math.abs(d % 3 - c % 3) <= 1 && Math.abs(Math.floor(d / 3) - Math.floor(c / 3)) <= 1);
// Catégorie d'un déplacement : 0 même case, 1 case voisine, 2 case éloignée
const devinDeplacement = (de, vers) => de === vers ? 0 : devinVoisines(de).includes(vers) ? 1 : 2;

// Pierre, feuille, ciseaux : 0 pierre, 1 feuille, 2 ciseaux ; (x + 1) % 3 bat x
const devinBat = x => (x + 1) % 3;

// Rang de chaque case selon sa dernière utilisation : 0 pour la plus anciennement utilisée (ou jamais), 8 pour la
// dernière. Ex aequo (jamais utilisées) départagés par le numéro de case : le rang est une fonction du passé seul.
function devinRangs(coups) {
  const derniere = new Array(9).fill(-1);
  coups.forEach((c, i) => { derniere[c.c] = i; });
  const ordre = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort((a, b) => derniere[a] - derniere[b] || a - b);
  const rang = new Array(9);
  ordre.forEach((c, r) => { rang[c] = r; });
  return rang;
}

// Vitesse du coup i : « v » (plus rapide que la médiane des coups d'avant), « l » sinon ; null sans temps mesuré ou avec
// moins de cinq coups d'avant. Seul le passé du coup i compte : la prédiction suivante peut s'en servir sans fuite.
function devinVitesse(h, i) {
  if (i < 5 || !Number.isFinite(h[i].t)) return null;
  const avant = h.slice(0, i).map(c => c.t);
  if (!avant.every(Number.isFinite)) return null;
  return h[i].t < devinMediane(avant) ? "v" : "l";
}
const devinMediane = v => { const t = [...v].sort((a, b) => a - b), m = t.length >> 1; return t.length % 2 ? t[m] : (t[m - 1] + t[m]) / 2; };

// Longueur de la série en cours (coups identiques à la fin)
function devinSerie(coups) {
  let n = 0;
  for (let i = coups.length - 1; i >= 0 && coups[i].c === coups[coups.length - 1].c; i--) n++;
  return n;
}

// ===================== Experts =====================
// Un expert à comptes : contexte(h) donne la situation (une chaîne, ou null s'il ne sait rien dire) ; cible(h, x) le
// fait qu'il apprend (son indice parmi T) ; versChoix(h, q) traduit sa loi sur les cibles en loi sur les K choix.
// Loi d'une cible : comptes du contexte + 1/2 (estimateur de Krichevsky-Trofimov), normalisés.
const devinIdentite = (h, q) => q;
const devinDecaler = (K, base) => (h, q) => { const b = base(h); return Array.from({ length: K }, (_, x) => q[(x - b + K) % K]); };

function devinExpertsPour(id, K) {
  const dernier = h => h[h.length - 1];
  const relatif = (h, x) => (x - dernier(h).c + K) % K;
  const versRelatif = devinDecaler(K, h => dernier(h).c);
  const suite = k => ({ T: K, contexte: h => h.length >= k ? h.slice(-k).map(c => c.c).join("") : null, cible: (h, x) => x, versChoix: devinIdentite });
  const pfcResultat = c => c.r === undefined ? (c.ok ? "o" : "n") : String(c.r);
  const cachette = K === 9;
  const definitions = {
    frequence: { T: K, contexte: () => "", cible: (h, x) => x, versChoix: devinIdentite },
    suite1: suite(1), suite2: suite(2), suite3: suite(3), suite4: suite(4), suite5: suite(5), suite6: suite(6),
    // Changer ou garder, quel que soit le côté : une même tendance apprise deux fois plus vite que par suite1
    alternance: { T: K, contexte: h => h.length ? "" : null, cible: relatif, versChoix: versRelatif },
    // Selon la longueur de la série en cours : « jamais plus de trois fois de suite »
    serie: { T: K, contexte: h => h.length ? String(Math.min(devinSerie(h), 5)) : null, cible: relatif, versChoix: versRelatif },
    // Selon le résultat du coup précédent : démasqué ou non (gd), gagné, nul ou perdu (pfc)
    resultat: { T: K, contexte: h => h.length ? pfcResultat(dernier(h)) : null, cible: relatif, versChoix: versRelatif },
    resultat2: { T: K, contexte: h => h.length >= 2 ? h.slice(-2).map(pfcResultat).join("") : null, cible: relatif, versChoix: versRelatif },
    // Par rapport au dernier coup de la machine (sa prédiction en gd, son coup en pfc), selon le résultat
    contre: { T: K, contexte: h => h.length ? pfcResultat(dernier(h)) : null, cible: (h, x) => (x - dernier(h).m + K) % K, versChoix: devinDecaler(K, h => dernier(h).m) },
    // Brockbank et Vul (2021) : selon son dernier coup et le dernier coup de l'adversaire
    croise: { T: K, contexte: h => h.length ? dernier(h).c + "," + dernier(h).m : null, cible: (h, x) => x, versChoix: devinIdentite },
    // Brockbank et Vul (2021) : le changement (garder, un cran, deux crans) selon le changement et le résultat précédents
    transitionResultat: { T: K, contexte: h => h.length >= 2 ? ((dernier(h).c - h[h.length - 2].c + K) % K) + pfcResultat(dernier(h)) : null, cible: relatif, versChoix: versRelatif },
    // Rythme : la réaction selon que le coup précédent a été joué vite ou lentement, et son résultat. Le temps du coup à
    // venir n'est pas connu quand la prédiction est arrêtée : il ne peut pas servir (ce serait lire le choix en cours).
    rythme: { T: K, contexte: h => { const v = h.length ? devinVitesse(h, h.length - 1) : null; return v === null ? null : v + pfcResultat(dernier(h)); }, cible: relatif, versChoix: versRelatif },
    // Rééquilibrer : sur les six derniers coups, le choix le moins joué est-il « dû » ?
    equilibre: {
      T: K,
      contexte: h => h.length >= 6 ? h.slice(-6).reduce((n, c) => { n[c.c]++; return n; }, new Array(K).fill(0)).join(",") : null,
      cible: (h, x) => x, versChoix: devinIdentite
    }
  };
  if (cachette) {
    const parCase = (T, categorie, taille) => (h, q) => Array.from({ length: 9 }, (_, x) => q[categorie(h, x)] / taille(h, categorie(h, x)));
    const tailleDeplacement = (h, cat) => cat === 0 ? 1 : cat === 1 ? devinVoisines(dernier(h).c).length : 8 - devinVoisines(dernier(h).c).length;
    const dansFouille = (h, x) => dernier(h).a.includes(x) ? 1 : 0;
    Object.assign(definitions, {
      zone: { T: 3, contexte: () => "", cible: (h, x) => DEVIN_ZONE[x], versChoix: parCase(3, (h, x) => DEVIN_ZONE[x], (h, z) => DEVIN_TAILLE_ZONE[z]) },
      voisinage: { T: 3, contexte: h => h.length ? "" : null, cible: (h, x) => devinDeplacement(dernier(h).c, x),
        versChoix: parCase(3, (h, x) => devinDeplacement(dernier(h).c, x), tailleDeplacement) },
      voisinageTrouve: { T: 3, contexte: h => h.length ? (dernier(h).ok ? "o" : "n") : null, cible: (h, x) => devinDeplacement(dernier(h).c, x),
        versChoix: parCase(3, (h, x) => devinDeplacement(dernier(h).c, x), tailleDeplacement) },
      // Couvrir toute la grille : la case cachée est-elle parmi les moins récemment utilisées ?
      recence: { T: 9, contexte: () => "", cible: (h, x) => devinRangs(h)[x], versChoix: (h, q) => { const r = devinRangs(h); return Array.from({ length: 9 }, (_, x) => q[r[x]]); } },
      // Fuir les cases que la machine vient de fouiller
      fouille: { T: 2, contexte: h => h.length ? "" : null, cible: dansFouille, versChoix: parCase(2, dansFouille, (h, v) => v ? 3 : 6) },
      fouilleTrouve: { T: 2, contexte: h => h.length ? (dernier(h).ok ? "o" : "n") : null, cible: dansFouille, versChoix: parCase(2, dansFouille, (h, v) => v ? 3 : 6) }
    });
  }
  if (id === "uniforme") return { id, predire: () => new Array(K).fill(1 / K), apprendre: () => {} };
  if (id === "correspondance") return devinCorrespondance(K);
  // Arbres de contexte : toutes les longueurs d'enchaînement à la fois (voir devinArbre)
  const transition = (h, i) => String(i ? (h[i].c - h[i - 1].c + K) % K : K) + pfcResultat(h[i]);
  if (id === "sosie1" || id === "sosie2") return devinSosie(id, K, id === "sosie1" ? (K === 2 ? 1 : 2) : 1);
  if (id === "arbre") return devinArbre(id, K, 6, { symboles: h => h.slice(-6).reverse().map(c => c.c), cible: (h, x) => x, versChoix: devinIdentite });
  if (id === "arbreJoint") return devinArbre(id, K, 4, {
    symboles: h => h.map((c, i) => transition(h, i)).slice(-4).reverse(),
    cible: (h, x) => h.length ? relatif(h, x) : null, versChoix: (h, q) => h.length ? versRelatif(h, q) : q });
  // Miroir : la machine se prédit elle-même, comme le ferait un joueur qui l'observe, et suppose qu'il joue ce qui bat
  // son prochain coup (à deux options : l'autre côté que celui qu'elle annoncera)
  if (id === "miroir") return devinArbre(id, K, 4, { symboles: h => h.slice(-4).reverse().map(c => c.m), cible: (h, x, coup) => coup.m,
    versChoix: (h, q) => Array.from({ length: K }, (_, x) => K === 2 ? q[1 - x] : q[(x - 1 + K) % K]) });
  const d = definitions[id];
  if (!d) throw new Error("devin:expert-inconnu:" + id);
  return devinExpertAComptes(id, K, d);
}

function devinExpertAComptes(id, K, d) {
  const comptes = new Map();
  return {
    id,
    memoire: 1,
    predire(h) {
      const cle = d.contexte(h);
      if (cle === null) return new Array(K).fill(1 / K);
      const c = comptes.get(cle);
      const total = c ? c.reduce((s, v) => s + v, 0) : 0;
      const q = Array.from({ length: d.T }, (_, t) => ((c ? c[t] : 0) + 0.5) / (total + 0.5 * d.T));
      const p = d.versChoix(h, q);
      const somme = p.reduce((s, v) => s + v, 0);
      return p.map(v => v / somme);
    },
    apprendre(h, x) {
      const cle = d.contexte(h);
      if (cle === null) return;
      const c = comptes.get(cle) || new Array(d.T).fill(0);
      for (let t = 0; t < d.T; t++) c[t] *= this.memoire;
      c[d.cible(h, x)] += 1;
      comptes.set(cle, c);
    },
    // Habitudes : les contextes les plus visités (au plus DEVIN_HABITUDES.contextes), chacun ramené à DEVIN_HABITUDES.total
    exporter() {
      const tot = c => c.reduce((a, b) => a + b, 0);
      return Object.fromEntries([...comptes].sort((a, b) => tot(b[1]) - tot(a[1])).slice(0, DEVIN_HABITUDES.contextes)
        .map(([cle, c]) => { const f = Math.min(1, DEVIN_HABITUDES.total / tot(c)); return [cle, c.map(v => Math.round(100 * v * f) / 100)]; }));
    },
    // Ce qui vient du stockage est vérifié ici aussi : une forme inattendue est ignorée, sans erreur
    importer(sauve, facteur) {
      if (!sauve || typeof sauve !== "object") return;
      for (const [cle, c] of Object.entries(sauve)) {
        if (Array.isArray(c) && c.length === d.T && c.every(v => Number.isFinite(v) && v >= 0 && v <= DEVIN_HABITUDES.total)) comptes.set(cle, c.map(v => v * facteur));
      }
    }
  };
}

// Sosie : le joueur qui croit déjouer la machine en anticipe une version simple (la sienne : « elle va croire que je
// rejoue ») et joue ce qui la bat. La machine fait tourner en elle une copie d'une machine plus simple (niveau 1 à deux
// options, niveau 2 à trois), nourrie des mêmes coups, et prédit le coup décalé de r crans par rapport à ce que cette
// copie prédit : r = 2 à pierre-feuille-ciseaux, ce qui bat le coup de la copie ; r = 1, un cran plus loin.
function devinSosie(id, K, r) {
  let copie = null;
  const engager = () => {
    if (!copie) copie = devinNouvellePartie(K === 2 ? 1 : 2, 1);
    return copie.engagee || devinPredire(copie);
  };
  return {
    id,
    predire() {
      const cible = (engager().predit + r) % K;
      return Array.from({ length: K }, (_, x) => x === cible ? 0.7 : 0.3 / (K - 1));
    },
    apprendre(h, x) { engager(); devinJouer(copie, x); }
  };
}

// Arbre de contexte pondéré (Willems, Shtarkov et Tjalkens, 1995) : un mélange bayésien de tous les modèles « le coup
// dépend des d derniers symboles », d de 0 à D, chaque branche de l'arbre choisissant sa propre profondeur. Là où un
// enchaînement long se répète, il prend la main ; ailleurs, le contexte court suffit. Chaque nœud tient les comptes de
// ce qui a suivi son contexte (estimateur de Krichevsky-Trofimov), lpe (log-vraisemblance de ces comptes) et lpw
// (log-vraisemblance pondérée : moitié « ici s'arrête le contexte », moitié « les sous-contextes expliquent mieux »).
// symboles(h) : contexte du plus récent au plus ancien ; cible(h, x, coup) : l'issue apprise (null : rien) ; versChoix.
function devinArbre(id, K, D, { symboles, cible, versChoix }) {
  const noeud = () => ({ n: new Array(K).fill(0), lpe: 0, lpw: 0, somme: 0, enfants: new Map() });
  const racine = noeud();
  const kt = (v, x) => (v.n[x] + 0.5) / (v.n.reduce((a, b) => a + b, 0) + K / 2);
  const demi = (a, b) => { const m = Math.max(a, b); return Math.log(0.5) + m + Math.log(Math.exp(a - m) + Math.exp(b - m)); };
  const chemin = h => {
    const c = [racine];
    for (const a of symboles(h).slice(0, D)) {
      const v = c[c.length - 1];
      if (!v.enfants.has(a)) v.enfants.set(a, noeud());
      c.push(v.enfants.get(a));
    }
    return c;
  };
  return {
    id,
    predire(h) {
      const c = chemin(h);
      // Du plus profond au plus court : P = β·KT + (1 − β)·P(sous-contexte), β = part a posteriori de « ici s'arrête »
      let p = Array.from({ length: K }, (_, x) => kt(c[c.length - 1], x));
      for (let i = c.length - 2; i >= 0; i--) {
        const beta = Math.exp(Math.log(0.5) + c[i].lpe - c[i].lpw);
        p = p.map((v, x) => beta * kt(c[i], x) + (1 - beta) * v);
      }
      return versChoix(h, p);
    },
    apprendre(h, x, coup) {
      const y = cible(h, x, coup);
      if (y === null) return;
      const c = chemin(h);
      for (let i = c.length - 1; i >= 0; i--) {
        const v = c[i];
        v.lpe += Math.log(kt(v, y));
        v.n[y]++;
        const avant = v.lpw;
        v.lpw = i === D || i === c.length - 1 && v.enfants.size === 0 ? v.lpe : demi(v.lpe, v.somme);
        if (i > 0) c[i - 1].somme += v.lpw - avant;
      }
    }
  };
}

// Reconnaissance d'une suite déjà jouée : la plus longue fin de la partie (jusqu'à 12 coups) qui figure plus tôt ; on
// prédit le coup qui l'avait suivie. Sa confiance grandit avec la longueur retrouvée ; son poids, avec sa réussite.
function devinCorrespondance(K) {
  return {
    id: "correspondance",
    predire(h) {
      const n = h.length;
      let meilleur = 0, suivant = -1;
      for (let j = n - 2; j >= 0 && meilleur < 12; j--) {
        let l = 0;
        while (l < 12 && j - l >= 0 && h[j - l].c === h[n - 1 - l].c) l++;
        if (l > meilleur) { meilleur = l; suivant = h[j + 1].c; }
      }
      if (meilleur < 2) return new Array(K).fill(1 / K);
      const confiance = Math.min(0.9, 0.5 + 0.06 * meilleur);
      return Array.from({ length: K }, (_, x) => x === suivant ? confiance : (1 - confiance) / (K - 1));
    },
    apprendre: () => {}
  };
}

// ===================== Partie =====================
// A priori des experts : une hypothèse qui compte beaucoup de situations (enchaînements longs) donne au début des
// prédictions tirées de très peu de coups ; elle part avec un poids plus faible (log-poids négatif) et ne prend la main
// qu'en prédisant mieux que les hypothèses simples. Sans cela, quinze hypothèses brouillaient le niveau 4 : il devinait
// moins bien que le niveau 1 un joueur qui alterne simplement trop (réglage sur joueurs simulés, banc « devin »).
const DEVIN_COMPLEXITE = { suite1: 0.5, suite2: 1, suite3: 1.5, suite4: 2, suite5: 2.5, suite6: 3, serie: 1, resultat: 1, resultat2: 2,
  contre: 1, equilibre: 1.5, correspondance: 2, croise: 1.5, transitionResultat: 2, arbre: 1.5, arbreJoint: 2, miroir: 2.5, rythme: 2, sosie1: 2.5, sosie2: 3, zone: 0.5, voisinage: 0.5, voisinageTrouve: 1, recence: 1, fouille: 0.5, fouilleTrouve: 1 };

// habitudes : ce que la machine a retenu de ce joueur à cette tâche (devinHabitudes), ou rien
function devinNouvellePartie(niveau, graine = 1, habitudes = null) {
  const n = DEVIN_NIVEAUX[niveau];
  if (!n) throw new Error("devin:niveau-inconnu:" + niveau);
  const experts = n.experts.map(id => devinExpertsPour(id, n.K));
  experts.forEach(e => { if ("memoire" in e) e.memoire = n.memoire; });
  const prioriSecond = n.prioriSecond || [0, -4];
  let priori = experts.map(e => -(DEVIN_COMPLEXITE[e.id] || 0));
  const connu = habitudes && typeof habitudes === "object" && Number.isInteger(habitudes.n) && habitudes.n > 0;
  if (connu) {
    // Comptes repris à moitié ; poids de départ : moitié a priori, moitié poids retenus (les hypothèses qui
    // décrivaient ce joueur partent devant, sans écraser les autres)
    const a = DEVIN_HABITUDES.attenuation, c = habitudes.c || {}, p = habitudes.p || {};
    experts.forEach(e => { if (e.importer) e.importer(c[e.id], a); });
    const w0 = devinNormaliser(priori);
    const wm = experts.map((e, i) => Number.isFinite(p[e.id]) && p[e.id] >= 0 ? p[e.id] : w0[i]);
    const s = wm.reduce((x, y) => x + y, 0) || 1;
    priori = w0.map((v, i) => Math.log((1 - a) * v + a * wm[i] / s));
  }
  return {
    niveau, tache: n.tache, K: n.K, fouille: n.fouille, coups: n.coups, minimum: n.minimum,
    historique: [],
    experts, logPoids: priori, priori, habitudes: connu ? habitudes.n : 0,
    // Second étage (niveaux 4 et 5) : la prédiction du premier étage, ou l'une de ses rotations (le joueur la déjoue).
    // Un mélange à parts égales des rotations serait uniforme : elles partent avec un a priori faible (e⁻⁴ ≈ 2 % à deux
    // options, e⁻³ ≈ 5 % à trois) et ne l'emportent que si le joueur déjoue vraiment la prédiction, plusieurs coups de suite.
    second: !!n.second, logPoidsSecond: prioriSecond, prioriSecond,
    alea: devinAlea(graine), oubli: n.oubli, partage: n.partage || 0,
    engagee: null
  };
}

const devinNormaliser = lp => { const m = Math.max(...lp); const w = lp.map(v => Math.exp(v - m)); const s = w.reduce((a, b) => a + b, 0); return w.map(v => v / s); };

// Lois des experts, mélange du premier étage, puis du second
function devinLois(partie) {
  const h = partie.historique;
  const lois = partie.experts.map(e => e.predire(h));
  const w = devinNormaliser(partie.logPoids);
  const premier = Array.from({ length: partie.K }, (_, x) => lois.reduce((s, p, e) => s + w[e] * p[x], 0));
  if (!partie.second) return { lois, premier, finale: premier };
  // Rotation r : le joueur joue le choix prédit décalé de r crans. À deux options, la rotation 1 est l'inverse. À
  // pierre-feuille-ciseaux, la machine qui prédit P joue ce qui bat P ; r = 2 : le joueur joue ce qui bat ce coup-là
  // (un coup d'avance) ; r = 1 : ce qui bat la parade à ce coup (deux coups d'avance). C'est l'idée du programme Iocaine
  // Powder, vainqueur du premier concours international de programmes de pierre-feuille-ciseaux (1999).
  const K = partie.K;
  const rotations = Array.from({ length: K }, (_, r) => premier.map((_, x) => premier[(x - r + K) % K]));
  const w2 = devinNormaliser(partie.logPoidsSecond);
  const finale = premier.map((_, x) => rotations.reduce((s, rot, r) => s + w2[r] * rot[x], 0));
  return { lois, premier, rotations, finale };
}

// Arrête la prédiction du prochain coup, avant que le joueur ne choisisse. Rend { loi, predit, action } : predit est le
// choix jugé le plus probable ; action, ce que fait la machine (deviner ce choix ; en pfc, jouer ce qui le bat ; en
// cachette, fouiller les trois cases les plus probables). Ex aequo départagés au hasard (graine de la partie).
function devinPredire(partie) {
  const { finale } = devinLois(partie);
  const ordre = finale.map((p, x) => [p + 1e-12 * partie.alea(), x]).sort((a, b) => b[0] - a[0]).map(([, x]) => x);
  const predit = ordre[0];
  const action = partie.tache === "pfc" ? [devinBat(predit)] : ordre.slice(0, partie.fouille);
  partie.engagee = { loi: finale, predit, action };
  return partie.engagee;
}

// Partage fixe : (1 − α) × poids + α × poids a priori, en log
function devinPartager(lp, alpha, priori) {
  if (!alpha) return lp;
  const w = devinNormaliser(lp), p = devinNormaliser(priori);
  return w.map((v, i) => Math.log((1 - alpha) * v + alpha * p[i]));
}

// Le joueur a choisi x : résultat du coup, puis apprentissage. La prédiction doit avoir été arrêtée avant.
// duree : temps de réflexion en millisecondes (facultatif), gardé pour l'hypothèse « rythme » et le bilan.
function devinJouer(partie, x, duree) {
  // Messages d'erreur pour le développeur, jamais affichés : écrits comme des identifiants (rien à traduire)
  if (!partie.engagee) throw new Error("devin:prediction-non-arretee");
  if (!(Number.isInteger(x) && x >= 0 && x < partie.K)) throw new Error("devin:choix-invalide:" + x);
  const { predit, action } = partie.engagee;
  const h = partie.historique;
  const { lois, rotations } = devinLois(partie);
  // Poids : vraisemblance du choix réel selon chaque expert, avec oubli du passé, puis partage fixe (niveau 5)
  partie.logPoids = devinPartager(partie.logPoids.map((lp, e) => partie.oubli * lp + Math.log(Math.max(lois[e][x], 1e-9))), partie.partage, partie.priori);
  if (partie.second) {
    partie.logPoidsSecond = devinPartager(partie.logPoidsSecond.map((lp, r) => partie.oubli * lp + Math.log(Math.max(rotations[r][x], 1e-9))), partie.partage, partie.prioriSecond);
  }
  const coup = { c: x, m: partie.tache === "pfc" ? action[0] : predit, a: action, ok: partie.tache === "cachette" ? action.includes(x) : x === predit };
  // Pierre, feuille, ciseaux : r = 1 si le joueur gagne, 0 nul, -1 s'il perd (la machine a deviné son coup)
  if (partie.tache === "pfc") coup.r = x === predit ? -1 : x === action[0] ? 0 : 1;
  if (Number.isFinite(duree) && duree >= 0) coup.t = Math.min(Math.round(duree), 60000);
  partie.experts.forEach(e => e.apprendre(h, x, coup));
  h.push(coup);
  partie.engagee = null;
  return coup;
}

// Poids de chaque hypothèse (« uniforme » comprise : « il joue au hasard »), du plus fort au plus faible
function devinPoids(partie) {
  const w = devinNormaliser(partie.logPoids);
  return partie.experts.map((e, i) => ({ id: e.id, poids: w[i] })).sort((a, b) => b.poids - a.poids);
}

// Expert qui a le plus pesé à la fin (hors « uniforme ») et, au niveau 4, la part du second étage (déjouer)
function devinExpertDominant(partie) {
  const w = devinNormaliser(partie.logPoids);
  let meilleur = null;
  partie.experts.forEach((e, i) => { if (e.id !== "uniforme" && (!meilleur || w[i] > meilleur.poids)) meilleur = { id: e.id, poids: w[i] }; });
  // inverse : part de toutes les rotations autres que « comme prédit » ; rotations : le détail (index = décalage)
  const w2 = partie.second ? devinNormaliser(partie.logPoidsSecond) : [1];
  return { ...meilleur, inverse: 1 - w2[0], rotations: w2 };
}

// ===================== Habitudes (d'une partie à l'autre) =====================
// La machine garde, par tâche, ce qu'elle a appris du joueur : le poids final de chaque hypothèse et les comptes de ses
// contextes (« après une défaite : 7 changements sur 10 »), jamais les coups eux-mêmes ni leurs temps. Les comptes
// repris au début d'une partie y sont divisés par deux ; une habitude abandonnée s'efface donc en quelques parties.
// Stockées sur l'appareil seulement (clé « devinHabitudes »), effaçables depuis l'atelier.
const DEVIN_HABITUDES = { attenuation: 0.5, contextes: 300, total: 30 };

// Habitudes à garder après la partie : celles d'avant (ancien), mises à jour par celle-ci. Les hypothèses d'un autre
// niveau de la même tâche, absentes de cette partie, sont gardées telles quelles.
function devinHabitudes(partie, ancien) {
  const a = DEVIN_HABITUDES.attenuation;
  const avant = ancien && typeof ancien === "object" ? ancien : {};
  const p = Object.assign({}, avant.p), c = Object.assign({}, avant.c);
  const w = devinNormaliser(partie.logPoids);
  partie.experts.forEach((e, i) => {
    const vieux = Number.isFinite(p[e.id]) ? p[e.id] : w[i];
    p[e.id] = Math.round(10000 * (a * vieux + (1 - a) * w[i])) / 10000;
    if (e.exporter) c[e.id] = e.exporter();
  });
  return { n: Math.min(1e6, (Number.isInteger(avant.n) ? avant.n : 0) + 1), p, c };
}

// ===================== Statistiques =====================

// Loi binomiale B(n, p) : tableau des probabilités de 0 à n (récurrence sur les rapports, sans factorielle)
function devinBinomiale(n, p) {
  if (p <= 0 || p >= 1) return Array.from({ length: n + 1 }, (_, k) => (p <= 0 ? k === 0 : k === n) ? 1 : 0);
  const loi = new Array(n + 1);
  loi[0] = Math.pow(1 - p, n);
  for (let k = 1; k <= n; k++) loi[k] = loi[k - 1] * (n - k + 1) / k * p / (1 - p);
  // Parties de 100 coups au plus et p ≤ 2/3 : (1 − p)ⁿ ≥ (1/3)¹⁰⁰ ≈ 2 × 10⁻⁴⁸, loin du sous-dépassement (10⁻³⁰⁸) ;
  // la normalisation ne corrige que les erreurs d'arrondi des produits successifs
  const s = loi.reduce((a, b) => a + b, 0);
  return loi.map(v => v / s);
}
// Loi de Poisson-binomiale : somme d'épreuves de probabilités différentes (programmation dynamique)
function devinPoissonBinomiale(ps) {
  let loi = [1];
  for (const p of ps) {
    const suite = new Array(loi.length + 1).fill(0);
    loi.forEach((v, k) => { suite[k] += v * (1 - p); suite[k + 1] += v * p; });
    loi = suite;
  }
  return loi;
}
// Probabilité d'un résultat au moins aussi éloigné de l'attendu : bilatérale (somme des issues pas plus probables que
// l'observée, à une tolérance d'arrondi près) ou unilatérale vers le haut
const devinQueue = (loi, k, cote = "deux") => Math.min(1, cote === "haut"
  ? loi.slice(k).reduce((a, b) => a + b, 0)
  : loi.reduce((s, v) => s + (v <= loi[k] * (1 + 1e-9) ? v : 0), 0));

// Score de la machine : k coups devinés sur n ; un joueur vraiment au hasard serait deviné avec la probabilité
// fouille / K à chaque coup. p : probabilité qu'il le soit au moins k fois (test unilatéral).
function devinScore(partie) {
  const n = partie.historique.length;
  const k = partie.historique.filter(c => c.ok).length;
  const hasard = partie.fouille / partie.K;
  return { n, k, hasard, p: n ? devinQueue(devinBinomiale(n, hasard), k, "haut") : 1 };
}

// Réussite de la machine par tranches de coups (courbe du bilan : elle apprend)
function devinCourbe(historique, tranche = 10) {
  const r = [];
  for (let i = 0; i + tranche <= historique.length; i += tranche) r.push(historique.slice(i, i + tranche).filter(c => c.ok).length / tranche);
  return r;
}

// ===================== Failles =====================
// Chaque faille est un test de l'hypothèse « le joueur choisit au hasard, indépendamment du passé » : sous cette
// hypothèse, la proportion observée a une loi connue (binomiale, ou Poisson-binomiale quand la probabilité attendue
// varie d'un coup à l'autre). On teste toutes les failles de la tâche ; la correction de Holm garde à 5 % le risque
// d'annoncer au moins une fausse faille à un joueur qui joue vraiment au hasard. Le banc le vérifie par simulation.
// Rend [{ id, k, n, attendu (proportion attendue), p, detail }], de la plus nette à la moins nette.
const DEVIN_EFFECTIF_MIN = 10;

function devinTest(id, issues, attendus, detail = {}) {
  // issues : tableau de 0/1 ; attendus : probabilité de 1 sous l'hypothèse nulle (nombre, ou tableau coup par coup)
  const n = issues.length;
  if (n < DEVIN_EFFECTIF_MIN) return null;
  const k = issues.reduce((a, b) => a + b, 0);
  const ps = Array.isArray(attendus) ? attendus : null;
  const loi = ps ? devinPoissonBinomiale(ps) : devinBinomiale(n, attendus);
  const attendu = ps ? ps.reduce((a, b) => a + b, 0) / n : attendus;
  return { id, k, n, attendu, p: devinQueue(loi, k), detail };
}

// Le plus net de plusieurs tests d'une même faille (Bonferroni sur leur nombre)
function devinLePlusNet(tests) {
  const valides = tests.filter(Boolean);
  if (!valides.length) return null;
  const t = valides.reduce((a, b) => (b.p < a.p ? b : a));
  return { ...t, p: Math.min(1, t.p * valides.length) };
}

// Familles de motifs (bilan : une analyse par famille). Chaque test de devinTestsDeLaTache appartient à une seule.
const DEVIN_FAMILLES = {
  preferences: ["cote", "favori", "zone"],
  enchainements: ["alterne", "repete", "series", "motif", "cycle", "voisin", "miroir", "ligne"],
  reactions: ["demasque", "rate", "victoire", "defaite", "egalite", "contre", "imite", "fouille", "trouve"],
  equilibre: ["equilibre", "recence"],
  rythme: ["rythme"],
  evolution: ["fin"]
};
const devinFamille = id => Object.keys(DEVIN_FAMILLES).find(f => DEVIN_FAMILLES[f].includes(id));

function devinTestsDeLaTache(tache, h) {
  const apres = (cond, f) => h.slice(1).map((c, i) => cond(h[i], i) ? f(c, h[i], i) : null).filter(v => v !== null);
  const tests = [];
  const K = { gd: 2, pfc: 3, cachette: 9 }[tache];
  // Les six coups d'avant le coup i : nombre de fois où chaque choix y figure
  const six = i => h.slice(i - 6, i).reduce((n, c) => { n[c.c]++; return n; }, new Array(K).fill(0));
  if (tache === "gd") {
    tests.push(devinTest("alterne", apres(() => true, (c, prec) => +(c.c !== prec.c)), 0.5));
    // Un côté préféré : un seul test (les deux côtés donnent la même probabilité), rapporté au côté le plus choisi
    const cote = devinTest("cote", h.map(c => +(c.c === 1)), 0.5);
    if (cote) tests.push(cote.k * 2 >= cote.n ? { ...cote, detail: { choix: 1 } } : { ...cote, k: cote.n - cote.k, detail: { choix: 0 } });
    // Après trois fois le même côté : continuer ou rompre la série
    const apresSerie = h.map((c, i) => i >= 3 && h[i - 1].c === h[i - 2].c && h[i - 2].c === h[i - 3].c ? +(c.c === h[i - 1].c) : null).filter(v => v !== null);
    tests.push(devinTest("series", apresSerie, 0.5));
    tests.push(devinTest("demasque", apres(prec => prec.ok, (c, prec) => +(c.c !== prec.c)), 0.5));
    tests.push(devinTest("rate", apres(prec => !prec.ok, (c, prec) => +(c.c !== prec.c)), 0.5));
    // Enchaînements de deux coups : après chaque paire, le côté choisi
    tests.push(devinLePlusNet(["00", "01", "10", "11"].map(paire => {
      const suites = h.map((c, i) => i >= 2 && "" + h[i - 2].c + h[i - 1].c === paire ? c.c : null).filter(v => v !== null);
      return devinTest("motif", suites, 0.5, { paire: paire.split("").map(Number) });
    })));
    // Rééquilibrer : après six coups déséquilibrés (quatre au moins d'un même côté), aller vers le côté le moins joué
    tests.push(devinTest("equilibre", h.map((c, i) => { if (i < 6) return null; const n = six(i); return n[0] === 3 ? null : +(c.c === (n[0] < 3 ? 0 : 1)); }).filter(v => v !== null), 0.5));
  } else if (tache === "pfc") {
    tests.push(devinLePlusNet([0, 1, 2].map(x => devinTest("favori", h.map(c => +(c.c === x)), 1 / 3, { choix: x }))));
    tests.push(devinTest("repete", apres(() => true, (c, prec) => +(c.c === prec.c)), 1 / 3));
    tests.push(devinLePlusNet([1, 2].map(s => devinTest("cycle", apres(() => true, (c, prec) => +(c.c === (prec.c + s) % 3)), 1 / 3, { sens: s }))));
    tests.push(devinTest("victoire", apres(prec => prec.r === 1, (c, prec) => +(c.c === prec.c)), 1 / 3));
    tests.push(devinTest("defaite", apres(prec => prec.r === -1, (c, prec) => +(c.c !== prec.c)), 2 / 3));
    tests.push(devinTest("contre", apres(() => true, (c, prec) => +(c.c === devinBat(prec.m))), 1 / 3));
    tests.push(devinTest("imite", apres(() => true, (c, prec) => +(c.c === prec.m)), 1 / 3));
    tests.push(devinTest("egalite", apres(prec => prec.r === 0, (c, prec) => +(c.c !== prec.c)), 2 / 3));
    // Rééquilibrer : jouer l'un des coups les moins joués sur les six derniers (probabilité attendue : leur nombre / 3)
    const eq = h.map((c, i) => { if (i < 6) return null; const n = six(i), min = Math.min(...n); if (n.every(v => v === min)) return null; const moins = [0, 1, 2].filter(x => n[x] === min); return [+moins.includes(c.c), moins.length / 3]; }).filter(Boolean);
    tests.push(devinTest("equilibre", eq.map(v => v[0]), eq.map(v => v[1])));
  } else if (tache === "cachette") {
    tests.push(devinLePlusNet([0, 1, 2].map(z => devinTest("zone", h.map(c => +(DEVIN_ZONE[c.c] === z)), DEVIN_TAILLE_ZONE[z] / 9, { zone: z }))));
    tests.push(devinTest("repete", apres(() => true, (c, prec) => +(c.c === prec.c)), 1 / 9));
    const voisins = h.slice(1).map((c, i) => devinVoisines(h[i].c).length / 9);
    tests.push(devinTest("voisin", apres(() => true, (c, prec) => +(devinDeplacement(prec.c, c.c) === 1)), voisins));
    tests.push(devinTest("fouille", apres(() => true, (c, prec) => +prec.a.includes(c.c)), 3 / 9));
    tests.push(devinTest("recence", h.map((c, i) => i >= 1 ? +(devinRangs(h.slice(0, i))[c.c] < 3) : null).filter(v => v !== null), 3 / 9));
    const loin = h.slice(1).map((c, i) => h[i].ok ? (8 - devinVoisines(h[i].c).length) / 9 : null).filter(v => v !== null);
    tests.push(devinTest("trouve", apres(prec => prec.ok, (c, prec) => +(devinDeplacement(prec.c, c.c) === 2)), loin));
    // Symétrie : la case opposée par rapport au centre (le centre est son propre symétrique)
    tests.push(devinTest("miroir", apres(() => true, (c, prec) => +(c.c === 8 - prec.c)), 1 / 9));
    // Même ligne ou même colonne que la case précédente, sans la reprendre : quatre cases sur neuf
    tests.push(devinTest("ligne", apres(() => true, (c, prec) => +(c.c !== prec.c && (c.c % 3 === prec.c % 3 || Math.floor(c.c / 3) === Math.floor(prec.c / 3)))), 4 / 9));
  }
  // Rythme : le même comportement (changer en gd ; rejouer en pfc ; rester sur place ou à côté en cachette) après un
  // coup joué vite, puis après un coup joué lentement (devinVitesse : par rapport aux coups d'avant). C'est le temps du
  // coup précédent qui classe, jamais celui du coup jugé : rejouer la même touche est plus rapide, et un joueur au
  // hasard paraîtrait sinon « garder son côté quand il va vite ». Le passé seul classant, la proportion attendue d'un
  // joueur au hasard est exacte.
  if (h.length >= 20) {
    const issue = {
      gd: (c, prec) => [+(c.c !== prec.c), 0.5],
      pfc: (c, prec) => [+(c.c === prec.c), 1 / 3],
      cachette: (c, prec) => [+(devinDeplacement(prec.c, c.c) < 2), (devinVoisines(prec.c).length + 1) / 9]
    }[tache];
    tests.push(devinLePlusNet(["vite", "lent"].map(vitesse => {
      const sel = h.slice(1).map((c, i) => devinVitesse(h, i) === vitesse[0] ? issue(c, h[i]) : null).filter(Boolean);
      return devinTest("rythme", sel.map(v => v[0]), sel.map(v => v[1]), { vitesse });
    })));
  }
  // Évolution : la réussite de la machine sur le dernier tiers de la partie. Face à un joueur au hasard, chaque coup est
  // deviné avec la probabilité fouille / K, du premier au dernier.
  if (h.length >= 30) tests.push(devinTest("fin", h.slice(-Math.floor(h.length / 3)).map(c => +c.ok), tache === "cachette" ? 3 / 9 : 1 / K));
  return tests.filter(Boolean);
}

// Failles retenues après correction de Holm (seuil 5 %), triées de la plus nette à la moins nette
function devinFailles(tache, historique, seuil = 0.05) {
  const tests = devinTestsDeLaTache(tache, historique).sort((a, b) => a.p - b.p);
  const retenues = [];
  for (let i = 0; i < tests.length; i++) {
    if (tests[i].p > seuil / (tests.length - i)) break;
    retenues.push(tests[i]);
  }
  return retenues;
}

// ===================== Remarques en direct (niveau 4) =====================
// Tous les dix coups à partir du vingtième, la machine regarde les trente derniers coups. Elle annonce la faille la plus
// nette (p < 1 % sur la fenêtre, effectif d'au moins 10) si elle n'est pas celle qu'elle vient d'annoncer ; si la
// faille annoncée n'apparaît plus du tout (p > 20 %), elle constate que le joueur l'a corrigée. Ces remarques ne sont
// pas des conclusions statistiques (fenêtre courte, tests répétés) : des constats chiffrés, vrais sur la fenêtre.
const DEVIN_FENETRE = 30;
function devinRemarque(partie, derniere) {
  const h = partie.historique;
  if (h.length < 20 || h.length % 10 !== 0) return null;
  const fenetre = h.slice(-DEVIN_FENETRE);
  // « fin » compare le dernier tiers au hasard : sur une fenêtre glissante, cela ne dirait rien de neuf
  const tests = devinTestsDeLaTache(partie.tache, fenetre).filter(t => t.id !== "fin");
  if (derniere) {
    const meme = tests.find(t => t.id === derniere.id);
    if (!meme || meme.p > 0.2) return { type: "corrigee", faille: derniere, actuelle: meme || null };
  }
  const nette = tests.filter(t => t.p < 0.01).sort((a, b) => a.p - b.p)[0];
  if (nette && (!derniere || nette.id !== derniere.id)) return { type: "faille", faille: nette };
  return null;
}
