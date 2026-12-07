# « La pièce du jour » : journal

Pour reprendre dans une nouvelle session : lire `CLAUDE.md`, ce journal (« État » d'abord), puis le lot en cours dans
`tests/piece-plan.md` et `tests/piece-brief.md`. Catalogue et seuils : `tests/piece-a-relire.md`.

## État

| Lot | Branche | Pull request | État |
|---|---|---|---|
| P0 — Cadrage | `piece/p0` | #26 | brief, plan, journal, catalogue |
| P1 — Moteur (niveaux 1 à 4) | `piece/p1` | #43 | moteur, données, banc `piece-moteur` (91/91), français et anglais ; rien de visible (`PIECE_VISIBLE = false`) |
| P2 — Jeu et contre-expertise | `piece/p2` | #44 | interface, six habillages, contre-expertise, banc `piece` (46/46, quatre configurations) ; route sur la copie d'essai seulement |
| P3 — Intégration | `piece/p3` | voir la branche | accueil, programme du jour, points, maîtrise, niveau automatique, trois clés (schémas, fusion), atelier, archives, pièce libre, raccourci P, article du guide ; banc `piece` 61/61 |
| P4 — Profondeur (niveau 5, manques, tableau, distinctions) | `claude/audit-experience-esprit-critique-q06lz7` | #148 | fait (simpson écarté) |
| P5 — Finitions | `claude/audit-experience-esprit-critique-q06lz7` | #148 | fait |

## Écarts entre le brief et le code (lecture au commit `f6a618c`, 14 novembre 2026)

1. **Grand test déjà publié.** `GRAND_TEST_VISIBLE = true` (`static/grand-test.js:12`) et `RELECTURE_GT.relu = true`
   (`static/grand-test-donnees.js:20`, relecture du 1er novembre). Le modèle du drapeau reste valable, mais la ligne
   `sed` de `tests/lancer.sh` qui passe `GRAND_TEST_VISIBLE` de `false` à `true` ne change plus rien. Pour la pièce,
   même mécanisme : `sed` sur la ligne exacte `const PIECE_VISIBLE = false;` vers une copie `static/_piece-essai.js`,
   et un banc qui vérifie que la version publiée garde `false`.
2. **`fr()` est dans `ateliers.js`**, pas dans `app.js` : chargé avant les scripts de la pièce, utilisable au chargement.
3. **`elisions()` et `elision()` sont des constantes de `grand-test.js`** (lignes 581 et 584), pas des outils
   partagés. Les scripts de la pièce, chargés après, pourraient les appeler, mais cela lierait la pièce au Grand
   test. Décision au lot P1 : les déplacer dans `ateliers.js` (à côté de `fr()`) si la pièce en a besoin, plutôt que
   les recopier.
4. **`grapheBarres()` et `grapheCourbe()`** (`static/perception.js:773` et `796`) rendent un seul `<svg role="img">`
   avec un nom accessible fixe. On ne peut pas y poser de contrôles (axe, tracé, légende). Décision pour P2 : le
   dessin reste une image, et les sous-zones sont des boutons HTML superposés dans l'ordre de lecture, placés par
   variables CSS (`setProperty`). Aucune fonction de dessin pour le pictogramme : à écrire en P2 avec `svg()`.
   `grapheCourbe()` sait déjà tracer un axe droit (`options.axeDroit`) et un axe inversé (`options.inverse`).
5. **`entier()` de `perception.js`** (ligne 823) est une constante globale qui tire avec `Math.random()`. Elle n'est
   pas réutilisée : la pièce tire ses valeurs avec `generateur(graine)`.
6. **Niveau automatique.** `suivrePartie()` (`static/niveaux.js:49`) juge une seule partie (≥ 80 % : monte ; < 50 % :
   descend). Le brief demande la moyenne des trois dernières pièces jouées à ce niveau, avec les mêmes seuils. C'est
   une règle propre à la pièce, une par jour (une seule partie serait trop sensible au hasard). Elle sera écrite dans
   `piece.js` et enregistrée par `enregistrerNiveau()`, sans toucher à `suivrePartie()`.
7. **Correction de 0,5 du débat truqué** : écrite directement dans `debattre.js:861`, pas dans une fonction. Elle sera
   factorisée (P3) en une fonction `tauxCorriges(detections, n, faussesAlertes, m)` appelée par les deux jeux.
8. **`defiJour` n'a pas de règle dans `REGLES_FUSION`** (`static/coffre.js:94`) : la valeur la plus récente gagne.
   Les trois clés de la pièce auront chacune leur règle, comme le brief le demande.
9. **Bancs hors navigateur.** `tests/lancer.sh` lance `tests/grand_test_<banc>.py` pour les bancs `calculs`,
   `familles` et `banques`. Le banc `piece-moteur` (`tests/piece_moteur.py`) demande sa propre ligne. Dans
   `verifier.yml`, il ira dans le travail rapide (hors navigateur) et `piece` dans celui des navigateurs.
10. **Classe CSS `piece` déjà prise** (`perception.js:263`, pile ou face) ; `rangee-pieces` existe aussi dans
    `style.css`. Les classes de la pièce du jour porteront le préfixe `pdj-`, pour éviter tout conflit avec ces
    deux noms.
11. **`--c-clair`** n'est pas un jeton de `:root`. C'est une couleur dérivée de `--c` par `color-mix`
    (`style.css:495`), déjà employée par les cartes. On l'utilise telle quelle, sans compter de jeton nouveau.
12. **`DESIGN.md`, « Graphiques »** interdit le double axe et les barres qui ne partent pas de zéro dans les
    graphiques du site. Les figures trompeuses de la pièce sont des pièces à conviction, comme celles de l'atelier
    « Graphiques trompeurs », et sont toujours étiquetées « Document fictif ». Leur version rectifiée suit la règle.
    La section « La pièce du jour » de `DESIGN.md` (P2) le dira explicitement.
13. **Stock du défi vérifié** : 40 + 68 + 32 + 15 = 155 questions de niveau 2 ou plus (chargement de `donnees.js` et
    `jeux-donnees.js` sous Node). La simulation de répétition (5 sur 10 au 7e jour) n'a pas été refaite.
14. **Ordre de chargement** : `grand-test*.js`, `illusions.js` et `tirage.js` sont chargés avant `progression.js` et
    `graphiques.js`. Les trois scripts de la pièce iront juste après `graphiques.js`, avant `profil.js`. `profil.js`
    pourra alors appeler la pièce dans ses fonctions pour l'onglet du tableau des procédés.
15. **`MAITRISE_JEUX`** : un banc échoue si un atelier de `tousLesAteliers()` n'y figure pas. L'atelier `piece` et son
    entrée `MAITRISE_JEUX.piece` entreront donc dans le même commit (P3).
16. **Fiches liées** : les 23 identifiants du catalogue existent dans `INDEX`, avec le bon type (`biais:` pour les
    lignes < 1024 de `donnees.js`, `sophismes:` au-delà). L'atelier `graphiques` existe (`ateliers.js`).

## Décisions et hypothèses

- **Procédé retiré : `offre-leurre`.** On peut constater sur la page qu'une offre est dominée par une autre, mais pas
  qu'elle a été « placée là pour en avantager une autre » : c'est une intention, non décidable. Le procédé est retiré
  du service ; la fiche `biais:leurre` reste liée à un leurre du catalogue (« trois offres honnêtes »).
- **`precision-illusoire` ne vit qu'entre n = 400 et n = 1 500.** Plus bas, il entrerait dans la marge interdite de
  `petit-echantillon` (30 < n < 400) et les deux procédés seraient confondus. À ces effectifs, l'échantillon est
  suffisant, mais la marge d'erreur (± 2,5 à ± 5 points) rend absurde un pourcentage au centième.
- **Procédés sans paramètre** (rhétorique, `sans-temoin`, `post-hoc`…) : l'intensité règle la discrétion de la preuve
  (forte : dans la même zone ou la zone voisine ; moyenne : ailleurs dans le corps ; faible : dans les petites lignes,
  la méthode ou la fiche technique). La preuve reste toujours affichée, lisible et dans le nom accessible.
- **Une zone porte au plus un procédé**, sauf la figure au niveau 4 et plus (deux procédés, sur deux sous-zones
  différentes). Les paires de procédés qui se disputent la même zone (le titre causal, par exemple) sont déclarées
  incompatibles.
- **`temoignage`** exige qu'aucune donnée d'ensemble ne figure sur la pièce : il est incompatible avec toute figure,
  tout tableau et tout chiffre-clé. Il ne se pose donc que sur une publicité ou une publication de réseau sans visuel
  chiffré.
- **`source-absente` et le manque « source »** s'excluent sur une même pièce : vague, la zone existe ; manquante, elle
  n'existe pas.
- **Effet sur le verdict.** Une exagération graphique dont le sens est exact (`axe-tronque`, `pictogramme`) n'a aucun
  effet : la conclusion « a augmenté » reste établie. Les gabarits de conclusion n'emploient donc jamais d'adjectif
  d'ampleur (« explose ») quand une figure porte un de ces deux procédés. C'est le titre qui l'emploie, et c'est lui
  qu'on marque.
- **Noms inventés.** Pour éviter toute homonymie avec une commune, une marque ou un média réels : aucun nom propre de
  lieu, de produit, d'entreprise ni de rédaction (« la ligne 7 », « l'application de révision », « la rédaction »).
  Seuls les comptes du réseau fictif et les témoins portent un nom : un prénom seul, ou un pseudonyme fait de deux
  noms communs (« Ruelle_Verte »). Tous sont listés dans `tests/piece-a-relire.md`.
