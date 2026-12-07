# Situations où une seconde notion est défendable (demi-point)

Contre-vérification du 7 décembre 2026 : 19 validés, 3 à corriger, 14 rejetés (sur 36). Douze rejets tiennent au type : defendableDe() (static/app.js) ignore une notion défendable d'un autre type que la réponse attendue (biais contre sophisme) ; leur fond est noté pour le cas où le code changerait. Trois autres situations (biais:negativite#4, sophismes:tireur-elite#3, et sur le fond biais:autorite#3) sont à réécrire plutôt qu'à demi-point.

Relu le 7 décembre 2026 : 36 entrées gardées, 5 écartées.
- biais:taille-echantillon#3 (généralisation hâtive) : trois cas et une règle explicite, la généralisation hâtive y convient au moins aussi bien ; situation à réécrire plutôt qu'à demi-point.
- biais:attribution#3 (autocomplaisance) : Hervé n'explique ni un succès ni un échec, c'est l'asymétrie acteur-observateur, que l'autocomplaisance ne couvre pas au sens strict.
- biais:aversion-perte#1 (coûts irrécupérables) : garder une action n'engage aucune ressource nouvelle ; l'effet de disposition relève de l'aversion à la perte, non des coûts irrécupérables.
- sophismes:post-hoc#1 (régression vers la moyenne) : un rhume qui guérit seul relève de l'évolution naturelle de la maladie, pas d'une régression après une mesure extrême.
- sophismes:hareng-rouge#1 (toi aussi) : le reproche ne vise ni le critique (un journaliste) ni la même faute ; le « toi aussi » n'y est qu'en apparence.

## biais:procureur#3
- situation : Une empreinte de chaussure correspond à une pointure que porte un homme sur cinquante. L'enquêteur en conclut que le suspect, qui chausse cette pointure, n'a qu'une chance sur cinquante d'être innocent.
- attendue : biais:procureur (Sophisme du procureur)
- défendable : biais:taux-de-base (Négligence du taux de base)
- explication FR : L'enquêteur ne se demande pas combien d'hommes chaussent cette pointure dans la population, donc combien d'innocents porteraient aussi l'indice : c'est bien une négligence du taux de base, dont le sophisme du procureur est la forme judiciaire. Mais l'erreur précise consiste à inverser une probabilité conditionnelle, en prenant la rareté de l'indice chez un innocent pour la probabilité que le suspect soit innocent : c'est ce renversement, au cours d'une enquête, que nomme la réponse attendue.
- explication EN : The investigator does not ask how many men in the population wear this shoe size, and so how many innocent people would also match the clue: that is indeed base rate neglect, of which the prosecutor’s fallacy is the courtroom form. But the precise error is to reverse a conditional probability, taking how rare the clue is among innocent people for the probability that the suspect is innocent: it is this reversal, in the course of an investigation, that the expected answer names.
- Contre-vérification : VALIDÉ : La fiche du procureur le dit cas particulier du taux de base ; l'explication nomme l'inversion P(indice | innocent) / P(innocent | indice), conforme aux deux fiches ; anglais fidèle.

## biais:procureur#4
- situation : Le témoin d'un délit en voiture a retenu deux lettres de la plaque, que partage une voiture sur mille. Un avocat de la partie civile affirme que l'accusé, propriétaire d'une telle voiture, est donc coupable à 99,9 %, dans une ville qui compte plusieurs centaines de milliers de voitures.
- attendue : biais:procureur (Sophisme du procureur)
- défendable : biais:taux-de-base (Négligence du taux de base)
- explication FR : L'avocat ignore les centaines de milliers de voitures de la ville, parmi lesquelles des centaines partagent ces deux lettres : c'est bien négliger le taux de base, dont le sophisme du procureur est la forme judiciaire. Mais l'élément décisif est le renversement opéré devant la justice : la probabilité qu'une voiture innocente porte ces lettres, un sur mille, devient la probabilité que l'accusé soit innocent.
- explication EN : The lawyer ignores the city’s hundreds of thousands of cars, hundreds of which share these two letters: that is indeed neglecting the base rate, of which the prosecutor’s fallacy is the courtroom form. But the decisive point is the reversal made before the court: the probability that an innocent car carries these letters, one in a thousand, becomes the probability that the accused is innocent.
- Contre-vérification : À CORRIGER : Lecture juste, mais « une voiture innocente » / « an innocent car » est impropre, et « un sur mille » doit s'accorder avec la probabilité (« une chance sur mille »).
```
explication FR : L'avocat ignore les centaines de milliers de voitures de la ville, parmi lesquelles des centaines partagent ces deux lettres : c'est bien négliger le taux de base, dont le sophisme du procureur est la forme judiciaire. Mais l'élément décisif est le renversement opéré devant la justice : la probabilité que la voiture d'un innocent porte ces lettres, une chance sur mille, devient la probabilité que l'accusé soit innocent.
explication EN : The lawyer ignores the city’s hundreds of thousands of cars, hundreds of which share these two letters: that is indeed neglecting the base rate, of which the prosecutor’s fallacy is the courtroom form. But the decisive point is the reversal made before the court: the probability that an innocent person’s car carries these letters, one in a thousand, becomes the probability that the accused is innocent.
```

