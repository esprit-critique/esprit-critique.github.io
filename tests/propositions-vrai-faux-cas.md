# Propositions : « Vrai ou faux » sur des cas célèbres de biais et de sophismes

> **Bilan de la contre-vérification (4 décembre 2026, agent `verificateur-sources`)** : 8 éléments examinés ;
> 0 validé tel quel, 7 à corriger (corrections faites dans chaque bloc « Version corrigée »), 1 rejeté (VF7 Milgram,
> doublon du Grand test). Aucune « fiche liée » proposée par l'auteur n'était appuyée par une source sérieuse, sauf
> Challenger (`biais:pensee-groupe`) : les six autres passent « sans fiche liée » (il n'existe pas de fiche « effet du
> témoin » dans `donnees.js`). Niveaux : VF5 et VF8 passent de 3 à 2 (l'en-tête du stock réserve le niveau 3 aux
> comparaisons et aux chiffres contre-intuitifs). Points les plus délicats : VF1 (récit de 1964 contesté, détails
> encore discutés), VF6 (historiographie de Semmelweis nuancée).

Rédigé le 4 décembre 2026, à la demande du propriétaire : faire entrer des événements historiques liés aux biais et
aux sophismes dans les ateliers existants, pour étonner et cultiver. Atelier visé : « Vrai ou faux » (`VRAI_FAUX`,
`static/jeux-donnees.js`), stock tiré chaque jour : chaque élément recevra `depuis:` au collage.

