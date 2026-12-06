# Sources des cas célèbres déjà publiés (lot 1 sur 5)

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

## Bilan de la contre-vérification (6 décembre 2026)

11 cas : 3 VALIDÉ, 7 À CORRIGER, 1 REJETÉ.

- VALIDÉ : `taux-de-base` (Casscells), `regression-moyenne` (instructeurs de vol), `simpson` (Berkeley).
- À CORRIGER : `disponibilite` (11 Septembre), `conjonction` (Pologne), `survivant` (Wald), `procureur`
  (Sally Clark), `taille-echantillon` (petites écoles), `ancrage` (juges et dés), `cadrage` (cancer du poumon).
- REJETÉ (déplacé dans « Écartés ») : `erreur-du-joueur` (Monte-Carlo, 1913) : seule source, un livre de 1959.
- Doublons d'atelier à trancher par le propriétaire (signalés, non bloquants selon le précédent de
  `propositions-cas-celebres-6.md`) : `taux-de-base` (atelier Dépistage, et même problème que l'`exemple`),
  `regression-moyenne`, `procureur`, `simpson` (PROBLEMES de static/experiences.js). Le `resultat` du problème
  `monte-carlo` reprend le cas rejeté et sa source fragile.
- Cas fragile : `ancrage` (8 et 5 mois lus seulement dans une copie du texte de Kahneman).

---

## biais:disponibilite (celebre)

- FR : Après les attentats du 11 septembre 2001, de nombreux Américains ont remplacé l'avion par la voiture. Gerd Gigerenzer (2006) estime à environ 1 600 le nombre de morts supplémentaires sur les routes dans les douze mois suivants. L'explication est discutée : Su et al. (2009) observent la hausse surtout dans le Nord-Est, près des lieux des attentats, et l'attribuent au stress plutôt qu'au report de l'avion vers la voiture.
- EN : After the attacks of 11 September 2001, many Americans swapped flying for driving. Gerd Gigerenzer (2006) estimates that this caused about 1,600 additional road deaths in the following twelve months. The explanation is disputed: Su et al. (2009) find the rise mainly in the Northeast, near the attack sites, and attribute it to stress rather than to people switching from planes to cars.
- Notion : Heuristique de disponibilité (Availability heuristic)
- Exemple de la fiche (doublon interdit) : Après la médiatisation d'un accident d'avion, beaucoup surestiment le risque aérien, alors que, rapporté à la distance parcourue, le risque d'accident mortel est bien plus élevé en voiture.
- Source proposée (non vérifiée) : Gigerenzer, G. (2006), « Out of the frying pan into the fire: Behavioral reactions to terrorist attacks », Risk Analysis 26(2) ; Su, J. C. et al. (2009), « Driving under the influence (of stress) », Psychological Science 20(1). Attention : Gigerenzer parle de « dread risk » ; chercher une source qui rattache le cas à l'heuristique de disponibilité.

Contre-vérification : À CORRIGER. Source primaire lue : Gigerenzer (2006), Risk Analysis 26(2), 347-351 (texte
intégral, https://pure.mpg.de/rest/items/item_2100759_1/component/file_2100758/content) : « For the 12 months following
the attack […] the total estimated number of Americans who lost their lives on the road by trying to avoid the risk of
flying is 1,595 » (le résumé arrondit à « An estimated 1,500 ») ; « environ 1 600 » et « douze mois » exacts. Su et
al. (2009) : résumé lu (PubMed 19152541, via eutils) : ils réanalysent les données de Gigerenzer (2004), c'est-à-dire
les trois derniers mois de 2001, ne trouvent « no evidence of a significant increase » au niveau national, mais une
hausse significative dans le Nord-Est, attribuée au stress. Le texte actuel (« surtout dans le Nord-Est ») est trop
vague et ne dit pas que Su et al. portent sur trois mois. Lien publié avec la disponibilité : David G. Myers,
« Do we fear the right things? », APS Observer, décembre 2001
(https://www.psychologicalscience.org/observer/do-we-fear-the-right-things) : « availability in memory provides our
intuitive rule-of-thumb for judging risks » ; il y prédit la hausse des morts sur la route après le 11 Septembre. Son
texte Edge de 2016 (https://edge.org/response-detail/26696) rattache explicitement le chiffre de Gigerenzer à
l'« availability heuristic ». Gigerenzer, lui, parle de « dread risk » : la source à afficher doit citer Myers.
Pas de doublon : l'`exemple` parle du risque aérien en général.

Texte corrigé :

```
FR : Après les attentats du 11 septembre 2001, de nombreux Américains ont remplacé l'avion par la voiture. Gerd Gigerenzer (2006) estime à environ 1 600 le nombre de morts supplémentaires sur les routes dans les douze mois suivants. L'explication est discutée : sur les trois derniers mois de 2001, Su et al. (2009) ne trouvent de hausse significative que dans le Nord-Est, près des lieux des attentats, et l'attribuent au stress plutôt qu'au report de l'avion vers la voiture.
EN : After the attacks of 11 September 2001, many Americans swapped flying for driving. Gerd Gigerenzer (2006) estimates that this caused about 1,600 additional road deaths in the following twelve months. The explanation is disputed: looking at the last three months of 2001, Su et al. (2009) find a significant rise only in the Northeast, near the attack sites, and attribute it to stress rather than to people switching from planes to cars.
```

Source à afficher : FR : Gerd Gigerenzer, « Out of the frying pan into the fire », Risk Analysis, 2006 ; Su et al., Psychological Science, 2009 ; David G. Myers, « Do we fear the right things? », APS Observer, 2001 / EN : Gerd Gigerenzer, “Out of the frying pan into the fire”, Risk Analysis, 2006; Su et al., Psychological Science, 2009; David G. Myers, “Do we fear the right things?”, APS Observer, 2001

## biais:taux-de-base (celebre)

- FR : Casscells, Schoenberger et Graboys (1978) posent la question à 60 médecins et étudiants de la Harvard Medical School : maladie de prévalence 1/1 000, test avec 5 % de faux positifs ; quelle est la probabilité qu'un patient testé positif soit malade ? Près de la moitié répondent 95 %. Environ 18 % seulement donnent la bonne réponse, environ 2 %.
- EN : Casscells, Schoenberger and Graboys (1978) put a question to 60 doctors and students at Harvard Medical School: a disease with a prevalence of 1 in 1,000, a test with 5% false positives; what is the probability that a patient who tests positive is ill? Nearly half answer 95%. Only about 18% give the right answer, about 2%.
- Notion : Négligence du taux de base (Base rate neglect)
- Exemple de la fiche (doublon interdit) : Une maladie touche 1 personne sur 1 000. Un test la détecte toujours, mais se révèle aussi positif chez 5 % des personnes saines. Un test positif ne donne pourtant qu'environ 2 % de chances d'être malade : sur 1 000 personnes testées, environ 1 vrai positif pour 50 faux positifs.
- Source proposée (non vérifiée) : Casscells, W., Schoenberger, A. et Graboys, T. B. (1978), « Interpretation by physicians of clinical laboratory results », New England Journal of Medicine 299, 999-1001.

Contre-vérification : VALIDÉ (doublon partiel à signaler). Source primaire non lue (NEJM payant, pas de résumé sur
PubMed 692627). Vérifié via deux sources secondaires concordantes qui la citent : Manrai, Bhatia, Strymish, Kohane et
Jain, « Medicine's uncomfortable relationship with math », JAMA Internal Medicine, 2014 (PMC4955674, texte lu via
eutils) : « 11 of 60 correct responses (18%) in the Casscells study », « the most common answer was “95%,” given […]
27 of 60 (45%) », réponse juste 2 %, étude « performed at Harvard Medical School », 20 étudiants, 20 internes, 20
médecins titulaires ; Hoffrage et Gigerenzer, « How to improve the diagnostic inferences of medical experts », dans
Kurz-Milcke et Gigerenzer (dir.), Experts in Science and Society, Kluwer, 2004
(https://pure.mpg.de/rest/items/item_2101266_7/component/file_2563079/content) : « asked 60 house officers, students,
and physicians at the Harvard Medical School […] from the most frequent estimate, 95% (27 out of 60), down to 2% (11
out of 60) ». Tous les chiffres du texte concordent. Lien publié : Manrai et al. notent que les répondants
« accounted for prevalence incorrectly » (prévalence = taux de base) ; l'étude est la référence classique de la
négligence du taux de base. Doublon à signaler : l'`exemple` de la fiche pose le même problème (1/1 000, 5 %, 2 %),
et l'atelier Dépistage (`SCENARIOS_DEPISTAGE`, id `casscells`, static/experiences.js) cite déjà l'étude. Le cas
apporte seulement le résultat chez les médecins ; au propriétaire de juger si c'est trop proche.

Source à afficher : FR : Casscells, Schoenberger et Graboys, New England Journal of Medicine, 1978, cités par Manrai et al., JAMA Internal Medicine, 2014 / EN : Casscells, Schoenberger and Graboys, New England Journal of Medicine, 1978, cited by Manrai et al., JAMA Internal Medicine, 2014

## biais:conjonction (celebre)

- FR : Tversky et Kahneman (1983) soumettent deux scénarios à des experts en prévision. Une « rupture complète des relations diplomatiques entre les États-Unis et l'URSS en 1983 » est jugée moins probable qu'une « invasion de la Pologne par l'URSS, suivie d'une rupture complète des relations diplomatiques ».
- EN : Tversky and Kahneman (1983) gave two scenarios to forecasting experts. A “complete breakdown of diplomatic relations between the United States and the USSR in 1983” was judged less probable than a “Soviet invasion of Poland, followed by a complete breakdown of diplomatic relations between the United States and the USSR”.
- Notion : Erreur de conjonction (Conjunction fallacy)
- Exemple de la fiche (doublon interdit) : Linda, 31 ans, diplômée en philosophie, engagée contre les discriminations. La plupart des gens jugent « Linda est guichetière et militante féministe » plus probable que « Linda est guichetière ».
- Source proposée (non vérifiée) : Tversky, A. et Kahneman, D. (1983), « Extensional versus intuitive reasoning: The conjunction fallacy in probability judgment », Psychological Review 90(4), 293-315.

Contre-vérification : À CORRIGER. Source primaire lue (Tversky et Kahneman, 1983, p. 307-308,
https://pages.ucsd.edu/~mckenzie/TverskyKahneman1983PsychRev.pdf) : « 115 participants in the Second International
Congress on Forecasting held in Istanbul, Turkey in July 1982. Most of the subjects were professional analysts » ; un
groupe évalue « a complete suspension of diplomatic relations between the USA and the Soviet Union, sometime in
1983 », l'autre « a Russian invasion of Poland, and a complete suspension of diplomatic relations between the USA and
the Soviet Union, sometime in 1983 » ; « significantly higher for the conjunction […] The geometric means of estimates
were .47% and .14% ». Source indépendante concordante : Eliezer Yudkowsky, « Cognitive biases potentially affecting
judgment of global risks » (chapitre de Global Catastrophic Risks, Oxford University Press, 2008 ; version lue :
https://www.stat.berkeley.edu/~aldous/157/Papers/yudkowsky.pdf), mêmes énoncés et « two independent sets of
professional analysts ». Erreurs du texte actuel : les guillemets anglais citent des mots qui ne sont pas ceux de
l'article (« breakdown », « followed by ») ; l'énoncé dit « suspension » et « and » ; et chaque groupe n'a vu qu'un
énoncé (comparaison entre groupes, à préciser pour ne pas laisser croire que chaque expert s'est contredit). Le lien à
la notion est celui de l'article même. Pas de doublon (Linda dans l'`exemple` et dans PROBLEMES, pas la Pologne).

Texte corrigé :

```
FR : Tversky et Kahneman (1983) interrogent 115 participants d'un congrès international de prévision, en juillet 1982. Un groupe évalue la probabilité d'une « suspension complète des relations diplomatiques entre les États-Unis et l'Union soviétique » en 1983 ; un autre, celle d'une « invasion de la Pologne par la Russie et [d']une suspension complète des relations diplomatiques » la même année. Le second groupe donne une probabilité nettement plus élevée, alors que ce double événement ne peut pas être plus probable que la suspension seule.
EN : Tversky and Kahneman (1983) questioned 115 participants at an international forecasting congress in July 1982. One group rated the probability of “a complete suspension of diplomatic relations between the USA and the Soviet Union” in 1983; another, that of “a Russian invasion of Poland, and a complete suspension of diplomatic relations” in the same year. The second group gave a markedly higher probability, although this double event cannot be more probable than the suspension alone.
```

Source à afficher : FR : Tversky et Kahneman, « Extensional versus intuitive reasoning », Psychological Review, 1983 / EN : Tversky and Kahneman, “Extensional versus intuitive reasoning”, Psychological Review, 1983

## biais:regression-moyenne (celebre)

- FR : Daniel Kahneman raconte qu'un instructeur de l'armée de l'air israélienne lui affirma que les félicitations dégradaient les performances des élèves pilotes et que les réprimandes les amélioraient. Il s'agissait d'une régression vers la moyenne : après un vol exceptionnel, le suivant est en moyenne moins bon, quelle que soit la réaction de l'instructeur.
- EN : Daniel Kahneman tells how an Israeli Air Force instructor claimed that praise made trainee pilots perform worse and that reprimands made them perform better. It was regression to the mean: after an exceptional flight, the next one is on average worse, whatever the instructor’s reaction.
- Notion : Négligence de la régression vers la moyenne (Regression fallacy)
- Exemple de la fiche (doublon interdit) : Un sportif fait la couverture d'un magazine après une saison exceptionnelle, puis ses résultats baissent. On parle de « malédiction de la couverture », alors qu'une saison exceptionnelle est rarement suivie d'une autre.
- Source proposée (non vérifiée) : Kahneman, D., autobiographie du prix Nobel (2002, nobelprize.org) ; Thinking, Fast and Slow (2011), chapitre 17.

Contre-vérification : VALIDÉ (doublon d'atelier à signaler). Source primaire non lue (autobiographie Nobel :
nobelprize.org répond 403 ; livre non accessible). Vérifié via deux sources secondaires concordantes qui la citent :
Ed Smith, « He knew he was wrong — Daniel Kahneman interview », The Spectator, 17 décembre 2011
(https://spectator.com/?p=200643) : Kahneman enseignait aux instructeurs de vol de l'« Israeli Air Force » ; un
instructeur : « On many occasions I have praised cadets… the next time they usually do worse », « I have often
screamed into a cadet's earphone for bad execution […] he does better on his next try » ; explication : « simple
regression to the mean » ; Jeffrey A. Linder, « Moving the mean with feedback: insights from behavioural science »,
npj Primary Care Respiratory Medicine 26, 2016 (PMC4848736, texte lu via eutils), qui cite Thinking, Fast and Slow :
conférence aux pilotes israéliens, instructeur persuadé que critiquer marche, démonstration de la régression vers la
moyenne. Le texte du cas est exact (il ne date pas l'épisode, que les sources placent différemment). Lien publié : celui
de Kahneman lui-même. Doublon à signaler : le problème `instructeurs` de l'atelier (static/experiences.js,
PROBLEMES) raconte le même épisode. Pas de doublon avec l'`exemple` (malédiction de la couverture).

Source à afficher : FR : Daniel Kahneman, Système 1 / Système 2 (Thinking, Fast and Slow), 2011, cité par Ed Smith, The Spectator, 2011, et Linder, npj Primary Care Respiratory Medicine, 2016 / EN : Daniel Kahneman, Thinking, Fast and Slow, 2011, cited by Ed Smith, The Spectator, 2011, and Linder, npj Primary Care Respiratory Medicine, 2016

## biais:survivant (celebre)

- FR : Pendant la Seconde Guerre mondiale, plutôt que de blinder les zones criblées d'impacts sur les avions revenus de mission, Abraham Wald recommande de blinder celles qui n'en portent pas : les avions touchés à ces endroits ne sont pas revenus. Le même biais touche les bases de données de fonds d'investissement, d'où disparaissent les fonds fermés pour mauvaises performances (Elton, Gruber et Blake, 1996).
- EN : During the Second World War, rather than armouring the areas riddled with hits on aircraft returning from missions, Abraham Wald recommended armouring the areas with none: planes hit there did not come back. The same bias affects databases of investment funds, from which funds closed for poor performance disappear (Elton, Gruber and Blake, 1996).
- Notion : Biais du survivant (Survivorship bias)
- Exemple de la fiche (doublon interdit) : On cite des entrepreneurs ayant quitté leurs études pour réussir, sans compter les nombreuses personnes qui ont fait le même choix et échoué.
- Source proposée (non vérifiée) : Mangel, M. et Samaniego, F. J. (1984), « Abraham Wald's work on aircraft survivability », Journal of the American Statistical Association 79(386). Attention : version populaire embellie (schéma des impacts) ; vérifier ce que Wald a vraiment recommandé.

Contre-vérification : À CORRIGER. Lu : résumé de Mangel et Samaniego (1984), JASA 79(386), 259-267 (DOI
10.1080/01621459.1984.10478038, via OpenAlex) : « Abraham Wald worked on the problem of estimating the vulnerability of
aircraft, using data obtained from survivors. This work was published as a series of SRG memoranda ». Rien n'y
atteste une recommandation de blindage : les mémorandums donnent une méthode d'estimation. Source indépendante :
Bill Casselman, « The Legend of Abraham Wald », Feature Column, American Mathematical Society, juin 2016 (page
ams.org en 403 ; ouverture citée par la notice mathvoices.ams.org/featurecolumn/wp-json/wp/v2/posts/314 et par
Wikipedia) : l'histoire a « a solid germ of truth » mais « very little evidence for the best bits ». La phrase
« Wald recommande de blinder celles qui n'en portent pas » relève de la version embellie : à retirer. Fonds : résumé
d'Elton, Gruber et Blake, « Survivor bias and mutual fund performance », Review of Financial Studies 9(4), 1996 (DOI
10.1093/rfs/9.4.1097, via OpenAlex) : « funds that disappear tend to do so due to poor performance […] When a fund
merges » ; ils disparaissent surtout par fusion, pas seulement par fermeture. Lien publié : Elton et al. emploient
eux-mêmes « survivorship bias » ; pour Wald, Casselman présente le cas comme l'exemple légendaire du biais du
survivant. Pas de doublon (entrepreneurs dans l'`exemple`, rien dans les ateliers).

Texte corrigé :

```
FR : Pendant la Seconde Guerre mondiale, Abraham Wald met au point une méthode pour estimer la vulnérabilité des avions à partir des seuls impacts relevés sur ceux qui reviennent de mission : un avion touché à un endroit vital ne rentre pas, et ses impacts manquent à l'échantillon. La version populaire, où il conseille de blinder les zones sans impact, est embellie. Le même biais touche les bases de données de fonds d'investissement, d'où disparaissent, le plus souvent par fusion, les fonds aux mauvaises performances (Elton, Gruber et Blake, 1996).
EN : During the Second World War, Abraham Wald devised a method for estimating the vulnerability of aircraft from the hits found only on those returning from missions: a plane hit in a vital spot does not come back, so its hits are missing from the sample. The popular version, in which he advised armouring the areas with no hits, is embellished. The same bias affects databases of investment funds, from which poorly performing funds disappear, most often through mergers (Elton, Gruber and Blake, 1996).
```

Source à afficher : FR : Mangel et Samaniego, « Abraham Wald's work on aircraft survivability », Journal of the American Statistical Association, 1984 ; Bill Casselman, « The Legend of Abraham Wald », American Mathematical Society, 2016 ; Elton, Gruber et Blake, Review of Financial Studies, 1996 / EN : Mangel and Samaniego, “Abraham Wald’s work on aircraft survivability”, Journal of the American Statistical Association, 1984; Bill Casselman, “The Legend of Abraham Wald”, American Mathematical Society, 2016; Elton, Gruber and Blake, Review of Financial Studies, 1996

Réserve : la phrase « un avion touché à un endroit vital ne rentre pas » résume le principe de la méthode, que le
résumé de Mangel et Samaniego ne formule pas mot pour mot ; si le propriétaire veut une certitude, la retirer et ne
garder que « à partir des seuls impacts relevés sur ceux qui reviennent ».

## biais:procureur (celebre)

- FR : Affaire Sally Clark (Royaume-Uni, 1999). Elle est condamnée pour la mort de ses deux bébés, notamment sur la foi d'un expert qui évalue à 1 sur 73 millions la probabilité de deux morts subites du nourrisson dans une même famille. Ce chiffre suppose à tort deux décès indépendants, et il est présenté comme s'il s'agissait de la probabilité de son innocence. La Royal Statistical Society proteste publiquement ; elle est libérée en appel en 2003.
- EN : The Sally Clark case (United Kingdom, 1999). She was convicted of the deaths of her two babies, notably on the word of an expert who put the probability of two cot deaths in the same family at 1 in 73 million. That figure wrongly assumes that the two deaths are independent, and it was presented as if it were the probability of her innocence. The Royal Statistical Society protested publicly; she was freed on appeal in 2003.
- Notion : Sophisme du procureur (Prosecutor’s fallacy)
- Exemple de la fiche (doublon interdit) : « Ce profil génétique n'apparaît qu'une fois sur un million. Il n'y a donc qu'une chance sur un million que l'accusé soit innocent. » Dans un pays de 60 millions d'habitants, environ 60 personnes ont pourtant ce profil.
- Source proposée (non vérifiée) : R v Clark [2003] EWCA Crim 1020 ; Royal Statistical Society, communiqué d'octobre 2001 sur l'affaire.

Contre-vérification : À CORRIGER (doublon d'atelier à signaler). Arrêt et communiqué de la RSS non lus (lettre RSS
de 2002 en PDF illisible : polices sans texte). Vérifié via deux sources secondaires sérieuses : Neven Sesardic,
« Sudden infant death or murder? A royal confusion about probabilities », British Journal for the Philosophy of
Science 58, 2007 (texte lu : https://www.stat.berkeley.edu/users/aldous/157/Papers/SIDS.pdf) : Meadow donne « 1 in
73 million (8,543 × 8,543) » ; condamnation « in 1999 » ; RSS (2001) : le calcul « would only be valid if SIDS cases
arose independently within families, an assumption that would need to be justified empirically » ; lettre du président
de la RSS au Lord Chancellor du 23 janvier 2002 ; « Her first appeal in 2000 was unsuccessful but on the second appeal
in 2003 she was acquitted, principally because […] previously undisclosed microbiological information » ; Helen Joyce,
« Beyond reasonable doubt », Plus Magazine (université de Cambridge), septembre 2002
(https://plus.maths.org/content/beyond-reasonable-doubt) : indépendance contestée, chiffre « widely headlined in the
national press », sophisme du procureur défini comme « the incorrect belief that the chance of a rare event happening
is the same as the chance that the defendant is innocent ». La lettre de la RSS (citée par la recherche web et par
Wikipedia) dit : « Some press reports at the time stated that this was the chance that the deaths of Sally Clark's two
children were accidental […] known as the Prosecutor's Fallacy ». Corrections : (1) ce sont surtout des comptes rendus
de presse qui ont présenté le chiffre comme la probabilité de l'innocence ; « il est présenté » sans agent laisse croire
que l'expert ou l'accusation l'a dit ; (2) l'appel de 2003 a abouti surtout grâce à des analyses médicales non
communiquées au procès, pas aux statistiques ; (3) Sesardic conteste l'ampleur de l'erreur d'indépendance : dire
« sans justification » plutôt que « à tort » reste exact pour les deux camps. Lien publié : la RSS et Joyce rattachent
le cas au sophisme du procureur. Doublon à signaler : problème `sally-clark` de l'atelier (static/experiences.js,
PROBLEMES), même affaire et mêmes chiffres. Pas de doublon avec l'`exemple` (profil génétique).

Texte corrigé :

```
FR : Affaire Sally Clark (Royaume-Uni, 1999). Elle est condamnée pour la mort de ses deux bébés, notamment sur la foi d'un expert qui évalue à 1 sur 73 millions la probabilité de deux morts subites du nourrisson dans une même famille. Ce chiffre suppose, sans justification, deux décès indépendants, et une partie de la presse le présente comme la probabilité de son innocence. La Royal Statistical Society proteste publiquement. Elle est libérée en appel en 2003, surtout en raison d'analyses médicales qui n'avaient pas été communiquées au procès.
EN : The Sally Clark case (United Kingdom, 1999). She was convicted of the deaths of her two babies, notably on the word of an expert who put the probability of two cot deaths in the same family at 1 in 73 million. That figure assumes, without justification, that the two deaths are independent, and some of the press presented it as the probability of her innocence. The Royal Statistical Society protested publicly. She was freed on appeal in 2003, mainly because of medical test results that had not been disclosed at her trial.
```

Source à afficher : FR : Royal Statistical Society, communiqué de 2001 et lettre au Lord Chancellor, 2002, cités par Neven Sesardic, British Journal for the Philosophy of Science, 2007 ; Helen Joyce, « Beyond reasonable doubt », Plus Magazine, 2002 / EN : Royal Statistical Society, 2001 statement and letter to the Lord Chancellor, 2002, cited by Neven Sesardic, British Journal for the Philosophy of Science, 2007; Helen Joyce, “Beyond reasonable doubt”, Plus Magazine, 2002

## biais:simpson (celebre)

- FR : Université de Berkeley, 1973 : 44 % des candidats masculins aux études supérieures sont admis, contre 35 % des candidates. Bickel, Hammel et O'Connell (1975) montrent que, département par département, les femmes ne sont pas désavantagées : elles postulaient davantage aux départements les plus sélectifs.
- EN : University of California, Berkeley, 1973: 44% of male applicants to graduate programmes are admitted, against 35% of female applicants. Bickel, Hammel and O’Connell (1975) show that, department by department, women are not disadvantaged: they applied more to the most selective departments.
- Notion : Paradoxe de Simpson (Simpson’s paradox)
- Exemple de la fiche (doublon interdit) : Un traitement peut être meilleur chez les patients légers et chez les patients graves, tout en paraissant moins bon au total, s'il est surtout administré aux patients graves.
- Source proposée (non vérifiée) : Bickel, P. J., Hammel, E. A. et O'Connell, J. W. (1975), « Sex bias in graduate admissions: Data from Berkeley », Science 187(4175), 398-404.

Contre-vérification : VALIDÉ (doublon d'atelier à signaler). Source primaire : résumé lu (DOI
10.1126/science.187.4175.398, via OpenAlex) : « aggregate data on graduate admissions to the University of California,
Berkeley, for fall 1973 shows a clear but misleading pattern of bias against female applicants […] correcting for the
tendency of women to apply to graduate departments that are more difficult for applicants of either sex to enter,
there is a small but statistically significant bias in favor of women ». Texte intégral non lu (copies en 403 ou
404). Chiffres de 44 % et 35 % : Manon Bischoff, « How a statistical paradox can make research findings fall apart »,
Scientific American, 31 mars 2026
(https://www.scientificamerican.com/article/how-a-statistical-paradox-can-make-research-findings-fall-apart/) :
« 44 percent » des hommes, « 35 percent » des femmes, et même explication ; Brookings et Wikipedia donnent les mêmes
taux. Le texte du cas est exact. Lien publié : Scientific American présente le cas comme un paradoxe de Simpson ; c'en
est l'exemple classique. Doublon à signaler : problème `berkeley` de l'atelier (static/experiences.js, PROBLEMES),
mêmes chiffres et même conclusion. Pas de doublon avec l'`exemple` (traitement médical).

Source à afficher : FR : Bickel, Hammel et O'Connell, « Sex bias in graduate admissions: Data from Berkeley », Science, 1975 / EN : Bickel, Hammel and O’Connell, “Sex bias in graduate admissions: Data from Berkeley”, Science, 1975

## biais:taille-echantillon (celebre)

- FR : Dans les années 2000, la fondation Gates a consacré plus d'un milliard de dollars à la création de petits lycées, en partie parce que les petites écoles figuraient en nombre parmi les plus performantes. Le statisticien Howard Wainer a souligné qu'elles figuraient aussi en nombre parmi les moins performantes : avec peu d'élèves, les moyennes varient davantage. En 2008, la fondation a qualifié les résultats de décevants.
- EN : In the 2000s, the Gates Foundation devoted more than a billion dollars to creating small high schools, partly because small schools were over-represented among the best performers. The statistician Howard Wainer pointed out that they were also over-represented among the worst: with few pupils, averages vary more. In 2008, the foundation described the results as disappointing.
- Notion : Négligence de la taille de l'échantillon (Insensitivity to sample size)
- Exemple de la fiche (doublon interdit) : Aux États-Unis, les comtés où le cancer du rein est le plus rare sont surtout ruraux et peu peuplés. Ceux où il est le plus fréquent aussi : avec peu d'habitants, les taux varient fortement d'un comté à l'autre.
- Source proposée (non vérifiée) : Wainer, H. et Zwerling, H. L. (2006), « Evidence that smaller schools do not improve student achievement », Phi Delta Kappan 88(4) ; Kahneman (2011), Thinking, Fast and Slow, chapitre 10.

Contre-vérification : À CORRIGER. Wainer et Zwerling (2006) et Wainer, « The most dangerous equation » (American
Scientist, 2007) non lus (copie PDF illisible, site en 503). Vérifié via deux sources secondaires : Keith Humphreys
(Stanford), « Why the best performing schools are small schools, just like the worst performing ones », Washington
Monthly, 20 juin 2013
(https://washingtonmonthly.com/2013/06/20/why-the-best-performing-schools-are-small-schools-just-like-the-worst-performing-ones/) :
petites écoles « over-represented at the very top of the list » et « also over-represented at the very bottom » ;
« As Wainer and Zwerling point out, The Gates Foundation... invested in small schools after looking only at the top of
achievement lists » ; Caroline Preston, Chronicle of Philanthropy, 15 avril 2012
(https://www.philanthropy.com/news/champions-of-small-schools-struggle-in-the-wake-of-gates-foundations-pullout/) :
« In a 2008 speech, Bill Gates described the results of its work as "disappointing" », et la fondation cesse de
financer la création de petites écoles. Montant : Education Week (2005) parle d'environ 1 milliard de dollars engagés
depuis 2000, Kahneman de 1,7 milliard, la Hoover Institution de plus de 2 milliards : « plus d'un milliard » est sûr.
Correction : c'est Bill Gates, dans un discours, qui qualifie les résultats de décevants, pas « la fondation ».
Nuance non intégrée faute de lecture : des évaluations ultérieures (petites écoles de New York) défendent un effet sur
le taux de diplômés (tribune Education Week, 2016, vue dans la recherche) ; le texte n'affirme pas l'échec, il rapporte
le jugement de Gates. Lien publié : Humphreys et Wainer rattachent le cas à l'effet de la taille de l'échantillon. Pas
de doublon : l'`exemple` et le problème `comtes` portent sur le cancer du rein, pas sur les écoles.

Texte corrigé :

```
FR : Dans les années 2000, la fondation Gates a consacré plus d'un milliard de dollars à la création de petits lycées, en partie parce que les petites écoles figuraient en nombre parmi les plus performantes. Le statisticien Howard Wainer a souligné qu'elles figuraient aussi en nombre parmi les moins performantes : avec peu d'élèves, les moyennes varient davantage. En 2008, Bill Gates a qualifié les résultats de décevants.
EN : In the 2000s, the Gates Foundation devoted more than a billion dollars to creating small high schools, partly because small schools were over-represented among the best performers. The statistician Howard Wainer pointed out that they were also over-represented among the worst: with few pupils, averages vary more. In 2008, Bill Gates described the results as disappointing.
```

Source à afficher : FR : Wainer et Zwerling, Phi Delta Kappan, 2006, cités par Keith Humphreys, Washington Monthly, 2013 ; Caroline Preston, The Chronicle of Philanthropy, 2012 / EN : Wainer and Zwerling, Phi Delta Kappan, 2006, cited by Keith Humphreys, Washington Monthly, 2013; Caroline Preston, The Chronicle of Philanthropy, 2012

## biais:ancrage (celebre)

- FR : Englich, Mussweiler et Strack (2006) : des juges allemands expérimentés lisent le dossier d'une voleuse à l'étalage, puis lancent des dés truqués qui donnent 3 ou 9. Selon le compte rendu de Daniel Kahneman (2011), ceux qui ont obtenu 9 proposent en moyenne 8 mois de prison, ceux qui ont obtenu 3 en proposent 5.
- EN : Englich, Mussweiler and Strack (2006): experienced German judges read the file of a shoplifter, then roll loaded dice that land on 3 or 9. According to Daniel Kahneman’s account (2011), those who rolled 9 propose 8 months in prison on average, those who rolled 3 propose 5.
- Notion : Effet d'ancrage (Anchoring effect)
- Exemple de la fiche (doublon interdit) : Lors d'une négociation salariale, le premier chiffre annoncé, par l'une ou l'autre partie, oriente fortement le montant final.
- Source proposée (non vérifiée) : Englich, B., Mussweiler, T. et Strack, F. (2006), « Playing dice with criminal sentences », Personality and Social Psychology Bulletin 32(2), 188-200 ; Kahneman (2011), chapitre 11.

Contre-vérification : À CORRIGER (fragile). Source primaire : résumé lu (PubMed 16382081, via eutils) : « the
sentencing decisions of experienced legal professionals are influenced by irrelevant sentencing demands even if […]
they randomly determined this demand themselves by throwing dice (Study 3). Expertise and experience did not reduce
this effect. » Texte intégral non lu (copie de l'université de Cologne illisible). Les détails (dés truqués donnant 3
ou 9, juges allemands de plus de quinze ans d'expérience, vol à l'étalage, 8 mois contre 5) ne sont lus que dans
l'extrait de Thinking, Fast and Slow reproduit par Goodreads
(https://www.goodreads.com/quotes/1271564-the-power-of-random-anchors-has-been-demonstrated-in-some) : ce n'est pas
une source secondaire sérieuse, mais une copie du texte de Kahneman, ce que le cas cite. Aucune seconde source
sérieuse trouvée pour 8 et 5 mois (The Decision Lab parle à tort d'années). Correction : attribuer tout le récit
détaillé à Kahneman, et à l'article seulement ce que dit son résumé, pour ne pas présenter comme lus dans l'article
des détails qui ne le sont pas. Si le propriétaire exige deux sources pour les mois, REJETER ou retirer les chiffres.
Lien publié : le titre et le résumé de l'article (« irrelevant anchors »). Pas de doublon : l'`exemple` parle de
négociation salariale, et le problème d'ancrage de l'atelier (multiplication, Tversky et Kahneman 1974) est différent.

Texte corrigé :

```
FR : Englich, Mussweiler et Strack (2006) montrent que des magistrats expérimentés se laissent influencer par une peine requise tirée aux dés. Daniel Kahneman (2011) raconte l'expérience : des juges allemands lisent le dossier d'une voleuse à l'étalage, puis lancent des dés truqués qui donnent 3 ou 9. Ceux qui ont obtenu 9 proposent en moyenne 8 mois de prison, ceux qui ont obtenu 3 en proposent 5.
EN : Englich, Mussweiler and Strack (2006) show that experienced legal professionals are swayed by a sentencing demand determined by a roll of the dice. Daniel Kahneman (2011) describes the experiment: German judges read the file of a shoplifter, then roll loaded dice that land on 3 or 9. Those who rolled 9 propose 8 months in prison on average, those who rolled 3 propose 5.
```

Source à afficher : FR : Englich, Mussweiler et Strack, « Playing dice with criminal sentences », Personality and Social Psychology Bulletin, 2006 ; Daniel Kahneman, Système 1 / Système 2 (Thinking, Fast and Slow), 2011 / EN : Englich, Mussweiler and Strack, “Playing dice with criminal sentences”, Personality and Social Psychology Bulletin, 2006; Daniel Kahneman, Thinking, Fast and Slow, 2011

## biais:cadrage (celebre)

- FR : McNeil, Pauker, Sox et Tversky (1982) : pour un cancer du poumon, le choix entre chirurgie et radiothérapie change selon que les résultats sont présentés en taux de survie ou en taux de mortalité. L'effet s'observe chez les patients, mais aussi chez les médecins.
- EN : McNeil, Pauker, Sox and Tversky (1982): for lung cancer, the choice between surgery and radiotherapy changes depending on whether outcomes are presented as survival rates or mortality rates. The effect shows up in patients, but also in doctors.
- Notion : Effet de cadrage (Framing effect)
- Exemple de la fiche (doublon interdit) : Un yaourt « à 95 % sans matière grasse » paraît plus sain qu'un yaourt « contenant 5 % de matière grasse ».
- Source proposée (non vérifiée) : McNeil, B. J., Pauker, S. G., Sox, H. C. et Tversky, A. (1982), « On the elicitation of preferences for alternative therapies », New England Journal of Medicine 306, 1259-1262.

Contre-vérification : À CORRIGER (précision mineure). Source primaire : résumé lu (PubMed 7070445, via eutils) :
données de chirurgie et de radiothérapie pour un cancer du poumon présentées « to 238 ambulatory patients with
different chronic medical conditions and to 491 graduate students and 424 physicians », invités « to imagine that
they had lung cancer » ; « In all three populations, the attractiveness of surgery […] was substantially greater
[…] when the problem was framed in terms of the probability of living rather than in terms of the probability of
dying ». Le texte actuel laisse croire que les patients avaient un cancer du poumon : ce n'était pas le cas, et il
omet les étudiants. Lien publié : l'article lui-même parle de « framed » ; c'est l'exemple médical classique de l'effet
de cadrage. Pas de doublon : l'`exemple` parle d'un yaourt, et le problème de cadrage de l'atelier (Tversky et
Kahneman, 1981, épidémie) est différent.

Texte corrigé :

```
FR : McNeil, Pauker, Sox et Tversky (1982) demandent à des patients atteints d'autres maladies, à des étudiants et à des médecins d'imaginer qu'ils ont un cancer du poumon et de choisir entre chirurgie et radiothérapie. La chirurgie est nettement plus souvent choisie quand les résultats sont présentés en probabilité de survie plutôt qu'en probabilité de décès. L'effet s'observe dans les trois groupes, médecins compris.
EN : McNeil, Pauker, Sox and Tversky (1982) asked patients with other illnesses, students and doctors to imagine that they had lung cancer and to choose between surgery and radiotherapy. Surgery was chosen markedly more often when outcomes were presented as the probability of surviving rather than of dying. The effect appeared in all three groups, doctors included.
```

Source à afficher : FR : McNeil, Pauker, Sox et Tversky, « On the elicitation of preferences for alternative therapies », New England Journal of Medicine, 1982 / EN : McNeil, Pauker, Sox and Tversky, “On the elicitation of preferences for alternative therapies”, New England Journal of Medicine, 1982

---

## Écartés

## biais:erreur-du-joueur (celebre)

- FR : Casino de Monte-Carlo, 18 août 1913 : le noir sort 26 fois de suite à la roulette. Des joueurs perdent des sommes considérables en misant sur le rouge, persuadés qu'il « doit » sortir.
- EN : Monte Carlo Casino, 18 August 1913: black comes up 26 times in a row at roulette. Gamblers lose considerable sums betting on red, persuaded that it “has to” come up.
- Notion : Erreur du joueur (Gambler’s fallacy)
- Exemple de la fiche (doublon interdit) : Après cinq « pile » consécutifs, beaucoup pensent que « face » est désormais plus probable. La probabilité reste 1/2.
- Source proposée (non vérifiée) : Darrell Huff, How to Take a Chance (1959) ? Source primaire (presse de 1913) à trouver ; le nombre de 26 et la date du 18 août 1913 sont à confirmer.

Contre-vérification : REJETÉ. Aucune source de 1913 trouvée ; toute la chaîne remonte à un livre de vulgarisation
paru 46 ans plus tard, Huff et Geis, How to Take a Chance (Norton, 1959, p. 28-29), non lu (archive.org en prêt
restreint, inaccessible). Lu : The Fallacy Files, « Gambler's Fallacy » (https://www.fallacyfiles.org/gamblers.html),
qui cite Huff : « On August 18, 1913, at the casino in Monte Carlo, black came up a record twenty-six times in
succession », ruée sur le rouge à partir du quinzième noir, « millions of francs » pour le casino ; Alexander M. Owen,
« The Monte Carlo fallacy », Medical Journal of Australia 195(7), 2011
(https://www.mja.com.au/journal/2011/195/7/monte-carlo-fallacy), texte de réflexion « not externally peer reviewed »,
sans référence pour l'épisode, qui donne 1913 et 26 noirs mais pas la date. Wikipedia et des sites de vulgarisation
répètent la même version. Il n'y a donc pas deux sources secondaires sérieuses et indépendantes : toutes recopient
Huff, sans source d'époque. De plus, le cas est un doublon presque mot pour mot du `resultat` du problème
`monte-carlo` (static/experiences.js, PROBLEMES : « Le 18 août 1913 […] 26 fois de suite sur le noir […] persuadés
qu'il « devait » sortir »). À signaler au propriétaire : ce `resultat` d'atelier repose sur la même source fragile.
