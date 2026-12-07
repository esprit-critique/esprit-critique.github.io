# Grand test : dernières cartes « à vérifier » (lot 7)

**Bilan de la contre-vérification (7 décembre 2026)** : 3 éléments ; 0 VALIDÉ, 3 À CORRIGER, 0 REJETÉ.
À corriger : ca-internet (limite et source ; texte exact), ca-temoin-sur (limite et source ; texte exact), ca-hypnose
(texte précisé : l'énoncé du sondage portait sur les témoins de crimes ; limite et source). Le plus nuancé : ca-hypnose
(Steblay et Bothwell trouvent une exactitude un peu meilleure à un ou deux jours ; lu sur le résumé seulement).

Mêmes consignes et même format que tests/propositions-gt-sources-6.md (cartes : champs texte, limite ; une limite « à vérifier » devient une vraie limite de portée).

---

## ca-internet

- Texte : Environ 71 % de l'humanité utilise Internet en 2024, contre moins d'un tiers en 2010.
- Statut : établi
- Limite : Chiffre de 2010 à vérifier sur la série de la Banque mondiale.
- Date : 2024
- Source actuelle : Banque mondiale, World Development Indicators, 2024 ; série historique à vérifier

Contre-vérification : À CORRIGER (limite et source seulement ; le texte est exact). Source primaire lue : API de la Banque mondiale, indicateur IT.NET.USER.ZS, agrégat Monde (https://api.worldbank.org/v2/country/WLD/indicator/IT.NET.USER.ZS?format=json&date=2008:2024, mise à jour du 11 novembre 2026) : 71,2 % en 2024, 28,4 % en 2010 (moins d'un tiers : exact). Source indépendante lue : UIT, Facts and Figures 2025 (https://www.itu.int/itu-d/reports/statistics/2025/10/15/ff25-internet-use) : « Today, in 2025, 74 per cent of the world's population are online, compared with 71 per cent a year earlier ». La série de la Banque mondiale reprend les estimations de l'UIT ; l'UIT signale que ses estimations des années passées sont révisées (2024 relevé de 5,5 à 5,8 milliards de personnes), d'où la nouvelle limite. Définition lue dans les métadonnées (https://api.worldbank.org/v2/indicator/IT.NET.USER.ZS?format=json) : « individuals who have used the Internet (from any location) in the last 3 months » ; source : base de l'UIT.
Source à afficher : FR : Banque mondiale, World Development Indicators, indicateur IT.NET.USER.ZS (données UIT) ; UIT, Facts and Figures 2025 / EN : World Bank, World Development Indicators, indicator IT.NET.USER.ZS (ITU data); ITU, Facts and Figures 2025

```
source FR : Banque mondiale, World Development Indicators, indicateur IT.NET.USER.ZS (données UIT) ; UIT, Facts and Figures 2025
source EN : World Bank, World Development Indicators, indicator IT.NET.USER.ZS (ITU data); ITU, Facts and Figures 2025
limite FR : 71,2 % en 2024 et 28,4 % en 2010 ; estimations mondiales de l'UIT, révisées d'une année sur l'autre. Une personne compte dès qu'elle a utilisé Internet dans les trois derniers mois.
limite EN : 71.2% in 2024 and 28.4% in 2010; ITU worldwide estimates, revised from year to year. A person counts as a user after going online at least once in the previous three months.
```

## ca-temoin-sur

- Texte : 37 % des Américains interrogés en 2009 jugeaient qu'un seul témoin sûr de lui suffit pour condamner. Des erreurs judiciaires révélées par l'ADN reposaient sur de tels témoignages.
- Statut : établi
- Limite : Second fait (ADN) à vérifier sur la source citée.
- Date : 2009
- Source actuelle : Simons et Chabris (2011), PLOS ONE ; Wells et Olson (2003)

Contre-vérification : À CORRIGER (limite et source seulement ; le texte est exact). Source primaire lue : Simons et Chabris (2011), PLOS ONE, 6(8), e22757 (https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0022757) : 37,1 % d'accord avec « the testimony of one confident eyewitness should be enough evidence to convict a defendant of a crime » ; sondage téléphonique automatisé SurveyUSA, juin 2009, 1 838 répondants pondérés en un échantillon nominal de 1 500 ; l'article ajoute, sur les condamnations annulées par l'ADN, « the primary evidence often came in the form of a confident, but faulty, eyewitness identification » (en citant l'Innocence Project). Second fait, source primaire lue : résumé de Wells et Olson (2003), Annual Review of Psychology, 54, 277–295 (via Crossref, https://api.crossref.org/works/10.1146/annurev.psych.54.101601.145028 ; page de l'éditeur en 403) : « Recent DNA exoneration cases […] showing that mistaken eyewitness identification was the largest single factor contributing to the conviction of these innocent people ». Source indépendante lue : Innocence Project (https://innocenceproject.org/eyewitness-misidentification/) : l'erreur d'identification contribue à une « overwhelming majority » des condamnations annulées par une analyse ADN (aucun chiffre donné ; on n'en met donc pas).
Source à afficher : FR : Simons et Chabris (2011), PLOS ONE, 6(8) ; Wells et Olson (2003), Annual Review of Psychology, 54, 277–295 / EN : Simons and Chabris (2011), PLOS ONE, 6(8); Wells and Olson (2003), Annual Review of Psychology, 54, 277–295

```
source FR : Simons et Chabris (2011), PLOS ONE, 6(8) ; Wells et Olson (2003), Annual Review of Psychology, 54, 277–295
source EN : Simons and Chabris (2011), PLOS ONE, 6(8); Wells and Olson (2003), Annual Review of Psychology, 54, 277–295
limite FR : Sondage téléphonique de 1 500 Américains (juin 2009) ; les erreurs judiciaires citées sont des affaires américaines.
limite EN : Telephone poll of 1,500 Americans (June 2009); the miscarriages of justice cited are American cases.
```

## ca-hypnose

- Texte : Plus d'une personne sur deux (55 %) croyait l'hypnose utile pour se souvenir avec exactitude. Elle augmente surtout la confiance, pas l'exactitude.
- Statut : établi
- Limite : Seconde source à vérifier.
- Date : 2009
- Source actuelle : Simons et Chabris (2011) ; Steblay et Bothwell (1994)

Contre-vérification : À CORRIGER (texte précisé, limite et source). Source primaire lue (55 %) : Simons et Chabris (2011), PLOS ONE, 6(8), e22757 (https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0022757) : 55,4 % d'accord avec « hypnosis is useful in helping witnesses accurately recall details of crimes » (sondage SurveyUSA, juin 2009, 1 500 Américains) ; l'article ajoute que l'hypnose « does not lead to more accurate recall » (en citant Kihlstrom, 1997). L'énoncé portait sur les témoins de crimes, pas sur la mémoire en général : le texte le précise et dit qui a été interrogé. Source primaire lue (second fait) : résumé de Steblay et Bothwell (1994), Law and Human Behavior, 18(6), 635–651 (https://link.springer.com/article/10.1007/BF01499329 ; référence confirmée par Crossref, DOI 10.1007/BF01499329) : méta-analyse de 24 études ; « Hypnotized subjects also expressed higher levels of confidence in recall accuracy » ; exactitude meilleure après un ou deux jours (d = .46) mais moindre avant 24 heures (d = −.29) ou après une semaine (d = −.24), plus d'erreurs et de pseudo-souvenirs. « Surtout la confiance, pas l'exactitude » reste juste ; la nuance va dans la limite.
Source à afficher : FR : Simons et Chabris (2011), PLOS ONE, 6(8) ; Steblay et Bothwell (1994), Law and Human Behavior, 18(6), 635–651 / EN : Simons and Chabris (2011), PLOS ONE, 6(8); Steblay and Bothwell (1994), Law and Human Behavior, 18(6), 635–651

```
texte FR : En 2009, plus d'un Américain interrogé sur deux (55 %) jugeait l'hypnose utile pour aider les témoins à se rappeler exactement un crime. Elle augmente surtout leur confiance, pas l'exactitude de leurs souvenirs.
texte EN : In 2009, more than one American surveyed in two (55%) thought hypnosis helped witnesses recall a crime accurately. It mainly raises their confidence, not the accuracy of their memories.
source FR : Simons et Chabris (2011), PLOS ONE, 6(8) ; Steblay et Bothwell (1994), Law and Human Behavior, 18(6), 635–651
source EN : Simons and Chabris (2011), PLOS ONE, 6(8); Steblay and Bothwell (1994), Law and Human Behavior, 18(6), 635–651
limite FR : Synthèse de 24 expériences de laboratoire : exactitude un peu meilleure après un ou deux jours, moins bonne avant ou après, avec plus de faux souvenirs.
limite EN : Review of 24 laboratory experiments: accuracy slightly better after one or two days, worse earlier or later, with more false memories.
```
