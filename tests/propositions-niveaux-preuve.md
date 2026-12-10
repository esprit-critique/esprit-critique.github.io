# Propositions : niveaux de preuve

> **Bilan de la contre-vérification (10 décembre 2026)** : 19 éléments examinés (5 principes, 14 situations).
> **11 VALIDÉS** (1.3 ; situations 1, 2, 3, 4, 5, 8, 9, 10, 12, 14), **8 À CORRIGER** (1.1, 1.2, 1.4, 1.5 ;
> situations 6, 7, 11, 13), **0 REJETÉ**. Partie 3 hors périmètre (aucune source, répartition à faire).
> Points principaux :
> - l'OCEBM 2011 ne contient pas d'« opinion d'expert » : son dernier niveau est le seul « mechanism-based reasoning »,
>   et elle place les études cas-témoins au niveau 4, avec les séries de cas, pas au niveau 3 avec les cohortes ;
> - Hackam et Redelmeier (2006) ne portent que sur des études chez l'animal vivant (les études in vitro sont exclues) ;
> - les fiches à lier sont `biais:regression-moyenne` et `sophismes:generalisation-hative` (`sophismes:anecdote`
>   n'existe pas) ;
> - les situations 7 et 13 admettent deux réponses (« A » ou « Aucune ne permet de conclure ») tant que la consigne ne
>   dit pas quelle réponse donner quand l'une des deux preuves est moins faible que l'autre sans suffire.
>
> Pages inaccessibles aux outils (403 ou vérification anti-robot) : cebm.ox.ac.uk, bmj.com, PubMed et PMC. Le texte
> intégral de Guyatt et al. (2008) n'a donc pas pu être lu ; le résumé de Balshem et al. (2011) a été lu dans les
> métadonnées d'Europe PMC.

Priorité 3, « Exercices de méthode scientifique », lacune 4 de `tests/methode-scientifique-inventaire.md` : « Niveaux
de preuve : un niveau de « qui-prouve » (classer anecdote, étude observationnelle, essai, méta-analyse) ». Rédigé le
10 décembre 2026. Rien n'est encore dans `static/`.

Forme prévue : « Qui doit prouver ? » (`static/pratiques.js`) reçoit des niveaux. Niveaux 1 et 2 : les 26 situations
actuelles, réparties par difficulté (partie 3). Niveau 3, nouveau : « Quelle preuve pèse le plus ? ». Deux éléments de
preuve fictifs sur une même question ; quatre réponses : « A », « B », « Elles se valent », « Aucune ne permet de
conclure ». La hiérarchie n'est pas appliquée mécaniquement : la moitié des situations demandent de corriger le
classement de base (essai mal fait, population différente, méta-analyse d'études biaisées…), sinon « l'essai gagne
toujours » deviendrait une stratégie aveugle.

Les situations (partie 2) sont fictives : rien à sourcer en elles-mêmes. Seuls les principes de la partie 1, qui
fondent les explications, sont à contre-vérifier.

---

## 1. Principes à sourcer

### 1.1 Hiérarchie de base pour juger l'effet d'un traitement

Affirmation : pour savoir si un traitement ou une intervention a un effet, la revue systématique d'essais randomisés
vient en tête, puis l'essai randomisé, puis les études observationnelles (cohorte, cas-témoins), puis les séries de cas ;
l'opinion d'expert et le raisonnement sur le mécanisme viennent en dernier.

Source proposée : OCEBM Levels of Evidence Working Group, « The Oxford 2011 Levels of Evidence », Oxford Centre for
Evidence-Based Medicine, https://www.cebm.ox.ac.uk/resources/levels-of-evidence/ocebm-levels-of-evidence (tableau,
ligne « Does this intervention help? »). À vérifier : intitulé exact de la ligne, place de l'opinion d'expert et du
« mechanism-based reasoning ».

Contre-vérification : À CORRIGER. La page du CEBM renvoie une erreur 403 aux outils. Il existe deux autres lectures :
- le tableau reproduit en entier, avec sa référence, dans Spahn et al. (2019), « The European guideline on management of
  major bleeding and coagulopathy following trauma: fifth edition », Critical Care 23 : 98 (Tableau 2, texte intégral
  lu via Europe PMC, PMC6436241). La ligne s'intitule exactement « Does this intervention help? (treatment
  benefits) ». Ses niveaux sont : 1 « Systematic review of randomised trials or n-of-1 trials » ; 2 « Randomised trial
  or observational study with dramatic effect » ; 3 « Non-randomised controlled cohort/follow-up study » ;
  4 « Case-series, case-control studies or historically controlled studies » ; 5 « Mechanism-based reasoning ». Note :
  « Level may be graded down on the basis of study quality, imprecision, indirectness […], because of inconsistency
  between studies, or because the absolute effect size is very small; level may be graded up if there is a large or
  very large effect size » ;
