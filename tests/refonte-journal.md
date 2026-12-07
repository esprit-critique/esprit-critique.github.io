# Refonte « Esprit critique, version 2 » : journal

Pour reprendre dans une nouvelle session : lire `CLAUDE.md`, ce journal (section « État » d'abord), puis le lot en
cours dans `tests/refonte-plan.md` et `tests/refonte-brief.md`.

## État

| Lot | Branche | Pull request | État |
|---|---|---|---|
| 0 — Filet de sécurité | `refonte/lot-0` | #6 | fusionné |
| 1 — Protéger le site | `refonte/lot-1` | #7 | fusionné (alerte CodeQL « certitudes » classée faux positif par le propriétaire) |
| 2 — Identité visuelle | `refonte/lot-2` | #8 | fusionné (captures : branche `captures`, dossier `lot-2`) |
| 3 — Relancer le hasard | `refonte/lot-3` | #9 | fusionné (captures : branche `captures`, dossier `lot-3`) |
| Planche de Galton (demande du propriétaire) | `galton-20` | #10 | fusionné : 20 questions, jauge qui suit la partie |
| 4 — Maîtrise, grades, points | `refonte/lot-4` | #11 | fusionné (captures : branche `captures`, dossier `lot-4`) |
| 5 — Parcours | `refonte/lot-5` | #12 | fusionné |
| 6 — Synchronisation chiffrée | `refonte/lot-6` | #13 | fusionné, drapeau vide ; mise en service : étape manuelle du propriétaire (serveur/README.md) |
| 7 — Cybersécurité | `refonte/lot-7` | #14 | fusionné |
| 8 — Finitions (1re partie) | `refonte/lot-8` | #15 | fusionné |
| 8 — Finitions (fin) | `refonte/lot-8b` | #16 | fusionné : la refonte est terminée, voir « Bilan » |

## Écarts entre le brief et le code

- `svg()` est défini dans `ateliers.js`, pas dans `app.js` (chargé avant `app.js` : utilisable au chargement par les
  scripts qui suivent `ateliers.js`).
- `recherche.js` est chargé après `app.js` (le brief dit `app.js` « presque en dernier » : exact).
- Le brief cite 8 fichiers liés au chemin macOS de Chrome ; `tests/pages/recadrer.py` employait en plus `sips`
  (macOS) pour lire la largeur d'une image : remplacé par la lecture de l'en-tête PNG.
- `main` n'était pas au vert au commit `cb90ed8` : les bancs `test`, `grand` et `hors-ligne` échouaient tous les trois
  sur `JSON.parse` de la liste `FICHIERS` de `sw.js`, où un commentaire avait été ajouté le 6 novembre (c991b73).
  Corrigé au lot 0 (commentaire sorti du tableau). Le `main` local était en retard d'un commit sur GitHub : `8a86cf0`
  (commit de référence du brief) contenait déjà e70eacc, qui corrigeait autrement la lecture dans les bancs et le
  compte des ateliers (49). La fusion du lot 0 réunit les deux ; les mesures « avant » ci-dessous sont à `cb90ed8`.
- Lot 1 : le brief prescrit `trusted-types 'none'`. Or `navigator.serviceWorker.register()` est un point d'injection
  « TrustedScriptURL » : avec `'none'`, le service worker ne s'enregistrait plus (mode hors ligne cassé), et le banc
  `csp` ne le voyait pas (message « This document requires 'TrustedScriptURL' assignment » non reconnu). Choix :
  `trusted-types esprit-critique`, une seule règle, qui n'accepte que l'adresse du service worker ; le banc `csp`
  reconnaît désormais ces messages ; le banc Playwright vérifie l'enregistrement du service worker sur la vraie page.
- Lot 1 : `PICTOS` et `TRAITS_ENTITE` ne sont pas réécrits en listes d'objets : les chaînes SVG (fixes, internes) sont
  gardées et lues par `dessinerSvg()`, qui recrée chaque élément par `svg()`. Même résultat (aucun HTML inséré), diff
  bien plus court, dessins toujours lisibles. Contrôle : arbre SVG identique à l'ancienne insertion pour les 35 dessins
  (banc `test`), plus strict qu'une comparaison de captures.
- Lot 1, défaut ancien trouvé par le nouveau test : si `pays.js` manque, `chiffres.js` plante au milieu de la
  déclaration de `JEUX`, et `typeof JEUX` lève alors une erreur (zone morte temporelle) : `verifierChargement()`
  plantait elle-même et le message « Chargement incomplet » n'apparaissait jamais. Chaque `typeof` est maintenant protégé.
- Lot 1 : la page 404 générée annonçait « 48 ateliers » (le générateur avait 48 en dur, la page avait été corrigée à la
  main à 49) : générateur corrigé.
- Lot 1 : deux ateliers (`demonter`, `laterale`) écrivent `null` dans `vus` (identifiant absent) ; le schéma de `vus`
  admet donc toute valeur simple, pour ne rien perdre.

## Décisions et hypothèses

### Lot 0

- Chemin de Chrome : un seul module, `tests/navigateur.py` (variable `CHROME`, sinon `google-chrome`,
  `google-chrome-stable`, `chromium`, `chromium-browser`, sinon le chemin macOS). Les scripts shell l'appellent.
- Moteur JavaScript hors navigateur : `node`, avec `vm.runInThisContext` pour garder la sémantique d'osascript
  (la valeur de la dernière expression du pilote est le résultat). Mêmes résultats que sous osascript
  (calculs 44/44, familles 93/93, banques 45/45 ; `grand_test_relire.py` réécrit `grand-test-a-relire.md` à
  l'identique).
- `tests/lancer.sh` : syntaxe par `node --check` (y compris `static/en/*.js`, absents du contrôle précédent) ; boucle
  sans sous-shell pour garder la liste des échecs ; code de sortie 1 si un rapport échoue (`tests/verdict.py`, qui
  se contrôle lui-même sans argument).
- Bancs indépendants de la taille et du thème (`calculs`, `familles`, `banques`, `recherche`) : une seule fois, dans la
  première configuration (auparavant quatre fois ; `familles` dure ≈ 4 min 30 sous Node).
- Playwright : dépendance de développement figée en 1.64.1 (publiée le 14 octobre 2026 ; 1.65.0, du 5 novembre,
  jugée trop récente). Il lance le Chrome du système (`executablePath` = `CHROME`) : aucun navigateur à télécharger,
  ni en local ni dans l'intégration continue.
- Intégration continue : trois tâches (syntaxe et contrôles rapides ; bancs hors configuration ; bancs dans Chrome,
  une tâche par configuration en parallèle). Node, Python et Chrome préinstallés sur `ubuntu-latest` : pas
  d'action `setup-*`. Rapports joints en cas d'échec (`actions/upload-artifact` v7.0.2).
- `publier.yml` : permissions au niveau de la tâche (`pages: write`, `id-token: write` seulement pour la publication),
  `needs: verifier`.
- Le brief est copié dans `tests/refonte-brief.md` pour qu'une nouvelle session le retrouve.

### Lot 1

- Validation profonde dans un nouveau fichier, `static/sauvegarde.js` (chargé avant `app.js`) : `SCHEMAS_SAUVEGARDE`,
  une petite grammaire (entier, jour, nombre, texte, paire, fiche, liste, dico, objet à champs nommés avec champs
  obligatoires `"!"`). Les champs non décrits sont gardés comme valeurs « libres » bornées : écarter un champ inconnu
  ferait perdre des données légitimes. La forme de premier niveau (`FORMES_SAUVEGARDE`, `formeValide`) reste exigée.
- Champs obligatoires trouvés par le banc à données aléatoires (plantages du portrait) : `montyHall` exige ses
  tableaux à 3 et 10 portes, chacun avec `garder` et `changer` ; un niveau de `resultatsAteliers` exige `historique`.
- Bancs : `_aleatoire.html` (nouveau, une fois, hors configuration : 1 000 sauvegardes, 1 000 adresses, graine fixe) ;
  `_test` et `_ateliers` vérifient que la progression réellement écrite par le site passe la validation sans perte ;
  le banc Playwright vérifie Trusted Types, le référent, le service worker et « Recharger » sur la vraie page.
- `ecrire()` : un échec (stockage plein ou bloqué) est annoncé une fois par visite (`annoncer()`, différé car défini
  plus bas dans `app.js`).
- `tests/securite.py` : éprouvé sur un fichier piégé (14 problèmes relevés sur 14) et sur une CSP faussée.
- `security.txt` expire le 1er novembre 2027 ; le contrôle échoue à partir du 2 octobre 2027.
- CodeQL v4.39.3, Dependabot (actions chaque semaine, npm chaque mois).

### Lot 2

Fait (branche `refonte/lot-2`, PR #8) :
- `DESIGN.md` version 2 ; jetons (`--rayon-bouton` 10 px, `--rayon-carte` 12 px, le bas de la fourchette du brief,
  car le propriétaire avait demandé fin octobre « pas de coins très arrondis » ; `--ombre-1/2`, `--carte-haute`,
  durées, `--courbe`, largeurs) ; cartes à jouer ; titres 40 à 56 px ; grands nombres 64 à 80 px.
- Filet du spectre (app.js, `dessinerSpectre`) ; en-tête sur une ligne dès 1 040 px ; page de 1 120 px.
- Accueil : ouverture (date, série, action principale ; nouveau visiteur : emblème et un seul bouton), « Le programme
  du jour » (trois cases fait / à faire), deux colonnes dès 1 040 px. Écart : l'illusion du jour est en tête de la colonne
  latérale ; sur téléphone elle vient donc après les cartes du jour (le brief la place juste après le programme).
- L'illusion du jour (`static/illusions.js`, `dico-illusions.js`) : 9 illusions, sources vérifiées le 11 novembre
  (Gregory et Heard 1979 sur richardgregory.org ; Kanizsa 1955, Rivista di Psicologia 49:7-30 ; Zöllner 1860,
  Annalen der Physik, DOI 10.1002/andp.18601860712 ; Hering 1861, Beiträge zur Physiologie ; Jastrow 1892, American
  Journal of Psychology 4(3) — et non 1889, date de Müller-Lyer ; Chevreul 1839, Pitois-Levrault). Ponzo écarté
  (`tests/a-verifier.md`). Scénario de capture `illusions` dans `_visu.html`.
- Fiche : indice en coin, rail collant (sommaire, carte suivante, carte au hasard) dès 1 040 px, barre d'actions
  collante sous 760 px.
- Transitions de vue (`transitionDeVue`, pas dans un cadre), `view-transition-name: titre-fiche` entre liste et fiche.
- Glyphes des 14 catégories (`GLYPHES_CATEGORIE`, champ `glyphe` ajouté aux catégories de `donnees.js`, car
  `en/fiches.js` remplace leur nom).
- Réglage « Animations » (clé `reglages`), `animer()`, `data-animations="reduites"` ; banc du mouvement dans `_test`.

Aussi : états vides dessinés (`dessinVide`), raccourcis du manifeste (`#hasard`, `#defi`), images d'aperçu (FR et EN,
`generer_apercu.sh` fait les deux), ateliers sur deux colonnes, suggestions de l'accueil sous les deux colonnes.
Captures des PR : branche orpheline `captures` (dossier par lot), liées depuis la PR, pour ne pas alourdir `main`.
Bancs rendus déterministes : la révélation est menée à sa fin (`finish()`) avant lecture ; la Planche de Galton du banc
Playwright joue jusqu'à dix questions comptées (échec intermittent ancien, dépendant du tirage).
Reporté aux lots 3 et 4 : bouton de profil et graphiques (lot 4), carte « Au hasard » de l'accueil (lot 3).

### Lot 3

- `static/tirage.js` : `sacDeTirage()` (tire par la fin ; au remélange, échange si le premier tiré est le dernier du
  cycle précédent) ; `TIRAGE` (session) ; un sac par contenu de périmètre (`cles.join()`), pour que le compte
  « 3 sur 51 » continue d'une carte à l'autre (défaut trouvé par le banc : le sac était recréé à chaque carte).
- Périmètres : toutes, même type, même catégorie, non acquises, à réviser ; « Privilégier les cartes jamais lues ».
  Écart : le brief dit « jamais ouvertes » ; le site ne retenait pas les fiches ouvertes. Nouvelle clé `fichesLues`
  (pied de fiche atteint, IntersectionObserver), dont le lot 4 a besoin (points, distinction « Cartographe ») ; le
  tirage privilégie les fiches jamais lues.
- Historique : premier tirage = nouvelle entrée (`location.hash`), suivants = `location.replace` ; vérifié par
  « retour » qui ramène à la liste (`history.length` est plafonné à 50 par Chrome, inutilisable dans le banc).
- Touches : R pour tout bouton `[data-tirer]`, espace pour `[data-retourner]` (app.js, gestionnaire global).
- Mode « Cartes » : `#cartes/<type>`, respecte les filtres de la liste, n'enregistre rien.
- Défi libre : `#defi/<graine>` (1 à 9 chiffres ; une graine invalide est remplacée), `questionsDuDefi(jour, graine)`,
  `questionDeDefi()` extraite du défi du jour. Le lot 4 y ajoutera les points (2 défis par jour).
- Planche de Galton : « Passer cette question » rétablit `vus` tel qu'avant le tirage, désactivé dès qu'on répond.
- Limite des bancs : l'observateur de visibilité, comme les transitions de vue, dépend du rendu, que le cadre sans
  fenêtre ne produit pas toujours ; le banc vérifie `noterFicheLue()` directement.

### Planche de Galton (hors lots, demandes du propriétaire du 11 novembre)

Partie de 12 puis 20 questions répondues (les passées ne comptent pas), bilan avec un anneau par catégorie jouée
(part de bonnes réponses, valeurs écrites ; un anneau par catégorie plutôt qu'un camembert, qui montrerait la
répartition des questions et non la réussite). La jauge de l'en-tête de question suivait le jeu (une question,
donc toujours vide) : `entete()` (ateliers.js) suit la partie quand `MELANGE.actif`.

### Lot 4

- `static/progression.js` (pur), `static/graphiques.js`, `static/profil.js` (interface). Noms globaux en double
  évités : `majMaitrise` (et non `majProgression`, déjà dans app.js), `afficherPageProfil` (`afficherProfil` existe
  dans le Grand test).
- Parts de hasard de `MAITRISE_JEUX` : déduites de la forme des questions de chaque jeu (commentaire par ligne), sans
  relecture jeu par jeu de chaque banque : à affiner si un jeu paraît trop sévère ou trop généreux.
- Grand test : axes A à D (proportion p) corrigés d'un hasard estimé à 1/4, pleine confiance à 10 items ; E (excès de
  confiance) : 30 points d'écart → 0 ; F exclu (exploratoire). A et C → raisonner, B → perception, D → débattre,
  E → confiance.
