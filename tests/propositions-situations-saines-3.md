# Propositions : situations saines, lot 3 (quiz)

**Bilan de la contre-vérification (11 décembre 2026)** : 20 éléments examinés ; 3 validés, 17 à corriger, 0 rejetés. Chaque situation a été relue contre la fiche proche de `static/donnees.js` (définition, cas, distinction) et contre sa version anglaise (`static/en/fiches.js`) ; les 20 identifiants « proche » existent, aucune de ces fiches n'a encore de situation saine, et chaque « fautive » reprend mot pour mot le `cas` ou le `cas2` de sa fiche. Deux corrections de fond : `ikea-origamis` (juger ses origamis moins réussis n'exclut pas de les surévaluer) et `apophenie-disque` (l'internaute « croit entendre un message » : il commet l'apophénie que la saine devait éviter) ; deux de prudence : `frequence-naissances` (Sarah affirmait sans chiffre qu'il n'y a pas plus de femmes enceintes) et `verite-illusoire-slogan` (« n'y croit pas » frôlait l'appel à l'ignorance). Les autres corrections alignent la saine sur la fautive (en particulier sur le `cas` anglais) et le nom anglais des notions. Aucun chiffre ni aucune personne réels : les chiffres (1 %, 10 et 5 sur 10 000, 60 et 30 secondes, forfaits) sont ceux, hypothétiques, des fautives. Guillemets et apostrophes anglais conformes. Aucun élément écarté, donc pas de section « Écartés ».

Décision du 11 décembre 2026 : une situation saine pour chacune des 40 fiches qui n'en ont pas, en deux lots. Lot 3 :
20 biais. Même principe qu'au lot 2 : chaque situation reprend le décor d'une situation fautive de sa fiche (`cas` ou
`cas2`, citée en « fautive ») et change un seul point ; courtes, pour qu'une saine ne se reconnaisse pas à sa longueur.
Situations inventées : aucun chiffre réel, aucune personne réelle. À contre-vérifier (raisonnement, et non sources)
avant intégration.

# Biais

## procureur-groupe-sanguin
- type : biais
- proche : biais:procureur
- fautive : Lors d'un procès, un expert indique que le sang retrouvé sur les lieux est d'un groupe que partage 1 % de la population, dont l'accusé. L'accusation conclut : « Il n'y a donc qu'une chance sur cent que l'accusé soit innocent. »
- cas FR : Le sang retrouvé sur les lieux est d'un groupe que partage 1 % de la population, dont l'accusé. La juge note que des centaines d'habitants de la ville l'ont aussi : seul, cet indice ne suffit pas.
- explication FR : La juge ne confond pas la rareté de l'indice avec la probabilité de culpabilité : dans une ville entière, 1 % représente beaucoup de monde. Le sophisme du procureur aurait conclu à une chance sur cent d'innocence.
- cas EN : The blood found at the scene is of a group shared by 1% of the population, the accused among them. The judge notes that hundreds of people in the town share it too: on its own, this clue is not enough.
- explication EN : The judge does not confuse how rare the clue is with the probability of guilt: across a whole town, 1% is a lot of people. The prosecutor’s fallacy would have concluded a one-in-a-hundred chance of innocence.

Contre-vérification : À CORRIGER (mineur). Situation saine : la juge voit que, dans une ville, 1 % représente des centaines de personnes, et refuse de faire de l'indice seul une preuve ; elle ne commet ni le sophisme du procureur ni une négligence du taux de base. Explication juste. Mais la saine retire « Lors d'un procès, un expert indique que », seconde différence inutile avec la fautive (`cas`) ; l'anglais doit reprendre la tournure du `cas` anglais (« At a trial, an expert states… belongs to a group shared by 1% of the population, including the accused »).
```
cas FR : Lors d'un procès, un expert indique que le sang retrouvé sur les lieux est d'un groupe que partage 1 % de la population, dont l'accusé. La juge note que des centaines d'habitants de la ville l'ont aussi : seul, cet indice ne suffit pas.
cas EN : At a trial, an expert states that the blood found at the scene belongs to a group shared by 1% of the population, including the accused. The judge notes that hundreds of people in the town share it too: on its own, this clue is not enough.
```

## simpson-par-service
- type : biais
- proche : biais:simpson
- fautive : Un journaliste constate que le salaire moyen des femmes d'une entreprise est inférieur à celui des hommes, et conclut qu'à poste égal elles sont moins payées. Or, dans chaque service, elles sont mieux payées que les hommes : elles sont simplement plus nombreuses dans les services les moins rémunérés.
- cas FR : Le salaire moyen des femmes d'une entreprise est inférieur à celui des hommes. Avant de parler de poste égal, une journaliste compare les salaires service par service.
- explication FR : Une moyenne d'ensemble peut cacher, voire inverser, ce qui se passe dans chaque groupe : la journaliste regarde donc les groupes avant de conclure. Le paradoxe de Simpson piège celui qui tire une conclusion par poste de la seule moyenne globale.
- cas EN : Women’s average pay at a company is lower than men’s. Before talking about equal jobs, a journalist compares pay department by department.
- explication EN : An overall average can hide, or even reverse, what happens within each group, so the journalist looks at the groups before concluding. Simpson’s paradox traps whoever draws a job-by-job conclusion from the overall average alone.

Contre-vérification : À CORRIGER (mineur). Situation saine : avant toute conclusion « à poste égal », le service par service est examiné, ce qui est la parade au paradoxe de Simpson ; aucune conclusion n'est tirée, donc rien de partisan. Deux écarts inutiles avec la fautive (`cas`) : « un journaliste » devient « une journaliste », et la phrase perd « constate que » ; en anglais, le `cas` dit « the average salary of women in a company is lower than that of men » et « for the same job », pas « equal jobs ».
```
cas FR : Un journaliste constate que le salaire moyen des femmes d'une entreprise est inférieur à celui des hommes. Avant de conclure quoi que ce soit à poste égal, il compare les salaires service par service.
explication FR : Une moyenne d'ensemble peut cacher, voire inverser, ce qui se passe dans chaque groupe : le journaliste regarde donc les groupes avant de conclure. Le paradoxe de Simpson piège celui qui tire une conclusion par poste de la seule moyenne globale.
cas EN : A journalist notes that the average salary of women in a company is lower than that of men. Before drawing any conclusion about pay for the same job, the journalist compares salaries department by department.
explication EN : An overall average can hide, or even reverse, what happens within each group, so the journalist looks at the groups before concluding. Simpson’s paradox traps whoever draws a job-by-job conclusion from the overall average alone.
```

## dotation-lampe
- type : biais
- proche : biais:dotation
- fautive : Lors d'un vide-grenier, Marc refuse de vendre une lampe moins de 40 €. Il reconnaît pourtant qu'il ne paierait pas plus de 15 € pour une lampe identique.
- cas FR : Lors d'un vide-grenier, Marc vend sa lampe 15 €, le prix qu'il paierait lui-même pour une lampe identique.
- explication FR : Marc donne à sa lampe la même valeur qu'à une lampe identique qu'il n'aurait pas : la posséder n'en gonfle pas le prix. L'effet de dotation l'aurait conduit à en exiger bien plus que ce qu'il paierait.
- cas EN : At a car-boot sale, Marc sells his lamp for €15, the price he would pay himself for an identical lamp.
- explication EN : Marc values his lamp the same as an identical lamp he did not own: owning it does not inflate its price. The endowment effect would have led him to ask far more than he would pay.

Contre-vérification : À CORRIGER (mineur). Situation saine : le prix de vente de Marc égale ce qu'il paierait pour une lampe identique, il n'y a donc aucun écart entre prix de vente et prix d'achat, ce qui est le signe même de l'effet de dotation. Explication juste. En anglais, le `cas` de la fiche écrit « car boot sale » (sans trait d'union) ; « he did not own » se lit mieux au présent.
```
cas EN : At a car boot sale, Marc sells his lamp for €15, the price he would pay himself for an identical lamp.
explication EN : Marc values his lamp the same as an identical lamp he does not own: owning it does not inflate its price. The endowment effect would have led him to ask far more than he would pay.
```

## leurre-forfaits
- type : biais
- proche : biais:leurre
- fautive : Un opérateur propose trois forfaits : 20 Go à 10 €, 50 Go à 18 € et 60 Go à 19 €. Presque personne ne choisit l'offre à 18 €, mais sa présence fait basculer de nombreux clients vers celle à 19 €.
- cas FR : Un opérateur propose 20 Go à 10 €, 50 Go à 18 € et 60 Go à 19 €. Léa, qui consomme 15 Go par mois, regarde sa consommation et prend le forfait à 10 €.
- explication FR : Léa choisit d'après son besoin réel, sans se laisser attirer par l'offre que l'option à 18 € fait paraître avantageuse. L'effet de leurre l'aurait fait basculer vers 60 Go à 19 € dont elle n'a pas l'usage.
- cas EN : A provider offers 20 GB for €10, 50 GB for €18 and 60 GB for €19. Léa, who uses 15 GB a month, looks at her usage and takes the €10 plan.
- explication EN : Léa chooses according to her actual need, without being drawn to the offer that the €18 option makes look like a bargain. The decoy effect would have pushed her towards 60 GB for €19 that she has no use for.

Contre-vérification : À CORRIGER (mineur). Situation saine : Léa choisit d'après sa consommation (15 Go), sans que l'option à 18 € influe sur son choix. La saine retire « trois forfaits : » de la fautive (`cas`), et l'anglais dit « A provider offers » là où le `cas` anglais dit « A mobile operator offers three plans: ». Fin de l'explication anglaise plus naturelle avec « the 60 GB plan at €19 ».
```
cas FR : Un opérateur propose trois forfaits : 20 Go à 10 €, 50 Go à 18 € et 60 Go à 19 €. Léa, qui consomme 15 Go par mois, regarde sa consommation et prend le forfait à 10 €.
cas EN : A mobile operator offers three plans: 20 GB for €10, 50 GB for €18 and 60 GB for €19. Léa, who uses 15 GB a month, looks at her usage and takes the €10 plan.
explication EN : Léa chooses according to her actual need, without being drawn to the offer that the €18 option makes look like a bargain. The decoy effect would have pushed her towards the 60 GB plan at €19, which she has no use for.
```

## ikea-origamis
- type : biais
- proche : biais:ikea
- fautive : Lors d'un atelier, des participants plient des origamis maladroits. Ils leur attribuent bien plus de valeur que d'autres participants à qui l'on a simplement donné des origamis identiques, pliés par quelqu'un d'autre.
- cas FR : Lors d'un atelier, des participants plient des origamis maladroits, puis les comparent aux modèles d'un plieur expérimenté : ils jugent les leurs moins réussis.
- explication FR : Les participants jugent leur travail sur ce qu'il est, et non sur l'effort qu'il leur a coûté. L'effet IKEA les aurait conduits à surévaluer leurs origamis parce qu'ils les ont faits eux-mêmes.
- cas EN : At a workshop, participants fold clumsy origami, then compare it with models by an experienced folder: they judge their own less successful.
- explication EN : The participants judge their work for what it is, not for the effort it cost them. The IKEA effect would have led them to overvalue their origami because they made it themselves.

Contre-vérification : À CORRIGER (fond). Telle qu'écrite, la saine n'exclut pas l'effet IKEA : juger ses origamis « moins réussis » que ceux d'un expert porte sur leur qualité, non sur la valeur qu'on leur accorde ; on peut reconnaître qu'un objet fait soi-même est moins réussi et le surévaluer quand même (c'est même ce que décrit la fiche : des origamis « maladroits » surévalués). La différence décisive avec la fautive (`cas`) est la comparaison avec des participants qui ont reçu les mêmes origamis tout faits : c'est elle qu'il faut changer, et seulement elle. L'anglais doit reprendre « origami figures » du `cas` anglais.
```
cas FR : Lors d'un atelier, des participants plient des origamis maladroits. Ils leur attribuent la même valeur que d'autres participants à qui l'on a simplement donné des origamis identiques, pliés par quelqu'un d'autre.
explication FR : Les participants n'ajoutent rien à la valeur de leurs origamis pour l'effort qu'ils y ont mis : ils les estiment autant, et pas plus, que ceux qui les ont reçus tout faits. L'effet IKEA les aurait conduits à les surévaluer parce qu'ils les ont faits eux-mêmes.
cas EN : At a workshop, participants fold clumsy origami figures. They attach the same value to them as other participants who were simply handed identical origami figures, folded by someone else.
explication EN : The participants add nothing to the value of their origami figures for the effort they put in: they rate them as highly as, and no higher than, those who were handed them ready-made. The IKEA effect would have led them to overvalue the figures because they made them themselves.
```

## resultat-chirurgiennes
- type : biais
- proche : biais:resultat
- fautive : Deux chirurgiennes prennent exactement la même décision, avec les mêmes informations. L'opération réussit pour l'une et échoue pour l'autre ; seule la seconde est accusée d'avoir mal jugé.
- cas FR : Deux chirurgiennes prennent la même décision, avec les mêmes informations. L'opération réussit pour l'une, échoue pour l'autre ; le comité juge les deux décisions aussi fondées.
- explication FR : Le comité juge les décisions d'après l'information dont disposaient les chirurgiennes, et non d'après l'issue, qui tient en partie au hasard. Le biais du résultat aurait fait blâmer la seule chirurgienne dont l'opération a échoué.
- cas EN : Two surgeons make the same decision, with the same information. The operation succeeds for one and fails for the other; the committee judges both decisions equally sound.
- explication EN : The committee judges the decisions by the information the surgeons had, not by the outcome, which partly comes down to chance. Outcome bias would have blamed only the surgeon whose operation failed.

Contre-vérification : À CORRIGER (mineur). Situation saine : le comité juge les décisions sur l'information disponible, non sur l'issue. Mais la saine retire « exactement », qui porte le raisonnement (les deux décisions sont identiques) ; « aussi fondées » demande un complément en français. L'anglais du `cas` dit « make exactly the same decision ».
```
cas FR : Deux chirurgiennes prennent exactement la même décision, avec les mêmes informations. L'opération réussit pour l'une et échoue pour l'autre ; le comité juge les deux décisions aussi fondées l'une que l'autre.
cas EN : Two surgeons make exactly the same decision, with the same information. The operation succeeds for one and fails for the other; the committee judges both decisions equally sound.
```

## omission-vaccin
- type : biais
- proche : biais:omission
- fautive : Une maladie tue 10 enfants sur 10 000. Un vaccin l'éviterait, mais peut lui-même être mortel dans de rares cas. Une partie des parents interrogés refuse de vacciner leur enfant dès que le risque mortel du vaccin atteint 5 sur 10 000, soit deux fois moins que celui de la maladie.
- cas FR : Une maladie tue 10 enfants sur 10 000 ; le vaccin qui l'éviterait est mortel dans 5 cas sur 10 000. Des parents comparent les deux risques et vaccinent leur enfant.
- explication FR : Les parents pèsent le risque d'agir et celui de ne rien faire de la même façon : le vaccin divise le risque par deux. Le biais d'omission les aurait conduits à refuser, comme si un mal causé par l'inaction comptait moins.
- cas EN : A disease kills 10 children in 10,000; the vaccine that would prevent it is fatal in 5 cases in 10,000. Some parents compare the two risks and vaccinate their child.
- explication EN : The parents weigh the risk of acting and the risk of doing nothing in the same way: the vaccine halves the risk. Omission bias would have led them to refuse, as if harm caused by inaction counted for less.

Contre-vérification : VALIDÉ. Les parents comparent 5 décès sur 10 000 avec le vaccin à 10 sur 10 000 sans, et agissent : aucune préférence pour l'inaction. « Divise le risque par deux » est exact (5 contre 10). Chiffres hypothétiques repris de la fautive (`cas`), même décor, une seule différence. Traduction fidèle et conforme au `cas` anglais.

## prevision-affective-finale
- type : biais
- proche : biais:prevision-affective
- fautive : Avant la finale, des supporters prédisent qu'une défaite gâcherait leur moral pendant des semaines. Interrogés quelques jours après la défaite, la plupart se disent à peu près aussi heureux qu'avant.
- cas FR : Avant la finale, des supporters prévoient qu'une défaite les attristerait un jour ou deux, puis qu'ils n'y penseraient plus guère. C'est ce qui arrive.
- explication FR : Leur prévision est mesurée et se vérifie : ils n'exagèrent ni l'intensité ni la durée de leur déception. Le biais d'impact leur aurait fait prédire des semaines de mauvais moral.
- cas EN : Before the final, some fans predict that a defeat would sadden them for a day or two, after which they would hardly think about it. That is what happens.
- explication EN : Their prediction is measured and turns out right: they exaggerate neither the intensity nor the duration of their disappointment. Impact bias would have made them predict weeks of low spirits.

Contre-vérification : À CORRIGER (mineur). Situation saine : prévision mesurée (un jour ou deux) qui se vérifie ; rien ne relève du biais d'optimisme, puisqu'il ne s'agit pas de la probabilité de la défaite. « C'est ce qui arrive » laisse implicite que l'équipe a perdu : le préciser, pour que la prévision soit vérifiée sans ambiguïté. En anglais, le `cas` dit « supporters », pas « some fans ».
```
cas FR : Avant la finale, des supporters prévoient qu'une défaite les attristerait un jour ou deux, puis qu'ils n'y penseraient plus guère. L'équipe perd : c'est ce qui arrive.
cas EN : Before the final, supporters predict that a defeat would sadden them for a day or two, after which they would hardly think about it. The team loses, and that is what happens.
```

## faux-souvenirs-question-neutre
- type : biais
- proche : biais:faux-souvenirs
- fautive : Lors d'un interrogatoire, on demande à un témoin « De quelle couleur était le couteau ? ». Quelques semaines plus tard, il se souvient nettement d'un couteau, alors qu'aucune arme n'était visible.
- cas FR : Lors d'un interrogatoire, on demande à un témoin : « Avez-vous vu une arme ? » Il répond que non, et le redit quelques semaines plus tard.
- explication FR : La question ne suggère rien : elle ne glisse pas dans le souvenir un objet qui n'y était pas, et le témoignage reste stable. L'effet de désinformation vient d'une question qui présuppose un détail, comme « la couleur du couteau ».
- cas EN : During an interview, a witness is asked: “Did you see a weapon?” He says no, and says so again a few weeks later.
- explication EN : The question suggests nothing: it slips no object into the memory that was not there, and the testimony stays stable. The misinformation effect comes from a question that presupposes a detail, such as “the colour of the knife”.

Contre-vérification : À CORRIGER (mineur). Situation saine : la question fermée « Avez-vous vu une arme ? » ne présuppose pas d'arme, et le témoignage reste stable. Mais « La question ne suggère rien » va trop loin (elle évoque la possibilité d'une arme) : ce qui compte est qu'elle ne présuppose rien. En anglais, le `cas` dit « During questioning », pas « During an interview ».
```
explication FR : La question ne présuppose rien : elle ne glisse pas dans le souvenir un objet qui n'y était pas, et le témoignage reste stable. L'effet de désinformation vient d'une question qui présuppose un détail, comme « la couleur du couteau ».
cas EN : During questioning, a witness is asked: “Did you see a weapon?” He says no, and says so again a few weeks later.
explication EN : The question presupposes nothing: it slips no object into the memory that was not there, and the testimony stays stable. The misinformation effect comes from a question that presupposes a detail, such as “the colour of the knife”.
```

## primaute-grille
- type : biais
- proche : biais:primaute
- fautive : Deux recruteurs lisent le même rapport sur un candidat : l'un dans une version qui commence par les points forts, l'autre dans une version qui commence par les critiques. Celui qui a lu d'abord les points forts recommande l'embauche ; l'autre la refuse.
- cas FR : Deux recruteurs lisent le même rapport sur un candidat, dans deux ordres différents. Chacun note chaque point sur une grille avant de conclure : ils tombent d'accord.
- explication FR : En notant chaque point séparément, les recruteurs donnent à chacun le même poids, quelle que soit sa place dans le rapport. L'effet de primauté aurait laissé les premiers points lus emporter la décision.
- cas EN : Two recruiters read the same report on a candidate, in two different orders. Each scores every point on a grid before deciding: they agree.
- explication EN : By scoring each point separately, the recruiters give each the same weight, wherever it comes in the report. The primacy effect would have let the first points read carry the decision.

Contre-vérification : VALIDÉ. Noter chaque point sur une grille avant de conclure neutralise l'ordre de lecture ; les deux recruteurs tombent d'accord, ce qui montre l'absence d'effet d'ordre. Même décor que le `cas2`, explication juste, traduction fidèle. Suggestion facultative, pour l'anglais : « on a scoring grid » est plus idiomatique que « on a grid ».

## negativite-entretien
- type : biais
- proche : biais:negativite
- fautive : Après un entretien annuel comportant huit compliments et une critique, Samir ne repense pendant des jours qu'à la critique.
- cas FR : Après un entretien annuel comportant huit compliments et une critique, Samir retient les deux, et prévoit de travailler le point critiqué.
- explication FR : Samir donne aux compliments et à la critique le poids qu'ils ont, et tire de la critique une piste d'amélioration. Le biais de négativité l'aurait fait ruminer la seule critique en oubliant les huit compliments.
- cas EN : After an annual review with eight compliments and one criticism, Samir takes in both, and plans to work on the point criticised.
- explication EN : Samir gives the compliments and the criticism the weight they have, and turns the criticism into something to improve. Negativity bias would have had him brooding over the single criticism and forgetting the eight compliments.

Contre-vérification : À CORRIGER (mineur). Situation saine : Samir garde en tête les compliments comme la critique et tire de celle-ci une piste de travail. « Retient les deux » est flou (huit compliments et une critique ne font pas « deux ») ; le `cas2` anglais dit « containing », pas « with ».
```
cas FR : Après un entretien annuel comportant huit compliments et une critique, Samir retient les compliments comme la critique, et prévoit de travailler le point critiqué.
cas EN : After an annual review containing eight compliments and one criticism, Samir takes in the compliments as well as the criticism, and plans to work on the point criticised.
```

## pic-fin-eau-froide
- type : biais
- proche : biais:pic-fin
- fautive : Des participants plongent une main 60 secondes dans de l'eau très froide, puis l'autre main 60 secondes dans la même eau, suivies de 30 secondes dans une eau un peu moins froide. Invités à refaire l'une des deux épreuves, la majorité choisit la plus longue, qui comporte pourtant les mêmes 60 secondes de froid, plus 30 secondes.
- cas FR : Après deux épreuves d'eau froide, l'une de 60 secondes, l'autre des mêmes 60 secondes suivies de 30 secondes un peu moins froides, Lucie choisit de refaire la plus courte.
- explication FR : Lucie compte toute la douleur subie : la seconde épreuve contient la première, plus 30 secondes de froid. La règle du pic et de la fin aurait fait préférer la plus longue, à cause de sa fin moins pénible.
- cas EN : After two cold-water trials, one of 60 seconds and the other the same 60 seconds followed by 30 slightly less cold seconds, Lucie chooses to repeat the shorter one.
- explication EN : Lucie counts all the pain endured: the second trial contains the first, plus 30 seconds of cold. The peak-end rule would have favoured the longer one, because of its less painful ending.

Contre-vérification : À CORRIGER (mineur). Situation saine : la longue épreuve contient la courte plus 30 secondes de froid ; choisir la courte revient à compter toute la douleur. Explication juste. « 30 secondes un peu moins froides » (FR) et « 30 slightly less cold seconds » (EN) sont maladroits : reprendre la tournure de la fautive (`cas`), « 30 secondes dans une eau un peu moins froide » / « 30 seconds in slightly less cold water ».
```
cas FR : Après deux épreuves d'eau froide, l'une de 60 secondes, l'autre des mêmes 60 secondes suivies de 30 secondes dans une eau un peu moins froide, Lucie choisit de refaire la plus courte.
cas EN : After two cold-water trials, one of 60 seconds and the other the same 60 seconds followed by 30 seconds in slightly less cold water, Lucie chooses to repeat the shorter one.
```

## frequence-naissances
- type : biais
- proche : biais:frequence
- fautive : Enceinte, Sarah a l'impression que les femmes enceintes sont soudain beaucoup plus nombreuses dans son quartier. Le nombre de naissances dans sa ville n'a pourtant pas changé.
- cas FR : Enceinte, Sarah croit voir plus de femmes enceintes dans son quartier. Elle se dit qu'elle les remarque davantage depuis qu'elle l'est, sans qu'il y en ait plus.
- explication FR : Sarah attribue son impression à son attention, qui a changé, et non au nombre de femmes enceintes. L'illusion de fréquence l'aurait conduite à conclure qu'elles sont devenues plus nombreuses.
- cas EN : Pregnant, Sarah thinks she sees more pregnant women in her neighbourhood. She tells herself she notices them more since she has been pregnant, without there being more of them.
- explication EN : Sarah puts her impression down to her attention, which has changed, not to the number of pregnant women. The frequency illusion would have led her to conclude that there are more of them.

Contre-vérification : À CORRIGER. Situation saine dans son principe (Sarah attribue son impression à son attention et ne conclut pas à une hausse), mais « sans qu'il y en ait plus » lui fait affirmer, sans aucun chiffre, que le nombre n'a pas changé : une certitude aussi peu fondée que celle de la fautive. Il suffit qu'elle ne conclue pas à une hausse.
```
cas FR : Enceinte, Sarah croit voir plus de femmes enceintes dans son quartier. Elle se dit qu'elle les remarque sans doute davantage depuis qu'elle l'est, et n'en conclut pas qu'il y en a plus.
cas EN : Pregnant, Sarah thinks she sees more pregnant women in her neighbourhood. She tells herself she probably notices them more now that she is pregnant herself, and does not conclude that there are more of them.
```

## cryptomnesie-poeme
- type : biais
- proche : biais:cryptomnesie
- fautive : Un écrivain publie un poème dont plusieurs vers reprennent presque mot pour mot un texte lu dans son enfance. Il est sincèrement convaincu de les avoir inventés.
- cas FR : Un écrivain trouve que plusieurs de ses vers lui sont venus trop facilement. Il cherche, retrouve un poème lu dans son enfance, et le cite comme source.
- explication FR : L'écrivain se méfie d'une idée trop familière et vérifie d'où elle vient avant de la publier comme sienne. La cryptomnésie l'aurait laissé croire sincèrement avoir inventé ces vers.
- cas EN : A writer finds that several of his lines came to him too easily. He searches, finds a poem he read as a child, and credits it as a source.
- explication EN : The writer is wary of an idea that feels too familiar and checks where it comes from before publishing it as his own. Cryptomnesia would have let him sincerely believe he had invented those lines.

Contre-vérification : VALIDÉ. L'écrivain se méfie de vers venus trop facilement, en retrouve la source et la cite : il ne prend pas un souvenir pour une création. Même décor que le `cas` (écrivain, vers, poème lu dans l'enfance). Traduction fidèle. Suggestion facultative : l'explication parle d'« une idée trop familière » alors que la situation dit « venus trop facilement » ; « se méfie de vers venus trop facilement et vérifie d'où ils viennent avant de les publier comme siens » (EN « is wary of lines that came too easily and checks where they come from before publishing them as his own ») collerait mot pour mot.

## croyance-logique-baleines
- type : biais
- proche : biais:croyance-logique
- fautive : « Tous les mammifères volent. Les baleines sont des mammifères. Donc les baleines volent. » Un étudiant déclare ce raisonnement invalide, alors que seule une prémisse est fausse : la déduction est correcte.
- cas FR : « Tous les mammifères volent. Les baleines sont des mammifères. Donc les baleines volent. » Un étudiant juge la déduction valide, mais la première prémisse fausse.
- explication FR : L'étudiant sépare la forme du raisonnement, valide, et la vérité de ses prémisses, dont l'une est fausse. Le biais de croyance l'aurait fait déclarer le raisonnement invalide parce que sa conclusion est absurde.
- cas EN : “All mammals fly. Whales are mammals. So whales fly.” A student judges the deduction valid, but the first premise false.
- explication EN : The student separates the form of the reasoning, which is valid, from the truth of its premises, one of which is false. Belief bias would have made him call the reasoning invalid because its conclusion is absurd.

Contre-vérification : À CORRIGER (mineur). Situation saine : l'étudiant distingue validité de la forme et vérité des prémisses, ce qui est exact (syllogisme valide, première prémisse fausse). Explication juste. En anglais, le `cas` écrit « Therefore whales fly. », pas « So whales fly. ».
```
cas EN : “All mammals fly. Whales are mammals. Therefore whales fly.” A student judges the deduction valid, but the first premise false.
```

## verite-illusoire-slogan
- type : biais
- proche : biais:verite-illusoire
- fautive : Un slogan publicitaire affirme depuis des années qu'une boisson « renforce les défenses immunitaires ». Sans en avoir jamais vu de preuve, la plupart des consommateurs considèrent l'affirmation comme acquise.
- cas FR : Un slogan affirme depuis des années qu'une boisson « renforce les défenses immunitaires ». Inès cherche une étude qui le montre, n'en trouve pas, et n'y croit pas.
- explication FR : Inès juge l'affirmation sur ses preuves, et non sur le nombre de fois qu'elle l'a entendue. L'effet de vérité illusoire l'aurait conduite à la tenir pour acquise à force de répétition.
- cas EN : For years a slogan has claimed that a drink “boosts the immune system”. Inès looks for a study showing it, finds none, and does not believe it.
- explication EN : Inès judges the claim by its evidence, not by how often she has heard it. The illusory truth effect would have led her to take it for granted through sheer repetition.

Contre-vérification : À CORRIGER. Situation saine dans son principe : Inès cherche une preuve au lieu de se fier à la répétition. Deux points. (1) « n'y croit pas », après une recherche sans résultat, peut se lire comme « faux faute de preuve » (appel à l'ignorance) ; reprendre la tournure de la fautive, « ne tient pas l'affirmation pour acquise », suffit et lève l'ambiguïté. (2) La saine retire « publicitaire » de la fautive (`cas`, « An advertising slogan » en anglais).
```
cas FR : Un slogan publicitaire affirme depuis des années qu'une boisson « renforce les défenses immunitaires ». Inès cherche une étude qui le montre, n'en trouve pas, et ne tient pas l'affirmation pour acquise.
cas EN : An advertising slogan has claimed for years that a drink “boosts the immune system”. Inès looks for a study showing it, finds none, and does not take the claim for granted.
```

