# Grand test : sources jamais ouvertes (lot 5 sur 6, vrai ou faux)

> **Bilan de la contre-vérification (7 décembre 2026)** : 22 éléments ; 12 VALIDÉ, 10 À CORRIGER, 0 REJETÉ.
> Aucune valeur de vérité n'est fausse. Corrections de fond : vf-milgram-deux-tiers (prédictions faites par des
> étudiants en psychologie, pas par des psychiatres), vf-francais-langue-officielle (la majorité des francophones vit
> déjà en Afrique, près de 65 % selon l'OIF 2026), vf-avocat-nahuatl (rapprochement avec « abogado » en espagnol, pas
> en français), vf-opposes-attirent (Montoya et al. 2008 ne soutient pas l'explication), vf-kangourou-comprends-pas
> (date « 1972 » non sourcée). Les autres corrections sont des nuances.

Rédigé le 7 décembre 2026. Ces éléments sont **en ligne** dans le Grand test (relecture déclarée le 1er novembre 2026),
mais leur source n’a pas été ouverte à la rédaction (`sourceOuverte: false` dans `static/grand-test-donnees.js`).
La source s’affiche telle quelle après la réponse (« Source : … ») ; certaines disent encore « à vérifier ».

À vérifier pour chaque élément :
1. La valeur de vérité (champ vrai) : l’affirmation est-elle bien vraie (ou fausse) ? Et chaque fait de l’explication,
   sur la source primaire si possible, sinon sur deux sources secondaires sérieuses et concordantes.
2. La source à afficher : courte (auteurs, titre si utile, revue ou institution, année), exacte, sans « à vérifier ».

Verdicts : VALIDÉ (donner seulement la source à afficher), À CORRIGER (donner les champs corrigés, en français ET en
anglais britannique, dans un bloc à coller), REJETÉ (l’élément sera masqué : valeur de vérité fausse ou discutée,
fait clé introuvable). Le champ diffusion n’est pas affiché : l’ignorer.

---

## vf-indonesie-iles

- Affirmation (VRAIE) : L'Indonésie compte plus de dix mille îles.
- Explication : Elle en déclare plus de 17 000, dont environ 16 000 ont été enregistrées auprès des Nations unies. Seule une partie est habitée. C'est le plus grand archipel du monde.
- Source actuelle : Gouvernement indonésien ; Nations unies (Groupe d'experts des noms géographiques, 2017)

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : https://setkab.go.id/en/un-verifies-names-of-16056-indonesian-islands/ (Secrétariat du cabinet indonésien, 2017 : le GENUNG/UNGEGN « has verified the names of 16,056 islands » ; l'Indonésie en recense 17 504, dont 1 448 restent à valider). Indépendant (résultats de recherche) : Tempo et Jakarta Post (août 2017), même chiffre 16 056. Seul point à corriger : « le plus grand archipel du monde » est discutable (le plus grand archipel est l'archipel malais, que l'Indonésie partage avec d'autres pays ; l'Indonésie est le plus grand État archipel). Corrigé ci-dessous.
Source à afficher : FR : Secrétariat du cabinet indonésien (2017) ; Groupe d'experts des Nations unies pour les noms géographiques (2017) : 16 056 îles enregistrées / EN : Cabinet Secretariat of Indonesia (2017); UN Group of Experts on Geographical Names (2017): 16,056 islands registered

```
explication FR : Elle en déclare plus de 17 000, dont environ 16 000 ont été enregistrées auprès des Nations unies. Seule une partie est habitée. C'est le plus grand État archipel du monde.
explication EN : It declares more than 17,000, of which about 16,000 have been registered with the United Nations. Only some are inhabited. It is the world's largest archipelagic state.
```

## vf-vaccination-minorite

- Affirmation (FAUSSE) : Moins de la moitié des enfants d'un an dans le monde reçoivent les vaccins de base.
- Explication : Plus de huit enfants sur dix reçoivent par exemple les trois doses du vaccin contre la diphtérie, le tétanos et la coqueluche. On retient les pays où la couverture est faible. La vaccination de base est en fait très répandue.
- Source actuelle : OMS et Unicef, estimations de couverture vaccinale (WUENIC) : chiffre de l'année la plus récente à vérifier

Contre-vérification : VALIDÉ. Lu : https://www.who.int/news-room/fact-sheets/detail/immunization-coverage (OMS, aide-mémoire tiré des estimations OMS-Unicef : « Coverage of a third dose of vaccine protecting against diphtheria, tetanus, and pertussis (DTP3) was 85% in 2025 »). « Plus de huit enfants sur dix » est exact ; l'affirmation est bien fausse. La page d'Unicef (data.unicef.org) a refusé l'accès ; les estimations sont communes aux deux organisations.
Source à afficher : FR : OMS et Unicef, estimations de couverture vaccinale (WUENIC), Monde, 2025 : 85 % pour la 3e dose de DTC / EN : WHO and UNICEF, immunisation coverage estimates (WUENIC), world, 2025: 85% for the third DTP dose

## vf-population-sans-fin

- Affirmation (FAUSSE) : Selon les projections de l'ONU, la population mondiale continuera d'augmenter jusqu'en 2100 au moins.
- Explication : Les projections centrales de l'ONU prévoient un maximum vers les années 2080, puis une légère baisse. La baisse de la fécondité explique ce plafond. Ce sont des projections, révisées tous les deux ans.
- Source actuelle : Nations unies, World Population Prospects 2024 (scénario médian) : à vérifier

Contre-vérification : VALIDÉ. Lu : https://news.un.org/en/story/2024/07/1151971 (ONU Info, présentation de WPP 2024 : population « peaking at around 10.3 billion in the mid-2080s », puis baisse vers 10,2 milliards ; cause : baisse de la fécondité). Indépendant : https://ourworldindata.org/un-population-2024-revision (« peak forward slightly to 2084, with the population topping at just under 10.3 billion » ; mises à jour « every two years »). Aucune édition 2026 de WPP trouvée : la 2024 reste la plus récente. L'affirmation est bien fausse.
Source à afficher : FR : Nations unies, World Population Prospects 2024 (variante médiane) : maximum d'environ 10,3 milliards au milieu des années 2080 / EN : United Nations, World Population Prospects 2024 (medium variant): peak of about 10.3 billion in the mid-2080s

## vf-asie-moitie

- Affirmation (VRAIE) : Environ six personnes sur dix dans le monde vivent en Asie.
- Explication : Environ six personnes sur dix vivent en Asie, avec notamment l'Inde et la Chine, chacune autour de 1,4 milliard d'habitants. La carte, qui montre surtout des surfaces, cache cette concentration. L'Afrique est le continent dont la population augmente le plus vite.
- Source actuelle : Nations unies, World Population Prospects 2024 ; Banque mondiale

Contre-vérification : VALIDÉ. Lu (source primaire) : fichier de données ONU https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/WPP2024_TotalPopulationBySex.csv.gz, variante médiane, 2024 : Asie 4 806,9 millions sur 8 162,0 millions (58,9 %) ; Inde 1 450,9 millions, Chine 1 419,3 millions ; croissance 2024-2025 : Afrique 2,29 %, plus forte de tous les continents (Océanie 1,13 %). Confirmé par le rapport https://desapublications.un.org/file/20622/download (8,2 milliards en 2024). La Banque mondiale n'a pas d'agrégat « Asie » : à retirer de la source.
Source à afficher : FR : Nations unies, World Population Prospects 2024 : Asie 4,8 milliards d'habitants sur 8,2 en 2024 (59 %) / EN : United Nations, World Population Prospects 2024: Asia 4.8 billion people out of 8.2 billion in 2024 (59%)

## vf-francais-langue-officielle

- Affirmation (VRAIE) : Le français est langue officielle dans plus de vingt-cinq pays.
- Explication : Il l'est dans 29 États, seul ou avec d'autres langues, surtout en Afrique. On’l'associe d'abord à la France, à la Belgique, à la Suisse et au Québec. La majorité des francophones vivront bientôt en Afrique.
- Source actuelle : Organisation internationale de la Francophonie (OIF), La langue française dans le monde

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : https://axl.cefan.ulaval.ca/Langues/2vital_inter_francais.htm (CEFAN, Université Laval : 13 pays où le français est seule langue officielle, 16 où il est co-officiel, soit 29 États souverains ; la page se contredit ailleurs, « 44 États … dans 31 pays », en comptant les entités non souveraines) ; https://www.diplomatie.gouv.fr/fr/presse-et-ressources/decouvrir-et-informer/actualites/journee-internationale-de-la-francophonie-2026-le-francais-devient-la-4eme-langue-la-plus-parlee-au (ministère français, d'après le rapport OIF 2026 : « langue officielle de 32 États et gouvernements », 396 millions de francophones « dont 65 % résident en Afrique ») ; synthèse OIF https://www.francophonie.org/sites/default/files/2026-04/Synthese_rapport_Langue_francaise_dans_le_monde_2026.pdf (« environ 396 millions de Francophones […] dont près de 65 % en Afrique », estimation 2025). Le chiffre 29 ne figure pas dans l'OIF, qui compte 32 « États et gouvernements » (Québec, Wallonie-Bruxelles, etc. compris) : la source à afficher doit donc citer l'Université Laval pour 29. Fait à corriger : « La majorité des francophones vivront bientôt en Afrique » est périmé, c'est déjà le cas (près de 65 %).
Source à afficher : FR : Université Laval (CEFAN), « Le français » : 29 États souverains ; OIF, La langue française dans le monde 2026 : près de 65 % des francophones en Afrique / EN : Université Laval (CEFAN), “Le français”: 29 sovereign states; OIF, La langue française dans le monde 2026: nearly 65% of French speakers in Africa

```
explication FR : Il l'est dans 29 États souverains, seul ou avec d'autres langues, surtout en Afrique. On l'associe d'abord à la France, à la Belgique, à la Suisse et au Québec. Pourtant, près des deux tiers des francophones vivent déjà en Afrique.
explication EN : It is official in 29 sovereign states, alone or with other languages, mostly in Africa. We associate it first with France, Belgium, Switzerland and Quebec. Yet nearly two thirds of French speakers already live in Africa.
```

## vf-communes-france

- Affirmation (VRAIE) : La France compte plus de 34 000 communes.
- Explication : Elle en compte environ 34 900 au 1er janvier 2025, bien plus que la plupart de ses voisins. Beaucoup ont moins de 500 habitants. Leur nombre baisse doucement avec les fusions.
- Source actuelle : Insee, code officiel géographique au 1er janvier 2025 (chiffre exact à vérifier)

Contre-vérification : VALIDÉ. Lu (source primaire) : fichier Insee https://www.insee.fr/fr/statistiques/fichier/8377162/v_commune_2025.csv (page https://www.insee.fr/fr/information/8377162) : 34 875 lignes de type « COM » au 1er janvier 2025 (dont 129 outre-mer) ; la page signale 46 communes nouvelles créées à partir de 110 communes (fusions). Indépendant : DGCL, « Les collectivités locales en chiffres » (34 875 communes au 1er janvier 2025, d'après les résultats de recherche) ; Insee Focus https://www.insee.fr/fr/statistiques/1908488 (« Plus d'une commune métropolitaine sur deux compte moins de 500 habitants »).
Source à afficher : FR : Insee, code officiel géographique au 1er janvier 2025 : 34 875 communes / EN : Insee, Official Geographic Code at 1 January 2025: 34,875 communes

## vf-ok-zero-tue

- Affirmation (FAUSSE) : L'expression « OK » vient de « 0 killed » (« zéro tué »), écrit sur les rapports de la guerre de Sécession.
- Explication : « OK » apparaît à Boston en 1839, comme abréviation plaisante de « oll korrect », écriture fantaisiste de « all correct ». L'histoire militaire est plus frappante, donc plus répétée. Le linguiste Allen Walker Read l'a établi dans les années 1960.
- Source actuelle : Read (1963), American Speech ; Metcalf (2011), OK: The Improbable Story of America's Greatest Word

Contre-vérification : VALIDÉ. Source primaire (Read 1963, JSTOR) non ouverte ; vérifié via deux sources secondaires concordantes qui la citent : https://blog.oup.com/?p=15002 (Oxford University Press, D. Baron : « first used as a joke in the Boston Morning Post on March 23, 1839, a shortening of the phrase 'oll korrect' », découverte d'Allen Walker Read) et https://www.history.com/this-day-in-history/march-23/ok-enters-national-vernacular (même date, même journal, « oll korrect » ; Read a réfuté les autres origines). Les articles de Read paraissent dans American Speech en 1963 (vol. 38), d'après LINGUIST List (résultats de recherche). La guerre de Sécession (1861-1865) est postérieure à 1839 : l'affirmation est bien fausse.
Source à afficher : FR : Read (1963), « The First Stage in the History of “O.K.” », American Speech, 38 ; Metcalf (2011), OK: The Improbable Story of America's Greatest Word / EN : Read (1963), “The First Stage in the History of ‘O.K.’”, American Speech, 38; Metcalf (2011), OK: The Improbable Story of America's Greatest Word

## vf-sincere-sans-cire

- Affirmation (FAUSSE) : Le mot « sincère » vient du latin « sine cera », « sans cire », à propos de sculptures sans défauts cachés.
- Explication : « Sincère » vient du latin « sincerus », « pur, intact ». L'explication par la cire est une étymologie populaire, inventée après coup parce qu'elle raconte une jolie histoire. Les dictionnaires historiques la rejettent.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « sincère » ; Gaffiot

Contre-vérification : VALIDÉ. Lu : https://www.cnrtl.fr/etymologie/sinc%C3%A8re (TLFi : du latin sincerus « pur, intact, non fardé, non corrompu » ; aucune mention de sine cera). Indépendant : https://grammarphobia.com/blog/2012/03/sincere.html, qui cite l'Oxford English Dictionary : « There is no probability in the old explanation [from] sine cera 'without wax' » ; même rejet cité par l'Online Etymology Dictionary (OED, Century Dictionary), d'après les résultats de recherche (page elle-même refusée, 403). Gaffiot non ouvert : à retirer de la source.
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « sincère » ; Grammarphobia (2012), citant l'Oxford English Dictionary / EN : Trésor de la langue française informatisé (CNRTL), “sincère”; Grammarphobia (2012), quoting the Oxford English Dictionary

## vf-hasard-latin

- Affirmation (FAUSSE) : Le mot « hasard » vient du latin.
- Explication : Il vient de l'arabe « az-zahr », désignant un jeu de dés, passé par l'espagnol. Beaucoup de mots français courants viennent de l'arabe : « algèbre », « chiffre », « sucre ». On suppose trop vite une origine latine.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « hasard »

Contre-vérification : À CORRIGER. Valeur de vérité juste (toutes les hypothèses sont arabes, aucune latine). Lu : https://www.cnrtl.fr/etymologie/hasard (TLFi : hasart vers 1150, « jeu de dés » ; empr. à l'espagnol azar, « coup défavorable au jeu de dés » (1283), lui-même de l'arabe vulgaire az-zahr, « le dé à jouer » ; le TLFi note que ce sens n'est pas attesté en arabe classique et cite d'autres étymons arabes, zahr « fleur », yasara « jouer aux dés »). Indépendant : https://dictionary.obspm.fr/terms/hazard/ (Observatoire de Paris : espagnol azar, « thought to come from Arabic az-zahr "the die" », origine dite « controversial »). Corrections : az-zahr désigne « le dé », pas « un jeu de dés » ; la forme arabe exacte est discutée, ce qu'il faut signaler.
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « hasard » / EN : Trésor de la langue française informatisé (CNRTL), “hasard”

```
explication FR : Il vient de l'arabe, par l'espagnol « azar », un mauvais coup aux dés ; le mot arabe d'origine est probablement « az-zahr », « le dé », mais il reste discuté. Beaucoup de mots français courants viennent de l'arabe : « algèbre », « chiffre », « sucre ». On suppose trop vite une origine latine.
explication EN : It comes from Arabic, via the Spanish “azar”, an unlucky throw of the dice; the original Arabic word is probably “az-zahr”, “the die”, but this is still debated. Many common English and French words come from Arabic: “algebra”, “cipher”, “sugar”. We too readily assume a Latin origin.
```

## vf-kangourou-comprends-pas

- Affirmation (FAUSSE) : Le mot « kangourou » signifie « je ne comprends pas » dans une langue aborigène.
- Explication : Il vient du guugu yimithirr « gangurru », qui désigne bien une espèce de kangourou. La légende est séduisante, d'où son succès. Un linguiste l'a montré en 1972, en enquêtant auprès des locuteurs.
- Source actuelle : Haviland (1974), Oceania ; dictionnaires étymologiques

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : https://pages.ucsd.edu/~jhaviland/Publications/Encyclopedia/00005032.pdf (Haviland, « Guugu Yimithirr », Encyclopedia of Language & Linguistics, 2006 : gangurru « large grey wallaroo », « recorded as 'kangaroo' by members of Captain Cook's crew » en 1770) ; indépendant : https://history.cass.anu.edu.au/centres/andc/borrowings-australian-aboriginal-languages (Australian National University : « the Guugu Yimidhirr name for the large black or grey kangaroo Macropus robustus »). L'article Haviland (1974), Oceania, 44(3), p. 216-232, existe (référence citée par Wikipédia et Cambridge ; PDF numérisé sans texte). Fait non vérifié : la date « 1972 » ne vient que d'un billet de blog (Ken Jennings, repris par Wikipédia) ; remplacée par « dans les années 1970 ».
Source à afficher : FR : Haviland (1974), « A last look at Cook's Guugu-Yimidhirr wordlist », Oceania, 44 ; Haviland (2006), Encyclopedia of Language & Linguistics / EN : Haviland (1974), “A last look at Cook's Guugu-Yimidhirr wordlist”, Oceania, 44; Haviland (2006), Encyclopedia of Language & Linguistics

```
explication FR : Il vient du guugu yimithirr « gangurru », nom d'une grande espèce de kangourou, noté par l'équipage de Cook en 1770. La légende est séduisante, d'où son succès. Le linguiste John Haviland l'a confirmé dans les années 1970, auprès des locuteurs de cette langue.
explication EN : It comes from the Guugu Yimithirr “gangurru”, the name of a large species of kangaroo, noted down by Cook's crew in 1770. The legend is appealing, hence its success. The linguist John Haviland confirmed this in the 1970s, by working with speakers of the language.
```

## vf-bistrot-russe

- Affirmation (FAUSSE) : Le mot « bistrot » vient du russe « bystro » (« vite »), lancé par des soldats russes à Paris en 1814.
- Explication : Le mot n'apparaît en français qu'à la fin du XIXe siècle, bien après 1814 : la chronologie ne colle pas. L'anecdote est plaisante, donc très répétée. L'origine réelle reste incertaine.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « bistrot »

Contre-vérification : VALIDÉ. Lu : https://www.cnrtl.fr/etymologie/bistrot (TLFi : bistro attesté en 1884, bistrot en 1892, « Orig. obsc. » ; l'hypothèse du russe « bistro », « vite », liée aux cosaques de 1814, est jugée insuffisamment fondée). Indépendants : https://blog.oup.com/2009/06/french-2/ (Oxford University Press, A. Liberman : « The real story behind French bistro remains unknown », objection phonétique au russe) ; https://www.worldwidewords.org/qa-bis1.html (M. Quinion : « first recorded in French (as bistro in 1884 and as bistrot in 1892) »).
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « bistro, bistrot » ; Liberman (2009), Oxford University Press / EN : Trésor de la langue française informatisé (CNRTL), “bistro, bistrot”; Liberman (2009), Oxford University Press

## vf-avocat-nahuatl

- Affirmation (VRAIE) : Le mot « avocat », pour le fruit, vient d'une langue amérindienne.
- Explication : Il vient du nahuatl « ahuacatl », passé par l'espagnol « aguacate », puis rapproché du mot « avocat ». L'avocat qui plaide vient, lui, du latin « advocatus ». Deux mots d'origines différentes se sont rencontrés.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « avocat² » (à vérifier)

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu (source primaire) : https://www.cnrtl.fr/etymologie/avocat (TLFi, entrée avocat², fruit : « Empr. à l'esp. abogado, avocado […], transformation (étymol. pop.) par croisement avec abogado « avocat », de aguacate « fruit de l'avocatier » […], empr. au nahuatl (lang. des aztèques) auacatl » ; avocate en 1684, avocat en 1716 ; avocat¹ vient du latin advocatus). Indépendant (résultats de recherche) : wordorigins.org et dictionary.com, nahuatl ahuacatl, espagnol aguacate puis avocado par rapprochement avec abogado. Correction : le rapprochement avec le mot « avocat » s'est fait en espagnol (abogado), pas en français ; le texte anglais actuel (« In French the word came to resemble… ») est faux sur ce point.
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « avocat² » / EN : Trésor de la langue française informatisé (CNRTL), “avocat²”

```
explication FR : Il vient du nahuatl « ahuacatl », passé par l'espagnol « aguacate », que l'espagnol a rapproché de « abogado », « avocat » : d'où le français « avocat ». L'avocat qui plaide vient, lui, du latin « advocatus ». Deux mots d'origines différentes se sont rencontrés.
explication EN : It comes from the Nahuatl “ahuacatl”, via the Spanish “aguacate”, which Spanish speakers likened to “abogado”, “lawyer”: hence “avocado” in English and “avocat” in French. The French “avocat” meaning a lawyer comes from the Latin “advocatus”. Two words of different origins met.
```

## vf-chocolat-nahuatl

- Affirmation (VRAIE) : Le mot « chocolat » vient de la langue des Aztèques.
- Explication : Il vient du nahuatl, par l'espagnol « chocolate ». Comme « tomate » et « avocat », il garde la trace des plantes rapportées d'Amérique. La forme exacte du mot nahuatl d'origine est discutée.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « chocolat »

Contre-vérification : VALIDÉ. Lu : https://www.cnrtl.fr/etymologie/chocolat (TLFi : empr. à l'espagnol chocolate, vers 1580 ; nahuatl chocollatl relevé par Hernández vers 1580, formation « difficilement analysable », seul le suffixe -atl « eau » est clair). Indépendant : Dakin et Wichmann (2000), Ancient Mesoamerica, 11, et Kaufman et Justeson (2007), même revue (résumés Cambridge lus via les résultats de recherche, https://www.cambridge.org/core/journals/ancient-mesoamerica/article/history-of-the-word-for-cacao-in-ancient-mesoamerica/FE4A2AE4F9D0C1EDCFB583DB315907E4) : forme nahuatl proche chikola:tl, origine plus lointaine débattue. « La forme exacte […] est discutée » est donc juste.
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « chocolat » / EN : Trésor de la langue française informatisé (CNRTL), “chocolat”

## vf-algebre-arabe

- Affirmation (VRAIE) : Le mot « algèbre » vient de l'arabe.
- Explication : Il vient de « al-jabr », mot du titre d'un traité du mathématicien al-Khwârizmî, au IXe siècle. Le nom de ce savant a aussi donné « algorithme ». Les mathématiques arabes ont beaucoup influencé l'Europe médiévale.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « algèbre »

Contre-vérification : VALIDÉ. Lu : https://www.cnrtl.fr/etymologie/alg%C3%A8bre (TLFi : arabe al-ǧabr « réduction », du titre ʿilm al-ǧabr wa l-muqābala d'un traité d'al-Ḫwārizmī, 825 ; latin algebra au XIIe s.) et https://www.cnrtl.fr/etymologie/algorithme (de l'arabe Al Ḫuwārizmī, « celui de Huwārizm »). Indépendant : https://mathshistory.st-andrews.ac.uk/Biographies/Al-Khwarizmi/ (Université de St Andrews : « It is the title of this text that gives us the word "algebra" » ; « algorithm » vient de son nom ; vers 780-850).
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « algèbre » et « algorithme » / EN : Trésor de la langue française informatisé (CNRTL), “algèbre” and “algorithme”

## vf-toboggan-amerindien

- Affirmation (VRAIE) : Le mot « toboggan » vient d'une langue amérindienne d'Amérique du Nord.
- Explication : Il désignait d'abord un traîneau, dans une langue algonquienne ; il est passé en français par le Canada. Le sens de glissière est venu ensuite. C'est l'un des rares mots français d'origine algonquienne.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « toboggan »

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu (source primaire) : https://www.cnrtl.fr/etymologie/toboggan (TLFi : mot indigène du Canada, du groupe algonquin, « traîneau léger » ; franco-canadien tabaganne en 1691 ; anglais d'Amérique tobogin en 1829, toboggan en 1870 ; sens de piste venu de l'anglais toboggan slide, 1884, en français en 1890, piste glissante de fête foraine en 1904). Indépendant (résultats de recherche) : portail linguistique du gouvernement du Canada (Writing Tips Plus, page refusée, 403) et dictionary.com : origine micmaque ou malécite-passamaquoddy, par le français canadien. Fait non sourcé à retirer : « l'un des rares mots français d'origine algonquienne » ; aucune source ne le dit, et d'autres mots courants ont cette origine (caribou, mocassin, par exemple).
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « toboggan » / EN : Trésor de la langue française informatisé (CNRTL), “toboggan”

```
explication FR : Il désignait d'abord un traîneau léger, dans une langue algonquienne ; il est passé en français par le Canada. Le sens de glissière est venu ensuite, par l'anglais. Le mot garde la trace des langues autochtones d'Amérique du Nord.
explication EN : It first meant a light sledge, in an Algonquian language; it reached English and French via Canada. The meaning of slide came later. The word bears the trace of the Indigenous languages of North America.
```

## vf-boycott-nom

- Affirmation (VRAIE) : Le mot « boycott » vient du nom d'un homme.
- Explication : Charles Boycott, régisseur d'un domaine en Irlande, fut mis à l'écart par toute la population locale en 1880. Son nom est devenu un nom commun en quelques années. D'autres mots ont la même histoire, comme « poubelle », du préfet Poubelle.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « boycotter » ; dictionnaires d'anglais

Contre-vérification : À CORRIGER (détail). Valeur de vérité juste. Lu : https://www.cnrtl.fr/etymologie/boycotter (TLFi : du nom du capitaine Charles C. Boycott (1832-1897), comté de Mayo, mis en quarantaine par ses voisins à l'automne 1880 ; anglais to boycott attesté en 1880 (NED) ; français boycotter attesté dès le 29 décembre 1880). Indépendant : https://daily.jstor.org/boycotting-captain-boycott (JSTOR Daily : il gérait le domaine de Lord Erne, chargé de percevoir les loyers et d'expulser ; « shunned by his neighbors » fin 1880 ; le mot s'est répandu en Irlande puis à l'étranger) ; Britannica (résultats de recherche) : agent des terres de Lord Erne dans le Mayo depuis 1873. « Régisseur » est donc juste (le TLFi dit « propriétaire », à tort). Correction : le nom est devenu nom commun en quelques mois, pas « en quelques années » (attesté en anglais et en français dès 1880).
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « boycotter » ; JSTOR Daily, « Boycotting Captain Boycott » / EN : Trésor de la langue française informatisé (CNRTL), “boycotter”; JSTOR Daily, “Boycotting Captain Boycott”

```
explication FR : Charles Boycott, régisseur d'un domaine en Irlande, fut mis à l'écart par la population locale en 1880. Son nom est devenu un nom commun en quelques mois, en anglais comme en français. D'autres mots ont la même histoire, comme « poubelle », du préfet Poubelle.
explication EN : Charles Boycott, the agent of an estate in Ireland, was shunned by the local population in 1880. His name became a common noun within months, in English as in French. Other words have the same history, such as the French “poubelle”, from Prefect Poubelle.
```

## vf-poubelle-prefet

- Affirmation (VRAIE) : Le mot « poubelle » vient du nom d'un préfet de la Seine.
- Explication : En 1883, le préfet Eugène Poubelle imposa aux Parisiens des récipients pour leurs ordures. Les Parisiens donnèrent son nom aux boîtes. Il est devenu un mot courant.
- Source actuelle : Trésor de la langue française informatisé (CNRTL), « poubelle » ; archives de Paris

Contre-vérification : VALIDÉ. Lu : https://www.cnrtl.fr/etymologie/poubelle (TLFi : du nom d'E. R. Poubelle (1831-1907), préfet de la Seine, qui imposa en 1884 l'usage de la boîte à ordures ; nom commun attesté en 1890) ; https://www.herodote.net/almanach-ID-445.php (Hérodote : le 24 novembre 1883, Poubelle impose aux Parisiens des récipients fermés ; un journaliste du Figaro les nomme par dérision « boîtes Poubelle », et « le nom leur restera »). Concordant : Europe 1, « 24 novembre 1883, le préfet Poubelle impose le ramassage des ordures à Paris » (titre lu dans les résultats, page refusée) ; notice BnF (préfet de la Seine 1883-1896). L'arrêté date du 24 novembre 1883 et s'applique en janvier 1884 : « En 1883 » est juste. Les « archives de Paris » n'ont pas été ouvertes : à retirer.
Source à afficher : FR : Trésor de la langue française informatisé (CNRTL), « poubelle » ; Hérodote, almanach du 24 novembre 1883 / EN : Trésor de la langue française informatisé (CNRTL), “poubelle”; Hérodote, almanac entry for 24 November 1883

## vf-opposes-attirent

- Affirmation (FAUSSE) : En amour, les personnes choisissent surtout des partenaires qui leur ressemblent peu.
- Explication : Les couples se ressemblent en moyenne plus que des inconnus tirés au hasard : âge, études, valeurs, loisirs. Les différences marquent davantage que les ressemblances, qui semblent aller de soi. On parle d'homogamie.
- Source actuelle : Montoya, Horton et Kirchner (2008), Journal of Social and Personal Relationships, 25 ; Horwitz et al. (2023), Nature Human Behaviour

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu (résumés PubMed et Crossref) : Horwitz, Balbona, Paulich et Keller (2023), Nature Human Behaviour, 7(9), 1568-1583, doi:10.1038/s41562-023-01672-z (méta-analyses de 22 traits, 199 études, et 133 traits sur 79 074 couples de la UK Biobank : corrélations positives pour la plupart des traits, de 0,08 pour l'extraversion à 0,58 pour les valeurs politiques ; 0,87 pour l'année de naissance ; les plus fortes pour les attitudes politiques et religieuses et le niveau d'études ; une seule nettement négative citée, le chronotype, −0,18). Montoya, Horton et Kirchner (2008), Journal of Social and Personal Relationships, 25(6), 889-922, doi:10.1177/0265407508096700 : porte sur l'attraction, et son résumé dit que la similarité réelle n'a « pas d'effet significatif » dans les relations existantes ; elle ne soutient pas l'explication : à retirer de la source. « Loisirs » n'apparaît pas dans le résumé : remplacé par la religion.
Source à afficher : FR : Horwitz, Balbona, Paulich et Keller (2023), Nature Human Behaviour, 7 / EN : Horwitz, Balbona, Paulich and Keller (2023), Nature Human Behaviour, 7

```
explication FR : Les couples se ressemblent en moyenne plus que des inconnus tirés au hasard : âge, études, opinions politiques, religion. Les différences marquent davantage que les ressemblances, qui semblent aller de soi. On parle d'homogamie.
explication EN : Couples are on average more alike than strangers drawn at random: age, education, political views, religion. Differences stand out more than similarities, which seem to go without saying. This is called homogamy.
```

## vf-defouloir-colere

- Affirmation (FAUSSE) : Taper dans un coussin aide à faire baisser sa colère.
- Explication : Dans les expériences, se défouler ainsi entretient plutôt la colère que la réduire. L'image de la « soupape » qui libère la pression’est intuitive mais fausse. Se calmer et prendre du recul fonctionnent mieux.
- Source actuelle : Bushman (2002), Personality and Social Psychology Bulletin, 28

Contre-vérification : À CORRIGER (nuance). Valeur de vérité juste. Lu (résumé Crossref) : Bushman (2002), Personality and Social Psychology Bulletin, 28(6), 724-731, doi:10.1177/0146167202289002 (sac de frappe : le groupe qui frappe en pensant à la personne qui l'a mis en colère se sent plus en colère que les groupes distraction et témoin ; « Doing nothing at all was more effective than venting anger »). Indépendant (résumé PubMed) : Kjærvik et Bushman (2024), Clinical Psychology Review, 109, 102414, méta-analyse de 154 études, 10 189 participants : les activités qui augmentent l'excitation, dont frapper un sac, sont « ineffective overall » (g = −0,02) ; celles qui la diminuent réduisent la colère (g = −0,63). Nuance à apporter : en moyenne, se défouler ne réduit pas la colère ; il l'augmente surtout quand on rumine en frappant.
Source à afficher : FR : Bushman (2002), Personality and Social Psychology Bulletin, 28 ; Kjærvik et Bushman (2024), Clinical Psychology Review, 109 / EN : Bushman (2002), Personality and Social Psychology Bulletin, 28; Kjærvik and Bushman (2024), Clinical Psychology Review, 109

```
explication FR : Dans les expériences, se défouler ainsi ne fait pas baisser la colère, et l'entretient même quand on frappe en pensant à celui qui l'a provoquée. L'image de la « soupape » qui libère la pression est intuitive mais fausse. Se calmer, par exemple en respirant lentement, fonctionne mieux.
explication EN : In experiments, venting like this does not reduce anger, and even feeds it when people hit while thinking about whoever provoked it. The image of a “valve” releasing pressure is intuitive but wrong. Calming down, for example by breathing slowly, works better.
```

## vf-pleine-lune

- Affirmation (FAUSSE) : Les nuits de pleine lune, les urgences et les commissariats sont nettement plus sollicités.
- Explication : Les études qui ont compté les cas ne trouvent pas d'effet de la pleine lune. On remarque les nuits agitées de pleine lune et on oublie les autres. C'est un effet de mémoire sélective.
- Source actuelle : Rotton et Kelly (1985), Psychological Bulletin, 97 ; études hospitalières ultérieures

Contre-vérification : VALIDÉ. Source primaire Rotton et Kelly (1985), Psychological Bulletin, 97(2), 286-306, doi:10.1037/0033-2909.97.2.286 : référence confirmée (PubMed 3885282, Crossref), texte non accessible ; vérifiée via https://www.scientificamerican.com/article/lunacy-and-the-full-moon/ (Lilienfeld et Arkowitz : méta-analyse de 37 études, pleine lune « entirely unrelated to a host of events, including crimes, suicides » ; explication par la corrélation illusoire : on remarque et retient les pleines lunes agitées, on oublie les autres) et par le résumé PubMed de Thompson et Adams (1996), American Journal of Emergency Medicine, 14(2), 161-164 (150 999 passages aux urgences sur 4 ans : « The occurrence of a full moon has no effect on ED patient volume »). Concordant : Zargar et al. (2004), Indian J Med Sci (54 457 admissions pour traumatisme, aucune hausse les jours de pleine lune).
Source à afficher : FR : Rotton et Kelly (1985), Psychological Bulletin, 97 ; Thompson et Adams (1996), American Journal of Emergency Medicine, 14 / EN : Rotton and Kelly (1985), Psychological Bulletin, 97; Thompson and Adams (1996), American Journal of Emergency Medicine, 14

## vf-milgram-deux-tiers

- Affirmation (VRAIE) : Dans la première expérience de Milgram, environ deux participants sur trois sont allés jusqu'au choc électrique le plus fort.
- Explication : 26 participants sur 40 ont obéi jusqu'au bout, croyant infliger des chocs dangereux ; en réalité, aucun choc n'était donné. Avant l'expérience, des psychiatres prédisaient une infime minorité. Le taux varie fortement selon les conditions.
- Source actuelle : Milgram (1963), Journal of Abnormal and Social Psychology, 67 ; Burger (2009), American Psychologist

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu (source primaire) : https://www.psy.miami.edu/_assets/pdf/rpo-articles/milgram-1963.pdf (Milgram 1963, Journal of Abnormal and Social Psychology, 67, 371-378 : « Of the 40 subjects, 26 obeyed the orders of the experimenter to the end » ; la victime est un complice, qui ne reçoit aucun choc). Erreur factuelle : dans l'article de 1963, ce ne sont pas des psychiatres qui font les prédictions, mais « Fourteen Yale seniors, all psychology majors » (moyenne 1,2 %, de 0 à 3 %) et des collègues de l'auteur (« few if any subjects would go beyond […] Very Strong Shock »). Le sondage de psychiatres date du livre de 1974 et porte sur une autre variante. Burger (2009) non ouvert ; il ne sert pas l'explication : à retirer.
Source à afficher : FR : Milgram (1963), « Behavioral Study of Obedience », Journal of Abnormal and Social Psychology, 67 / EN : Milgram (1963), “Behavioral Study of Obedience”, Journal of Abnormal and Social Psychology, 67

```
explication FR : 26 participants sur 40 ont obéi jusqu'au bout, croyant infliger des chocs dangereux ; en réalité, aucun choc n'était donné. Interrogés par Milgram, des étudiants en psychologie prédisaient en moyenne environ 1 % d'obéissance totale. Le taux varie fortement selon les conditions.
explication EN : 26 participants out of 40 obeyed to the end, believing they were inflicting dangerous shocks; in reality, no shock was given. Asked by Milgram, psychology students predicted that on average about 1% would obey fully. The rate varies greatly with the conditions.
```

## vf-angle-mort-majorite

- Affirmation (VRAIE) : La plupart des gens se jugent moins influencés par les biais de jugement que les autres.
- Explication : C'est l'angle mort des biais : on voit les biais chez les autres plus facilement que chez soi. Nos propres raisons nous paraissent objectives, celles des autres moins. L'effet est retrouvé dans de nombreuses études.
- Source actuelle : Pronin, Lin et Ross (2002), Personality and Social Psychology Bulletin, 28 ; Scopelliti et al. (2015), Management Science, 61

Contre-vérification : VALIDÉ. Lu (résumés Crossref) : Pronin, Lin et Ross (2002), Personality and Social Psychology Bulletin, 28(3), 369-381, doi:10.1177/0146167202286008 (trois enquêtes : les gens se jugent moins sujets à divers biais que « l'Américain moyen », leurs camarades de séminaire et les autres voyageurs d'un aéroport ; leurs propres attributions leur semblent objectives, celles de leurs pairs biaisées) ; Scopelliti et al. (2015), Management Science, 61(10), 2468-2486, doi:10.1287/mnsc.2014.2096. Indépendant : https://www.cmu.edu/news/stories/archives/2015/june/bias-blind-spot.html (Carnegie Mellon : « only one adult out of 661 said that he/she is more biased than the average person »).
Source à afficher : FR : Pronin, Lin et Ross (2002), Personality and Social Psychology Bulletin, 28 ; Scopelliti et al. (2015), Management Science, 61 / EN : Pronin, Lin and Ross (2002), Personality and Social Psychology Bulletin, 28; Scopelliti et al. (2015), Management Science, 61
