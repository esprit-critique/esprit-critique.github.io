# Grand test : sources jamais ouvertes (lot 6 sur 6, cartes de sensibilisation)

**Bilan de la contre-vérification (7 décembre 2026)** : 20 éléments ; 6 VALIDÉS, 14 À CORRIGER, 0 REJETÉ.
Validés : ca-espacement, ca-foule, ca-taux-base, ca-risque-relatif, ca-stanford, ca-replication-utile.
À corriger : ca-faux-souvenir-liste, ca-desinformation, ca-test-relecture, ca-angle-mort, ca-certitude-temoin, ca-series,
ca-regression, ca-petits-echantillons, ca-mozart, ca-sondages-loin, ca-experts-prevision, ca-planification,
ca-noter-previsions, ca-retrospectif. Les plus fragiles : ca-noter-previsions (texte entièrement réécrit sur une autre
source ; à rejeter si la réécriture ne convient pas), ca-sondages-loin (idem), ca-mozart (biais de publication lu
seulement dans des sources secondaires), ca-experts-prevision (livre non lu, sens du texte inversé).

Rédigé le 7 décembre 2026. Ces éléments sont **en ligne** dans le Grand test (relecture déclarée le 1er novembre 2026),
mais leur source n’a pas été ouverte à la rédaction (`sourceOuverte: false` dans `static/grand-test-donnees.js`).
La source s’affiche telle quelle après la réponse (« Source : … ») ; certaines disent encore « à vérifier ».

À vérifier pour chaque élément :
1. Le texte de la carte (chiffres, années, formulations) et sa « limite »,
   sur la source primaire si possible, sinon sur deux sources secondaires sérieuses et concordantes.
2. La source à afficher : courte (auteurs, titre si utile, revue ou institution, année), exacte, sans « à vérifier ».

Verdicts : VALIDÉ (donner seulement la source à afficher), À CORRIGER (donner les champs corrigés, en français ET en
anglais britannique, dans un bloc à coller), REJETÉ (l’élément sera masqué : valeur de vérité fausse ou discutée,
fait clé introuvable). Le champ diffusion n’est pas affiché : l’ignorer.

---

## ca-faux-souvenir-liste

- Texte : Après avoir lu une liste de mots associés au sommeil, beaucoup de gens « se souviennent » du mot « sommeil », absent de la liste.
- Statut : établi
- Limite : Taux exact à vérifier ; listes anglaises.
- Date : 1995
- Source actuelle : Roediger et McDermott (1995)

Contre-vérification : À CORRIGER. Source primaire lue (texte intégral) : https://personality-project.org/revelle/syllabi/classreadings/rm95/rm95.html (Roediger et McDermott, 1995, JEP: LMC, 21(4), 803–814). Résumé : « the nonpresented associates were recalled 40% of the time » (exp. 1) ; « a false recall rate of 55% » (exp. 2) ; « sleep » figure parmi les six mots critiques de l'exp. 1. Source indépendante : https://en.wikipedia.org/wiki/Deese%E2%80%93Roediger%E2%80%93McDermott_paradigm (40 %, même référence). Correction : les listes n'étaient pas lues par les participants mais entendues (« read aloud by the first author », puis magnétophone) ; la limite « à vérifier » est remplacée par les taux vérifiés.
Source à afficher : FR : Roediger et McDermott (1995), Journal of Experimental Psychology: Learning, Memory, and Cognition, 21(4), 803–814 / EN : Roediger and McDermott (1995), Journal of Experimental Psychology: Learning, Memory, and Cognition, 21(4), 803–814

```
texte FR : Après avoir entendu une liste de mots associés au sommeil, beaucoup de gens « se souviennent » du mot « sommeil », absent de la liste.
texte EN : After hearing a list of words linked to sleep, many people "remember" the word "sleep", which was not on the list.
limite FR : Mot absent rappelé dans 40 % puis 55 % des cas selon l'expérience ; étudiants américains, listes en anglais.
limite EN : The missing word was recalled 40% and then 55% of the time, depending on the experiment; American students, English word lists.
```

## ca-desinformation

- Texte : Une question posée après un événement peut modifier le souvenir qu'on en’a, par exemple la vitesse estimée d'une voiture selon le verbe employé.
- Statut : établi
- Limite : À vérifier sur l'article ; effet discuté pour les détails centraux.
- Date : 1974
- Source actuelle : Loftus et Palmer (1974)

