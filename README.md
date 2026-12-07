# Esprit critique

Un site en français pour apprendre à repérer les **biais cognitifs** et les **sophismes**, et pour éprouver
son propre jugement dans des ateliers fondés sur des données réelles.

**Le site : https://esprit-critique.github.io/**

Il fonctionne sur ordinateur comme sur téléphone. Sur iPhone : Safari → Partager → « Sur l'écran d'accueil »
pour l'utiliser comme une application.

## Ce qu'on y trouve

- **90 fiches** : 51 biais cognitifs et 39 sophismes, avec définition, mécanisme, exemple, « ne pas confondre
  avec », parade et sources. 37 fiches sont illustrées ; 64 ont un cas célèbre sourcé (deux pour 13 d'entre elles,
  qui alternent d'un jour à l'autre), réunis avec leurs sources dans le guide (« Cas célèbres et leurs sources »).
- **Un quiz** à révision espacée : les notions ratées reviennent après 1, 3, 7, 14 puis 30 jours. On y indique sa
  certitude (les erreurs commises en étant sûr reviennent dès le lendemain) ; un mode « Notions proches » oppose
  chaque notion à sa voisine ; un mode « Réponse libre » demande de retrouver le nom de mémoire ; les révisions
  prévues s'exportent dans un agenda (fichier .ics). Après chaque réponse, « Trouver l'indice » demande de toucher le
  passage de la situation qui trahit la notion. Chaque fiche a quatre situations : les révisions utilisent en priorité
  les deux dernières, pour ne pas reconnaître un texte déjà lu.
