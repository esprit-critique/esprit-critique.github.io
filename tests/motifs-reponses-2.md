# Répondre juste sans réfléchir, suite : motifs relevés (16 décembre 2026)

Suite de `tests/motifs-reponses.md` (audit du 10 décembre), sur ce qu'il laissait « non vérifié » et sur les ajouts du
11 au 15 décembre. Mesures sous Node, sur les vrais fichiers de `static/` chargés dans un contexte `vm` (DOM factice,
`app.js` remplacé par ses fonctions pures recopiées : `melanger`, `choisirOptions`, `TYPES`, `PROCHES`…). Quand le jeu
tire au sort, les vrais générateurs sont rejoués (60 graines × 12 parties × niveaux 1 à 5 pour les graphiques,
40 graines × 15 parties pour « Le nord est où ? ») ; sinon chaque élément de la banque est compté une fois. Scripts :
`/private/tmp/claude-502/s/252451205831/scratchpad/motifs2/` (dossier temporaire, non gardé).

Méthode. Pour chaque motif : règle du tricheur en une ligne, réussite mesurée, hasard calculé sur les questions
réellement posées, effectif, intervalle de Wilson à 95 % ou test binomial unilatéral. 74 stratégies ont été testées
statistiquement (22 graphiques, 10 ateliers de `pratiques.js`, 14 quiz, 10 « Vu ailleurs », 18 « Le nord est où ? ») ;
seuil de Bonferroni 0,05 / 74 = 6,8 × 10⁻⁴. D'autres résultats sont des propriétés exactes du code (pas
d'échantillon, pas de test) : ils sont dits « exact ». Attention, pour les banques à options fixes (graphiques,
pyramide) : des milliers de tirages ne font pas des milliers d'observations indépendantes ; l'unité honnête est
l'élément de la banque, et les deux chiffres sont donnés.

Classés du plus exploitable au moins exploitable.