## barnum-test
- type : biais
- proche : biais:barnum
- fautive : Après un test en ligne, Malik lit : « Vous aimez la compagnie des autres, mais vous avez aussi besoin de moments de solitude. » Il trouve le portrait d'une précision troublante.
- cas FR : Après un test en ligne, Malik lit : « Vous aimez la compagnie des autres, mais aussi la solitude. » Il remarque que presque tout le monde pourrait s'y reconnaître.
- explication FR : Malik voit que le portrait est assez vague pour convenir à n'importe qui, donc qu'il ne dit rien de lui en particulier. L'effet Barnum l'aurait fait trouver ce portrait d'une précision troublante.
- cas EN : After an online test, Malik reads: “You enjoy other people’s company, but also solitude.” He notices that almost anyone could recognise themselves in it.
- explication EN : Malik sees that the portrait is vague enough to fit anyone, so it says nothing about him in particular. The Barnum effect would have made him find the portrait uncannily accurate.

Contre-vérification : À CORRIGER (mineur). Situation saine : Malik voit que le portrait convient à presque tout le monde. Mais la saine raccourcit la phrase du test (« mais aussi la solitude »), seconde différence inutile avec la fautive (`cas2`) ; l'anglais doit reprendre « You enjoy the company of others, but you also need time alone. » et « disturbingly accurate » du `cas2` anglais.
```
cas FR : Après un test en ligne, Malik lit : « Vous aimez la compagnie des autres, mais vous avez aussi besoin de moments de solitude. » Il remarque que presque tout le monde pourrait s'y reconnaître.
cas EN : After an online test, Malik reads: “You enjoy the company of others, but you also need time alone.” He notices that almost anyone could recognise themselves in it.
explication EN : Malik sees that the portrait is vague enough to fit anyone, so it says nothing about him in particular. The Barnum effect would have made him find the portrait disturbingly accurate.
```

