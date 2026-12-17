# Clarté des énoncés des ateliers : relecture du 7 décembre 2026

Relecture du 7 décembre ; corrections appliquées le même jour sur la branche `clarte-ateliers` (statut sous chaque constat : [x] appliqué, [ ] non appliqué). Cette relecture fait suite à l'abandon d'un visiteur
devant un énoncé ambigu du quiz (listes d'adjectifs inversées, référent flou, listes incomplètes).

**Périmètre.** Énoncés, consignes, options et explications des ateliers, dans ces fichiers :
`static/experiences.js`, `static/jeux-donnees.js`, `static/raisonner.js`, `static/pratiques.js`, `static/debattre.js`,
`static/chiffres.js`, `static/grand-test-donnees.js` (avec les gabarits des générateurs de `static/grand-test.js`, où
vivent les phrases des familles B) et `static/piece-donnees.js`. Les fiches et les situations du quiz n'en font pas
partie : elles ont été relues dans `tests/clarte-situations.md`.

**Volume relu.** Environ 1 000 énoncés :
- `experiences.js` : 32 CRT, environ 50 problèmes, 13 expériences de pensée, Wason, THOG et 2-4-6 ;
- `jeux-donnees.js` : environ 150 questions MONDE, environ 140 VRAI_FAUX, environ 100 citations, plus étalonnage, ancres et Fermi ;
- `raisonner.js` : 37 syllogismes et les études à noter ;
- `pratiques.js` : survivants, 23 situations « qui doit prouver », 13 sites, mécanismes, démontage ;
- `debattre.js` : 8 débats, environ 45 réparations, 16 reformulations, prémisses ;
- Grand test : une trentaine de familles, environ 140 affirmations VF, 130 expositions, 10 questions de société, 40 cartes ;
- Pièce du jour : formats, mentions, procédés et leurres.

**Classement.** Les constats vont du plus gênant (la réponse attendue dépend d'une lecture que l'énoncé n'impose pas,
ou la consigne contredit la correction) au moins gênant (une précision qui manque sans changer la réponse). Les
réécritures proposées ne changent ni un fait, ni une source, ni une réponse attendue.

---

## 1. Gênant : la consigne ou la lecture décide de la réponse

### 1.1 `static/debattre.js:1114`, `:1145`, `:1254` (et le commentaire `:267`) : atelier « Réparer l'argument »
**Problème.** La consigne promet que la bonne réécriture « garde la conclusion ». Or beaucoup de réponses attendues
(`rep`) changent la conclusion ou la renversent : ignorance, continuum, nirvana, vrai-ecossais,
definition-persuasive, pente-glissante, homme-de-paille, equivoque, generalisation-hative, tu-quoque, genetique,
association, hors-contexte, question-piege. Un joueur qui applique la consigne à la lettre élimine la bonne réponse.
Ce qui distingue vraiment `rep` de `concl`, c'est la raison valable.
- Avant (résumé) : « Parmi quatre réécritures, trouvez celle qui garde la conclusion et corrige le raisonnement. »
- Après : « Parmi quatre réécritures, trouvez celle qui corrige le raisonnement : elle appuie la conclusion, ou une conclusion plus juste, sur une raison valable. »
- Avant (consigne) : « Quelle réécriture le répare ? »
- Après : « Quelle réécriture le répare, en appuyant sa conclusion sur une raison valable ? »
- Avant (bilan, l. 1254) : « Une réparation garde la conclusion et lui donne un appui légitime… »
- Après : « Une réparation donne à la conclusion, ou à une conclusion plus juste, un appui légitime… »
- Explication du choix `concl` : préférer « renonce à ce que l'argument voulait établir, sans apporter de raison ».
- [x] **Appliqué** (FR et EN) : résumé, consigne et bilan reformulés comme proposé ; libellé `concl` « Changement de conclusion » devenu « Conclusion abandonnée » et son explication « …sans apporter de raison : rien n'est réparé. » Le commentaire de code l. 267 (« garde la conclusion ») n'est pas modifié (hors texte affiché).

### 1.2 `static/grand-test.js:794` : famille `b-echantillon`
**Problème.** « cette proportion » n'a pas d'antécédent : le texte dit seulement que chacun choisit « une fois sur deux ».
- Avant : « Sur une année, où compte-t-on le plus de jours où cette proportion dépasse {seuil} % ? »
- Après : « Sur une année, où compte-t-on le plus de jours où plus de {seuil} % des {unites} {evenement} ? »
  (par exemple : « …où plus de 60 % des clients choisissent un thé plutôt qu'un café ? » ; il faut alors conjuguer
  `evenement` au pluriel, ou écrire « …où la part des {unites} qui {evenement} dépasse {seuil} % ? », qui garde le singulier).
- [x] **Appliqué** (FR et EN), forme retenue (sans accord à faire sur `evenement`) : « Sur une année, où compte-t-on le plus de jours où plus de {seuil} % des {unites} de la journée font ce choix ? »

### 1.3 `static/grand-test.js:818` : famille `b-risque-relatif`
**Problème.** « concernés » se lit de deux façons : exposés au facteur, ou déjà touchés par l'événement. La réponse attendue suppose la première lecture.
- Avant : « Pour 10 000 {population} concernés, combien de cas en plus faut-il attendre ? »
- Après : « Sur 10 000 {population} exposés à ce facteur, combien de cas de plus que sans lui faut-il attendre ? »
- [x] **Appliqué** (FR et EN), forme retenue (« exposés » ne s'accordait pas avec « voitures ») : « Si 10 000 {population} sont dans cette situation, combien de cas de plus faut-il attendre que sans elle ? »

### 1.4 `static/jeux-donnees.js:852` : VRAI_FAUX `fuseaux`
**Problème.** La réponse « vrai » ne tient qu'en comptant l'outre-mer, ce que l'explication précise et l'énoncé non. Un joueur qui pense à la France métropolitaine (un seul fuseau) répond « faux » avec raison.
- Avant : « La France est le pays qui compte le plus de fuseaux horaires. »
- Après : « Outre-mer compris, la France est le pays qui compte le plus de fuseaux horaires. »
- [x] **Appliqué** (FR et EN).

### 1.5 `static/jeux-donnees.js:895` : VRAI_FAUX `big-ben`
**Problème.** La réponse « faux » repose sur le sens strict (Big Ben est la cloche), alors que l'explication admet que la tour est couramment appelée ainsi. Sans « au sens strict », « vrai » se défend.
- Avant : « Big Ben est le nom de la tour de l'horloge du palais de Westminster, à Londres. »
- Après : « Au sens strict, Big Ben est le nom de la tour de l'horloge du palais de Westminster, à Londres. »
- [x] **Appliqué** (FR et EN).

### 1.6 `static/experiences.js:1256` : statuts des citations (atelier des citations, `CITATIONS` de `jeux-donnees.js`)
**Problème.** Le libellé « Authentique : bien de cet auteur » contredit plusieurs explications. Pour `churchill`, `king-arc` et `roosevelt-baton`, la personne a prononcé les mots, mais en citant explicitement quelqu'un d'autre ou un proverbe. Pour `einstein-des`, l'explication dit « authentique sur le fond ». Par ailleurs, rien n'explique au joueur la frontière entre « Déformée » et « Inventée ou mal attribuée » : les paraphrases `voltaire` et `darwin` sont classées « apocryphe », `machiavel` est classée « déformée », et `watson-ordinateurs` est classée « apocryphe » alors que la source (IBM) la décrit comme la déformation d'une phrase réelle.
- Avant : « Authentique : bien de cet auteur »
- Après : « Authentique : il l'a bien dit ou écrit »
- À décider par le propriétaire : une phrase de consigne qui fixe le critère, par exemple « Déformée : il a dit quelque chose d'approchant, mais pas ces mots » / « Inventée ou mal attribuée : il n'a rien dit de tel ». Le classement des quatre citations nommées est ensuite à revoir. Ce n'est pas une réécriture : ces classements doivent être revérifiés sur les sources.
- [x] **Tranché** (PR #203) : quatrième statut « Empruntée » (« il reprenait une formule plus ancienne ») ; libellé
  actuel « Authentique : la formule est de lui » (`static/experiences.js`).

### 1.7 `static/pratiques.js:171` : consigne de l'atelier des survivants
**Problème.** « Qu'est-ce qui explique le mieux cette impression ? » ne désigne pas la faute du raisonnement. Pour l'item des échecs (l. 69), l'option 0 (« les milliers d'heures d'entraînement… ») explique réellement l'observation. La réponse attendue, elle, critique la conclusion « commencer tôt suffit ».
- Avant : « Qu'est-ce qui explique le mieux cette impression ? »
- Après : « Quelle remarque montre le mieux le défaut de ce raisonnement ? »
- [x] **Appliqué** (FR et EN).

### 1.8 `static/grand-test-donnees.js:600` : famille `c-causalite-inverse`
**Problème.** La question frôle la double négation (« ne permet-elle pas d'écarter »). Et le leurre (« Avoir des amis fait sortir ») est lui aussi une explication que l'enquête ne permet pas d'écarter : la question a donc deux bonnes réponses au sens strict.
- Avant : « Quelle explication l'enquête ne permet-elle pas d'écarter ? »
- Après : « Laquelle de ces remarques est fondée ? »
- [x] **Appliqué** (FR et EN).

### 1.9 `static/pratiques.js:1283-1284` : légende des verdicts de la lecture latérale
**Problème.** Le site du fabricant de trottinettes (l. 1206, verdict attendu « Engagé ») affirme « les plus sûres du marché », ce que l'essai comparatif dément (sixième sur douze). Il répond donc aussi à la définition de « Peu fiable » (« ce qu'elle avance est faux »).
- Avant (Engagé) : « elle défend une position ou un intérêt, sans le cacher : utile, mais à croiser. »
- Après : « elle défend une position ou un intérêt, sans le cacher ; elle peut exagérer : utile, mais à croiser. »
- Avant (Peu fiable) : « elle cache qui elle est ou qui la paie, ou ce qu'elle avance est faux. »
- Après : « elle cache qui elle est ou qui la paie, ou ce qu'elle avance est inventé ou démenti. »
- [x] **Appliqué** (FR et EN).

### 1.10 `static/pratiques.js:516` : « Qui doit prouver ? », situation Mathilde et Bob
**Problème.** Cette situation est formulée comme celle de Sami et Clara (l. 514) : une affirmation, puis « Je ne crois pas » ou « Je n'y crois pas ». Pourtant la réponse attendue est inverse (1 au lieu de 0). Le critère qui tranche, une preuve déjà établie et publique, n'apparaît que dans l'explication.
- Avant : « Mathilde : « La Terre tourne autour du Soleil. » Bob : « Je n'y crois pas, prouve-le. » »
- Après : « Mathilde : « La Terre tourne autour du Soleil, comme l'établissent des siècles d'observations astronomiques. » Bob : « Je n'y crois pas, prouve-le. » »
- [x] **Appliqué** (FR et EN).

### 1.11 `static/experiences.js:505` : expérience de pensée `achille`
**Problème.** La question « Où est l'erreur ? » porte sur une conclusion que le texte n'énonce jamais. Le joueur doit deviner ce que Zénon en tire.
- Avant (fin du texte) : « …et ainsi de suite, à l'infini. »
- Après : « …et ainsi de suite, à l'infini. Zénon en conclut qu'Achille ne rattrapera jamais la tortue. »

---
- [x] **Appliqué** (FR et EN).

## 2. Moyennement gênant : une donnée ou une condition manque

### 2.1 `static/experiences.js:477` : expérience de pensée `tas`
**Problème.** Le texte s'arrête à « on arrive à un seul grain » sans énoncer la conclusion. L'option « le raisonnement est valide » renvoie pourtant à cette conclusion.
- Avant : « …En répétant l'opération, on arrive à un seul grain. »
- Après : « …En répétant l'opération, on arrive à un seul grain, qui devrait donc, lui aussi, être un tas. »
- [x] **Appliqué** (FR et EN).

### 2.2 `static/grand-test.js:804` : famille `b-regression`
**Problème.** « …qui ont le mieux réussi la première » : « la première » n'a pas d'antécédent féminin quand l'épreuve est masculine (« deux contrôles », « deux concours », « deux tests », « deux rallyes-photos »…).
- Avant : « …qui ont le mieux réussi la première. »
- Après : « …qui ont le mieux réussi la première épreuve. » (et « aux deux épreuves » à la fin du texte).
- [x] **Appliqué** (FR et EN) (avec « aux deux épreuves » ; anglais « first round », « both rounds »).

### 2.3 `static/jeux-donnees.js:754` : VRAI_FAUX `desert`
**Problème.** La réponse « faux » suppose qu'on compte les déserts polaires, ce que l'énoncé ne dit pas. Au sens courant (désert chaud), « vrai » se défend.
- Avant : « Le plus grand désert du monde est le Sahara. »
- Après : « Si l'on compte les déserts froids, le plus grand désert du monde est le Sahara. »
- [x] **Appliqué** (FR et EN).

### 2.4 `static/jeux-donnees.js:880` : VRAI_FAUX `neutrons`
**Problème.** « Un morceau de sucre de matière d'étoile à neutrons » se lit mal : un morceau de sucre fait de cette matière ?
- Avant : « Un morceau de sucre de matière d'étoile à neutrons pèserait environ un milliard de tonnes sur Terre. »
- Après : « Un volume de matière d'étoile à neutrons de la taille d'un morceau de sucre pèserait environ un milliard de tonnes sur Terre. »
- [x] **Appliqué** (FR et EN).

### 2.5 `static/grand-test-donnees.js:1542` et `:1562` : Impartialité, sophismes nommés dans le retour
**Problème.** Le retour affiche le nom de la fiche du sophisme (`ficheSophismeNom`, `grand-test-interface.js:665`), et deux étiquettes désignent une notion voisine :
- `so-notes-primaire`, argument « Les notes, c'est dépassé : on est au XXIe siècle. », étiqueté `tradition`. C'est l'appel à la nouveauté, l'inverse de l'appel à la tradition. La fiche « tradition » le mentionne, mais le retour affiche « appel à la tradition ».
- `so-vacances-ete`, argument « Les élèves des pays qui réussissent le mieux ont moins de vacances, donc c'est grâce à cela. », étiqueté `post-hoc`. Aucune succession dans le temps n'est en jeu : c'est une corrélation entre pays. L'étiquette juste serait `correlation`.
- Proposition : changer ces deux identifiants (`tradition` vers une mention « appel à la nouveauté (fiche : tradition) » si l'interface le permet ; `post-hoc` vers `correlation`). Cette décision revient au propriétaire, car c'est une donnée et non un texte.
- Moins net : `so-esport-olympique`, « Le jeu vidéo rend violent, donc… », étiqueté `generalisation-hative`. C'est une affirmation sans preuve, pas une généralisation tirée de quelques cas. `so-changement-heure`, « On a toujours trouvé ça pénible… », étiqueté `emotion`, se reconnaît mal comme un appel à l'émotion.
- [x] **Appliqué le 7 décembre 2026, accord du propriétaire** : so-notes-primaire réécrit en appel à la tradition, so-vacances-ete étiqueté correlation.

### 2.6 `static/experiences.js:70` : CRT `aiguilles`
**Problème.** « en 24 heures à partir de minuit » ne dit pas si les deux minuits comptent. La réponse 22 suppose qu'on compte celui du début et pas celui de la fin.
- Avant : « Combien de fois, en 24 heures à partir de minuit, la grande et la petite aiguille… »
- Après : « Combien de fois, de minuit inclus à minuit suivant exclu, la grande et la petite aiguille… »
- [x] **Appliqué** (FR et EN).

### 2.7 `static/grand-test-donnees.js:997` : VF `vf-objet-avion`
**Problème.** « à la verticale du point où il a été lâché » peut se lire « sous l'avion », ce qui serait vrai sans air, comme l'explication l'admet elle-même. L'énoncé ne dit pas qu'il s'agit du point fixe au sol.
- Avant : « …tombe à la verticale du point où il a été lâché. »
- Après : « …touche le sol juste à la verticale de l'endroit, fixe, où il a été lâché. »

---
- [x] **Appliqué** (FR et EN).

## 3. Peu gênant : précision ou cohérence locale

### 3.1 `static/experiences.js:46` : CRT `deux-plants`
- Avant : « …combien de jours aurait-il fallu ? »
- Après : « …combien de jours aurait-il fallu pour couvrir le lac ? »
- [x] **Appliqué** (FR et EN).

### 3.2 `static/experiences.js:52` : CRT `escargot`
**Problème.** Le texte ne dit pas que l'escargot part du pied du mur.
- Avant : « Un escargot grimpe le long d'un mur de 10 m. »
- Après : « Un escargot part du pied d'un mur de 10 m et grimpe le long de celui-ci. »
- [x] **Appliqué** (FR et EN).

### 3.3 `static/experiences.js:318` : problème `factorielle`
**Problème.** L'explication parle des « deux groupes », que seul le résultat présente : le joueur qui lit l'explication avant le résultat ne sait pas de qui il s'agit. Il faut introduire les deux groupes (« ceux qui ont vu 1 × 2 × … et ceux qui ont vu 8 × 7 × … ») dans l'explication.
- [x] **Appliqué** (FR et EN) : « Dans l'étude, les estimations restent très en dessous dans les deux ordres, et plus encore quand le produit commence par les petits nombres. »

### 3.4 `static/jeux-donnees.js:802` : VRAI_FAUX `dinosaures-humains`
**Problème.** « non aviens » n'est pas défini.
- Après : « Les premiers humains ont côtoyé des dinosaures non aviens (tous les dinosaures sauf les oiseaux). »
- [x] **Appliqué** (FR et EN).

### 3.5 `static/jeux-donnees.js:862` : VRAI_FAUX `chimborazo`, explication
**Problème.** « à plus de 2 072 m de plus du centre » est mal construit.
- Après : « son sommet est plus de 2 072 m plus loin du centre de la Terre que celui de l'Everest ».
- [x] **Appliqué** (FR et EN).

### 3.6 `static/jeux-donnees.js:41` : MONDE `scolarite`
**Problème.** La question dit « hommes de 30 ans », l'explication « 25 à 34 ans ».
- Après : « Dans le monde, les hommes de 25 à 34 ans ont passé en moyenne 10 ans à l'école. Et les femmes du même âge ? »
- [x] **Appliqué le 17 décembre 2026** (FR et EN) : « Dans le monde, les hommes de 25 à 34 ans ont passé en moyenne 10 ans à l'école. Et les femmes de 25 à 34 ans ? » La question donne la tranche des données et de l'explication ; chiffres, options et source inchangés ; un commentaire rappelle le « 30 ans » de Gapminder (milieu de la tranche).

### 3.7 `static/jeux-donnees.js:592` : ETALONNAGE `chromosomes`
**Problème.** Les cellules sexuelles en ont 23.
- Après : « Nombre de chromosomes d'une cellule humaine (hors cellules sexuelles) ».
- [x] **Appliqué** (FR et EN).

### 3.8 `static/pratiques.js:970` : atelier « Démonter un argument »
**Problème.** Le bouton s'appelle « Conclusion », mais les explications disent « la thèse » : la même notion porte deux noms. Il faut employer « conclusion » dans les explications.
- [x] **Appliqué** (FR et EN) : « la thèse » devient « la conclusion » dans les neuf explications de l'atelier (l. 991-998 et 1091) ; « défendent une thèse » (lecture latérale, autre sens) est laissé.

### 3.9 `static/raisonner.js:503` : notation des études
- Avant : « Qualité de cette étude, de 1 à 7 ? »
- Après : « Qualité de la méthode de cette étude, de 1 à 7 ? » (on note la méthode, pas l'intérêt du sujet).
- [x] **Appliqué** (FR et EN).

### 3.10 `static/grand-test-donnees.js:149` : famille `a-presuppose`, surface Lorvan
**Problème.** Les temps se mélangent (« a-t-il été annulé l'an prochain »).
- Après : « Pourquoi l'édition de l'an prochain du festival de Lorvan a-t-elle été annulée ? »
- [x] **Appliqué** (FR et EN).

### 3.11 `static/grand-test.js:881` : famille `b-unites`
**Problème.** La question générique « Laquelle de ces quatre mesures est la plus grande ? » s'applique mal aux durées et aux volumes. Il faudrait utiliser le verbe de la surface quand il existe (« dure le plus longtemps », « contient le plus »).
- [x] **Appliqué le 15 décembre 2026** (FR et EN) : la question reprend le verbe de la surface (« Laquelle contient le plus ? »).

### 3.12 `static/grand-test-donnees.js` : famille `c-causalite-surcorrection`, surface des poulaillers
**Problème.** « la moitié suit une alimentation de poules » est maladroit et se comprend mal. Préférer « dans la moitié des poulaillers, les poules reçoivent… ».
- [x] **Appliqué** (FR ; l'anglais « a feed for hens » reste juste) : la surface devient « un régime alimentaire pour poules » (« la moitié suit un régime… »).

### 3.13 `static/grand-test-donnees.js:1663` : carte `ca-inattendu`
**Problème.** Le chiffre « 77,5 % des personnes interrogées » est donné sans population ni année, alors que les cartes voisines précisent « américaine, 2009 ».
- Après : « Dans une enquête américaine de 2009, 77,5 % des personnes interrogées pensaient… »
- [x] **Appliqué** (FR et EN).

### 3.14 `static/piece-donnees.js:204` : procédé `relatif-sans-absolu`, champ `trompe`
**Problème.** « l'écart réel est donné ailleurs » ne dit pas où.
- Après : « …: l'écart réel est donné dans les petites lignes. » (`petites-lignes` est la seule zone de preuve du format publicité.)
- [x] **Appliqué le 17 décembre 2026** (FR et EN) : « Une baisse de moitié d'un risque minuscule reste minuscule : seuls les nombres de cas, avec et sans, disent l'écart réel. » Le texte ne nomme plus de zone, il reste donc vrai dans tout format ; la note de correction nomme déjà la zone de preuve (« La preuve est ici : … »). Aujourd'hui le procédé n'existe qu'au format publicité (piège dans `chiffre-cle`, nombres sous l'astérisque dans `petites-lignes`).

---

## Remarques hors du périmètre (rien n'est à réécrire sans vérification)

Les deux points de sources ci-dessous sont **à trancher par le propriétaire** (non appliqués).

- `static/jeux-donnees.js:1410` (FERMI `deces-jour`) cite « 61 millions de décès en 2023 (OMS) », alors que MONDE `deces` s'appuie sur l'ONU 2024. Ce sont deux sources et deux années différentes pour la même grandeur : il faut vérifier qu'elles concordent.
- `static/jeux-donnees.js:826` (VRAI_FAUX `son-eau`) : l'explication ne fait que répéter l'énoncé (« beaucoup plus vite »). Un ordre de grandeur (vitesse dans l'eau et dans l'air) l'éclairerait, mais il faut d'abord le vérifier sur la source citée (NOAA). C'est à inscrire dans `tests/a-verifier.md` si on veut l'ajouter.
- Pièce du jour : aucun problème de clarté dans `PIECE_MENTIONS`, `PIECE_LEURRES` ni dans les autres champs `trompe` relus. La cohérence entre `axe-tronque` (barres seulement) et le leurre `courbe-non-nulle` a été vérifiée dans `piece.js` : elle est bonne.
- `static/chiffres.js` et `static/raisonner.js` (syllogismes, sujets d'études, problèmes de groupe) : aucun problème notable hormis 3.9.