Format de chaque élément : affirmation, vrai ou faux, explication (2 à 4 phrases), source, fiche liée (la notion que le
cas illustre, citée dans l'explication). Critère : faits vérifiés sur la source primaire, ou deux sources secondaires
sérieuses ; lien avec la notion publié par une source sérieuse. Sources primaires **non ouvertes** par l'auteur :
contre-vérification par l'agent `verificateur-sources` avant tout collage.

Doublons vérifiés : aucun de ces cas n'est déjà dans `VRAI_FAUX` (Einstein et les mathématiques y est déjà).

---

## VF1 genovese (niveau 2) : FAUX

- Affirmation : En 1964, à New York, 38 voisins ont vu Kitty Genovese se faire poignarder sans rien faire.
- Explication : Le chiffre vient d'un article du New York Times. Les enquêtes ultérieures montrent que peu de témoins
  ont vu l'agression, que certains ont appelé la police et qu'une voisine est venue auprès d'elle. Le récit, devenu la
  « parabole des 38 témoins », a pourtant lancé les recherches sur l'effet du témoin (Darley et Latané, 1968).
- Source : Manning, Levine et Collins, « The Kitty Genovese murder and the social psychology of helping: The parable of
  the 38 witnesses », American Psychologist 62 (2007) ; note de la rédaction du New York Times (2016) à la nécrologie de
  Winston Moseley.
- Fiche liée : `biais:temoin` (à vérifier : l'identifiant de la fiche « effet du témoin », s'il existe).
- À vérifier : « peu de témoins ont vu », « certains ont appelé », la voisine (Sophia Farrar) ; date (13 mars 1964).

**Contre-vérification : À CORRIGER.** Le fait principal tient : le chiffre de 38 témoins passifs, lancé par le New York
Times en 1964, est contredit par les enquêtes ultérieures (Manning, Levine et Collins, 2007 : aucune preuve de 38
témoins, ni qu'ils aient vu le meurtre, ni qu'ils soient restés inactifs). Article de 2007 non lisible (PDF illisible
par l'outil) : vérifié via BPS Research Digest (Jarrett, 23 octobre 2007), qui cite Manning et al. (le substitut du
procureur Skoller : « about half a dozen » témoins ayant vu quelque chose d'utilisable ; un témoin dont le père a
appelé la police) et via Wikipedia (en), « Murder of Kitty Genovese » (13 mars 1964 ; Sophia Farrar l'a tenue dans ses
bras jusqu'à l'arrivée de l'ambulance ; note de la rédaction du NYT de 2016 : le récit « grossly exaggerated the
number of witnesses and what they had perceived »). Farrar confirmée aussi par Newser (3 septembre 2020), qui cite la
nécrologie du NYT. Corrections : « certains ont appelé la police » devient « au moins un a appelé » (le moment et le
nombre des appels restent discutés) ; préciser « vu une partie » ; pas de fiche « effet du témoin » dans
`donnees.js` : sans fiche liée. La page du NYT de 2016 n'a pas pu être ouverte (accès refusé) : l'aveu du journal, connu par la seule Wikipedia, est retiré de l'explication.

Version corrigée :

```js
// Vérifié le 4 décembre 2026 via https://bps.org.uk/research-digest/truth-behind-story-kitty-genovese-and-bystander-effect
// et https://en.wikipedia.org/wiki/Murder_of_Kitty_Genovese, qui citent Manning, Levine et Collins (2007)
{ id: "genovese", depuis: /* au collage */, niveau: 2, texte: "En 1964, à New York, 38 voisins ont vu Kitty Genovese se faire poignarder sans rien faire.", vrai: false,
  explication: "Le chiffre vient d'un article du New York Times de 1964. Les enquêtes ultérieures montrent que peu de témoins ont vu une partie de l'agression, qu'au moins un a appelé la police et qu'une voisine, Sophia Farrar, est restée auprès d'elle jusqu'à l'arrivée des secours. Ce récit, devenu une « parabole », a pourtant inspiré les recherches sur l'effet du témoin.", source: "Manning, Levine et Collins, « The Kitty Genovese murder and the social psychology of helping: The parable of the 38 witnesses », American Psychologist, 2007" },
```

Fiche liée : sans fiche liée.

## VF2 guerre-des-mondes (niveau 2) : FAUX

- Affirmation : La « Guerre des mondes » d'Orson Welles, diffusée à la radio en 1938, a provoqué une panique dans tous
  les États-Unis.
- Explication : Très peu d'Américains écoutaient l'émission, et les récits de panique viennent surtout des journaux du
  lendemain, qui voulaient discréditer la radio, leur concurrente. Une étude de 1940 (Cantril) a gonflé le phénomène.
- Source : Pooley et Socolow, « The myth of the War of the Worlds panic », Slate, 28 octobre 2013 ; W. Joseph Campbell,
  Getting It Wrong (University of California Press, 2010), chapitre 2.
- Fiche liée : à choisir (biais de disponibilité ? cascade de disponibilité ?) ; si aucun lien publié avec une notion du
  site, REJETER.
- À vérifier : audience mesurée (sondage C. E. Hooper : 2 % des ménages interrogés ?), rôle des journaux.

**Contre-vérification : À CORRIGER.** Source lue : Pooley et Socolow, Slate, 28 octobre 2013 (sondage C. E. Hooper
auprès de 5 000 foyers le soir même : « Only 2 percent » citent l'émission de Welles ; les journaux, privés de
recettes publicitaires par la radio, s'en servent pour la présenter comme irresponsable ; Cantril, 1940, estime à
environ un million les auditeurs « effrayés », sur un sondage dont il reconnaît lui-même l'audience « over 100 per
cent higher than any other known measure »). Source indépendante lue : Michigan Public, entretien avec l'historien
A. Brad Schwartz (Broadcast Hysteria, 2015) : la peur du public a été « greatly exaggerated by the news media », mais
« the hysteria existed but it was smaller than people tend to think ». Correction : dire que certains auditeurs ont
bien eu peur (sinon l'explication surcorrige), et présenter le motif des journaux comme une analyse d'historiens.
Aucune source sérieuse ne relie ce cas à une fiche du site : sans fiche liée. Le livre de Campbell n'a pas été ouvert :
le retirer de la source.

Version corrigée :

```js
// Sources lues le 4 décembre 2026 : https://slate.com/culture/2013/10/orson-welles-war-of-the-worlds-panic-myth-the-infamous-radio-broadcast-did-not-cause-a-nationwide-hysteria.html ;
// https://www.michiganpublic.org/post/panic-streets-how-orson-welles-1938-war-worlds-broadcast-really-went-down
{ id: "guerre-des-mondes", depuis: /* au collage */, niveau: 2, texte: "« La Guerre des mondes » d'Orson Welles, diffusée à la radio en 1938, a provoqué une panique dans tous les États-Unis.", vrai: false,
  explication: "Le soir de l'émission, un sondage auprès de 5 000 foyers n'en trouve que 2 % à l'écoute. Certains auditeurs ont bien cru à une invasion, mais les récits de panique générale viennent surtout des journaux du lendemain, qui cherchaient, selon des historiens, à discréditer la radio, leur concurrente.", source: "Pooley et Socolow, « The myth of the War of the Worlds panic », Slate, 2013 ; A. Brad Schwartz, « Broadcast Hysteria », 2015" },
```

Fiche liée : sans fiche liée.

## VF3 krach-suicides (niveau 2) : FAUX

- Affirmation : Le krach boursier d'octobre 1929 a été suivi d'une vague de suicides de financiers sautant par les
  fenêtres de Wall Street.
- Explication : L'économiste John Kenneth Galbraith a montré que cette « vague » fait partie de la légende : le taux de
  suicide à New York n'a pas bondi dans les semaines suivant le krach. Quelques cas spectaculaires, très racontés, ont
  suffi à créer l'image.
- Source : J. K. Galbraith, The Great Crash 1929 (1955), chapitre 7 ; statistiques de mortalité de la ville de New York.
- Fiche liée : `biais:disponibilite` (heuristique de disponibilité : quelques cas frappants font croire à une vague).
- À vérifier : la formulation de Galbraith (« part of the legend ») et les chiffres qu'il donne ; lien publié avec la
  disponibilité, sinon garder sans lien ou REJETER.

**Contre-vérification : À CORRIGER.** Source primaire lue (texte intégral, archive.org, « The Great Crash 1929 »,
chapitre « Aftermath I », p. 131-133) : « In the United States the suicide wave that followed the stock market crash
is also a part of the legend of 1929. In fact, there was none. » Les chiffres mensuels de Galbraith portent sur
**tous les États-Unis**, pas sur New York : 1 331 suicides en octobre 1929 et 1 344 en novembre, moins que tous les
autres mois sauf janvier, février et septembre ; les mois d'été étaient plus élevés. Pour New York, il ne donne que des
taux annuels (17,0 pour 100 000 en 1929, contre 15,7 en 1928), proches de la tendance nationale. Il note aussi que
peu de suicidés ont sauté d'une fenêtre. L'explication de l'auteur (« le taux de suicide à New York n'a pas bondi
dans les semaines suivant le krach ») attribue à Galbraith une mesure qu'il ne donne pas : corrigée. Source
indépendante lue : Saturday Evening Post, « 6 Myths about the Stock Market Crash of 1929 » (2019), qui cite Galbraith
et relève quelques cas réels à New York. Galbraith ne parle pas d'heuristique de disponibilité et aucune source
sérieuse trouvée ne fait le lien : sans fiche liée.

Version corrigée :

```js
// Source lue le 4 décembre 2026 : https://archive.org/details/the-great-crash-of-1929-john-kenneth-galbraith (chap. « Aftermath I ») ;
// https://www.saturdayeveningpost.com/2019/10/6-myths-about-the-stock-market-crash-of-1929/
{ id: "krach-suicides", depuis: /* au collage */, niveau: 2, texte: "Le krach boursier d'octobre 1929 a été suivi d'une vague de suicides de financiers sautant par les fenêtres de Wall Street.", vrai: false,
  explication: "L'économiste John Kenneth Galbraith a montré que cette vague fait partie de la légende : aux États-Unis, octobre et novembre 1929 comptent moins de suicides que la plupart des autres mois de l'année. Quelques suicides, très racontés par les journaux, ont suffi à créer l'image, et peu d'entre eux étaient des chutes d'une fenêtre.", source: "J. K. Galbraith, « The Great Crash 1929 », 1955, chapitre « Aftermath I »" },
```

Fiche liée : sans fiche liée.

## VF4 hans (niveau 1) : FAUX

- Affirmation : Au début du XXe siècle, à Berlin, le cheval Hans le Malin savait compter.
- Explication : En 1907, le psychologue Oskar Pfungst montre que Hans réagissait à des signes involontaires de son
  maître et des spectateurs (un léger mouvement de tête quand il atteignait le bon nombre de coups de sabot). Hans
  échouait dès que personne autour de lui ne connaissait la réponse. On parle depuis d'« effet Hans le Malin ».
- Source : O. Pfungst, Das Pferd des Herrn von Osten (Der kluge Hans) (1907) ; trad. anglaise 1911.
- Fiche liée : `biais:confirmation` ou une fiche sur les attentes de l'observateur (à choisir parmi les fiches).
- À vérifier : année, détails de l'expérience de Pfungst ; nom du maître (Wilhelm von Osten).

**Contre-vérification : À CORRIGER.** Source primaire lue : Pfungst, « Clever Hans (The horse of Mr. von Osten) »,
trad. anglaise 1911 (Project Gutenberg n° 33936, copie archive.org). Le maître est bien Wilhelm von Osten, à Berlin.
Deux erreurs : 1) l'enquête de Pfungst date de 1904 (rapport du 9 décembre 1904), le livre de 1907 ; 2) Hans
échouait quand **celui qui l'interrogeait** ignorait la réponse (« when the answers were unknown to the questioner, the
horse's responses were, with only a few exceptions, quite unsuccessful »), pas seulement quand personne autour ne la
connaissait. Le signal d'arrêt est bien « a slight upward jerk of the head » du questionneur. Source indépendante lue :
Wikipedia (en), « Clever Hans » (commission de septembre 1904, publication de 1907). Aucune source sérieuse trouvée ne
relie le cas à `biais:confirmation` et le site n'a pas de fiche sur les attentes de l'observateur : sans fiche liée.
Identifiant renommé `hans-le-malin` pour éviter la confusion avec `ile-hans`.