- le document introductif officiel en français (Howick et al., « The 2011 Oxford CEBM Levels of Evidence (Introductory
  Document) », trad. Durieux, Pasleau, Howick ; PDF lu sur orbi.uliege.be). Ses cinq boîtes sont « revue
  systématique », « essai contrôlé randomisé », « étude de cohorte non randomisée », « série de cas » et
  « raisonnement déductif basé sur la pathophysiologie ». Il ajoute que des « preuves de deuxième niveau », par exemple
  « une étude d'observation rapportant un effet majeur », peuvent être plus fiables qu'« une revue systématique portant
  sur peu d'études et menant à des résultats peu concluants ».

Deux erreurs dans l'affirmation : l'opinion d'expert ne figure pas dans la table de 2011 (elle était au niveau 5 de la
version de 2009) ; les études cas-témoins sont au niveau 4, avec les séries de cas, et non au niveau 3 avec les cohortes.
Affirmation corrigée : « pour savoir si un traitement a un effet, la revue systématique d'essais randomisés vient en
tête, puis l'essai randomisé (ou une étude observationnelle à l'effet spectaculaire), puis l'étude de cohorte non
randomisée, puis les séries de cas, études cas-témoins et études à témoins historiques ; le raisonnement sur le
mécanisme vient en dernier ». Le rôle de l'opinion d'expert ne s'appuie pas sur cette source. Si on veut le garder,
il faut citer la version OCEBM de mars 2009 après l'avoir lue ; elle n'a pas été lue ici.

### 1.2 Le classement se corrige selon la qualité

Affirmation : dans le système GRADE, un ensemble d'essais randomisés part d'un niveau de confiance élevé et des études
observationnelles d'un niveau bas ; la confiance baisse pour risque de biais, incohérence entre études, preuve
indirecte (autre population, autre intervention, critère intermédiaire), imprécision et biais de publication ; elle peut
monter pour une étude observationnelle si l'effet est très grand ou s'il existe une relation dose-effet.

Source proposée : Guyatt G. H. et al. (2008), « GRADE: an emerging consensus on rating quality of evidence and strength of
recommendations », BMJ 336 : 924-926, https://doi.org/10.1136/bmj.39489.470347.AD. Seconde source possible : Balshem H.
et al. (2011), « GRADE guidelines: 3. Rating the quality of evidence », Journal of Clinical Epidemiology 64 : 401-406.
À vérifier : liste exacte des cinq motifs de baisse et des motifs de hausse.