Contre-vérification : À CORRIGER (limite seulement). Source primaire : PDF scanné non lisible (https://www.gwern.net/doc/psychology/cognitive-bias/1974-loftus.pdf, métadonnées seules) ; référence confirmée par Crossref (https://api.crossref.org/works/10.1016/S0022-5371(74)80011-3 : Journal of Verbal Learning and Verbal Behavior, 13(5), 585–589). Fait vérifié via deux sources secondaires concordantes qui citent Loftus et Palmer (1974) : OpenStax Psychology 2e, 8.3 (https://openstax.org/books/psychology-2e/pages/8-3-problems-with-memory : « smashed » donne des vitesses plus élevées que « contacted », verre brisé une semaine plus tard) et https://en.wikipedia.org/wiki/Elizabeth_Loftus (45 étudiants, 34 mph pour « hit », 41 mph pour « smashed »). La limite « à vérifier » et l'affirmation sur les détails centraux (non sourcée) sont remplacées par une vraie limite de portée.
Source à afficher : FR : Loftus et Palmer (1974), Journal of Verbal Learning and Verbal Behavior, 13(5), 585–589 / EN : Loftus and Palmer (1974), Journal of Verbal Learning and Verbal Behavior, 13(5), 585–589

```
limite FR : Étudiants américains face à des films d'accident, en laboratoire : loin des conditions d'un vrai témoignage.
limite EN : American students watching films of car crashes in a laboratory, far from the conditions of real eyewitness testimony.
```

## ca-test-relecture

- Texte : S'interroger sur ce qu'on’a appris aide plus à retenir que le relire. C'est l'un des résultats les plus solides de la psychologie de l'apprentissage.
- Statut : établi
- Limite : À vérifier sur les sources.
- Date : 2006
- Source actuelle : Roediger et Karpicke (2006) ; Dunlosky et al. (2013)

Contre-vérification : À CORRIGER (limite seulement). Source primaire lue (texte intégral) : https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf, résumé : « When the final test was given after 5 min, repeated studying improved recall relative to repeated testing. However, on the delayed tests, prior testing produced substantially greater retention than studying » ; référence par Crossref (Psychological Science, 17(3), 249–255). Source indépendante : communiqué de l'APS sur Dunlosky et al. (2013) (https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html : l'auto-interrogation et l'espacement reçoivent « the highest overall utility rating », la relecture une note faible) ; Crossref : PSPI, 14(1), 4–58. Le texte est juste pour la rétention à long terme ; la limite doit dire qu'à très court terme la relecture l'emportait.
Source à afficher : FR : Roediger et Karpicke (2006), Psychological Science, 17(3) ; Dunlosky et al. (2013), Psychological Science in the Public Interest, 14(1) / EN : Roediger and Karpicke (2006), Psychological Science, 17(3); Dunlosky et al. (2013), Psychological Science in the Public Interest, 14(1)

```
limite FR : Testé cinq minutes après, relire donnait de meilleurs résultats ; l'avantage de s'interroger apparaît après deux jours ou une semaine.
limite EN : When tested five minutes later, rereading did better; the advantage of testing yourself appeared after two days or a week.
```

## ca-espacement

- Texte : Espacer les révisions dans le temps aide à retenir plus longtemps que tout réviser d'un coup.
- Statut : établi
- Limite : Intervalle idéal variable selon le délai visé.
- Date : 2006
- Source actuelle : Cepeda et al. (2006), Psychological Bulletin

Contre-vérification : VALIDÉ. Résumé de l'article lu sur la page du premier auteur (https://www.yorku.ca/ncepeda/publications/CPVWR2006.html) : comparaison « consecutive massed presentations vs. spaced learning episodes » ; « the ISI producing maximal retention increased as retention interval increased » (confirme la limite). Référence par Crossref : Psychological Bulletin, 132(3), 354–380. Sources indépendantes : Pashler, Rohrer et Cepeda (2006), APS Observer, 19(3) (https://www.yorku.ca/ncepeda/publications/PRC2006.pdf : espacer améliore la mémoire, meilleur résultat quand l'écart vaut 10 à 20 % du délai) et communiqué de l'APS sur Dunlosky et al. (2013) (https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html : l'espacement reçoit la meilleure note).
Source à afficher : FR : Cepeda et al. (2006), Psychological Bulletin, 132(3), 354–380 / EN : Cepeda et al. (2006), Psychological Bulletin, 132(3), 354–380

## ca-angle-mort

- Texte : La plupart des gens se jugent moins influencés par les biais de jugement que les autres. C'est l'angle mort des biais.
- Statut : établi
- Limite : Pourcentages à vérifier.
- Date : 2015
- Source actuelle : Pronin, Lin et Ross (2002) ; Scopelliti et al. (2015)