- Points : le quiz donne le total de la série (barème par réponse, `totalSerie`, jamais négatif) une fois, au bilan ;
  la réponse libre juste vaut 12 dans ce total. Une erreur qui place une notion nouvelle en boîte 1 n'est pas une
  « montée de boîte » (défaut trouvé à l'essai). Seuils vérifiés par le calcul (banc) : quiz 1/3 et 3/4, duels 60 % et 6/7.
- Distinctions : calculées à la volée (rétroactives) ; `distinctions.obtenues` sert seulement à annoncer les nouvelles ;
  drapeaux des secrètes dans `distinctions.drapeaux` ; compteurs « À l'heure » et « Leçon retenue » dans
  `lucidite.cumuls`. « Bingo » lit `bingo.ligne` : à vérifier quand l'atelier enregistrera une ligne complète (il ne le
  fait pas encore : distinction pour l'instant inaccessible).
- Série avec repos : un jour manqué est pardonné si aucun autre ne l'a été dans les sept jours suivants.
- Simulation (banc, joueurs à 45, 70 et 92 % ; quiz et jeux notés seulement) : moyen — Élève j1, Sceptique j4,
  Détective j7, Analyste j16, Stratège j35, Philosophe j107, 360 à six mois ; fort — Maître j92, 710 à six mois.
  Le joueur moyen plafonne à Philosophe et non à Virtuose (brief) ; seuils non modifiés : la simulation n'inclut pas
  les mesures particulières ni le Grand test, qui le feraient monter.
- Références de l'article sur la motivation vérifiées (DOI, revue, pages, résultats) : Sailer et Homner 2020
  (10.1007/s10648-019-09498-w), Deci, Koestner et Ryan 1999 (10.1037/0033-2909.125.6.627), Nunes et Drèze 2006
  (10.1086/500480), Kivetz, Urminsky et Zheng 2006 (JMR 43, 39-58).
- Reporté : onglet « Parcours » du profil (lot 5) ; carte à partager du grade (lot 8).

### Lot 5

- `static/parcours.js` : huit parcours (identifiants du brief, tous vérifiés), étapes ordonnées en alternant lecture
  et pratique, terminées par le quiz ciblé (Premiers pas : puis la première série). Titre, promesse, conclusion
  rédigés ; la conclusion renvoie vers « Je l'ai repéré ».
- Étapes : fiche lue (`fichesLues`), atelier = une partie enregistrée (le carnet et le débat à deux enregistrent une
  partie : aucun cas particulier nécessaire ; le bingo n'est dans aucun parcours), série = 10 notions rencontrées,
  quiz ciblé = 4/5 (`parcours.quiz[id]`). Le quiz ciblé n'écrit pas dans la mémoire du quiz (pas d'effet de bord).
- Accueil : nouveau visiteur → « Commencer : Premiers pas » ; parcours suivi → sa prochaine étape est l'action
  principale ; sinon « Suivre un parcours ». Profil : onglet « Parcours » avec les sceaux. Recherche : les parcours
  sont indexés.
- Points : 10 par étape faite et 50 par parcours terminé, une seule fois, crédités à la visite du parcours
  (une étape faite ailleurs est créditée à la visite suivante de sa page).
- `avancement` existait (Grand test) : `avancementParcours`.

### Lot 6

- `static/coffre.js` (drapeau `SYNCHRO_URL = ""`), `serveur/` (worker.js, schema.sql, wrangler.toml, README),
  `serveur/essai.mjs` (17 essais du Worker sur une base D1 simulée), `serveur/serveur-local.mjs`, `tests/synchro.js`
  (banc « synchro » : drapeau vide sur 18 adresses, deux navigateurs, fusion, contenu altéré d'un bit).
- Écart : les essais du serveur ne passent pas par `wrangler dev` (il faudrait installer Wrangler) mais appellent
  directement `traiter()` du Worker avec une base simulée qui ne comprend que ses requêtes ; même couverture (jeton
  absent ou faux, taille, conflit, origine étrangère, purge, plafond), sans dépendance.
- Horodatages : `ecrire()` appelle `noterModification()`, qui n'écrit la clé `horodatages` (hors CLES_SAUVEGARDE :
  métadonnée, non exportée) que si un compte est actif sur l'appareil.
- Table `REGLES_FUSION` (coffre.js) : union (acquis, activite, fichesLues, distinctions), entrée la plus jouée
  (memoire, resultatsAteliers avec record maximal), maximum (records, chrono), fusion à trois (confiance, fourchettes,
  certitudes, duels, lucidite : total, jours, cumuls), maitrise (union des jours, meilleure maximale) ; sinon la
  version la plus récente.
- Limitation de débit : syntaxe `[[ratelimits]]` vérifiée dans la documentation (période 10 ou 60 s).
  `wrangler d1 create … --jurisdiction=eu` vérifié (non modifiable ensuite).
- Textes « aucune donnée envoyée » : inchangés tant que le drapeau est vide ; proposition à relire dans
  `tests/a-verifier.md`. `sw.js` : son en-tête ne dit plus « aucune donnée envoyée » mais « seuls les fichiers du site
  sont mis en cache » (vrai dans les deux cas).
- Étape manuelle (brief §7, point 2) : compte Cloudflare, puis serveur/README.md.
- CodeQL : la règle js/clear-text-storage-of-sensitive-data est désactivée (`.github/codeql/codeql-config.yml`), à la
  demande du propriétaire : faux positif « certitudes » récurrent (il revenait à chaque déplacement de `ecrire()`).

### Lot 7

- `static/enligne.js` : section « Se protéger en ligne » (8e section ; 51 ateliers) ; « Vrai message ou hameçonnage ? »
  (15 messages fictifs, domaines en .example, d′, « Trouver l'indice » par boutons `.segment-indice`, ignorés du joueur
  générique) ; « Lequel résiste le plus longtemps ? » (9 paires ; hypothèse de calcul : 10¹⁰ essais/s, écrite ;
  CNIL vérifiée : délibération 2022-100 du 21 juillet 2022, 80 bits, 12/14 caractères, 7 mots).
- Parcours « Ne pas se faire avoir en ligne » (9 parcours) ; article « La sécurité de ce site » (`#guide/securite`).
- Unités courtes (`an`, `heure`, `seconde`) ajoutées au dictionnaire par `=texte` (l'extracteur ne les voit pas).
- Comptes en dur mis à jour : `_ateliers` (8 sections), `_grand-test` (51), `_test` (51 cartes), Playwright (8).
- Captures du lot 7 non publiées sur la branche `captures` (manque de temps) : à faire au lot 8.

### Lot 8

Fait (PR #15) : courbe de maîtrise, noms des grades au-dessus du tracé avec un liseré de la couleur du fond (signalé par
le propriétaire) ; aide des raccourcis (touche `?`, `<dialog>` natif) ; bouton « Installer l'application »
(`beforeinstallprompt`, réglages du profil) ; images à partager (canvas 1 080 × 1 350, fiche et grade ; partage natif
sinon téléchargement). Chromium sans fenêtre déclare savoir partager des fichiers : pour vérifier l'image, le banc
manuel remplace `navigator.canShare` (scratchpad, non versionné).

Fin (PR #16) : accueil du nouveau visiteur en trois écrans (l'illusion, l'objectif du jour, le premier pas), qu'on peut
passer, jamais bloquant (`profil.accueilFait`) ; captures des lots 7 et 8 ajoutées aux PR #14 et #15 ; README et
DESIGN.md à jour ; banc `progression` 63/63.

Mesures (Mac du propriétaire, serveur Python local, médiane de 5 chargements de l'accueil dans Chromium) :
- poids de `static/` : 3 217 282 octets au lot 0 → 3 509 461 (+9 %) ;
- chargement de l'accueil : 802 ms à `cb90ed8` → 1 204 ms. Le calcul de l'accueil coûte ≈ 11 ms (maîtrise 2 ms, codex
  6 ms, illusion 7 ms) : l'écart vient des 9 scripts ajoutés (29 au total, 1,78 Mo), servis un par un par le serveur
  Python de mesure. Non mesuré sur GitHub Pages (HTTP/2, cache, service worker). **Régression à traiter** si elle se
  confirme en ligne : regrouper les petits scripts de la refonte, ou charger graphiques/profil/coffre seulement à la
  demande.

## Mise en service de la synchronisation (11 novembre 2026)

Compte Cloudflare du propriétaire ; base D1 `esprit-critique-synchro` créée avec `--jurisdiction=eu`
(5178d7d8-15e4-465d-a837-013b0c5729a3), table créée, Worker déployé :
https://esprit-critique-synchro.esprit-critique-synchro.workers.dev (vérifié en ligne : 401 sans jeton, 403 pour une
autre origine, `no-store`, `nosniff`). `SYNCHRO_URL` et `connect-src` renseignés ; textes validés par le propriétaire :
confidentialité (section « Synchronisation »), conditions d'utilisation, mentions légales (Cloudflare, Inc., 101
Townsend Street, San Francisco, CA 94107, +1 888 993 5273 : adresse et téléphone des documents déposés à la SEC),
« Vos données », `noscript`, pied de page, Grand test, README, SECURITE.md.

## Bilan de la refonte (11 novembre 2026)

**Fait** : les neuf lots (0 à 8), chacun en pull request vérifiée par l'intégration continue et fusionnée ; plus les
demandes du propriétaire en cours de route (Planche de Galton : 20 questions, bilan en anneaux, jauge qui avance ;
courbe de maîtrise lisible).

**Écarté, et pourquoi** :
- `trusted-types 'none'` → une règle nommée `esprit-critique` (sinon le service worker ne s'enregistre plus).
- PICTOS et TRAITS_ENTITE non réécrits en listes d'objets : `dessinerSvg()` lit les chaînes fixes (même résultat).
- Ponzo absent de l'illusion du jour (source primaire incertaine).
- « Cartes jamais ouvertes » → « jamais lues » (`fichesLues`).
- Essais du serveur sans `wrangler dev` (base D1 simulée, sans dépendance).
- Règle CodeQL `js/clear-text-storage-of-sensitive-data` désactivée à la demande du propriétaire (faux positif récurrent).

**Reste** :
- ~~Mise en service de la synchronisation~~ : faite le 11 novembre (voir plus haut).
- Réglages GitHub du brief §7 (protection de `main` avec « Vérifier » obligatoire, etc.), à faire par le propriétaire.
- Temps de chargement de l'accueil (voir Lot 8) ; parts de hasard de `MAITRISE_JEUX` à affiner jeu par jeu ; la
  distinction « Bingo » attend que l'atelier enregistre une ligne complète.
- Contrôle avec un vrai lecteur d'écran (VoiceOver) des parcours principaux : non fait (les bancs vérifient noms
  accessibles, focus et contraste, pas l'écoute réelle) ; partage natif des images sur un vrai téléphone : non vérifié.

## Corrections de l'audit d'affichage (12 novembre 2026, branche `corrections-audit`)

Audit du site rendu (Chrome, 375 / 768 / 1 440 px) : 13 corrections, un commit chacune. Décisions et limites :

- Espacement (4) : règle commune en fin de `style.css` (12 px entre un contrôle et le bloc voisin) et nouveau type de
  défaut `controle-colle` dans `tests/controle-affichage.js` (échoue sous 8 px). Il ignore les barres collantes, les
  groupes de puces, les liens dans une phrase, le contenu d'un `details` replié et les éléments en cours d'animation.
- En-tête (5, 6) : onglets sans icône dès 1 040 px pour laisser 260 px à la recherche ; de 760 à 1 039 px, profil et
  langue dans le flux (plus de position absolue). Bouton de profil et ses dessins en `flex: none` : Safari les
  réduisait à presque rien.
- Cibles tactiles (10) : échelles à 7 et 9 points sur deux rangées sous 760 px (44 px de large par bouton).
- Service worker (11) : préchargement de la seule langue de la page qui l'installe (`clients.matchAll`), l'autre langue
  complétée à sa première navigation. Banc hors ligne adapté (cadre `en/`).
- Tailles de texte (13l) : 22 → 17 tailles ; l'objectif de dix demandait de toucher à la hiérarchie des titres.
- Échec aléatoire connu du banc `ateliers` (« énoncés visibles après Suivant ») : vu deux fois, non reproduit ensuite.

## Demandes du 13 novembre 2026 (branche `claude/dazzling-mccarthy-k55yr5`, pull request #24)

- Retour à la partie : une carte ouverte pendant un atelier propose « Revenir à la partie » ; la partie reste dans sa
  section masquée (`partieMiseDeCote`, `app.js`) et n'est plus relancée, tant qu'on ne va que sur des cartes.
- Message des graphiques : `messageGraphique()` (`graphiques.js`), une phrase calculée sur les données, avant chaque
  graphique de données. Non concernés : schémas des fiches, illusions, frise, planisphère, insignes, codex.
- Niveaux 4 et 5 (`NIVEAUX_MAX`, `niveaux.js`) : hasard, corrélation, graphiques trompeurs, CRT, problèmes classiques,
  dépistage, mots de passe, règle 2-4-6, pays, nord, chronologie, mortalité, grandeurs, hameçonnage. Contenu nouveau
  original (calculs vérifiés, messages fictifs) ou mécanique plus exigeante sur les données sourcées existantes
  (classements de 5 et 6 éléments) : aucun nouveau fait sourcé.
- Laissés à trois niveaux, et pourquoi : « Le monde en chiffres », « Vrai ou faux », « Citations » (nouveaux contenus
  à vérifier sur leur source primaire) ; « Fourchettes » ; les expériences de mesure (Wason, logique contre croyance,
  illusions, écrire le hasard, foule, comprendre, Wald), qu'une difficulté ajoutée fausserait ; les jeux de Débattre
  sans niveaux (pyramide, démonter, lecture latérale, qui doit prouver, reformuler).
- Lot suivant (même jour) : débat truqué, niveaux 4 (« Des panneaux solaires sur le gymnase », sophismes discrets) et 5
  (« Les téléphones au collège », nombre de sophismes non annoncé, une catégorie de plus que celles en jeu) ; réparer,
  niveaux 4 (reconnaître le sophisme, non annoncé, puis réparer) et 5 (le reconnaître, prémisse cachée, réparer).
  Banc `ateliers` : 12 débats attendus au lieu de 10.
- Contrôle qualité et précision des jeux (même jour). Recalculés et justes : problèmes classiques (maternités 55 et
  25 jours, taxis, Méré, Bertrand…), CRT, dépistage, syllogismes (16), Wason (5 versions et THOG), 97 affirmations de
  « Vrai ou faux », valeurs calculées des grandeurs ; faits cités à plusieurs endroits concordants. Corrigé : citation
  de Russell (théière), « presque toutes nos cellules » (Thésée), globules rouges 84 % et non 70 % (Sender et al. 2016),
  Paris arrondi à 2,1 millions (voir `a-verifier.md`), étude de Hall et al. (2012) sur des opinions morales et non
  politiques, périodes des chiffres de mortalité (2019 à 2025 ; 2020 à 2025 pour le schéma). Non vérifiable d'ici :
  les 60 questions du « Monde en chiffres » sur leurs sources primaires (sites externes bloqués dans la session).
- Débattre : précision relue ; « toi aussi » accepté sous le nom « attaque personnelle » (`FORMES_PARTICULIERES`) ;
  le retour explique ce qui sépare la bonne réponse de l'option proche.
- Bancs : l'illusion du jour peut n'avoir aucun leurre (Kanizsa, Jastrow) ; le banc `test` levait une exception ces
  jours-là, et s'arrêtait à 85 vérifications au lieu de 160. Échec aléatoire vu une fois : `recherche` (non reproduit
  en local en trois essais, passé ensuite en intégration continue).
- En local dans un conteneur Linux lancé en root, Chrome ne démarre qu'avec `--no-sandbox` : passer par un petit
  lanceur dans `CHROME` (les bancs ne sont pas modifiés).

## Retours du 15 novembre 2026 (branche `claude/pensive-goodall-m91c73`)

- « Bilan des syllogismes non affiché » : le bilan s'affichait (16 parties robot, 0 erreur), mais le commentaire sur
  votre propre raisonnement était inversé : « Vous avez su le rejeter… » apparaissait quand on l'avait accepté, et
  rien quand on l'avait bien rejeté. Corrigé ; nouveau cas « adopté une seconde fois ».
- Répétitions : 32 syllogismes au lieu de 16 (8 par case), une partie en tire 4 par case ; indices toujours de −4 à +4.
- Réparer l'argument : la réparation était la réécriture la plus longue 39 fois sur 40, et « la simple accusation »
  contenait presque toujours « sophisme ». Leurres réécrits (aussi longs et concrets que la réparation, accusation
  argumentée), réparations trop longues resserrées : plus longue 8 fois sur 40. Banc `ateliers` : au plus un tiers,
  et aucune réécriture avec « sophisme ».
- Pièges : aux niveaux 4 et 5, la consigne devient « Cet argument tient-il ? », l'étape « reconnaître » propose trois
  sophismes et « Aucun : l'argument tient », et une question sur cinq environ est un argument recevable qui ressemble à
  un sophisme (`PIEGES_REPARER`, 8 situations fictives sans chiffre à sourcer).
- Autres ateliers répétitifs (stock trop petit pour une partie) : « Qui doit prouver ? » passe de 10 à 20 situations,
  10 tirées par partie (les moins récemment vues d'abord) ; « Hameçonnage » passe de 23 à 33 messages (2 de plus par
  niveau, 6 à 7 par niveau pour 8 par partie) ; « Mots de passe » gagne 4 paires tirées au hasard aux niveaux 4 et 5,
  calculées exactement (écarts de 4,4 et 5,5 bits ; 1,3 et 1,6 bits). Niveaux 1 à 3 des mots de passe laissés à
  3 paires : leurs mots de passe « humains » reposent sur des estimations qu'il faudrait sourcer.

## Réponses qui se devinent sans réfléchir (15 novembre 2026, deuxième lot)

Audit de toutes les banques de questions à choix : position fixe de la bonne réponse, longueur, mots absolus ou
nuancés, répartition des réponses, contexte qui donne la réponse, mots du nom repris dans la situation.

- Position : options mélangées à l'affichage (`melangerOptions`, `ateliers.js`) pour Le monde en chiffres (bonne réponse en
  première place 8 fois sur 60 seulement), le défi du jour (tirage d'ordre séparé, les défis partagés gardent leurs questions),
  problèmes classiques à choix, avions de Wald et survivants, problèmes à plusieurs, graphiques trompeurs.
- Longueur (bonne réponse la plus longue) : Comprendre 5/5 → 0/5, survivants 4/4 → 1/4, Reformuler (« acier »)
  15/15 → 4/15, prémisses cachées 17/21 → 4/21, problèmes classiques 13/20 → 4/20, justifications des syllogismes
  3/6 → 1/6, graphiques trompeurs 5/9 → 0, grand test 67/143 → 15/143. Grand test : leurres des familles
  « hypothèse » et « information utile » réécrits en propositions plausibles (c'étaient « La plante est verte »),
  présupposition acceptée dans deux leurres, élision « Qu'une… » ; oracle du banc familles mis à jour (« joueur »).
- Tournure : plus d'accusation avec « sophisme » (lot précédent) ; mots absolus retirés des leurres où ils
  trahissaient la réponse (« toujours », « jamais »), et parfois mis dans une bonne réponse.
- Répartition : Qui doit prouver, « celui qui affirme » 10/20 → 8/20 ; sur la fiche d'un sophisme, l'exercice
  « recevable ou sophisme » montre une réplique recevable une fois sur deux (c'était toujours « sophisme »).
- Bachotage du quiz : les situations de chaque notion tournent d'une réponse à l'autre au lieu d'être tirées au
  hasard (compteur `n` de la mémoire, sans nouvelle clé) : cas et cas2 dans les séries ordinaires (ils ont leur passage
  à trouver), les deux casSup en révision ; mots du nom retirés de cinq situations (« un joueur »,
  « Le procureur », « avis très négatif »…). Gardés : « naturel », « Aucun vrai… », « une seule cause »,
  « matérialiser la perte » (la forme même du sophisme, et les passages du jeu « Touchez le passage »).
- Contenu : graphiques trompeurs, deux procédés de plus (axe horizontal irrégulier, nombres bruts au lieu de taux) ;
  mots de passe, deux paires de plus aux niveaux 1 à 3, avec le modèle d'estimation déjà affiché.
- Banc `ateliers` : contrôle de la longueur dans chaque banque (un tiers au plus, la moitié pour les banques de
  cinq questions au plus), dans le grand test (un QCM sur cinq au plus), de la répartition de Qui doit prouver.
- Restent, voulus : Mots de passe, le plus long gagne 17 fois sur 25 (aux niveaux 1 et 2, c'est la leçon) ;
  conjonction du grand test, la bonne réponse est toujours la plus courte (c'est le raisonnement attendu) ;
  Citations, « authentique » juste dans la moitié des cas (faits sourcés, non modifiables).

## Personnage en figure noire et fiche à partager (16 novembre 2026, branche `claude/brave-noether-m75uia`)

Le personnage au trait était illisible : tête de ≈ 19 px dans le profil (112 px), ≈ 4 px dans le bouton de
l'en-tête, attributs empilés sur la tête, même dessin à toutes les tailles. Choix du propriétaire : buste recadré,
style des vases grecs à figures noires, costume selon le grade ; graphiques du profil inchangés.

- Dessin (`profil.js`) : silhouette noire sur médaillon de terre cuite (contraste 4,9:1, mêmes couleurs dans les deux
  thèmes), détails incisés. Un costume par grade (tunique courte, tablette, main au menton, lampe, rouleau, casque,
  lance et bouclier, manteau et bâton, lyre, sceptre et diadème, flambeau et diadème) au lieu des attributs empilés.
  Hibou en chouette d'Athéna, robot en automate de bronze ; genre et équipements redessinés. Ids des formes,
  genres et équipements inchangés (clé `profil` intacte, aucune migration).
- Deux cadrages du même dessin : buste (avatars, bouton, profil ; il va jusqu'à la main pour montrer l'objet du rôle)
  et pied (fiche, image, aperçu des réglages, avec exergue). Objet du meilleur domaine dans un médaillon noir en bas à
  gauche, cerné de la couleur du domaine, à partir de 64 px. Masque circulaire : `clipPath` à identifiant unique.
- Fiche à partager : `<dialog>` + `showModal()` (Échap, page inerte, focus rendu au bouton d'ouverture), fermeture
  au clic sur le fond, fond flouté (`backdrop-filter`, voile seul sinon). Ouverte par le portrait du profil et par le
  bouton « Fiche à partager » (ancien « Partager mon grade »). Contenu : personnage en pied, grade, maîtrise, total des
  points de lucidité, distinctions. Pseudo masqué par défaut (case non enregistrée) ; distinctions secrètes comptées,
  jamais nommées (« Noctambule » dirait une habitude). L'image (canvas 1 080 × 1 350, frises à méandres) suit la
  fiche ; la toile des domaines n'y est plus (les arcs du personnage la remplacent).
- Retouches demandées (finitions, détails, graphiques) : couronne de laurier en feuilles posées sur le contour de la tête
  (`feuillePersonnage`), diadème en croissant orné de points, fer de lance en feuille, sceptre à fleur de lotus, flamme à
  trois langues gardée dans le buste, aile du hibou qui tient l'objet ; détails gravés (oreille, mèches, sourcil, barbe,
  ourlets bordés de points, ceintures, sandales, bouclier, plumes du hibou, rivets du robot, filet du médaillon, exergue).
  Fiche et image : échelle des dix grades, barres des six domaines avec leur emblème, points des 14 derniers jours avec
  l'objectif en pointillé, une médaille par distinction (vide si à gagner, « ? » si secrète). Graphiques décoratifs
  (aria-hidden), chacun doublé de son texte.
- Deuxième retour (pointes mal alignées, traits qui coupent le visage, « le soldat » seul jugé réussi) : la tête suit
  le modèle du casque. Cheveux en masse pleine un peu plus grosse que le crâne, un seul trait gravé (la limite des
  cheveux, derrière la tempe), oreille et mèches retirées ; chignon séparé d'un trait ; laurier en bandeau plein et
  neuf feuilles identiques, également espacées et inclinées ; diadème en cimier plein ; pas de cheveux sous le casque.
- Après publication (retours sur iPhone) : maîtrise du profil en ligne sur mobile (le chiffre flottait) ; fiche titrée
  du pseudo, textes du prochain grade, des secrètes et de l'avertissement retirés (le prochain grade devient le nom
  accessible de l'échelle), légende « 14 jours, objectif 60 », amphore qui se remplit jusqu'au grade suivant ; onglets
  du profil en grille de boutons sous 760 px. Corrigé : la classe `fiche-titre` de la fiche (#46) écrasait le titre des
  fiches de notions (24 px au lieu de 36 à 50) ; renommée `fiche-perso-titre`.
- Fonds du médaillon à gagner (`FONDS_PERSONNAGE`) : argile nue, frise grecque (grade Élève), vagues (Détective), temple
  (Philosophe), rameaux d'olivier (« Régulier »), ciel étoilé (« Explorateur »), rayons d'Hélios (« Grand test »).
  Bordures noires, motifs en argile sombre ou claire, derrière la figure ; choix dans les réglages, champ
  `profil.personnage.fond` (facultatif, ajouté à `SCHEMAS_SAUVEGARDE` ; données existantes valides). Amphore de la fiche :
  strates des six domaines (part de chacun) et trait dominant (« Esprit logique »…) au lieu du grade suivant. Onglets du
  profil : la page ne remonte plus en haut (app.js), le focus revient sur l'onglet touché.
- Vase de la fiche (remplace l'amphore à strates colorées, jugée trop colorée) : la forme suit le trait dominant
  (amphore, cratère, lécythe, coupe à yeux, œnochoé, hydrie), le décor suit le grade (filet, points, frise, rayons,
  laurier) ; argile et noir seulement. Sans pseudo, la fiche propose de saisir un nom (même clé `profil.pseudo` que les
  réglages), qui devient son titre et celui du profil.
- Fiche plus compacte : « Domaines » ; « Distinctions 6/37 », médailles nommées au survol ; ce que récompensent les
  distinctions est dans l'onglet « Distinctions » (un repli dans la fiche a été essayé puis retiré : la fiche reste
  compacte). Accueil :
  avatar en grille, centré sur la date et la salutation, phrase sur toute la largeur sur mobile.
- Vérifié (Chromium, Linux) : planche des 4 formes × 10 grades en buste et en pied ; fiche avec aucune, quelques,
  toutes les distinctions, à 390 px clair et 1 280 px sombre, en français et en anglais ; bancs csp, progression,
  test, aleatoire (390 clair). Non vérifié : Safari (flou du fond), partage natif sur un vrai téléphone.

## État des lieux (lot 0, commit cb90ed8)

### Poids de `static/`

| Fichier | Octets |
|---|---|
| `404.html` | 2931 |
| `apercu-en.png` | 18866 |
| `apercu.png` | 17398 |
| `app.js` | 85789 |
| `ateliers.js` | 51745 |
| `cgu.html` | 4699 |
| `chiffres.js` | 92682 |
| `confidentialite.html` | 5381 |
| `debattre.js` | 127492 |
| `donnees.js` | 203647 |
| `en/dico-app.js` | 15045 |
| `en/dico-ateliers.js` | 12790 |
| `en/dico-chiffres.js` | 39029 |
| `en/dico-debattre.js` | 157488 |
| `en/dico-experiences.js` | 121113 |
| `en/dico-grand-test-interface.js` | 35362 |
| `en/dico-grand-test.js` | 2096 |
| `en/dico-jeux-donnees.js` | 139657 |
| `en/dico-niveaux.js` | 1967 |
| `en/dico-nombres.js` | 1187 |
| `en/dico-perception.js` | 34334 |
| `en/dico-pratiques.js` | 70135 |
| `en/dico-raisonner.js` | 35171 |
| `en/dico-schemas.js` | 28402 |
| `en/fiches.js` | 188281 |
| `en/grand-test-donnees.js` | 314003 |
| `en/grand-test.js` | 25371 |
| `en/index.html` | 31417 |
| `en/legal-notice.html` | 4584 |
| `en/pays.js` | 3584 |
| `en/privacy.html` | 5061 |
| `en/terms.html` | 4437 |
| `experiences.js` | 119844 |
| `favicon.svg` | 625 |
| `google94b657f6d0442a2f.html` | 53 |
| `grand-test-donnees.js` | 236968 |
| `grand-test-interface.js` | 87341 |
| `grand-test.js` | 90240 |
| `icone-32.png` | 255 |
| `icone-512.png` | 2623 |
| `icone.png` | 1017 |
| `index.html` | 32062 |
| `indices.js` | 15488 |
| `jeux-donnees.js` | 116755 |
| `langue.js` | 5200 |
| `manifest.webmanifest` | 626 |
| `melange.js` | 3542 |
| `mentions-legales.html` | 4742 |
| `niveaux.js` | 16628 |
| `pays.js` | 62400 |
| `perception.js` | 64045 |
| `polices/OFL.txt` | 4520 |
| `polices/newsreader-latin-opsz-normal.woff2` | 132000 |
| `polices/newsreader-latin-wght-italic.woff2` | 64520 |
| `pratiques.js` | 86624 |
| `raisonner.js` | 57915 |
| `recherche.js` | 8402 |
| `robots.txt` | 132 |
| `schemas.js` | 49314 |
| `sitemap.xml` | 1144 |
| `style.css` | 68278 |
| `sw.js` | 2835 |
| **Total** | 3217282 |

### Bancs à `cb90ed8`, sous macOS (avant le lot 0)

Identiques dans les quatre configurations (relevés à 390 px clair et sombre, 1 280 px clair ; arrêté ensuite) :

| Banc | Résultat |
|---|---|
| affichage | 0 défaut, 108 pages, 0 erreur JavaScript |
| ateliers | 237 / 237 |
| test | **64 / 65** (exception : `JSON.parse` de la liste de `sw.js`) |
| niveaux | 24 / 24 |
| items | 0 niveau sans assez d'items, sur 36 |
| csp | aucun blocage ni erreur sur 18 adresses |
| grand | **12 / 13** (même exception) |
| hors-ligne | **0 / 1** (même cause) |
| calculs, familles, banques | 44 / 44, 93 / 93, 45 / 45 (osascript) |

### Bancs après le lot 0

Intégration continue, Ubuntu (`ubuntu-latest`), pull request #6, les quatre configurations : tout passe, avec le
même nombre de contrôles que les derniers rapports sains (1er novembre).

| Banc | Résultat |
|---|---|
| affichage | 0 défaut, 108 pages, 0 erreur JavaScript |
| ateliers | 237 / 237 |
| test | 131 / 131 |
| niveaux | 24 / 24 |
| items | 0 niveau sans assez d'items, sur 36 |
| csp | aucun blocage ni erreur sur 18 adresses |
| grand | 107 / 107 |
| hors-ligne | 7 / 7 |
| calculs, familles, banques (Node.js) | 44 / 44, 93 / 93, 45 / 45 |
| recherche (Playwright) | 27 contrôles réussis |

Durée : ≈ 2 min 30 dans l'intégration continue (quatre tâches en parallèle), contre ≈ 1 h sur le Mac du propriétaire
(le temps virtuel de Chrome avance plus vite sur les machines de GitHub). Les polices de Linux n'ont fait apparaître
aucun défaut d'affichage. La suite complète sous macOS est relancée après le lot 0 (résultat ci-dessous quand il
arrive).

## Système de points résistant à la triche, lot A (19 novembre 2026, branche `claude/new-session-uvuk8b`)

Point de départ : un commentaire sur r/zetetique (loi de Goodhart). Audit fait en se mettant à la place d'un joueur qui
maximise ses points ; chaque constat a été vérifié dans le code avant correction.

Décisions du propriétaire : carnet hors de la maîtrise (distinction seule, garde-fous) ; contre la série chanceuse,
les deux règles (10 parties et confiance à 5, plus meilleure maîtrise lissée) ; lot B : proposer le mode sobre dans
la carte de bienvenue, case non cochée.

Constats de l'audit vérifiés, avec un écart :
- **A2 était faux tel qu'écrit, et l'inverse était vrai.** Le carnet enregistre l'issue en texte (« oui », « non »,
  « annulee »), alors que `MESURES.carnet` et « Prévisionniste » n'acceptaient que des booléens : le carnet comptait
  toujours 0 (il faisait baisser le domaine « confiance » pour tout le monde) et la distinction était inaccessible.
  L'exploit décrit ne marchait donc pas, mais il aurait marché dès la correction du format. Le retrait du carnet de
  la maîtrise fait monter un peu le domaine « confiance » (un jeu de moins dans la moyenne).
- A8, `jeuConseille` : il proposait le jeu le plus faible du domaine le plus faible, pas le plus rentable, mais le
  texte disait « Le jeu qui rapporterait le plus ». Remplacé par un conseil d'apprentissage.
- Les autres constats (A1, A3 à A10) sont exacts.

Corrections :
- A1 : `reponseLeitner` (progression.js, pure) : la boîte ne monte que si la révision était due ou la notion
  nouvelle ; une bonne réponse anticipée compte sans changer boîte ni échéance ; une erreur ramène en boîte 1.
  « Leçon retenue » ne compte que les révisions dues. Forme de `memoire` inchangée. Textes : carte « Révisions »,
  écran « Rien à réviser », guide.
- A2 : carnet de type `"aucun"` ; échéance d'au moins 7 jours imposée à l'ajout (`echeance.min`) et dans le calcul
  (`previsionsRecevables`) ; « Prévisionniste » : dix prévisions recevables créées sur cinq jours différents.
- A3 : la partie de fourchettes est notée sur 10 par le score de fourchette (`noteFourchettes`, 10 × (1 − score
  moyen / 3)). Les niveaux notés ainsi portent `largeur: 1` ; les anciennes parties (nombre de fourchettes justes)
  sont écartées de la maîtrise : un joueur honnête y perd sa maîtrise de ce jeu jusqu'à ses prochaines parties (son
  grade est gardé). La note règle aussi le niveau automatique. « Fourchettes honnêtes » demande 300 de maîtrise au jeu.
- A4 : étalonnage par le score de Brier rapporté à 0,25 (`brierEtalonnage`). Il mêle étalonnage et savoir : un
  joueur parfaitement étalonné à 70 % n'obtient que 160. Choix assumé, dit dans le guide. « Je sais que je ne sais
  pas » demande 85 % de réussite sur 20 réponses « Sûr ».
- A5 : clé `partieEnCours` (schéma, `CLES_SAUVEGARDE`, `FORMES_SAUVEGARDE`), écrite à chaque réponse de
  `deroulerNiveaux` (17 jeux notés) et effacée au bilan ; `cloreAbandon` (niveaux.js) compte la partie, questions
  restantes manquées, sans points, au lancement d'une partie et au chargement. Une phrase neutre sur l'écran de jeu.
- A6 : moyenne des 10 dernières parties, pleine confiance à 5 ; meilleure maîtrise = minimum des trois derniers
  jours photographiés. Limite : un joueur qui s'arrête après une série chanceuse garde sa valeur (la maîtrise ne
  décline pas sans jouer) et le lissage ne fait que la retarder de deux jours ; c'est la moyenne sur 10 parties qui
  protège vraiment. Délais des joueurs simulés (règle de Leitner incluse) : moyen, Philosophe au jour 107 ; fort,
  Virtuose au jour 109 ; « Esprit critique » hors d'atteinte du moyen en six mois.
- A7 : `aujourdHui()` ne revient jamais avant `jourMax` ; `gagner()` ne paie rien si l'horloge est en retard. Clé
  propre à l'appareil : ni synchronisée (`CLES_APPAREIL`, coffre.js), ni remplacée par un import. Un jour vu à plus
  d'un an en avant est ignoré. `SECURITE.md` mis à jour.
- A8 : chrono plafonné à 3 parties par jour ; ateliers sans note payés une seule fois ; fiche lue après 15 s par
  1 000 caractères (`dureeLectureMin`) ; « Sur le terrain » et « Naturaliste » sur cinq jours différents ;
  `conseilApprentissage` (révisions dues, sinon domaine le plus faible).
- A9 : Grand test : seul compte le dernier test complet dont moins de la moitié des items étaient déjà vus.
- A10 : « Noctambule » s'obtient en choisissant le thème sombre (même identifiant ; `tests/secrets.md`).
- A11 : `SECURITE.md`, risques acceptés ; la fiche à partager dit « ni un diplôme, ni une certification ».
- A12 : article du guide « Comment votre maîtrise est calculée » réécrit (français et anglais), avec la loi de
  Goodhart. La formulation de Strathern (1997) n'a pas pu être lue dans l'article (sites bloqués par le réseau de la
  session) : `tests/a-verifier.md`, non affichée.

Corrigé ensuite, à la demande du propriétaire (même branche) :
- Partie en cours aussi dans `derouler()` (paramètre `suivi`) pour les huit jeux notés qui corrigent chaque réponse
  avant le bilan : débat truqué, reformuler, Wald, qui doit prouver, pyramide, démonter, latérale, douter juste. Les
  autres jeux notés (fourchettes, CRT, Wason, logique, foule, comprendre) ne montrent aucune correction avant le
  bilan : on ne peut pas y abandonner « au vu d'une erreur », rien à corriger.
- Axe E du Grand test : `scores.E.brier` (score de Brier de la certitude) ; la maîtrise le rapporte à 0,25. Un test
  enregistré avant ce changement ne compte plus pour E.

Non corrigé, par choix :
- Tout ce qui passe par la console, `localStorage` ou un fichier importé modifié (A11 : accepté, pas de chiffrement
  ni de signature, la clé serait dans le code).
- Formulation de Strathern : toujours pas lue (cambridge.org, gwern.net, archive.org hors du réseau de la session).

Vérifications : banc `progression` 95 / 95 (dont un cas par faille ; sur l'ancien code, ces cas échouent), banc
`aleatoire` 8 / 8, lancés avec Playwright dans le conteneur ; `noms_globaux`, `securite`, `en/controle` OK.

## Mode sobre devenu mode concentration, lot B (19 novembre 2026, branche `claude/mode-concentration`)

Même clé (`reglages.sobre`) ; un seul champ ajouté, `reglages.pause` (booléen, schéma), sans migration.
- Libellé : « Mode sobre : l'essentiel, sans points ni distractions (tout continue d'être compté) ». Article du guide
  `#guide/sobre` (français et anglais), avec seulement les résultats lus dans le résumé de la source (PubMed ou
  Crossref) : Deci et al. 1999, Stothart et al. 2015, Roediger et Karpicke 2006, Cepeda et al. 2006, Brunmair et
  Richter 2019, Silverman et Barasch 2023 (JCR 49(6), imprimé en mars 2023, en ligne en 2022), Biwer et al. 2023.
  Les autres (Leroy, Hanus et Fox, Sundararajan et Adesope, Gollwitzer et Sheeran) : `tests/a-verifier.md`.
  Pour lire ces sources, un environnement personnel « esprit-critique.github.io » a été créé (Crossref, PubMed).
- Récompenses cachées : pastilles, moments, bandeau de grade (déjà), ligne de points des bilans (`lignePoints`),
  records du quiz et des ateliers, « atelier maîtrisé », série de jours, anneau (déjà), objectif du jour et personnage
  dans les réglages ; profil replié derrière « Voir ma progression » (le temps de la visite).
- Accueil (`afficherAccueilSobre`) : une action (révisions dues, sinon situation du jour, sinon fiche non lue), puis
  « Autres activités » replié (`details`).
- Séance (`lancerSeance`, mode interne « seance » du quiz, jamais écrit dans `modeQuiz`) : révisions dues (10 au
  plus) puis paires de notions proches, 12 questions au plus ; « S'arrêter ici » ; récapitulatif `bilanSeance` avec
  « Terminer » et « Choisir un moment pour la prochaine révision » (export agenda existant).
- Pause : ligne « Une pause de quelques minutes ? » dans le quiz après 25 minutes de visite, désactivable.
- Animations : `choixAnimations()` (app.js), réduites par défaut en mode sobre sans choix de l'utilisateur. Défaut
  ancien corrigé au passage : le réglage des animations écrivait une copie de `reglages` lue au chargement, ce qui
  effaçait un mode sobre activé entre-temps.
- Fiche sur une colonne (`sans-rail`) ; « Chrono » retiré des filtres du quiz (choix de conception, dit comme tel).
- Carte de bienvenue : case « Ou bien le mode sobre… », non cochée.
- Interruptions : les seuls moments (`montrerMoment`) étaient déjà des récompenses, cachées ; les annonces
  `aria-live` restent.

Vérifications : banc `progression` 104 / 104 (dont neuf contrôles du mode sobre), banc `test` 170 / 170, banc
`affichage` à 390 px, clair : 0 défaut sur 118 pages, mode sobre compris (accueil, séance, profil, fiche, guide) ;
les quatre configurations dans l'intégration continue. Captures avant et après (accueil, quiz, fiche, profil ; 390
clair, 1 280 sombre) envoyées au propriétaire, non versées au dépôt.

## Bouton du mode sobre dans l'en-tête (19 novembre 2026, branche `claude/bouton-mode-sobre`)

Demande du propriétaire : le mode sobre ne se quittait que depuis le profil ; un bouton à icône, accessible de partout.
- Bouton `.bouton-sobre` (`aria-pressed`, icône de viseur) dans l'en-tête des deux langues : au bout de la ligne de
  recherche sur téléphone (la première ligne est pleine), avant le profil sur ordinateur. Il passe par
  `choisirModeSobre()` (profil.js) ; `appliquerAnimations()` (app.js) tient son état à jour.
- Pages redessinées au changement : accueil, profil, fiches, cartes, guide, ateliers (position de défilement
  gardée). Un jeu, un quiz ou une séance en cours n'est pas redessiné : la partie serait perdue et comptée
  abandonnée ; le changement vaut dès l'écran suivant.
- Mode sobre : le filet coloré du catalogue sous l'en-tête est caché (`html.sobre .spectre`).

Vérifications : captures à 390 px clair et 1 280 px sombre, activation puis retour, sans erreur JavaScript ;
`noms_globaux`, `securite`, `en/controle` OK.

## Finitions de mise en page (19 novembre 2026, branche `claude/finitions-mise-en-page`)

Audit scripté (Playwright, Chrome) sur 13 largeurs de 320 à 1 920 px, six pages, mode sobre ou non : chevauchements
dans l'en-tête, contrôles de moins de 44 px, désalignements, débordement horizontal ; captures relues en plus.
- 320 px : le bouton de profil recouvrait « critique ». Sous 360 px : bouton de langue réduit à « EN » (44 px), marque
  à 21 px, profil et pastille de synchronisation décalés d'autant.
- Onglets de l'en-tête : 8 px d'écart dès 1 040 px ; 20 px à partir de 1 240 px, où la place existe (en-tête vérifié en
  français et en anglais, sobre ou non, sans chevauchement).
- Bouton de profil : l'insigne du premier grade (un point) passait pour un défaut ; omis. Sous 1 040 px, l'avatar
  prend alors le centre de l'anneau.
- Parcours guidés (Ateliers) : filet de lien au bas de la cible de 44 px, loin du texte, retiré ; durée gardée sur la
  ligne du titre.
- Sommaire du guide : décalé de 20 px par `.guide ul` ; retrait annulé.
- Non retenus : les rangées de puces et les onglets du profil qui dépassent défilent exprès (fondu au bord).

## Corrections de l'inspection du 19 novembre 2026 (branche `corrections-verificateur`)

Inspection par l'agent `verificateur` (Playwright, toutes les vues, français et anglais, sobre ou non) ; corrigé :
- Séance : le compteur de bonnes réponses s'écrivait dans `entete.lastChild`, devenu « S'arrêter ici » (lien renommé
  « 0 bonne réponse ») ; référence gardée au compteur.
- Profil : un réglage (mode sobre, objectif, pseudonyme, personnage, « Voir ma progression ») redessinait la page et
  le focus tombait sur `BODY` ; `redessinerProfil()` le rend au contrôle actionné, sans saut de page.
- Quiz : une séance finie, ou le mode sobre quitté, relançait une séance depuis l'onglet Quiz ; retour à `modeQuiz`.
- Mode sobre : records des cartes d'atelier et du portrait, bouton chrono du débat truqué, cachés.
- Bilan de séance : « 1 question revues, 1 justes » ; accord de chaque partie.
- Accueil sobre : `#accueil/presentation` montre la carte de bienvenue ; la case « mode sobre » de la carte redessine
  l'accueil ; la situation du jour appelle `gagnerTroisCartes()` comme l'accueil complet.
- Transition de vue interrompue : rejet attendu intercepté. Puce « All » (anglais) : `min-width: 44px`.
Non corrigé, à vérifier sur un vrai second appareil : après une fusion de synchronisation au chargement, `memoire`
(lue une fois, app.js) et un `reglages.sobre` venu d'ailleurs ne seraient pris en compte qu'au rechargement suivant.

## Passe contre les tics visuels des interfaces générées (1er décembre 2026, branche `claude/funny-cannon-bvul83`)

Demande du propriétaire : retirer ce qui « fait IA » (barre de couleur au bord des cartes, coins trop arrondis),
resserrer l'alignement et l'espacement, ajouter du caractère par la typographie, sans gros changement. Étude
préalable : listes publiques de tics (avis de designers, pas d'études ; recoupées entre elles) et audit scripté
(centrage du texte dans les contrôles, marges internes, interlignes) à 320, 390, 768 et 1 280 px.
- Retirés : barres latérales de 3 à 4 px (cartes, liste des fiches, encadré, cas célèbre, tirage, citation, réplique,
  exergue ; syllogisme, schéma et Grand test passent à un filet gris de 1 px), formes en gélule, soulèvement au
  survol, ombre double floue, carré teinté derrière les pictogrammes, bordures en pointillés, flèche « → » décorative
  (gardée sur les liens qui font avancer ; dictionnaires anglais suivis).
- Rayons : cartes 6 px, boutons 4 px. Programme du jour : liste à cocher au lieu de trois cases identiques.
- Espacement : boutons 10 / 20 px, cartes 20 px (24 px entre deux cartes sur ordinateur), tuiles 12 / 16 px, barre
  de la fiche sur deux lignes sous 360 px (libellés tronqués à 320 px).
- Typographie : lettrine sur la définition (`initial-letter`), indice tête-bêche au bas de la fiche, liens soulignés
  façon imprimé, `text-wrap`, guillemet suspendu des citations, numéros de la liste à la couleur de catégorie.
- Non changé : images à partager (barre de catégorie, autre support), filet du spectre (graphique).

## Étymologies grecques et latines (1er décembre 2026, branche `claude/etymologies-grecques-latines-ubuhlp`)

Dernier point de la passe « registre grec » (PR #146). Sources : TLFi (CNRTL) lu directement, SEP en seconde source ;
Britannica (défi Cloudflare), Merriam-Webster, Gaffiot, Lewis & Short injoignables ; IEP en erreur 500 ce jour.
Propositions dans `tests/propositions-etymologies.md`, contre-vérifiées par `verificateur-sources` : 7 validées,
3 corrigées (B1 « formé sur », B14 sans crochets, S1 sans la traduction « vers l'homme »), 5 rejetées.
- Nouveau champ `etymologie` (donnees.js, en/fiches.js) sur 10 fiches : B1, B8, B14, B38, S1, S4, S19, S33, S36, S38.
  Affiché sous les autres noms (`.etymologie`, app.js et pages statiques).
- `tests/pages/fiches_donnees.js` échoue si une étymologie n'a pas de traduction anglaise.
- Écartés : étymologies banales (ad populum, ad naturam, ad ignorantiam…) ou déjà données par la fiche (tu quoque,
  ad baculum, post hoc, plurium interrogationum). Sans source suffisante, à reprendre si une source devient lisible :
  dilemme (décomposition di- + lêmma), cum hoc (IEP seule), secundum quid, cryptomnésie, apophénie, paréidolie,
  reductio ad Hitlerum.
Vérifications : `en/controle`, `securite`, `noms_globaux` OK ; captures 390 px clair et 1 280 px sombre, application et
pages statiques, français et anglais, sans erreur JavaScript. CACHE v71.

## Audit d'expérience et ses suites (1er décembre 2026, branche `claude/audit-experience-esprit-critique-q06lz7`)

Demande du propriétaire : juger l'agrément, la facilité d'usage et l'aspect pour quatre profils (grand public sur
téléphone, révision, enseignant, clavier et lecteur d'écran), proposer, puis appliquer ce qui est retenu (tout).
Audit : `tests/audit-experience.md` (19 tâches rejouées par Playwright dans les 4 configurations, en mode sobre, en
anglais et avec la Pièce du jour ; 13 vues mesurées ; heuristiques de Nielsen, WCAG 2.2). Appliqué (S1 à S21) :
- Accessibilité : `scroll-padding` sous les barres fixes (5 contrôles sur 45 recevaient le focus cachés sous la barre
  du bas : 0 après, WCAG 2.4.11) ; focus au h1 à chaque changement de vue ; focus au verdict après une réponse (quiz,
  cartes du jour, `derouler()` des ateliers), puis à la situation suivante (il tombait sur `BODY`) ; région vivante
  retirée de `#zone-quiz` (le focus fait lire).
- Accueil : position retrouvée au retour d'une fiche (`history.state`, 2 360 px n'étaient plus perdus) ; nouveau venu :
  titre-promesse, appel à l'action au-dessus de la présentation, situation avant le programme, ni maîtrise ni tuiles à
  zéro tant qu'il n'a aucune progression, phrase d'introduction retirée (la présentation la redit) ; Grand test après les trois cartes du jour. Première
  question à 1,4 écran sur téléphone (2,0 avant), 1,0 sur ordinateur (1,6).
- Quiz : modes secondaires sous « Autres façons de jouer » (premier choix dans le premier écran) ; bilan : liste à revoir
  avant le graphique « face au hasard » ; « Reprendre le quiz : question n sur 10 » seulement si une série est en cours.
- Retours : annonces en haut de l'écran sur téléphone (elles couvraient l'explication) ; raison des points (« réponse
  juste », « pour avoir répondu ») ; profil : notions dues et bouton « Réviser ».
- Divers : « Chargement… » statique hors de `main`, fixe (dans `main`, il faisait monter le CLS à 0,028) ; impression
  d'une fiche en 2 pages, sans contrôle, avec son adresse ; bouton « Effacer ma progression » enfin rouge
  (spécificité) ; « Repéré ? » dans la barre de la fiche ; recherche « biais de halo » ; « Revenir au sommaire » sous
  chaque article du guide ; mode sobre : lien vers le défi et le vrai ou faux du jour ; Pièce du jour (drapeau) : consigne
  dans la barre d'étapes sur téléphone.
- Bancs adaptés aux changements voulus : `_test.html` (quatre puces + trois repliées ; appel à l'action avant la
  présentation ; visiteur vierge sans tuiles), `_progression.html` (Chrono absent des deux rangées en mode sobre). `CACHE` v72 (v71 pris aussi par la branche des étymologies). `DESIGN.md` :
  règle du titre de l'accueil, nouvelle section « Focus, clavier et annonces ».
Non fait, à vérifier : lecture réelle avec NVDA et VoiceOver (focus au h1, verdict, région vivante retirée) ; la
série de quiz reste perdue au rechargement (seul le libellé a changé) ; le poids des scripts (environ 780 Kio
compressés) demanderait une étape de construction.

### Suite : indices de réponse et nouvelles illusions (1er décembre 2026, même branche)

Demande du propriétaire : des réponses « trop absurdes » se devinaient (exemple : 4 %, 15 %, 30 %, réponse 4 %) ;
chercher les autres indices qui aident à deviner et les corriger ; ajouter des illusions à « L'illusion qui résiste ».
- Mesure sur toutes les banques à choix (Playwright, données du site chargées) : le seul indice systématique est dans
  « Le monde en chiffres » : quand une seule option est un nombre précis parmi des valeurs rondes, c'est la bonne
  réponse 31 fois sur 37. Pas d'indice ailleurs : valeur extrême juste 54 % (le hasard donnerait 67 %), valeur isolée
  juste 8 fois sur 49, option la plus longue juste 18 % (hasard : 33 %), « plus de… » juste 3 fois sur 8, vrai ou faux
  équilibré (66 vrais sur 137). Indice faible, non corrigé faute de contenu sourcé nouveau : les citations apocryphes
  sont plus longues en moyenne (77 caractères, contre 56 pour les authentiques).
- Corrigé : les leurres de 37 questions prennent la précision de la bonne réponse (« 41 %, 63 %, 88 % ») ; aucun leurre
  ne reprend un chiffre de l'explication ; bonnes réponses, explications et questions de l'enquête Gapminder inchangées.
  Après : 0 cas. Contrôle de non-régression dans `_test.html`.
- Illusions : quatre figures réglables (Ponzo, Delbœuf, Jastrow, contraste simultané) ; chaque partie tire deux figures
  parmi six entre les deux Müller-Lyer, la clé `illusions` garde sa forme. Sources : `tests/propositions-illusions-
  reglables.md`, contre-vérifié par `verificateur-sources` (Delbœuf 1865 validé ; Ponzo n'a pas découvert l'illusion
  qui porte son nom : « dite de Ponzo », sans date). Vérifié dans les 4 configurations et en anglais : égalité
  atteignable au curseur, curseur au clavier, zéro défaut d'affichage, partie complète jusqu'au bilan.
- Pièce du jour : non publiée par choix (`PIECE_VISIBLE = false`) ; lots P4 et P5 restants, bascule au propriétaire.

### Suite : titres sans phrase d'explication, reprise du quiz (1er décembre 2026, même branche)

Demande du propriétaire : retirer le motif « titre puis phrase qui l'explique » (il « fait IA »), sauf sur l'accueil ;
mettre la phrase de présentation du site dans le guide ; finir ce qui restait.
- Inventaire scripté (14 vues) : 12 pages à phrase grise sous le titre, 67 cartes titre + résumé, 15 blocs du
  portrait, 8 introductions de sections d'ateliers. Contenus des fiches et du guide laissés (intertitres de texte).
- Pages : les faits passent au-dessus du titre, en étiquette (Quiz « Dix situations par série », Ateliers « 51
  ateliers · 8 sections », Parcours « 16 parcours · de 20 à 55 min · rien n'est verrouillé », Cartes « Auto-évaluation ·
  rien n'est enregistré », défis, quiz ciblé, Pièce du jour) ; Portrait sans phrase ; consigne du défi sur mesure dans
  sa carte. Sections d'ateliers sans introduction. Cartes d'ateliers et de parcours : titre courant, en ligne, le résumé
  garde l'aide au choix (le Grand test, carte de mise en avant, garde sa forme). Portrait : une mesure à faire a sa
  question pour titre, son nom en étiquette.
- Accueil : la phrase « 51 biais et 39 sophismes… » quitte l'accueil pour la tête du guide (`phraseDuSite()`, chiffres
  à jour), avec « Revoir la présentation du site ».
- Reprise du quiz (G5 de l'audit, resté ouvert) : nouvelle clé `quizEnCours` (CLES_SAUVEGARDE, FORMES_SAUVEGARDE,
  SCHEMAS_SAUVEGARDE, CLES_APPAREIL : jamais synchronisée), sauvée à chaque réponse et effacée au bilan, à l'arrêt d'une
  séance ou au choix d'un autre mode ; reprise le même jour, dans le même mode. Vérifié : tout, proches, libre (même
  question, même situation, même score), libellé « Reprendre le quiz : question 4 sur 10 » sur l'accueil, rien le
  lendemain. Contrôle ajouté à `_test.html`.
- `DESIGN.md`, « Textes de l'interface » : règle des titres. `CACHE` v73.

### Suite : citations, pièce du jour publiée, poids des scripts (1er décembre 2026, même branche)

- **Citations (indice de longueur).** Mesure : « longue (75 caractères et plus) = apocryphe » réussissait 64 % des
  citations, contre 53 % pour « toujours authentique ». Lot 3 de propositions (`tests/propositions-3-citations.md`) :
  10 citations, contre-vérifiées par `verificateur-sources` ; 2 retenues après correction (Clifford 1877, Hume 1748,
  authentiques longues, `depuis: 20790`), 8 écartées faute d'avoir pu lire les sources (réseau de la session limité à
  quelques sites). Après : 63 % contre 54 %. L'indice reste ; les écartées sont à resoumettre avec un réseau plus ouvert.
- **Pièce du jour, lot P4 en partie** (tableau des procédés, quatre distinctions, étapes de parcours ; journal de la
  pièce) **et mise en ligne** à la demande du propriétaire : `PIECE_VISIBLE = true`, 52 ateliers (métadonnées, 404,
  README, images d'aperçu régénérées), bancs `piece` et `grand` adaptés. Niveau 5 et manques non faits (niveaux 1 à 4
  publiés). Relecture des textes déclarée par le propriétaire (`RELECTURE_PIECE.relu = true`).
- **Poids des scripts (décision au propriétaire).** 33 scripts, environ 790 Kio compressés, tous chargés avant le
  premier affichage. Les ateliers et le Grand test en font environ 450 Kio (Grand test 128, débat 49, expériences 44,
  formes des pays 39, chiffres 33, pratiques 30, pièce 39…). Les charger à la demande exigerait de créer des balises
  `script` par programme, donc une adresse de script acceptée par Trusted Types : la règle `esprit-critique` n'accepte
  aujourd'hui que l'adresse du service worker (CLAUDE.md, SECURITE.md). Proposition : l'étendre à une liste fermée de
  fichiers du site (mêmes origine et noms, rien de calculé), et séparer la description des ateliers (titre, résumé,
  section : nécessaires à la liste et à la recherche) de leur code. Non fait sans accord : c'est un changement de modèle
  de sécurité et une réorganisation de neuf fichiers.
- **Chargement différé (accord du propriétaire, 1er décembre 2026).** La règle Trusted Types `esprit-critique` accepte
  désormais, outre le service worker, la liste fermée `SCRIPTS_DIFFERES` (`app.js`) : données du Grand test
  (`grand-test-donnees.js`, et sa version anglaise) et contours des pays (`pays-formes.js`). Ils ne sont plus dans les
  `index.html` ; `chargerDiffere()` les charge une fois, à l'ouverture d'un atelier marqué `differe`, avec un message
  « Chargement… » et « Réessayer » en cas d'échec (hors ligne : le service worker les a en cache). Gain au premier
  affichage : environ 165 Kio compressés. `tests/securite.py` vérifie qu'il n'y a qu'une règle, que chaque fichier de
  la liste existe, figure dans `sw.js` et n'est chargé par aucun `index.html`. Le reste (séparer description et code
  des autres ateliers) n'est pas fait : gain moindre pour une réorganisation de neuf fichiers.

