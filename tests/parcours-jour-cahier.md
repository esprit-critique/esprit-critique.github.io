# Cahier des charges : parcours du jour

Rédigé le 18 décembre 2026 par une conversation de réflexion (sans modification du code), à la demande du
propriétaire. Décisions du propriétaire avant rédaction : remplace les parcours thématiques sur l'accueil ; le
programme du jour reste ; environ 10 minutes ajustées au joueur ; recalculé chaque jour ; découverte fixe pour le
nouveau venu. Réponses du propriétaire aux questions de la section 7 : voir « Décisions » en fin de fichier.

## 1. Principe

Sur l'accueil, une carte « Votre parcours du jour » remplace l'action du parcours thématique et le bouton « Suivre un
parcours ». Le programme du jour reste en dessous, sans changement.

Le parcours compte 3 à 5 étapes (réviser, découvrir, s'entraîner) prises dans ce qui existe déjà : quiz, fiches,
ateliers. Il dure environ 10 minutes, ajustées au rythme mesuré du joueur.

Il est calculé une fois par jour, au premier besoin, puis gardé jusqu'au soir. Un parcours non fini n'est jamais
reporté : le lendemain, un nouveau parcours est calculé et les révisions dues passent en tête.

Les 3 premiers jours de jeu, le parcours de découverte est fixe et identique pour tous. Ensuite, le choix suit les
données du joueur : boîtes de révision, maîtrise par domaine, historique.

Rien n'est verrouillé. Chaque étape dit en une phrase pourquoi elle est proposée, avec une donnée réelle à l'appui.

## 2. Données

Données existantes, lues sans changer leur forme :

- Révisions : `memoire` et `INTERVALLES` (révision espacée par boîtes), `clesAReviser()`, `complementRevision()`
  (notions nouvelles, fiches lues d'abord), `erreursSures`, `duels` et `serieDeDuels()`.
- Ateliers : `resultatsAteliers` (n, jour, niveaux[L].n), `niveauAtelier()` (mode automatique en escalier),
  `MAITRISE_JEUX`, `maitrises()` (domaines de 0 à 1 000, un jeu jamais joué compte 0), `atelier.duree`.
- Fiches et historique : `fichesLues`, `acquis`, `ATELIERS_DES_FICHES` (lien fiche–atelier), `activite`,
  `prochaineEtape()` (parcours thématique suivi), `maitrise.jours` (photo de la veille, pour l'avant et l'après).
- À exclure chaque jour : `situationDuJour()`, `vraiFauxDuJour()`, l'atelier `piece`.
- Modèles à copier : le mode interne `seance` du quiz (`serieDeSeance()`), `bandeauParcours()` et `etapeApres()`,
  `programmeDuJour()` (états « Fait » / « Commencer » écrits en toutes lettres), `gagner()` et `SOURCES_LUCIDITE`.

Ce qui manque : un plan du jour stable ; le temps réellement passé (rien n'est mesuré aujourd'hui) ; la réussite
récente au quiz (`memoire` ne garde que des cumuls) ; l'état de la découverte ; une partie d'atelier terminée sans
abandon (`noterPartie()` met `jour` à jour même en cas d'abandon).

Nouvelle clé `parcoursJour` (objet) :

```
{ j: jour du plan,
  e: [[genre, cible, raison, valeur], …],  // genre "q" (fiches à réviser ou découvrir), "f" (fiche), "a" (atelier)
  f: [rangs des étapes faites],
  r: { q: secondes par question, f: facteur fiche, a: facteur atelier },
  k: facteur de durée (0,6 à 1,2),
  h: [[jour, proposées, faites, minutes, justes, réponses], …],  // 30 derniers plans
  d: jours de découverte faits (0 à 3) }
```

- Inscriptions : dans `CLES_SAUVEGARDE` et `FORMES_SAUVEGARDE.objet` ; dans `SCHEMAS_SAUVEGARDE`, avec contrôle des
  identifiants de fiches et d'ateliers.
- Fusion (`REGLES_FUSION`) : le jour le plus récent l'emporte. À jour égal, les étapes faites sont réunies si le plan
  est le même ; sinon, on garde le plan qui a le plus d'étapes faites. `h` est réuni par jour ; pour le reste, la
  version la plus récente l'emporte.
- Migration, à tester : si la clé est absente, d = 3 quand `memoire` compte au moins 10 notions ou que 3 ateliers ont
  été essayés, sinon d = 0. Les visiteurs actuels ne repassent donc pas par la découverte.
- Validation des étapes : d'après les données, comme les parcours thématiques. Une fiche est faite quand elle entre
  dans `fichesLues`. Une étape « Réviser » est faite quand plus aucune de ses notions n'est due et que ses notions
  nouvelles ont été rencontrées. L'atelier fait exception : point d'accroche dans `noterPartie()`, seulement hors
  abandon.

À créer ou à brancher :

- `static/parcours-jour.js` : moteur pur `parcoursJourPlan(d, jour, contexte)`, sans DOM ni stockage. Le contexte
  contient les ateliers visibles, les exclusions du jour et l'étape du parcours suivi. Script ajouté comme le dit
  CLAUDE.md : les deux `index.html`, `sw.js`, `verifierChargement()`.
- Interface dans `parcours.js`, plus un mode interne `jour` du quiz.
- Points d'appel à adapter : `afficherAccueil()` (app.js:1271 et 1284) ; `salutation()` (profil.js:920) ; la carte
  de bienvenue (profil.js:2026), qui active « Premiers pas » ; les bandeaux des fiches (app.js:1972) et des ateliers
  (ateliers.js:746).
- Nouvelle source de points `parcours-jour` (une fois par jour). Nouvel article du guide « Comment est choisi votre
  parcours du jour ».

## 3. Algorithme

Déterminisme : mêmes données et même jour, même plan. Les égalités sont départagées par `generateur(jour…)`.

Budget : B = 10 min × k. k baisse de 0,1 si moins de la moitié du plan de la veille a été faite (un plan jamais
ouvert ne compte pas) ; k monte de 0,1 après 3 plans finis d'affilée.

Durées estimées :

- Valeurs de départ : 40 s par question, 2 min par fiche, et pour un atelier sa durée affichée (« 2 à 4 min » compte
  pour 3 min).
- Chaque durée est multipliée par un facteur personnel r : moyenne mobile (α = 0,3) du rapport temps mesuré / temps
  estimé, bornée à [0,5 ; 2].
- Mesure : de l'ouverture de l'étape depuis la carte ou le bandeau jusqu'à sa validation, dans la même visite. Mesure
  ignorée si elle dépasse 3 fois l'estimation (pause probable).
- Raccourci assumé : durée de fiche fixe ; on passera à la longueur réelle de la fiche si l'écart mesuré est grand.

Remplissage, dans cet ordre :

1. Réviser. Notions dues : erreurs commises en étant sûr d'abord, puis par retard relatif (jour − d) /
   INTERVALLES[b], du plus grand au plus petit. Au plus 60 % de B. La notion de la situation du jour est exclue.
2. Nouvelles notions, dans le même quiz. 2 par défaut ; 1 si la réussite au quiz des 3 derniers plans est sous
   65 % ; 3 si elle dépasse 85 %. Capacité = ⌊0,6 B / durée d'une question⌋. Charge prévue = dues des 7 jours
   suivants / 7. Au plus 1 nouvelle si la charge dépasse 80 % de la capacité, 0 si elle dépasse 100 %. 0 aussi s'il
   reste des dues non placées. Ordre : fiches lues mais jamais vues au quiz, puis la catégorie la moins couverte.
   Les fiches `acquis` passent en dernier.
3. Duel. Un duel de notions proches dès 10 notions rencontrées ; 2 si la réussite dépasse 85 %.
4. Découvrir. Une fiche non lue, de préférence la prochaine étape du parcours thématique suivi, ou une fiche liée à
   l'atelier retenu. Un jour sur trois, une expérience jamais faite la remplace (atelier de type « aucun » : cecite,
   fabriquer…).
5. S'entraîner. Un atelier, deux s'il reste au moins 6 min.
   - Domaine : celui qui n'a eu aucune partie pendant 7 jours d'activité ; sinon le domaine le plus bas en maîtrise.
     Jamais celui de la veille s'il existe un autre candidat.
   - Jeu, dans ce domaine : d'abord un jeu jamais joué (il compte 0 dans la moyenne du domaine, c'est le levier le
     plus fort), puis un jeu avec moins de 5 parties au niveau actuel, puis le moins récemment joué. On prend le
     premier qui tient dans le budget restant.
   - Lien sans niveau : l'escalier de niveaux.js dose déjà la difficulté (environ 79 % de réussite). Ne pas utiliser
     `#tests/<id>/<n>`, qui passerait l'atelier en niveau choisi. Un niveau choisi à la main est respecté.
   - Exclus : Grand test, outils, jeux à plusieurs, Planche de Galton, piece, atelier joué aujourd'hui ou proposé la
     veille, atelier sauté deux fois (7 jours de pause).

Total visé : B ± 15 %. Au-delà, retirer d'abord le second atelier, puis la découverte, jamais les révisions déjà
placées. Pas de second plan le même jour.

Découverte (d < 3) : trois plans fixes, tirés de « Premiers pas ».

- Jour 1 (environ 9 min) : illusion, fiche biais:confirmation, crt, puis un quiz de 5 notions fixes (proposition :
  confirmation, ancrage, ad hominem, faux dilemme, généralisation hâtive), avec une notion de réserve si l'une d'elles
  est celle de la situation du jour.
- Jour 2 (environ 10 min) : quiz (révisions du jour 1 et 2 nouvelles fixes), fiche sophismes:homme-de-paille,
  qui-prouve.
- Jour 3 (environ 8 min) : quiz (révisions, homme de paille lu la veille, 1 nouvelle fixe), fiche
  biais:disponibilite, mortalite (atelier lié à la fiche).
- d avance dès qu'une étape du jour de découverte est faite. On compte les jours joués, pas le calendrier.
- Le contenu est identique pour tous. Les révisions du jour 2 le sont aussi : toute notion nouvelle va en boîte 1,
  due le lendemain, que la réponse soit juste ou fausse.

Retour après 7 jours ou plus sans activité : budget réduit à 0,7 B ; révisions jusqu'à 80 % de ce budget, par retard
relatif ; aucune notion nouvelle ; un seul atelier, dans le domaine le plus joué (un terrain connu) ; le surplus de
révisions s'écoule les jours suivants, sans allonger les plans.

## 4. Ce que voit le joueur

Avant (accueil) :

```
Votre parcours du jour : environ 10 min
1  Réviser : 6 notions, 4 min                                   Fait
   Le jour prévu pour les revoir, dont 2 en retard de 3 jours.
2  Découvrir : fiche « Taux de base », 2 min                  À faire
   La notion que l'atelier suivant met à l'épreuve.
3  S'entraîner : « Tests positifs », 3 min                    À faire
   « Pièges et preuves » est votre domaine le plus bas (210 sur 1 000).
   [ Continuer : étape 2 ]
```

La liste est un `<ol>`, avec des cibles de 44 px et l'état écrit en mots. Un lien mène à l'article du guide.
Nouveau venu, avec l'accueil allégé du 7 décembre : seulement « Commencer : découverte, jour 1 » et « Plutôt le
quiz ». La liste apparaît après la première activité.

Pendant : un bandeau en haut et en bas de la page de l'étape : « Parcours du jour : étape 2 sur 4. Étape suivante :
… ». Il passe avant le bandeau du parcours thématique. La fin du quiz et le bilan d'atelier proposent un bouton
« Étape suivante ».

Après : la carte devient un bilan : temps passé (s'il a été mesuré), domaines touchés « de 210 à 260 » (comparés à la
photo de la veille), « Demain : 5 notions à revoir ». Points accordés, sauf en mode sobre. Liens pour continuer
librement.

Raisons (liste fermée, valeurs réelles, traduites par `T()`) :

- « Le jour prévu pour revoir ces notions » (avec « dont N en retard de K jours » si besoin).
- « Vous vous étiez trompé en étant sûr : à revoir d'abord. »
- « Vous avez lu sa fiche : la retrouver en situation aide à la retenir. »
- « Une notion que vous n'avez pas encore rencontrée. »
- « Deux notions proches, à ne pas confondre. »
- « « X » est votre domaine le plus bas (N sur 1 000). »
- « Jamais joué : il compte pour zéro dans « X » tant qu'on ne l'essaie pas. »
- « Encore N parties à ce niveau pour que votre score y compte pleinement. »
- « Dernière partie dans ce domaine il y a N jours. »
- « Prochaine étape de votre parcours « X ». »
- « La notion que l'atelier suivant met à l'épreuve. »
- « Une expérience que vous n'avez pas encore faite. »
- « Découverte, jour N sur 3 : le même début pour tous. »
- « Bon retour : une reprise plus courte, sur ce qui a pu s'effacer. »

## 5. Cas limites et vérification

Cas limites :

- Rien d'utile à proposer : un plan court, sans remplissage, avec « Rien d'urgent aujourd'hui ».
- Révisions faites ailleurs (carte « Révisions », quiz) : l'étape « Réviser » est validée d'emblée ; ses notions
  encore dues sont relues au lancement.
- Deux onglets : la carte relit la clé à chaque affichage. Deux appareils : la règle de fusion s'applique.
- Minuit pendant une visite : une étape finie après minuit ne compte que si elle figure dans le nouveau plan.
- Stockage plein : le plan est gardé en mémoire pour la durée de la visite.
- Atelier masqué (`PIECE_VISIBLE`, `GRAND_TEST_VISIBLE`) ou supprimé, fiche ajoutée : les identifiants inconnus d'un
  plan gardé sont ignorés.
- Joueur qui ne lit jamais les fiches : après 3 fiches sautées, plus de fiche pendant 7 jours ; les notions nouvelles
  passent par le quiz.
- Joueur très lent ou très rapide : bornes du facteur ; au moins une révision s'il y en a de dues ; 5 étapes au plus.
- Rechargement pendant le quiz : la série du mode `jour` doit reprendre comme `quizEnCours` (à vérifier pour les
  modes internes).

Vérification : nouveau banc Node `parcours-jour`.

- Fichier `tests/parcours-jour.js`, sur le modèle de `devin-moteur.js` : progression.js et le moteur chargés dans
  vm, `generateur` et `niveauMax` recopiés.
- Joueurs fictifs simulés sur 120 jours, graine fixe. La réussite baisse avec le retard relatif, et chaque joueur a
  une force par domaine.

| Profil | Attendu |
|---|---|
| deux nouveaux venus | 3 plans identiques, puis des plans différents au jour 4 |
| ancien joueur (40 notions, 15 ateliers) | pas de découverte |
| joueur régulier | chaque domaine au moins une fois par 7 jours de jeu ; jamais le même atelier deux jours de suite ; 3 nouvelles par jour au plus ; aucune nouvelle quand la charge dépasse la capacité ; les 90 notions rencontrées avant le jour 150 ; estimation dans 10 min ± 15 % sur 95 % des jours |
| fort en « monde », faible en « débattre » | débattre au moins 2 fois plus souvent ; monde au moins une fois par semaine |
| absent 30 jours | plan de reprise ≤ 0,7 B, aucune nouvelle ; aucun plan de plus de 12 min ensuite |
| lent (× 2) ou rapide (× 0,5) | après 5 plans, temps simulé de 10 min ± 20 % |
| tricheur | même état, même plan ; atelier abandonné non validé ; points du plan une fois par jour |
| tout maîtrisé | plan court, sans erreur |
| deux plans du même jour | fusion correcte |

Invariants à chaque plan : pas de doublon, identifiants existants, rien du programme du jour, raison prise dans la
liste fermée, 1 à 5 étapes.

Ajouter le banc à `tests/lancer.sh`, parmi les bancs indépendants de l'écran. Le banc `aleatoire` couvre le schéma.
Produire un aperçu lisible, `tests/parcours-jour-apercu.md` : 14 jours de plans pour 6 profils, à faire relire au
propriétaire. Sans serveur, il n'y a aucune mesure en ligne : la simulation et cette relecture sont les seules
preuves.

## 6. À éviter

- Répétition : même atelier ou même domaine deux jours de suite, même fiche. En révision, prendre `casSup` comme le
  fait la séance.
- Ennui : plans de pure révision (60 % au plus, hors reprise), étapes de remplissage, plan qui grossit, nouvelle
  série à tenir ou rappels.
- Injustice : un compteur de retard qui culpabilise (écrire plutôt « 8 à revoir aujourd'hui, le reste suivra ») ; un
  choix qu'on n'explique pas ; un domaine martelé tous les jours ; une récompense de plan qui dépasse ce que rapporte
  le jeu libre. Ne toucher ni à la formule de maîtrise ni aux points des activités.
- Triche : relancer pour obtenir un autre plan (le plan est gardé), valider par abandon (point d'accroche hors
  abandon), points comptés deux fois sur deux appareils (une fois par jour, et règle de fusion). Le recul de
  l'horloge est déjà bloqué par `aujourdHui()` et `jourMax`.
- Recoupement avec le programme du jour : la notion de la situation du jour, l'atelier piece et l'affirmation du vrai
  ou faux du jour sont exclus ; vérifier que l'atelier vrai-faux ne la tire pas ; « Vu ailleurs » ne doit pas
  apparaître deux fois ; les 10 minutes n'incluent pas les cartes du jour (environ 15 min en tout pour qui fait tout).
- Ne jamais changer la forme de `memoire`, `parcours` ou `resultatsAteliers`.

## 7. Questions pour le propriétaire

1. Nom affiché : « Votre parcours du jour » se confond avec « Le programme du jour ». Faut-il un autre nom ?
2. « Vu ailleurs » devient-il une étape du parcours (la carte quitte alors le bas de l'accueil), ou reste-t-il à part ?
3. En mode sobre, la prochaine étape du plan devient-elle l'unique action de l'accueil ?
4. La découverte doit-elle durer 3 jours ? Peut-on la passer avec un lien « Je connais déjà » ?
5. Quelle récompense pour un plan fini : 20 points par jour ? Une distinction ?
6. La durée doit-elle être réglable à la main (5, 10 ou 15 min, comme l'objectif de points), ou seulement ajustée par
   le site ?
7. La prochaine étape d'un parcours thématique suivi entre-t-elle dans le plan, dans le créneau « Découvrir » ?
   Proposition : oui, sans cela ceux qui suivent un parcours perdent leur fil sur l'accueil.

Points non vérifiés par l'auteur : l'atelier vrai-faux écarte-t-il l'affirmation du jour, et un mode interne du quiz
reprend-il après un rechargement ? Risque : la justesse des choix ne sera prouvée qu'en simulation.

## Décisions

Réponses du propriétaire, 18 décembre 2026 :

1. Nom : fusionner. Un seul bloc « Le programme du jour » : les 3 cartes du jour, puis les étapes du parcours.
2. « Vu ailleurs » reste à part, en bas de l'accueil ; le parcours ne le propose jamais.
3. Mode sobre : oui, la prochaine étape devient l'unique action de l'accueil (sans liste ni points).
4. Découverte : 3 jours, avec un lien « Je connais déjà » qui passe au parcours adapté.
5. Récompense : 20 points par jour, une fois par jour.
6. Durée : ajustée par le site seulement, aucun réglage manuel.
7. Parcours thématique suivi : oui, sa prochaine étape prend le créneau « Découvrir ».

Seconde série de réponses, 18 décembre 2026 (priorité du propriétaire : qu'on puisse le faire de A à Z, et qu'on se
sente vraiment dans le parcours, à la différence des parcours thématiques) :

8. Forme : une page dédiée `#parcours-jour` qui joue les étapes l'une après l'autre au même endroit (quiz, fiche,
   atelier). On ne repasse jamais par l'accueil entre deux étapes.
9. Entre deux étapes : un court écran de transition (ce qu'on vient de faire, l'étape suivante et sa raison, bouton
   « C'est parti »).
10. Quitter au milieu : reprise exacte le même jour (même question du quiz, même partie d'atelier si possible).
11. « Découvrir » : la fiche entière dans le parcours, puis 2 situations pour vérifier ; la notion entre en révision.
12. Fin : écran de bilan avec temps passé, notions revues, domaines avant et après, demain, 20 points, et des
    graphiques soignés, scientifiques et précis (le propriétaire aime les graphes en pentagone, comme la toile du
    profil).
13. Atelier : une partie complète au niveau de l'escalier ; elle compte pour la maîtrise comme d'habitude.
14. Ambiance : barre d'avancement fixe ; en-tête du site masqué pendant le parcours (un bouton « Quitter » reste) ;
    fil conducteur (phrase d'ouverture qui relie les étapes quand elles partagent un thème) ; petite célébration
    sobre à la fin (anneau qui se remplit, sans animation si `prefers-reduced-motion`).
15. Preuves : simulation Node ; parcours joué en entier dans Chrome (390 et 1 280 px, clair et sombre, reprise après
    rechargement, minuit) ; anciens bugs rejoués (liste ci-dessous) ; agent vérificateur en lecture seule avant
    fusion ; tests/safari.sh sur le Mac du propriétaire.

### Anciens bugs d'outils semblables, à rejouer en tests

Relevés dans l'historique git et la mémoire du projet :

- Réponse donnée dans un autre onglet : écrasée, ou verdict qui suit le nouveau clic (f994b2d, PR #256).
- Accueil non redessiné à minuit quand l'écran reste allumé ; défi faux à minuit (579257f, fc164b9).
- Bandeau de tirage qui restait en rouvrant la même fiche (300e566) : le bandeau du parcours doit disparaître en
  quittant le parcours.
- Safari faisait glisser l'étape suivante hors de vue (9e04266) : ramener l'étape à l'écran sans `scrollIntoView`
  brutal ; pas de `<button>` au fil d'un texte (mémoire « Safari sur iPhone »).
- Bouton choisi non marqué, bonne réponse non montrée, verdict incohérent (PR #255, #256) : chaque étape de quiz et
  les 2 questions de la fiche montrent juste et faux.
- Réponse marquée perdue au rechargement (« Vu ailleurs », non corrigé) : la reprise exacte doit garder le choix.
- Texte SVG coupé aux valeurs extrêmes (courbe du profil à 1 000, PR #256) : graphiques du bilan testés à 0 et au
  maximum, en anglais aussi.
- Durées estimées trompeuses des parcours (4d2a79b) : la durée affichée doit venir de l'estimation mesurée.