## apophenie-disque
- type : biais
- proche : biais:apophenie
- fautive : Un internaute écoute un disque à l'envers et affirme y entendre distinctement des messages cachés. Une fois qu'il en a lu la transcription, ses amis les entendent aussi.
- cas FR : Un internaute croit entendre un message en écoutant un disque à l'envers. Il le fait écouter à des amis sans leur dire quoi chercher : aucun n'entend rien.
- explication FR : En ne soufflant rien à ses amis, il vérifie si le message existe ailleurs que dans son attente : il n'existe pas. L'apophénie, renforcée par la transcription, leur aurait fait entendre des mots dans du bruit.
- cas EN : An internet user thinks he hears a message when playing a record backwards. He plays it to friends without telling them what to listen for: none of them hears anything.
- explication EN : By giving his friends no hint, he checks whether the message exists anywhere but in his expectation: it does not. Apophenia, reinforced by the transcript, would have had them hearing words in noise.

Contre-vérification : À CORRIGER (fond). La fiche définit l'apophénie comme la perception même d'un motif dans du bruit (distinction : « la perception spontanée d'un motif ») ; or, dans la saine, l'internaute « croit entendre un message » : il commet donc l'apophénie, même s'il la vérifie ensuite. Le joueur pourrait légitimement répondre que la notion est présente. De plus, « il n'existe pas » conclut trop vite (aucun ami ne l'entend, ce qui montre seulement que rien ne l'indique). Garder le test à l'aveugle, sans perception initiale.
```
cas FR : Un internaute lit qu'un disque écouté à l'envers cache des messages. Il le fait écouter à l'envers à des amis sans leur dire quoi chercher : aucun n'entend de message.
explication FR : Sans transcription ni indice, ses amis écoutent le son tel qu'il est, et rien n'y ressemble à un message. L'apophénie, renforcée par une transcription lue d'avance, leur aurait fait entendre des mots dans du bruit.
cas EN : An internet user reads that a record played backwards hides messages. He plays it backwards to friends without telling them what to listen for: none of them hears a message.
explication EN : With no transcript or hint, his friends hear the sound as it is, and nothing in it sounds like a message. Apophenia, reinforced by a transcript read beforehand, would have had them hearing words in noise.
```

## raisonnement-motive-grille
- type : biais
- proche : biais:raisonnement-motive
- fautive : Une chercheuse épluche minutieusement la méthode d'une étude qui contredit sa théorie, mais cite sans l'examiner une étude plus fragile qui la confirme.
- cas FR : Une chercheuse examine avec la même grille deux études, l'une qui contredit sa théorie, l'autre qui la confirme : elle écarte la seconde, plus fragile.
- explication FR : Elle applique la même exigence aux deux études, quelle que soit la conclusion qu'elles soutiennent, quitte à perdre un appui. Le raisonnement motivé l'aurait fait épargner l'étude qui l'arrange.
- cas EN : A researcher examines two studies with the same grid, one contradicting her theory, the other confirming it: she sets aside the second, which is weaker.
- explication EN : She holds both studies to the same standard, whatever conclusion they support, even at the cost of losing support. Motivated reasoning would have had her spare the study that suits her.

Contre-vérification : À CORRIGER (mineur). Situation saine : même exigence pour les deux études, et c'est celle qui l'arrange qu'elle écarte. Explication juste. En anglais, « with the same grid » n'est pas idiomatique : « by the same criteria ».
```
cas EN : A researcher examines two studies by the same criteria, one contradicting her theory, the other confirming it: she sets aside the second, which is weaker.
```

## monde-juste-escroquerie
- type : biais
- proche : biais:monde-juste
- fautive : Apprenant qu'un collègue a perdu ses économies dans une escroquerie, Gérard commente : « Il n'avait qu'à être plus prudent. Ce genre de chose n'arrive pas par hasard. »
- cas FR : Apprenant qu'un collègue a perdu ses économies dans une escroquerie, Gérard commente : « Ces escrocs trompent même des gens très prudents. »
- explication FR : Gérard ne cherche pas dans la victime la cause de son malheur : il sait que ces escroqueries visent aussi les gens prudents. La croyance en un monde juste l'aurait conduit à dire que son collègue l'avait mérité.
- cas EN : Learning that a colleague has lost his savings to a scam, Gérard remarks: “These swindlers fool even very careful people.”
- explication EN : Gérard does not look to the victim for the cause of his misfortune: he knows these scams also catch careful people. Belief in a just world would have led him to say his colleague deserved it.

Contre-vérification : À CORRIGER (mineur). Situation saine : Gérard ne rend pas la victime responsable de son sort. Explication juste. En anglais, le `cas2` dit « Hearing that a colleague has lost his savings in a scam, Gérard comments: » : aligner ; et l'explication doit employer le nom anglais du site, « just-world hypothesis », et non « Belief in a just world ».
```
cas EN : Hearing that a colleague has lost his savings in a scam, Gérard comments: “These swindlers fool even very careful people.”
explication EN : Gérard does not look to the victim for the cause of his misfortune: he knows these scams also catch careful people. The just-world hypothesis would have led him to say his colleague deserved it.
```
