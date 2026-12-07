# Propositions : statuts des citations, décès par jour, son dans l'eau (7 décembre 2026)

> **Bilan de la contre-vérification (7 décembre 2026, agent `verificateur-sources`)** : 11 éléments examinés
> (A, B1 à B8, C, D). **8 VALIDÉ** (A, B2 king-arc, B3 roosevelt-baton, B4 einstein-des, B5 newton, B7 franklin-temps,
> B8 inchangés et watson-ordinateurs, C décès), **3 À CORRIGER** (B1 churchill, B6 sagan-preuves, D son-eau),
> **0 REJETÉ**. Les blocs de code des éléments à corriger sont déjà corrigés. Cas les plus discutables : B1 (le statut
> « Empruntée » ne tient, selon la règle de la section A, que par une trace antérieure de 1946 relevée par Quote
> Investigator seul), B5 et B6 (cas limites Authentique / Empruntée, tranchables par le propriétaire ; les faits sont
> établis).

Suite des constats « à trancher par le propriétaire » de `tests/clarte-ateliers.md` (§ 1.6 et dernière section),
après les décisions du propriétaire du 7 décembre 2026. Rien n'est appliqué dans `static/`.
**À contre-vérifier par l'agent `verificateur-sources` avant toute intégration.**
Traductions françaises : les miennes, faites sur le texte d'origine, sauf mention.

---

## A. Les quatre statuts de l'atelier « Qui l'a vraiment dit ? »

### État actuel

`static/experiences.js` (atelier `citations`) :
`["authentique", "Authentique : bien de cet auteur"], ["deformee", "Déformée : l'original est différent"],
["apocryphe", "Inventée ou mal attribuée"]` ; `static/app.js` (défi) : `Authentique`, `Déformée`,
`Inventée ou mal attribuée`, consigne « Cette citation est-elle authentique, déformée ou inventée ? ».

### Proposition : définitions (une phrase de consigne affichée sous la question, ou dans l'explication de fin)

| id | Libellé FR (bouton) | Définition FR | Libellé EN | Définition EN |
|---|---|---|---|---|
| `authentique` | Authentique | Il l'a dite ou écrite, à peu près en ces mots, et la formule est de lui, même si l'idée est plus ancienne. | Authentic | They said or wrote it, in roughly these words, and the wording is theirs, even if the idea is older. |
| `empruntee` (nouveau) | Empruntée | Il l'a bien dite ou écrite, mais la formule existait avant lui : il citait quelqu'un, un proverbe ou un mot qui circulait déjà. | Borrowed | They did say or write it, but the wording existed before them: they were quoting someone, a proverb or a saying already in circulation. |
| `deformee` | Déformée | La phrase vient d'une phrase qu'il a réellement dite ou écrite, mais raccourcie, retouchée ou changée de sens. | Distorted | The line comes from something they really said or wrote, but shortened, reworded or changed in meaning. |
| `apocryphe` | Inventée ou mal attribuée | Elle ne vient d'aucune phrase de lui : quelqu'un d'autre l'a écrite, parfois pour le résumer, ou on ne sait pas d'où elle vient. | Made up or misattributed | It does not come from anything they said: someone else wrote it, sometimes to sum them up, or no one knows where it comes from. |

**Frontière Déformée / Inventée** : on peut montrer la phrase de l'auteur dont la version qui circule est tirée
(Déformée), ou non (Inventée ou mal attribuée). Une paraphrase écrite par un tiers, même fidèle à l'idée, est
« Inventée ou mal attribuée » (Voltaire résumé par Evelyn Beatrice Hall, Darwin par Leon Megginson, Aristote par
Will Durant) ; une phrase réelle de l'auteur, abrégée ou retouchée, est « Déformée » (Machiavel, Gandhi, Planck,
Lavoisier, Camus, Twain).