### Thèmes d'ateliers et atelier « Imprévisible ? » (3 décembre 2026)

- **Thèmes (PR #161, en ligne).** Les ateliers sont rangés en onze thèmes de deux à six ateliers, chacun sur sa page
  (`#ateliers/<thème>`, `THEMES_ATELIERS` dans `ateliers.js`) ; un thème d'au moins trois jeux rapides propose son
  mélange (Planche de Galton restreinte au thème). Les outils (carnet, décision, avant-après) forment le thème
  « Outils », en bas de page. Règle ajoutée à CLAUDE.md : tout nouvel atelier entre dans un thème.
- **« Imprévisible ? » (`devin.js`, moteur pur ; `devin-interface.js`).** Avant chaque choix, une machine arrête sa
  prédiction à partir des seuls coups passés, puis la révèle. Quatre niveaux : gauche ou droite (100 coups),
  pierre-feuille-ciseaux (45), cachette sur 3 × 3 où elle fouille trois cases (36), duel (100 coups, quinze hypothèses
  et un second étage qui soupçonne le joueur de la déjouer, remarques en direct tous les dix coups). Moteur : mélange
  bayésien d'experts à comptes (estimateur de Krichevsky-Trofimov, oubli), a priori de complexité. Bilan : score contre
  loi binomiale, failles testées (binomiale ou Poisson-binomiale, correction de Holm à 5 %), courbe par dix coups,
  poids des hypothèses. Niveau automatique : on monte quand la machine ne fait pas nettement mieux que le hasard.
  Compté sans note (`MAITRISE_JEUX` : « aucun »), clé `imprevisible` (parties : jour, niveau, coups, devinés), bloc du
  portrait. Banc `devin` (Node, 64 vérifications, ≈ 25 s) : aucune fuite du futur, lois exactes contre un calcul en
  entiers, joueur au hasard deviné au niveau du hasard et faille annoncée dans moins de 5 % des parties, failles
  connues de joueurs simulés nommées. Réglage : à 60 coups, la faille d'un joueur « ordinaire » (change de côté six
  fois sur dix) n'était nommée qu'une fois sur trois, d'où 100 coups au niveau 1. Sources : l'étude de
  pierre-feuille-ciseaux (Wang, Xu et Zhou, 2014) affichée après correction ; l'oracle d'Aaronson et le cache-cache de
  Rubinstein, Tversky et Heller écartés faute de source lisible (`tests/a-verifier.md`). 53 ateliers. `CACHE` v77.