- **Mondes retenus pour P1** : huit des douze du vivier (ligne 7, radar, application de révision, infusion, club de
  course, rue piétonne, cantine, fournisseur d'électricité). La jeune entreprise, le lycée, la médiathèque et le
  portique antivol attendent P4 : la rotation et le banc tiennent avec huit, et chaque monde ajouté demande ses
  groupes nominaux en deux langues. `simpson` et `circulaire` n'apparaissent qu'au niveau 5 (P4).
- **Procédés en service en P1 : 25 sur 34** (`PIECE_PROCEDES`). Les neuf autres du catalogue (dont
  `precision-illusoire`, `pictogramme`, `temoignage`) attendent P4, avec leurs gabarits.
- **Rotation (P1).** Le format suit un cycle mélangé par niveau ; le procédé principal est, parmi ceux que ce format
  accepte, celui qui attend depuis le plus longtemps ; le monde suit son propre cycle, sans reprendre celui de la
  veille avec le même format. Les jours sont simulés depuis `PIECE_JOUR_UN − 60` (≈ 4 ms par pièce, mémoire par
  niveau). Les procédés principaux des six jours précédents passent en dernier dans le tirage des pièges secondaires :
  jamais le même ensemble à moins de sept jours.
- **Leurres.** Un monde n'est retenu que s'il laisse assez de zones de leurre distinctes pour le minimum du niveau
  (`pieceLeurresPossibles`) ; un essai qui n'en place pas assez est rejeté. Ajouts au catalogue : « ton vif » sur le
  bandeau du bulletin, « source datée » sur le sondage, l'étude et la publication, « expert du domaine » en réponse
  sur la publication.
- **Prix.** Quand la même combinaison (format, monde, procédé) revient, le prix avance d'un cran dans la fourchette du
  produit : deux publicités du jour ne peuvent pas être identiques (le banc l'exigeait au niveau 1, où la pièce n'a que
  quatre zones). La boîte d'infusion passe à cinquante sachets, de 6 à 16 €.
- **Relu (P2, fermé le 3 décembre 2026) :** `post-hoc` pouvait dire « en baisse de 31 % : c'est bien la preuve que ça
  marche » sur une mesure dont la hausse est souhaitable (adhérents du club). Les mondes dont la baisse est un succès
  portent `baisseVoulue` (radar, cantine, portique) ; une évolution défavorable donne « la preuve que ça ne marche
  pas » (un détracteur dans le bulletin), et une variation sous 3 % donne « rien n'a bougé » au lieu de « en baisse de
  0 % ». Corrigés au passage, deux accords avec une mesure au pluriel (« les ventes … est », « de combien les ventes
  … a-t-il varié »).
- **P2, figure de la brève.** La figure a trois zones (axe, tracé, légende) ; le moteur peut n'en garder qu'une
  partie. Les parties non retenues sont gardées dans `piece.decor` et dessinées sans être touchables : elles sont
  saines par construction (toute zone piégée, tolérée ou leurre est retenue). Rien ne change pour les pièces.
- **P2, écarts avec le brief (§ 6).** Annotations dans le flux, sous la zone, à toutes les largeurs (pas en marge
  reliée par un filet sur ordinateur) ; figure trompeuse et figure honnête par retournement à toutes les largeurs (pas
  côte à côte). « Ce qui sépare » d'un voisin : la phrase « ce qui trompe » du procédé confondu, précédée de « ≠ »
  (le catalogue n'a pas de phrase par paire). Image à partager (1 080 × 1 350) : P3, avec la carte de l'accueil.
  Le banc ne peut pas presser de touches réelles : il vérifie que chaque contrôle est un bouton natif (Tab, Entrée,
  Espace) et joue au pointeur.
- **P2, « Une seule tentative par jour », correction après rechargement, schémas des clés** : avec l'enregistrement
  (P3). En P2, la partie vit en mémoire : un détour par une fiche la retrouve (« Revenir à la partie »).
- **P3, part de hasard.** Banc `piece-moteur`, 300 pièces par niveau : joueur au hasard 0,20 / 0,11 / 0,14 / 0,09 ;
  joueur « Rien à signaler » 0,00 / 0,28 / 0,23 / 0,14 (niveaux 1 à 4). Le pire des deux, tous niveaux : 0,28, d'où
  `MAITRISE_JEUX.piece = ["debattre", "note", 0.28]` (posé par `piece-interface.js` avec l'atelier, drapeau levé).
- **P3, écarts.** L'atelier propose une pièce libre à la fois (pas une partie de trois) ; ses records sont ceux de
  `noterPartie` par niveau. Niveau maximal 4 jusqu'au lot P4 (`NIVEAUX_MAX.piece`). Étalonnage : source de points
  `piece-etalonnage` (barème du quiz, relevé exact ou non), trois fois par jour au plus.
- **P3, décompte des ateliers.** Les textes fixes (« 51 ateliers » : `index.html`, `en/index.html`, README, générateur
  des pages fixes) décrivent le site publié ; l'atelier n'existe qu'avec le drapeau levé. À la bascule : passer à 52
  partout, régénérer les pages fixes (`tests/pages/generer_pages.py`), et adapter les bancs qui comptent les ateliers.
- **P3, `tauxCorrige(k, n)`** (`niveaux.js`) : la correction de 0,5 du débat truqué et du Grand test, factorisée ; le
  tableau des procédés (P4) s'en servira pour H et F.
- **Part de hasard `c`** : calculée en P3, par simulation sur le moteur (joueur au hasard ; joueur qui répond toujours
  « Rien à signaler »).
- **P4, partie bornée (1er décembre 2026).** Onglet « Procédés » du profil (`pieceTableauProcedes`) : un point par
  procédé en service, la forme dit l'état (pointillé, cercle, disque), le texte aussi ; « Votre angle mort » parmi les
  procédés rencontrés trois fois au moins, avec H (procédé) et F (leurres touchés), corrigés par `tauxCorrige`. F n'est
  pas tenu par procédé : une fausse alerte porte sur une zone saine, pas sur un procédé, et `pieceBilan` ne garde que les
  leurres. Quatre distinctions du brief, calculées sur `pieces` ; glyphes dans `GLYPHES_DISTINCTIONS`. Étape
  `a:piece` avant le quiz ciblé d'« Info ou intox » et des « Chiffres qui trompent » : elle décale l'indice du quiz
  ciblé, ce qui peut recréditer une fois ses points d'étape (`etape-parcours`, clé par rang) ; écart accepté. Tout est
  inscrit seulement si `PIECE_VISIBLE`.
- **P4, manques (1er décembre 2026).** `PIECE_MENTIONS` (`piece-donnees.js`) : quatre mentions exigées en service
  (source, financeur, effectif, dates), chacune liée à une zone par format et dotée d'un effet sur le verdict, celui du
  procédé voisin ; écarts au tableau du § 4.4 notés dans `tests/piece-a-relire.md` (« période », « base du chiffre »,
  « comparaison », « question exacte » ne sont pas en service). Au niveau 4 (`manques: [0, 1]`), une pièce piégée peut
  omettre une mention : tirée avant les leurres (sinon le leurre « source datée » prenait presque toujours la source),
  jamais sur une zone de piège, de preuve, clé ou de conclusion ; une mention omise compte dans le nombre de zones. Toutes
  les autres mentions du format sont gardées. Interface : « Il manque quelque chose » ouvre la liste de toutes les
  mentions du format (jamais seulement les absentes) ; notation : un manque compte dans P, signalé il est trouvé et
  nommé, signalé à tort c'est une fausse alerte ; la contre-expertise dit ce que la mention aurait porté.
  `pieceJour.reponse.m` (schéma étendu, clé facultative : les réponses déjà enregistrées restent valides). Pièces du
  jour du niveau 4 avec un manque : 31 sur 365 (la publication de réseau n'a pas de mention exigée, et la source du
  bulletin sert presque toujours de leurre). Bancs `piece-moteur` (96 vérifications) et `piece` étendus.
- **P4, niveau 5 : le dossier (1er décembre 2026).** `pieceDossier()` (`piece.js`) : deux feuilles de formats
  différents sur la même vérité (même monde ; la seconde reçoit la vérité de la première, ses pièges ne peuvent pas en
  exiger un autre profil), chacune fabriquée par `essaiPiece()` avec les règles par feuille de `PIECE_NIVEAUX[5]`
  (6 à 8 zones, 0 ou 1 piège ordinaire, 1 ou 2 leurres, 0 ou 1 manque). Un procédé « dossier » sur toute pièce piégée,
  posé sur la première feuille et prouvé par la seconde, dont la zone est réservée (ni piège, ni leurre, ni manque) :
  `circulaire` (les deux sources se citent ; marquer l'une ou l'autre moitié trouve le piège, une seule fois : `z.aussi`)
  et `citation-tronquee` (citation coupée ; la phrase entière dans l'autre pièce). `simpson` écarté (aucun tableau par
  groupe dans les formats). Paires de formats : celles que le procédé accepte et dont les questions « Chiffrer »
  diffèrent (brève et publication poseraient la même). Choix du jour : `pieceChoixDossier()`, procédé « dossier » en
  rotation, principal ordinaire par attente comme aux niveaux 1 à 4, paire et monde en rotation sans répéter la veille.
  « Nommer » propose toute la famille ; « Chiffrer », une question par feuille (choix, puis saisie libre) ; « Conclure »
  porte sur le dossier. Interface : les deux feuilles l'une sous l'autre (`pdj-dossier`), étiquetées « Pièce 1 sur 2 :
  brève… » ; retournement des deux. `NIVEAUX_MAX.piece` passe à 5. Notation réécrite sans changer les niveaux 1 à 4 :
  fausses alertes, puis pièges trouvés avec le meilleur nom donné (la boucle a deux moitiés).
  Écart au § 4.7 : leurres 2 à 4 en tout (3 à 4 demandés), pièges ordinaires 0 à 2 plus le procédé « dossier »
  (1 à 3 sur une pièce piégée ; 0 à 4 demandés). Bancs : `piece-moteur` (120 vérifications, 3 000 dossiers libres et
  365 du jour : non-ambiguïté, un procédé « dossier » prouvé par la seconde feuille, rotation, oracle des deux
  questions, part de hasard 0,17 au pire), `piece` (dossier joué en marquant la seconde moitié de la boucle).
  Temps : premier dossier du jour ≈ 50 ms dans le conteneur de la session (Node 22 ; rotation simulée depuis
  `PIECE_DEBUT_ROTATION`, paires acceptées gardées en mémoire), les suivants ≈ 2 ms, un dossier libre ≈ 0,5 ms.
  Tailles : `piece.js` 73 Ko (22 Ko compressé), `piece-donnees.js` 29 Ko, `piece-interface.js` 59 Ko.
- **P5, finitions (1er décembre 2026).** Anglais relu sur les 527 paires des trois dictionnaires (aucun texte resté
  en français ; noms des formats harmonisés dans les sources circulaires ; « Goal … over » corrigé en « on ») et sur un
  dossier rendu en anglais. `tests/piece-a-relire.md` complété : tous les textes et gabarits, français et anglais, tirés
  des dictionnaires. Contrôle visuel : dossier à 390 px clair et 1 280 px sombre, manques à 390 px clair et sombre,
  regardés ; deux défauts corrigés (« de un spécialiste », deux réponses du même compte). `CLAUDE.md` à jour. Textes
  nouveaux des lots P4 et P5 (mentions, procédés « dossier ») : relus par le propriétaire le 1er décembre, après leur
  ajout (`tests/piece-a-relire.md`, sections « Mentions manquantes » et « Procédés réservés au niveau 5 »).
- **Pré-réfutation (8 décembre 2026, branche `piece-pre-refutation`).** Cinq procédés tirés des techniques de Bad News
  (2019) et des vidéos de Roozenbeek et al. (2022), contre-vérifiés (`tests/propositions-pre-refutation.md`) :
  `attaque-source`, `contradiction`, `bouc-emissaire`, `intention-cachee` (publication seulement) et `faux-compte`
  (procédé « dossier »), trois leurres, `PIECE_VERSION` 2. Écarts et décisions : `tests/piece-a-relire.md`, § 10, à
  relire par le propriétaire (`RELECTURE_PIECE` inchangé). Deux réglages du moteur : un principal des six jours
  précédents n'est plus pris en piège secondaire ; au niveau 5, un principal n'est retenu que si sa feuille peut encore
  recevoir ses leurres hors de la zone du procédé « dossier » (sinon il était abandonné, et deux dossiers proches se
  ressemblaient).

## Mesures

- P1 (16 novembre 2026, Node 22, Mac du propriétaire) : génération d'une pièce du jour ≈ 4 ms (rotation simulée
  comprise) ; banc `piece-moteur` ≈ 5 s. Tailles : `piece.js` 55 Ko, `piece-donnees.js` 25 Ko,
  `en/dico-piece.js` 10 Ko, `en/dico-piece-donnees.js` 18 Ko (108 Ko au total, sous les 150 Ko).
- À faire en P3 : premier affichage de l'accueil, avant et après.
