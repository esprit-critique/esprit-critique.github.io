// coherence.mjs : relit le site tel qu'il se charge dans Chrome et signale ce qui ne concorde plus d'un endroit à
// l'autre (structure, vocabulaire). Né d'un audit de décembre 2026 : le regroupement en onze thèmes avait laissé le
// profil, la Planche de Galton et le guide sur les anciennes sections.
//   node tests/coherence.mjs            (sert static/ sur le port 8124, Chrome de tests/navigateur.py)
// Sortie : une ligne par écart, puis « RÉSUMÉ : n écart(s) » ; code 1 s'il y en a.
import { chromium } from "playwright";
import { execFileSync, spawn } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ICI = dirname(fileURLToPath(import.meta.url)), STATIC = join(ICI, "..", "static"), PORT = 8124;
const CHROME = process.env.CHROME || execFileSync("python3", [join(ICI, "navigateur.py")]).toString().trim();
const ecarts = [];
const ecart = (quoi, detail) => ecarts.push(`${quoi} : ${detail}`);

// Anciens noms de catégories : ni libellé affiché, ni texte d'interface. Les noms propres qui les contiennent (un
// parcours, une étape du Grand test) sont permis par « sauf ».
const ANCIENS = [
  { re: /\bMesurer sa confiance\b|\bMeasuring your confidence\b/ },
  { re: /\bSe protéger en ligne\b|\bProtecting yourself online\b/ },
  { re: /^(Philosopher|Philosophising)$/ },
  { re: /^(Débattre|Debating|Debate)$/ },
  { re: /^(Mélanges|Mixes)$/ },
  { re: /\b(cette|une|la|chaque) section d'ateliers?\b|\bsection (de jeux|des ateliers)\b/i },
  { re: /\bAucun jeu de cette section\b|\bin this section played\b/ }
];

const serveur = spawn("python3", ["-m", "http.server", String(PORT)], { cwd: STATIC, stdio: "ignore" });
await new Promise(r => setTimeout(r, 1000));
const navigateur = await chromium.launch({ executablePath: CHROME });

try {
  for (const langue of ["", "en/"]) {
    const base = `http://localhost:${PORT}/${langue}`;
    const page = await navigateur.newPage({ viewport: { width: 390, height: 844 } });
    page.on("pageerror", e => ecart(`erreur JavaScript (${langue || "fr"})`, e.message));
    await page.goto(base);
    // Quelques résultats, pour que le profil montre ses graphiques et non ses états vides
    await page.evaluate(() => {
      const h = (n, r, sur) => ({ niveaux: { 1: { n, record: r, sur, historique: Array(n).fill(r) } } });
      localStorage.setItem("resultatsAteliers", JSON.stringify({ "vrai-faux": h(2, 8, 10), monde: h(2, 6, 10), "qui-prouve": h(2, 9, 10), crt: h(1, 5, 7) }));
    });
    await page.reload();
    await page.waitForFunction(() => typeof tousLesAteliers === "function" && typeof DOMAINES !== "undefined");

    // ---------- Structure : données chargées ----------
    const s = await page.evaluate(() => {
      const ateliers = tousLesAteliers().map(a => ({ id: a.atelier.id, titre: T(a.atelier.titre) }));
      return {
        ateliers, themes: THEMES_ATELIERS.map(t => ({ id: t.id, titre: T(t.titre), ateliers: t.ateliers })), horsTheme: ATELIERS_HORS_THEME,
        domaines: DOMAINES.map(([d, nom]) => [d, T(nom)]), maitrise: MAITRISE_JEUX,
        fiches: [...BIAIS, ...SOPHISMES].map(f => ({ id: f.id, nom: f.nom, autres: f.autresNoms || "", etym: f.etymologie || "" })),
        nFiches: BIAIS.length + SOPHISMES.length
      };
    });
    const ids = new Set(s.ateliers.map(a => a.id));
    const titreDe = Object.fromEntries(s.ateliers.map(a => [a.id, a.titre]));
    for (const a of s.ateliers) {
      const n = s.themes.filter(t => t.ateliers.includes(a.id)).length + (s.horsTheme.includes(a.id) ? 1 : 0);
      if (n !== 1) ecart("atelier et thèmes", `« ${a.titre} » (${a.id}) est dans ${n} thème(s)`);
      const m = s.maitrise[a.id];
      if (!m) ecart("atelier sans domaine de points", `« ${a.titre} » (${a.id}) manque à MAITRISE_JEUX`);
      else if (m[0] !== "melange" && !s.domaines.some(([d]) => d === m[0])) ecart("domaine inconnu", `${a.id} → ${m[0]}`);
    }
    for (const t of s.themes) for (const id of t.ateliers) if (!ids.has(id)) ecart("thème", `« ${t.titre} » cite un atelier inexistant : ${id}`);
    for (const id of Object.keys(s.maitrise)) if (!ids.has(id)) ecart("MAITRISE_JEUX", `atelier inexistant : ${id}`);
    // Un domaine de points porte le nom d'un thème : il doit alors en être le seul à le porter (pas deux sens pour un mot)
    const nomsThemes = new Set(s.themes.map(t => t.titre));
    for (const [d, nom] of s.domaines) if (nomsThemes.has(nom) && !s.themes.some(t => t.titre === nom && t.id.startsWith(d.slice(0, 4))))
      ecart("domaine et thème", `le domaine ${d} s'appelle « ${nom} », comme un thème qui ne lui correspond pas`);
    // Étymologie : le mot expliqué doit être affiché par la fiche (nom ou autres noms)
    const plat = x => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    for (const f of s.fiches) {
      const mot = f.etym.match(/^([^:]+?)\s*:/);
      if (mot && !plat(f.nom + " " + f.autres).includes(plat(mot[1]).replace(/s$/, ""))) ecart("étymologie", `${f.id} explique « ${mot[1]} », que la fiche n'affiche pas`);
    }

    // ---------- Vues : texte réellement affiché ----------
    const vues = ["", "#ateliers", ...s.themes.map(t => "#ateliers/" + t.id), "#guide", "#parcours", "#quiz",
      ...["ensemble", "jeux", "notions", "distinctions", "parcours", "procedes", "reglages"].map(o => "#profil/" + o)];
    for (const vue of vues) {
      await page.goto(base + vue);
      await page.waitForTimeout(400);
      const { textes, liens } = await page.evaluate(() => {
        const visibles = [...document.querySelectorAll("main, #principal, body")].slice(-1)[0];
        const textes = [];
        const w = document.createTreeWalker(visibles, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) { const n = w.currentNode, el = n.parentElement; if (el && el.offsetParent !== null && n.textContent.trim()) textes.push(n.textContent.trim()); }
        const liens = [...document.querySelectorAll("a[href*='#tests/'], a[href*='#chiffres/']")].filter(a => a.offsetParent !== null)
          .map(a => [a.getAttribute("href").split("#")[1], a.textContent.trim()]);
        return { textes, liens };
      });
      for (const t of textes) for (const { re } of ANCIENS) if (re.test(t)) ecart(`ancien vocabulaire (${langue || "fr"}${vue || "#accueil"})`, `« ${t.slice(0, 90)} »`);
      for (const [cible, texte] of liens) {
        const id = cible.split("/")[1];
        if (!ids.has(id)) { ecart(`lien mort (${vue})`, `${cible} « ${texte} »`); continue; }
        const lu = texte.replace(/^(Atelier|Workshop)\s*:\s*/i, "");
        if (/^(Atelier|Workshop)\s*:/i.test(texte) && plat(lu).replace(/[ ?]+$/, "") !== plat(titreDe[id]).replace(/[ ?]+$/, ""))
          ecart(`libellé de lien (${vue})`, `« ${texte} » mène à « ${titreDe[id]} »`);
      }
    }

    // ---------- Nombres écrits en dur dans les pages fixes ----------
    if (!langue) {
      const fichiers = ["index.html", "404.html", "en/index.html", "../README.md"];
      for (const f of fichiers) {
        const t = readFileSync(join(STATIC, f), "utf8");
        for (const m of t.matchAll(/(\d+) (ateliers|workshops)/g)) if (Number(m[1]) !== s.ateliers.length) ecart("nombre d'ateliers", `${f} dit ${m[1]}, le site en compte ${s.ateliers.length}`);
        for (const m of t.matchAll(/(\d+) (fiches|entries)(?! sont illustrées| are illustrated)/g)) if (Number(m[1]) !== s.nFiches) ecart("nombre de fiches", `${f} dit ${m[1]}, le site en compte ${s.nFiches}`);
      }
    }
    await page.close();
  }

  // ---------- Vocabulaire dans le code : textes d'interface hors des vues visitées ----------
  for (const f of readdirSync(STATIC).filter(f => f.endsWith(".js"))) {
    readFileSync(join(STATIC, f), "utf8").split("\n").forEach((ligne, i) => {
      if (/^\s*\/\//.test(ligne) || /SECTIONS_ATELIERS|^\s*\{ id: "\w+", titre: "[^"]*", intro:/.test(ligne)) return;   // définitions des anciennes sections, gardées
      for (const m of ligne.matchAll(/"([^"\\]*(?:\\.[^"\\]*)*)"/g))
        for (const { re } of ANCIENS.slice(0, 2).concat(ANCIENS.slice(5))) if (re.test(m[1])) ecart(`ancien vocabulaire (${f}:${i + 1})`, `« ${m[1].slice(0, 90)} »`);
    });
  }
} finally {
  await navigateur.close();
  serveur.kill();
}

const uniques = [...new Set(ecarts)];
uniques.forEach(e => console.log("- " + e));
console.log(`RÉSUMÉ : ${uniques.length} écart(s)`);
process.exit(uniques.length ? 1 : 0);
