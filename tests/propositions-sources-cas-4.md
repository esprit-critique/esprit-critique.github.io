# Sources des cas célèbres déjà publiés (lot 4 sur 5)

> **Bilan de la contre-vérification (6 décembre 2026) : 11 cas, 6 VALIDÉ, 5 À CORRIGER, 0 REJETÉ.**
> - VALIDÉ (6) : biais:exposition (Mita), biais:malediction-savoir (Newton), biais:endogroupe (Jane Elliott), biais:optimisme (Svenson), biais:surprecision (Alpert et Raiffa), sophismes:emotion (« Daisy »).
> - À CORRIGER (5), le texte corrigé est à coller tel quel :
>   - biais:dunning-kruger (Wheeler) : « a inspiré l'étude » n'est pas établi ; l'article de 1999 ouvre sur ce fait divers, et c'est ce que dit désormais le texte.
>   - biais:planification (Flyvbjerg) : il faut dire que les auteurs y voient d'abord une sous-estimation délibérée. L'aéroport de Berlin est retiré : aucune source sérieuse ne le rattache à la notion.
>   - biais:autocomplaisance (Bettman et Weitz) : les exemples de causes, non sourcés, sont retirés ; le résultat est reformulé d'après le résumé.
>   - sophismes:autorite (Pauling) : les effets non confirmés sont précisés. Cas fragile : aucune source sérieuse n'emploie le terme « argument d'autorité ».
>   - sophismes:tradition (Washington) : la fourchette de 2,4 à 3,7 litres n'a pas été vérifiée et est remplacée. Cas le plus fragile : une seule source (Skeptic, 2008) rattache le cas au sophisme.
> - Si le propriétaire applique le critère au plus strict, les deux cas fragiles (autorite, tradition) passent en REJETÉ.

Rédigé le 6 décembre 2026. Ces cas sont **en ligne** sur les fiches, mais leur source n'a jamais été enregistrée ni
contre-vérifiée (ils datent pour la plupart de la première version du site). Pour chacun, la source proposée vient de
mémoire : **rien n'est vérifié**.

À vérifier pour chaque cas :
1. **Les faits du texte** (dates, chiffres, noms, citations), sur la source primaire si possible, sinon sur deux
   sources secondaires sérieuses et concordantes (« vérifié via X, qui cite Y »).
2. **Le lien publié** : une source sérieuse rattache-t-elle elle-même ce cas à la notion de la fiche ? Sinon : REJETÉ.
3. **Doublon** : le cas ne doit pas répéter le champ `exemple` de sa fiche, ni un contenu d'atelier
   (`static/jeux-donnees.js` : VRAI_FAUX ; `static/experiences.js` : PROBLEMES).
4. **La source à afficher**, courte, en français et en anglais (comme les 24 cas déjà sourcés de `static/donnees.js`,
   champs `celebreSource` / `celebre2Source`) : auteurs, titre entre guillemets si utile, revue ou éditeur, année.