Contre-vérification : À CORRIGER (limite seulement). Résumé de Scopelliti et al. (2015) lu (https://econpapers.repec.org/RePEc:inm:ormnsc:v:61:y:2015:i:10:p:2468-2486, Management Science, 61(10), 2468–2486) : « People exhibit a bias blind spot: they are less likely to detect bias in themselves than in others ». Source indépendante : communiqué de Carnegie Mellon (https://www.cmu.edu/news/stories/archives/2015/june/bias-blind-spot.html : « only one adult out of 661 said that he/she is more biased than the average person », degré variable selon les participants) et https://en.wikipedia.org/wiki/Bias_blind_spot (Pronin, Lin et Ross, 2002, PSPB, 28(3), 369–381). La limite « Pourcentages à vérifier » est remplacée.
Source à afficher : FR : Pronin, Lin et Ross (2002), Personality and Social Psychology Bulletin, 28(3) ; Scopelliti et al. (2015), Management Science, 61(10) / EN : Pronin, Lin and Ross (2002), Personality and Social Psychology Bulletin, 28(3); Scopelliti et al. (2015), Management Science, 61(10)

```
limite FR : L'écart varie d'une personne à l'autre ; aucun pourcentage n'est donné ici.
limite EN : The size of the gap varies from person to person; no percentage is given here.
```

## ca-certitude-temoin

- Texte : La certitude d'une personne ne garantit pas qu'elle a raison. Elle est un indice, d'autant plus faible qu'elle a grandi avec le temps.
- Statut : établi
- Limite : À vérifier sur la source.
- Date : 2017
- Source actuelle : Wixted et Wells (2017), Psychological Science in the Public Interest

Contre-vérification : À CORRIGER. Source primaire (texte intégral sur Sage) non ouverte ; référence confirmée par Crossref (PSPI, 18(1), 10–65). Fait vérifié via deux sources secondaires sérieuses qui citent Wixted et Wells (2017) : APS Observer (https://www.psychologicalscience.org/observer/eyewitness-confidence-can-predict-accuracy-of-identifications-researchers-find : « Confidence is only informative at the time that eyewitnesses first make their identification » ; « serious confidence inflation » plus tard ; dans de bonnes conditions, « a high-confidence identification implies a high-accuracy identification ») et ScienceDaily (https://www.sciencedaily.com/releases/2017/04/170411135850.htm, mêmes passages). Correction : l'article porte sur les témoins oculaires qui reconnaissent un suspect, pas sur « une personne » en général ; et sa thèse est que la certitude initiale est un bon indice, la certitude venue plus tard n'en est presque plus un. Le texte est recentré, la limite réécrite.
Source à afficher : FR : Wixted et Wells (2017), Psychological Science in the Public Interest, 18(1), 10–65 / EN : Wixted and Wells (2017), Psychological Science in the Public Interest, 18(1), 10–65

```
texte FR : La certitude d'un témoin qui reconnaît un suspect ne garantit pas qu'il a raison. Elle est un bon indice au premier essai, beaucoup moins quand elle a grandi avec le temps.
texte EN : An eyewitness's certainty when picking out a suspect does not guarantee they are right. It is a good clue at the first attempt, much less so once it has grown over time.
limite FR : Vaut pour une première identification faite dans de bonnes conditions (un seul suspect par alignement, enquêteur qui ne sait pas qui il est).
limite EN : Applies to a first identification made under good conditions (one suspect per line-up, run by someone who does not know who the suspect is).
```

## ca-foule

- Texte : La moyenne de plusieurs estimations indépendantes est souvent plus juste que la plupart des estimations individuelles.
- Statut : établi
- Limite : L'effet disparaît si tout le monde se trompe dans le même sens.
- Date : 1907
- Source actuelle : Galton (1907) ; Surowiecki (2004)

Contre-vérification : VALIDÉ. Source primaire lue : Galton (1907), « Vox Populi », Nature, 75, 450–451 (référence par Crossref ; texte sur https://galton.org/cgi-bin/searchImages/search/essays/pages/galton-1907-vox-populi_1.htm) : 787 estimations, médiane 1 207 livres pour un poids réel de 1 198 (9 livres d'écart), quand l'erreur probable d'une estimation isolée est d'environ 37 livres. Source indépendante : Wallis (2014), Statistical Science, 29(3), 420–424 (https://arxiv.org/abs/1410.3989 : réanalyse des données, la moyenne coïncide avec le poids réel). Surowiecki (2004) n'a pas été ouvert : il est retiré de la source affichée et remplacé par Wallis (2014). Le texte (« moyenne ») reste juste : Galton a utilisé la médiane, la réanalyse montre que la moyenne fait aussi bien.
Source à afficher : FR : Galton (1907), Nature, 75, 450–451 ; Wallis (2014), Statistical Science, 29(3) / EN : Galton (1907), Nature, 75, 450–451; Wallis (2014), Statistical Science, 29(3)

## ca-series

- Texte : Sur cent lancers d'une pièce, une série de six « pile » ou six « face » d'affilée est plus probable qu'on ne le croit.
- Statut : établi
- Limite : Probabilité exacte à calculer avant publication.
- Date : —
- Source actuelle : Calcul de probabilités (à vérifier par simulation)

Contre-vérification : À CORRIGER. Calcul exact refait (récurrence sur la longueur de la série en cours, fractions exactes) : probabilité d'au moins une série de six « pile » ou six « face » d'affilée en 100 lancers = 0,8068 (≈ 81 %) ; simulation indépendante de 200 000 séries de 100 lancers : 0,805. Contrôle croisé : au moins six « pile » seulement en 200 lancers = 0,801, ce qui concorde avec le « about an 80 percent chance […] in 200 tosses » de Chance News (https://sites.oxy.edu/lengyel/M150/other/chance_news_9_09.html, qui cite Schilling, 1990, The College Mathematics Journal, 21, 196–207 ; même référence confirmée par le site de la MAA et par https://petermchale.github.io/Math175/lectures/L1%20The%20Longest%20Run%20of%20Heads.pdf). « Plus probable qu'on ne le croit » n'est étayé par aucune mesure de ce que les gens croient : le texte donne maintenant le chiffre, qui suffit à surprendre. La limite « à calculer » est remplacée.
Source à afficher : FR : Calcul exact, confirmé par simulation (méthode : Schilling, 1990, The College Mathematics Journal, 21) / EN : Exact calculation, confirmed by simulation (method: Schilling, 1990, The College Mathematics Journal, 21)

```
texte FR : Sur cent lancers d'une pièce, il y a environ quatre chances sur cinq d'obtenir au moins une série de six « pile » ou six « face » d'affilée.
texte EN : In a hundred coin tosses, there is about a four-in-five chance of getting at least one run of six heads or six tails in a row.
limite FR : Suppose une pièce équilibrée et des lancers indépendants (probabilité exacte : environ 81 %).
limite EN : Assumes a fair coin and independent tosses (exact probability: about 81%).
```

## ca-taux-base

- Texte : Quand ce qu'on cherche est rare, même un bon test donne surtout de fausses alertes. Le taux de base compte autant que la fiabilité du test.
- Statut : établi
- Limite : —
- Date : —
- Source actuelle : Théorème de Bayes ; Gigerenzer et al. (2007)

Contre-vérification : VALIDÉ. Source primaire lue (texte intégral) : Gigerenzer, Gaissmaier, Kurz-Milcke, Schwartz et Woloshin (2007), https://www.stat.berkeley.edu/~aldous/157/Papers/health_stats.pdf ; référence par Crossref (Psychological Science in the Public Interest, 8(2), 53–96). Exemple de la mammographie : prévalence 1 %, sensibilité 90 %, faux positifs 9 % ; bonne réponse « Out of 10 women with a positive mammogram, about 1 has breast cancer ». Source indépendante : https://en.wikipedia.org/wiki/Base_rate_fallacy (« will give more false than true positives overall » quand la prévalence est faible). « Compte autant » est une formulation qualitative, conforme au théorème de Bayes.
Source à afficher : FR : Théorème de Bayes ; Gigerenzer et al. (2007), Psychological Science in the Public Interest, 8(2) / EN : Bayes' theorem; Gigerenzer et al. (2007), Psychological Science in the Public Interest, 8(2)

## ca-regression

- Texte : Après un résultat exceptionnel, le suivant est en moyenne moins extrême, sans qu'il faille chercher d'explication : c'est la régression vers la moyenne.
- Statut : établi
- Limite : —
- Date : —
- Source actuelle : Galton (1886) ; Kahneman (2011)

Contre-vérification : À CORRIGER (limite ajoutée). Source primaire lue (transcription) : Galton (1886), « Regression towards mediocrity in hereditary stature », Journal of the Anthropological Institute, 15, 246–263 (https://www.york.ac.uk/depts/maths/histstat/galton_reg.htm : « the height-deviate of the offspring is, on the average, two-thirds of the height-deviate of its mid-parentage » ; référence confirmée par https://galton.org/bib/JournalItem.aspx_action=view_id=157). Source indépendante : https://en.wikipedia.org/wiki/Regression_toward_the_mean (définition, Galton 1886, et Kahneman (2011) cité pour l'exemple des éloges et des reproches). Elle précise que l'effet est d'autant plus fort que le hasard pèse, et faible ou nul sinon : la limite « — » doit le dire, car le texte est faux pour un résultat qui ne dépend pas du hasard.
Source à afficher : FR : Galton (1886), Journal of the Anthropological Institute, 15 ; Kahneman (2011), Thinking, Fast and Slow / EN : Galton (1886), Journal of the Anthropological Institute, 15; Kahneman (2011), Thinking, Fast and Slow

```
limite FR : Vaut quand le résultat dépend en partie du hasard ; plus le hasard pèse, plus le retour vers la moyenne est marqué.
limite EN : Applies when the result depends partly on chance; the more chance matters, the stronger the pull back towards the average.
```

## ca-petits-echantillons

- Texte : Les résultats les plus extrêmes viennent souvent des plus petits groupes, simplement parce qu'ils varient davantage.
- Statut : établi
- Limite : À vérifier sur la source.
- Date : 2007
- Source actuelle : Wainer (2007), American Scientist

Contre-vérification : À CORRIGER (limite seulement). Source primaire lue (texte intégral) : Wainer (2007), « The Most Dangerous Equation », American Scientist, 95, mai-juin, p. 249 et suiv. (https://sites.stat.washington.edu/people/peter/498.Sp16/Equation.pdf) : comtés américains aux taux de cancer du rein les plus bas comme les plus hauts, surtout ruraux et peu peuplés ; écoles : 12 % des 50 meilleures et 18 % des 50 moins bonnes sont parmi les 50 plus petites, quand 3 % étaient attendus, « smaller schools are expected to have higher variance and hence should be over-represented at both extremes ». Source indépendante : https://en.wikipedia.org/wiki/Insensitivity_to_sample_size (« variability is more likely in smaller samples », Tversky et Kahneman, 1974 ; comtés ruraux, Wainer et Zwerling, 2006). La limite « à vérifier » est remplacée.
Source à afficher : FR : Wainer (2007), « The Most Dangerous Equation », American Scientist, 95 / EN : Wainer (2007), 'The Most Dangerous Equation', American Scientist, 95

```
limite FR : Exemples américains (écoles, comtés) ; les petits groupes se retrouvent aussi parmi les pires résultats, pas seulement les meilleurs.
limite EN : American examples (schools, counties); small groups also turn up among the worst results, not only the best.
```

## ca-risque-relatif

- Texte : « +50 % de risque » peut vouloir dire passer de 2 à 3 cas sur 10 000. Demandez toujours le risque de départ.
- Statut : établi
- Limite : Exemple fictif.
- Date : 2007
- Source actuelle : Gigerenzer et al. (2007), Psychological Science in the Public Interest

Contre-vérification : VALIDÉ. Source primaire lue (https://www.stat.berkeley.edu/~aldous/157/Papers/health_stats.pdf ; PSPI, 8(2), 53–96 par Crossref) : alerte sur la pilule de 1995, risque de thrombose passé de 1 à 2 sur 7 000, « the absolute risk increase was only 1 in 7,000, whereas the relative increase was indeed 100% » ; « Reporting relative risk reductions without clearly specifying the base rates is bad practice ». Source indépendante : Cancer Research UK (https://news.cancerresearchuk.org/2013/03/15/absolute-versus-relative-risk-making-sense-of-media-stories/, résumé lu par recherche : une forte hausse relative d'un risque de départ très faible change peu le risque absolu). L'exemple 2 → 3 sur 10 000 est bien une hausse de 50 % ; il est fictif, comme le dit la limite.
Source à afficher : FR : Gigerenzer et al. (2007), Psychological Science in the Public Interest, 8(2) / EN : Gigerenzer et al. (2007), Psychological Science in the Public Interest, 8(2)

## ca-mozart

- Texte : L'« effet Mozart » s'est révélé faible, et gonflé par la publication sélective des résultats positifs.
- Statut : établi
- Limite : À vérifier sur l'article.
- Date : 2010
- Source actuelle : Pietschnig, Voracek et Formann (2010), Intelligence

Contre-vérification : À CORRIGER (limite seulement). Source primaire inaccessible (ScienceDirect bloqué, résumé masqué par l'éditeur dans Semantic Scholar et OpenAlex) ; référence par Crossref : Intelligence, 38(3), 314–323. Fait vérifié via sources secondaires concordantes qui citent l'article : Oberleiter et Pietschnig (2023), Scientific Reports (texte intégral via Europe PMC, PMC9988829 : l'effet a été « ultimately demonstrated to be a consequence of low study power and bias-related measurement artifacts », réf. 2 = Pietschnig et al., 2010) ; https://en.wikipedia.org/wiki/Mozart_effect (39 études, « small effect sizes », « strong evidence supporting a confounding publication bias ») ; communiqués de l'université de Vienne repris par ScienceDaily (https://www.sciencedaily.com/releases/2010/05/100510075415.htm : environ 40 études, plus de 3 000 participants) et idw (https://idw-online.de/en/news367629 : « kein musikspezifischer Effekt auf das Raumvorstellungsvermögen »). Point le plus fragile : le biais de publication n'est lu que dans des sources secondaires, mais elles concordent. La limite « à vérifier » est remplacée.
Source à afficher : FR : Pietschnig, Voracek et Formann (2010), Intelligence, 38(3), 314–323 / EN : Pietschnig, Voracek and Formann (2010), Intelligence, 38(3), 314–323

```
limite FR : Porte sur des tâches spatiales (39 études, plus de 3 000 participants) ; le petit effet restant n'est pas propre à Mozart.
limite EN : Concerns spatial tasks (39 studies, more than 3,000 participants); the small remaining effect is not specific to Mozart.
```

## ca-stanford

- Texte : Les archives de l'expérience de Stanford montrent que les gardiens avaient reçu des consignes : sa leçon habituelle est aujourd'hui discutée.
- Statut : discuté
- Limite : Ses conclusions sont contestées par l'auteur de l'expérience.
- Date : 2019
- Source actuelle : Le Texier (2019), American Psychologist, 74(7), 823–839

Contre-vérification : VALIDÉ. Résumé de l'article lu (via OpenAlex, https://api.openalex.org/works/doi:10.1037/amp0000401, notice PsycINFO) : « Data collected from a thorough investigation of the SPE archives and interviews with 15 of the participants » ; « the guards received precise instructions regarding the treatment of the prisoners » ; référence par Crossref (74(7), 823–839). Source indépendante : https://en.wikipedia.org/wiki/Stanford_prison_experiment (« the guards were asked directly to behave in certain ways » ; Zimbardo et ses collègues contestent ces critiques). La contestation par l'auteur de l'expérience est confirmée par la réponse publiée : Zimbardo et Haney (2020), American Psychologist, 75(3), 400–402, « Comment on Haslam et al. (2019) and Le Texier (2019) » (Crossref, DOI 10.1037/amp0000593). Statut « discuté » cohérent.
Source à afficher : FR : Le Texier (2019), American Psychologist, 74(7), 823–839 ; réponse de Zimbardo et Haney (2020), American Psychologist, 75(3) / EN : Le Texier (2019), American Psychologist, 74(7), 823–839; reply by Zimbardo and Haney (2020), American Psychologist, 75(3)

## ca-replication-utile

- Texte : Qu'un résultat ne se réplique pas ne veut pas dire que la science échoue : c'est ainsi qu'elle se corrige.
- Statut : établi
- Limite : —
- Date : 2015
- Source actuelle : Open Science Collaboration (2015), Science

Contre-vérification : VALIDÉ. Source primaire lue : Open Science Collaboration (2015), Science, 349(6251), aac4716 (résumé via https://api.openalex.org/works/doi:10.1126/science.aac4716 ; conclusion lue dans une copie de l'article, https://maken.wikiwijs.nl/bestanden/825811/Estimating%20the%20reproducibility%20of%20psychological%20science.pdf : « replication points out paths that are likely; progress relies on both. Replication can increase certainty when findings are reproduced and promote innovation when they are not »). Source indépendante : https://en.wikipedia.org/wiki/Replication_crisis (les échecs de réplication « reflect the normal operation of science », « a mechanism by which unsupported hypotheses are eliminated », processus qui « often functions slowly and inconsistently »). Le texte est une lecture de principe, conforme aux deux sources.
Source à afficher : FR : Open Science Collaboration (2015), Science, 349(6251) / EN : Open Science Collaboration (2015), Science, 349(6251)

## ca-sondages-loin

- Texte : Les sondages réalisés longtemps avant une élection ne désignent pas toujours le vainqueur ; le résultat dépend de ce que l'on compte comme favori et de la période.
- Statut : discuté
- Limite : Aucun taux n'est donné tant que les données ne sont pas vérifiées.
- Date : —
- Source actuelle : À vérifier : données françaises de sondages environ un an avant les présidentielles

Contre-vérification : À CORRIGER. Aucune source n'était donnée (« À vérifier : données françaises ») ; aucune série française un an avant les présidentielles n'a été lue, donc rien de propre à la France n'est gardé. Remplacé par une source primaire comparative lue (résumé) : Jennings et Wlezien (2016), « The Timeline of Elections: A Comparative Perspective », American Journal of Political Science, 60(1), 219–233 (https://econpapers.repec.org/RePEc:wly:amposc:v:60:y:2016:i:1:p:219-233 ; référence confirmée par le dépôt de l'université de Southampton, https://eprints.soton.ac.uk/374116) : plus de 26 000 sondages, 312 élections, 45 pays depuis 1942 ; les premiers sondages contiennent « substantial information about the final result » et deviennent « increasingly informative over the election cycle » ; la tendance varie selon les institutions. Le texte actuel (« ne désignent pas toujours le vainqueur ; dépend de ce que l'on compte comme favori ») est vague et invérifiable : il est réécrit sur ce résultat. Le statut « discuté » pourrait passer à « établi » (champ hors du bloc).
Source à afficher : FR : Jennings et Wlezien (2016), American Journal of Political Science, 60(1), 219–233 / EN : Jennings and Wlezien (2016), American Journal of Political Science, 60(1), 219–233

```
texte FR : Les sondages faits longtemps avant une élection donnent déjà une idée du résultat, mais ils deviennent bien plus fiables à l'approche du scrutin.
texte EN : Polls taken long before an election already give some idea of the result, but they become much more reliable as polling day approaches.
limite FR : Tendance tirée de plus de 26 000 sondages (312 élections dans 45 pays) ; son ampleur varie selon les institutions du pays.
limite EN : A pattern drawn from more than 26,000 polls (312 elections in 45 countries); how strong it is varies with each country's institutions.
```

## ca-experts-prevision

- Texte : Dans une étude de vingt ans, les prévisions politiques d'experts faisaient à peine mieux que des règles simples.
- Statut : discuté
- Limite : À vérifier ; résultats nuancés selon les styles de pensée.
- Date : 2005
- Source actuelle : Tetlock (2005), Expert Political Judgment

Contre-vérification : À CORRIGER. Livre non lu ; fait vérifié via deux sources concordantes : l'essai de Gardner et Tetlock lui-même, Cato Unbound, 11 juillet 2011 (https://www.cato-unbound.org/print-issue/323 : « only slightly more accurate than random guessing » ; « the average expert performed slightly worse than a still more mindless competition » : les algorithmes d'extrapolation ; renards meilleurs que hérissons) et https://en.wikipedia.org/wiki/Philip_E._Tetlock (284 experts, 1984–2003, « often only slightly more accurate than chance », « generally did worse than basic extrapolation algorithms »). Erreur du texte : les experts ne faisaient pas « à peine mieux que des règles simples » mais à peine mieux que le hasard, et un peu moins bien que de simples règles d'extrapolation.
Source à afficher : FR : Tetlock (2005), Expert Political Judgment, Princeton University Press / EN : Tetlock (2005), Expert Political Judgment, Princeton University Press

```
texte FR : Dans une étude de vingt ans, les prévisions politiques d'experts faisaient à peine mieux que le hasard, et un peu moins bien que de simples règles d'extrapolation.
texte EN : In a twenty-year study, experts' political forecasts were barely better than chance, and slightly worse than simple extrapolation rules.
limite FR : Moyenne de 284 experts ; ceux au raisonnement plus souple, attentifs à plusieurs idées (les « renards »), faisaient mieux que les autres.
limite EN : An average across 284 experts; those who reasoned more flexibly, drawing on many ideas (the 'foxes'), did better than the rest.
```

## ca-planification

- Texte : On sous-estime presque toujours le temps nécessaire à un projet, même quand on’a déjà vécu des retards semblables.
- Statut : établi
- Limite : À vérifier sur l'article.
- Date : 1994
- Source actuelle : Buehler, Griffin et Ross (1994)

Contre-vérification : À CORRIGER. Source primaire lue (texte intégral) : Buehler, Griffin et Ross (1994), Journal of Personality and Social Psychology, 67(3), 366–381 (https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf) : prédictions « too optimistic for a variety of academic and nonacademic tasks » ; les participants négligent leurs expériences passées et attribuent leurs retards passés à des causes extérieures et passagères ; étude 1 : mémoire de fin d'études prévu en 33,9 jours en moyenne, rendu en 55,5 jours, et 29,7 % seulement finissent dans le temps prévu. Source indépendante : https://en.wikipedia.org/wiki/Planning_fallacy (mêmes chiffres ; le biais « sometimes occurs regardless of the individual's knowledge that past tasks of a similar nature have taken longer »). Correction : « presque toujours » exagère (près d'un tiers tient son délai) ; le texte dit « le plus souvent ». La limite « à vérifier » est remplacée.
Source à afficher : FR : Buehler, Griffin et Ross (1994), Journal of Personality and Social Psychology, 67(3), 366–381 / EN : Buehler, Griffin and Ross (1994), Journal of Personality and Social Psychology, 67(3), 366–381

```
texte FR : Le plus souvent, on sous-estime le temps nécessaire à un projet, même quand on a déjà vécu des retards semblables.
texte EN : Most of the time, we underestimate how long a project will take, even when we have already been through similar delays.
limite FR : Étudiants canadiens ; un mémoire prévu en 34 jours en a pris 55 en moyenne, et moins d'un tiers ont tenu leur délai.
limite EN : Canadian students; a thesis expected to take 34 days took 55 on average, and fewer than a third met their own deadline.
```

## ca-noter-previsions

- Texte : Noter ses prévisions avec une probabilité, puis les comparer à ce qui arrive, est l'une des rares façons connues de mieux prévoir.
- Statut : discuté
- Limite : À vérifier.
- Date : 2015
- Source actuelle : Tetlock et Gardner (2015), Superforecasting

Contre-vérification : À CORRIGER (à défaut, REJETER). Le livre Superforecasting n'a pas été lu, et aucune source lue ne montre que le simple fait de noter ses prévisions puis de les comparer aux résultats améliore la prévision, ni que ce soit « l'une des rares façons connues » : ce point n'est isolé par aucune expérience trouvée. Ce qui est établi, sur source primaire lue (texte intégral) : Mellers et al. (2015), Journal of Experimental Psychology: Applied, 21(1), 1–14 (https://faculty.wharton.upenn.edu/wp-content/uploads/2015/07/2015---the-psychology-of-intelligence-analysis.pdf) : tournoi de deux ans, plus de 150 000 prévisions chiffrées en probabilités, notées par le score de Brier ; « two experimentally manipulated situational variables that boosted forecasting accuracy » : la formation au raisonnement en probabilités et le travail en équipe ; la fréquence de mise à jour de ses avis prédit aussi la justesse. Source indépendante du même résultat : APS Observer sur Mellers et al. (2014), Psychological Science, 25(5) (https://www.psychologicalscience.org/publications/observer/obsonline/predicting-uncertain-events-on-a-global-scale.html : « probability training was more effective than scenario training », qui faisait mieux que l'absence de formation). Le texte est réécrit sur ce résultat ; la date passe à 2014 (champ hors du bloc).
Source à afficher : FR : Mellers et al. (2014), Psychological Science, 25(5) ; Mellers et al. (2015), Journal of Experimental Psychology: Applied, 21(1) / EN : Mellers et al. (2014), Psychological Science, 25(5); Mellers et al. (2015), Journal of Experimental Psychology: Applied, 21(1)

```
texte FR : Dans un grand tournoi de prévision chiffrée en probabilités, une courte formation au raisonnement probabiliste a rendu les prévisions plus justes.
texte EN : In a large forecasting tournament where every forecast was a probability, a short training in probabilistic reasoning made forecasts more accurate.
limite FR : Questions de politique internationale, sur deux ans ; le travail en équipe et la mise à jour fréquente de ses avis aidaient aussi.
limite EN : Questions on world politics, over two years; working in teams and updating one's views often also helped.
```

## ca-retrospectif

- Texte : Une fois le résultat connu, on’a l'impression qu'on’l'avait vu venir. C'est le biais rétrospectif.
- Statut : établi
- Limite : À vérifier.
- Date : 1975
- Source actuelle : Fischhoff (1975) ; Blank, Musch et Pohl (2007)

Contre-vérification : À CORRIGER (limite seulement). Source primaire lue : Fischhoff (1975), Journal of Experimental Psychology: Human Perception and Performance, 1(3), 288–299 (référence par Crossref ; texte réimprimé dans Quality & Safety in Health Care, 2003, https://pmc.ncbi.nlm.nih.gov/articles/PMC1743746) : « receipt of such outcome knowledge was found to increase the postdicted likelihood of reported events » ; « Judges were, however, largely unaware of the effect » ; « they overestimated what they would have known without outcome knowledge ». Source indépendante : https://en.wikipedia.org/wiki/Hindsight_bias (« the common tendency for people to perceive past events as having been more predictable than they were ») ; Blank, Musch et Pohl (2007), Social Cognition, 25(1), 1–9, existence et référence confirmées par Crossref (non lu). La limite « À vérifier » est remplacée.
Source à afficher : FR : Fischhoff (1975), Journal of Experimental Psychology: Human Perception and Performance, 1(3), 288–299 ; Blank, Musch et Pohl (2007), Social Cognition, 25(1) / EN : Fischhoff (1975), Journal of Experimental Psychology: Human Perception and Performance, 1(3), 288–299; Blank, Musch and Pohl (2007), Social Cognition, 25(1)

```
limite FR : Mesuré en laboratoire sur des récits d'événements ; les participants ne se rendaient pas compte que connaître le résultat avait changé leur jugement.
limite EN : Measured in the laboratory with written accounts of events; participants did not realise that knowing the outcome had changed their judgement.
```

---

## Écartés

Aucun élément écarté.