Version corrigée :

```js
// Source lue le 4 décembre 2026 : https://archive.org/details/cleverhansthehor33936gut (Pfungst, trad. 1911) ; https://en.wikipedia.org/wiki/Clever_Hans
{ id: "hans-le-malin", depuis: /* au collage */, niveau: 1, texte: "Au début du XXe siècle, à Berlin, le cheval Hans le Malin savait compter.", vrai: false,
  explication: "En 1904, le psychologue Oskar Pfungst montre que Hans réagissait à des signes involontaires de celui qui l'interrogeait : un léger redressement de la tête quand le bon nombre de coups de sabot était atteint. Quand le questionneur ignorait la réponse, Hans se trompait presque toujours.", source: "Oskar Pfungst, « Das Pferd des Herrn von Osten (Der kluge Hans) », 1907" },
```

Fiche liée : sans fiche liée.

## VF5 rayons-n (niveau 3) : VRAI

- Affirmation : En 1903, des dizaines de chercheurs ont observé des « rayons N » qui n'existaient pas.
- Explication : Le physicien René Blondlot, à Nancy, annonce un nouveau rayonnement ; plus d'une centaine d'articles
  en décrivent les effets. En 1904, le physicien américain Robert Wood retire en secret un prisme indispensable de
  l'appareil : Blondlot continue de « voir » les rayons. On voyait ce qu'on s'attendait à voir.