- « Infinity % » dans le portrait (intermittent au banc `ateliers`) : trois causes. L'ancre enregistrait ses rapports
  avec `toFixed(3)`, qui arrondit à 0 une estimation très basse (100 pour 651 000) : quatre chiffres significatifs
  désormais, et les rapports nuls déjà enregistrés sont ignorés à la lecture (portrait, distinction « sans ancre »).
  Une partie notée « sur 0 » (cécité au choix avec des réponses « 5 ») divisait par zéro : `noterPartie` la compte
  sans note, `migrerResultat` ne fabrique plus de niveau « sur 0 », et la cécité inverse ses deux réponses parmi tous
  les avis nets (texte juste à une ou zéro inversion). Le tableau des niveaux débordait à 390 px dès cinq colonnes :
  cases sans « % » (dit sous le tableau), marges réduites sur téléphone. Le banc donne le contexte d'un texte suspect.

### Cas célèbres : un par fiche, sources dans le guide, cas réel au quiz (6 décembre 2026)

- **Rattrapage du 4 décembre** (absent du journal) : cas célèbres sourcés par lots (`tests/propositions-cas-celebres*.md`,
  critère « lien publié seulement », contre-vérifiés par `verificateur-sources`) : `celebre` sur 66 fiches, `celebre2`
  sur 12 ; 7 affirmations « Vrai ou faux » sur des cas célèbres (`tests/propositions-vrai-faux-cas.md`).
