# Répondre juste sans réfléchir : motifs relevés (10 décembre 2026)

Audit demandé par le propriétaire : un agent a cherché, comme un joueur malin, les moyens de répondre juste en
reconnaissant des motifs plutôt qu'en réfléchissant. Mesures sous Node, sur les vraies données. Classés du plus
exploitable au moins exploitable ; à cocher au fil des corrections.

- [x] 1. Pièce, « Chiffrer » à choix : la bonne valeur est toujours la 2e plus petite (`piece.js`, choix
      `[r, r+d, r-d, r+2d]`) : 100 % au lieu de 25 %. Tirer la place de r ; incrémenter `PIECE_VERSION`.
- [x] 2. Quiz : situations saines plus longues que toutes les fautives (sophismes : ≥ 261 caractères contre ≤ 238 ;
      biais : ≥ 257, 6 fautives sur 102 au-delà) ; aucune saine entre guillemets. Série aveugle : 59,7 % au lieu
      de 19,8 %. Raccourcir les saines ; banc de comparaison des longueurs.
- [x] 3. Quiz : `choisirOptions` donne la bonne réponse, deux leurres de sa catégorie et un intrus (85 %) ; les
      leurres peuvent être voisins entre eux (une option qui a une voisine parmi les autres est un leurre à 94 %).
      46 % au lieu de 25 % sans lire. Équilibrer les catégories ; exclure les voisins entre leurres.