- Source : R. W. Wood, « The n-rays », Nature 70, 530-531 (29 septembre 1904) ; I. M. Klotz, « The N-ray affair »,
  Scientific American 242(5), 1980.
- Fiche liée : `biais:confirmation`.
- À vérifier : nombre d'articles (« plus de 300 » selon certaines sources, « plus de 120 » selon d'autres : prendre le
  chiffre de Klotz ou de Nye, 1980) ; le prisme d'aluminium.

**Contre-vérification : À CORRIGER.** La lettre de Wood (Nature 70, 530-531, 29 septembre 1904) n'a pas pu être
ouverte (accès Nature redirigé, réimpression Skeptic refusée). Vérifié via APS News, « September 1904: Robert Wood
debunks N-rays » (2007 : annonce au printemps 1903 ; « Hundreds of papers » ; « unseen by Blondlot and his
assistant, Wood removed the crucial prism » ; « Blondlot continued to insist he saw the very same pattern ») et via
Wikipedia (en), « N ray » (environ 120 autres scientifiques, 300 articles, d'après Lagemann, American Journal of
Physics, 1977), qui citent Wood (1904). Corrections : 1) l'affirmation date tout en 1903, alors que les observations
s'étalent de 1903 à 1905 ; 2) « plus d'une centaine d'articles » sous-estime : environ 300 ; 3) niveau 2, pas 3
(ni comparaison ni chiffre contre-intuitif). Klotz (1980) n'a pas été ouvert : retiré de la source. Le lien avec
`biais:confirmation` n'est publié que par des sources faibles (sites sceptiques, magazine étudiant) : sans fiche liée.

Version corrigée :

