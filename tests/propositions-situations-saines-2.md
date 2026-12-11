# Propositions : situations saines, lot 2 (quiz)

**Bilan de la contre-vérification (11 décembre 2026)** : 20 éléments examinés ; 7 validés, 13 à corriger, 0 rejetés. Chaque situation a été relue contre la fiche proche de `static/donnees.js` (définition, forme, distinction) et contre la version anglaise de sa situation fautive (`static/en/fiches.js`) ; les 20 identifiants « proche » existent et chaque « fautive » reprend mot pour mot le `cas` ou le `cas2` de sa fiche. Les 20 situations sont saines ; les corrections portent surtout sur des écarts inutiles avec la fautive (en particulier en anglais), et sur deux points de fond : la saine anglaise de `genetique-accord`, dont la fautive anglaise a un autre décor, et l'explication de `fausse-analogie-vaccin`. Aucun chiffre ni aucune personne réels ; guillemets et apostrophes anglais conformes. Aucun élément écarté, donc pas de section « Écartés ».

Priorité 3, dernière : « plus de situations saines, et plus proches des situations fautives : même décor, même
tournure, une seule différence décisive ». Vingt fiches qui n'en avaient pas (12 sophismes, 8 biais). Chaque situation
reprend le décor d'une situation fautive de sa fiche (`cas` ou `cas2`, cité en « fautive ») et change un seul point.
Courtes à dessein : une saine ne doit pas se reconnaître à sa longueur (audit du 10 décembre, point 13).
Situations inventées : aucun chiffre réel, aucune personne réelle. À contre-vérifier (raisonnement, et non sources)
avant intégration.

# Sophismes

## tu-quoque-taxi
- type : sophisme
- proche : sophismes:tu-quoque
- fautive : Un père conseille à son fils de ne jamais conduire après avoir bu. Le fils répond : « Tu l'as bien fait à mon âge, tu n'as pas de leçon à me donner. »
- cas FR : Un père conseille à son fils de ne pas conduire après avoir bu. Le fils répond : « Tu l'as fait à mon âge, mais tu as raison : je rentrerai en taxi. »
- explication FR : Le fils relève l'incohérence de son père sans s'en servir pour écarter le conseil, qu'il juge sur son contenu et accepte. Le « toi aussi » aurait consisté à rejeter le conseil parce que son père ne l'a pas suivi.
- cas EN : A father advises his son never to drive after drinking. The son replies: “You did it at my age, but you’re right: I’ll take a taxi home.”
- explication EN : The son points out his father’s inconsistency without using it to dismiss the advice, which he judges on its merits and accepts. Tu quoque would have meant rejecting the advice because his father did not follow it.

Contre-vérification : À CORRIGER. Situation saine : le fils relève l'incohérence mais juge le conseil sur le fond et l'accepte ; rien ne relève d'une autre fiche. Deux écarts à corriger : le FR écrit « ne pas conduire » alors que la fautive (`cas2`) et l'anglais disent « ne jamais conduire » (seconde différence inutile avec la fautive) ; l'explication EN nomme la notion « Tu quoque », alors que son nom anglais sur le site est « You too » (`static/en/fiches.js`).
```
cas FR : Un père conseille à son fils de ne jamais conduire après avoir bu. Le fils répond : « Tu l'as fait à mon âge, mais tu as raison : je rentrerai en taxi. »
explication EN : The son points out his father’s inconsistency without using it to dismiss the advice, which he judges on its merits and accepts. The “you too” fallacy would have meant rejecting the advice because his father did not follow it.
```

## tradition-formulaire
- type : sophisme
- proche : sophismes:tradition
- fautive : Un comité refuse de remplacer une procédure papier par un formulaire en ligne : « Ce système fonctionne depuis quarante ans dans notre service. »
- cas FR : Un comité garde sa procédure papier : à l'essai pendant six mois, le formulaire en ligne a produit deux fois plus d'erreurs de saisie.
- explication FR : La décision s'appuie sur une comparaison récente des deux procédures, et non sur l'ancienneté de la première. L'appel à la tradition aurait consisté à garder le papier parce qu'on l'a toujours utilisé.
- cas EN : A committee keeps its paper procedure: on a six-month trial, the online form produced twice as many data-entry errors.
- explication EN : The decision rests on a recent comparison of the two procedures, not on how old the first one is. An appeal to tradition would have meant keeping paper because it has always been used.