- [x] 4. (11 décembre : paires jouées dans les deux sens, 14 situations inverses écartées après relecture, tests/paires-douteuses.md) Notions proches : 41 paires sur 64 non réciproques, la même notion gagne toujours : 73,6 %.
- [x] 5. (11 décembre : leurres pris d'abord parmi les notions retenues ; 15 décembre : seize documents sains de plus, chacun dans un autre décor que la fautive de sa notion, 24 sains pour 24 fautifs : « Quelque chose cloche » juste une fois sur deux, plus de jumeau pour ces seize) « Vu ailleurs » : la bonne notion est forcément maîtrisée (boîte ≥ 3), pas les leurres : 72 à 93 % ;
      « Quelque chose cloche » juste 75 % ; chaque document sain a un jumeau fautif.
- [x] 6. Défi libre rejouable à l'identique (`#defi/<graine>`) : 10/10 et 20 points à chaque fois.
- [x] 7. « Vrai ou faux ? » : toujours 6 vrais et 6 faux, comptables : 64,3 % ; la dernière est certaine.
- [x] 8. (11 décembre : 15 fidèles reformulées et 18 hommes de paille réécrits avec les mots de l'auteur, grossis ; fidèle la plus proche 4 fois sur 30 ; 15 décembre : hors-sujet et fidèles allongés dans neuf positions, anglais rééquilibré ; rangs de longueur de l'acier 9 / 8 / 9 / 4 en français, 9 / 9 / 10 / 2 en anglais, au lieu de 9 / 17 / 4 / 0 et 16 / 8 / 4 / 2 ; banc « aucun rang dans plus d'un tiers des cas ») « Reformuler » : la fidèle reprend les mots de la position (14 sur 15) ; l'acier est souvent la 2e plus longue.
- [x] 9. (11 décembre, suite : à partir du jour 20800, leurres et zones de complément vont d'abord aux rôles que visent le plus de procédés, et le principal préfère, à format égal, une autre zone que la dernière fois ; axe de la figure 85 → 58 %, slogan 76 → 62 %, tracé et citation sous 60 % ; banc « aucune zone piégée plus de deux fois sur trois ». Limite connue : le texte d'une publication de réseau, 70 à 77 % aux niveaux 3 et 4, car 10 procédés sur 11 y posent leur piège ; la réduire demanderait des procédés de réseau hors du texte, nouveaux textes à relire) (10 décembre, en partie : à « Nommer », chaque leurre amène ses voisins ; « l'option la plus reliée » passe de
      39 à 17 % au niveau 3 (hasard 20 %) et de 54 à 29 % au niveau 4 (hasard 17 %) ; le reste vient du brief, qui veut
      deux voisins de la bonne réponse ; banc `piece-moteur`. 11 décembre (catalogue relu par le propriétaire) : à partir du jour 20800, le procédé principal suit une part visée
      par effet (40 % non établie, 40 % contredite, 20 % sans effet) par une avance d'attente bornée, et un principal
      « non établie » prend d'abord un piège secondaire qui contredit ; « non établie » juste 37 % au niveau 3, 48 % au
      niveau 4 (banc `piece-moteur`, aucun verdict plus d'un jour sur deux) ; pièces d'avant inchangées. Reste : rôles
      concentrés (un procédé n'a souvent qu'une zone possible par format : propre au catalogue). `PIECE_VERSION` gardé : la hausser changerait toutes les pièces, celle du jour comprise ; seule la reprise d'une pièce jouée le jour de la mise à jour peut montrer un nom choisi absent des choix) Pièce : rôles piégés concentrés (axe de la figure 84 %, slogan 75 %…), « non établie » juste 51 à 60 %,
      bonne réponse seule option reliée à des voisins (72,7 % au niveau 4).
- [x] 10. (en partie : places tirées au hasard ; l'événement « surprenant » reste souvent le plus récent, c'est le propos de ces paires) Paires célèbres : l'événement « Mort/Fin/Abolition… » est le plus récent (67 %) ; placées aux questions
      1, 4, 7, 10 d'« Avant ou après ? ».
- [x] 11. (11 décembre : statuts répartis par partie, 3/3/1/1, part de hasard 0,375 ; l'indice « auteur à qui l'on prête tout » reste, il fait partie de ce que le jeu enseigne) Citations : « Authentique » 48 % ; « auteur à qui l'on prête tout → Inventée » 60 %.
- [x] 12. (11 décembre : paire « différentes » choisie la plus ressemblante, mots et forme ; banc) « Même erreur ? » : mots communs → même fiche (69 %) ; une citation et un récit → différentes (72 %).
- [x] 13. `optionsSophisme` (débat truqué, « Réparer » 4-5) : la bonne réponse et sa voisine toujours proposées : 51 %.
- [x] 14. Barème (gardé : règle propre, « Au hasard » optimal sous 1/3 ; le gain venait des motifs 2 et 3) : « Au hasard » ne coûte jamais rien (`BAREME_QUIZ.hasard = [4, 0]`).
- [x] 15. (11 décembre : une ouverture fallacieuse (football) et deux fins fallacieuses (cantine, bibliothèque)) Débat truqué : la première réplique est toujours recevable ; bords recevables, milieu sophisme : 66 %.
- [x] 16. Mineurs (11 décembre : MONDE rééquilibré, 49 / 53 / 49, banc. 10 décembre : « Réparer », conclusion
      abandonnée allongée (plus courte 12 fois sur 40 au lieu de 40, banc) ; « Qui doit prouver ? », chaque réponse deux
      ou trois fois par partie (banc) ; PROBLEMES, deux leurres prudents mais faux (coffrets, au moins un six). Grand test,
      syllogismes : une forme valide en « certains » et une non valide en « jamais » (quatre familles de plus, 12 au
      lieu de 8, trois formes par case ; à validité égale, autant de conclusions crédibles que non crédibles ; banc
      « familles »). « Réparer » (11 décembre) : 16 « autres
      sophismes » et 7 réparations raccourcies ; la plus longue réécriture est la réparation 12 fois, l'autre sophisme 14,
      l'accusation 6, la conclusion 8 (banc)) : MONDE, valeur du milieu 46 % (33 %) ; PROBLEMES, « on ne peut pas conclure » 53 % ;
      syllogismes du Grand test, réponse constante par famille (75 %) ; « Qui doit prouver ? », « celui qui
      affirme » 38 % ; « Réparer », la conclusion abandonnée est toujours la plus courte ; `quizEnCours` écrit la
      bonne réponse dans le localStorage (inhérent à un site statique).

Sans effet mesurable : place de la bonne réponse (toujours mélangée), réponse la plus longue (MONDE, Grand test,
« Réparer »), VRAI_FAUX et VF_GT (équilibrés), mots absolus, syllogismes de l'atelier, sites fictifs, longueur des
répliques du débat, chrono (espérance négative), « Imprévisible », classes des zones de la pièce.

Non vérifié : « Graphiques trompeurs » en entier, ateliers de `pratiques.js` hors « Qui doit prouver ? », Planche de
Galton, illusions, « Le nord est où ? » sur les paires ordinaires. Scripts de mesure : dossier temporaire de la session
(non gardés).

## Tricheur et détracteur (second passage, même jour)

- [x] T1. Horloge (risque assumé, SECURITE.md corrigé) avancée de plus de 366 jours : `jourMax` effacé sans contrepartie (`app.js`, aujourdHui) ; points,
      séries, boîtes 5 et distinctions gardés. Contredit `SECURITE.md` (« se paie ensuite »).
- [x] T2. Pièce libre rejouable par l'adresse (`#piece/<niveau>-<graine>`) : maîtrise 1 000, distinctions, points.
- [x] T3. Axe D du Grand test : un d′ traité comme une proportion (`progression.js`), maîtrise jusqu'à 4 387 sur 1 000.
- [x] T4. Synchronisation : plafonds du jour propres à chaque appareil (`coffre.js`, fusion de `compteurs`).
- [x] T5. Niveau choisi librement : « Homme d'acier » obtenu par une partie abandonnée (`cloreAbandon`) ; multiplicateur
      de points au niveau 5 même à 50 %.
- [x] T6. (11 décembre : réponse déjà enregistrée gardée) Deux onglets : pièce du jour, vrai-faux et situation du jour enregistrés deux fois.
- [x] T7. (11 décembre : tentative enregistrée dès le début) Défi du jour rejouable en rechargeant (latent : caché tant que `PIECE_VISIBLE` est vrai).
- [x] T8. (vérifié le 11 décembre : « Même erreur ? » est compté à chaque réponse, « Notion → situation » ne compte nulle part, le chrono garde un record maximal : abandonner n'apporte rien) Séries non sauvegardées (« Même erreur ? », « Notion → situation », chrono) : on abandonne les mauvaises.
- [x] T9. (11 décembre : schémas « boite » et « grade ») Import : boîtes > 5 et grade hors de `GRADES` acceptés (risque assumé, bornes à ajouter).
- [x] T10. (10 décembre, soir : « Oreille fine » ne compte que des débats joués pour la première fois, champ `id` de `debats` ; banc. Duels : la maîtrise des notions ne leur donne que 20 %, et chaque duel tire une situation parmi celles des deux fiches : gardé) Distinctions faciles par mémorisation (duels, 12 débats).
- [x] D3. Parts de hasard (monde, classiques, qui-prouve, axe A ; graphiques et citations : à revoir) de la maîtrise fausses : monde (3 choix, c = 0,25), graphiques, classiques, citations,
      qui-prouve (trop sévère), Grand test axe A (0,3125 réel). Calculer c sur les questions posées.
- [x] D4. (11 décembre : « une seule tentative » vrai pour le défi du jour depuis T7 ; correctionPaire corrigée le 10 ; « on ne peut pas deviner » est un commentaire, juste pour le nombre et la place des saines) Textes contredits : « on ne peut pas deviner » (saines), « une seule tentative » (défi), « deux notions de la
      même famille » faux pour ad-hominem (`correctionPaire`).
- [x] D5. (11 décembre : d′ nul sans discrimination ; transfert corrigé le 10 ; vigilance : à expliquer, pas de score unique) Mesures sans repère de hasard : transfert (50 %), vigilance, d′ positif en répondant toujours « Recevable ».