- **Un seul cas par fiche** (décision du propriétaire). Alternance au jour plutôt que tirage : `celebreDuJour()`
  (`app.js`) prend `celebre2` quand `aujourdHui() + num` est impair. Même cas toute la journée, les deux en deux jours,
  pas toutes les fiches ensemble, aucune clé nouvelle. Pages statiques et recherche gardent les deux cas.
- **Sources.** Nouveaux champs `celebreSource` / `celebre2Source` (FR et EN) pour les 24 cas dont la source est notée
  dans les fichiers de propositions ; affichée sous le cas. Les 54 autres cas (antérieurs au 4 décembre surtout) n'ont
  aucune source enregistrée dans le dépôt : à sourcer, puis à ajouter.
- **Guide, « Cas célèbres et leurs sources »** (`#guide/cas`, construit par `app.js`) : les deux cas de chaque fiche
  sourcée, chacun avec son ancre (`#guide/cas-<type>-<id>[-2]` : deux fiches s'appellent `autorite`).
- **Recherche** : chaque cas sourcé est un résultat « Fait sourcé », toujours classé après fiches, ateliers et guide
  (clé `dernier`). Les affirmations du « Vrai ou faux » et les citations n'y sont pas : leur source donnerait la réponse.
- **Quiz** : la correction cite le cas réel du jour de la notion (« Dans la réalité : »), sans nouveau contenu.
- Bancs : `test` (cas unique et sa source sur les 90 fiches, alternance, ancres du guide, ordre de la recherche,
  cas au quiz), Chrome 177/177 et Safari 173/173 à 390 px ; `recherche` 38/38.

### Sources des 54 cas célèbres sans source (7 décembre 2026)

- Les 54 cas publiés sans source (surtout de la première version) ont été proposés avec une source de mémoire
  (`tests/propositions-sources-cas-1.md` à `-5.md`), puis contre-vérifiés par cinq agents `verificateur-sources`
  (faits du texte, lien publié, doublons, source à afficher) : 26 VALIDÉ, 23 À CORRIGER, 5 REJETÉ.
- Retirés (12) : les 5 rejetés (Monte-Carlo 1913 sans source d'époque, Challenger doublon du Vrai ou faux et lien
  contesté, Kekulé, Bush « with us or with the terrorists » proche de l'exemple, théorie des dominos), et au nom de la
  qualité Forer (sources discordantes), The Economist d'Ariely (livre grand public non lu), ainsi que les cas qui
  doublaient un atelier ou le champ `source` : Johnson et Goldstein, Sally Clark, Berkeley, instructeurs de vol,
  Casscells. Quand la fiche avait un `celebre2` vérifié, il devient son cas unique (erreur du joueur, statu quo,
  procureur, Simpson, régression).
- Monte-Carlo retiré aussi du problème `monte-carlo` (`resultat` devenu facultatif) ; noté dans `tests/a-verifier.md`.
- Résultat : 66 cas, tous sourcés (`celebreSource`, `celebre2Source`), 7 fiches à deux cas, 31 fiches sans cas. Les
  23 textes corrigés le sont en français et en anglais ; chaque cas porte en commentaire son lot de vérification.
- Les 24 sources publiées le 6 décembre ont été relues contre leurs fichiers de propositions : conformes.
- Point 2 (deuxièmes cas), lots 8 et 9 (`tests/propositions-cas-celebres-8.md`, `-9.md`) : 7 cas rédigés, Robbers
  Cave écarté avant vérification (trop proche du cas Jane Elliott, expérience critiquée), 6 intégrés en `celebre2` avec
  leur source : manuel de Kahneman (planification), directeurs financiers de Duke (surprécision), appartements de
  Boston (aversion à la perte), Dell (halo), Shirley Sherrod (citation hors contexte), draft de la NBA (coûts
  irrécupérables). 13 fiches à deux cas. Écartés en route, repêchables : FMI avant 2008 (pensée de groupe, rapport
  lu sur la source primaire), théorie des dominos (manuels de Salmon et Damer à lire).

### Priorité 1 des remarques du 6 décembre (7 décembre 2026)

- Remarques classées dans `tests/priorites-remarques.md` (priorités 1 à 3, hors code), cochées au fil des lots.
- PR #179 : documentation remise d'accord avec le site ; retour arrière qui garde la position (les transitions de vue
  redessinaient la page après la restauration du navigateur : la position est notée dans `history.state`) ; révisions
  jamais vides (`complementRevision()` : notions vues fragiles et notions jamais vues, étiquetées).
- Grand test : les 145 éléments à source jamais ouverte ou « à vérifier » (122 vrai-faux, 23 cartes) contre-vérifiés
  par sept agents `verificateur-sources` (`tests/propositions-gt-sources-1.md` à `-7.md`) : 84 VALIDÉ, 61 À CORRIGER,
  aucun REJETÉ, aucune valeur de vérité fausse. Source affichée remplacée par une source lue ; explications corrigées
  en français et en anglais (ex. le test ne bat la relecture qu'après un délai, le foie humain repousse en deux à
  trois mois, onze jours entre les morts de Cervantès et de Shakespeare). Deux sources non lues retirées à
  l'intégration (Mayo Clinic, Bibliothèque du Congrès), l'OED affiché via Grammarphobia qui le cite. Le champ
  `diffusion`, non affiché, garde ses « à vérifier ».

### Priorité 2, point 6 : « Vérifiez-nous » (7 décembre 2026)

- Piège de l'accueil (`carteSaviezVous()`) : un « Le saviez-vous ? » ordinaire, fait vrai sans source (tardigrades
  exposés au vide spatial, Jönsson et al. 2008, vérifié dans `tests/propositions-gt-sources-3.md`). Toute réaction le
  révèle : « Vous venez de nous croire sur parole », la source, puis « vérifiez-nous ». Une fois par visiteur
  (`profil.piege`, champ ajouté au schéma). Pas en mode sobre.