Contre-vérification : VALIDÉ. La décision repose sur un essai comparatif des deux procédures, et non sur l'ancienneté du papier ; même décor que le `cas` de la fiche, une seule différence (la raison invoquée). Explication juste, traduction fidèle et cohérente avec le `cas` anglais.

## nature-creme
- type : sophisme
- proche : sophismes:nature
- fautive : Une marque de cosmétiques affirme que ses produits sont meilleurs pour la peau car ils sont « 100 % naturels, sans aucun ingrédient chimique ».
- cas FR : Une marque dit sa crème « 100 % naturelle » et précise : testée sur 200 peaux sensibles, elle n'a pas irrité plus souvent qu'une crème neutre.
- explication FR : La tolérance de la crème est établie par un essai comparatif ; « naturelle » la décrit sans servir de preuve. L'appel à la nature aurait consisté à la dire bonne pour la peau parce qu'elle est naturelle.
- cas EN : A brand calls its cream “100% natural” and adds: tested on 200 sensitive skins, it caused no more irritation than a neutral cream.
- explication EN : The cream’s tolerance is established by a comparative test; “natural” describes it without serving as proof. An appeal to nature would have meant calling it good for the skin because it is natural.

Contre-vérification : À CORRIGER. Situation saine : « 100 % naturelle » décrit le produit, la tolérance est établie par comparaison avec une crème neutre, et la marque ne prétend pas que le naturel prouve quoi que ce soit. Le FR « 200 peaux sensibles » passe (tournure courante en cosmétique), mais l'anglais « 200 sensitive skins » n'est pas idiomatique.
```
cas EN : A brand calls its cream “100% natural” and adds: tested on 200 people with sensitive skin, it caused no more irritation than a neutral cream.
```

## emotion-jury
- type : sophisme
- proche : sophismes:emotion
- fautive : Pour défendre son projet devant le jury, une étudiante raconte longuement les sacrifices de ses parents et ses nuits blanches, sans répondre aux critiques sur sa méthode.
- cas FR : Devant le jury, une étudiante évoque les nuits blanches de son enquête de terrain, puis répond point par point aux critiques sur sa méthode.
- explication FR : Le récit accompagne des raisons au lieu de les remplacer : chaque critique reçoit une réponse sur le fond. L'appel à l'émotion aurait consisté à chercher l'indulgence du jury pour éviter de répondre.
- cas EN : Before the jury, a student mentions the sleepless nights of her fieldwork, then answers the criticisms of her method one by one.
- explication EN : The story accompanies reasons instead of replacing them: each criticism gets a substantive answer. An appeal to emotion would have meant seeking the jury’s sympathy to avoid answering.

