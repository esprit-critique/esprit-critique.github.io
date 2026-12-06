# Sources des cas célèbres déjà publiés (lot 2 sur 5)

> **Bilan de la contre-vérification (6 décembre 2026)** : 11 cas, **6 VALIDÉ**, **5 À CORRIGER**, **0 REJETÉ**.
> - VALIDÉ : `aversion-perte` (Pope et Schweitzer), `leurre` (Ariely, *fragile* : démonstration rapportée dans un livre,
>   vérifiée sur deux sources secondaires seulement), `ikea`, `resultat`, `negativite`, `cryptomnesie`.
> - À CORRIGER : `statu-quo` (l'Autriche n'a pas de consentement « enregistré » ; cas redondant avec le champ `source`
>   et le schéma de la fiche), `dotation` (56 % et non « à peu près également » ; Plott et Zeiler 2007, pas 2005),
>   `faux-souvenirs` (35 % contesté par une réanalyse ; phrase de l'Innocence Project retirée faute de lien publié avec
>   l'effet de désinformation ; autrice Murphy, pas « Murray »), `pic-fin` (jusqu'à trois minutes ; effet modeste),
>   `confirmation` (le rapport n'établit pas que la vérification non indépendante a causé l'erreur ; l'expert Moses
>   n'est pas du FBI).
> - REJETÉ : aucun.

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

## biais:aversion-perte (celebre)

- FR : Pope et Schweitzer (2011), sur plus de 2,5 millions de putts du circuit professionnel américain (PGA) : à distance égale, les golfeurs réussissent leurs putts pour le birdie (gagner un coup) environ 2 points de pourcentage moins souvent que leurs putts pour le par (éviter de perdre un coup).
- EN : Pope and Schweitzer (2011), on more than 2.5 million putts on the US professional tour (PGA): at equal distance, golfers sink about 2 percentage points fewer of their putts for birdie (gaining a stroke) than of their putts for par (avoiding losing a stroke).
- Notion : Aversion à la perte (Loss aversion)
- Exemple de la fiche (doublon interdit) : La plupart des gens refusent un pari à pile ou face où l'on gagne 100 € ou perd 100 €, bien que son espérance soit nulle. Il faut souvent proposer un gain d'environ 200 € pour qu'ils l'acceptent.
- Source proposée (non vérifiée) : Pope, D. G. et Schweitzer, M. E. (2011), « Is Tiger Woods loss averse? », American Economic Review 101(1), 129-157.

Contre-vérification : **VALIDÉ** (6 décembre 2026). Lu : résumé de l'article sur aeaweb.org
(https://www.aeaweb.org/articles?id=10.1257/aer.101.1.129 : « We analyze over 2.5 million putts using precise laser
measurements », PGA Tour, AER 101(1), 129-57) ; source indépendante : Knowledge at Wharton
(https://knowledge.wharton.upenn.edu/article/avoiding-the-agony-of-a-bogey-loss-aversion-in-golf-and-business/ :
« 2.5 million putts attempted by 421 professional golfers », birdie putts made « approximately two percentage points
less often » than comparable par putts). Lien publié : le titre même de l'article (« loss averse »). Pas de doublon
(exemple de la fiche : pari à pile ou face ; rien dans VRAI_FAUX ni PROBLEMES).
Source à afficher : FR : Pope et Schweitzer, « Is Tiger Woods loss averse? », American Economic Review, 2011 / EN : Pope and Schweitzer, “Is Tiger Woods loss averse?”, American Economic Review, 2011

## biais:statu-quo (celebre)

- FR : Johnson et Goldstein (2003) : en Allemagne, où il faut s'inscrire pour être donneur d'organes, environ 12 % de la population consent. En Autriche, pays voisin où le consentement est présumé, le taux dépasse 99 %. Il s'agit du consentement enregistré, et non du nombre de dons effectifs, qui dépend aussi d'autres facteurs.
- EN : Johnson and Goldstein (2003): in Germany, where people have to register to be organ donors, about 12% of the population consents. In neighbouring Austria, where consent is presumed, the rate exceeds 99%. This is registered consent, not the number of actual donations, which also depends on other factors.
- Notion : Biais du statu quo (Status quo bias)
- Exemple de la fiche (doublon interdit) : Conserver le même fournisseur d'électricité pendant des années sans jamais comparer les offres.
- Source proposée (non vérifiée) : Johnson, E. J. et Goldstein, D. (2003), « Do defaults save lives? », Science 302(5649), 1338-1339. Attention : la fiche cite déjà Johnson et Goldstein dans son champ source ; vérifier le doublon.

Contre-vérification : **À CORRIGER** (6 décembre 2026). Source primaire lue : Johnson et Goldstein, « Do Defaults Save
Lives? », Science 302, 21 novembre 2003, p. 1338-1339 (PDF des auteurs : https://www.dangoldstein.com/papers/DefaultsScience.pdf).
La figure « Effective consent rates, by country » donne bien Allemagne 12 et Autriche 99,98. Mais le « taux de
consentement effectif » y est défini comme « the number of people who had opted in (in explicit-consent countries) or
the number who had not opted out (in presumed-consent countries) » : en Autriche, ce n'est pas un consentement
« enregistré », c'est l'absence d'opposition. La phrase « Il s'agit du consentement enregistré » est donc inexacte pour
l'Autriche. L'article distingue bien ce taux des dons effectifs (« There are many reasons preventing registered potential
donors from actually donating »). Source indépendante : Medical Law Review via PMC (https://pmc.ncbi.nlm.nih.gov/articles/PMC9155628/,
note 19 : « The vast difference between organ donor registration rates in Austria (99%) and Germany (12%) », citant Everett
et al., Eur J Soc Psychol, 2015). Lien publié : l'article rattache lui-même l'effet à l'option par défaut, au statu quo
et cite Samuelson et Zeckhauser (1988). Doublon : pas avec le champ `exemple` ni un atelier, mais **redondance à signaler
au propriétaire** : le champ `source` de la fiche résume déjà Johnson et Goldstein (2003), et le schéma de la fiche
(`static/schemas.js`, l. 307-311) montre les mêmes chiffres 12 % / > 99 %. Si la fiche n'affiche qu'un cas, le cas
New Jersey / Pennsylvanie (`celebre2`, déjà contre-vérifié) évite cette répétition.

Texte corrigé, à coller tel quel :

```
FR : Johnson et Goldstein (2003) : en Allemagne, où il faut s'inscrire pour être donneur d'organes, environ 12 % de la population l'a fait. En Autriche, pays voisin où le consentement est présumé, plus de 99 % des habitants ne s'y sont pas opposés. Ces taux mesurent l'accord de principe, et non le nombre de dons effectifs, qui dépend aussi d'autres facteurs.
EN : Johnson and Goldstein (2003): in Germany, where people have to register to be organ donors, about 12% of the population had done so. In neighbouring Austria, where consent is presumed, more than 99% had not opted out. These rates measure agreement in principle, not the number of actual donations, which also depends on other factors.
```

Source à afficher : FR : Johnson et Goldstein, « Do defaults save lives? », Science, 2003 / EN : Johnson and Goldstein, “Do defaults save lives?”, Science, 2003

## biais:dotation (celebre)

- FR : Jack Knetsch (1989) donne à un groupe une tasse et à un autre une barre chocolatée, puis propose à chacun d'échanger. 89 % gardent la tasse et 90 % gardent le chocolat, alors qu'un troisième groupe, libre de choisir, se partage à peu près également. Plott et Zeiler (2005) ont montré que l'ampleur de l'effet dépend fortement de la procédure.
- EN : Jack Knetsch (1989) gives one group a mug and another a chocolate bar, then offers each the chance to swap. 89% keep the mug and 90% keep the chocolate, whereas a third group, free to choose, splits roughly evenly. Plott and Zeiler (2005) showed that the size of the effect depends heavily on the procedure.
- Notion : Effet de dotation (Endowment effect)
- Exemple de la fiche (doublon interdit) : Un vendeur de voiture d'occasion estime son véhicule bien au-dessus de la cote, et trouve les offres reçues « insultantes ».
- Source proposée (non vérifiée) : Knetsch, J. L. (1989), « The endowment effect and evidence of nonreversible indifference curves », American Economic Review 79(5), 1277-1284.

Contre-vérification : **À CORRIGER** (6 décembre 2026). Source primaire lue (extrait de l'article de Knetsch, AER 79,
1277, reproduit par le Berkman Center de Harvard : https://cyber.harvard.edu/bridge/LawEconomics/knetch1.txt.htm) :
76 participants reçoivent une tasse, 87 une barre chocolatée, 55 choisissent librement ; « 56 percent of the participants
(Group 3) selected a mug », « only 10 percent valued a mug more than a candy bar when they had to give up the candy »,
« 89 percent of those who initially received a mug (Group 1) declined to give it up ». Les chiffres 89 % et 90 % sont
justes ; « à peu près également » est généreux pour 56 % / 44 % : mieux vaut donner le chiffre. Erreur de référence :
la critique de Plott et Zeiler qui porte sur ce protocole d'échange est celle de **2007** (« Exchange Asymmetries
Incorrectly Interpreted as Evidence of Endowment Effect Theory and Prospect Theory? », AER 97(4), 1449-1466, résumé lu
sur https://www.aeaweb.org/articles?id=10.1257/aer.97.4.1449 : avec des procédures modifiées, aucune asymétrie ; elle
revient avec les procédures habituelles). Celle de 2005 porte sur l'écart entre prix d'achat et de vente. Et Plott et
Zeiler ne montrent pas que « l'ampleur dépend » de la procédure : ils font disparaître l'asymétrie, résultat lui-même
discuté. Lien publié : titre de l'article de Knetsch (« endowment effect »). Pas de doublon avec l'exemple (voiture
d'occasion) ni un atelier ; le schéma de la fiche (`schemas.js`, l. 615) illustre déjà cette expérience.

Texte corrigé, à coller tel quel :

```
FR : Jack Knetsch (1989) donne à un groupe une tasse et à un autre une barre chocolatée, puis propose à chacun d'échanger. 89 % gardent la tasse et 90 % gardent le chocolat, alors que dans un troisième groupe, libre de choisir, 56 % prennent la tasse. Le résultat est discuté : Plott et Zeiler (2007) font disparaître cette asymétrie en modifiant la procédure.
EN : Jack Knetsch (1989) gives one group a mug and another a chocolate bar, then offers each the chance to swap. 89% keep the mug and 90% keep the chocolate, whereas in a third group, free to choose, 56% take the mug. The result is debated: Plott and Zeiler (2007) made this asymmetry disappear by changing the procedure.
```

Source à afficher : FR : Knetsch, « The endowment effect and evidence of nonreversible indifference curves », American Economic Review, 1989 ; Plott et Zeiler, American Economic Review, 2007 / EN : Knetsch, “The endowment effect and evidence of nonreversible indifference curves”, American Economic Review, 1989; Plott and Zeiler, American Economic Review, 2007

## biais:leurre (celebre)

- FR : Dan Ariely (2008) rapporte une offre d'abonnement de The Economist : web 59 $, papier 125 $, web + papier 125 $. Avec ces trois options, 84 % de ses étudiants choisissent web + papier. Sans l'option papier seul, que personne ne prend, ils ne sont plus que 32 %.
- EN : Dan Ariely (2008) reports a subscription offer from The Economist: web $59, print $125, web + print $125. With these three options, 84% of his students choose web + print. Without the print-only option, which nobody takes, only 32% do.
- Notion : Effet de leurre (Decoy effect)
- Exemple de la fiche (doublon interdit) : Pop-corn : petit 3 €, moyen 6,50 €, grand 7 €. Le moyen sert surtout à faire paraître le grand avantageux.
- Source proposée (non vérifiée) : Ariely, D. (2008), Predictably Irrational, chapitre 1. Attention : fiabilité discutée de certains travaux d'Ariely ; chercher une confirmation indépendante (réplications de l'exemple The Economist).

Contre-vérification : **VALIDÉ, fragile** (6 décembre 2026). Livre (source primaire) non accessible en ligne ; vérifié
via deux sources secondaires qui citent Ariely, Predictably Irrational, chapitre 1 : Gary Mortimer (Queensland University
of Technology), The Conversation, 17 février 2019
(https://theconversation.com/the-decoy-effect-how-you-are-influenced-to-choose-without-really-knowing-it-111259 :
« 68% chose the cheaper web-only option » sans l'option papier ; avec elle, « just 16% chose the cheaper option, with
84% opting for the obviously better combined option ») ; Razib Khan, Discover, 28 avril 2009
(https://www.discovermagazine.com/predictably-irrational-behavioral-economics-in-13-chapters-31993 : prix « $59 - internet
only », « $125 - print only », « $125 - print & internet », étudiants de la MIT Sloan School). L'article « Decoy effect »
de Wikipédia anglaise donne les mêmes prix et pourcentages (16 / 0 / 84, puis 68 / 32). Lien publié : Mortimer et
Wikipédia présentent cet exemple comme une illustration de l'effet de leurre. Pas de doublon avec l'exemple (pop-corn)
ni un atelier ; le schéma de la fiche (`schemas.js`, l. 335) illustre déjà cet exemple.
Fragilité : c'est une démonstration en classe rapportée dans un livre grand public, sans article revu. Ariely est
l'auteur d'une étude rétractée en 2021 pour données fabriquées (une autre étude que celle-ci). Le texte du site dit
« rapporte », ce qui reste juste. Si le propriétaire veut un cas plus solide, il peut le retirer sans perte.
Source à afficher : FR : Dan Ariely, Predictably Irrational, chapitre 1, 2008 / EN : Dan Ariely, Predictably Irrational, chapter 1, 2008

## biais:ikea (celebre)

- FR : Dans l'étude de Norton, Mochon et Ariely (2012), les participants qui ont monté eux-mêmes une boîte de rangement IKEA sont prêts à la payer environ 63 % plus cher que ceux à qui on la présente déjà montée.
- EN : In the study by Norton, Mochon and Ariely (2012), participants who assembled an IKEA storage box themselves were willing to pay about 63% more for it than those who were shown it already assembled.
- Notion : Effet IKEA (IKEA effect)
- Exemple de la fiche (doublon interdit) : Un meuble en kit monté soi-même paraît plus réussi qu'un meuble identique livré monté.
- Source proposée (non vérifiée) : Norton, M. I., Mochon, D. et Ariely, D. (2012), « The IKEA effect: When labor leads to love », Journal of Consumer Psychology 22(3), 453-460.

Contre-vérification : **VALIDÉ** (6 décembre 2026). Source primaire lue (version auteur, dépôt DASH de Harvard :
https://dash.harvard.edu/server/api/core/bitstreams/7312037d-2473-6bd4-e053-0100007fdf3b/content ; JCP 22(3), 453-460,
2012). Expérience 1A, 52 participants : « assemble a plain black IKEA storage box » ; « builders bid significantly more for
their boxes (M = $0.78 […]) than non-builders (M = $0.48 […]) » ; « willing to pay a 63% premium ». Les non-constructeurs
reçoivent la boîte déjà montée et peuvent l'examiner. Source indépendante : Sarstedt, Neubert et Barth, « The IKEA
Effect. A Conceptual Replication », Journal of Marketing Behavior 2(4), 2017 (résumé lu sur
https://ideas.repec.org/a/now/jnljmb/107.00000039.html : « Our results support the robustness of the original effect »).
Lien publié : l'article est celui qui nomme l'effet. Pas de doublon : l'exemple de la fiche est un meuble imaginaire,
pas l'expérience. Remarque : les montants sont petits (78 contre 48 cents). On peut les ajouter, mais le texte actuel
n'est pas faux.
Source à afficher : FR : Norton, Mochon et Ariely, « The IKEA effect: When labor leads to love », Journal of Consumer Psychology, 2012 / EN : Norton, Mochon and Ariely, “The IKEA effect: When labor leads to love”, Journal of Consumer Psychology, 2012

## biais:resultat (celebre)

- FR : Super Bowl, février 2015 : à 26 secondes de la fin, Seattle, à un yard de l'en-but adverse, tente une passe, interceptée par Malcolm Butler. L'entraîneur Pete Carroll est accusé d'avoir pris l'une des pires décisions de l'histoire du football américain ; plusieurs analystes ont pourtant défendu ce choix. La joueuse de poker Annie Duke en a fait l'exemple d'ouverture de son livre « Thinking in Bets » (2018).
- EN : Super Bowl, February 2015: with 26 seconds left, Seattle attempts a pass from the one-yard line, which is intercepted by Malcolm Butler. Coach Pete Carroll is accused of making one of the worst decisions in American football history; several analysts nevertheless defended the choice. Poker player Annie Duke used it as the opening example of her book “Thinking in Bets” (2018).
- Notion : Biais du résultat (Outcome bias)
- Exemple de la fiche (doublon interdit) : Un automobiliste qui rentre ivre sans accident en conclut que conduire après avoir bu n'était « pas si risqué ».
- Source proposée (non vérifiée) : Annie Duke (2018), Thinking in Bets, chapitre 1, qui prend cet exemple pour le « resulting ».

Contre-vérification : **VALIDÉ** (6 décembre 2026). Lu : page de l'éditeur, Penguin Random House
(https://www.penguinrandomhouse.com/books/552885/thinking-in-bets-by-annie-duke/ : « In Super Bowl XLIX, Seahawks coach
Pete Carroll made one of the most controversial calls in football history », « With 26 seconds remaining, and trailing
by four at the Patriots’ one-yard line, he called for a pass », « The pass was intercepted and the Seahawks lost » ;
l'extrait proposé par l'éditeur commence par le chapitre 1, « Life Is Poker, Not Chess », section « Pete Carroll and the
Monday Morning Quarterbacks », où Duke en tire le « resulting »). Sources indépendantes pour les faits et les critiques :
Wikipédia anglaise, « Super Bowl XLIX » (1er février 2015, deuxième tentative à 1 yard, environ 26 secondes, passe de
Russell Wilson interceptée par Malcolm Butler ; Emmitt Smith : « the worst play call in the history of football ») ;
Keith Goldner, Sports Illustrated, 4 février 2015
(https://www.si.com/2015/02/04/russell-wilson-super-bowl-49-interception-statistical-analysis : pire décision de
l'histoire ? « Hardly » ; interceptions sur « 3.1% of passing plays from the 1-yard line », tout en jugant la course
probablement meilleure). Lien publié : Duke rattache explicitement ce cas au fait de juger une décision par son
résultat. Pas de doublon (exemple : conducteur ivre). Remarque : les défenseurs du choix le jugent surtout
« défendable » plutôt que bon ; « ont pourtant défendu ce choix » reste exact.
Source à afficher : FR : Annie Duke, Thinking in Bets, chapitre 1, Portfolio, 2018 / EN : Annie Duke, Thinking in Bets, chapter 1, Portfolio, 2018

## biais:faux-souvenirs (celebre)

- FR : Loftus et Pickrell (1995) parviennent à implanter chez certains participants le souvenir de s'être perdus dans un centre commercial pendant l'enfance : 6 participants sur 24 finissent par s'en « souvenir » ; une réplication préenregistrée de 2023, sur 123 participants, en trouve 35 %. Aux États-Unis, une identification erronée par un témoin figure dans 69 % des condamnations annulées grâce à l'ADN (Innocence Project).
- EN : Loftus and Pickrell (1995) manage to implant in some participants the memory of having been lost in a shopping mall in childhood: 6 participants out of 24 end up “remembering” it; a preregistered replication in 2023, with 123 participants, finds 35%. In the United States, a mistaken identification by a witness features in 69% of convictions overturned thanks to DNA (Innocence Project).
- Notion : Effet de désinformation (Misinformation effect)
- Exemple de la fiche (doublon interdit) : Plusieurs témoins d'un même événement en donnent des versions qui convergent après en avoir discuté entre eux, y compris sur des détails inexacts.
- Source proposée (non vérifiée) : Loftus, E. F. et Pickrell, J. E. (1995), « The formation of false memories », Psychiatric Annals 25(12), 720-725 ; réplication : Murray, G. et al. (2023), Memory.

Contre-vérification : **À CORRIGER** (6 décembre 2026). Lu : notice de la réplication à l'University College Cork
(https://research.ucc.ie/en/publications/lost-in-the-mall-again-a-preregistered-replication-and-extension--2/) : l'autrice
est **Gillian Murphy** (et non « Murray »), Murphy et al., Memory 31(6), 818-830, 2023, N = 123, 35 % « reporting a false
memory for getting lost in a mall in childhood », « compared to 25% in the original study ». Source indépendante :
Andrews et Brewin, Scientific American, 8 avril 2025
(https://scientificamerican.com/article/people-likely-arent-as-susceptible-to-false-memories-as-researchers-thought :
24 participants en 1995, dont « one quarter » ; leur réanalyse des données de 2023 ne retient que « five participants »
au lieu de 43). Le chiffre de 35 % est donc **discuté**, ce que le texte doit dire. Lien publié : Loftus, « Planting
misinformation in the human mind: A 30-year investigation of the malleability of memory », Learning & Memory 12, 2005
(lu : https://www.motionpictures.org/wp-content/uploads/2013/09/LoftusLearningMemoryMisinfo05.pdf), range l'étude du
centre commercial (« lost for an extended time in a shopping mall », Loftus et Pickrell 1995) dans trente ans de
recherche sur la désinformation. Phrase sur l'Innocence Project : le chiffre est exact (page
https://innocenceproject.org/dna-exonerations-in-the-united-states/ : « 69%: Involved eyewitness misidentification », sur
les 375 premières disculpations par l'ADN, 1989-2020), mais une erreur d'identification n'est pas forcément due à une
information reçue après coup : le lien avec l'effet de désinformation n'est pas établi par la source. Je la retire.
Pas de doublon avec l'exemple (témoins qui convergent) ni un atelier.

Texte corrigé, à coller tel quel :

```
FR : Loftus et Pickrell (1995) parviennent à implanter chez certains participants le souvenir de s'être perdus dans un centre commercial pendant l'enfance, par un récit attribué à un proche : 6 participants sur 24 finissent par s'en « souvenir », au moins en partie. Une réplication préenregistrée de 2023, sur 123 participants, en compte 35 %, un chiffre contesté par une réanalyse des mêmes données, qui ne retient que cinq faux souvenirs.
EN : Loftus and Pickrell (1995) manage to implant in some participants the memory of having been lost in a shopping mall in childhood, through a story attributed to a relative: 6 participants out of 24 end up “remembering” it, at least in part. A preregistered replication in 2023, with 123 participants, counts 35%, a figure disputed by a reanalysis of the same data, which accepts only five false memories.
```

Source à afficher : FR : Loftus et Pickrell, « The formation of false memories », Psychiatric Annals, 1995 ; Murphy et al., Memory, 2023 ; Andrews et Brewin, Scientific American, 2025 / EN : Loftus and Pickrell, “The formation of false memories”, Psychiatric Annals, 1995; Murphy et al., Memory, 2023; Andrews and Brewin, Scientific American, 2025

## biais:negativite (celebre)

- FR : Robertson et al. (2023), sur environ 105 000 variantes de titres testées par le site Upworthy : pour un titre de longueur moyenne, chaque mot négatif supplémentaire augmente le taux de clic d'environ 2,3 % (en valeur relative). Les mots positifs ont l'effet inverse.
- EN : Robertson et al. (2023), on about 105,000 headline variants tested by the Upworthy website: for a headline of average length, each additional negative word raises the click rate by about 2.3% (in relative terms). Positive words have the opposite effect.
- Notion : Biais de négativité (Negativity bias)
- Exemple de la fiche (doublon interdit) : Un seul commentaire désobligeant dans une évaluation peut éclipser dix commentaires élogieux.
- Source proposée (non vérifiée) : Robertson, C. E., Pröllochs, N. et al. (2023), « Negativity drives online news consumption », Nature Human Behaviour 7, 812-822.

Contre-vérification : **VALIDÉ** (6 décembre 2026). Lu : résumé de l'article sur IDEAS/RePEc
(https://ideas.repec.org/a/nat/nathum/v7y2023i5d10.1038_s41562-023-01538-4.html : Robertson, Pröllochs, Schwarzenegger,
Pärnamets, Van Bavel et Feuerriegel, Nature Human Behaviour 7(5), 812-822, 2023 ; « ~105,000 different variations of
news stories from Upworthy.com » ; « For a headline of average length, each additional negative word increased the
click-through rate by 2.3% » ; les mots positifs diminuent la consommation). Source indépendante : Joshua Benton,
Nieman Lab, 20 mars 2023
(https://www.niemanlab.org/2023/03/negative-words-in-news-headlines-generate-more-clicks-but-sad-words-are-more-effective-than-angry-or-scary-ones/ :
même chiffre de 2,3 % ; chaque mot positif fait baisser le taux de clic d'environ 1,0 %). Lien publié : le titre
(« Negativity drives… ») et le cadre de l'article (biais de négativité). Pas de doublon (exemple : commentaire
désobligeant).
Source à afficher : FR : Robertson, Pröllochs et al., « Negativity drives online news consumption », Nature Human Behaviour, 2023 / EN : Robertson, Pröllochs et al., “Negativity drives online news consumption”, Nature Human Behaviour, 2023

## biais:pic-fin (celebre)

- FR : Redelmeier, Katz et Kahneman (2003) : des patients dont la coloscopie se termine par quelques minutes supplémentaires, moins inconfortables, gardent un souvenir moins pénible de l'examen, alors qu'ils ont subi plus d'inconfort au total.
- EN : Redelmeier, Katz and Kahneman (2003): patients whose colonoscopy is prolonged by a few minutes of lesser discomfort keep a less painful memory of the procedure, although they endured more discomfort in total.
- Notion : Règle du pic et de la fin (Peak-end rule)
- Exemple de la fiche (doublon interdit) : Des vacances agréables dont le dernier jour est gâché par un vol annulé peuvent laisser un souvenir globalement mauvais.
- Source proposée (non vérifiée) : Redelmeier, D. A., Katz, J. et Kahneman, D. (2003), « Memories of colonoscopy: a randomized trial », Pain 104(1-2), 187-194.

Contre-vérification : **À CORRIGER** (précision, 6 décembre 2026). Source primaire lue (PDF de l'article, Pain 104,
187-194, 2003 : https://sparq.stanford.edu/sites/g/files/sbiybj19021/files/media/file/redelmeier_et_al._2003_-_memories_of_colonoscopy.pdf ;
résumé concordant sur PubMed 12855328, vu via les résultats de recherche). 682 patients tirés au sort ; pour la moitié,
« the tip of the colonoscope was allowed to rest in the rectum for up to 3 min prior to removal » ; cela « lengthened
the duration of the procedure but resulted in final moments that were less painful » ; inconfort total remémoré 4,4
contre 4,9 sur 10 (P = 0,006) ; l'article cite le « Peak-End phenomenon » et conclut que la mémoire retient
« selected moments rather than an exact running total ». « Quelques minutes » est inexact : c'est jusqu'à trois
minutes ; l'écart obtenu est modeste, mieux vaut le dire. Lien publié : l'article lui-même. Pas de doublon (exemple :
vacances et vol annulé ; le champ `source` cite l'expérience de 1993 de la main dans l'eau froide, pas celle-ci).

Texte corrigé, à coller tel quel :

```
FR : Redelmeier, Katz et Kahneman (2003) tirent au sort 682 patients : pour la moitié, la coloscopie se prolonge jusqu'à trois minutes, l'instrument immobile, une fin moins douloureuse. Ces patients gardent un souvenir un peu moins pénible de l'examen, alors qu'il a duré plus longtemps.
EN : Redelmeier, Katz and Kahneman (2003) randomly assigned 682 patients: for half of them, the colonoscopy was extended by up to three minutes with the instrument kept still, a less painful ending. These patients kept a slightly less unpleasant memory of the procedure, even though it had lasted longer.
```

Source à afficher : FR : Redelmeier, Katz et Kahneman, « Memories of colonoscopy: a randomized trial », Pain, 2003 / EN : Redelmeier, Katz and Kahneman, “Memories of colonoscopy: a randomized trial”, Pain, 2003

## biais:cryptomnesie (celebre)

- FR : En 1976, le juge Richard Owen conclut que la chanson « My Sweet Lord » de George Harrison reprend la mélodie de « He's So Fine » des Chiffons (1963). Il estime que Harrison n'a pas copié délibérément, mais inconsciemment, un air qu'il connaissait.
- EN : In 1976, Judge Richard Owen concluded that George Harrison’s song “My Sweet Lord” reuses the melody of “He’s So Fine” by the Chiffons (1963). He found that Harrison had not copied deliberately, but unconsciously, a tune he knew.
- Notion : Cryptomnésie (Cryptomnesia)
- Exemple de la fiche (doublon interdit) : En réunion, un collaborateur propose avec enthousiasme, comme la sienne, une idée qu'une collègue avait présentée une semaine plus tôt : il a oublié d'où il la tenait.
- Source proposée (non vérifiée) : Bright Tunes Music Corp. v. Harrisongs Music, Ltd., 420 F. Supp. 177 (S.D.N.Y. 1976). Lien avec la cryptomnésie : à trouver dans une source de psychologie.

Contre-vérification : **VALIDÉ** (6 décembre 2026). Jugement (source primaire) non lisible : Justia, Leagle, Casetext et
Open Casebook refusent les accès automatisés. Vérifié via deux sources secondaires qui le citent. D'abord Brown et Murphy,
« Cryptomnesia: Delineating inadvertent plagiarism », Journal of Experimental Psychology: Learning, Memory, and Cognition
15(3), 432-442, 1989 (lu : https://warwick.ac.uk/fac/sci/psych/people/fsch/fsch/studentresources/3rdyearprojects/projects/plag2.pdf) :
« Musical cryptomnesia may account for a portion of copyright infringement cases […] One of the most famous legal suits
involved George Harrison », « Judge Owen held that Harrison's work did infringe through what the courts felt must have
been unintentional copying of what was in Harrison's subconscious memory » (citant Dannay, 1980) ; « The court
acknowledged the possibility of unintentional copyright violation, or cryptomnesia ». Ensuite EBSCO Research Starters
(https://www.ebsco.com/research-starters/law/former-beatle-george-harrison-loses-plagiarism-lawsuit) : juge Richard
Owen, décision du 1er septembre 1976 ; « He's So Fine » des Chiffons, succès de 1963 ; copie jugée involontaire, par
une mélodie entrée dans l'inconscient de Harrison. Le lien publié est donc établi, par l'article même que cite le champ
`source` de la fiche. Détail : Brown et Murphy datent l'enregistrement de 1962 ; 1963 est l'année du succès, ce qui
reste juste. Pas de doublon (exemple : idée reprise en réunion).
Source à afficher : FR : Bright Tunes Music Corp. v. Harrisongs Music, tribunal fédéral de New York, 1976 ; Brown et Murphy, « Cryptomnesia: Delineating inadvertent plagiarism », Journal of Experimental Psychology, 1989 / EN : Bright Tunes Music Corp. v. Harrisongs Music, US District Court, Southern District of New York, 1976; Brown and Murphy, “Cryptomnesia: Delineating inadvertent plagiarism”, Journal of Experimental Psychology, 1989

## biais:confirmation (celebre)

- FR : Affaire Brandon Mayfield (2004). Après les attentats de Madrid, le FBI attribue une empreinte digitale à un avocat américain. Trois experts confirment l'identification, jusqu'à ce que la police espagnole identifie le véritable auteur. Le rapport de l'inspection générale du ministère de la Justice (2006) relève que les experts devaient confirmer l'identification d'un collègue plutôt que l'examiner de façon indépendante, et que des détails ambigus ont été interprétés en faveur de cette identification. Les avertissements de la police espagnole n'ont pas suffi à la remettre en cause.
- EN : The Brandon Mayfield case (2004). After the Madrid bombings, the FBI matched a fingerprint to an American lawyer. Three experts confirmed the identification, until the Spanish police identified the real culprit. The report of the Justice Department’s Inspector General (2006) noted that the examiners had been asked to confirm a colleague’s identification rather than examine it independently, and that ambiguous details were interpreted in favour of that identification. The Spanish police’s warnings were not enough to call it into question.
- Notion : Biais de confirmation (Confirmation bias)
- Exemple de la fiche (doublon interdit) : Une personne convaincue de l'efficacité d'un remède se souvient des fois où elle a guéri après l'avoir pris, et oublie celles où rien ne s'est passé.
- Source proposée (non vérifiée) : US Department of Justice, Office of the Inspector General (2006), « A Review of the FBI's Handling of the Brandon Mayfield Case » (le rapport parle de « confirmation bias »).

Contre-vérification : **À CORRIGER** (6 décembre 2026). Source primaire lue : rapport de l'OIG du ministère américain de
la Justice, « A Review of the FBI's Handling of the Brandon Mayfield Case », mars 2006, chapitres 1, 4 et 7
(https://oig.justice.gov/sites/default/files/legacy/special/s0601/Chapter1.pdf, …/Chapter4.pdf, …/Chapter7.pdf).
Confirmé : identification par l'examinateur Green, vérifiée par John T. Massey, approuvée par le chef d'unité Wieners,
puis confirmée par l'expert désigné par le tribunal, Kenneth Moses ; « April 13 Negativo Report » de la police nationale
espagnole ; l'OIG juge que « the Laboratory's overconfidence in the skill and superiority of its examiners prevented it
from taking the April 13 Negativo Report as seriously as it should have » ; il conclut à un « circular reasoning » :
des détails de l'empreinte ont été réinterprétés « backward » à partir des empreintes de Mayfield. Le terme
« confirmation bias » figure dans la note 111, où l'OIG cite Gregoire Michaud, membre du panel international. Deux
inexactitudes : (1) le texte dit que le rapport « relève que les experts devaient confirmer l'identification d'un
collègue plutôt que l'examiner de façon indépendante » ; c'est faux. L'OIG rapporte cette critique du panel, mais dit ne
pas pouvoir conclure que la procédure de vérification a causé l'erreur (Massey a refusé d'être interrogé) ; il n'en
évoque que la possibilité ; (2) le troisième expert, Moses, n'est pas du FBI : « trois experts » ne doit pas laisser
croire que les trois venaient du FBI. Source indépendante : le rapport lui-même est la source primaire ; pour le
contexte, l'OIG (Semiannual Report to Congress, mai 2006, https://oig.justice.gov/archives/semiannual/0605/fbi.htm, vu
via les résultats de recherche) résume les mêmes conclusions. Lien publié : la note 111 du rapport (« confirmation bias »
ou « context effect »). Pas de doublon (exemple : remède) ; le `celebre2` de la fiche (renseignement sur l'Irak) est un
autre cas.

Texte corrigé, à coller tel quel :

```
FR : Affaire Brandon Mayfield (2004). Après les attentats de Madrid, le FBI attribue une empreinte digitale à un avocat américain. Deux examinateurs du FBI, puis un expert désigné par le tribunal, confirment l'identification, jusqu'à ce que la police espagnole identifie le véritable auteur. En 2006, l'inspection générale du ministère de la Justice relève que des détails ambigus de l'empreinte ont été réinterprétés à partir des empreintes du suspect, et que l'excès de confiance du laboratoire l'a empêché de prendre au sérieux le rapport négatif de la police espagnole.
EN : The Brandon Mayfield case (2004). After the Madrid bombings, the FBI matched a fingerprint to an American lawyer. Two FBI examiners, then a court-appointed expert, confirmed the identification, until the Spanish police identified the real culprit. In 2006, the Justice Department’s Inspector General found that ambiguous details of the print had been reinterpreted in the light of the suspect’s prints, and that the laboratory’s overconfidence kept it from taking the Spanish police’s negative report seriously.
```

Source à afficher : FR : Inspection générale du ministère de la Justice des États-Unis, « A Review of the FBI's Handling of the Brandon Mayfield Case », 2006 / EN : US Department of Justice, Office of the Inspector General, “A Review of the FBI’s Handling of the Brandon Mayfield Case”, 2006