- [x] 1. (16 décembre : une moyenne ne compte qu'à moins d'un facteur 10 de la vérité) « La foule intérieure » (`pratiques.js` l. 342-344 ; `progression.js` l. 22) : règle « première estimation
      0,000000001, seconde 0,000000002 » : la moyenne bat la première estimation pour 66 questions sur 66 (exact,
      toutes les valeurs d'`ETALONNAGE` hors années sont ≥ 0,75). Score 6/6 à chaque partie, sans rien savoir. Hasard :
      la maîtrise compte ce jeu en « note » avec c = 0, donc ce 6/6 donne la maîtrise au plafond du niveau. Cause : le
      score compte « moyenne meilleure que la première », que gagne toute première estimation absurde. Correction la
      plus petite : ne compter une question que si la moyenne est aussi à moins d'un ordre de grandeur de la vérité
      (`l.em < l.e1 && l.em < 1`), ou passer le jeu en type « aucun ». Vrai défaut. Pas de relecture de texte nécessaire
      (si la règle change, une phrase du bilan, l. 345, est à ajuster). Saisie de 0,000000001 lue dans le code
      (`lireNombre`, `v > 0`), pas essayée dans Chrome.
- [x] 2. (16 décembre : notée par thèse ; solide ≥ 10 points dans son sens et aucun sophisme ≥ 10 vers la thèse ; au bout du curseur, non notée ; ne jamais bouger donne 0 ; banc) « Changer d'avis » (variante de « Réparer », `debattre.js` l. 1144) : règle « curseur à 100 avant tout
      argument, puis ne plus jamais le toucher » : 88,9 % « révisé à bon escient » (8 sur 9 à chaque partie, exact :
      les deux sophismes passent parce qu'on n'a pas bougé, l'argument solide passe parce qu'on est « au bout du
      curseur », sauf pour la thèse contredite). Curseur à 0 jamais touché : 77,8 % ; à 50 : 66,7 %. Hasard (valeurs
      tirées au hasard à chaque étape, 200 000 parties simulées) : 52,6 %. Cause : chaque argument est noté seul, et
      ne pas bouger suffit pour les sophismes, qui font deux tiers des arguments. Correction la plus petite : noter la
      thèse entière, « bien » si le mouvement vers l'argument solide dépasse de 10 points le plus grand mouvement
      provoqué par un sophisme (ne pas bouger donne alors 0) ; l'exception « déjà au bout » ne vaudrait que si l'accord
      initial y était déjà. Vrai défaut, enjeu faible (ni points ni maîtrise, `noterActivite` seulement). Le texte du
      bilan (« Révisé à bon escient : n sur m ») changerait : relecture du propriétaire.
- [x] 3. (16 décembre : chaque fausse alerte retire une inversion repérée, phrase au bilan) « La cécité au choix » (`pratiques.js` l. 422) : règle « cliquer “Ce n'est pas ce que j'ai répondu” sous les
      quatre réponses » : 2/2 inversions repérées à chaque fois (exact : les fausses alertes ne coûtent rien). Hasard :
      un joueur qui signale deux réponses au hasard en repère en moyenne 1 sur 2. Enjeu faible (type « aucun », une
      seule partie conseillée), mais le score affiché et le bilan disent alors « vous en avez signalé 2 ». Correction :
      compter `reperees` moins les signalements de réponses non inversées (borné à 0), ou afficher « dont n fausses
      alertes ». Vrai défaut. Nouvelle phrase à relire par le propriétaire.
- [x] 4. (16 décembre : trois passes par partie, `MELANGE_PASSES` ; banc) Planche de Galton (`melange.js` l. 49-60, l. 127) : « Passer cette question » est gratuit, illimité, et
      possible après avoir lu la question. Règle « passer tout ce dont on n'est pas sûr » : 20/20 par construction
      (exact), points de « galton » au maximum (`gagner("galton", melange.juste)`). Règle aveugle « passer tout sauf
      les graphiques, et y prendre la réponse la plus courte » : 48,6 % aux niveaux 1-2, 56,2 % au niveau 3 (motif 5)
      au lieu de 33,3 %. Le bilan affiche bien le nombre de questions passées, mais le score et les points l'ignorent.
      Correction la plus petite : limiter à trois passes par partie (ou compter une passe comme une question manquée
      au-delà de trois). Vrai défaut : le jeu dit tirer au hasard, le joueur choisit. Pas de relecture de source ;
      phrase d'interface à relire.
- [x] 5. (16 décembre : six options réécrites ; sur les tirages, la plus courte 34,9 %, la plus longue 26,8 % aux niveaux 1-2, 42,3 % et 28,9 % au niveau 3, au lieu de 48,6 % et 56,2 % ; « le plus petit nombre » reste haut, 45 à 61 % : c'est le propos des pièges, où le grand chiffre impressionne à tort) « Graphiques trompeurs », niveaux 1 à 3 (`perception.js`, `PIEGES_GRAPHIQUES` l. 1025-1280) : règle « la
      réponse la plus courte » : 48,6 % aux niveaux 1-2 (5 595 / 11 520 questions tirées, IC 47,7-49,5) et 56,2 % au
      niveau 3 (2 427 / 4 320, IC 54,7-57,7), hasard 33,3 % (trois options, mélangées). Par piège (l'unité honnête,
      11 éléments) : la règle gagne toujours pour `cumul` (l. 1091, juste 32 caractères contre 45 et 42),
      `points-pourcentage` (22 contre 35 et 43), `risque-relatif` (l. 1206 : « 1 » contre « 100 » et « 5 000 ») et
      `nombres-bruts` (l. 1271, 45 contre 52 et 48), une fois sur deux pour trois autres, jamais pour quatre ;
      binomial sur les éléments : 6 / 11 contre 1/3, p = 0,12, donc rien ne prouve une tendance d'écriture, mais
      l'avantage mesuré sur les vrais tirages est réel. Autres règles au-dessus du seuil : « commence par “Non” »
      50,1 % (niveaux 1-2) et 43,0 % (niveau 3) ; « le plus petit nombre » 37,8 % et 48,4 % ; « éviter l'option qui
      décrit l'image (Oui, courbe, barres, hauteur, doublé…) » 53,7 % et 48,4 %, mais celle-ci est exactement ce que
      le jeu enseigne (ne pas croire l'impression visuelle) : ce n'est pas un défaut. La plus longue n'est juste que
      8,8 % et 10,0 % des fois (seul `intervalles`). Correction : allonger les quatre bonnes réponses citées ou
      raccourcir leurs leurres ; pour `risque-relatif`, remplacer « 5 000 » par `String(base * 2)` (le total avec le
      médicament, confusion naturelle), qui égalise les longueurs ; un banc « aucune option juste plus courte que les
      deux autres dans plus d'un piège sur trois », comme pour « Reformuler ». Textes d'atelier : relecture du
      propriétaire ; rien à sourcer.
- [x] 6. (16 décembre : dix répliques réécrites ; le rang de longueur donne l'étage 4 fois sur 14 au lieu de 10, l'insulte n'est plus la plus courte) « La pyramide du désaccord » (`pratiques.js`, `PYRAMIDES` l. 685) : règle « l'étage suit la longueur » :
      ranger les sept répliques d'un même texte par longueur donne le bon étage 10 fois sur 14, et des seuils de
      longueur appris sur un texte puis appliqués à l'autre aussi 10 sur 14 ; hasard 1/7 (2 sur 14 attendus),
      p = 2 × 10⁻⁶ (sous le seuil corrigé). Longueurs (étage:caractères) : 0:26 1:51 2:46 3:32 4:87 5:184 6:238 et
      0:12 1:62 2:44 3:24 4:95 5:185 6:221. En partie propre au sujet (une réfutation du point central demande plus de
      mots qu'une insulte), mais les écarts sont nets d'un étage au suivant à partir du contre-argument, et
      l'insulte est toujours la plus courte. Avec deux textes seulement, chaque étage apparaît aussi une fois par
      texte (élimination possible). Correction : une attaque personnelle et une contradiction plus longues, une
      réfutation et un contre-argument de longueur proche, idéalement un troisième texte. Relecture du propriétaire.
- [x] 7. (17 décembre : troisième double `cumul-double-axe`, valeurs cumulées + deux axes, les deux partant de zéro ; « axe à zéro + un au hasard » 16,9 % [15,0-18,9] sur 1 440, hasard 10 % ; maîtrise niveaux 4-5 : 0,213 et 0,073 ; la reconnaissance d'un graphique déjà vu reste, propre à des graphiques fixes) « Graphiques trompeurs », niveau 3, graphiques à deux procédés (`DOUBLES_PIEGES`, `perception.js` l. 942) :
      les deux seuls doubles (`fenetre` : [0, 1], `double-axe` : [2, 0]) contiennent tous deux « Axe vertical qui ne
      commence pas à zéro ». Règle « toujours cocher l'axe à zéro, plus un autre au hasard » : 24,9 % (359 / 1 440,
      IC 22,8-27,2), hasard 10 % (deux parmi cinq). Une fois le premier double vu, le titre identifie le second
      (« deux entreprises » / « axe de droite ») : 100 % à la deuxième partie. Correction : ajouter un double sans
      l'axe à zéro (par exemple barres à intervalles irréguliers en nombres bruts), tirer deux doubles parmi trois.
      Nouveau graphique et nouvelle explication : relecture du propriétaire.
- [x] 8. (16 décembre : nord 0,5 ; comprendre 0,25 ; wald 1/3 ; graphiques par niveau ; démonter 0,3) Parts de hasard de la maîtrise (`progression.js`, `MAITRISE_JEUX`), calculées sur les questions posées :
      `nord` l. 16 : c = 0 (« position estimée librement sur une carte », faux) ; le jeu pose des paires (niveaux 1-2,
      c = 0,5) et des classements notés en paires concordantes (niveaux 3-5, ordre au hasard : 0,5 en moyenne) ; un
      joueur au hasard obtient ainsi la moitié du plafond. `comprendre` l. 23 : c = 0 pour des questions à quatre
      options (0,25). `wald` l. 47 : c = 0,5 pour trois options (1/3 : trop sévère). `graphiques` l. 33 : c = 0,25, réel
      [1/3, 1/3, 0,275, 0,223, ≤ 0,078] par niveau (le niveau 3 mêle six questions à trois options et deux à « deux
      parmi cinq » ; au niveau 5, 1/11 si l'on devine qu'il n'y a qu'un procédé). `demonter` l. 62 : c = 0,25 ; hasard
      0,2, mais « toujours Raison » obtient 7 / 23 = 0,30 (meilleure réponse fixe, comme pour les citations). Vrai
      défaut (suite de D3). Correction : les valeurs ci-dessus, en tableau par niveau pour `graphiques`.
- [x] 9. (16 décembre : échelle décalée au hasard à chaque figure, de 0 à 0,2) « L'illusion qui résiste » (`perception.js` l. 109 et `figureIllusion`) : la position juste du curseur est fixe
      d'une partie à l'autre (Müller-Lyer 421 sur 1 000, Ebbinghaus 470, verticale 699, Ponzo 333, Delbœuf 454,
      Jastrow et contraste 500). Règle « mettre le curseur au milieu de sa course, sans regarder la figure » : écart
      0,0 % pour Jastrow et contraste, 2,9 % pour Ebbinghaus (« Presque parfait » sous 4 %), mais 10 à 25 % pour les
      autres. Sans toucher le curseur (départ tiré entre 150 et 850) : « Presque parfait » 7,6 % (Ponzo) à 19,0 %
      (Jastrow) des fois. Enjeu faible (type « aucun », pas de note), mais l'historique `illusions` et le message « vous
      avez corrigé » peuvent être obtenus ainsi. Correction : décaler l'échelle d'une quantité tirée à chaque figure
      (`regler(t)` sur `t + décalage`), pour que la bonne position change. Vrai défaut, mineur.
- [x] 10. (gardé : lire l'intitulé et l'annonce est ce que le jeu enseigne) « Graphiques trompeurs », niveaux 4 et 5 (nommer les procédés) : règle « cocher le procédé qui partage le plus
      de mots avec le titre, la légende, l'annonce et la question » : 45,4 % au niveau 4 (2 616 / 5 760, hasard
      22,3 %) et 32,9 % au niveau 5 (hasard 7,8 % en supposant le nombre deviné). Presque tout vient de quatre pièges :
      `cumul` (« Ventes cumulées » / « Valeurs cumulées », 100 %), `risque-relatif` (« double le risque », 100 %),
      `moyenne-mediane` (« Salaire moyen », 84 %) et `axe-tronque` (100 %, par un artefact : « comment » dans la
      question, « commence » dans le procédé). Pour les trois premiers, lire l'intitulé et l'annonce est justement ce
      que le jeu enseigne : à garder. Seul changement possible, si le propriétaire le souhaite : titre de `cumul` sans
      le mot « cumulées » (« Ventes depuis le lancement »), l'axe restant lisible. « Toujours cocher l'axe à zéro » :
      26,3 % au lieu de 22,3 % (niveau 4), 10,6 % au lieu de 7,8 % (niveau 5) : faible.
- [x] 11. (16 décembre : deux hors-sujet allongés ; plus courts dans un texte sur quatre) « Démonter un argument » (`pratiques.js`, `ARGUMENTS_A_DEMONTER` l. 1106) : la phrase la plus courte est le
      hors-sujet dans 3 textes sur 4 (hasard environ 1/6 ; p ≈ 0,016 sur 4 textes, non significatif après correction,
      effectif trop petit). Chaque texte compte exactement une conclusion, une objection, une réponse et un hors-sujet :
      on peut éliminer. Les mots de liaison (« certes », « on objectera », « pourtant ») désignent objection et
      réponse, mais l'atelier le dit lui-même (« les mots de liaison guident ») : enseigné, pas un défaut. Correction
      possible : un hors-sujet plus long dans un des textes. Relecture du propriétaire.
- [x] 12. (16 décembre : leurres de la forme B tirés à part, aucune question sur 20 avec les mêmes options ; banc) « Bilan avant et après » (`pratiques.js` l. 1525, `formesParalleles`) : les 20 questions de la forme B ont
      exactement les mêmes quatre options que celles de A (20 / 20, exact) : qui se souvient de la correction de A
      répond à B sans lire la situation. Voulu par le commentaire (« les mêmes leurres ») et sans enjeu (type « aucun »),
      mais cela fausse la mesure de progrès que l'atelier annonce. Correction : tirer les leurres de B avec une autre
      graine (`choisirOptions(n.type, n.fiche, generateur(2027))`). À décider par le propriétaire.
- [x] 13. (sans correction : régularité de la liste des villes, pas un motif de lecture) « Le nord est où ? », paires ordinaires (`chiffres.js`, `tirerPairesVilles` l. 1286) : règle « pour “la plus
      au nord”, prendre la plus à l'ouest » : 59,6 % au niveau 1 (1 733 / 2 908) et 59,7 % au niveau 2, hasard 50 %.
      Elle demande déjà de connaître les longitudes : c'est une régularité de la liste `VILLES` (beaucoup de villes
      d'Europe de l'Ouest au nord de l'Europe du Sud et de l'Est), pas un motif de lecture. Le premier bouton (49 à
      51 %) et la position dans la liste sont neutres pour le joueur. Pas de correction nécessaire ; à rééquilibrer
      seulement si l'on ajoute des villes.

## Sans effet mesurable

(chiffres donnés ; « ns » : non significatif au seuil corrigé de 6,8 × 10⁻⁴)

- Graphiques : première option 33,1 % et 32,7 % (hasard 33,3 %) ; « contient deux-points ou virgule » 33,4 % (niveaux
  1-2) ; au niveau 3 38,6 % (significatif, mais 5 points seulement).
- « Les avions de Wald » (5 questions) : la plus longue 2 / 5, la plus courte 0 / 5 (hasard 1/3) ; les mots du
  survivant (« ceux qui… », « oubliées », « partis ») 4,3 / 5, p = 0,045, ns, et c'est la notion enseignée.
- « Comprenez-vous vraiment ? » (5 objets) : la plus longue 0 / 5, la plus courte 1 / 5 (hasard 1/4).
- « Lecture latérale » : verdicts 4 / 4 / 5 sur 13 sites (meilleure réponse fixe 38 %, c = 0,33 juste) ; des mots-clés
  des résultats de recherche (« condamnée », « démentis », « ouvertement », « liste publiée ») trouvent 12 / 13, mais ce
  sont les faits qu'on demande de lire : enseigné, pas un défaut.
- Quiz, situations saines contre fautives (ajouts du 11 au 15 décembre ; saines tirées une fois sur huit) :
  longueur : saines un peu plus courtes, AUC 0,41 pour les biais (51 saines, 102 fautives, z = −1,86, ns) et 0,47 pour
  les sophismes (39 contre 78) : le motif 2 de l'audit précédent est corrigé ; guillemets : plus fréquents chez les
  fautives (biais 37 % contre 20 %, sophismes 81 % contre 56 %), « guillemets → fautive » ne fait passer la part de
  saines que de 13 % à 7-9 % : inutilisable ; « vérifie / compare / consulte » : 7 / 51 saines contre 2 / 102
  fautives chez les biais (P(saine | mot) = 50 % au lieu de 13 %, Fisher p = 0,007, ns), 3 / 39 contre 1 / 78 chez les
  sophismes (p = 0,11) : à surveiller si l'on ajoute des saines, pas exploitable aujourd'hui (le mot n'apparaît que
  dans 6 % des questions) ; « tiré au sort / au hasard » : 2 / 51 contre 3 / 102 et 2 / 39 contre 0 / 78 (ns) ; au
  moins deux nombres : 20 % contre 18 % et 8 % contre 5 % (ns).
- « Vu ailleurs » (`TRANSFERT`, 24 sains, 24 fautifs, un document par jour) : les sains sont plus longs (médiane 218
  contre 172, AUC 0,754, z = 3,02, p ≈ 0,001, ns), mais un seuil de longueur choisi en validation croisée ne donne que
  24 / 48 = 50 % : inutilisable. Le sain est plus long que le fautif de sa notion dans 19 paires sur 24 (p = 0,003, ns),
  ce que le joueur ne voit pas (jamais les deux le même jour). Point d'exclamation : 6 fautifs, 0 sain ; « ! → quelque
  chose cloche » est juste chaque fois qu'il s'allume, soit 56 % au total en jouant pile ou face ailleurs (style
  réaliste des publicités et messages enthousiastes, à garder). Mots prudents (« ne change rien », « ni plus ni
  moins », « je ne sais pas ») : 6 sains, 0 fautif (p = 0,011, ns) : c'est le raisonnement sain lui-même, enseigné. Une
  règle combinée réglée sur ces mêmes documents atteint 77 %, mais réglée sur l'échantillon : non retenue.
- « Le nord est où ? », paires ordinaires : nom le plus long 47-56 % (55,5 % au niveau 2 « est », p = 9 × 10⁻⁴, ns, et
  47 % au niveau 1 : fluctuation) ; « Europe plutôt qu'Amérique » 57,9 % au niveau 1 mais 46,5 % au niveau 2 ; « la plus
  au sud est la plus à l'est » 57,5 % au niveau 1 mais 45,2 % au niveau 2 : effets de sens opposés d'un niveau à
  l'autre, propres à l'écart de coordonnées que chaque niveau retient, inutilisables.
- Illusion du jour (`illusions.js`) : neuf dessins, aucune réponse à donner ni à noter (« Vérifier » montre la solution,
  qui est toujours « égaux, droits ou absent » : c'est le propos des illusions) : rien à tricher.
- « Fabriquer un résultat » : on « gagne » en cherchant un p < 0,05, c'est la leçon ; « Bingo », « Décision guidée » :
  pas de bonne réponse.

## Non vérifié

- « Qui doit prouver ? », niveau 3 (`PREUVES`, `pratiques.js` l. 601) : hors périmètre demandé ; les mots « tiré au
  sort » et « double aveugle » y désignent probablement la preuve la plus forte, à mesurer.
- Planche de Galton : taux aveugle des dix autres jeux du mélange pris un à un (seuls les graphiques et le nord ont été
  simulés ici) ; le gain exact de « passer jusqu'au jeu le plus favorable » en dépend.
- Classements de « Le nord est où ? » (niveaux 3 à 5) : seule la part de hasard (0,5 de paires concordantes) est
  établie ; aucune stratégie de classement aveugle n'a été essayée.
- Version anglaise (`static/en/`) : longueurs et mots des graphiques, de la pyramide et de « Vu ailleurs » non mesurés.
- Comportement réel dans le navigateur (saisie de 0,000000001 dans « La foule intérieure », placement au milieu du
  curseur au doigt sur 390 px) : déduit du code, pas essayé dans Chrome.
- Effet chiffré des parts de hasard corrigées sur la maîtrise affichée des joueurs existants : non calculé.