```js
// Vérifié le 4 décembre 2026 via https://www.aps.org/apsnews/2007/08/robert-wood-debunks-nrays et https://en.wikipedia.org/wiki/N_ray,
// qui citent R. W. Wood, « The n-rays », Nature, 1904, et Lagemann, American Journal of Physics, 1977
{ id: "rayons-n", depuis: /* au collage */, niveau: 2, texte: "Au début du XXe siècle, des dizaines de scientifiques ont dit avoir observé des « rayons N », qui n'existaient pas.", vrai: true,
  explication: "En 1903, le physicien René Blondlot, à Nancy, annonce un nouveau rayonnement ; environ 300 articles en décrivent les effets. En 1904, le physicien américain Robert Wood retire en secret un prisme indispensable de l'appareil : Blondlot continue de « voir » les rayons.", source: "R. W. Wood, « The n-rays », Nature, 1904 ; APS News, « September 1904: Robert Wood debunks N-rays », 2007" },
```

Fiche liée : sans fiche liée.

## VF6 semmelweis (niveau 2) : FAUX

- Affirmation : Dès 1847, les médecins de Vienne ont adopté le lavage des mains recommandé par Ignace Semmelweis.
- Explication : Semmelweis fait chuter la mortalité des accouchées en imposant le lavage des mains au chlorure de chaux,
  mais la plupart de ses collègues rejettent son idée, qui contredit la théorie médicale de l'époque. Elle ne s'impose
  qu'après sa mort (1865), avec les travaux de Pasteur et de Lister.
- Source : Semmelweis, Die Ätiologie… (1861) ; Science History Institute, « Ignaz Semmelweis » ; Loudon, I.,
  « Ignaz Phillip Semmelweis' studies of death in childbirth », Journal of the Royal Society of Medicine 106 (2013).
- Fiche liée : `biais:perseverance` (persévérance des croyances) si une source sérieuse fait le lien ; sinon sans lien.
- À vérifier : chiffres de mortalité si on en donne ; « la plupart rejettent » (nuances historiographiques : son
  propre comportement a compté ; cf. article PubMed 30444981).