## biais:cadrage#3
- situation : Une station-service annonce « 5 centimes de remise par litre pour paiement en espèces ». Une autre, aux mêmes prix, annonce « 5 centimes de supplément par litre pour paiement par carte ». Les clients jugent la seconde bien plus injuste.
- attendue : biais:cadrage (Effet de cadrage)
- défendable : biais:aversion-perte (Aversion à la perte)
- explication FR : Le supplément est vécu comme une perte, la remise comme un gain manqué, et une perte pèse plus lourd : l'aversion à la perte explique bien la réaction des clients. Mais la situation est construite sur des prix identiques décrits de deux façons : c'est la formulation seule qui change le jugement, et c'est ce que nomme l'effet de cadrage.
- explication EN : The surcharge is felt as a loss and the discount as a missed gain, and a loss weighs more: loss aversion does explain the customers’ reaction. But the situation is built on identical prices described in two ways: the wording alone changes the judgement, and that is what the framing effect names.
- Contre-vérification : À CORRIGER : Lecture solide (exemple classique de Thaler, où l'aversion à la perte est le mécanisme du cadrage), mais l'explication dit « la remise [vécue] comme un gain manqué » : c'est l'absence de remise, pour qui paie par carte, qui est un gain manqué.
```
explication FR : Payer par carte revient, dans un cas, à subir une perte (le supplément), dans l'autre, à renoncer à un gain (la remise), et une perte pèse plus lourd qu'un gain manqué : l'aversion à la perte explique bien la réaction des clients. Mais la situation est construite sur des prix identiques décrits de deux façons : c'est la formulation seule qui change le jugement, et c'est ce que nomme l'effet de cadrage.
explication EN : Paying by card means, in one case, suffering a loss (the surcharge) and, in the other, forgoing a gain (the discount), and a loss weighs more than a missed gain: loss aversion does explain the customers’ reaction. But the situation is built on identical prices described in two ways: the wording alone changes the judgement, and that is what the framing effect names.
```

## biais:aversion-perte#4
- situation : Lucas refuse de changer d'opérateur pour une offre moins chère, de peur de perdre ses avantages actuels, qu'il juge pourtant mineurs quand on lui demande de les citer.
- attendue : biais:aversion-perte (Aversion à la perte)
- défendable : biais:statu-quo (Biais du statu quo)
- explication FR : Lucas garde son opérateur actuel alors qu'une offre moins chère existe : il préfère bien la situation présente à une meilleure alternative. Mais la situation donne son motif, la peur de perdre des avantages qu'il juge lui-même mineurs : c'est le poids excessif d'une perte, non une simple inertie, qui le retient.
- explication EN : Lucas keeps his current provider although a cheaper offer exists: he does prefer the present situation to a better alternative. But the situation states his motive, the fear of losing perks he himself considers minor: it is the excessive weight of a loss, not mere inertia, that holds him back.
- Contre-vérification : VALIDÉ : La fiche du statu quo en fait une manifestation de l'aversion à la perte ; le motif donné (peur de perdre) départage bien ; anglais fidèle.

## biais:ikea#3
- situation : Après avoir monté seul une étagère bancale, Hugo refuse de la remplacer par une neuve, qu'il trouve « moins belle ».
- attendue : biais:ikea (Effet IKEA)
- défendable : biais:dotation (Effet de dotation)
- explication FR : Hugo possède cette étagère, et l'on accorde souvent plus de valeur à ce que l'on possède : l'effet de dotation joue sans doute aussi. Mais il l'a montée seul et la préfère à une neuve malgré ses défauts : c'est le travail qu'il y a mis, plus que la simple possession, qui explique son attachement.
- explication EN : Hugo owns this shelf, and we often value what we own more highly: the endowment effect is probably at work too. But he put it together himself and prefers it to a new one despite its flaws: it is the work he put into it, more than mere ownership, that explains his attachment.
- Contre-vérification : VALIDÉ : Conforme à la distinction des deux fiches (possession contre travail investi) ; anglais fidèle.

## biais:omission#2
- situation : Un médecin hésite à prescrire un traitement efficace qui comporte un faible risque d'effet secondaire grave, et préfère attendre, alors que l'absence de traitement fait courir un risque nettement plus élevé.
- attendue : biais:omission (Biais d'omission)
- défendable : biais:statu-quo (Biais du statu quo)
- explication FR : En attendant, le médecin s'en tient à l'option par défaut, ne rien changer : la préférence pour l'état actuel est bien présente. Mais ce qui le retient, c'est que le risque viendrait de son propre geste : il juge plus grave de nuire en agissant que de laisser courir un risque plus élevé en s'abstenant, ce qui est le propre du biais d'omission.
- explication EN : By waiting, the doctor sticks to the default option of changing nothing: a preference for the current state of affairs is indeed present. But what holds him back is that the risk would come from his own act: he judges harm caused by acting to be worse than a higher risk run by holding back, which is the hallmark of omission bias.
- Contre-vérification : VALIDÉ : Attendre est bien l'option par défaut ; l'explication reprend la distinction de la fiche (agir nuisible jugé pire que s'abstenir) ; anglais fidèle.

## biais:pic-fin#2
- situation : Un concert de deux heures, excellent du début à la fin, se termine par une panne de son de dix minutes. Une grande partie du public en garde un souvenir médiocre.
- attendue : biais:pic-fin (Règle du pic et de la fin)
- défendable : biais:negativite (Biais de négativité)
- explication FR : Une panne de dix minutes efface deux heures excellentes : le poids disproportionné d'un épisode négatif est bien présent. Mais la panne survient à la toute fin, et le souvenir du concert est jugé sur ce dernier moment, sans égard pour sa durée : c'est la place de l'épisode, plus que sa nature, que la situation met en avant.
- explication EN : A ten-minute breakdown wipes out two excellent hours: the outsized weight of a negative episode is indeed present. But the breakdown comes at the very end, and the concert is remembered by that last moment, regardless of its length: it is the position of the episode, more than its nature, that the situation highlights.
- Contre-vérification : VALIDÉ : La panne à la toute fin et la durée négligée départagent nettement ; la négativité y a bien sa part ; anglais fidèle.

## biais:raisonnement-motive#1
- situation : Deux supporters regardent le même match. Chacun trouve évidentes les fautes de l'équipe adverse et discutables celles de la sienne.
- attendue : biais:raisonnement-motive (Raisonnement motivé)
- défendable : biais:endogroupe (Favoritisme envers son groupe)
- explication FR : Chaque supporter juge plus sévèrement l'équipe adverse que la sienne : le favoritisme envers son groupe est bien là. Mais la situation insiste sur le fait qu'ils regardent le même match et en tirent des lectures opposées : c'est l'évaluation des mêmes faits, orientée vers la conclusion que chacun souhaite, qui est l'élément décisif.
- explication EN : Each fan judges the opposing team more harshly than their own: ingroup bias is indeed present. But the situation stresses that they watch the same match and read it in opposite ways: the decisive point is how the same facts are assessed, steered towards the conclusion each one wants.
- Contre-vérification : À CORRIGER : Lecture défendable, mais l'élément décisif proposé (« le même match, des lectures opposées ») vaut aussi pour biais:endogroupe#3, attendu en favoritisme ; ce qui distingue cette situation, c'est que la dispute porte sur les faits eux-mêmes (y a-t-il faute ?), non sur le jugement d'un acte admis.
```
explication FR : Chaque supporter juge son équipe plus favorablement que l'adversaire : le favoritisme envers son groupe est bien là. Mais ce qui diverge ici, c'est la lecture des faits eux-mêmes : devant le même match, chacun voit des fautes « évidentes » d'un côté et « discutables » de l'autre. C'est l'évaluation des données, orientée vers la conclusion que chacun souhaite, qui est l'élément décisif, et non le jugement porté sur un acte dont tous conviennent.
explication EN : Each fan judges their own team more kindly than the opponents: ingroup bias is indeed present. But what diverges here is the reading of the facts themselves: watching the same match, each sees “obvious” fouls on one side and “debatable” ones on the other. The decisive point is how the evidence is assessed, steered towards the conclusion each one wants, rather than the judgement passed on an act everyone agrees took place.
```

## biais:raisonnement-motive#2
- situation : Une chercheuse épluche minutieusement la méthode d'une étude qui contredit sa théorie, mais cite sans l'examiner une étude plus fragile qui la confirme.
- attendue : biais:raisonnement-motive (Raisonnement motivé)
- défendable : biais:confirmation (Biais de confirmation)
- explication FR : La chercheuse cite sans l'examiner l'étude qui confirme sa théorie et passe au crible celle qui la contredit : elle traite bien de façon préférentielle les informations qui confirment ce qu'elle croit. Mais il s'agit de sa propre théorie, et la sévérité de son examen varie selon la conclusion à laquelle elle tient : c'est ce désir d'aboutir à une conclusion qui lui importe qui fait le raisonnement motivé.
- explication EN : The researcher cites the study that supports her theory without examining it and scrutinises the one that contradicts it: she does favour the information that confirms what she believes. But it is her own theory, and how strictly she examines a study depends on the conclusion she cares about: it is this wish to reach a conclusion that matters to her that makes it motivated reasoning.
- Contre-vérification : VALIDÉ : Conforme à la distinction de la fiche (enjeu personnel, « sa propre théorie ») ; anglais fidèle et britannique (scrutinises).

## biais:monde-juste#4
- situation : Face à des sans-abri, Delphine pense qu'ils ont « sûrement fait de mauvais choix », sans rien savoir de leur histoire.
- attendue : biais:monde-juste (Croyance en un monde juste)
- défendable : biais:attribution (Erreur fondamentale d'attribution)
- explication FR : Delphine explique la situation des sans-abri par leurs choix plutôt que par des circonstances qu'elle ignore : c'est bien sous-estimer le poids de la situation. Mais ce qu'elle explique ainsi est un malheur, et son jugement revient à rendre les victimes responsables de leur sort : c'est ce que vise la croyance en un monde juste.
- explication EN : Delphine explains the plight of homeless people by their choices rather than by circumstances she knows nothing about: that is indeed underestimating the weight of the situation. But what she explains in this way is a misfortune, and her judgement amounts to holding the victims responsible for their fate: that is what the just-world hypothesis refers to.
- Contre-vérification : VALIDÉ : Conforme à la distinction de la fiche (comportement contre malheur imputé à la victime) ; anglais fidèle.

## biais:endogroupe#3
- situation : Supporter d'un club de football, Kévin juge « malin » un geste d'un joueur de son équipe qu'il qualifiait de « tricherie » chez l'adversaire.
- attendue : biais:endogroupe (Favoritisme envers son groupe)
- défendable : biais:raisonnement-motive (Raisonnement motivé)
- explication FR : Kévin qualifie le même geste différemment selon le camp qui le fait : il évalue les faits de façon à conclure en faveur de son équipe, ce qui relève bien du raisonnement motivé. Mais la situation met en avant l'appartenance : un geste identique est jugé plus favorablement chez un joueur de son équipe que chez un adversaire, ce qui est la définition même du favoritisme envers son groupe.
- explication EN : Kévin describes the same move differently depending on which side makes it: he assesses the facts so as to conclude in his team’s favour, which is indeed motivated reasoning. But the situation highlights belonging: an identical move is judged more kindly in a player from his own team than in an opponent, which is the very definition of ingroup bias.
- Contre-vérification : VALIDÉ : Le geste est admis par tous, seule sa qualification change selon le camp : le favoritisme l'emporte nettement ; le raisonnement motivé se défend ; anglais fidèle.

## biais:conformisme#3
- situation : À une réunion, chacun approuve à voix haute un projet ; Laura, qui le trouve mal conçu, approuve aussi.
- attendue : biais:conformisme (Conformisme)
- défendable : biais:pensee-groupe (Pensée de groupe)
- explication FR : Une réunion, une approbation générale à voix haute, une réserve tue : plusieurs ingrédients de la pensée de groupe sont présents. Mais la situation suit une seule personne, Laura, qui s'aligne sur l'avis des autres contre son propre jugement, sans rien dire de la décision du groupe ni de sa cohésion : c'est le conformisme, qui est individuel.
- explication EN : A meeting, open approval all round, an unspoken reservation: several ingredients of groupthink are present. But the situation follows a single person, Laura, who falls in with the others’ view against her own judgement, and says nothing of the group’s decision or its cohesion: that is conformity, which is individual.
- Contre-vérification : VALIDÉ : Conforme à la distinction des deux fiches (individuel contre collectif) ; anglais fidèle.

## biais:pensee-groupe#2
- situation : Le conseil d'administration d'une banque approuve à l'unanimité une acquisition risquée. Plus tard, plusieurs membres reconnaissent avoir eu des doutes, mais chacun pensait être le seul.
- attendue : biais:pensee-groupe (Pensée de groupe)
- défendable : biais:conformisme (Conformisme)
- explication FR : Chaque membre a approuvé malgré ses doutes, en s'alignant sur ce qu'il croyait être l'avis de tous : c'est bien du conformisme, membre par membre. Mais la situation décrit un conseil entier qui prend une décision risquée à l'unanimité, chacun se croyant seul à douter : cette illusion d'unanimité et l'échec collectif de la délibération sont la marque de la pensée de groupe.
- explication EN : Each member approved despite their doubts, falling in with what they thought everyone else believed: that is indeed conformity, member by member. But the situation describes a whole board taking a risky decision unanimously, each member thinking they alone had doubts: this illusion of unanimity and the collective failure to deliberate are the hallmark of groupthink.
- Contre-vérification : VALIDÉ : Conforme à la distinction des deux fiches ; l'illusion d'unanimité est un symptôme classique de la pensée de groupe (Janis) ; anglais fidèle.

## biais:apophenie#4
- situation : Un joueur note depuis des mois les résultats de la roulette d'un casino en ligne et pense avoir découvert une « séquence » qui revient, alors que les tirages sont indépendants.
- attendue : biais:apophenie (Apophénie)
- défendable : biais:erreur-du-joueur (Erreur du joueur)
- explication FR : Le joueur croit pouvoir prévoir les prochains tirages d'après les précédents, alors qu'ils sont indépendants : c'est la croyance de fond de l'erreur du joueur. Mais il n'attend pas qu'un résultat vienne compenser les précédents : il croit avoir découvert un motif qui revient dans des données aléatoires, et c'est cette perception d'une structure inexistante que nomme l'apophénie.
- explication EN : The player believes he can predict the next spins from the previous ones, although they are independent: that is the core belief of the gambler’s fallacy. But he is not waiting for a result to make up for the earlier ones: he believes he has found a recurring pattern in random data, and it is this perception of a structure that is not there that apophenia names.
- Contre-vérification : VALIDÉ : La croyance en une dépendance des tirages se défend ; l'absence d'attente de compensation départage bien ; anglais fidèle.

## biais:planification#3
- situation : Pour son déménagement, Rémi prévoit une matinée. Comme pour ses deux déménagements précédents, il lui faut le week-end entier.
- attendue : biais:planification (Erreur de planification)
- défendable : biais:optimisme (Biais d'optimisme)
- explication FR : Rémi compte que tout se passera mieux que d'habitude : c'est bien une forme d'optimisme, dont l'erreur de planification est un cas particulier. Mais la situation porte sur la durée d'une tâche à venir, sous-estimée malgré deux expériences identiques : c'est cette sous-estimation, qui persiste malgré les précédents, que nomme l'erreur de planification.
- explication EN : Rémi counts on things going better than usual: that is indeed a form of optimism, of which the planning fallacy is a particular case. But the situation is about how long an upcoming task will take, underestimated despite two identical experiences: it is this underestimate, persisting despite past experience, that the planning fallacy names.
- Contre-vérification : VALIDÉ : La distinction de la fiche fait de l'erreur de planification une forme d'optimisme ; les deux précédents départagent ; anglais fidèle.

## biais:planification#4
- situation : Une commune annonce l'ouverture de la nouvelle médiathèque pour la rentrée, sans tenir compte du fait que tous ses chantiers récents ont pris un an de retard.
- attendue : biais:planification (Erreur de planification)
- défendable : biais:optimisme (Biais d'optimisme)
- explication FR : La commune parie que ce chantier échappera aux retards de tous les précédents : c'est bien une forme d'optimisme, dont l'erreur de planification est un cas particulier. Mais l'objet précis de l'erreur est un délai, annoncé sans tenir compte des retards déjà constatés sur des projets semblables : c'est ce que nomme l'erreur de planification.
- explication EN : The council is betting that this project will escape the delays of all the previous ones: that is indeed a form of optimism, of which the planning fallacy is a particular case. But what the error bears on is a deadline, announced without taking into account the delays already seen on similar projects: that is what the planning fallacy names.
- Contre-vérification : VALIDÉ : Même raisonnement que #3, sur un délai institutionnel ; anglais fidèle.

## sophismes:tu-quoque#3
- situation : Une médecin conseille à un patient d'arrêter de fumer ; il rétorque : « Vous fumez bien, vous ! » et ignore le conseil.
- attendue : sophismes:tu-quoque (Toi aussi)
- défendable : sophismes:ad-hominem (Attaque personnelle)
- explication FR : Le patient écarte le conseil en s'en prenant à la médecin plutôt qu'à ses raisons : c'est une attaque personnelle, dont le « toi aussi » est une forme particulière. Mais l'attaque porte précisément sur la contradiction entre ce qu'elle conseille et ce qu'elle fait : c'est cette accusation d'incohérence qui définit le « toi aussi ».
- explication EN : The patient dismisses the advice by going after the doctor rather than her reasons: that is a personal attack, of which “you too” is a particular form. But the attack targets precisely the gap between what she advises and what she does: it is this charge of inconsistency that defines the “you too” fallacy.
- Contre-vérification : VALIDÉ : La fiche fait du « toi aussi » une forme d'attaque personnelle ; la contradiction paroles-actes départage ; anglais fidèle.

## sophismes:tu-quoque#4
- situation : Accusé de retards répétés, un employé répond à son chef : « Vous êtes arrivé en retard lundi », et considère la discussion close.
- attendue : sophismes:tu-quoque (Toi aussi)
- défendable : sophismes:ad-hominem (Attaque personnelle)
- explication FR : L'employé répond au reproche en visant son chef plutôt qu'en répondant sur ses propres retards : c'est une attaque personnelle, dont le « toi aussi » est une forme particulière. Mais ce qu'il lui oppose est précis : le chef fait lui-même ce qu'il reproche, et l'employé en conclut que la critique tombe, ce qui est le mouvement exact du « toi aussi ».
- explication EN : The employee answers the complaint by turning on his manager instead of addressing his own lateness: that is a personal attack, of which “you too” is a particular form. But what he raises is specific: the manager does the very thing he criticises, and the employee concludes that the criticism no longer stands, which is exactly the move of the “you too” fallacy.
- Contre-vérification : VALIDÉ : Même raisonnement ; le chef fait ce qu'il reproche et la critique est déclarée close ; anglais fidèle.

## sophismes:homme-de-paille#1
- situation : Une chercheuse propose de mieux encadrer l'expérimentation animale. Son contradicteur répond : « Vous préférez donc tester les médicaments directement sur des enfants ? »
- attendue : sophismes:homme-de-paille (Homme de paille)
- défendable : sophismes:faux-dilemme (Faux dilemme)
- explication FR : La réplique suppose qu'il n'y a que deux voies, l'expérimentation animale telle qu'elle est ou des essais sur des enfants : on y trouve bien un faux dilemme. Mais la chercheuse n'a proposé que de mieux encadrer l'expérimentation, et son contradicteur lui prête une position extrême qu'elle n'a pas, pour la réfuter plus facilement : c'est cette déformation de sa position qui est l'élément décisif.
- explication EN : The reply assumes there are only two paths, animal testing as it stands or trials on children: that is indeed a false dilemma. But the researcher only proposed better regulation of animal testing, and her opponent attributes to her an extreme position she does not hold, to refute it more easily: it is this distortion of her position that is decisive.
- Contre-vérification : VALIDÉ : L'alternative implicite (statu quo ou essais sur des enfants) est un vrai faux dilemme ; la déformation de la proposition départage ; anglais fidèle.

## sophismes:juste-milieu#2
- situation : « Les uns affirment que ce vaccin provoque l'autisme, les autres que non : la vérité doit être entre les deux, il existe sans doute un petit risque. »
- attendue : sophismes:juste-milieu (Sophisme du juste milieu)
- défendable : sophismes:fausse-equivalence (Fausse équivalence)
- explication FR : La phrase met les deux positions sur le même plan sans regarder ce qui fonde chacune : on y trouve l'ingrédient de la fausse équivalence. Mais elle va plus loin et conclut que la vérité se situe entre les deux, « un petit risque » : c'est ce partage par le milieu qui est l'élément décisif.
- explication EN : The statement puts both positions on the same footing without looking at what supports each one: that is the ingredient of false equivalence. But it goes further and concludes that the truth lies between the two, “a small risk”: it is this splitting of the difference that is decisive.
- Contre-vérification : VALIDÉ : Conforme à la distinction des deux fiches ; le partage par le milieu (« un petit risque ») départage ; anglais fidèle.

## sophismes:brandolini#1
- situation : Lors d'un débat public, un invité cite en rafale une vingtaine d'« études » et d'anecdotes. Son contradicteur en réfute trois ; l'invité conclut : « Et les dix-sept autres ? Vous n'avez rien à répondre. »
- attendue : sophismes:brandolini (Mitraillage d'arguments)
- défendable : sophismes:ignorance (Appel à l'ignorance)
- explication FR : L'invité tient ses dix-sept autres éléments pour établis parce que son contradicteur ne les a pas réfutés : c'est bien conclure qu'une affirmation est vraie faute de preuve du contraire. Mais cette conclusion n'est que le dernier temps d'une stratégie, citer en rafale plus d'éléments qu'il n'est possible d'en réfuter dans le temps du débat : c'est ce déluge qui fait le mitraillage d'arguments.
- explication EN : The guest treats his seventeen other points as established because his opponent has not refuted them: that is indeed concluding that a claim is true for lack of proof to the contrary. But this conclusion is only the last step of a strategy, reeling off more points than can possibly be refuted in the time of the debate: it is this flood that makes it a Gish gallop.
- Contre-vérification : VALIDÉ : La forme de la fiche finit justement par « les autres sont incontestés » ; le déluge départage ; anglais fidèle (nom du site : Gish gallop).

## sophismes:hors-contexte#1
- situation : Un adversaire politique diffuse l'extrait d'un discours où une ministre déclare « Il faut augmenter les impôts », en coupant la suite : « … disent mes adversaires, et je m'y oppose. »
- attendue : sophismes:hors-contexte (Citation hors contexte)
- défendable : sophismes:homme-de-paille (Homme de paille)
- explication FR : L'adversaire prête à la ministre une position qu'elle ne défend pas, et qu'elle combat même, pour mieux l'attaquer : on retrouve l'effet de l'homme de paille. Mais le moyen est précis : une phrase réelle, citée mot pour mot et amputée de sa suite ; c'est cette coupe d'une citation, et non une caricature de sa pensée, qui est l'élément décisif.
- explication EN : The opponent attributes to the minister a position she does not hold, and in fact opposes, the better to attack her: this has the effect of a straw man. But the means is specific: a real sentence, quoted word for word and cut off from what follows; it is this clipping of a quotation, not a caricature of her views, that is decisive.
- Contre-vérification : VALIDÉ : Conforme à la forme de la fiche (« X, mais en réalité Y » cité « X ») ; l'effet d'homme de paille se défend ; anglais fidèle.

## Écartés à la contre-vérification

### biais:disponibilite#3
- situation : Depuis qu'une amie s'est fait voler son vélo devant la gare, Nora est persuadée que les vols de vélos y sont devenus quotidiens, sans avoir jamais consulté le moindre chiffre.
- attendue : biais:disponibilite (Heuristique de disponibilité)
- défendable : sophismes:generalisation-hative (Généralisation hâtive)
- explication FR : Nora passe d'un seul vol, celui de son amie, à une affirmation générale sur la fréquence des vols à la gare : c'est bien conclure à partir d'un nombre de cas insuffisant. Mais ce qui règle son estimation, c'est la vivacité de ce cas proche, qui lui revient à l'esprit et tient lieu de chiffre : c'est la facilité du souvenir, non un raisonnement explicite, qui fait son erreur.
- explication EN : Nora moves from a single theft, her friend’s, to a general claim about how often bikes are stolen at the station: that is indeed drawing a conclusion from too few cases. But what sets her estimate is how vivid this close case is, coming back to mind in place of any figure: her error comes from how easily the memory springs to mind, not from explicit reasoning.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable (un seul cas, conclusion générale), explication juste.

### biais:taille-echantillon#4
- situation : Les communes où le taux d'une maladie rare est le plus élevé sont presque toutes de très petits villages ; un journal y cherche une cause locale, sans remarquer que les taux les plus bas se trouvent aussi dans de très petits villages.
- attendue : biais:taille-echantillon (Négligence de la taille de l'échantillon)
- défendable : sophismes:tireur-elite (Sophisme du tireur d'élite)
- explication FR : Le journal remarque après coup des taux élevés dans quelques villages et y cherche une cause locale, sans se demander combien de villages présenteraient un tel écart par hasard : c'est bien la démarche du tireur d'élite. Mais l'élément décisif est la taille de ces villages : les taux les plus bas s'y trouvent aussi, signe que de petits effectifs produisent des écarts extrêmes dans les deux sens.
- explication EN : The paper notices high rates in a few villages after the fact and looks for a local cause there, without asking how many villages would show such a gap by chance: that is indeed the Texas sharpshooter’s approach. But the decisive point is the size of these villages: the lowest rates are found there too, a sign that small numbers produce extreme gaps in both directions.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, explication juste.

### biais:regression-moyenne#4
- situation : Les élèves qui ont eu les pires notes au premier contrôle suivent un soutien ; au second contrôle, leurs notes remontent, et le professeur y voit la preuve de l'efficacité du soutien, sans groupe de comparaison.
- attendue : biais:regression-moyenne (Négligence de la régression vers la moyenne)
- défendable : sophismes:post-hoc (Post hoc ergo propter hoc)
- explication FR : Le professeur attribue la remontée des notes au soutien parce qu'elle l'a suivi : c'est bien conclure d'une succession à une cause. Mais l'élément décisif est que ces élèves ont été choisis pour leurs pires notes : un résultat extrême tend à se rapprocher de la moyenne au contrôle suivant, avec ou sans soutien, et c'est ce retour que l'on prend pour un effet.
- explication EN : The teacher credits the extra lessons with the rise in marks because it came after them: that is indeed inferring a cause from a sequence. But the decisive point is that these pupils were chosen for their worst marks: an extreme result tends to move back towards the average at the next test, with or without help, and it is this return that is taken for an effect.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture solide (la fiche cite elle-même le post hoc en distinction), explication juste.

### biais:survivant#4
- situation : Un site de conseils ne publie que les témoignages de créateurs d'entreprise qui ont réussi en quittant tout du jour au lendemain, et recommande d'en faire autant.
- attendue : biais:survivant (Biais du survivant)
- défendable : sophismes:cherry-picking (Cueillette de cerises)
- explication FR : Le site ne montre que les témoignages favorables à sa recommandation et laisse les autres de côté : on y trouve bien la forme d'une cueillette de cerises. Mais le conseil repose sur les seuls créateurs qui ont réussi : ceux qui ont tout quitté et échoué, absents de l'échantillon, sont précisément ceux qui le contrediraient, et c'est ce filtre par l'issue qui fausse la conclusion.
- explication EN : The site shows only the testimonials that support its advice and leaves the others aside: this does have the shape of cherry-picking. But the advice rests on the successful founders alone: those who gave everything up and failed, missing from the sample, are precisely the ones who would contradict it, and it is this filter by outcome that skews the conclusion.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : douteux de surcroît : selon la distinction de la fiche, quand c'est l'auteur (ici le site) qui choisit les témoignages, c'est la cueillette de cerises ; la situation, qui ne dit pas que seuls les gagnants témoignent, rend les deux lectures au moins égales et serait à réécrire.

### biais:negativite#4
- situation : Après une journée de vacances agréable gâchée en fin d'après-midi par une dispute de dix minutes, Marc décrit la journée comme « ratée ».
- attendue : biais:negativite (Biais de négativité)
- défendable : biais:pic-fin (Règle du pic et de la fin)
- explication FR : La dispute survient en fin de journée, et une longue journée est jugée sur un épisode de dix minutes : la règle du pic et de la fin rend bien compte d'une partie de ce jugement. Mais la situation oppose une journée agréable à un unique moment désagréable, et c'est le poids écrasant de ce moment négatif, plus que sa place, qu'elle met en avant.
- explication EN : The argument comes at the end of the day, and a long day is judged by a ten-minute episode: the peak-end rule does account for part of this judgement. But the situation sets a pleasant day against a single unpleasant moment, and what it highlights is the overwhelming weight of that negative moment, more than its position.
- Contre-vérification : REJETÉ : La dispute survient « en fin d'après-midi » et est sans doute le pic de la journée : la règle du pic et de la fin y convient au moins aussi bien, et l'élément dit décisif (« une journée agréable contre un unique moment désagréable ») vaut aussi pour biais:pic-fin#2, attendu en pic et fin ; de plus l'explication écrit « en fin de journée ». Situation à réécrire (dispute en début de journée, par exemple) plutôt qu'à demi-point.

### biais:croyance-logique#2
- situation : « Tous les oiseaux ont des ailes. Les pingouins ont des ailes. Donc les pingouins sont des oiseaux. » Presque tous les participants jugent ce raisonnement valide, alors que sa conclusion, vraie, ne découle pas des prémisses.
- attendue : biais:croyance-logique (Biais de croyance)
- défendable : sophismes:affirmation-consequent (Affirmation du conséquent)
- explication FR : Transcrit en « si… alors », le raisonnement a bien la forme d'une affirmation du conséquent : de « si c'est un oiseau, il a des ailes » et « il a des ailes », on tire « c'est un oiseau ». Mais la situation porte sur le jugement des participants, qui le croient valide parce que sa conclusion est vraie : c'est ce jugement guidé par la plausibilité, plus que la faute du raisonnement, que vise la réponse attendue.
- explication EN : Rewritten as “if… then”, the argument does have the form of affirming the consequent: from “if it is a bird, it has wings” and “it has wings”, it concludes “it is a bird”. But the situation is about the participants’ judgement, who think it valid because its conclusion is true: it is this judgement guided by plausibility, more than the flaw in the argument, that the expected answer targets.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, explication juste.

### biais:croyance-logique#4
- situation : « Les médicaments sont utiles. Ce sirop est utile. Donc ce sirop est un médicament. » Plusieurs participants le jugent valide parce que la conclusion leur paraît plausible.
- attendue : biais:croyance-logique (Biais de croyance)
- défendable : sophismes:affirmation-consequent (Affirmation du conséquent)
- explication FR : Le raisonnement conclut de « les médicaments sont utiles » et « ce sirop est utile » que le sirop est un médicament : c'est, sous une autre forme, une affirmation du conséquent. Mais la situation dit pourquoi les participants le jugent valide, parce que la conclusion leur paraît plausible : c'est cette confusion entre plausibilité de la conclusion et validité, et non l'argument lui-même, qui est l'objet de la question.
- explication EN : The argument concludes from “medicines are useful” and “this syrup is useful” that the syrup is a medicine: in another guise, that is affirming the consequent. But the situation says why participants judge it valid, because the conclusion seems plausible to them: it is this confusion between a plausible conclusion and a valid argument, not the argument itself, that the question is about.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable (moyen terme non distribué), explication juste.

### biais:halo#3
- situation : Un acteur célèbre et sympathique donne son avis sur une question économique ; une partie du public le juge compétent sur ce sujet aussi.
- attendue : biais:halo (Effet de halo)
- défendable : sophismes:autorite (Argument d'autorité)
- explication FR : Le public accorde du crédit à une personne célèbre hors de son domaine de compétence : c'est la situation type de l'argument d'autorité. Mais la situation décrit un jugement sur la personne, qui passe de « célèbre et sympathique » à « compétente en économie » : c'est l'extension d'une qualité à une autre sans lien logique, l'effet de halo, et non le fait de tenir une affirmation pour vraie.
- explication EN : The public gives credit to a famous person outside their field of competence: that is the textbook setting of an appeal to authority. But the situation describes a judgement about the person, who goes from “famous and likeable” to “competent in economics”: it is one quality spreading to another with no logical link, the halo effect, rather than accepting a claim as true.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : défendable mais faible : l'acteur n'est pas présenté comme une autorité, et l'explication l'affirme un peu vite (« situation type »).

### biais:faux-consensus#1
- situation : Au lendemain d'une élection, Valérie est stupéfaite : « Je ne connais personne qui a voté pour lui. Comment a-t-il pu gagner ? »
- attendue : biais:faux-consensus (Effet de faux consensus)
- défendable : sophismes:generalisation-hative (Généralisation hâtive)
- explication FR : Valérie déduit le vote de tout un pays de son seul entourage, un échantillon qui n'a rien de représentatif : c'est bien généraliser à partir de cas non représentatifs. Mais sa stupeur montre qu'elle tenait pour majoritaire l'opinion qui est la sienne et celle de ses proches : c'est cette surestimation de la part des gens qui pensent comme nous qui est l'élément décisif.
- explication EN : Valérie infers how a whole country voted from her own circle alone, a sample that is anything but representative: that is indeed generalising from unrepresentative cases. But her astonishment shows that she took the view held by her and those around her to be the majority one: the decisive point is this overestimate of how many people think as we do.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, explication juste.

### biais:autorite#3
- situation : Un patient arrête un traitement efficace parce qu'un homme en blouse blanche le lui a conseillé dans une vidéo, sans vérifier s'il est médecin.
- attendue : biais:autorite (Soumission à l'autorité)
- défendable : sophismes:autorite (Argument d'autorité)
- explication FR : Le patient tient un conseil pour fondé parce qu'il vient d'une figure qui a l'air d'une autorité, sans autre justification : on retrouve bien la structure de l'argument d'autorité. Mais il agit, au point d'arrêter un traitement efficace, sur la foi d'un simple signe extérieur, la blouse blanche, sans rien vérifier : c'est cette déférence envers une autorité perçue comme légitime, qui le pousse à agir, que nomme la réponse attendue.
- explication EN : The patient takes a piece of advice to be sound because it comes from a figure who looks like an authority, with no other justification: this does have the structure of an appeal to authority. But he acts, to the point of stopping an effective treatment, on the strength of a mere outward sign, the white coat, without checking anything: it is this deference to an authority seen as legitimate, which drives him to act, that the expected answer names.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de biais ne contiennent que des biais ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : douteux de surcroît : la fiche définit la soumission à l'autorité comme exécuter des ordres ; un conseil donné dans une vidéo n'en est pas un, et l'argument d'autorité y convient au moins aussi bien : situation à réécrire plutôt qu'à demi-point.

### sophismes:tireur-elite#3
- situation : Un voyant publie en fin d'année la liste des prédictions qui se sont réalisées, sans mentionner les dizaines d'autres qui ont échoué.
- attendue : sophismes:tireur-elite (Sophisme du tireur d'élite)
- défendable : sophismes:cherry-picking (Cueillette de cerises)
- explication FR : Le voyant ne présente que les prédictions réussies et passe sous silence celles qui ont échoué : c'est bien la définition de la cueillette de cerises. Mais ces réussites sont choisies après coup parmi des dizaines de tentatives, où quelques succès étaient attendus par le seul hasard, et présentées comme la preuve d'un don : c'est le regroupement repéré après coup et donné pour significatif qui fait le tireur d'élite.
- explication EN : The clairvoyant presents only the predictions that came true and says nothing of those that failed: that is indeed the definition of cherry-picking. But these hits are picked after the fact from dozens of attempts, among which a few successes were to be expected by chance alone, and presented as proof of a gift: it is the cluster spotted after the fact and passed off as meaningful that makes it the Texas sharpshooter fallacy.
- Contre-vérification : REJETÉ : « Ne publie que les prédictions réalisées, sans mentionner les dizaines d'autres qui ont échoué » est mot pour mot la définition de la cueillette de cerises (fiche) ; aucune cible n'est redessinée après coup, les prédictions précédaient les faits : la cueillette y convient au moins aussi bien, voire mieux. Situation à réécrire plutôt qu'à demi-point.

### sophismes:tireur-elite#4
- situation : Un investisseur sélectionne après coup, dans des années de cours de bourse, les quelques motifs qui ont précédé une hausse, et y voit une méthode infaillible.
- attendue : sophismes:tireur-elite (Sophisme du tireur d'élite)
- défendable : biais:apophenie (Apophénie)
- explication FR : L'investisseur perçoit, dans des années de cours de bourse, des motifs qu'il croit porteurs de sens : c'est bien la tendance que décrit l'apophénie. Mais il les sélectionne après coup, en ne gardant que ceux qui ont précédé une hausse, et en tire une méthode, donc un argument : c'est la cible dessinée autour des impacts, propre au tireur d'élite.
- explication EN : The investor sees, in years of share prices, patterns he believes to be meaningful: that is indeed the tendency apophenia describes. But he picks them after the fact, keeping only those that came before a rise, and turns them into a method, and so into an argument: it is the target drawn around the bullet holes, typical of the Texas sharpshooter fallacy.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de sophismes ne contiennent que des sophismes ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, conforme à la distinction des deux fiches.

### sophismes:tradition#1
- situation : Un comité refuse de remplacer une procédure papier par un formulaire en ligne : « Ce système fonctionne depuis quarante ans dans notre service. »
- attendue : sophismes:tradition (Appel à la tradition)
- défendable : biais:statu-quo (Biais du statu quo)
- explication FR : Le comité préfère garder la procédure existante plutôt que d'adopter une alternative : la préférence pour l'état actuel est bien présente. Mais il la justifie explicitement par l'ancienneté, « depuis quarante ans » : c'est cet argument tiré de la durée d'une pratique qui fait l'appel à la tradition.
- explication EN : The committee prefers to keep the existing procedure rather than adopt an alternative: a preference for the current state of affairs is indeed present. But it justifies this explicitly by age, “for forty years”: it is this argument drawn from how long a practice has lasted that makes it an appeal to tradition.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de sophismes ne contiennent que des sophismes ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, explication juste.

### sophismes:consequences#1
- situation : Un dirigeant refuse de croire aux résultats d'un audit indiquant une fraude interne : « Si c'était vrai, l'entreprise ne s'en remettrait pas. Il y a forcément une erreur. »
- attendue : sophismes:consequences (Appel aux conséquences)
- défendable : biais:raisonnement-motive (Raisonnement motivé)
- explication FR : Le dirigeant rejette les résultats de l'audit parce qu'ils mènent à une conclusion qu'il ne veut pas admettre : son évaluation des données est bien guidée par le désir d'une conclusion. Mais il le dit sous la forme d'un argument explicite, « si c'était vrai, ce serait catastrophique, donc c'est faux » : c'est ce passage de conséquences indésirables à la fausseté qui fait l'appel aux conséquences.
- explication EN : The executive rejects the audit findings because they lead to a conclusion he will not accept: his assessment of the evidence is indeed driven by the wish for a conclusion. But he puts it as an explicit argument, “if it were true, it would be a disaster, so it is false”: it is this move from unwelcome consequences to falsehood that makes it an appeal to consequences.
- Contre-vérification : REJETÉ : Inapplicable en l'état : defendableDe() (app.js) n'accepte qu'une notion du même type que la réponse attendue, et les propositions d'un quiz de sophismes ne contiennent que des sophismes ; l'entrée serait ignorée (et, si le code changeait, une notion de l'autre catégorie se signalerait d'elle-même parmi les options). Sur le fond : lecture défendable, explication juste.