- **Une recherche dans tout le site** (en haut de chaque page) : fiches, ateliers, expériences de pensée, guide, lexique, puis les faits sourcés ; accents et casse ignorés, « B 10 » ouvre une fiche, flèches et Entrée au clavier.
- **Planche de Galton** (en tête des thèmes de la page Ateliers) : vingt questions, une à la fois, tirées au hasard dans les jeux les plus rapides (une question peut être passée), puis un bilan avec un anneau par catégorie. Les réponses ne sont pas enregistrées. Un thème qui compte au moins trois jeux rapides se joue aussi seul en mélange (`#chiffres/melange/<thème>`).
- **La pièce du jour** (sur l'accueil) : un document fictif à expertiser, puis sa contre-expertise (voir plus bas).
  Le défi de dix questions reste accessible en « Défi libre ».
- **53 ateliers**, dont le Grand test. La page Ateliers les range en onze thèmes de deux à six ateliers, chacun sur sa page (`#ateliers/<thème>`, `THEMES_ATELIERS` dans `ateliers.js`) ; le profil les compte par domaine :
  - *le monde en chiffres* : état du monde, causes de décès, duels entre 155 pays (démographie, économie,
    géopolitique), cartes mentales, ordres de grandeur, chronologie ;
  - *mesurer sa confiance* : vrai ou faux avec degré de certitude, intervalles à 90 %, effet d'ancrage,
    et un carnet de prévisions personnelles (score de Brier, étalonnage, mémoire des prévisions) ; la foule intérieure
    (deux estimations valent mieux qu'une), « Comprenez-vous vraiment ? » (illusion de profondeur explicative),
    une décision guidée avec date de bilan, et un bilan avant et après en deux formes parallèles (non validées) ;
  - *percevoir* : illusions d'optique, hasard, corrélations, graphiques trompeurs ;
  - *raisonner* : test de réflexion cognitive, tâche de Wason, Monty Hall, problèmes classiques, tests de dépistage,
    logique contre croyance, le moniteur de vol (régression vers la moyenne), deux études de même méthode,
    un jeu à plusieurs sur un même téléphone, les avions de Wald (biais du survivant) et « Fabriquer un résultat »
    (une tisane sans effet, jusqu'à p < 0,05) ;
  - *débattre* : repérer les sophismes d'un débat (avec mesure des fausses alertes), réparer un argument,
    reformuler sans trahir, un débat minuté à deux sur un même téléphone, qui doit prouver, la pyramide du désaccord,
    démonter un argument (rôle de chaque phrase, puis arbre de l'argument), la lecture latérale (sites fictifs) et
    un bingo des sophismes à imprimer (`#bingo/<graine>` : la même grille pour tous les joueurs) ;
  - *se protéger en ligne* : vrai message ou hameçonnage (fausses alertes comprises, avec « Trouver l'indice »),
    et « Lequel résiste le plus longtemps ? » (mots de passe : l'entropie calculée, repère de la CNIL) ;
  - *philosopher* : expériences de pensée, citations vraies ou fausses, la cécité au choix (à ne faire qu'une fois).
- **S'entraîner** : chaque fiche de sophisme propose trois mini-exercices tirés des débats.
- **Un portrait** qui rassemble ce que vos réponses révèlent : étalonnage, ancrage, perception du hasard…
- **Relancer le hasard** : une fiche tirée au hasard ouvre un bandeau de tirage (touche R, carte précédente, périmètre) ;
  un mode « Cartes » recto verso ; un défi libre partageable (`#defi/<graine>`) ; l'illusion du jour sur l'accueil.
- **Des parcours** : seize chemins à travers les fiches et les ateliers (« Premiers pas », « Les chiffres qui trompent »…),
  avec un quiz ciblé ; rien n'est verrouillé.
- **Des images à partager** (une fiche, son grade), dessinées sur l'appareil ; l'aide des raccourcis clavier (touche `?`).
- **Synchronisation chiffrée** entre appareils, facultative et sans adresse électronique (Profil, Réglages ;
  serveur Cloudflare dans l'Union européenne, dossier `serveur/`).
- **Maîtrise, grades et points** : une maîtrise de 0 à 1 000, commune à tous les jeux (moyenne de six domaines, un jeu
  jamais joué comptant pour zéro), dix grades, des points de lucidité qui récompensent ce que le site enseigne (le barème
  du quiz paie l'étalonnage), un objectif du jour, des distinctions, un codex des 90 notions et une page Profil avec ses
  graphiques ; tout est expliqué dans le guide, et un mode sobre cache tout. Aucun classement, aucune notification.
- **Une progression** : les ateliers à questions ajustent leur difficulté (niveaux 1 à 3) à vos réponses ; on peut aussi
  choisir son niveau. Records par niveau, et tableau des niveaux dans le portrait.
  Au niveau 3 : classer quatre pays, villes ou événements (score par paires), deux fourchettes à 50 et 90 %
  avec un score de fourchette, et des estimations par la méthode de Fermi.
  Au niveau 3 encore : corrélations avec valeurs extrêmes, hasard plus difficile à repérer, nuages de points denses,
  graphiques à deux pièges, règle cachée plus fine avec 8 essais, deux tests de dépistage successifs, débats où
  certaines répliques contiennent deux sophismes, et prémisse cachée à trouver avant de réparer un argument.
- **Pour aller plus loin**, après le bilan : Monty Hall avec un présentateur distrait, variantes du paradoxe des
  anniversaires, problème THOG. **Modes chrono** (60 secondes) pour le quiz et le débat truqué ; cartes contrainte
  pour le débat à deux.
- **Un guide** : méthode pour examiner une affirmation, débattre honnêtement, outils philosophiques, lexique.
- **Un journal des repérages** : « Je l'ai repéré » sur chaque fiche, avec une note facultative ; le portrait en fait le bilan.
- **Thème clair ou sombre** au choix (en bas de page), et **lecture hors ligne** une fois le site visité (service worker).
- **Sauvegardes automatiques** dans le navigateur : une copie de la progression par jour et une avant chaque import ou
  restauration (quatre au plus), restaurables depuis « Vos données » ; et l'export dans un fichier.
- **Pages légales** : mentions légales, politique de confidentialité, conditions d'utilisation, page 404 ; `robots.txt`
  et `sitemap.xml` pour les moteurs de recherche ; aperçu de partage (`apercu.png`, 1 200 × 630).

## Principes

Charte graphique (polices, couleurs, motif, corrections, numérotation des fiches) : [DESIGN.md](DESIGN.md).

- **Sources vérifiées** : chaque chiffre est accompagné de sa source ; les résultats discutés ou non répliqués
  sont signalés comme tels.
- **Sans compte par défaut** : la progression est enregistrée dans le navigateur du visiteur, qui peut l'exporter dans
  un fichier. Synchronisation entre appareils facultative, chiffrée sur l'appareil avant tout envoi (`serveur/`,
  `SECURITE.md`) : personne d'autre que le visiteur ne peut lire sa copie en ligne.
- **Aucune dépendance** : du HTML, du CSS et du JavaScript simples, sans bibliothèque ni étape de compilation.
- **Sécurité** (détail et modèle de menace : [SECURITE.md](SECURITE.md)) : politique de sécurité du contenu (CSP)
  stricte, le site ne charge que ses propres fichiers ; aucun texte n'est inséré comme HTML, et Trusted Types le fait
  refuser par le navigateur ; une sauvegarde importée est validée en profondeur, élément par élément ; le serveur local
  n'écoute que l'ordinateur lui-même, sans liste des dossiers ; les actions de publication sont désignées par
  l'empreinte de leur commit, et rien n'est publié si les contrôles échouent. Signaler une faille : [SECURITY.md](SECURITY.md).

## Utiliser le site sur son ordinateur

```
python3 app.py
```

puis ouvrir http://localhost:8000. Le serveur n'accepte que les connexions de l'ordinateur lui-même ;
`python3 app.py --wifi` l'ouvre aux appareils du même réseau (un téléphone, par exemple), à éviter sur un Wi-Fi public.

## Organisation des fichiers

| Fichier | Contenu |
|---|---|
| `static/index.html`, `static/style.css` | page et apparence |
| `static/donnees.js` | les 90 fiches |
| `static/schemas.js` | illustrations des fiches (SVG) |
| `static/app.js` | navigation, accueil, fiches, quiz, révisions |
| `static/ateliers.js` | page des ateliers, portrait, outils communs |
| `static/niveaux.js` | progression : niveaux, ajustement automatique, records par niveau |
| `static/chiffres.js`, `static/perception.js`, `static/experiences.js` | les ateliers |
| `static/raisonner.js` | logique contre croyance, moniteur de vol, deux études, résoudre à plusieurs, carnet de prévisions |
| `static/debattre.js` | section « Débattre » : débats, réparations, reformulations (contenus fictifs) |
| `static/melange.js` | « Question au hasard » : tire une question d'un jeu rapide (liste `MELANGE_JEUX`) |
| `static/recherche.js` | recherche dans tout le site, dans l'en-tête |
| `static/pratiques.js` | ateliers du lot 5 : Wald, fabriquer un résultat, foule intérieure, cécité au choix, bingo, qui doit prouver, pyramide, décision guidée, comprenez-vous, démonter, lecture latérale, bilan avant et après |
| `static/indices.js` | « Trouver l'indice » : le passage révélateur de chacune des 180 situations |
| `static/langue.js`, `static/en/` | version anglaise : voir « Version anglaise » ci-dessous |
| `static/sw.js` | mode hors ligne ; à chaque nouveau fichier, l'ajouter à la liste et changer le numéro de version |
| `static/mentions-legales.html`, `confidentialite.html`, `cgu.html`, `404.html` | pages fixes, générées par `tests/pages/generer_pages.py` (ne pas les modifier à la main) |
| `static/robots.txt`, `static/sitemap.xml`, `static/apercu.png` | référencement et aperçu de partage (`tests/pages/generer_apercu.sh` régénère l'image à partir de `tests/pages/apercu.html`) |
| `static/polices/` | Newsreader, caractère de titre (licence SIL OFL, `OFL.txt`) |
| `static/jeux-donnees.js`, `static/pays.js` | contenus et données des ateliers |
| `app.py` | petit serveur local (Python, sans dépendance) |

La publication sur GitHub Pages est automatique : voir `.github/workflows/publier.yml`.

## Version anglaise

Le site est écrit en français ; `static/en/index.html` en est la version anglaise (`/en/`). Le français ne change pas :
le choix se fait par un lien dans le pied de page (mémorisé), et la page française redirige vers `/en/` si l'anglais a été choisi.

- **Même code, autre langue** : `en/index.html` charge les mêmes scripts que `index.html` (par `../`), précédés de `langue.js`
  et des dictionnaires `en/dico-*.js`. La langue est celle de la page (`<html lang>`).
- **Dictionnaires** : français à gauche, anglais à droite, une paire par ligne. Tout texte affiché dont le français figure dans
  un dictionnaire est remplacé par son anglais au moment de l'affichage (texte des nœuds, `aria-label`, `title`, `placeholder`,
  `alt`). Un texte sans traduction reste en français.
- **Phrases construites par le code** : elles s'écrivent `T("texte avec {0}", valeur)` (identique en français), pour que la
  traduction puisse réordonner la phrase. `pluriel()`, `PC` (« % »), `LOCALE` et `URL_SITE` suivent la langue.
- **Fiches, indices, pays** : `en/fiches.js` et `en/pays.js` remplacent les données structurées (noms, définitions, exemples,
  passages révélateurs : chaque passage doit rester une sous-chaîne exacte de la situation).
- **Pages fixes** : `en/legal-notice.html`, `privacy.html`, `terms.html`, générées par `tests/pages/generer_pages.py` comme les pages françaises.

Outils (dans `tests/en/`) :

| Fichier | Rôle |
|---|---|
| `extraire.py` | liste les textes français d'un script (`extraire.py app.js`), ceux qu'il faut écrire en `T()` (`--assembles`) et ceux qui n'ont pas de traduction (`--manquants`) |
| `ajouter.py` | ajoute des traductions (`{identifiant: anglais}`) à `static/en/dico-<script>.js` |
| `controle.py` | contrôle d'ensemble : dictionnaires chargés, liste du service worker (`--sw` l'affiche), doublons, textes sans traduction |

Quand on ajoute un texte au site : l'écrire en français comme d'habitude, puis `python3 tests/en/extraire.py --manquants`
indique ce qu'il reste à traduire. Style de la traduction : équivalent de ton et de registre, pas mot à mot ; guillemets
anglais “ ”, apostrophe ’, titres en minuscules (sauf noms propres), nombres à l'anglaise (1,200.5), dates en-GB.

## Tests

Les bancs d'essai tournent sous macOS comme sous Linux, avec Chrome (variable `CHROME`, sinon cherché par
`tests/navigateur.py`), Python 3 et Node.js. Ils tournent aussi dans l'intégration continue
(`.github/workflows/verifier.yml`) à chaque pull request et avant chaque publication : un site dont les contrôles
échouent n'est pas publié.

```
npm ci                                 # Playwright, outil de test seulement (rien n'est publié hors de static/)
tests/lancer.sh                        # tous les bancs, à 390 et 1 280 px, en clair et en sombre (≈ 1 h)
tests/lancer.sh affichage              # un seul banc : affichage, ateliers, test, niveaux, items, csp,
                                       # grand, hors-ligne, calculs, familles, banques, recherche ou aleatoire
CONFIGS="390 clair" tests/lancer.sh    # une seule configuration
```

`tests/lancer.sh` sort en erreur si un banc échoue (`tests/verdict.py` lit la ligne « RÉSUMÉ » de chaque rapport).
Les bancs `calculs`, `familles`, `banques`, `recherche` et `aleatoire` ne dépendent ni de la taille ni du thème : ils ne tournent
que dans la première configuration.

| Fichier | Rôle |
|---|---|
| `tests/recherche-melange.js` | banc `recherche` : recherche, thèmes des ateliers et Planche de Galton, par Playwright avec le Chrome du système |
| `tests/_test.html` | fiches, quiz, révisions, navigation, clavier, reprise des anciennes données |
| `tests/_ateliers.html` | joue chaque atelier jusqu'au bilan ; contrôle l'affichage à chaque étape |
| `tests/_niveaux.html` | moteur de progression : joueurs simulés, records par niveau, migration |
| `tests/niveaux.html` | nombre d'items par niveau, en rouge quand il en manque (`tests/lancer.sh items`) |
| `tests/_affichage.html` | contrôle l'affichage de chaque page et de toutes les variantes des dessins générés |
| `tests/controle-affichage.js` | détection des textes coupés ou superposés, des débordements, du défilement horizontal, des boutons et champs sans nom accessible, des identifiants en double |
| `tests/safari.sh` | les mêmes bancs dans Safari, en temps réel (lecture du rapport par AppleScript) : `tests/safari.sh test` |
| `tests/pages/optimiser_png.py` | recompression des PNG en Python pur, sans perte (option `--palette` : 256 couleurs) |
| `tests/csp.py` | ouvre la vraie page, hors cadre, sur 18 adresses : aucun blocage de la CSP ni erreur JavaScript (les autres bancs utilisent une copie sans CSP, `_site.html`, car ils lisent l'état du site avec `eval`) |
| `tests/capturer.py`, `tests/_visu.html` | captures d'écran de scénarios : `python3 tests/capturer.py 390,844 sombre accueil` |
| `tests/pays/` | `telecharger.sh` puis `generer_pays.py` : régénère `static/pays.js` (Banque mondiale, HCR) |
| `tests/hors_ligne.py`, `tests/_hors-ligne.html` | service worker : installe le cache, coupe le serveur, recharge chaque fichier depuis le cache |
| `tests/_aleatoire.html` | banc `aleatoire` : validation profonde des sauvegardes, 1 000 sauvegardes déformées puis 1 000 adresses aléatoires ; le site doit démarrer sans erreur |
| `tests/securite.py` | contrôle statique de sécurité (voir `SECURITE.md`), lancé avant les bancs |
| `tests/navigateur.py`, `tests/verdict.py` | chemin de Chrome ; verdict d'un rapport (sans argument : contrôle du script) |
| `tests/noms_globaux.py` | noms globaux déclarés deux fois entre les scripts du site (lancé avant tous les bancs) |
| `tests/_grand-test.html` | Grand test : drapeaux, stockage, migration, parcours simulés, reprise, graphiques à 0/1/3/20 tests, rappels |
| `tests/grand_test_*.py` | Grand test hors navigateur (Node.js) : calculs contre un oracle Python, familles d'items, banques |
| `tests/piece_moteur.py`, `tests/_piece.html` | pièce du jour : moteur hors navigateur (non-ambiguïté, variété, oracle, notation) ; interface, enregistrement et accueil sur la copie d'essai |

Les rapports et les captures vont dans `tests/rapports/`, qui n'est pas versionné.

À relire : `tests/indices-a-relire.md`, `tests/situations-sup-a-relire.md`, `tests/sources-completees.md`,
`tests/niveaux-a-relire.md`, `tests/paires-douteuses.md` et `tests/a-verifier.md`.

## Le Grand test

Un instrument pédagogique d'évaluation de pratiques de raisonnement, **pas un diagnostic d'intelligence** : cinq axes
séparés (réflexion et logique, probabilités, preuves, discernement, étalonnage) et un indicateur d'impartialité
exploratoire, chacun avec sa plage d'incertitude, **sans score global ni classement**. Deux parcours : express
(12 à 15 minutes) et complet (environ 45 à 60 minutes, en une ou plusieurs fois, reprise automatique). Tout reste
dans le navigateur, sous la seule clé `grandTest`, exportée et importée avec le reste de la progression.

**Publié le 1er novembre 2026**, après une relecture d'ensemble déclarée par le propriétaire du site
(`RELECTURE_GT` dans `static/grand-test-donnees.js`, détail dans `tests/grand-test-a-relire.md`) :
`GRAND_TEST_VISIBLE = true` et `PERSONNAGES_VISIBLES = true`. Les sources des 140 vrai-faux et des cartes, jamais
ouvertes ou marquées « à vérifier », ont été contre-vérifiées le 7 décembre 2026 (`tests/propositions-gt-sources-*.md`) :
source affichée remplacée par une source lue, explications corrigées là où un fait n'était pas étayé.

| Fichier | Contenu |
|---|---|
| `static/grand-test-donnees.js` | familles d'items, vrai-faux, expositions, grandeurs, angle mort, société, mémoire, cartes, entités, niveaux |
| `static/grand-test.js` | drapeaux, stockage et migration, calculs, générateurs, tirage, scores (fonctions pures) |
| `static/grand-test-interface.js` | page, parcours, corrections, résultats, graphiques, rappels |
| `tests/grand-test-plan.md`, `tests/grand-test-journal.md` | plan, décisions et journal d'exécution |

Pour l'essayer sur son ordinateur : `tests/lancer.sh grand` fabrique une copie d'essai (`static/_site-grand.html`,
drapeaux à true) le temps du banc ; on peut aussi le faire à la main, sans jamais modifier `grand-test.js`.

## La pièce du jour

Chaque jour, un document fictif (brève, publicité, sondage, publication, communiqué d'étude, bulletin municipal), le
même pour tous à un niveau donné, à expertiser : repérer ce qui trompe, nommer le procédé, chiffrer, conclure ; puis la
contre-expertise, calculée à partir de la vérité cachée de la pièce, et la pièce rectifiée. Elle a remplacé la carte
« Défi du jour » de l'accueil (le défi reste en « Défi libre »).

**Publiée le 1er décembre 2026** (`PIECE_VISIBLE = true` dans `static/piece.js`), niveaux 1 à 4, après relecture des
textes déclarée par le propriétaire (`RELECTURE_PIECE` dans `static/piece-donnees.js`). Reste à faire : le niveau 5
(dossier de deux feuilles). Brief, plan et journal : `tests/piece-brief.md`, `tests/piece-plan.md`,
`tests/piece-journal.md`.

| Fichier | Contenu |
|---|---|
| `static/piece-donnees.js` | mondes, formats, procédés, leurres, niveaux |
| `static/piece.js` | drapeau, graines, rotation, génération, notation (fonctions pures) |
| `static/piece-interface.js` | rendu des formats, jeu, contre-expertise, carte de l'accueil, atelier, archives |

## Licences

Code sous licence [MIT](LICENSE) ; textes sous licence [CC BY 4.0](LICENCE-CONTENU.md). Les données
d'organismes tiers restent soumises à leurs propres conditions, détaillées dans [LICENCE-CONTENU.md](LICENCE-CONTENU.md).