**Frontière Authentique / Empruntée** : la formule (l'image et ce qu'elle dit, à peu près dans ces mots) se
trouve-t-elle chez quelqu'un d'autre avant l'auteur ? Une idée plus ancienne exprimée par l'auteur dans ses propres
mots reste « Authentique » (Marx et l'opium, Kant et son commentaire de « Sapere aude », Boileau après Horace).
La simple affirmation de l'auteur qu'il cite un proverbe ne suffit pas : il faut une trace antérieure (voir
Roosevelt).

**Règle de priorité** : si la version qui circule n'est pas celle que l'auteur a dite, « Déformée » l'emporte sur
« Empruntée » (Deng : proverbe repris, mais le chat jaune est devenu blanc).

Libellés de verdict : « Empruntée. » / « Borrowed. » (en plus des trois actuels). Consigne du défi (`app.js`) :
« Cette citation est-elle authentique, empruntée, déformée ou inventée ? » / « Is this quotation authentic,
borrowed, distorted or made up? ». Résumé de l'atelier : « authentiques, empruntées, déformées ou inventées ? ».

Points d'intégration (pour mémoire, non faits) : `statuts` et `verdicts` de `static/experiences.js`, `statuts` et
consigne de `static/app.js` (défi : la bonne réponse est recalculée par `statut`, les défis partagés restent
cohérents, mais ils montreront quatre options), en-tête du stock `CITATIONS` dans `static/jeux-donnees.js`,
dictionnaires `static/en/dico-experiences.js` et `static/en/dico-app.js`, puis `tests/en/extraire.py --manquants`,
`ajouter.py`, `controle.py`.

Contre-vérification : VALIDÉ. Définitions cohérentes et sans prise de parti ; les quatre catégories ne se
recouvrent pas grâce aux deux frontières et à la règle de priorité. Une seule réserve, appliquée en B1 : la règle « il
faut une trace antérieure » s'impose aussi à Churchill (qui, comme Roosevelt, dit seulement citer un mot connu). Le
statut `empruntee` de Churchill ne tient que grâce au rapport de mai 1946 trouvé par Quote Investigator (voir B1).
Machiavel relu sur it.wikisource (Il Principe, Capitolo XVIII) : « si guarda al fine. […] i mezzi saranno sempre
giudicati onorevoli » y figure.

---

## B. Citations revérifiées

### B1. `churchill` : Authentique → **Empruntée**

État actuel : `statut: "authentique"`, explication « Churchill l'a bien dite à la Chambre des communes, en novembre
1947… en la présentant comme un mot déjà connu […] Son véritable auteur reste inconnu. »

Proposition :

```js
  { id: "churchill", niveau: 2, texte: "La démocratie est le pire des régimes, à l'exception de tous les autres.", auteur: "Winston Churchill", statut: "empruntee",
    explication: "Churchill l'a bien dite à la Chambre des communes, le 11 novembre 1947, mais en la présentant comme un mot déjà connu : « On a dit que la démocratie est la pire forme de gouvernement, à l'exception de toutes les autres qui ont été essayées de temps à autre. » Son premier auteur reste inconnu : on la trouve déjà, sans nom d'auteur, dans un rapport sur l'éducation des adultes en Nouvelle-Écosse, en mai 1946." },
```

EN : “Churchill did say it in the House of Commons, on 11 November 1947, but he presented it as a remark already
known: ‘It has been said that democracy is the worst form of Government except all those other forms that have been
tried from time to time.’ Its first author remains unknown: it already appears, unattributed, in a report on adult
education in Nova Scotia, in May 1946.”

Sources lues (7 décembre 2026) :
- Primaire : Hansard, HC Deb 11 November 1947, vol 444, c. 207,
  https://api.parliament.uk/historic-hansard/commons/1947/nov/11/parliament-bill : « Indeed, it has been said that
  democracy is the worst form of Government except all those other forms that have been tried from time to time ».
- Secondaire : Richard Langworth, https://richardlangworth.com/worst-form-of-government : Churchill l'a dite, mais
  citait « an unknown predecessor » ; aucune source antérieure identifiée.

Contre-vérification : À CORRIGER. Hansard relu (col. 207, « Indeed, it has been said that democracy is the worst form
of Government… ») et Langworth relu (« quoting an unknown predecessor »). Mais « Personne n'a retrouvé qui l'avait dit
avant lui » laissait croire qu'aucune trace antérieure n'existe ; or la règle de la section A (voir Roosevelt) exige
une trace antérieure pour « Empruntée ». Quote Investigator, https://quoteinvestigator.com/2023/12/08/democracy-worst/
(lu le 7 décembre 2026), en donne une, vérifiée sur scans : Guy Henson, « A Report On Provincial Support of Adult
Education in Nova Scotia », mai 1946, annexe C du Journal of Education (Halifax), p. 25 : « it has even been called
the worst form of government, except for all others which have been tried » ; conclusion de QI : auteur premier
anonyme. Explication FR et EN corrigées ci-dessus. Réserve : cette trace de 1946 n'est confirmée que par Quote
Investigator (le rapport lui-même n'a pas été trouvé en ligne) ; si le propriétaire juge cela insuffisant, garder
`authentique` avec la seule phrase « Son premier auteur reste inconnu » (Langworth et QI concordent sur ce point).

### B2. `king-arc` : Authentique → **Empruntée**

État actuel : `statut: "authentique"`, explication qui dit déjà « Mais il citait ».

```js
  { id: "king-arc", depuis: 20781, niveau: 3, texte: "L'arc de l'univers moral est long, mais il penche vers la justice.", auteur: "Martin Luther King", statut: "empruntee",
    explication: "King l'a bien dite, notamment à Montgomery, en Alabama, le 25 mars 1965 : « Combien de temps ? Pas longtemps, car l'arc de l'univers moral est long, mais il penche vers la justice. » Mais il citait : dès 1958, il la mettait entre guillemets. Elle condense un sermon du pasteur abolitionniste Theodore Parker, publié en 1853, et circulait déjà sous cette forme, au nom de Parker, en 1918." },
```

EN : “King did say it, notably in Montgomery, Alabama, on 25 March 1965: ‘How long? Not long, because the arc of
the moral universe is long, but it bends toward justice.’ But he was quoting: as early as 1958, he put it in
quotation marks. It condenses a sermon by the abolitionist minister Theodore Parker, published in 1853, and was
already circulating in this form, under Parker's name, in 1918.”

Sources lues :
- Primaire : King Institute, Stanford, « Our God is Marching On! », https://kinginstitute.stanford.edu/our-god-marching :
  « How long? Not long, because the arc of the moral universe is long, but it bends toward justice. »
- Secondaire : Quote Investigator, https://quoteinvestigator.com/2012/11/15/arc-of-universe/ : Parker, « Ten Sermons
  of Religion » (1853) : « I do not pretend to understand the moral universe, the arc is a long one, my eye reaches but
  little ways… from what I see I am sure it bends towards justice » ; King, « Gospel Messenger », 8 février 1958,
  avec guillemets ; « Readings from Great Authors » (Dodd, Mead, 1918), au nom de Parker : « The arc of the moral
  universe is long, but it bends toward justice. »

Contre-vérification : VALIDÉ. King Institute relu (Montgomery, 25 mars 1965, phrase exacte) ; Quote Investigator relu
(Parker, « Ten Sermons of Religion », 1853 ; « The Gospel Messenger », 8 février 1958, entre guillemets ; « Readings
from Great Authors », Dodd, Mead, 1918, au nom de Parker). Source indépendante : National Park Service, « King and
Longfellow: The Power of Words », https://www.nps.gov/articles/king-and-longfellow-power-of-words.htm : King reprend
l'image d'un sermon de Parker de 1853 (« The arc is a long one. My eye reaches but little ways […] I am sure it bends
toward justice »).

### B3. `roosevelt-baton` : reste **Authentique** (explication corrigée)

État actuel : `statut: "authentique"`, explication « […] la présente lui-même comme un proverbe ».

Analyse : Roosevelt présente la formule comme un proverbe (« ouest-africain » dans sa lettre du 26 janvier 1900,
« vieux proverbe » en 1901), mais aucune trace antérieure n'a été trouvée : la Bibliothèque du Congrès tient sa
lettre de 1900 pour la première trace connue, et Wikipédia note qu'il y a « peu d'éléments » pour l'origine
ouest-africaine. Faute de trace d'un autre, « Empruntée » ne serait pas prouvé. Proposition :

```js
  { id: "roosevelt-baton", depuis: 20782, niveau: 2, texte: "Parle doucement et porte un gros bâton : tu iras loin.", auteur: "Theodore Roosevelt", statut: "authentique",
    explication: "Il la prononce le 2 septembre 1901, à la foire de l'État du Minnesota, en la présentant comme un vieux proverbe ; en 1900, dans une lettre, il la disait ouest-africaine. Mais personne n'a retrouvé ce proverbe avant lui : sa lettre de 1900 est la première trace connue de la formule." },
```

EN : “He said it on 2 September 1901, at the Minnesota State Fair, presenting it as an old proverb; in a 1900
letter, he called it West African. But no one has found this proverb before him: his 1900 letter is the earliest
known record of the phrase.”

Sources lues :
- Primaire (description de l'objet) : Library of Congress, « American Treasures », lettre de Roosevelt à Henry L.
  Sprague, 26 janvier 1900, http://web.archive.org/web/2016/http://www.loc.gov/exhibits/treasures/trm139.html :
  « This letter contains what is thought to be the first recorded use of the phrase "Speak Softly and Carry a Big
  Stick" ».
- Secondaire : Wikipédia, « Big stick ideology », https://en.wikipedia.org/wiki/Big_stick_ideology : « which
  Roosevelt claimed was a West African proverb, although there is little evidence for that » ; lettre : « I have
  always been fond of the West African proverb: 'Speak softly and carry a big stick; you will go far.' ».
- Complément (blog, non suffisant seul) : HNN, Cliopatria, https://hnn.us/blog/122533 : aucune trace avant 1900
  trouvée, « I strongly suspect he just made the thing up ».
- Discours de 1901 : sources déjà citées dans `static/jeux-donnees.js` (archive.org, « The Strenuous Life »), non
  relues ici.

Contre-vérification : VALIDÉ. Page de la Bibliothèque du Congrès relue (copie archivée, lue par curl) : « This letter
contains what is thought to be the first recorded use of the phrase "Speak Softly and Carry a Big Stick" », lettre à
Henry L. Sprague, alors gouverneur de New York. Wikipédia relue : lettre du 26 janvier 1900 (« West African
proverb »), discours du 2 septembre 1901 (« the old proverb »), « little evidence » pour l'origine ouest-africaine.
Le statut `authentique` applique correctement la règle de la section A. Nuance : la Bibliothèque du Congrès dit
« thought to be » ; « première trace connue » la rend fidèlement.

### B4. `einstein-des` : reste **Authentique** (explication corrigée)

État actuel : « Authentique sur le fond : dans une lettre à Max Born de 1926, Einstein écrit être convaincu que
« Lui ne joue pas aux dés » […] ». Le « sur le fond » laisse croire à une authenticité partielle.

Analyse : la phrase est de lui (4 décembre 1926) ; « Lui » y désigne « le Vieux » (der Alte), sa façon de nommer
Dieu. Il l'a redite avec le mot « Dieu » (conversation de 1943 rapportée par William Hermanns ; lettre à Lanczos,
1942). Rien d'emprunté, rien de déformé sur le fond comme dans la forme.

```js
    explication: "Dans une lettre à Max Born du 4 décembre 1926, Einstein écrit que la mécanique quantique ne nous rapproche guère du secret du « Vieux », et qu'il est convaincu que « Lui ne joue pas aux dés ». Le « Vieux », c'est Dieu dans sa façon de parler : il refusait l'idée que les lois de la nature soient, au fond, une affaire de probabilités." },
```

EN : “In a letter to Max Born of 4 December 1926, Einstein writes that quantum mechanics hardly brings us closer to
the secret of the ‘Old One’, and that he is convinced that ‘He does not throw dice’. The ‘Old One’ was his way of
referring to God: he rejected the idea that the laws of nature are, at bottom, a matter of probabilities.”

Sources lues :
- Wikiquote, Albert Einstein (texte allemand, d'après « The Born-Einstein Letters », 1971),
  https://en.wikiquote.org/wiki/Albert_Einstein : « Die Theorie liefert viel, aber dem Geheimnis des Alten bringt sie
  uns kaum näher. Jedenfalls bin ich überzeugt, daß der nicht würfelt. » ; variante 1943 (Hermanns) : « As I have said
  so many times, God doesn't play dice with the world. » ; lettre à Lanczos, 21 mars 1942 : « that He plays dice […] is
  something that I cannot believe for a single moment ».
- Physics Today (AIP), « Albert Einstein to Max Born », https://physicstoday.aip.org/letters/albert-einstein-to-max-born-1 :
  lettre du 4 December 1926, « the secret of the “Old One.” I, at any rate, am convinced that He is not playing at
  dice. »

Contre-vérification : VALIDÉ. Physics Today relu (lettre du 4 décembre 1926, trad. Irene Born, réf. « The
Born–Einstein Letters », p. 88 ; original à l'Université hébraïque de Jérusalem) ; Wikiquote relu (texte allemand,
variante Hermanns 1943). Source indépendante : Jim Baggott, « What Einstein meant by “God does not play dice” », Aeon,
republié sous licence libre par AlterNet, https://www.alternet.org/2018/11/what-einstein-meant-god-does-not-play-dice/ :
même passage sur « the Old One » (décembre 1926). Nuance facultative : Baggott précise que le Dieu d'Einstein est
« a God of philosophy, not religion », impersonnel ; si l'on veut éviter l'image d'un Dieu personnel, écrire « Le
« Vieux », c'est sa façon de nommer Dieu, un Dieu de philosophe plutôt que de religion : … ». La lettre à Lanczos
(1942) n'a pas été retrouvée sur la partie lue de Wikiquote, mais elle n'est pas dans l'explication proposée.

### B5. `newton` : Authentique → **Empruntée**

État actuel : `statut: "authentique"`, explication « L'image est bien plus ancienne : Jean de Salisbury l'attribue
en 1159 à Bernard de Chartres. »

Analyse : la formule (voir plus loin juché sur les épaules de géants) était proverbiale avant Newton ; un recueil de
proverbes de 1651 la donne presque mot pour mot. C'est le cas le plus discutable de la liste : Newton l'applique à
lui-même dans ses propres mots. À trancher ; ma proposition :

```js
  { id: "newton", niveau: 1, texte: "Si j'ai vu plus loin, c'est en me tenant sur les épaules de géants.", auteur: "Isaac Newton", statut: "empruntee",
    explication: "Newton l'écrit en février 1676 (1675 selon le calendrier anglais de l'époque) dans une lettre à Robert Hooke. Mais l'image était déjà proverbiale : vers 1159, Jean de Salisbury rapporte que Bernard de Chartres nous comparait à des nains juchés sur les épaules de géants, et un recueil de proverbes publié en 1651 sous le nom du poète George Herbert dit : « Un nain sur les épaules d'un géant voit le plus loin des deux. »" },
```

EN : “Newton wrote it in February 1676 (1675 by the English calendar of the time) in a letter to Robert Hooke. But
the image was already proverbial: around 1159, John of Salisbury reports that Bernard of Chartres compared us to
dwarfs perched on the shoulders of giants, and a collection of proverbs published in 1651 under the name of the
poet George Herbert says: ‘A dwarf on a giant's shoulders sees farther of the two.’”

Sources lues :
- Wikipédia, « Standing on the shoulders of giants », https://en.wikipedia.org/wiki/Standing_on_the_shoulders_of_giants :
  Metalogicon (1159) : « Bernard of Chartres used to compare us to dwarfs perched on the shoulders of giants » ;
  Newton à Hooke : « If I have seen further it is by standing on the shoulders of Giants » (réf. Turnbull,
  Correspondence of Isaac Newton, vol. 1, p. 416) ; Herbert, « Jacula Prudentum » (1651) : « A dwarf on a giant's
  shoulders sees farther of the two » ; Burton (1624) : « a dwarf standing on the shoulders of a giant may see farther
  than a giant himself ».
- Historical Society of Pennsylvania, notice de la lettre, https://digitallibrary.hsp.org/Detail/objects/9792 (vue via
  résultat de recherche, non ouverte : à ouvrir par le contre-vérificateur) ; Cambridge, « Correspondence of Isaac
  Newton », lettre datée « 5 February 1675/6 » (résultat de recherche).

Contre-vérification : VALIDÉ (statut à trancher par le propriétaire, faits établis). Wikipédia relue (Jean de
Salisbury 1159, Newton à Hooke, Burton 1624, Herbert 1651). Notice HSP : refuse l'accès (403) ; à la place, Linda Hall
Library, https://www.lindahall.org/about/news/scientist-of-the-day/isaac-newton-3/ : « On Feb. 5, 1675/76, Isaac
Newton wrote a letter […] to Robert Hooke », « If I have seen further, it is by standing on ye shoulders of giants »,
et, d'après Merton (1965), l'aphorisme « goes back to medieval times ». Proverbe de Herbert relu dans une édition
ancienne (archive.org, « The Works of George Herbert », 1859, et « The Remains… », 1841) : « A dwarf on a giant's
shoulder sees further of the two » (« shoulder » et « further » au singulier ; la traduction française n'en dépend
pas). La formule (le nain sur les épaules du géant qui voit plus loin) existait avant Newton dans des mots proches :
« Empruntée » est conforme à la frontière définie en A.

### B6. `sagan-preuves` : Authentique → **Empruntée** (cas limite)

État actuel : `statut: "authentique"`, explication « Il l'a dite dès 1977 […] L'idée est plus ancienne : Laplace… ».

Analyse : la formule presque exacte circulait avant Sagan (Truzzi, 1975-1976 ; Bayly, 1708, sous une forme proche).
Sagan ne citait personne ; il a popularisé la formule.

```js
  { id: "sagan-preuves", niveau: 2, texte: "Les affirmations extraordinaires exigent des preuves extraordinaires.", auteur: "Carl Sagan", statut: "empruntee",
    explication: "Sagan l'a dite dès 1977 et écrite dans « Broca's Brain » (1979), mais la formule circulait déjà : en 1975, dans une lettre à la revue Parapsychology Review, le sociologue Marcello Truzzi écrivait qu'« une affirmation extraordinaire exige une preuve extraordinaire ». L'idée est bien plus ancienne : Laplace écrivait que « plus un fait est extraordinaire, plus il a besoin d'être appuyé de fortes preuves »." },
```

EN : “Sagan said it as early as 1977 and wrote it in ‘Broca's Brain’ (1979), but the phrase was already in
circulation: in 1975, in a letter to the journal Parapsychology Review, the sociologist Marcello Truzzi wrote that
‘an extraordinary claim requires extraordinary proof’. The idea is much older: Laplace wrote that ‘the more
extraordinary a fact, the stronger the proof it needs’.”

Sources lues :
- Quote Investigator, https://quoteinvestigator.com/2021/12/05/extraordinary/ : Kendrick Frazier, « Science and the
  Parascience Cults », Science News, 29 mai 1976, vol. 109, n° 22, p. 347 : « extraordinary proof is necessary for
  extraordinary claims » (attribué à Truzzi) ; Truzzi, Parapsychology Review, 1975 : « Extraordinary claims require
  extraordinary proof » (QI : extrait Google Books, non vérifié) ; Sagan, Washington Post, 1977, et « Broca's Brain »,
  1979 : « extraordinary claims require extraordinary evidence » ; Bayly, « An Essay on Inspiration », 1708, p. 362 :
  « these Matters being very extraordinary, will require a very extraordinary Proof » ; Laplace, 1810.
- Seconde source indépendante : **à trouver par le contre-vérificateur** (Science News 1976 ou Wikipédia, « Sagan
  standard »). Faute de quoi, garder `authentique` avec l'explication actuelle.

Contre-vérification : À CORRIGER (statut `empruntee` gardé, explication corrigée ci-dessus). Quote Investigator relu :
Science News, 29 mai 1976, vol. 109, n° 22, p. 347 (Frazier, au nom de Truzzi) ; Washington Post, 16 décembre 1977 ;
« Broca's Brain », p. 62 ; Bayly 1708 ; Laplace, Annuaire pour 1811 (1810). Mais l'article de Science News n'est
confirmé par aucune seconde source ; la trace de 1975, elle, l'est par un article revu : Jason Deming, « Do
Extraordinary Claims Require Extraordinary Evidence? », Philosophia 44 (2016), 1319-1331,
https://pmc.ncbi.nlm.nih.gov/articles/PMC6099700 (lu le 7 décembre 2026) : « In a letter published in the journal
Parapsychology Review, Truzzi advanced the proposition that "an extraordinary claim requires extraordinary proof"
(Truzzi 1975: 24) » ; et Sagan « popularized the aphorism » en 1979. Wikipédia (« Sagan standard ») concorde
(Truzzi, Parapsychology Review, 1975). D'où la correction : Truzzi 1975, au singulier comme le cite Deming (QI, sur un
simple extrait Google Books, donne un pluriel). Statut : cas limite (Truzzi écrit « proof », Sagan « evidence » ;
Sagan ne dit pas citer), mais conforme à la frontière « à peu près dans ces mots » de la section A.

### B7. `franklin-temps` : Authentique → **Empruntée**

État actuel : `statut: "authentique"`, explication « Franklin a popularisé la maxime ; elle circulait peut-être déjà
avant lui. »

```js
  { id: "franklin-temps", niveau: 2, texte: "Le temps, c'est de l'argent.", auteur: "Benjamin Franklin", statut: "empruntee",
    explication: "« Remember that time is money » : Franklin l'écrit en 1748, dans « Conseils à un jeune artisan ». Mais la formule était imprimée dès 1719 à Londres, dans le périodique « The Free-Thinker », où une épouse répète en vain à son mari que « le temps, c'est de l'argent ». Franklin l'a popularisée, pas inventée." },
```

EN : “‘Remember that time is money’: Franklin wrote it in 1748, in ‘Advice to a Young Tradesman’. But the phrase was
already in print in London in 1719, in the periodical ‘The Free-Thinker’, where a wife tells her husband, in vain,
‘That Time is Money’. Franklin popularised it; he did not coin it.”

Sources lues :
- Quote Investigator, https://quoteinvestigator.com/2010/05/14/time-is-money/ : « In vain did his Wife inculcate to
  him, That Time is Money » (The Free-Thinker, n° 121, 18 mai 1719, p. 128) ; conclusion : Franklin n'est pas
  l'auteur de la formule.
- Wikipédia, « Time is money (aphorism) », https://en.wikipedia.org/wiki/Time_is_money_(aphorism) : même passage
  (The Free-Thinker, vol. III, 1723, p. 128) ; Franklin, « Advice to a Young Tradesman », 21 juillet 1748 (réf.
  Founders Online) : « Remember that time is money. »
- Primaire Founders Online (https://founders.archives.gov/documents/Franklin/01-03-02-0130) : ne s'ouvre pas
  (page vide) ; à ouvrir par le contre-vérificateur.

Contre-vérification : VALIDÉ. Founders Online reste fermé aux robots (défi pare-feu, réponse 202 vide) ; la date et
la phrase de Franklin (21 juillet 1748, « Remember that time is money ») sont confirmées par deux sources concordantes
qui la citent : Quote Investigator (d'après « Works of the Late Doctor Benjamin Franklin », Dublin, 1793, p. 188) et
Wikipédia (d'après Founders Online). Source primaire de 1719 relue moi-même : « The Free-Thinker », vol. III, Londres,
1723, n° 121 (daté du 18 mai 1719), p. 128, texte intégral sur archive.org (identifiant
`bim_eighteenth-century_1723_3`) : « In vain did his Wife inculcate to him, That Time is Money: He had too much Wit to
apprehend her » (l'épouse d'un cordonnier).

### B8. Citations relues, statut inchangé

| id | Statut | Raison au regard des définitions | Changement d'explication |
|---|---|---|---|
| `kant` | Authentique | « Sapere aude » vient d'Horace, mais le reste est le commentaire de Kant, dans ses mots. | Aucun |
| `edison-genie` | Authentique | Les versions antérieures (1898) sont déjà de lui. | Aucun |
| `marx` | Authentique | L'image de l'opium circulait (Heine, Hess), pas la formule. | Aucun (remarque non sourcée ici) |
| `deng-chat` | Déformée | Proverbe repris, mais le chat jaune est devenu blanc : règle de priorité. | Aucun |
| `lavoisier` | Déformée | Reformulation de sa propre phrase. | Aucun |
| `machiavel` | Déformée | Tirée du chapitre XVIII : « si guarda al fine. […] i mezzi saranno sempre giudicati onorevoli » (it.wikisource, Il Principe, cap. XVIII, lu le 7 décembre 2026). | Aucun |
| `voltaire`, `darwin`, `aristote-habitude`, `platon-guerre` | Inventée ou mal attribuée | Phrases écrites par un tiers (Hall, Megginson, Durant, Santayana), pas tirées d'une phrase de l'auteur. | Aucun |
| `watson-ordinateurs` | Inventée ou mal attribuée | La phrase déformée est celle de son fils, pas la sienne : rien d'approchant chez Watson père. | Voir ci-dessous |

`watson-ordinateurs`, seule retouche (pour lever l'ambiguïté signalée par `tests/clarte-ateliers.md`) : remplacer
« Selon IBM, elle déforme une phrase de Thomas J. Watson Jr. aux actionnaires » par « Selon IBM, elle déforme une
phrase de son fils, Thomas J. Watson Jr., aux actionnaires » ; EN : « According to IBM, it distorts a remark by his
son, Thomas J. Watson Jr., to shareholders ». (Filiation : fait notoire, à confirmer sur la source IBM déjà citée.)

Contre-vérification : VALIDÉ (tableau et retouche). Filiation confirmée : Wikipédia, « Thomas J. Watson Jr. » (« The
son of IBM Corporation founder Thomas J. Watson ») et IBM, https://www.ibm.com/history/thomas-watson-jr (Watson père
nomme son fils président). Quote Investigator relu : FAQ d'IBM de 2002, assemblée du 28 avril 1953, IBM 701, cinq
commandes attendues, dix-huit obtenues. Machiavel relu (voir A). Les autres lignes du tableau ne changent rien au
site et n'ont pas été revérifiées ici.

---

## C. Décès dans le monde : FERMI `deces-jour` et MONDE `deces` (`static/jeux-donnees.js`)

### État actuel

- FERMI `deces-jour` (ligne 1410) : `v: 167000`, `source: "61 millions de décès en 2023 (OMS)"` ; facteurs (ligne
  1478) : « Décès par an dans le monde », `61e6`, « OMS, 2023 ».
- MONDE `deces` (ligne 297, et non `chiffres.js`) : « Environ 61 millions en 2024 : 7,6 décès pour 1 000 habitants,
  sur 8,14 milliards d'habitants. […] (ONU, World Population Prospects, via la Banque mondiale ; calcul du site). »

### Vérification

- OMS, fiche « The top 10 causes of death », https://www.who.int/news-room/fact-sheets/detail/the-top-10-causes-of-death :
  « In 2023, the 10 leading causes of death accounted for 33 million deaths, or 54% of the total 61 million deaths
  worldwide. » Les Global Health Estimates couvrent 2000-2023 : 2023 est la dernière année.
- ONU, World Population Prospects 2024, via Banque mondiale (API lue le 7 décembre 2026, mise à jour du
  11 novembre 2026), monde : taux brut de mortalité 7,589 ‰ (2023) et 7,551 ‰ (2024) ; population 8 062 923 417 (2023)
  et 8 140 897 523 (2024). Calcul : 61,2 millions (2023), 61,5 millions (2024).
- ONU, WPP 2024, nombre de décès, via Our World in Data, https://ourworldindata.org/grapher/number-of-deaths
  (« UN, World Population Prospects (2024) ») : monde 2023 : 61 651 610.
- 2024 est, dans WPP 2024, la première année de projection (variante moyenne), et non une estimation (présentation
  UN DESA, « estimates 1995-2023, projections 2024-2100 », vue en résultat de recherche ; à confirmer). Pas de
  WPP 2026 trouvée.

Conclusion : les deux sources concordent (61 millions pour l'OMS, 61,2 à 61,7 millions pour l'ONU en 2023). La
dernière année **estimée** commune est 2023. Proposition : une seule année et deux sources pour les deux usages.

### Proposition

FERMI `deces-jour` : `v: 167000` inchangé (61 × 10⁶ / 365 = 167 123).

```js
  { id: "deces-jour", niveau: 2, q: "Nombre de décès par jour dans le monde", v: 167000, source: "61 millions de décès en 2023 (OMS ; ONU : 61,7 millions)" },
  // facteurs
    ["Décès par an dans le monde", 61e6, "OMS, 2023 ; l'ONU en compte 61,7 millions"],
```

EN : “61 million deaths in 2023 (WHO; UN: 61.7 million)” ; “WHO, 2023; the UN counts 61.7 million”.

MONDE `deces` :

```js
    explication: "Environ 61 millions en 2023 selon l'OMS, 61,7 millions selon l'ONU : environ 7,6 décès pour 1 000 habitants. Il naît environ deux fois plus de bébés (OMS, Global Health Estimates ; ONU, World Population Prospects 2024).", public: null },
```

EN : “About 61 million in 2023 according to the WHO, 61.7 million according to the UN: about 7.6 deaths per 1,000
people. About twice as many babies are born (WHO, Global Health Estimates; UN, World Population Prospects 2024).”

Variante si l'on préfère l'année la plus récente : « Environ 61,5 millions en 2024 (projection de l'ONU, World
Population Prospects 2024, via la Banque mondiale ; calcul du site) » et Fermi `v: 168000` (61,5 × 10⁶ / 365 =
168 493). Je la déconseille : 2024 est une projection et l'OMS ne va pas au-delà de 2023.

Contre-vérification : VALIDÉ (proposition principale, année 2023). OMS relue (fiche datée du 2 octobre 2026) :
« 54% of the total 61 million deaths worldwide » en 2023. Our World in Data relu (fichier CSV et métadonnées) : monde
2023 = 61 651 610 décès, série « Variant: estimates », « timespan 1950-2023 », citation « UN, World Population Prospects
(2024) ». Banque mondiale (API, mise à jour du 11 novembre 2026) : 7,589 ‰ et 8 062 923 417 habitants en 2023 (calcul :
61,2 millions) ; nota : cet indicateur de la Banque mondiale mêle WPP et statistiques nationales, d'où l'écart avec
les 61,7 millions de WPP. 2024 comme année de projection : confirmé par la présentation de l'ONU (UN DESA, Population
Division, WPP 2024, Menozzi), texte du PDF lu : « estimates, 1995-2023, and projections (medium scenario), 2024-2100 »,
et par la série OWID « estimates » qui s'arrête en 2023. Réponse juste (« environ 60 millions ») sans ambiguïté ;
distracteurs (6 et 300 millions) faux d'un facteur 10 et 5. Fermi : 61 × 10⁶ / 365 = 167 123, `v: 167000` juste. Dans
le commentaire de source de `static/`, noter « ONU via Our World in Data, qui cite WPP 2024 ».

---

## D. VRAI_FAUX `son-eau` (`static/jeux-donnees.js`, ligne 826)

### État actuel

`explication: "Il s'y propage beaucoup plus vite que dans l'air."` (EN : “It travels much faster in water than in
air.”) ; `source: "NOAA, National Ocean Service, « How far does sound travel in the ocean? »"`.

La page citée (https://oceanservice.noaa.gov/facts/sound.html) ne donne aucun chiffre : « sound moves at a much
faster speed in the water than in air ». Il faut une autre page NOAA.

### Proposition

```js
  { id: "son-eau", niveau: 1, texte: "Le son se propage plus vite dans l'eau que dans l'air.", vrai: true,
    explication: "Environ 1 500 mètres par seconde dans l'eau, contre 340 dans l'air : plus de quatre fois plus vite, parce que les propriétés mécaniques de l'eau diffèrent de celles de l'air.", source: "NOAA, Ocean Exploration, « Understanding Ocean Acoustics »" },
```

EN : “About 1,500 metres per second in water, against 340 in air: more than four times faster, because the mechanical
properties of water differ from those of air.” ; source : “NOAA, Ocean Exploration, ‘Understanding Ocean Acoustics’”.

Sources lues :
- Primaire : NOAA Ocean Exploration, « Sounds in the Sea 2001 », page « acoustics », archivée le 26 décembre 2023,
  http://web.archive.org/web/20231226095320/https://oceanexplorer.noaa.gov/explorations/sound01/background/acoustics/acoustics.html
  (l'adresse d'origine renvoie aujourd'hui une erreur 404) : « Sound moves at a faster speed in water (1500
  meters/sec) than in air (about 340 meters/sec) because the mechanical properties of water differ from air. »
- La raison reprend la page mot pour mot (« mechanical properties ») ; « moins compressible », plus parlant, n'est
  pas dans la page et n'est donc pas proposé. Le titre exact de la page source est à relire.
- DOSITS (université de Rhode Island) donne les mêmes valeurs selon un résultat de recherche, mais la page refuse
  l'accès (403).

Contre-vérification : À CORRIGER (titre de la source, corrigé dans le bloc ci-dessus ; adresse vivante). Le titre
exact de la page est « Understanding Ocean Acoustics » (titre `h1`) ; « Ocean Acoustics » n'est que le libellé du
lien de menu. La page n'a pas disparu : NOAA la sert toujours, à l'identique, à
https://archive.oceanexplorer.noaa.gov/explorations/sound01/background/acoustics/acoustics.html (réponse 200, lue
le 7 décembre 2026, même phrase « Sound moves at a faster speed in water (1500 meters/sec) than in air (about 340
meters/sec) because the mechanical properties of water differ from air ») : noter cette adresse dans le commentaire de
source plutôt que la copie de la Wayback Machine. Source indépendante : NOAA, National Ocean Service, fiche « Basics of
Underwater Sound » (PEIS), https://cdn.oceanservice.noaa.gov/oceanserviceprod/about/environmental-compliance/final-fact-sheets/NOS%20Final%20PEIS_Fact%20Sheet_Basics%20of%20Underwater%20Sound.pdf :
« Sound also generally travels over four times faster in seawater compared to in air. Speed of Sound in Air: 340
meters per second […] Speed of Sound in Seawater: 1,500 m/s ». « Plus de quatre fois » : 1 500 / 340 = 4,4, juste.

---

## Écartés

(aucun pour l'instant)