- « Signaler une erreur » (`lienSignaler()`) : ticket GitHub prérempli (page, ce qui est faux, la source qui le
  montre), sous la source de chaque fiche, dans le guide des cas sourcés, au pied de page, dans le piège.
- Lecture latérale : après les quatre sites inventés, « Et ce site-ci ? » (`verifierCeSite()`) montre un vrai cas
  sourcé du site ; le joueur cherche la source et dit ce qu'il a trouvé, sans note.

### Priorité 2, point 4 : ne pas voir des biais partout (7 décembre 2026)

- 30 situations saines (15 biais, 15 sophismes), champ `saine` ({ cas, explication }) de la fiche à laquelle chacune
  ressemble, rédigées puis contre-vérifiées (raisonnement indiscutablement sain, piège crédible) :
  `tests/propositions-situations-saines.md`, 20 VALIDÉ, 10 À CORRIGER, aucune rejetée. Anglais dans `en/fiches.js`.
  Absentes des pages statiques des fiches (comme les autres situations du quiz).
- Quiz (modes Tout, Biais, Sophismes, À réviser) : « Aucun biais : le raisonnement tient » (ou « Aucun sophisme »)
  en cinquième proposition ; chaque question a une chance sur huit (`PART_SAINES`) d'être une situation saine, sauf une
  notion due en révision : ni nombre ni place fixes. La correction dit pourquoi le raisonnement tient et à quelle notion
  il ressemblait ; une situation saine n'entre pas dans les boîtes. Bilan : « Fausses alertes ».
