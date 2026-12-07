# Propositions : situations saines (quiz)

**Bilan de la contre-vérification (7 décembre 2026)** : 30 éléments examinés ; 20 validés, 10 à corriger, 0 rejetés. Chaque situation a été relue contre la fiche proche de `static/donnees.js` (définition, forme, distinction) ; les 30 identifiants « proche » existent. Aucun élément écarté, donc pas de section « Écartés ».

Raisonnements corrects qui ressemblent à une notion sans la commettre. Le joueur voit quatre notions et « Aucun biais :
le raisonnement tient » (ou « Aucun sophisme : l'argument tient »). Situations inventées : aucun chiffre réel, aucune
personne réelle. À contre-vérifier (raisonnement, et non sources) avant intégration.

# Biais

## prix-de-reference
- type : biais
- proche : biais:ancrage
- cas FR : Sur un site de petites annonces, un vendeur propose un vélo électrique d'occasion à 1 400 €. Avant de répondre, Priya relève le prix de ce modèle dans une dizaine d'annonces récentes et sur un site de reprise, qui tournent autour de 800 €. Elle propose 780 € au vendeur, en lui envoyant les liens des annonces comparables.
- explication FR : Priya fixe son offre d'après des prix de marché qu'elle a relevés elle-même, indépendamment du premier chiffre annoncé. Il y aurait eu ancrage si elle avait négocié à partir des 1 400 €, par exemple en proposant « un peu moins », sans autre point de comparaison.
- cas EN : On a classified ads site, a seller is asking €1,400 for a second-hand electric bike. Before replying, Priya notes the price of this model in a dozen recent listings and on a trade-in site, which hover around €800. She offers the seller €780, sending him the links to the comparable listings.
- explication EN : Priya sets her offer from market prices she has gathered herself, independently of the first figure on the table. It would have been anchoring had she bargained from the €1,400, for instance by offering “a bit less”, with nothing else to compare against.

Contre-vérification : VALIDÉ. Offre fondée sur des prix de marché relevés indépendamment du prix affiché : aucun ancrage ; l'explication oppose bien la négociation « un peu moins que 1 400 € ». Traduction fidèle, `biais:ancrage` existe.

## grippe-en-famille
- type : biais
- proche : biais:taux-de-base
- cas FR : En pleine épidémie de grippe, les deux colocataires d'Amara ont été diagnostiqués grippés la semaine précédente. Amara a maintenant de la fièvre, des courbatures et une toux sèche, et son autotest de grippe est positif. Son médecin conclut par téléphone qu'il s'agit très probablement de la grippe et lui conseille de rester chez elle.
- explication FR : Avant même le test, la grippe était déjà l'explication la plus probable : épidémie, contacts malades, symptômes typiques. Le résultat positif s'ajoute à une probabilité de départ élevée. Il y aurait eu oubli du taux de base si l'on avait conclu de la même façon pour une maladie rare, sur la seule foi d'un test positif chez une personne sans exposition ni symptôme.
- cas EN : In the middle of a flu epidemic, Amara’s two flatmates were diagnosed with flu the week before. Amara now has a fever, aches and a dry cough, and her home flu test is positive. Her doctor concludes over the phone that it is very probably flu and advises her to stay at home.
- explication EN : Even before the test, flu was already the likeliest explanation: an epidemic, sick contacts, typical symptoms. The positive result adds to a high starting probability. Base rate neglect would have meant drawing the same conclusion about a rare disease from a positive test alone, in someone with neither exposure nor symptoms.

Contre-vérification : VALIDÉ. Probabilité a priori élevée (épidémie, contacts malades, symptômes typiques) combinée au test : raisonnement bayésien correct ; le contre-exemple (maladie rare, test seul) correspond à la définition de la fiche. Traduction fidèle.

## cartes-sans-remise
- type : biais
- proche : biais:erreur-du-joueur
- cas FR : Leïla et Ousmane jouent avec un jeu de 32 cartes, 16 rouges et 16 noires, qu'ils retournent une à une sans les remettre dans le paquet. Sur les 14 premières cartes, 12 sont rouges. Leïla parie que la suivante sera noire : « Il en reste beaucoup plus de noires que de rouges. »
- explication FR : Les cartes tirées ne reviennent pas dans le paquet : il reste 4 rouges et 14 noires, et la noire est bien plus probable. L'erreur du joueur suppose des tirages indépendants, comme une roulette ou une pièce, où une série de rouges ne change rien à la suite ; ce n'est pas le cas ici.
- cas EN : Leïla and Ousmane are playing with a 32-card deck, 16 red and 16 black, turning the cards over one by one without putting them back. Of the first 14 cards, 12 are red. Leïla bets that the next one will be black: “There are far more black cards left than red ones.”
- explication EN : Drawn cards do not go back into the deck: 4 red and 14 black remain, so black is far more likely. The gambler’s fallacy assumes independent draws, as with a roulette wheel or a coin, where a run of reds changes nothing about what follows; that is not the case here.

Contre-vérification : VALIDÉ. Calcul exact (16 − 12 = 4 rouges, 16 − 2 = 14 noires) ; tirages dépendants, donc hors du champ de la fiche (« événement aléatoire indépendant »). Bon piège, traduction fidèle.

## soutien-tire-au-sort
- type : biais
- proche : biais:regression-moyenne
- cas FR : Un collège repère les quarante élèves aux plus mauvaises notes de mathématiques du trimestre. Par tirage au sort, vingt suivent un soutien deux fois par semaine, les vingt autres non. Au trimestre suivant, les deux groupes progressent, mais nettement plus le premier. La principale, Mme Haddad, attribue au soutien l'écart entre les deux groupes, et non toute la progression.
- explication FR : Des élèves choisis pour leurs notes extrêmes remontent en partie d'eux-mêmes, ce qui explique la progression du groupe sans soutien. En ne créditant au soutien que l'écart avec ce groupe témoin tiré au sort, Mme Haddad neutralise ce retour vers la moyenne. Il y aurait eu biais si elle avait attribué au soutien toute la remontée, sans groupe de comparaison.
- cas EN : A secondary school identifies the forty pupils with the lowest maths marks of the term. By drawing lots, twenty get extra support twice a week and the other twenty do not. The following term both groups improve, but the first one clearly more. The head teacher, Mrs Haddad, credits the support with the gap between the two groups, not with the whole improvement.
- explication EN : Pupils picked for extreme marks partly bounce back on their own, which explains why the group without support improves. By crediting the support only with the gap over this randomly drawn control group, Mrs Haddad cancels out that pull back towards the mean. It would have been the bias had she credited the support with the whole rebound, with no comparison group.

Contre-vérification : À CORRIGER. Situation saine (groupe témoin tiré au sort, seul l'écart est crédité), mais l'explication affirme que la régression « explique » toute la progression du groupe sans soutien, alors que l'enseignement ordinaire y contribue aussi.
```
explication FR : Des élèves choisis pour leurs notes extrêmes remontent en partie d'eux-mêmes : c'est l'une des raisons pour lesquelles le groupe sans soutien progresse aussi. En ne créditant au soutien que l'écart avec ce groupe témoin tiré au sort, Mme Haddad neutralise ce retour vers la moyenne. Il y aurait eu biais si elle avait attribué au soutien toute la remontée, sans groupe de comparaison.
explication EN : Pupils picked for extreme marks partly bounce back on their own: that is one reason why the group without support improves too. By crediting the support only with the gap over this randomly drawn control group, Mrs Haddad cancels out that pull back towards the mean. It would have been the bias had she credited the support with the whole rebound, with no comparison group.
```

## registre-des-commerces
- type : biais
- proche : biais:survivant
- cas FR : Lucía hésite à ouvrir un salon de thé dans sa ville. Plutôt que d'interroger les gérants des salons qui marchent, elle obtient à la chambre de commerce la liste de tous les salons de thé ouverts dans la ville depuis dix ans, y compris ceux qui ont fermé, et compare ce que faisaient ceux qui ont duré et ceux qui ont échoué.
- explication FR : Lucía regarde l'ensemble des commerces ouverts, et non les seuls survivants : elle peut voir si les recettes des salons prospères étaient aussi celles des salons fermés. Le biais du survivant aurait consisté à copier les salons encore ouverts, sans savoir combien ont fait la même chose et disparu.
- cas EN : Lucía is thinking of opening a tea room in her town. Rather than asking the owners of tea rooms that are doing well, she gets from the chamber of commerce the list of every tea room opened in town over the past ten years, including those that closed, and compares what the ones that lasted did with what the ones that failed did.
- explication EN : Lucía looks at all the businesses that opened, not just the survivors: she can see whether the recipes of the thriving tea rooms were also those of the ones that closed. Survivorship bias would have meant copying the tea rooms still open, without knowing how many did the same thing and disappeared.

Contre-vérification : À CORRIGER. Situation saine et bon piège, mais « recettes » est ambigu dans un salon de thé (chiffre d'affaires ou recettes de cuisine), et l'anglais « recipes » retient le mauvais sens : remplacer par « pratiques ».
```
explication FR : Lucía regarde l'ensemble des commerces ouverts, et non les seuls survivants : elle peut voir si les pratiques des salons prospères étaient aussi celles des salons fermés. Le biais du survivant aurait consisté à copier les salons encore ouverts, sans savoir combien ont fait la même chose et disparu.
explication EN : Lucía looks at all the businesses that opened, not just the survivors: she can see whether the practices of the thriving tea rooms were also those of the ones that closed. Survivorship bias would have meant copying the tea rooms still open, without knowing how many did the same thing and disappeared.
```

## tirs-de-la-saison
- type : biais
- proche : biais:taille-echantillon
- cas FR : En fin de match, l'entraîneur de basket Tomasz doit choisir qui tirera les lancers francs décisifs. Ce soir, Hugo a réussi ses 6 lancers, et Kwame 3 sur 5. Tomasz choisit pourtant Kwame : sur toute la saison, Kwame en a réussi 172 sur 200, Hugo 120 sur 200.
- explication FR : Tomasz juge sur des centaines de tirs plutôt que sur une poignée, où le hasard pèse lourd. Le biais aurait consisté à préférer Hugo pour ses 6 réussites de la soirée, en prenant un petit échantillon pour le reflet de son vrai niveau.
- cas EN : At the end of a match, basketball coach Tomasz has to choose who will take the deciding free throws. Tonight Hugo has made all 6 of his, and Kwame 3 out of 5. Yet Tomasz picks Kwame: over the whole season Kwame has made 172 out of 200, Hugo 120 out of 200.
- explication EN : Tomasz judges on hundreds of shots rather than a handful, where chance weighs heavily. The bias would have been to prefer Hugo for his 6 successes tonight, taking a small sample for a true picture of his level.

Contre-vérification : VALIDÉ. 86 % sur 200 tirs contre 60 % sur 200 l'emporte nettement sur 6/6 contre 3/5 ; le choix sur le grand échantillon est correct et le piège (la forme du soir) est réel. Traduction fidèle.

## dernieres-tuiles
- type : biais
- proche : biais:couts-irrecuperables
- cas FR : Thanh et Marc rénovent une grange pour l'habiter. La charpente et les murs sont faits ; il manque la couverture, que trois couvreurs ont chiffrée à environ 9 000 €. Sans toit, la grange se dégradera et restera invendable ; couverte, elle vaudra bien plus que ce prix. Ils décident de terminer le chantier.
- explication FR : Leur décision repose sur ce qui reste à payer et sur ce qu'ils en obtiendront, non sur ce qu'ils ont déjà dépensé. Il y aurait eu biais des coûts irrécupérables s'ils avaient continué « pour ne pas avoir payé la charpente pour rien », alors que finir coûterait plus que ce que cela rapporte.
- cas EN : Thanh and Marc are converting a barn to live in. The frame and walls are done; the roof is still missing, which three roofers have quoted at about €9,000. Without a roof the barn will deteriorate and remain unsellable; roofed, it will be worth far more than that. They decide to finish the work.
- explication EN : Their decision rests on what remains to be paid and what they will get for it, not on what they have already spent. It would have been the sunk cost fallacy had they carried on “so as not to have paid for the frame for nothing”, when finishing would cost more than it brings in.

Contre-vérification : VALIDÉ. Décision fondée sur le coût restant et la valeur obtenue, non sur les dépenses passées, conformément à la définition de la fiche ; le contre-exemple est juste. Traduction fidèle.

## contrat-electricite
- type : biais
- proche : biais:statu-quo
- cas FR : Comme chaque année, Ingrid compare son contrat d'électricité aux offres des autres fournisseurs avec un comparateur, à partir de sa consommation réelle. Aucune offre ne lui ferait économiser plus de quelques euros par an, et certaines imposent un engagement de deux ans. Elle garde son contrat actuel.
- explication FR : Ingrid ne garde pas son contrat par défaut : elle a comparé les autres options et aucune n'est meilleure. Le biais du statu quo aurait consisté à rester chez son fournisseur sans regarder les offres, ou en écartant une offre nettement plus avantageuse par simple attachement à la situation actuelle.
- cas EN : As she does every year, Ingrid compares her electricity contract with other suppliers’ offers using a comparison site, based on her actual consumption. No offer would save her more than a few euros a year, and some require a two-year commitment. She keeps her current contract.
- explication EN : Ingrid does not keep her contract by default: she has compared the alternatives and none is better. Status quo bias would have meant staying with her supplier without looking at the offers, or turning down a clearly better one out of mere attachment to the current situation.

Contre-vérification : VALIDÉ. Rester après comparaison effective, faute d'alternative plus avantageuse, sort de la définition de la fiche (« même lorsqu'une alternative serait plus avantageuse »). Traduction fidèle.

## chambre-a-air
- type : biais
- proche : biais:confirmation
- cas FR : Le pneu arrière de Samir se dégonfle chaque nuit. Il soupçonne la valve, déjà changée une fois. Plutôt que de la remplacer aussitôt, il démonte la chambre à air, la gonfle et la plonge entièrement dans une bassine d'eau. Des bulles ne sortent qu'au pied de la valve. Il change la valve.
- explication FR : Samir soumet son idée à un test qui aurait pu la démentir : s'il y avait eu une crevaison ailleurs, des bulles seraient sorties d'un autre endroit. Le biais de confirmation aurait consisté à ne chercher que ce qui accuse la valve, par exemple en ne plongeant que la valve dans l'eau.
- cas EN : Samir’s back tyre goes flat every night. He suspects the valve, which has already been replaced once. Rather than changing it straight away, he removes the inner tube, inflates it and plunges the whole of it into a basin of water. Bubbles come out only at the base of the valve. He changes the valve.
- explication EN : Samir puts his idea to a test that could have disproved it: had there been a puncture elsewhere, bubbles would have come out somewhere else. Confirmation bias would have meant looking only for what incriminates the valve, for instance by dipping only the valve in the water.

Contre-vérification : À CORRIGER. Le test de réfutation est juste, mais des bulles « au pied de la valve » signalent d'ordinaire une déchirure de la chambre à la jonction avec la valve, que changer la valve ne répare pas : un cycliste y verrait une conclusion fausse. Situer la fuite à l'embout de la valve et préciser le vélo.
```
cas FR : Le pneu arrière du vélo de Samir se dégonfle chaque nuit. Il soupçonne la valve, déjà changée une fois. Plutôt que de la remplacer aussitôt, il démonte la chambre à air, la gonfle et la plonge entièrement dans une bassine d'eau. Des bulles ne sortent que de l'embout de la valve ; partout ailleurs, la chambre est étanche. Il change la valve.
cas EN : The back tyre of Samir’s bike goes flat every night. He suspects the valve, which has already been replaced once. Rather than changing it straight away, he removes the inner tube, inflates it and plunges the whole of it into a basin of water. Bubbles come out only from the tip of the valve; everywhere else the tube is airtight. He changes the valve.
```

## essai-retire
- type : biais
- proche : biais:perseverance
- cas FR : Une revue retire l'un des essais qui montraient l'efficacité d'un traitement contre la migraine, à cause d'erreurs dans ses données. La docteure Akosua Mensah continue de le prescrire : cinq autres essais indépendants, menés par d'autres équipes, trouvent le même effet, et les recommandations de sa spécialité, qui ne s'appuyaient pas sur l'essai retiré, sont inchangées.
- explication FR : La croyance de la docteure ne reposait pas sur le seul essai retiré : les autres preuves, indépendantes, tiennent toujours. Il y aurait eu persévérance de la croyance si l'essai retiré avait été sa seule raison d'y croire et qu'elle avait gardé la même conviction après son retrait.
- cas EN : A journal retracts one of the trials that showed a migraine treatment to be effective, because of errors in its data. Dr Akosua Mensah keeps prescribing it: five other independent trials, run by other teams, find the same effect, and her specialty’s guidelines, which did not rely on the retracted trial, are unchanged.
- explication EN : The doctor’s belief did not rest on the retracted trial alone: the other, independent evidence still stands. It would have been belief perseverance had the retracted trial been her only reason to believe it and she had kept the same conviction after its retraction.

Contre-vérification : VALIDÉ. La croyance repose sur des preuves indépendantes intactes ; la fiche vise la croyance qui survit au démenti de ses seules bases. Traduction fidèle (« Dr » sans point, à l'anglaise).

## test-de-code
- type : biais
- proche : biais:halo
- cas FR : Pour un poste de développeuse, Nadia fait passer aux candidats le même exercice : corriger et améliorer un vrai module du logiciel de l'entreprise. Le code rendu par Yasmine est de loin le plus clair et le seul sans erreur. Nadia la classe première pour le poste, en précisant qu'elle ne juge que ses compétences de programmation.
- explication FR : Nadia tire une conclusion sur la programmation d'un exercice qui mesure la programmation, dans les conditions du poste. L'effet de halo aurait consisté à étendre cette bonne impression à des qualités que l'exercice ne mesure pas, comme le sens du management ou l'honnêteté, ou à juger le code d'après l'aisance ou l'allure de la candidate.
- cas EN : For a developer post, Nadia gives every candidate the same exercise: fix and improve a real module of the company’s software. The code Yasmine hands in is by far the clearest and the only one without errors. Nadia ranks her first for the post, stating that she is judging her programming skills only.
- explication EN : Nadia draws a conclusion about programming from an exercise that measures programming, in the conditions of the job. The halo effect would have meant extending this good impression to qualities the exercise does not measure, such as management ability or honesty, or judging the code by the candidate’s ease or appearance.

Contre-vérification : VALIDÉ. Jugement limité à la compétence mesurée par un exercice représentatif du poste ; le contre-exemple (étendre l'impression à d'autres qualités) suit la définition de la fiche. Traduction fidèle.

## retards-repetes
- type : biais
- proche : biais:attribution
- cas FR : Depuis trois mois, Pablo arrive en retard aux réunions du matin, à celles de l'après-midi, en télétravail comme au bureau, les jours de grève comme les autres. Ses collègues qui prennent le même bus sont à l'heure. Sa responsable, Mme Okafor, estime que le problème vient de son organisation et en parle avec lui.
- explication FR : Le retard se répète dans toutes les situations, même quand le trajet n'y est pour rien, et les autres, soumis aux mêmes contraintes, sont ponctuels : la circonstance extérieure est écartée par les faits. L'erreur fondamentale d'attribution aurait consisté à juger Pablo désorganisé sur un ou deux retards, sans se demander ce qu'avait été son trajet ces jours-là.
- cas EN : For three months Pablo has been late for morning meetings and afternoon ones, working from home as well as at the office, on strike days as on others. His colleagues who take the same bus are on time. His manager, Ms Okafor, judges that the problem lies in how he organises himself and talks it over with him.
- explication EN : The lateness recurs in every situation, even when the journey plays no part, and the others, under the same constraints, are punctual: the facts rule out the outside circumstance. The fundamental attribution error would have meant judging Pablo disorganised from one or two late arrivals, without asking what his journey had been like on those days.

Contre-vérification : À CORRIGER. Selon le modèle de covariation (cohérence élevée, consensus faible, faible spécificité), attribuer la cause à la personne est fondé ; mais « vient de son organisation » tranche trop vite, car une contrainte personnelle (santé, garde d'enfant) reste une cause de situation propre à Pablo. Conclure seulement que la cause tient à lui et non aux transports, et lui demander.
```
cas FR : Depuis trois mois, Pablo arrive en retard aux réunions du matin, à celles de l'après-midi, en télétravail comme au bureau, les jours de grève comme les autres. Ses collègues qui prennent le même bus sont à l'heure. Sa responsable, Mme Okafor, en conclut que la cause tient à lui et non aux transports, et lui demande ce qui se passe.
explication FR : Le retard se répète dans toutes les situations, même quand le trajet n'y est pour rien, et les autres, soumis aux mêmes contraintes, sont ponctuels : les faits écartent la circonstance commune à tous. Mme Okafor ne tranche pas pour autant entre désorganisation et contrainte personnelle : elle le lui demande. L'erreur fondamentale d'attribution aurait consisté à juger Pablo désorganisé sur un ou deux retards, sans se demander ce qu'avait été son trajet ces jours-là.
cas EN : For three months Pablo has been late for morning meetings and afternoon ones, working from home as well as at the office, on strike days as on others. His colleagues who take the same bus are on time. His manager, Ms Okafor, concludes that the cause lies with him rather than with transport, and asks him what is going on.
explication EN : The lateness recurs in every situation, even when the journey plays no part, and the others, under the same constraints, are punctual: the facts rule out the circumstance everyone shares. Ms Okafor does not decide, for all that, between poor organisation and a personal constraint: she asks him. The fundamental attribution error would have meant judging Pablo disorganised from one or two late arrivals, without asking what his journey had been like on those days.
```

## devis-des-chantiers
- type : biais
- proche : biais:planification
- cas FR : Pour annoncer la date d'ouverture de la nouvelle médiathèque, Sven, chef de projet à la mairie, ne part pas du planning idéal de l'architecte. Il reprend les six derniers chantiers de la commune, qui ont tous fini avec deux à cinq mois de retard, et annonce une ouverture quatre mois après la date prévue par l'architecte.
- explication FR : Sven fonde sa prévision sur ce qu'ont réellement duré des chantiers comparables, et non sur un scénario où tout se passe bien. L'erreur de planification aurait consisté à annoncer la date du planning idéal, comme si ce chantier-ci échappait aux retards qu'ont connus tous les précédents.
- cas EN : To announce the opening date of the new media library, Sven, a project manager at the town hall, does not start from the architect’s ideal schedule. He looks back at the council’s last six building projects, which all finished two to five months late, and announces an opening four months after the architect’s planned date.
- explication EN : Sven bases his forecast on how long comparable projects actually took, not on a scenario where everything goes smoothly. The planning fallacy would have meant announcing the ideal schedule’s date, as if this project were exempt from the delays every previous one had suffered.

Contre-vérification : VALIDÉ. Prévision par classe de référence (durées réelles de chantiers comparables), parade même de l'erreur de planification ; quatre mois se situe dans la fourchette observée. Traduction fidèle.

## flechettes-a-la-fete
- type : biais
- proche : biais:illusion-controle
- cas FR : À la fête foraine, un stand promet une peluche à qui touche trois fois le centre de la cible avec des fléchettes. Daniel joue aux fléchettes en club chaque semaine depuis cinq ans ; son frère Elijah n'y a jamais joué. Daniel insiste pour lancer lui-même : « J'ai plus de chances que toi. »
- explication FR : Aux fléchettes, l'adresse compte, et Daniel s'entraîne depuis des années : son influence sur le résultat est réelle. L'illusion de contrôle aurait consisté à croire qu'il a plus de chances en lançant lui-même à un jeu de pur hasard, comme une roue de loterie ou des dés.
- cas EN : At the funfair, a stall promises a cuddly toy to anyone who hits the bullseye three times with darts. Daniel has played darts at a club every week for five years; his brother Elijah has never played. Daniel insists on throwing himself: “I stand a better chance than you.”
- explication EN : In darts, skill matters, and Daniel has been practising for years: his influence on the outcome is real. The illusion of control would have meant believing he stands a better chance by throwing himself in a game of pure chance, such as a lottery wheel or dice.

Contre-vérification : VALIDÉ. Aux fléchettes l'adresse influe réellement sur le résultat, et l'écart d'entraînement est net ; la fiche vise les événements qui dépendent du hasard. Traduction fidèle.

## message-de-la-veille
- type : biais
- proche : biais:retrospectif
- cas FR : Le pont qui relie le quartier de Kenji au centre-ville est fermé pour travaux urgents. Au déjeuner, Kenji affirme qu'il s'y attendait. Il montre à ses collègues le message qu'il avait envoyé la veille au groupe de son immeuble : des fissures nouvelles sur la pile, photos à l'appui, et la phrase « ils vont devoir le fermer ».
- explication FR : La prévision de Kenji est datée et écrite avant l'événement, avec ses raisons : on ne la reconstruit pas après coup. Le biais rétrospectif aurait consisté à affirmer « je le savais » une fois la fermeture annoncée, sans trace d'une prévision antérieure, en se souvenant d'une certitude qu'on n'avait pas.
- cas EN : The bridge linking Kenji’s neighbourhood to the town centre is closed for urgent repairs. At lunch, Kenji says he saw it coming. He shows his colleagues the message he sent the day before to his building’s group chat: new cracks on the pier, with photos, and the sentence “they’re going to have to close it”.
- explication EN : Kenji’s prediction was dated and written down before the event, with its reasons: it is not reconstructed after the fact. Hindsight bias would have meant claiming “I knew it” once the closure was announced, with no trace of an earlier prediction, remembering a certainty one never had.

Contre-vérification : VALIDÉ. Prévision écrite, datée et motivée avant l'événement : rien n'est reconstruit après coup. Traduction fidèle.

# Sophismes

## pediatre-et-calendrier
- type : sophismes
- proche : sophismes:autorite
- cas FR : Les parents de la petite Inaya hésitent sur la date de son prochain vaccin. Ils suivent l'avis de leur pédiatre, le docteur Baptiste Morel, qui leur conseille de s'en tenir au calendrier vaccinal officiel. Le père résume : « C'est sa spécialité, et il dit la même chose que les recommandations nationales. »
- explication FR : Le pédiatre parle de son domaine, et son avis concorde avec le consensus des autorités de santé : s'y fier est raisonnable. Il y aurait eu appel à l'autorité s'il s'était agi d'un expert hors de sa spécialité, d'une célébrité, ou d'un médecin isolé contredisant le consensus.
- cas EN : Little Inaya’s parents are unsure about the date of her next vaccination. They follow the advice of their paediatrician, Dr Baptiste Morel, who advises them to stick to the official vaccination schedule. The father sums up: “It’s his specialty, and he says the same as the national guidelines.”
- explication EN : The paediatrician is speaking about his own field, and his advice agrees with the consensus of the health authorities: relying on it is reasonable. It would have been an appeal to authority had it been an expert outside his specialty, a celebrity, or a lone doctor contradicting the consensus.

Contre-vérification : VALIDÉ. Autorité dans son domaine et concordante avec le consensus : hors de la définition de la fiche (« hors de son domaine de compétence ou sans autre justification »). Traduction fidèle.

## correctif-de-securite
- type : sophismes
- proche : sophismes:pente-glissante
- cas FR : Le fournisseur du logiciel de facturation d'une association signale une faille, déjà exploitée par des pirates contre d'autres clients, et publie un correctif. Leïa, bénévole chargée de l'informatique, presse le bureau : « Sans le correctif, notre serveur reste ouvert à cette attaque ; les pirates pourront lire le fichier des adhérents, et nous devrons déclarer la fuite. »
- explication FR : Chaque maillon de la chaîne est établi : la faille existe, elle est exploitée, elle donne accès aux données, et une fuite de données personnelles doit être déclarée. La pente glissante enchaîne au contraire des étapes non démontrées, chacune présentée comme inévitable, jusqu'à une catastrophe.
- cas EN : The supplier of an association’s invoicing software reports a vulnerability, already exploited by hackers against other customers, and releases a patch. Leïa, the volunteer in charge of IT, urges the committee: “Without the patch our server stays open to this attack; hackers will be able to read the members’ file, and we’ll have to report the breach.”
- explication EN : Every link in the chain is established: the vulnerability exists, it is being exploited, it gives access to the data, and a personal data breach must be reported. A slippery slope, by contrast, strings together unproven steps, each presented as inevitable, all the way to disaster.

Contre-vérification : À CORRIGER. Le cas ne dit pas que la faille donne accès aux données, alors que l'explication le présente comme établi ; et Leïa annonce la fuite comme certaine (« nous devrons déclarer la fuite »), ce qui ressemble justement à une étape présentée comme inévitable. Préciser la faille et poser l'attaque comme un risque.
```
cas FR : Le fournisseur du logiciel de facturation d'une association signale une faille qui permet de lire les données enregistrées, déjà exploitée par des pirates contre d'autres clients, et publie un correctif. Leïa, bénévole chargée de l'informatique, presse le bureau : « Sans le correctif, notre serveur reste ouvert à cette attaque ; si les pirates s'en prennent à nous, ils pourront lire le fichier des adhérents, et nous devrons déclarer la fuite. »
explication FR : Chaque maillon de la chaîne est établi : la faille existe, elle est déjà exploitée, elle donne accès aux données, et une fuite de données personnelles doit en principe être déclarée. Leïa présente l'attaque comme un risque, non comme une certitude. La pente glissante enchaîne au contraire des étapes non démontrées, chacune présentée comme inévitable, jusqu'à une catastrophe.
cas EN : The supplier of an association’s invoicing software reports a vulnerability that lets attackers read the stored data, already exploited by hackers against other customers, and releases a patch. Leïa, the volunteer in charge of IT, urges the committee: “Without the patch our server stays open to this attack; if hackers come after us, they’ll be able to read the members’ file, and we’ll have to report the breach.”
explication EN : Every link in the chain is established: the vulnerability exists, it is already being exploited, it gives access to the data, and a personal data breach must, as a rule, be reported. Leïa presents the attack as a risk, not a certainty. A slippery slope, by contrast, strings together unproven steps, each presented as inevitable, all the way to disaster.
```

## lot-de-yaourts
- type : sophismes
- proche : sophismes:generalisation-hative
- cas FR : Dans une laiterie coopérative, Ravi contrôle un lot de 20 000 pots de yaourt avant expédition. Un logiciel tire au hasard 500 pots répartis sur toute la production de la journée ; il les ouvre et les analyse. Tous sont conformes. Ravi conclut que le lot entier peut partir.
- explication FR : La conclusion porte sur l'ensemble du lot à partir d'un échantillon large, tiré au hasard sur toute la production, ce qui le rend représentatif. La généralisation hâtive part au contraire de quelques cas, ou de cas choisis parce qu'ils étaient sous la main, par exemple les dix premiers pots de la chaîne.
- cas EN : At a cooperative dairy, Ravi is checking a batch of 20,000 pots of yoghurt before shipping. A program draws 500 pots at random from across the whole day’s production; he opens and tests them. All of them pass. Ravi concludes that the whole batch can go out.
- explication EN : The conclusion covers the whole batch on the strength of a large sample drawn at random from all of the production, which makes it representative. A hasty generalisation, by contrast, starts from a few cases, or from cases picked because they were to hand, such as the first ten pots off the line.

Contre-vérification : À CORRIGER. Raisonnement sain (échantillon aléatoire de 500 sur 20 000), mais l'explication laisse croire que l'échantillon prouve la conformité de chaque pot : zéro défaut sur 500 borne seulement le taux de défauts à un niveau très bas (règle de trois : moins d'environ 0,6 % à 95 %). Le dire.
```
explication FR : La conclusion porte sur l'ensemble du lot à partir d'un échantillon large, tiré au hasard sur toute la production, donc représentatif. Il ne garantit pas que chaque pot est conforme, mais montre que les défauts, s'il y en a, sont très rares, ce qui suffit pour expédier le lot. La généralisation hâtive part au contraire de quelques cas, ou de cas choisis parce qu'ils étaient sous la main, par exemple les dix premiers pots de la chaîne.
explication EN : The conclusion covers the whole batch on the strength of a large sample drawn at random from all of the production, and so representative. It does not guarantee that every pot passes, but it shows that faults, if any, are very rare, which is enough to ship the batch. A hasty generalisation, by contrast, starts from a few cases, or from cases picked because they were to hand, such as the first ten pots off the line.
```

## beau-frere-entrepreneur
- type : sophismes
- proche : sophismes:ad-hominem
- cas FR : En assemblée de copropriété, M. Benali assure que les travaux de toiture ont été bien faits. Mme Lindqvist rappelle qu'il est le beau-frère du gérant de l'entreprise qui les a réalisés, et demande qu'un expert indépendant inspecte le toit avant le paiement du solde. Elle ne prétend pas que les travaux sont mal faits.
- explication FR : Mme Lindqvist signale un conflit d'intérêts pertinent, puisque l'assemblée devrait sinon croire M. Benali sur parole, et elle demande une vérification au lieu de conclure. L'attaque personnelle aurait consisté à déclarer les travaux mal faits parce que M. Benali est le beau-frère de l'entrepreneur.
- cas EN : At a meeting of the flat owners, Mr Benali assures everyone that the roof work was done properly. Mrs Lindqvist points out that he is the brother-in-law of the manager of the firm that did it, and asks for an independent expert to inspect the roof before the balance is paid. She does not claim the work is poor.
- explication EN : Mrs Lindqvist flags a relevant conflict of interest, since the meeting would otherwise have to take Mr Benali at his word, and she asks for a check rather than drawing a conclusion. An ad hominem would have meant declaring the work poor because Mr Benali is the contractor’s brother-in-law.

Contre-vérification : VALIDÉ. Signaler un conflit d'intérêts pour demander une vérification, sans conclure que la thèse est fausse, n'a pas la forme « A a un défaut, donc P est faux » de la fiche. La dernière phrase du cas aide un peu le joueur, mais elle est nécessaire pour lever l'ambiguïté. Traduction fidèle.

## nommer-les-fichiers
- type : sophismes
- proche : sophismes:popularite
- cas FR : À son arrivée dans l'équipe, Chiara range ses documents dans le dossier partagé en les nommant à sa façon. Son collègue Dmitri lui demande de les renommer : « Ici, tout le monde commence le nom par la date, puis le client. Fais pareil, c'est comme ça qu'on retrouve les fichiers. »
- explication FR : Une convention de nommage vaut justement parce que tout le monde la suit : ici, l'usage général est la bonne raison de s'y plier. L'appel à la popularité consiste à tenir une affirmation pour vraie, ou un produit pour efficace, parce que beaucoup y croient ou l'achètent ; la vérité ne dépend pas du nombre.
- cas EN : On joining the team, Chiara saves her documents in the shared folder, naming them her own way. Her colleague Dmitri asks her to rename them: “Here everyone starts the name with the date, then the client. Do the same, that’s how we find files.”
- explication EN : A naming convention is valuable precisely because everyone follows it: here, common practice is the right reason to go along with it. The appeal to popularity is holding a claim to be true, or a product effective, because many people believe or buy it; truth does not depend on numbers.

Contre-vérification : À CORRIGER. Situation saine, mais l'explication restreint l'appel à la popularité aux affirmations et aux produits, alors que la fiche couvre aussi « une action comme bonne » : c'est précisément le cas ici, et il faut dire pourquoi l'exception tient (une convention ne vaut que si tous la suivent).
```
explication FR : L'appel à la popularité tient une affirmation pour vraie, ou une action pour bonne, parce que beaucoup y adhèrent, alors que leur nombre ne change rien à la question. Ici, il change tout : une convention de nommage ne sert que si tout le monde la suit, et Dmitri en donne la raison, retrouver les fichiers.
explication EN : The appeal to popularity holds a claim to be true, or an action to be right, because many people go along with it, when their number has no bearing on the question. Here it makes all the difference: a naming convention only works if everyone follows it, and Dmitri gives the reason, finding files.
```

## rage-et-voyage
- type : sophismes
- proche : sophismes:consequences
- cas FR : Avant un séjour de trois mois dans une région où la rage circule chez les chiens errants, Fatou et Malik se demandent s'ils doivent faire vacciner leur chien, qui les accompagne. Malik tranche : « S'il attrape la rage là-bas, il en mourra et pourra mordre quelqu'un. On le fait vacciner. »
- explication FR : Malik décide d'une action d'après ses conséquences probables, ce qui est la bonne manière de choisir quoi faire. L'appel aux conséquences est un sophisme quand on juge qu'une affirmation est vraie ou fausse parce que ses conséquences seraient agréables ou terribles, par exemple « la rage ne peut pas circuler là-bas, ce serait trop grave ».
- cas EN : Before a three-month stay in a region where rabies is present among stray dogs, Fatou and Malik wonder whether to have their dog, who is coming with them, vaccinated. Malik decides: “If he catches rabies there, he’ll die of it and could bite someone. We’re getting him vaccinated.”
- explication EN : Malik decides on a course of action from its likely consequences, which is the right way to choose what to do. The appeal to consequences is a fallacy when a claim is judged true or false because its consequences would be pleasant or dreadful, for instance “rabies can’t be present there, that would be too serious”.

Contre-vérification : VALIDÉ. Décider d'une action d'après ses conséquences probables n'est pas juger une affirmation vraie ou fausse d'après elles (définition de la fiche). Traduction fidèle.

## regime-d-eviction
- type : sophismes
- proche : sophismes:post-hoc
- cas FR : Depuis des mois, Hoang a des maux de ventre. Avec son médecin, il retire les produits laitiers pendant trois semaines : les douleurs disparaissent. Il les réintroduit, elles reviennent en deux jours ; il les retire de nouveau, elles cessent. Après une troisième alternance identique, son médecin conclut que les produits laitiers en sont la cause.
- explication FR : La cause supposée a été retirée et réintroduite plusieurs fois, et l'effet a suivi à chaque fois : une coïncidence devient très improbable. Le sophisme post hoc aurait consisté à conclure après une seule amélioration, qui aurait pu tenir au hasard ou à la fin naturelle d'un épisode.
- cas EN : For months Hoang has had stomach aches. With his doctor, he cuts out dairy products for three weeks: the pain goes away. He reintroduces them and it returns within two days; he cuts them out again and it stops. After a third identical round, his doctor concludes that dairy products are the cause.
- explication EN : The suspected cause has been removed and reintroduced several times, and the effect followed each time: a coincidence becomes very unlikely. The post hoc fallacy would have meant concluding after a single improvement, which could have been due to chance or to an episode ending naturally.

Contre-vérification : À CORRIGER. L'alternance répétée écarte la coïncidence, mais, pour une douleur ressentie, une réintroduction à découvert laisse l'effet de l'attente (nocebo) comme explication concurrente : un gastro-entérologue exigerait un essai à l'aveugle. L'ajouter.
```
cas FR : Depuis des mois, Hoang a des maux de ventre. Avec son médecin, il retire les produits laitiers pendant trois semaines : les douleurs disparaissent. Il les réintroduit, elles reviennent en deux jours ; il les retire de nouveau, elles cessent. Pour écarter l'effet de l'attente, le médecin lui fait ensuite prendre chaque jour des gélules identiques, contenant tantôt du lactose, tantôt un placebo, sans qu'il sache lesquelles : les douleurs ne reviennent qu'avec le lactose. Le médecin conclut que le lactose en est la cause.
explication FR : La cause supposée a été retirée et réintroduite plusieurs fois, et l'effet a suivi à chaque fois, y compris quand Hoang ignorait ce qu'il prenait : ni une coïncidence ni la simple attente n'expliquent bien ce résultat. Le sophisme post hoc aurait consisté à conclure après une seule amélioration, qui aurait pu tenir au hasard ou à la fin naturelle d'un épisode.
cas EN : For months Hoang has had stomach aches. With his doctor, he cuts out dairy products for three weeks: the pain goes away. He reintroduces them and it returns within two days; he cuts them out again and it stops. To rule out the effect of expectation, the doctor then has him take identical capsules every day, some containing lactose, others a placebo, without his knowing which: the pain comes back only with the lactose. The doctor concludes that lactose is the cause.
explication EN : The suspected cause has been removed and reintroduced several times, and the effect followed each time, even when Hoang did not know what he was taking: neither coincidence nor mere expectation explains the result well. The post hoc fallacy would have meant concluding after a single improvement, which could have been due to chance or to an episode ending naturally.
```

## tirs-au-but
- type : sophismes
- proche : sophismes:faux-dilemme
- cas FR : Avant le quart de finale de la coupe régionale, l'entraîneuse Aïcha réunit ses joueuses. Le règlement prévoit des tirs au but en cas d'égalité, et seul le vainqueur continue. « Ce soir, soit on gagne et on joue la demi-finale, soit on perd et la saison s'arrête. Il n'y a pas de match nul. »
- explication FR : Le règlement ne laisse que deux issues : chaque match a un vainqueur et un éliminé. Les deux options citées épuisent bien les possibilités. Le faux dilemme présente au contraire deux options comme les seules possibles alors qu'il en existe d'autres.
- cas EN : Before the quarter-final of the regional cup, coach Aïcha gathers her players. The rules provide for a penalty shoot-out if the score is level, and only the winner goes through. “Tonight either we win and play the semi-final, or we lose and the season is over. There’s no draw.”
- explication EN : The rules leave only two outcomes: every match has a winner and a team knocked out. The two options she names really do exhaust the possibilities. A false dilemma, by contrast, presents two options as the only ones when others exist.

Contre-vérification : À CORRIGER. Deux affirmations de l'entraîneuse sont contestables : une élimination en coupe n'arrête pas la saison d'une équipe qui joue aussi un championnat, et un match décidé aux tirs au but est souvent compté comme nul dans les statistiques. Le dilemme deviendrait discutable ; s'en tenir au parcours en coupe.
```
cas FR : Avant le quart de finale de la coupe régionale, l'entraîneuse Aïcha réunit ses joueuses. Le règlement prévoit des tirs au but en cas d'égalité, et seul le vainqueur continue. « Ce soir, soit on gagne et on joue la demi-finale, soit on perd et notre parcours en coupe s'arrête là. Pas de match à rejouer : une seule équipe passera. »
explication FR : Le règlement ne laisse que deux issues pour la coupe : passer ou être éliminé. Les deux options citées épuisent bien les possibilités. Le faux dilemme présente au contraire deux options comme les seules possibles alors qu'il en existe d'autres.
cas EN : Before the quarter-final of the regional cup, coach Aïcha gathers her players. The rules provide for a penalty shoot-out if the score is level, and only the winner goes through. “Tonight either we win and play the semi-final, or we lose and our cup run ends here. No replay: only one team goes through.”
explication EN : The rules leave only two outcomes in the cup: going through or being knocked out. The two options she names really do exhaust the possibilities. A false dilemma, by contrast, presents two options as the only ones when others exist.
```

## programme-cite
- type : sophismes
- proche : sophismes:homme-de-paille
- cas FR : Au conseil municipal, Mme Diallo répond à la proposition de son adversaire. Elle lit mot pour mot le passage de son programme : « couvrir la piscine pour l'ouvrir toute l'année ». Elle reprend le coût indiqué dans ce même programme, le compare au budget de la commune, puis explique pourquoi elle juge la dépense trop lourde.
- explication FR : Mme Diallo critique la proposition telle que son adversaire l'a formulée, citée mot pour mot et avec ses propres chiffres. L'homme de paille aurait consisté à attaquer une version déformée ou caricaturée, par exemple « il veut construire un centre aquatique de luxe ».
- cas EN : At the town council, Ms Diallo responds to her opponent’s proposal. She reads out word for word the passage from his manifesto: “roof over the swimming pool so it can open all year round”. She takes the cost stated in that same manifesto, compares it with the council’s budget, then explains why she thinks the expense is too heavy.
- explication EN : Ms Diallo criticises the proposal as her opponent worded it, quoted word for word and with his own figures. A straw man would have meant attacking a distorted or caricatured version, for instance “he wants to build a luxury water park”.

Contre-vérification : VALIDÉ. Position adverse citée mot pour mot, chiffres compris, puis critiquée : l'inverse de la forme de la fiche. Sujet municipal sans parti pris. En anglais, « his » précise un genre que le français laisse ouvert, ce qui reste acceptable.

## capteur-en-panne
- type : sophismes
- proche : sophismes:cherry-picking
- cas FR : Une équipe étudie la pollution de l'air dans un quartier avec douze capteurs. En février, le technicien note dans le registre que le capteur n° 7 est tombé en panne et a été réparé six semaines plus tard. Au moment de l'analyse, Sofia écarte les mesures de ce capteur pour ces six semaines, et l'indique dans son rapport.
- explication FR : Les données écartées le sont pour une raison connue avant l'analyse, sans rapport avec ce qu'elles montrent, et l'exclusion est déclarée. Il y aurait eu cherry-picking si Sofia avait retiré des mesures parce qu'elles contrariaient sa conclusion, ou sans le dire.
- cas EN : A team is studying air pollution in a neighbourhood with twelve sensors. In February, the technician notes in the log that sensor no. 7 has broken down; it is repaired six weeks later. When analysing the data, Sofia leaves out that sensor’s readings for those six weeks, and says so in her report.
- explication EN : The data are left out for a reason known before the analysis, unrelated to what they show, and the exclusion is declared. It would have been cherry-picking had Sofia removed readings because they went against her conclusion, or without saying so.

Contre-vérification : À CORRIGER. Situation saine (exclusion motivée, antérieure à l'analyse et déclarée), mais la phrase française est incohérente dans le temps : en février, le technicien ne peut pas noter une réparation faite six semaines plus tard. La version anglaise est juste.
```
cas FR : Une équipe étudie la pollution de l'air dans un quartier avec douze capteurs. En février, le technicien consigne dans le registre la panne du capteur n° 7, qui ne sera réparé que six semaines plus tard. Au moment de l'analyse, Sofia écarte les mesures de ce capteur pour ces six semaines, et l'indique dans son rapport.
```

## roque-du-roi
- type : sophismes
- proche : sophismes:affirmation-consequent
- cas FR : Selin revoit une partie d'échecs jouée sur une application qui refuse tout coup illégal. Aux échecs, on ne peut roquer que si son roi n'a encore jamais bougé. Elle voit que les Blancs ont roqué au 30e coup et en conclut que le roi blanc n'avait pas bougé avant.
- explication FR : La règle dit que le roque n'est possible que si le roi n'a pas bougé : roquer suppose donc que le roi n'a pas bougé, et le raisonnement est valide. L'affirmation du conséquent aurait été de conclure l'inverse : « le roi n'a pas bougé, donc les Blancs ont roqué », alors qu'un roi immobile n'oblige pas à roquer.
- cas EN : Selin is going over a chess game played on an app that refuses any illegal move. In chess you may castle only if your king has never yet moved. She sees that White castled on move 30 and concludes that the white king had not moved before.
- explication EN : The rule says castling is allowed only if the king has not moved: castling therefore implies the king has not moved, and the reasoning is valid. Affirming the consequent would have been concluding the reverse: “the king hasn’t moved, so White castled”, when a king that stays put does not force anyone to castle.

Contre-vérification : VALIDÉ. « On ne peut roquer que si le roi n'a pas bougé » donne « roque ⇒ roi immobile » : conclure du roque à l'immobilité est un modus ponens valide, et le « que si » en fait un vrai piège. Le contre-exemple (« le roi n'a pas bougé, donc roque ») est bien une affirmation du conséquent. Traduction fidèle.

## liste-des-admis
- type : sophismes
- proche : sophismes:negation-antecedent
- cas FR : Les résultats d'un concours d'infirmiers sont publiés en ligne : la liste complète des admis, signée par le jury, fait foi. Si Bongani était admis, son nom et son numéro de candidat y figureraient. Avec sa sœur, il parcourt la liste deux fois, puis cherche son numéro avec la fonction de recherche : il n'y est pas. Il conclut qu'il n'est pas admis.
- explication FR : Le raisonnement suit la forme valide : « si admis, alors sur la liste ; pas sur la liste ; donc pas admis ». La négation de l'antécédent va dans l'autre sens : elle nie la condition pour exclure une conséquence qui pouvait avoir d'autres causes, comme dans « s'il pleut, la route est mouillée ; il n'a pas plu ; donc la route est sèche ».
- cas EN : The results of a nursing entrance exam are published online: the full list of successful candidates, signed by the board, is authoritative. If Bongani had passed, his name and candidate number would be on it. With his sister, he goes through the list twice, then searches for his number with the search function: it is not there. He concludes he has not passed.
- explication EN : The reasoning follows the valid form: “if passed, then on the list; not on the list; so not passed”. Denying the antecedent works the other way: denying the condition to rule out a consequence that could have had other causes, as in “if it rains the road is wet; it hasn’t rained; so the road is dry”.

Contre-vérification : VALIDÉ. Modus tollens valide (si admis, sur la liste ; pas sur la liste ; donc pas admis), avec une liste qui fait foi et une recherche soigneuse ; l'exemple de la pluie illustre correctement la négation de l'antécédent. Traduction fidèle.

## miel-analyse
- type : sophismes
- proche : sophismes:ignorance
- cas FR : Une coopérative d'apiculteurs fait analyser un lot de miel pour rechercher un pesticide. Le laboratoire utilise une méthode validée, capable de détecter le produit bien en dessous de la limite autorisée. L'analyse ne détecte rien. Le responsable, Matteo, en conclut que le lot respecte la limite et le met en vente.
- explication FR : L'absence de résultat vaut preuve ici, car on a cherché avec un outil qui aurait trouvé le produit s'il avait dépassé la limite ; et la conclusion ne va pas plus loin que ce que l'outil permet d'affirmer. L'appel à l'ignorance tient pour faux ce qui n'a pas été démontré, sans qu'une recherche capable de le trouver ait été menée.
- cas EN : A beekeepers’ cooperative has a batch of honey tested for a pesticide. The laboratory uses a validated method able to detect the product well below the permitted limit. The test detects nothing. The manager, Matteo, concludes that the batch is within the limit and puts it on sale.
- explication EN : Here the lack of a result counts as evidence, because the search used a tool that would have found the product had it exceeded the limit; and the conclusion goes no further than the tool allows. The appeal to ignorance holds something false because it has not been proven, without any search capable of finding it having been carried out.

Contre-vérification : VALIDÉ. Recherche menée avec une méthode capable de détecter le produit sous la limite : l'absence de détection vaut preuve, et la conclusion (respect de la limite) ne dépasse pas ce que la méthode permet. Traduction fidèle.

## vegetarien-et-poulet
- type : sophismes
- proche : sophismes:vrai-ecossais
- cas FR : Pour un repas de mariage, le traiteur demande combien d'invités sont végétariens. Jonas compte son ami Bilal, qui se dit végétarien. Sa sœur Mei le corrige : « Bilal mange du poulet presque tous les midis. Un végétarien ne mange pas de viande, poulet compris : mets-le dans les menus classiques. »
- explication FR : Mei s'appuie sur la définition admise du mot, fixée bien avant la discussion : ne pas manger de viande. Le sophisme du vrai Écossais redéfinit au contraire un groupe après coup, pour en exclure un contre-exemple gênant, par exemple « un vrai végétarien ne prendrait jamais l'avion ».
- cas EN : For a wedding meal, the caterer asks how many guests are vegetarian. Jonas counts his friend Bilal, who calls himself vegetarian. His sister Mei corrects him: “Bilal eats chicken nearly every lunchtime. A vegetarian doesn’t eat meat, chicken included: put him down for the standard menu.”
- explication EN : Mei relies on the accepted definition of the word, fixed long before the discussion: not eating meat. The no true Scotsman fallacy, by contrast, redefines a group after the fact to exclude an awkward counterexample, for instance “a true vegetarian would never take a plane”.

Contre-vérification : VALIDÉ. Définition admise et antérieure à la discussion, appliquée à un comportement avéré : aucun déplacement de définition après coup. Traduction fidèle.

## tournee-des-plaintes
- type : sophismes
- proche : sophismes:tireur-elite
- cas FR : Dans une entreprise de livraison de repas, Marta remarque que les plaintes pour plats froids du mois dernier semblent concentrées sur une même tournée. Avant d'agir, elle note cette hypothèse et suit les plaintes des deux mois suivants : elles se concentrent encore sur cette tournée. Un contrôle trouve alors le caisson isotherme de la camionnette défectueux.
- explication FR : Marta a formulé son hypothèse, puis l'a mise à l'épreuve sur des données nouvelles, recueillies après coup, et un contrôle indépendant a trouvé une cause. Le sophisme du tireur d'élite aurait consisté à repérer un regroupement dans les données déjà disponibles et à le déclarer significatif sans autre vérification, comme on dessine la cible autour des impacts.
- cas EN : At a meal delivery company, Marta notices that last month’s complaints about cold food seem to be concentrated on one delivery round. Before acting, she writes down this hypothesis and tracks the complaints over the next two months: they are again concentrated on that round. An inspection then finds the van’s insulated compartment faulty.
- explication EN : Marta stated her hypothesis, then put it to the test on new data gathered afterwards, and an independent inspection found a cause. The Texas sharpshooter fallacy would have meant spotting a cluster in the data already available and declaring it meaningful with no further check, like drawing the target around the bullet holes.

Contre-vérification : VALIDÉ. Hypothèse notée puis testée sur des données nouvelles, et cause matérielle trouvée par un contrôle : l'inverse de la cible dessinée après coup. Traduction fidèle (« delivery round », à l'anglaise).

# Les cinq situations les plus discutables

1. **retards-repetes** (attribution) : même avec des retards répétés partout et des collègues ponctuels, une cause personnelle cachée (santé, garde d'enfant) reste possible ; « le problème vient de son organisation » est peut-être trop affirmatif. Variante plus sûre : « estime que la cause tient à lui et non au trajet ».
2. **grippe-en-famille** (taux de base) : la situation est saine, mais un joueur peut y voir l'erreur à cause du seul mot « autotest positif » ; elle demande de lire tout le contexte. Elle enseigne bien, à condition que l'explication soit lue.
3. **nommer-les-fichiers** (popularité) : la frontière est nette (convention et non vérité), mais la situation ressemble peut-être aussi au conformisme (biais) ; risque de confusion entre les deux registres.
4. **negation-antecedent / liste-des-admis** : le modus tollens ressemble à la négation de l'antécédent surtout pour un lecteur averti ; il faudra vérifier que les joueurs la distinguent sans un cours de logique.
5. **tirs-de-la-saison** (taille d'échantillon) : 172/200 contre 120/200 est indiscutable, mais la notion proche est peut-être moins évidente qu'une généralisation hâtive ; et un entraîneur pourrait légitimement tenir compte de la forme du jour, sans que ce soit l'enjeu.