**Contre-vérification : À CORRIGER.** Sources lues : Loudon, « Ignaz Phillip Semmelweis' studies of death in
childbirth », J R Soc Med 106 (2013), PMC3807776 (lavage au chlorure de chaux imposé en mai 1847 ; mortalité de la
première clinique : 98,4 pour 1 000 naissances en 1840-1846, 12,7 en 1848 ; « few supporters » de son vivant ;
homme « complex, difficult and dogmatic » ; antisepsie de routine dans les années 1880 par la voie de Lister, qui
« had not even heard of Semmelweis ») ; source indépendante : Science History Institute, « Ignaz Semmelweis » (le
lavage obligatoire « met with resistance » ; son chef Klein, qui croyait à l'air vicié, le renvoie en 1849 ; ses
résultats ne sont acceptés qu'après sa mort, en 1865). L'affirmation est nettement fausse. Corrections : l'idée ne
s'impose pas « avec les travaux de Pasteur et de Lister » au sens où ceux-ci l'auraient reprise (Lister l'ignorait) ;
le rejet ne tient pas qu'à la théorie de l'époque (Loudon insiste sur sa personnalité) : l'explication le dit.
Aucune source sérieuse ne relie le cas à `biais:perseverance` : sans fiche liée.

Version corrigée :

```js
// Sources lues le 4 décembre 2026 : https://pmc.ncbi.nlm.nih.gov/articles/PMC3807776 ;
// https://www.sciencehistory.org/education/scientific-biographies/ignaz-semmelweis/
{ id: "semmelweis", depuis: /* au collage */, niveau: 2, texte: "Dès 1847, les médecins de Vienne ont adopté le lavage des mains recommandé par Ignace Semmelweis.", vrai: false,
  explication: "En 1847, Semmelweis impose le lavage des mains au chlorure de chaux dans son service, où la mortalité des accouchées chute. Mais il trouve peu de partisans : l'idée heurte la croyance en un air vicié, et son caractère difficile n'aide pas. L'antisepsie ne se généralise que dans les années 1880, après sa mort, par la voie de Lister.", source: "I. Loudon, Journal of the Royal Society of Medicine, 2013 ; Science History Institute, « Ignaz Semmelweis »" },
```

Fiche liée : sans fiche liée.

## VF8 challenger (niveau 3) : VRAI

- Affirmation : Six mois avant l'explosion de la navette Challenger (1986), un ingénieur avait prévenu par écrit que les
  joints pouvaient céder et causer une catastrophe.
- Explication : En juillet 1985, Roger Boisjoly, ingénieur chez Morton Thiokol, écrit que le problème des joints toriques
  pourrait mener à « une catastrophe de la plus haute gravité ». La veille du lancement, les ingénieurs recommandent de
  le reporter à cause du froid ; leur direction finit par l'autoriser.
- Source : mémo de R. Boisjoly, 31 juillet 1985 ; Report of the Presidential Commission on the Space Shuttle Challenger
  Accident (commission Rogers, 1986), chapitre V.
- Fiche liée : `biais:pensee-groupe` (pensée de groupe) ou normalisation de la déviance : lien publié à trouver ; le
  site cite déjà Challenger dans `donnees.js` : vérifier qu'il n'y a pas doublon.
- À vérifier : date du mémo, citation exacte (« a catastrophe of the highest order »).

**Contre-vérification : À CORRIGER.** Source primaire lue : rapport de la commission Rogers, volume 1, **chapitre VI**
(« An Accident Rooted in History », nasa.gov/history/rogersrep/v1ch6.htm), qui cite le mémo de Boisjoly à R. K. Lund
du 31 juillet 1985 : « The result would be a catastrophe of the highest order-loss of human life. » Source
indépendante lue : National Archives (DocsTeach, identifiant 596263), mémo daté du 31 juillet 1985. Six mois avant le
28 janvier 1986 : exact. Corrections : chapitre VI (et non V) pour le mémo ; niveau 2 (pas un chiffre
contre-intuitif) ; fiche `biais:pensee-groupe`, déjà illustrée par Challenger dans `donnees.js` (champ `celebre`)
et reliée au cas par Moorhead, Ference et Neck, « Group decision fiascoes continue: Space shuttle Challenger and a
revised groupthink framework », Human Relations 44 (1991) (référence confirmée par plusieurs bibliographies, texte non
ouvert). Pas de doublon : la fiche raconte la veille du lancement, l'élément porte sur le mémo de 1985.

Version corrigée :

```js
// Source lue le 4 décembre 2026 : https://www.nasa.gov/history/rogersrep/v1ch6.htm ; https://docsteach.org/document/memo-from-r-m-boisjoly-to-r-k-lund/
{ id: "challenger", depuis: /* au collage */, niveau: 2, texte: "Six mois avant l'explosion de la navette Challenger (1986), un ingénieur avait prévenu par écrit que les joints pouvaient céder et causer une catastrophe.", vrai: true,
  explication: "Le 31 juillet 1985, Roger Boisjoly, ingénieur chez Morton Thiokol, écrit que l'érosion des joints toriques pourrait mener à « une catastrophe de la plus haute gravité : des pertes humaines ». La veille du lancement, les ingénieurs recommandent de le reporter à cause du froid ; leur direction finit par l'autoriser.", source: "Rapport de la commission présidentielle sur l'accident de Challenger (commission Rogers), 1986, chapitres V et VI" },
```

Fiche liée : `biais:pensee-groupe`.

---

## Écartés

### VF7 milgram (niveau 2) : VRAI

- Affirmation : Dans la première expérience de Stanley Milgram (1963), près des deux tiers des participants sont allés
  jusqu'au choc maximal de 450 volts.
- Explication : 26 participants sur 40 ont obéi jusqu'au bout à l'expérimentateur, alors qu'ils croyaient infliger des
  chocs douloureux à un autre participant (un comparse, qui ne recevait rien). Le taux varie beaucoup selon les
  variantes de l'expérience.
- Source : S. Milgram, « Behavioral study of obedience », Journal of Abnormal and Social Psychology 67, 371-378 (1963).
- Fiche liée : à choisir (soumission à l'autorité, si une fiche existe ; sinon `sophismes:autorite` ne convient pas :
  pas un sophisme) ; si aucune fiche ne convient, garder sans lien.
- À vérifier : 26 sur 40 ; vérifier que l'expérience n'est pas déjà ailleurs sur le site.

**Contre-vérification : REJETÉ.** Le fait est exact (vérifié via les extraits de l'article de 1963, copie psy.miami.edu, et Scientific American : « 26 Ss obeyed the experimental
commands fully », sur 40 hommes ; confirmé par Scientific American et Britannica), mais l'élément double
`vf-milgram-deux-tiers` du Grand test (`static/grand-test-donnees.js`, « Dans la première expérience de Milgram,
environ deux participants sur trois sont allés jusqu'au choc électrique le plus fort. », vrai) et le champ `source` de
la fiche `biais:autorite` (« 65 % des participants… jusqu'à 450 volts »). Un visiteur verrait deux fois la même
question.