- Nouvelle clé `vigilance` ({ s: [saines vues, reconnues], m: [questions fautives, « aucune erreur » répondu] }),
  bloc « Vigilance » du portrait. `quizEnCours` gagne trois champs facultatifs (a, s, ra) : anciennes séries reprises
  telles quelles.
- À faire en dernière priorité (demande du 7 décembre 2026) : plus de situations saines, plus proches des
  situations fautives (même décor, une seule différence décisive) ; voir `tests/priorites-remarques.md`.
- Publication de la PR #182 d'abord en échec (incident GitHub Pages : « No artifacts named github-pages »), réussie à
  la relance. Après une fusion, vérifier que le site en ligne a bien changé.
- SECURITE.md, « Ce qu'il y a à protéger » : disait qu'aucune donnée n'est envoyée et qu'il n'existe aucune base de
  données, alors que la synchronisation facultative (Cloudflare Worker + D1) est décrite plus bas et dans la politique
  de confidentialité. Phrase corrigée le 7 décembre 2026.
- Notes du 7 décembre 2026 (priorité 3, `tests/priorites-remarques.md`) : créer des adresses dédiées aux exercices les
  plus intéressants ; simplifier la découverte du site.

### Priorité 2, point 5 : réponses défendables (7 décembre 2026)

- `DEFENDABLES` (donnees.js, anglais dans en/fiches.js) : 22 situations où une seconde notion du même type se défend
  vraiment (`tests/propositions-defendables.md` : 36 proposées, 19 VALIDÉ, 3 À CORRIGER, 14 REJETÉ, dont 12 parce que
  la seconde notion était d'un autre type : un sophisme parmi des biais trahirait la réponse).
- Quiz : la notion défendable remplace un leurre ; la choisir vaut un demi-point (« 7,5 »), une explication
  qualitative et le rappel de la réponse attendue ; la mémoire de la notion ne bouge pas. `quizEnCours.bonnes` passe
  d'entier à nombre (valeurs anciennes toujours valides).

### Priorité 2, point 7 : cas d'autres cultures, lot 10 (7 décembre 2026)

- `tests/propositions-cas-celebres-10.md` : 3 cas hors France et monde anglo-saxon, contre-vérifiés (3 À CORRIGER).
  Intégrés : conseillers sida allemands (taux de base, Gigerenzer et al., AIDS Care, 1998) ; cybernétique attaquée en
  URSS (homme de paille, Gerovitch, The Russian Review, 2001). Écarté à l'intégration : Fukushima (pensée de groupe),
  appuyé seulement sur un court article d'actes d'un doctorant qui juge son analyse « encore au stade de la
  vérification ». 61 fiches ont un cas. Point 7 à poursuivre au fil des lots (pistes écartées en fin de fichier).

### Priorité 3 : adresses dédiées (7 décembre 2026)

- Choix du propriétaire : niveau d'atelier et Planche de Galton par thème. `#tests/<id>/<n>` (ou `#chiffres/…`) ouvre
  l'atelier au niveau n, choisi comme par sa puce ; choisir une puce met l'adresse à jour (`history.replaceState`).
  La Planche de Galton d'un thème avait déjà son adresse, `#chiffres/melange/<thème>`.

## 7 décembre 2026 : accueil allégé

Un visiteur sans activité ne voit plus que la présentation, la situation du jour, le piège « Le saviez-vous ? » et une
phrase qui annonce la suite ; pièce du jour, vrai ou faux, Grand test, « Au hasard », illusion, révisions et « À explorer »
apparaissent après la première réponse. Choix du propriétaire parmi trois pistes (présentation en deux écrans et fiches
plus denses écartées).

## 7 décembre 2026 : transfert, « Vu ailleurs »

Carte d'accueil « Vu ailleurs » : un court document fictif (message, avis, courriel), sans nommer de notion. Il ne
vient que pour une notion en boîte 3 ou plus (au moins deux bonnes réponses espacées : mesure différée), un par jour,
jamais deux fois. Deux étapes : « Ça tient » ou « Quelque chose cloche », puis nommer l'erreur (quatre notions ou « Je ne
saurais pas la nommer »). 24 documents fautifs et 8 sains de contrôle (TRANSFERT, donnees.js ; anglais dans
en/fiches.js). Clé `transfert` (id → jour, résultat 0, 1 ou 2), bloc « Transfert » du portrait. Aucun fait réel : rien à
sourcer.