Verdicts : VALIDÉ (source à afficher prête), À CORRIGER (texte corrigé FR et EN, à coller tel quel, et source),
REJETÉ (le cas sera retiré de la fiche : mieux vaut pas de cas qu'un cas douteux).

---

## biais:exposition (celebre)

- FR : Mita, Dermer et Knight (1977) : on montre à des personnes une photo d'elles-mêmes et la même photo inversée. Elles préfèrent l'image en miroir, celle qu'elles voient chaque jour, alors que leurs amis préfèrent la photo normale.
- EN : Mita, Dermer and Knight (1977): people are shown a photo of themselves and the same photo reversed. They prefer the mirror image, the one they see every day, whereas their friends prefer the normal photo.
- Notion : Effet de simple exposition (Mere exposure effect)
- Exemple de la fiche (doublon interdit) : Une chanson entendue à la radio sans y prêter attention finit par plaire à force d'être diffusée.
- Source proposée (non vérifiée) : Mita, T. H., Dermer, M. et Knight, J. (1977), « Reversed facial images and the mere-exposure hypothesis », Journal of Personality and Social Psychology 35(8), 597-601.

Contre-vérification : VALIDÉ. Je n'ai pas pu lire la source primaire : APA PsycNet ne s'est pas chargé, et aucun résumé n'est en accès libre. J'ai donc vérifié via deux articles revus qui la citent.
- Amestoy, Bouvard et Cazalets, « Left-right facial orientation of familiar faces: developmental aspects of the mere exposure hypothesis », Frontiers in Psychology, 2010 (https://pmc.ncbi.nlm.nih.gov/articles/PMC3153757) : « participants showed a significant preference for the mirror image of their own faces, while their friends preferred the unreflected standard images (Mita et al., 1977) ». Cet article répète aussi le protocole chez l'adulte : 71 % préfèrent leur image en miroir, 76 à 84 % l'image normale de leur ami.
- Oranges et al., Plastic and Reconstructive Surgery Global Open, 2016 (https://pmc.ncbi.nlm.nih.gov/articles/PMC5142478/), qui cite Mita et al. : on préfère l'image en miroir, et « a close friend or lover […] would prefer a photograph corresponding to the true image ». Il l'explique par la simple exposition.
- Lien avec la notion : le titre même de l'article (« mere-exposure hypothesis ») et ces deux sources.
- Doublon : aucun (rien sur Mita dans VRAI_FAUX ni dans PROBLEMES). Le texte est fidèle.
- Source à afficher : FR : Mita, Dermer et Knight, « Reversed facial images and the mere-exposure hypothesis », Journal of Personality and Social Psychology, 1977 / EN : Mita, Dermer and Knight, “Reversed facial images and the mere-exposure hypothesis”, Journal of Personality and Social Psychology, 1977

## biais:malediction-savoir (celebre)

- FR : Elizabeth Newton (1990) : des participants tapotent sur une table le rythme d'une chanson connue et estiment que l'auditeur la reconnaîtra une fois sur deux. En réalité, moins de 3 % des airs sont reconnus : celui qui tapote entend la mélodie dans sa tête, l'auditeur n'entend que des coups.
- EN : Elizabeth Newton (1990): participants tap out the rhythm of a well-known song on a table and estimate that the listener will recognise it one time in two. In reality, fewer than 3% of tunes are recognised: the tapper hears the melody in their head, while the listener hears only knocks.
- Notion : Malédiction du savoir (Curse of knowledge)
- Exemple de la fiche (doublon interdit) : Un enseignant expert saute des étapes qui lui paraissent évidentes et ne comprend pas pourquoi ses élèves sont perdus.
- Source proposée (non vérifiée) : Newton, L. (1990), thèse de doctorat, Stanford University ; Heath, C. et Heath, D. (2007), Made to Stick, qui la rattache à la « curse of knowledge ».

Contre-vérification : VALIDÉ.
- Source primaire lue : Elizabeth Louise Newton, « The rocky road from actions to intentions », thèse de doctorat, Stanford University, juin 1990 (copie UMI sur https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1990-newton.pdf). On y lit : « subjects' guesses averaged 50% […] In reality, however, there were only 3 hits in 120 tries, a success rate of only 2.5 percent ». Le résumé de la thèse donne un autre compte, « two out of one hundred fifty tunes », mais dans les deux cas le taux reste sous 3 %.
- Lien avec la notion, lu : Chip et Dan Heath, « The Curse of Knowledge », Harvard Business Review, décembre 2006 (PDF de l'article HBR). On y lit : « Elizabeth Newton illustrated the curse of knowledge […] tap out the rhythm on a table […] 120 songs […] only three […] 2.5% […] They predicted 50% ».
- Correction de la source proposée : l'autrice est Elizabeth L. Newton, et non « L. Newton ». Le titre de la thèse est celui ci-dessus.
- Doublon : aucun. Le texte est fidèle, y compris la table et le « une fois sur deux ».
- Source à afficher : FR : Elizabeth L. Newton, « The rocky road from actions to intentions », thèse, Stanford University, 1990 ; Chip et Dan Heath, « The Curse of Knowledge », Harvard Business Review, 2006 / EN : Elizabeth L. Newton, “The rocky road from actions to intentions”, PhD thesis, Stanford University, 1990; Chip and Dan Heath, “The Curse of Knowledge”, Harvard Business Review, 2006

## biais:endogroupe (celebre)

- FR : En avril 1968, au lendemain de l'assassinat de Martin Luther King, l'institutrice Jane Elliott divise sa classe de Riceville, dans l'Iowa, selon la couleur des yeux et déclare un groupe supérieur. En une journée, dénigrement et favoritisme apparaissent entre les élèves. Il s'agit d'une démonstration en classe, non d'une expérience contrôlée.
- EN : In April 1968, the day after the assassination of Martin Luther King, the schoolteacher Jane Elliott divides her class in Riceville, Iowa, by eye colour and declares one group superior. Within a day, disparagement and favouritism appear among the pupils. It was a classroom demonstration, not a controlled experiment.
- Notion : Favoritisme envers son groupe (Ingroup bias)
- Exemple de la fiche (doublon interdit) : Lors d'un recrutement, un jury juge plus favorablement les candidats issus de la même école que ses membres.
- Source proposée (non vérifiée) : Peters, W. (1971), A Class Divided ; documentaire PBS Frontline « A Class Divided » (1985). Lien avec le favoritisme de l'endogroupe : à confirmer.

Contre-vérification : VALIDÉ.
- Faits : PBS Frontline, « A Class Divided », introduction (https://www.pbs.org/wgbh/frontline/article/introduction-2/). On y lit : « on the day after Martin Luther King Jr. was murdered in April 1968 », « the small, all-white town of Riceville, Iowa », classe de CE2 (third grade), « Elliott divided her class by eye color ». Le premier jour, un groupe est déclaré supérieur et reçoit des privilèges ; les « supérieurs » deviennent « mean-spirited and seemed to like discriminating against the 'inferior' group ».
- Lien avec la notion, lu : Maykel Verkuyten, « Group Identity and Ingroup Bias: The Social Identity Approach », Human Development 65(5-6), 2021, p. 311-324 (https://karger.com/hde/article/65/5-6/311/828433/). L'article analyse l'exercice d'Elliott comme illustration du biais d'endogroupe, par exemple : « appeared to display ingroup bias in the absence of the teacher ». Il précise aussi : « Elliott's exercise is not a scientific study ». La réserve du texte (« démonstration en classe, non expérience contrôlée ») est donc justifiée.
- Doublon : aucun.
- Source à afficher : FR : PBS Frontline, « A Class Divided », 1985 ; Maykel Verkuyten, « Group Identity and Ingroup Bias », Human Development, 2021 / EN : PBS Frontline, “A Class Divided”, 1985; Maykel Verkuyten, “Group Identity and Ingroup Bias”, Human Development, 2021

## biais:dunning-kruger (celebre)

- FR : En 1995, à Pittsburgh, McArthur Wheeler braque deux banques à visage découvert, persuadé que le jus de citron dont il s'est enduit le visage le rend invisible aux caméras. Ce fait divers a inspiré l'étude de Dunning et Kruger.
- EN : In 1995, in Pittsburgh, McArthur Wheeler robbed two banks with his face uncovered, convinced that the lemon juice he had smeared on it made him invisible to cameras. This news item inspired the study by Dunning and Kruger.
- Notion : Effet Dunning-Kruger (Dunning-Kruger effect)
- Exemple de la fiche (doublon interdit) : Un débutant en programmation pense son code correct parce qu'il ignore les cas limites qu'un développeur expérimenté vérifierait.
- Source proposée (non vérifiée) : Kruger, J. et Dunning, D. (1999), « Unskilled and unaware of it », Journal of Personality and Social Psychology 77(6), 1121-1134 (l'article ouvre sur Wheeler).

Contre-vérification : À CORRIGER.
- Source primaire lue : Kruger et Dunning, « Unskilled and unaware of it », Journal of Personality and Social Psychology 77(6), 1999, p. 1121-1134 (version HTML de l'APA archivée en PDF, https://holub.com/goodies/incompetence.pdf). L'article s'ouvre ainsi : « In 1995, McArthur Wheeler walked into two Pittsburgh banks and robbed them in broad daylight, with no visible attempt at disguise […] rubbing one's face with lemon juice rendered it invisible to videotape cameras ». Les faits du texte sont donc exacts.
- Le point faible est « a inspiré l'étude ». L'article ne le dit pas : il se sert de Wheeler comme illustration. Le récit de l'« inspiration » vient d'un entretien de Dunning avec Errol Morris (New York Times, juin 2010), que je n'ai pas pu ouvrir. Je l'ai seulement trouvé repris par une page de l'APS (Lucy Hyde, 2014), qui date d'ailleurs le braquage de 1996 à tort, et par une page de NYU Stern (« came to the attention of »). Comme ces sources sont faibles, je remplace cette phrase par ce que dit la source primaire.
- Doublon : aucun (la citation de Russell, dans CITATIONS, est distincte).
- Texte corrigé, à coller tel quel :

```
FR : En 1995, à Pittsburgh, McArthur Wheeler braque deux banques à visage découvert, persuadé que le jus de citron dont il s'est enduit le visage le rend invisible aux caméras. Kruger et Dunning ouvrent sur ce fait divers l'article de 1999 qui décrit l'effet.
EN : In 1995, in Pittsburgh, McArthur Wheeler robbed two banks with his face uncovered, convinced that the lemon juice he had smeared on it made him invisible to cameras. Kruger and Dunning open the 1999 article that describes the effect with this news item.
```

- Source à afficher : FR : Kruger et Dunning, « Unskilled and unaware of it », Journal of Personality and Social Psychology, 1999 / EN : Kruger and Dunning, “Unskilled and unaware of it”, Journal of Personality and Social Psychology, 1999

## biais:planification (celebre)

- FR : Flyvbjerg, Holm et Buhl (2002) étudient 258 grands projets d'infrastructures de transport : les coûts sont sous-estimés dans près de 9 cas sur 10, avec un dépassement moyen de 28 %. L'aéroport de Berlin-Brandebourg, prévu pour 2011, a ouvert en 2020.
- EN : Flyvbjerg, Holm and Buhl (2002) study 258 major transport infrastructure projects: costs are underestimated in nearly 9 cases out of 10, with an average overrun of 28%. Berlin Brandenburg Airport, planned for 2011, opened in 2020.
- Notion : Erreur de planification (Planning fallacy)
- Exemple de la fiche (doublon interdit) : Les grands chantiers publics dépassent très souvent leur budget et leurs délais. L'opéra de Sydney a ouvert en 1973 avec une dizaine d'années de retard, pour 102 millions de dollars australiens au lieu des 7 millions estimés, soit environ quatorze fois plus.
- Source proposée (non vérifiée) : Flyvbjerg, B., Holm, M. S. et Buhl, S. (2002), « Underestimating costs in public works projects: Error or lie? », Journal of the American Planning Association 68(3), 279-295 ; pour l'aéroport de Berlin : source à trouver.

Contre-vérification : À CORRIGER.
- Source primaire lue : Flyvbjerg, Holm et Buhl, « Underestimating Costs in Public Works Projects: Error or Lie? », Journal of the American Planning Association 68(3), 2002 (https://arxiv.org/abs/1303.6604, PDF lu). On y lit : « Costs are underestimated in almost 9 out of 10 projects » et « Actual costs are on average 28% higher than estimated costs », sur 258 projets. Les chiffres du texte sont exacts.
- Nuance que le texte doit porter : cet article rejette l'optimisme comme cause principale (« we reject appraisal optimism as a primary cause of cost underestimation ») et conclut à une sous-estimation délibérée (« strategic misrepresentation »). Présenter ces données comme un pur exemple du biais déforme donc la source.
- Lien avec la notion, lu : Flyvbjerg, « Quality Control and Due Diligence in Project Management: Getting Decisions Right by Taking the Outside View », International Journal of Project Management, 2013 (https://arxiv.org/pdf/1302.2544). Il y cite Flyvbjerg, Holm et Buhl (2002) puis rattache ces écarts à la « planning fallacy » de Kahneman et Tversky, en ajoutant que les erreurs relèvent de deux causes : optimisme et « strategic misrepresentation ».
- Aéroport de Berlin-Brandebourg : les dates sont confirmées. Reuters (repris par Euronews, 29 novembre 2019) écrit : « almost nine years later than the date envisioned when construction began in 2006 ». La dpa (27 octobre 2020) parle de « nine years behind schedule ». Mais seul Wikipédia (« Planning fallacy ») rattache ce chantier à la notion, et non une source sérieuse ; il ne passe donc pas le critère du lien publié. De plus, il fait double emploi avec l'exemple de la fiche (l'opéra de Sydney, autre chantier en retard). Je retire la phrase.
- Doublon : aucun dans les ateliers.
- Texte corrigé, à coller tel quel :

```
FR : Flyvbjerg, Holm et Buhl (2002) étudient 258 grands projets d'infrastructures de transport : les coûts sont sous-estimés dans près de 9 cas sur 10, avec un dépassement moyen de 28 %. Les auteurs y voient d'abord une sous-estimation délibérée. Flyvbjerg rattachera ensuite ces écarts à l'erreur de planification, en y ajoutant cette part de calcul.
EN : Flyvbjerg, Holm and Buhl (2002) study 258 major transport infrastructure projects: costs are underestimated in nearly 9 cases out of 10, with an average overrun of 28%. The authors see this first as deliberate underestimation. Flyvbjerg later linked these overruns to the planning fallacy, alongside this element of calculation.
```

- Source à afficher : FR : Flyvbjerg, Holm et Buhl, « Underestimating costs in public works projects: Error or lie? », Journal of the American Planning Association, 2002 ; Flyvbjerg, International Journal of Project Management, 2013 / EN : Flyvbjerg, Holm and Buhl, “Underestimating costs in public works projects: Error or lie?”, Journal of the American Planning Association, 2002; Flyvbjerg, International Journal of Project Management, 2013

## biais:autocomplaisance (celebre)

- FR : Bettman et Weitz (1983), sur les lettres aux actionnaires des rapports annuels : les bons résultats y sont attribués surtout à des facteurs internes (stratégie, équipes), les mauvais à des facteurs externes (conjoncture, météo, réglementation).
- EN : Bettman and Weitz (1983), on shareholder letters in annual reports: good results are attributed mostly to internal factors (strategy, teams), bad ones to external factors (economic conditions, weather, regulation).
- Notion : Biais d'autocomplaisance (Self-serving bias)
- Exemple de la fiche (doublon interdit) : Un investisseur attribue ses gains à son analyse et ses pertes à la « volatilité imprévisible du marché ».
- Source proposée (non vérifiée) : Bettman, J. R. et Weitz, B. A. (1983), « Attributions in the board room », Administrative Science Quarterly 28(2), 165-183.

Contre-vérification : À CORRIGER.
- Source primaire lue (résumé) : Bettman et Weitz, « Attributions in the Board Room: Causal Reasoning in Corporate Annual Reports », Administrative Science Quarterly 28(2), 1983, DOI 10.2307/2392616. Résumé lu via OpenAlex (https://api.openalex.org/works/doi:10.2307/2392616). On y lit : « Letters to Shareholders in 181 annual reports published in 1972 and 1974 », « The typical self-serving pattern of attributions […] was also found », « Unfavorable outcomes were attributed more to external, unstable, and uncontrollable causes than were favorable outcomes », « Neither a purely informational nor a purely motivational explanation was supported ».
- Source indépendante lue : Tsang, « Self-Serving Attributions in Corporate Annual Reports: A Replicated Study », Journal of Management Studies 39(1), 2002 (https://ideas.repec.org/a/bla/jomstd/v39y2002i1p51-65.html). L'article retrouve « the general self-serving pattern » à Singapour.
- À corriger : les exemples entre parenthèses (« stratégie, équipes », « conjoncture, météo, réglementation ») ne figurent dans aucune source que j'ai lue. Je les retire et je donne le résultat tel que le résumé le formule, ainsi que la taille de l'échantillon.
- Lien avec la notion : explicite (« self-serving pattern of attributions »). Doublon : aucun. L'exemple de la fiche (un investisseur) est distinct.
- Texte corrigé, à coller tel quel :

```
FR : Bettman et Weitz (1983) analysent les lettres aux actionnaires de 181 rapports annuels publiés en 1972 et 1974 : les mauvais résultats y sont attribués, davantage que les bons, à des causes extérieures, passagères et hors du contrôle de la direction. C'est le même schéma d'autocomplaisance que chez les individus.
EN : Bettman and Weitz (1983) analyse the letters to shareholders in 181 annual reports published in 1972 and 1974: poor results are attributed, more than good ones, to causes that are external, temporary and beyond management’s control. It is the same self-serving pattern as in individuals.
```


- Source à afficher : FR : Bettman et Weitz, « Attributions in the board room », Administrative Science Quarterly, 1983 / EN : Bettman and Weitz, “Attributions in the board room”, Administrative Science Quarterly, 1983

## biais:optimisme (celebre)

- FR : Ola Svenson (1981) : 93 % d'un échantillon d'étudiants américains et 69 % d'un échantillon suédois s'estiment plus habiles au volant que le conducteur médian. Par définition, la moitié seulement peut l'être. Le résultat a été répliqué par Koppel et al. (Meta-Psychology, 2023), dans une étude préenregistrée sur 1 203 participants. Ce résultat illustre l'effet « meilleur que la moyenne », voisin du biais d'optimisme : on y surestime ses capacités, et non ses chances face aux événements à venir.
- EN : Ola Svenson (1981): 93% of a sample of American students and 69% of a Swedish sample consider themselves more skilful drivers than the median driver. By definition, only half can be. The result was replicated by Koppel et al. (Meta-Psychology, 2023) in a preregistered study of 1,203 participants. This result illustrates the “better-than-average” effect, a neighbour of optimism bias: what people overrate here is their abilities, not their chances of future events.
- Notion : Biais d'optimisme (Optimism bias)
- Exemple de la fiche (doublon interdit) : Une créatrice d'entreprise sait que bien des entreprises nouvelles échouent, mais juge que la sienne ne court presque aucun risque, sans pouvoir dire en quoi elle diffère des autres.
- Source proposée (non vérifiée) : Svenson, O. (1981), « Are we all less risky and more skillful than our fellow drivers? », Acta Psychologica 47(2), 143-148.

Contre-vérification : VALIDÉ.
- Source primaire lue : Svenson, « Are we all less risky and more skillful than our fellow drivers? », Acta Psychologica 47, 1981, p. 143-148 (https://gwern.net/doc/psychology/1981-svenson.pdf). On y lit : « In the US sample 93% believed themselves to be more skillful drivers than the median driver and 69% of the Swedish drivers shared this belief ». L'échantillon américain compte 81 étudiants de l'université de l'Oregon. L'échantillon suédois compte 80 étudiants en psychologie de l'université de Stockholm, d'où « un échantillon suédois », exact. Le médian est celui du groupe de l'expérience.
- Réplication lue : Koppel, Andersson, Tinghög, Västfjäll et Feldman, Meta-Psychology 7, 2023 (https://open.lnu.se/index.php/metapsychology/article/view/2932, PDF lu). On y lit : « We report a preregistered, well-powered (total N = 1,203), very close replication ». L'article confirme les chiffres de 1981 et classe le résultat sous le « better-than-average effect ».
- Lien avec la notion, lu : White, Titchener et Cunningham, rapport du CARRS-Q (Queensland University of Technology), 2011 (https://eprints.qut.edu.au/80760/1/1330471638.pdf). On y lit : « In one of the earliest studies of optimism bias Svenson (1981) found that 93% of US participants and 69% of Swedish participants rated themselves as more skilful ». Même rattachement chez Sandroni et Squintani (2004, document de travail UCL et Northwestern), qui citent Svenson (1981) pour l'illusion d'être moins exposé aux accidents. La réserve du texte (effet voisin, « meilleur que la moyenne ») est juste et doit rester.
- Doublon : aucun.
- Source à afficher : FR : Svenson, « Are we all less risky and more skillful than our fellow drivers? », Acta Psychologica, 1981 ; Koppel et al., Meta-Psychology, 2023 / EN : Svenson, “Are we all less risky and more skillful than our fellow drivers?”, Acta Psychologica, 1981; Koppel et al., Meta-Psychology, 2023

## biais:surprecision (celebre)

- FR : Dans l'étude d'Alpert et Raiffa, des étudiants devaient donner des intervalles sûrs à 98 % : la vraie valeur en sortait dans 42 % des cas, au lieu de 2 %. Pour des intervalles sûrs à 90 %, les études trouvent typiquement que la vraie valeur n'est incluse que dans 30 à 60 % des cas (McKenzie, Liersch et Yaniv, 2008).
- EN : In Alpert and Raiffa’s study, students had to give 98% confidence intervals: the true value fell outside in 42% of cases, instead of 2%. For 90% intervals, studies typically find that the true value is included in only 30 to 60% of cases (McKenzie, Liersch and Yaniv, 2008).
- Notion : Excès de précision (Overprecision)
- Exemple de la fiche (doublon interdit) : Un ingénieur annonce qu'un prototype sera livré « entre le 10 et le 15 mars ». Il l'est le 2 mai.
- Source proposée (non vérifiée) : Alpert, M. et Raiffa, H. (1982), « A progress report on the training of probability assessors », dans Kahneman, Slovic et Tversky (dir.), Judgment under Uncertainty, Cambridge University Press.

Contre-vérification : VALIDÉ. Je n'ai pas pu lire la source primaire (chapitre d'ouvrage, sans accès libre). J'ai donc vérifié via deux articles revus qui la citent.
- Yaniv et Foster, « Precision and Accuracy of Judgmental Estimation », Journal of Behavioral Decision Making 10, 1997, p. 21-32 (https://ratio.huji.ac.il/files/dp138.pdf). On y lit : « Alpert and Raiffa (1982, initially reported in 1969) […] students estimated a 98% confidence interval […] The actual proportion of intervals that failed to include the true answer equaled 42% rather than 2% ».
- Wang et Reich, « Enriching Students' Conceptual Understanding of Confidence Intervals » (https://reichlab.io/pdfs/publications/wang-confidence.pdf). On y lit : « 98% confidence intervals […] only 57.4% of their intervals captured the true value (Alpert and Raiffa; 1982) », soit 42,6 % hors de l'intervalle. Les deux sources concordent.
- Deuxième phrase, source primaire lue : McKenzie, Liersch et Yaniv, « Overconfidence in interval estimates: What does expertise buy you? », Organizational Behavior and Human Decision Processes 107, 2008 (https://pages.ucsd.edu/~cmckenzie/McKenzieetal2008OBHDP.pdf). On y lit : « true values typically fall within such intervals between 30% and 60% of the time, indicating extreme overconfidence (e.g., Alpert & Raiffa, 1982 […]) ».
- Lien avec la notion : explicite (« extreme overconfidence », « excessive precision » chez Moore et Healy, que cite Wang et Reich). Doublon : aucun. Alpert et Raiffa figurent déjà dans le champ `source` de la fiche, ce qui n'est pas un doublon du champ `exemple`.
- Note pour le commentaire dans donnees.js : « vérifié via Yaniv et Foster (1997) et Wang et Reich, qui citent Alpert et Raiffa (1982) ».
- Source à afficher : FR : Alpert et Raiffa, dans Kahneman, Slovic et Tversky (dir.), « Judgment under Uncertainty », Cambridge University Press, 1982 ; McKenzie, Liersch et Yaniv, Organizational Behavior and Human Decision Processes, 2008 / EN : Alpert and Raiffa, in Kahneman, Slovic and Tversky (eds), “Judgment under Uncertainty”, Cambridge University Press, 1982; McKenzie, Liersch and Yaniv, Organizational Behavior and Human Decision Processes, 2008

## sophismes:autorite (celebre)

- FR : Linus Pauling, deux fois prix Nobel (chimie en 1954, paix en 1962), promeut à partir des années 1970 de fortes doses de vitamine C contre le rhume, puis contre le cancer. Les essais cliniques n'ont pas confirmé ces effets, mais son prestige a durablement installé l'idée dans le grand public.
- EN : Linus Pauling, twice a Nobel laureate (chemistry in 1954, peace in 1962), promoted from the 1970s large doses of vitamin C against the common cold, then against cancer. Clinical trials did not confirm these effects, but his prestige lastingly fixed the idea in the public mind.
- Notion : Argument d'autorité (Appeal to authority)
- Exemple de la fiche (doublon interdit) : « Un prix Nobel de physique affirme que ce vaccin est dangereux, donc il l'est. »
- Source proposée (non vérifiée) : Sources sur Pauling et la vitamine C (essais de la Mayo Clinic, Creagan et al. 1979, Moertel et al. 1985) ; lien avec l'appel à l'autorité : à trouver.

Contre-vérification : À CORRIGER (correction légère ; c'est l'un des cas les plus fragiles du lot, voir la réserve).
- Faits, lus dans Harry Collins et Trevor Pinch, « Dr. Golem: How to Think about Medicine », University of Chicago Press, 2005, extrait publié par l'éditeur (https://www.press.uchicago.edu/Misc/Chicago/113663.html) : Nobel de chimie 1954 et prix Nobel de la paix 1962. L'affaire n'aurait pas pris la même ampleur « if the claim had not been associated with the name of Linus Pauling ». Deux essais de la Mayo Clinic contre le cancer sont publiés dans le New England Journal of Medicine ; dans le second (janvier 1985), « vitamin C performed no better than a dummy medication ».
- Lien avec la notion, lu dans deux sources :
  - Joe Schwarcz, « Can Vitamin C cure the common cold? Hold on », Office for Science and Society, université McGill, 22 mars 2024 (https://www.mcgill.ca/oss/node/9879). Sur le livre de Pauling de 1970, qui n'apportait pour preuve que son expérience et celle de sa femme : « Evidence had been trumped by eminence ».
  - Sara Chodosh, « How a Nobel Prize winner spread the vitamin C myth », Popular Science, 2017, mis à jour en 2021 (https://www.popsci.com/vitamin-c/) : à cause de ses prix Nobel, le public s'est dit « Surely he knows what he's talking about ».
- Réserve : aucune de ces sources n'emploie le terme exact d'« argument d'autorité ». Elles décrivent le même mécanisme : le prestige qui l'emporte sur la preuve, un chimiste qui parle de médecine. Les sources qui emploient le mot sont des blogs (Neurologica, Right Attitudes) et ne suffisent pas. Si le propriétaire exige le terme exact, ce cas passe en REJETÉ.
- À corriger : « Les essais cliniques n'ont pas confirmé ces effets » est trop large pour le rhume, car la revue Cochrane trouve une petite réduction de la durée (voir l'item `vitamine-c` de VRAI_FAUX). Je précise donc ce qui n'a pas été confirmé, et je signale que la médecine n'était pas le domaine de Pauling, ce qui fait le sophisme.
- Doublon : pas avec l'exemple de la fiche. L'item VRAI_FAUX `vitamine-c` porte sur l'efficacité, sans parler de Pauling : c'est un voisinage, pas un doublon.
- Texte corrigé, à coller tel quel :

```
FR : Linus Pauling, deux fois prix Nobel (chimie en 1954, paix en 1962), promeut à partir de 1970 de fortes doses de vitamine C contre le rhume, puis contre le cancer : la médecine n'est pas son domaine. Les essais n'ont pas confirmé les effets annoncés ; contre le cancer, deux essais de la Mayo Clinic n'ont trouvé aucun bénéfice. Son prestige a pourtant durablement installé l'idée dans le grand public.
EN : Linus Pauling, twice a Nobel laureate (chemistry in 1954, peace in 1962), promoted large doses of vitamin C from 1970 against the common cold, then against cancer, although medicine was not his field. Trials did not confirm the promised effects; against cancer, two Mayo Clinic trials found no benefit. Yet his prestige lastingly fixed the idea in the public mind.
```

- Source à afficher : FR : Harry Collins et Trevor Pinch, « Dr. Golem », University of Chicago Press, 2005 ; Joe Schwarcz, université McGill, 2024 / EN : Harry Collins and Trevor Pinch, “Dr. Golem”, University of Chicago Press, 2005; Joe Schwarcz, McGill University, 2024

## sophismes:tradition (celebre)

- FR : La saignée est pratiquée en médecine pendant plus de deux millénaires. En décembre 1799, George Washington, atteint d'une grave infection de la gorge, est saigné à quatre reprises en une douzaine d'heures. Les estimations du volume prélevé vont de 2,4 à 3,7 litres, soit 40 % ou plus de son sang. Il meurt le soir même.
- EN : Bloodletting was practised in medicine for more than two millennia. In December 1799, George Washington, suffering from a severe throat infection, was bled four times in about twelve hours. Estimates of the volume taken range from 2.4 to 3.7 litres, 40% or more of his blood. He died that same evening.
- Notion : Appel à la tradition (Appeal to tradition)
- Exemple de la fiche (doublon interdit) : « On a toujours organisé l'examen ainsi, il n'y a aucune raison de changer. »
- Source proposée (non vérifiée) : Vadakan, V. (2004), « The asphyxiating and exsanguinating death of President George Washington », The Permanente Journal 8(2). Lien avec l'appel à la tradition : à trouver.

Contre-vérification : À CORRIGER (cas fragile : le lien avec la notion ne repose que sur une source, voir la réserve).
- Source proposée, Vadakan 2004 : inaccessible (The Permanente Journal renvoie une erreur 403, l'article n'est ni sur PMC ni sur OpenAlex). Je n'ai pas pu lire la fourchette « 2,4 à 3,7 litres ». J'ai trouvé 3,75 litres nulle part, et je ne la garde pas.
- Faits, lus dans deux sources :
  - Howard Markel, « Dec. 14, 1799: The excruciating final hours of President George Washington », PBS NewsHour, 14 décembre 2014 (https://www.pbs.org/newshour/health/dec-14-1799-excruciating-final-hours-president-george-washington). Quatre saignées (7 h 30, 9 h 30, 11 h, puis l'après-midi), « more than 80 ounces » (« about 2.365 liters, or 40 percent of his total blood volume »), « over a 12-hour period ». Décès vers 22 h 20 le même jour.
  - National Library of Medicine, exposition sur Washington (https://www.nlm.nih.gov/georgewashington/exhibition5.html) : « He was bled four times in the last day of his life » et « three quarts or half his blood volume ».
  Les deux concordent sur quatre saignées le dernier jour, au moins 2,4 litres et 40 % ou plus du sang.
- Lien avec la notion : Harriet Hall (médecin), « Popular Medical Fallacies: Ancient Wisdom • It Works for Me • It's Natural », Skeptic, 15 avril 2008 (https://www.skeptic.com/article/popular-medical-fallacies-ancient-wisdom-it-works-for-me-its-natural/). Elle range la saignée sous le sophisme de la « sagesse ancienne » (on ne continuerait pas un remède s'il ne marchait pas, sa longévité prouverait sa valeur) : « Bloodletting killed George Washington ». C'est l'appel à la tradition, ou à l'ancienneté. De façon voisine, R. H. Quinn (Clinical Orthopaedics and Related Research, 2019, https://pmc.ncbi.nlm.nih.gov/articles/PMC6999947/) parle de « the stubborn persistence of an archaic procedure long after the introduction of sound science refuting its merits ».
- Réserve : une seule source, un magazine de vulgarisation sceptique, rattache explicitement le cas au sophisme. Si le propriétaire juge Skeptic insuffisant, ce cas passe en REJETÉ.
- À corriger :
  1. Je remplace la fourchette non vérifiée par les chiffres lus.
  2. Le texte publié ne montre pas le raisonnement par la tradition. J'ajoute ce qui le justifiait, l'ancienneté et la théorie des humeurs (Hall), pour que le lien avec la fiche soit visible.
- Doublon : aucun.
- Texte corrigé, à coller tel quel :

```
FR : La saignée est pratiquée en médecine pendant plus de deux millénaires, justifiée par la théorie des humeurs et par son ancienneté même. En décembre 1799, George Washington, atteint d'une grave infection de la gorge, est saigné à quatre reprises en une douzaine d'heures : au moins 2,4 litres, soit 40 % ou plus de son sang. Il meurt le soir même.
EN : Bloodletting was practised in medicine for more than two millennia, justified by the theory of humours and by its very age. In December 1799, George Washington, suffering from a severe throat infection, was bled four times in about twelve hours: at least 2.4 litres, 40% or more of his blood. He died that same evening.
```

- Source à afficher : FR : Harriet Hall, « Popular Medical Fallacies », Skeptic, 2008 ; Howard Markel, PBS NewsHour, 2014 / EN : Harriet Hall, “Popular Medical Fallacies”, Skeptic, 2008; Howard Markel, PBS NewsHour, 2014

## sophismes:emotion (celebre)

- FR : « Daisy » (1964), spot de campagne de Lyndon Johnson : une fillette effeuille une marguerite, puis un compte à rebours s'achève sur une explosion nucléaire. Le spot ne contient aucun argument sur le programme de son adversaire ; il suggère seulement le danger.
- EN : “Daisy” (1964), a Lyndon Johnson campaign ad: a little girl pulls the petals off a daisy, then a countdown ends in a nuclear explosion. The ad contains no argument about his opponent’s programme; it merely suggests danger.
- Notion : Appel à l'émotion (Appeal to emotion)
- Exemple de la fiche (doublon interdit) : « Si vous n'achetez pas cette alarme, imaginez ce qui pourrait arriver à vos enfants. »
- Source proposée (non vérifiée) : LBJ Presidential Library ; lien avec l'appel à l'émotion : à trouver (ouvrage de rhétorique ou de science politique).

Contre-vérification : VALIDÉ.
- Faits et lien, lus sur le site du Museum of the Moving Image, « The Living Room Candidate », fiche « Peace, Little Girl (Daisy) », 1964 (https://livingroomcandidate.org/commercials/1964/peace-little-girl-daisy). La fillette compte les pétales de 1 à 10, une voix d'homme compte à rebours jusqu'à zéro, puis vient l'explosion. Le spot ne nomme pas Goldwater, mais il exploite la peur qu'il déclenche une guerre nucléaire. Le camp Goldwater a protesté contre un spot conçu pour remuer les émotions élémentaires. Le musée le classe en tête de sa catégorie « Fear » (https://www.livingroomcandidate.org/commercials/type/fear) : « Fear is a powerful emotion, and instilling fear of the opponent can be a way of gaining support for a candidate », et Daisy en est « the most famous example ».
- Source indépendante lue : Lily Rothman, TIME, 7 septembre 2014 (https://time.com/3259576/daisy-ad-1964/). Diffusion unique le 7 septembre 1964 sur NBC ; l'article parle de « fear-provoking TV ads ».
- La source proposée (LBJ Presidential Library) n'a pas été lue ; je la remplace par celles-ci. Le texte est fidèle : « aucun argument sur le programme de son adversaire » correspond à « never names Goldwater ». Le texte décrit le procédé sans juger le candidat : il est neutre.
- Doublon : aucun.
- Source à afficher : FR : Museum of the Moving Image, « The Living Room Candidate », spot « Peace, Little Girl (Daisy) », 1964 ; TIME, 2014 / EN : Museum of the Moving Image, “The Living Room Candidate”, “Peace, Little Girl (Daisy)” ad, 1964; TIME, 2014