Contre-vérification : À CORRIGER. Situation saine et proche de la fautive (`cas`) : le récit des nuits blanches accompagne une réponse point par point aux critiques, au lieu de la remplacer. Explication juste. En anglais, le `cas` de la fiche traduit « jury » par « panel » (un « jury » anglais est celui d'un procès) : à aligner.
```
cas EN : Before the panel, a student mentions the sleepless nights of her fieldwork, then answers the criticisms of her method one by one.
explication EN : The story accompanies reasons instead of replacing them: each criticism gets a substantive answer. An appeal to emotion would have meant seeking the panel’s sympathy to avoid answering.
```

## genetique-accord
- type : sophisme
- proche : sophismes:genetique
- fautive : « Cette règle d'accord a été inventée par des grammairiens du XVIIe siècle pour distinguer la langue de la cour de celle du peuple : elle est donc absurde. »
- cas FR : « Cette règle d'accord a été fixée il y a trois siècles ; aujourd'hui, elle ne lève plus aucune ambiguïté : on peut la simplifier. »
- explication FR : L'origine de la règle est mentionnée, mais la conclusion repose sur ce qu'elle apporte aujourd'hui. Le sophisme génétique aurait consisté à la juger absurde à cause de ceux qui l'ont créée ou de leurs motifs.
- cas EN : “This agreement rule was laid down three centuries ago; today it no longer removes any ambiguity: it can be simplified.”
- explication EN : The rule’s origin is mentioned, but the conclusion rests on what it contributes today. The genetic fallacy would have meant judging it absurd because of who created it or why.

Contre-vérification : À CORRIGER. Le raisonnement FR est sain : l'origine est mentionnée, mais la conclusion (prudente : « on peut ») repose sur l'utilité présente de la règle. Deux problèmes. (1) Le `cas2` anglais de la fiche ne parle pas d'une règle d'accord mais de la règle qui interdit de finir une phrase par une préposition : la saine anglaise ne reprend donc pas le décor de la fautive anglaise. (2) « il y a trois siècles » ne correspond pas exactement au « XVIIe siècle » de la fautive (plus de trois siècles) : reprendre la date de la fautive, ce qui supprime aussi l'écart. En anglais, « no longer » supposerait que la règle sur la préposition ait jamais levé une ambiguïté : dire qu'elle n'en lève aucune.
```
cas FR : « Cette règle d'accord a été fixée au XVIIe siècle ; aujourd'hui, elle ne lève plus aucune ambiguïté : on peut la simplifier. »
cas EN : “The rule against ending a sentence with a preposition was laid down in the seventeenth century; today it removes no ambiguity at all: it can be relaxed.”
explication EN : The rule’s origin is mentioned, but the conclusion rests on what it contributes today. The genetic fallacy would have meant judging it absurd because of who created it or why.
```

## hareng-rouge-fuite
- type : sophisme
- proche : sophismes:hareng-rouge
- fautive : Interrogé sur une fuite de données personnelles, le porte-parole d'une entreprise détaille longuement les actions de la société en faveur de l'environnement.
- cas FR : Interrogé sur une fuite de données personnelles, le porte-parole d'une entreprise donne le nombre de comptes touchés, la faille en cause et la date de sa correction.
- explication FR : Il répond à la question posée, avec les éléments qui permettent d'en juger. La diversion aurait consisté à parler d'autre chose pour détourner l'attention de la fuite.
- cas EN : Asked about a personal data leak, a company spokesperson gives the number of accounts affected, the flaw involved and the date it was fixed.
- explication EN : He answers the question asked, with the facts needed to judge it. A red herring would have meant talking about something else to draw attention away from the leak.

Contre-vérification : VALIDÉ. Le porte-parole répond à la question posée (comptes touchés, faille, date de correction) : aucune diversion, ni aucune autre notion évidente. Même décor que le `cas2`, une seule différence. Traduction fidèle.

## poteaux-audit-annonce
- type : sophisme
- proche : sophismes:poteaux
- fautive : Un client exige qu'un logiciel passe un test de charge avant de signer. Le test réussi, il réclame un audit de sécurité. L'audit réussi, il demande une certification qu'aucun concurrent ne possède.
- cas FR : Le logiciel ayant passé le test de charge, le client signe comme convenu ; l'audit de sécurité qu'il demande ensuite était prévu au contrat dès le départ.
- explication FR : La première exigence, satisfaite, est reconnue, et la suivante avait été annoncée avant le test. Déplacer les poteaux aurait consisté à inventer une nouvelle condition chaque fois que la précédente était remplie.
- cas EN : The software having passed the load test, the client signs as agreed; the security audit he then requests was in the contract from the start.
- explication EN : The first requirement, once met, is acknowledged, and the next one had been announced before the test. Moving the goalposts would have meant inventing a new condition each time the previous one was met.

Contre-vérification : VALIDÉ. La première exigence satisfaite est reconnue (le client signe comme convenu), et l'audit suivant figurait au contrat avant le test : aucun critère n'est déplacé. L'explication (« annoncée avant le test ») concorde avec la situation. Traduction fidèle. Suggestion facultative, pour l'anglais : « Once the software has passed the load test, the client signs as agreed; the security audit he then requests had been in the contract from the start. » (plus naturel que « The software having passed », et proche du « Once the test is passed » de la fautive anglaise).

## fausse-analogie-vaccin
- type : sophisme
- proche : sophismes:fausse-analogie
- fautive : « On n'interdit pas les voitures sous prétexte qu'elles causent des accidents ; il n'y a donc aucune raison d'interdire ce pesticide. »
- cas FR : « Ce vaccin a protégé les chats de l'essai, de la même race et du même âge que le nôtre : il le protégera sans doute aussi. »
- explication FR : La ressemblance porte sur ce qui compte pour l'effet d'un vaccin : l'espèce, la race, l'âge. Une fausse analogie s'appuie sur une ressemblance sans rapport avec la propriété en jeu.
- cas EN : “This vaccine protected the cats in the trial, of the same breed and age as ours: it will probably protect him too.”
- explication EN : The resemblance bears on what matters for a vaccine’s effect: species, breed, age. A false analogy rests on a resemblance unrelated to the property at stake.

Contre-vérification : À CORRIGER. Situation saine : analogie fondée sur des ressemblances pertinentes, conclusion prudente (« sans doute »). Mais l'explication présente la race comme un facteur qui compte pour l'effet d'un vaccin, ce qui n'est pas établi en général (l'espèce et l'âge le sont bien davantage) ; mieux vaut ne pas l'affirmer. Remarque, sans correction exigée : contrairement aux autres éléments du lot, ce décor (chat, vaccin) ne reprend pas celui de la fautive citée (voitures, pesticide), ce qui s'écarte du principe annoncé en tête du fichier.
```
explication FR : La ressemblance porte sur ce qui compte pour l'effet d'un vaccin : même espèce, âge comparable. Une fausse analogie s'appuie sur une ressemblance sans rapport avec la propriété en jeu.
explication EN : The resemblance bears on what matters for a vaccine’s effect: same species, similar age. A false analogy rests on a resemblance unrelated to the property at stake.
```

## correlation-petit-dejeuner
- type : sophisme
- proche : sophismes:correlation
- fautive : Une étude montre que les élèves qui prennent un petit-déjeuner ont de meilleures notes. Un ministère en conclut qu'il suffit de distribuer des petits-déjeuners pour améliorer les résultats scolaires.
- cas FR : Les élèves qui prennent un petit-déjeuner ont de meilleures notes. Avant de conclure, un ministère tire au sort des écoles où le distribuer, et compare.
- explication FR : Le ministère ne tire pas de cause d'une simple association : il prévoit un essai où seul le petit-déjeuner distingue les groupes. Prendre la corrélation pour une cause aurait été de généraliser la distribution sans ce test.
- cas EN : Pupils who eat breakfast get better marks. Before concluding, a ministry draws lots for schools that will serve it, and compares.
- explication EN : The ministry does not infer a cause from a mere association: it plans a trial where only breakfast distinguishes the groups. Taking correlation for cause would have meant rolling out breakfasts without this test.

Contre-vérification : VALIDÉ. L'attribution par tirage au sort isole l'effet du petit-déjeuner : c'est la bonne réponse à une corrélation, et le ministère ne conclut pas avant l'essai. Même décor que le `cas`, explication juste, traduction fidèle.

## cause-unique-calculatrice
- type : sophisme
- proche : sophismes:cause-unique
- fautive : Un éditorialiste explique la baisse du niveau en mathématiques par une seule cause : l'usage des calculatrices.
- cas FR : Un éditorialiste voit plusieurs causes à la baisse du niveau en mathématiques, dont la calculatrice, et cherche ce que pèse chacune.
- explication FR : Il traite un phénomène complexe comme tel : plusieurs facteurs, dont il cherche la part respective. La cause unique aurait consisté à tout attribuer à la calculatrice.
- cas EN : A columnist sees several causes for the fall in maths standards, the calculator among them, and looks at how much each one weighs.
- explication EN : He treats a complex phenomenon as such: several factors, whose respective share he looks for. A single cause would have meant blaming everything on the calculator.

Contre-vérification : À CORRIGER. Situation saine (plusieurs causes, poids de chacune recherché), même décor que le `cas`. En anglais, « A single cause would have meant blaming… » ne nomme pas la notion (la phrase dit littéralement « une cause unique aurait consisté à ») : le nom anglais du site est « Single cause fallacy ».
```
explication EN : He treats a complex phenomenon as such: several factors, whose respective share he looks for. The single cause fallacy would have meant blaming everything on the calculator.
```

## composition-spectateurs
- type : sophisme
- proche : sophismes:composition
- fautive : « Si un spectateur se lève, il voit mieux le match. Donc si tous les spectateurs se lèvent, ils verront tous mieux. »
- cas FR : « Si un spectateur se lève, il voit mieux le match ; mais si tous se lèvent, personne ne voit mieux. Restons assis. »
- explication FR : Le raisonnement refuse justement d'étendre au tout ce qui vaut pour une partie : l'avantage d'un seul disparaît quand tous l'imitent. Le sophisme de composition aurait conclu que tous verraient mieux.
- cas EN : “If one spectator stands up, he sees the match better; but if everyone stands up, nobody sees better. Let’s stay seated.”
- explication EN : The reasoning precisely refuses to extend to the whole what holds for one part: one person’s advantage vanishes when everyone copies it. The fallacy of composition would have concluded that everyone would see better.

Contre-vérification : À CORRIGER (mineur). Raisonnement sain : il refuse d'étendre au tout l'avantage d'une partie, et la conclusion (« Restons assis ») en découle. Le `cas` anglais de la fiche emploie « they » pour le spectateur ; la saine anglaise dit « he », seconde différence inutile.
```
cas EN : “If one spectator stands up, they see the match better; but if everyone stands up, nobody sees better. Let’s stay seated.”
```

## hors-contexte-ministre
- type : sophisme
- proche : sophismes:hors-contexte
- fautive : Un adversaire politique diffuse l'extrait d'un discours où une ministre déclare « Il faut augmenter les impôts », en coupant la suite : « … disent mes adversaires, et je m'y oppose. »
- cas FR : Un adversaire cite en entier la phrase d'une ministre, « Il faut augmenter les impôts, disent mes adversaires, et je m'y oppose », pour contester son budget.
- explication FR : La citation est complète : elle garde le sens que lui donnait la ministre, et la critique porte sur ce qu'elle a vraiment dit. La citation hors contexte aurait coupé la phrase pour lui faire dire le contraire.
- cas EN : An opponent quotes a minister’s sentence in full, “Taxes must go up, say my opponents, and I oppose it”, to challenge her budget.
- explication EN : The quotation is complete: it keeps the meaning the minister gave it, and the criticism bears on what she actually said. Quoting out of context would have cut the sentence to make her say the opposite.

Contre-vérification : À CORRIGER. Situation saine : la citation est complète et garde son sens. Mais « pour contester son budget » laisse le joueur sans lien entre la phrase citée et la critique, ce qui peut le faire douter. Préciser l'usage légitime de la citation (une question qui la prend au mot). En anglais, reprendre « I oppose that » du `cas` anglais (au lieu de « I oppose it », dont le référent est flou).
```
cas FR : Un adversaire cite en entier la phrase d'une ministre, « Il faut augmenter les impôts, disent mes adversaires, et je m'y oppose », puis lui demande comment son budget sera financé sans hausse d'impôts.
cas EN : An opponent quotes a minister’s sentence in full, “Taxes must go up, say my opponents, and I oppose that”, then asks her how her budget will be funded without a tax rise.
```

# Biais

## disponibilite-prefecture
- type : biais
- proche : biais:disponibilite
- fautive : Après avoir vu plusieurs reportages sur des cambriolages, Claire estime que son quartier est devenu dangereux. Les statistiques de la préfecture montrent pourtant une baisse des cambriolages sur cinq ans.
- cas FR : Après plusieurs reportages sur des cambriolages, Claire consulte les chiffres de la préfecture : en baisse sur cinq ans dans son quartier. Elle se rassure.
- explication FR : Claire juge la fréquence d'après des chiffres, et non d'après les exemples qui lui reviennent en tête. L'heuristique de disponibilité l'aurait conduite à se croire en danger à cause des reportages.
- cas EN : After several news reports on burglaries, Claire checks the prefecture’s figures: down over five years in her area. She is reassured.
- explication EN : Claire judges frequency from figures, not from the examples that come to mind. The availability heuristic would have led her to feel in danger because of the reports.

Contre-vérification : À CORRIGER (mineur). Situation saine : Claire juge la fréquence sur les chiffres et non sur les reportages ; même décor que le `cas`. En anglais, « her area » devrait reprendre le « her neighbourhood » du `cas` anglais (FR « son quartier »).
```
cas EN : After several news reports on burglaries, Claire checks the prefecture’s figures: down over five years in her neighbourhood. She is reassured.
```

## conjonction-faillite
- type : biais
- proche : biais:conjonction
- fautive : Un analyste estime plus probable que « l'entreprise fasse faillite à cause d'une fraude comptable découverte par un audit » que « l'entreprise fasse faillite ».
- cas FR : Un analyste juge plus probable que « l'entreprise fasse faillite » que « l'entreprise fasse faillite à cause d'une fraude découverte par un audit ».
- explication FR : Une faillite due à une fraude n'est qu'une des façons de faire faillite : elle ne peut pas être plus probable que la faillite elle-même. L'analyste range les deux dans le bon ordre.
- cas EN : An analyst judges it more likely that “the company goes bankrupt” than that “the company goes bankrupt because of fraud uncovered by an audit”.
- explication EN : Bankruptcy through fraud is only one way of going bankrupt: it cannot be more likely than bankruptcy itself. The analyst ranks the two in the right order.

Contre-vérification : À CORRIGER (mineur). Ordre correct : la conjonction ne peut pas être plus probable que l'événement seul ; l'explication est juste. Mais la saine retire « comptable » de la fraude, alors que la seule différence voulue avec la fautive (`cas`) est l'inversion de l'ordre : reprendre « fraude comptable » (« accounting fraud » dans le `cas` anglais).
```
cas FR : Un analyste juge plus probable que « l'entreprise fasse faillite » que « l'entreprise fasse faillite à cause d'une fraude comptable découverte par un audit ».
cas EN : An analyst judges it more likely that “the company goes bankrupt” than that “the company goes bankrupt because of an accounting fraud uncovered by an audit”.
```

## cadrage-deux-chiffres
- type : biais
- proche : biais:cadrage
- fautive : Présenté avec « 90 % de taux de survie à cinq ans », un traitement est accepté par la majorité des patients. Présenté avec « 10 % de mortalité à cinq ans », il est refusé par beaucoup d'entre eux.
- cas FR : Pour présenter un traitement, une médecin donne les deux formulations, 90 % de survie à cinq ans, soit 10 % de décès, puis laisse son patient choisir.
- explication FR : En donnant le même chiffre sous ses deux faces, la médecin évite qu'une seule formulation oriente le choix. L'effet de cadrage joue quand une seule présentation, en gains ou en pertes, est offerte.
- cas EN : Presenting a treatment, a doctor gives both phrasings, 90% survival at five years, that is 10% deaths, then lets her patient choose.
- explication EN : By giving the same figure from both sides, the doctor keeps any single phrasing from steering the choice. Framing works when only one presentation, as gains or as losses, is offered.

Contre-vérification : VALIDÉ. Donner les deux formulations d'un même chiffre est la parade classique au cadrage ; 90 % de survie et 10 % de décès concordent avec la fautive (`cas`). Explication juste, traduction fidèle.

## aversion-perte-pari
- type : biais
- proche : biais:aversion-perte
- fautive : Diane refuse un pari où elle a une chance sur deux de gagner 150 € et une chance sur deux de perdre 100 €, alors qu'en moyenne elle y gagnerait.
- cas FR : Diane accepte un pari où elle a une chance sur deux de gagner 150 € et une sur deux de perdre 100 €, une somme qu'elle peut perdre sans gêne.
- explication FR : En moyenne, le pari rapporte 25 €, et la perte possible ne la met pas en difficulté : l'accepter est cohérent. L'aversion à la perte l'aurait conduite à le refuser parce que perdre 100 € pèse plus que gagner 150 €.
- cas EN : Diane accepts a bet with an even chance of winning €150 and an even chance of losing €100, a sum she can lose without hardship.
- explication EN : On average the bet pays €25, and the possible loss does not put her in difficulty: accepting it is consistent. Loss aversion would have led her to refuse because losing €100 weighs more than winning €150.

Contre-vérification : À CORRIGER (mineur). Calcul exact (0,5 × 150 − 0,5 × 100 = 25 €), pari accepté avec une perte supportable : sain. Le `cas2` anglais dit « a one-in-two chance of winning €150 and a one-in-two chance of losing €100 » ; la saine anglaise (« an even chance ») change la tournure sans raison.
```
cas EN : Diane accepts a bet in which she has a one-in-two chance of winning €150 and a one-in-two chance of losing €100, a sum she can lose without hardship.
```

## conformisme-lignes
- type : biais
- proche : biais:conformisme
- fautive : Lors d'un test, sept complices donnent à voix haute une réponse manifestement fausse sur la longueur de deux lignes. Le huitième participant, le seul à ne pas être complice, donne la même réponse alors qu'il voit la différence.
- cas FR : Lors d'un test, sept personnes donnent une réponse manifestement fausse sur la longueur de deux lignes. La huitième, qui voit la différence, donne la sienne.
- explication FR : Le participant s'en tient à ce qu'il voit, malgré l'unanimité du groupe. Le conformisme l'aurait conduit à reprendre la réponse des autres contre sa propre perception.
- cas EN : In a test, seven people give a plainly wrong answer about the length of two lines. The eighth, who sees the difference, gives his own.
- explication EN : The participant sticks to what he sees, despite the group’s unanimity. Conformity would have led him to repeat the others’ answer against his own perception.

Contre-vérification : VALIDÉ. Le participant donne sa propre réponse malgré l'unanimité : aucun conformisme. Retirer « complices » ne change rien au raisonnement. Le passage de « La huitième (personne) » à « Le participant » est grammatical. Explication juste, traduction fidèle.

## autorite-interne
- type : biais
- proche : biais:autorite
- fautive : Un interne d'hôpital remarque qu'une prescription d'un médecin senior comporte une dose dix fois trop élevée. Il l'administre tout de même, sans poser de question, pour ne pas contredire un supérieur.
- cas FR : Un interne remarque qu'une prescription d'un médecin senior comporte une dose dix fois trop élevée. Il suspend l'administration et l'appelle pour vérifier.
- explication FR : L'interne respecte la hiérarchie sans renoncer à son jugement : il vérifie avant d'exécuter un ordre qui paraît dangereux. La soumission à l'autorité l'aurait conduit à administrer la dose sans rien dire.
- cas EN : A junior doctor notices that a senior doctor’s prescription has a dose ten times too high. He holds off giving it and calls her to check.
- explication EN : The junior doctor respects the hierarchy without giving up his own judgement: he checks before carrying out an order that looks dangerous. Obedience to authority would have led him to give the dose without a word.

Contre-vérification : À CORRIGER. Situation saine : l'interne suspend l'acte et vérifie auprès du prescripteur. Mais l'anglais « calls her » donne au médecin senior un genre absent du français (« un médecin senior ») et du `cas` anglais ; et le `cas` anglais traduit « interne » par « hospital intern », pas « junior doctor ».
```
cas EN : A hospital intern notices that a senior doctor’s prescription contains a dose ten times too high. He holds off giving it and calls the senior doctor to check.
explication EN : The intern respects the hierarchy without giving up his own judgement: he checks before carrying out an order that looks dangerous. Obedience to authority would have led him to give the dose without a word.
```

## exposition-lessive
- type : biais
- proche : biais:exposition
- fautive : Dans un rayon, Julie choisit une marque de lessive inconnue plutôt qu'une autre, sans pouvoir l'expliquer. Elle a en fait vu des dizaines de fois l'affiche de cette marque dans le métro, sans jamais la regarder vraiment.
- cas FR : Julie choisit une lessive dont elle voit souvent l'affiche dans le métro, après avoir comparé les prix au kilo et les essais d'un magazine de consommateurs.
- explication FR : Son choix repose sur des raisons qu'elle peut donner : le prix et des essais comparatifs. L'effet de simple exposition joue quand la familiarité seule fait pencher la préférence, sans autre raison.
- cas EN : Julie picks a washing powder whose poster she often sees in the metro, after comparing prices per kilo and a consumer magazine’s tests.
- explication EN : Her choice rests on reasons she can give: price and comparative tests. The mere exposure effect works when familiarity alone tips the preference, with no other reason.

Contre-vérification : À CORRIGER (mineur). Situation saine : le choix repose sur des raisons explicites (prix au kilo, essais comparatifs), même si l'affiche est familière. En anglais, reprendre « laundry detergent » du `cas` anglais (au lieu de « washing powder »).
```
cas EN : Julie picks a laundry detergent whose poster she often sees in the metro, after comparing prices per kilo and a consumer magazine’s tests.
```

## optimisme-sauvegarde
- type : biais
- proche : biais:optimisme
- fautive : Romain ne fait jamais de sauvegarde de son ordinateur. Il sait que les pannes de disque sont fréquentes, mais estime que « ça arrive aux autres ».
- cas FR : Romain sait que les pannes de disque sont fréquentes et que la sienne peut arriver : il sauvegarde son ordinateur chaque semaine.
- explication FR : Romain s'estime exposé comme tout le monde et agit en conséquence. Le biais d'optimisme l'aurait conduit à se croire épargné, « ça arrive aux autres ».
- cas EN : Romain knows that disk failures are common and that his could fail: he backs up his computer every week.
- explication EN : Romain sees himself as exposed as anyone else and acts accordingly. Optimism bias would have led him to think himself spared: “it happens to other people”.

Contre-vérification : VALIDÉ. Romain s'estime exposé comme les autres et agit en conséquence : aucun biais d'optimisme. Explication juste, traduction fidèle (« his could fail » renvoie à son disque ; « his own disk could fail » serait plus explicite, sans correction exigée).