## 7 décembre 2026 : « Même erreur ? », réplication, cas célèbres (lot 11)

- Quiz, mode « Même erreur ? » (Autres façons de jouer) : deux situations, de la même fiche ou de deux fiches de la
  même famille (ni voisines ni défendables l'une pour l'autre), une chance sur deux ; pas de boîte de révision ni de
  reprise. Choix du propriétaire pour approfondir le transfert.
- « Fabriquer un résultat » : réplication de l'analyse sur de nouveaux participants, biais de publication dans
  l'explication (inventaire : tests/methode-scientifique-inventaire.md).
- Cas célèbres, lot 11 : pensée de groupe (Wirecard), équivoque (Gongsun Long), pétition de principe (cercle
  cartésien). 64 fiches ont un cas.
- Contrôle instable « recherche : le fait sourcé ouvre le guide » : défilement relancé par un minuteur.

## 7 décembre 2026 : parcours, découvrir, s'entraîner, combiner, transférer

Chaque étape affiche sa phase (fiche : Découvrir ; atelier : S'entraîner ; quiz : Combiner). Sous un parcours terminé,
une section « Transférer » propose un à un les documents « Vu ailleurs » de ses notions, puis le quiz « Même erreur ? ».
Pas d'étape ajoutée : les parcours terminés le restent, et les points d'étape repérés par leur rang ne bougent pas.
## 7 décembre 2026 : clarté des situations du quiz

Remarque d'un visiteur sur biais:primaute#1 (« dans un ordre inverse » : le groupe ou la liste ? listes incomplètes) :
situation réécrite avec les deux listes d'Asch en entier, groupes A et B. Relecture de toutes les situations (390) et
des documents « Vu ailleurs » par l'agent redacteur : 7 situations rendues claires (référents, information manquante),
indices mis à jour. Relevé : tests/clarte-situations.md. Énoncés des ateliers : relecture à part (tests/clarte-ateliers.md).
## 7 décembre 2026 : profil par compétences

Carte « Vos compétences » en tête du portrait : notions, raisonnement (domaine « Pièges et preuves »), calibration
(« Savoir ce qu'on sait »), vérification (« Argumenter et vérifier »), sur l'échelle de maîtrise du profil, et transfert
(documents « Vu ailleurs », dès trois réponses). Trois gestes : reconnaître (quiz), construire (« Réparer l'argument »,
« Reformuler sans trahir »), changer d'avis (leçons retenues). Sans mesure : « à mesurer ». Aucune clé nouvelle.

## 7 décembre 2026 : clarté des énoncés des ateliers

Relecture d'environ 1 000 énoncés d'ateliers par l'agent redacteur : 32 constats, 27 appliqués en français et en
anglais (consigne de « Réparer l'argument », gabarits b-echantillon et b-risque-relatif du Grand test, précisions de
vrai ou faux, consignes de « Survivants », lecture latérale, « Qui doit prouver ? »…). Laissés au propriétaire : voir
tests/priorites-remarques.md (Reprise). Relevé : tests/clarte-ateliers.md.

## 7 décembre 2026 : loi de Brandolini, étiquettes du Grand test

Accord du propriétaire sur la proposition. « Qui doit prouver ? » : trois situations d'avalanche d'affirmations
(réponses équilibrées : celui qui affirme, celui qui doute, les deux), explication et lien vers le mitraillage
d'arguments. Lecture latérale : temps moyen passé à juger chaque site, rapporté à l'asymétrie de Brandolini (rien
d'enregistré). Grand test, Impartialité : so-notes-primaire réécrit en appel à la tradition, so-vacances-ete étiqueté
correlation.

## 7 décembre 2026 : prédiction annoncée (« Trouver la règle »)

Deux boutons de test : « j'attends oui » ou « j'attends non ». Le journal dit si la prédiction est confirmée ou
démentie ; le bilan compte les tentatives de réfutation (« non » attendu) et les prédictions démenties. Propositions
de pré-réfutation contre-vérifiées (5 procédés retenus, 1 rejeté), à intégrer aux pièces après relecture.