Contre-vérification : À CORRIGER (source et ajout d'un motif ; le fond est exact). Le texte intégral de Guyatt et al.
(2008) n'a pas pu être lu : BMJ renvoie 403, PMC demande une vérification anti-robot, et l'éditeur ne publie pas le XML.
Les métadonnées d'Europe PMC confirment le titre, les auteurs, BMJ 336 : 924-926 et le DOI. Sources lues à la place :
- le résumé de Balshem et al. (2011), J Clin Epidemiol 64 (4) : 401-406, doi:10.1016/j.jclinepi.2010.07.015, lu via
  Europe PMC : « Randomized trials begin as high-quality evidence, observational studies as low quality. "Quality" as
  used in GRADE means more than risk of bias and so may also be compromised by imprecision, inconsistency, indirectness
  of study results, and publication bias. In addition, several factors can increase our confidence in an estimate of
  effect. » ;
- le GRADE Handbook (Schünemann et al. dir., GRADE Working Group, https://gdt.gradepro.org/app/handbook/handbook.html).
  Ses tableaux 5.2 et 5.3 donnent les cinq motifs de baisse (« Limitations in study design or execution (risk of
  bias) », « Inconsistency of results », « Indirectness of evidence », « Imprecision », « Publication bias ») et les
  trois motifs de hausse (« Large magnitude of effect », « All plausible confounding would reduce the demonstrated
  effect or increase the effect if no effect was observed », « Dose-response gradient ») ;
- en concordance, BMJ Best Practice, « What is GRADE? », https://bestpractice.bmj.com/info/evidence/learn-ebm/what-is-grade/.

Correction : citer Balshem et al. (2011) et le GRADE Handbook, et ne garder Guyatt et al. (2008) qu'avec la mention
« vérifié via ». Dans l'affirmation, écrire « elle peut monter, notamment si l'effet est très grand ou s'il existe une
relation dose-effet », puisque GRADE prévoit un troisième motif de hausse. À savoir : la hausse pour un effet très grand
est discutée dans la littérature méthodologique. Il ne faut donc pas la présenter comme une règle automatique.

### 1.3 Une méta-analyse ne vaut que ce que valent ses études

Affirmation : une revue systématique ou une méta-analyse d'études biaisées reste biaisée ; la nouvelle pyramide des
preuves en fait un « verre grossissant » posé sur les autres études plutôt qu'un étage au-dessus d'elles.

Source proposée : Murad M. H., Asi N., Alsawas M., Alahdab F. (2016), « New evidence pyramid », Evidence-Based Medicine
21 (4) : 125-127, https://doi.org/10.1136/ebmed-2016-110401. À vérifier : formulation (« lens »), et que l'article
dit bien que la qualité des études incluses limite la conclusion.

Contre-vérification : VALIDÉ. Murad et al. (2016), Evid Based Med 21 (4) : 125-127, texte intégral lu via Europe PMC
(PMC4975798). On y lit « a meta-analysis of well-conducted RCTs at low risk of bias cannot be equated with a
meta-analysis of observational studies at higher risk of bias », avec l'exemple d'une méta-analyse de 112 séries de cas
dont les auteurs écrivent « this meta-analysis should not be on top of the pyramid ». Puis : « remove systematic reviews
from the top of the pyramid and use them as a lens through which other types of studies should be seen (ie, appraised
and applied) ». Légende de la figure : « systematic reviews are a lens through which evidence is viewed (applied) ».
Source indépendante : le résumé de Balshem et al. (2011) dit que la qualité GRADE s'applique « to a body of evidence,
not to individual studies » et qu'elle baisse pour risque de biais. Le document introductif de l'OCEBM 2011 dit qu'une
revue « portant sur peu d'études et menant à des résultats peu concluants » peut valoir moins qu'une étude d'observation
à l'effet majeur. Le mot « lens » est exact ; « verre grossissant » est une traduction libre, et « une loupe » ou « une
lentille » serait plus fidèle.

### 1.4 Les études sur l'animal ou la cellule ne se transposent pas directement

Affirmation : un résultat obtenu sur des cellules ou des animaux est une preuve indirecte pour l'être humain ; beaucoup
de traitements prometteurs chez l'animal échouent ensuite chez l'humain.

Source proposée : GRADE (1.2, « indirectness ») pour le principe. Pour le constat d'échec : Hackam D. G., Redelmeier
D. A. (2006), « Translation of research evidence from animals to humans », JAMA 296 (14) : 1731-1732. À vérifier :
chiffre éventuel (ne pas l'afficher s'il n'est pas retrouvé mot pour mot).

Contre-vérification : À CORRIGER (périmètre de Hackam ; le principe est validé). J'ai lu la source primaire :
Hackam D. G., Redelmeier D. A., « Translation of Research Evidence From Animals to Humans », JAMA 296 (14) : 1731-1732,
11 octobre 2006, en lettre de recherche (fac-similé de l'article publié). On y lit « Of the animal studies, 28 (37%; 95%
confidence interval [CI], 26%-48%) were replicated in human randomized trials, 14 (18%) were contradicted by randomized
trials, and 34 (45%) remain untested ». Commentaire : « Only about a third of highly cited animal research translated at
the level of human randomized trials ». Il en découle trois corrections :
1. L'étude ne porte que sur des animaux vivants (« in an in vivo animal model ») ; les études « In Vitro Only » sont
   exclues (127). Elle ne dit rien des cellules : pour les cellules, s'en tenir au principe GRADE de preuve indirecte.
2. « Beaucoup de traitements […] échouent » force le constat : 18 % ont été contredits, 45 % n'ont jamais été testés.
   Formulation fidèle : « parmi 76 études animales très citées, environ un tiers seulement (28) a été confirmé par des
   essais randomisés chez l'humain ».
3. L'échantillon est limité aux études très citées de sept grandes revues ; les auteurs le signalent eux-mêmes.

Source indépendante pour le principe : le GRADE Handbook (GRADE Working Group) dit que parfois « the only evidence will
be from animal studies » et « we would rate such evidence down two levels for indirectness ».

### 1.5 Témoignages et anecdotes

Affirmation : des témoignages, même nombreux, ne permettent pas de conclure à un effet : sans groupe de comparaison, on
ne sait pas ce qui serait arrivé sans le traitement (guérison spontanée, régression vers la moyenne, placebo).

Source proposée : OCEBM 2011 (séries de cas et opinion, derniers niveaux) ; le site a déjà les fiches
`biais:regression` (si elle existe) et `sophismes:anecdote` (à vérifier dans `static/donnees.js`), qui renvoient à
leurs propres sources.

Contre-vérification : À CORRIGER (noms des fiches). Le fond est validé. Dans l'OCEBM 2011 (Spahn et al. 2019,
Tableau 2 ; document introductif officiel), les séries de cas sont au niveau 4 et le raisonnement sur le mécanisme au
niveau 5. GRADE (Balshem et al. 2011) fait partir les études observationnelles d'un niveau bas. Source indépendante :
*Testing Treatments* (Evans, Thornton, Chalmers, Glasziou), page « What are fair tests of treatments? »,
https://www.testingtreatments.org/?p=3149. On y lit « treatments are tested by comparing the outcomes of groups of
patients who received different treatments », « most treatment effects are more modest », d'où « carefully done tests
are needed ». L'effet placebo y est décrit (« Known as the placebo effect »). La régression vers la moyenne n'est pas
sur cette page : la renvoyer à la fiche du site. Correction : les fiches à lier sont `biais:regression-moyenne`
(`static/donnees.js`, l. 149) et `sophismes:generalisation-hative` (l. 1761, dont le mécanisme traite des anecdotes).
`sophismes:anecdote` n'existe pas.

---

## 2. Situations du niveau 3 (fictives)

Réponses : A, B, « Elles se valent » (E), « Aucune ne permet de conclure » (N). Répartition visée : A 4, B 4, E 1, N 3,
et des textes A et B de longueurs voisines (ni la plus longue ni la plus précise ne doit gagner d'office).

1. Une tisane contre le rhume. A : « Cent vingt clients disent avoir guéri en trois jours. » B : « Un essai tire au
   sort 400 malades, tisane ou boisson au même goût, sans que personne sache laquelle : guérison aussi rapide. »
   Réponse : B. Explication : sans comparaison, cent vingt témoignages ne disent pas ce qui serait arrivé sans tisane ;
   un rhume guérit souvent seul en quelques jours. L'essai à l'aveugle compare deux groupes semblables (1.1, 1.5).
   Contre-vérification : VALIDÉ. Un essai randomisé est au niveau 2 de l'OCEBM, les témoignages au niveau 4 au mieux
   (1.1, 1.5). La réponse ne prête pas à débat.
2. Un médicament contre la migraine. A : « Un essai tiré au sort, 30 patients, arrêté tôt, sans aveugle, montre un
   effet. » B : « Trois grands essais tirés au sort, en double aveugle, 6 000 patients au total, ne trouvent aucun
   effet. » Réponse : B. Explication : les deux sont des essais ; mais le premier est petit, ouvert et arrêté tôt,
   trois défauts qui gonflent les effets (1.2).
   Contre-vérification : VALIDÉ. Chez GRADE, le risque de biais (absence d'aveugle, arrêt précoce) et l'imprécision
   (30 patients) font baisser la confiance (GRADE Handbook, tableau 5.2). La note de l'OCEBM 2011 prévoit aussi de
   baisser le niveau pour la qualité et l'imprécision.
3. Un engrais pour la tomate. A : « En laboratoire, il double la croissance de cellules de tomate en boîte. » B : « Dans
   vingt jardins tirés au sort, les plants traités ne donnent pas plus de tomates. » Réponse : B. Explication : la
   cellule en boîte n'est pas la plante au jardin : preuve indirecte (1.4). C'est la récolte qu'on veut connaître.
   Contre-vérification : VALIDÉ. Il s'agit d'une transposition à l'agronomie du principe de preuve indirecte de GRADE
   (autre « population », critère intermédiaire). B est en plus un essai randomisé qui mesure directement le critère
   voulu. Ne pas citer Hackam et Redelmeier ici : leur étude ne porte pas sur les cellules (voir 1.4).
4. Un régime et le cœur. A : « Une méta-analyse de douze petites études sans groupe témoin, financées par le fabricant. »
   B : « Un grand essai tiré au sort, indépendant, suivi cinq ans. » Réponse : B. Explication : additionner douze études
   biaisées ne retire pas leur biais (1.3).
   Contre-vérification : VALIDÉ. Le cas est très proche de l'exemple de Murad et al. (2016), une méta-analyse de séries
   de cas qui « should not be on top of the pyramid ». Ajouter « petites études sans groupe témoin » suffit ; le
   financement par le fabricant renforce la réponse sans la décider.
5. Un vaccin chez l'enfant. A : « Une méta-analyse de dix essais tirés au sort, en double aveugle, sans résultats
   discordants. » B : « Un essai tiré au sort, en double aveugle, sur 800 enfants. » Réponse : A. Explication : ici, les
   études réunies sont bonnes et concordent : leur synthèse pèse plus qu'un seul de ces essais (1.1).
   Contre-vérification : VALIDÉ. Niveau 1 contre niveau 2 de l'OCEBM, sans incohérence (GRADE). Le document
   introductif de l'OCEBM dit que « les revues systématiques sont meilleures que les études individuelles ». Un détail
   peut faire hésiter un expert : la taille des dix essais n'est pas donnée. Écrire par exemple « dix essais […],
   12 000 enfants au total » enlèverait le doute, sans que la réponse change.
6. Fumer et le cancer du poumon. A : « De grandes études de cohorte suivent des centaines de milliers de personnes :
   risque bien plus élevé chez les fumeurs, et d'autant plus qu'ils fument. » B : « Un médecin dit n'avoir jamais vu de
   lien chez ses patients. » Réponse : A. Explication : on ne tire pas au sort des fumeurs ; mais un effet très grand
   et une relation dose-effet relèvent la confiance qu'on accorde aux études observationnelles (1.2) ; l'impression d'un
   seul praticien vient en dernier (1.1).
   Contre-vérification : À CORRIGER (explication seulement). La réponse A est juste. Chez GRADE, un effet très grand et
   une relation dose-effet sont des motifs de hausse (GRADE Handbook, tableau 5.3) ; l'OCEBM 2011 relève aussi le
   niveau pour un effet « large or very large ». Mais l'OCEBM 2011 ne contient pas d'opinion d'expert (voir 1.1), et
   l'impression d'un médecin sur ses patients est une observation sans comparaison (1.5). Fin de l'explication
   corrigée : « … relèvent la confiance qu'on accorde aux études observationnelles (1.2) ; l'impression d'un seul
   praticien, sans comparaison ni comptage, ne pèse presque rien (1.5). »
7. Un somnifère chez la personne âgée. A : « Un essai tiré au sort sur des étudiants de 20 ans. » B : « Une étude de
   cohorte sur 30 000 personnes de plus de 75 ans, avec un effet modeste. » Réponse : N. Explication : l'essai porte
   sur une autre population (preuve indirecte), et la cohorte, sans tirage au sort, ne sépare pas le somnifère des
   autres différences entre ceux qui en prennent et les autres, pour un effet modeste. Ni l'une ni l'autre ne tranche (1.2).
   Contre-vérification : À CORRIGER (deux réponses se défendent). Chez GRADE, un essai randomisé dont la population
   diffère perd un niveau pour preuve indirecte et reste à « modéré », alors qu'une cohorte part de « bas ». Un
   spécialiste pourrait donc répondre A. Le critère n'est pas dit non plus (endormissement ? chutes ?). Pour que « N »
   soit sans ambiguïté, il faut rendre l'écart de population flagrant et nommer le facteur de confusion. Texte
   proposé :
   A : « Un essai tiré au sort, une seule nuit, sur des étudiants de 20 ans en bonne santé qui dorment bien. »
   B : « Une étude de cohorte, 30 000 personnes de plus de 75 ans : ceux qui prennent le somnifère, souvent plus
   malades, ne dorment qu'un peu mieux. »
   Explication : « L'essai porte sur d'autres personnes, dans d'autres conditions, pendant une seule nuit : il dit peu
   sur la personne âgée qui en prend chaque soir (preuve indirecte). La cohorte porte sur la bonne population, mais sans
   tirage au sort : ceux qui prennent le somnifère diffèrent des autres, et l'effet est trop modeste pour écarter cette
   différence. Ni l'une ni l'autre ne tranche (1.2). » Il faut aussi la règle de consigne proposée en situation 13.
8. Une appli de méditation et le stress. A : « Un essai tiré au sort, 500 salariés, appli ou liste d'attente : stress
   un peu plus bas. » B : « Un essai tiré au sort, 480 salariés, même protocole, dans une autre ville : même résultat. »
   Réponse : E. Explication : deux essais de même qualité, de même taille, qui concordent : aucun ne pèse plus que
   l'autre ; ensemble, ils pèsent plus que chacun.
   Contre-vérification : VALIDÉ. Même plan, même taille, même résultat : rien ne les départage. Une nuance qu'un
   spécialiste relèverait : un groupe témoin en liste d'attente, sans aveugle, tend à gonfler l'effet. Les deux essais
   ont ce défaut en commun, donc la réponse E tient. Ne pas présenter l'effet comme établi.
9. Une crème contre les rides. A : « Photos avant et après de dix clientes. » B : « Un sondage : 90 % des acheteuses
   sont satisfaites. » Réponse : N. Explication : ni les photos choisies ni la satisfaction ne mesurent l'effet de la
   crème, faute de comparaison (1.5).
   Contre-vérification : VALIDÉ. Aucune des deux n'a de groupe de comparaison, et la satisfaction ne mesure pas les
   rides : la réponse ne prête pas à débat.
10. Un médicament contre l'hypertension. A : « Un essai tiré au sort montre qu'il baisse la tension de 10 mmHg. » B :
    « Un essai tiré au sort, de même taille, montre qu'il réduit les accidents vasculaires cérébraux. » Réponse : B.
    Explication : la tension est un critère intermédiaire ; ce qu'on veut éviter, ce sont les accidents. Le second
    essai mesure directement ce qui compte (1.2, preuve indirecte).
    Contre-vérification : VALIDÉ. Le GRADE Handbook (section 3.4) dit qu'un critère intermédiaire (« surrogate »)
    « may ultimately lead to rating down the quality of the evidence because of the indirectness ». Le document
    introductif de l'OCEBM prend lui-même l'exemple de la pression artérielle : une baisse statistiquement
    significative peut être sans portée clinique. Un spécialiste noterait que la tension est un critère intermédiaire
    bien validé pour cette classe de médicaments, mais B reste plus direct : la réponse tient.
11. Un complément et la mémoire. A : « Un essai tiré au sort, en double aveugle, 1 200 personnes, préenregistré : aucun
    effet. » B : « Un professeur réputé explique pourquoi le complément devrait agir sur les neurones. » Réponse : A.
    Explication : un mécanisme plausible n'est pas une preuve d'effet ; le raisonnement sur le mécanisme et l'opinion
    d'expert viennent en dernier (1.1).
    Contre-vérification : À CORRIGER (explication seulement). La réponse A est juste : « Mechanism-based reasoning »
    est le niveau 5 de l'OCEBM 2011. Mais l'opinion d'expert n'y figure pas (voir 1.1). Explication corrigée : « Un
    mécanisme plausible n'est pas une preuve d'effet : le raisonnement sur le mécanisme est le dernier niveau de
    preuve, et la réputation de celui qui l'expose n'y change rien (1.1). »
12. Une nouvelle méthode de lecture. A : « Une étude compare deux écoles qui ont choisi chacune leur méthode. » B :
    « Une étude tire au sort quarante classes, nouvelle méthode ou méthode habituelle. » Réponse : B. Explication : sans
    tirage au sort, les écoles qui choisissent la nouvelle méthode peuvent différer de bien d'autres façons (1.1).
    Contre-vérification : VALIDÉ. Un essai randomisé par classes contre une comparaison de deux écoles choisies, ce qui
    revient presque à deux cas : la réponse ne prête pas à débat. La hiérarchie est médicale, mais le principe du
    tirage au sort vaut pour l'éducation.
13. Un antidouleur. A : « Une revue systématique de vingt essais, dont les résultats divergent fortement sans
    explication. » B : « Un seul petit essai, ouvert, sans groupe placebo. » Réponse : N. Explication : la revue
    signale des résultats incohérents (1.2) et l'essai unique est trop faible ; on ne peut pas conclure.
    Contre-vérification : À CORRIGER (deux réponses se défendent). Chez GRADE, l'incohérence fait perdre un ou deux
    niveaux à vingt essais, qui restent au-dessus d'un essai ouvert sans placebo. À la question « Quelle preuve pèse le
    plus ? », un spécialiste répondrait A, tout en ajoutant qu'elle ne tranche pas. Deux corrections possibles :
    (a) ajouter à la consigne du niveau 3 la règle : « Choisissez « Aucune ne permet de conclure » quand aucune des deux
    ne suffit à trancher, même si l'une est moins faible que l'autre ». Explication : « La revue pèse un peu plus que
    l'essai, mais ses résultats divergent sans explication (1.2) ; l'essai, ouvert et sans placebo, ne compare rien de
    sûr. Aucune ne permet de conclure. » ;
    (b) sans cette règle, donner la réponse A, avec l'explication « elle pèse plus, sans permettre de conclure ».
    Je recommande (a). La règle vaut aussi pour la situation 7.
14. Les écrans et le sommeil des adolescents. A : « Une grande cohorte suivie trois ans, qui tient compte des horaires et
    du milieu familial. » B : « Une enquête d'un jour auprès de 200 adolescents volontaires. » Réponse : A. Explication :
    même sans tirage au sort, une cohorte suivie dans le temps et qui contrôle les principaux facteurs pèse plus qu'une
    photographie d'un jour sur des volontaires.
    Contre-vérification : VALIDÉ. Les deux sont observationnelles ; A a un suivi, un ajustement et un grand effectif,
    B est transversale et faite sur des volontaires. A pèse plus sans conteste. Le sujet est débattu en recherche :
    l'explication ne doit pas laisser croire que A établit un effet des écrans (elle ne le dit pas : c'est bien).

Bilan des réponses : A 4 (5, 6, 11, 14), B 6 (1, 2, 3, 4, 10, 12), E 1 (8), N 3 (7, 9, 13). À rééquilibrer après
contre-vérification (permuter A et B dans deux situations de réponse B, au moment de l'intégration).

---

## 3. Niveaux 1 et 2 des situations actuelles

Proposition : niveau 1, les situations où l'affirmation est explicite et la personne qui doute ne dit rien de plus ;
niveau 2, celles où il faut repérer qu'un « doute » est en fait une affirmation contraire, ou qu'un résultat établi est
contesté, ou qu'il s'agit d'une affaire de goût. Les deux niveaux doivent mêler les quatre réponses (sinon « celui qui
affirme » serait toujours juste au niveau 1). Répartition item par item à faire à l'intégration ; aucune source.

---

## Écartés

Aucun élément rejeté (contre-vérification du 10 décembre 2026).
