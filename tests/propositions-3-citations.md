# Propositions pour le stock `CITATIONS`, lot 3 (1er décembre 2026)

But : la longueur trahissait le statut. Une règle « au-delà de 75 caractères, apocryphe ; sinon, authentique » réussit
64 % des citations, contre 53 % pour « toujours authentique » (mesure du 1er décembre 2026 sur les 87 citations :
médianes de 53 caractères pour les authentiques, 83 pour les apocryphes). Ce lot ajoute des **authentiques longues**
et des **apocryphes ou déformées courtes**, absentes du stock (`static/jeux-donnees.js`, `VRAI_FAUX` compris : la
brioche y est déjà). Traductions françaises : les miennes, faites sur le texte d'origine, sauf mention.
**À contre-vérifier par l'agent `verificateur-sources` avant toute intégration** ; `depuis:` sera posé à l'ajout.

**Bilan de la contre-vérification (1er décembre 2026, agent `verificateur-sources`) : 0 validé, 2 à corriger
(Clifford, Hume), 8 rejetés.** Six rejets (Bacon, Darwin, Montaigne, Churchill, Goebbels, François Ier) viennent
d'abord d'un défaut de vérification, pas d'une preuve de fausseté. Dans cette session, le réseau n'ouvrait que
plato.stanford.edu, iep.utm.edu, www.cnrtl.fr et pubmed. Gallica, archive.org, Wikisource, Gutenberg,
darwin-online.org.uk, davidhume.org, quoteinvestigator.com, winstonchurchill.hillsdale.edu, academie-francaise.fr,
persee.fr et les sites de presse ne s'ouvraient pas : « host not in allowed network domains ». Les deux autres rejets
(Herriot, Buffon) cumulent ce défaut et un problème de contenu. Les éléments écartés pourront être soumis de nouveau
quand ces sites seront autorisés. Contrôle des doublons fait dans `static/jeux-donnees.js` (`CITATIONS`, `VRAI_FAUX`)
et `static/grand-test-donnees.js` : aucun doublon. Le stock compte déjà deux Hume, dont « Le sage proportionne sa
croyance aux preuves », tirée de la même section X que la proposition 3 : c'est une proximité, pas un doublon.

---

## Authentiques longues

### 1. Clifford, l'éthique de la croyance

```js
  { id: "clifford-croyance", niveau: 3, texte: "Il est mal, toujours, partout et pour quiconque, de croire quoi que ce soit sur des preuves insuffisantes.", auteur: "William Kingdon Clifford (1877)", statut: "authentique",
    explication: "Principe énoncé au début de « The Ethics of Belief », article du mathématicien anglais paru en 1877 dans la Contemporary Review, juste après l'exemple de l'armateur qui laisse partir un navire douteux : « it is wrong always, everywhere, and for anyone to believe anything upon insufficient evidence »." },
  // Vérifié via https://plato.stanford.edu/entries/ethics-belief/ (§ 1.1 : article de 1877 dans la Contemporary Review, principe cité après l'exemple de l'armateur) et https://iep.utm.edu/evidentialism/ (même phrase, avec « upon »)
```

Contre-vérification : À CORRIGER. Le texte, l'auteur, l'année et la revue sont confirmés par deux encyclopédies
savantes concordantes : https://plato.stanford.edu/entries/ethics-belief/ (« published in 1877 […] in a journal
called Contemporary Review » ; « It is wrong always, everywhere, and for anyone to believe anything on insufficient
evidence ») et https://iep.utm.edu/evidentialism/ (« it is wrong always, everywhere, and for anyone to believe anything
upon insufficient evidence »). Correction : la phrase n'est pas la « conclusion » de l'article. La SEP la place dans
les premières sections, juste après l'exemple de l'armateur. L'explication est corrigée en conséquence dans le bloc
ci-dessus, et la citation anglaise suit le texte de l'IEP, sans virgule après « anyone ». Le texte original (Gutenberg,
Wikisource) n'a pas pu être ouvert dans cette session.

### 3. Hume, le témoignage et le miracle

```js
  { id: "hume-miracle", niveau: 3, texte: "Aucun témoignage ne suffit à établir un miracle, à moins que sa fausseté ne soit plus miraculeuse que le fait qu'il cherche à établir.", auteur: "David Hume (1748)", statut: "authentique",
    explication: "Maxime qui clôt la première partie de la section X, « Des miracles », de l'ouvrage paru en 1748 sous le titre « Philosophical Essays concerning Human Understanding », rebaptisé « Enquête sur l'entendement humain » en 1758 : « no testimony is sufficient to establish a miracle, unless the testimony be of such a kind, that its falsehood would be more miraculous, than the fact, which it endeavours to establish ». Le texte est légèrement abrégé, sans en changer le sens." },
  // Vérifié via https://plato.stanford.edu/entries/hume/ (EHU 10.13 ; titre de 1748 renommé en 1758), https://plato.stanford.edu/entries/miracles/ (fin de la première partie de « Of Miracles ») et https://iep.utm.edu/hume-rel/ (EHU 10.12-10.13)
```

Contre-vérification : À CORRIGER. Le texte anglais et sa place (EHU 10.13, maxime qui clôt la première partie de
« Of Miracles ») sont confirmés par https://plato.stanford.edu/entries/hume/,
https://plato.stanford.edu/entries/miracles/, https://plato.stanford.edu/entries/hume-religion/ et
https://iep.utm.edu/hume-rel/, qui sont concordants. Correction : en 1748, le titre n'était pas encore
« Enquête sur l'entendement humain ». La SEP (`entries/hume`) l'écrit : « initially appeared under the title
Philosophical Essays concerning Human Understanding — it would be renamed in a later edition of 1758 ». L'explication
est corrigée dans le bloc ci-dessus. L'abrègement de la traduction est fidèle, et le statut « authentique » est
juste. Note : c'est la troisième citation de Hume dans le stock (voir « hume » et « hume-passions »).

---

## Apocryphes et déformées courtes

Aucun élément retenu : tous écartés (voir plus bas).

---

## Écartés

### 2. Bacon, l'entendement qui s'attache à son opinion

(bloc d'origine)

```js
  { id: "bacon-entendement", niveau: 3, texte: "L'entendement humain, une fois qu'il a adopté une opinion, attire toutes les autres choses pour l'appuyer et s'accorder avec elle.", auteur: "Francis Bacon, « Novum Organum » (1620)", statut: "authentique",
    explication: "Aphorisme 46 du premier livre du « Novum Organum » (1620), écrit en latin ; la traduction anglaise courante dit : « The human understanding when it has once adopted an opinion draws all things else to support and agree with it. » C'est une description du biais de confirmation trois siècles avant son nom." },
```

Contre-vérification : REJETÉ, faute de vérification possible du texte. Deux sources lues :
https://plato.stanford.edu/entries/francis-bacon/ (« Idols of the Tribe », NO I : 41, 45-52 ; parution en
octobre 1620) et https://iep.utm.edu/bacon/ (paraphrase : « a natural inclination to accept, believe, and even prove
what we would prefer to be true »). Elles confirment l'année, le groupe d'aphorismes et l'idée, mais aucune ne cite le
passage. La recherche signale en outre que la numérotation varie selon les éditions (XLV ou XLVI). Le texte latin ou
la traduction de Spedding (Wikisource, Gutenberg, Fordham, Pitt) n'a pas pu être ouvert. À soumettre de nouveau avec
une lecture de l'édition Spedding.

### 4. Darwin, l'ignorance et l'assurance

(bloc d'origine)

```js
  { id: "darwin-ignorance", niveau: 3, texte: "L'ignorance engendre plus souvent l'assurance que ne le fait le savoir.", auteur: "Charles Darwin, « La Filiation de l'homme » (1871)", statut: "authentique",
    explication: "Introduction de « The Descent of Man » (1871) : « ignorance more frequently begets confidence than does knowledge: it is those who know little, and not those who know much, who so positively assert that this or that problem will never be solved by science »." },
```

Contre-vérification : REJETÉ, faute de vérification possible. darwin-online.org.uk, Gutenberg et archive.org ne
s'ouvraient pas. L'entrée https://iep.utm.edu/darwin/ ne contient pas la phrase, et la SEP n'a pas d'entrée
« darwin ». L'attribution est réputée authentique (elle sert d'épigraphe à Kruger et Dunning, 1999), mais cette
mémoire n'est pas une lecture. À soumettre de nouveau avec la page de darwin-online.org.uk (1871, vol. 1, p. 3).

### 5. Montaigne, quêter la vérité

(bloc d'origine)

```js
  { id: "montaigne-queter", niveau: 3, texte: "Nous sommes nés à quêter la vérité ; il appartient de la posséder à une plus grande puissance.", auteur: "Montaigne, « Essais »", statut: "authentique",
    explication: "« Essais », livre III, chapitre 8, « De l'art de conférer » (1588) : chercher la vérité est notre affaire, la détenir n'appartient qu'à plus grand que nous." },
```

Contre-vérification : REJETÉ, faute de vérification possible. https://iep.utm.edu/montaign/ et
https://plato.stanford.edu/entries/montaigne/ citent le chapitre « Of the art of discussion », mais pas ce passage.
Le TLFi (https://www.cnrtl.fr/definition/quêter) donne bien l'emploi « Quêter la vérité », sans renvoyer à Montaigne.
Restent à lire sur l'édition de 1588 ou l'exemplaire de Bordeaux (Gallica, montaigne.uchicago.edu, inaccessibles ici) :
le texte, sa présence dès 1588 et non dans un ajout manuscrit postérieur, et la graphie (« nez à quester la verité »).
L'année 1588 de l'explication n'est pas vérifiée.

### 6. « L'histoire est écrite par les vainqueurs » (Churchill)

(bloc d'origine)

```js
  { id: "churchill-vainqueurs", niveau: 2, texte: "L'histoire est écrite par les vainqueurs.", auteur: "Winston Churchill", statut: "apocryphe",
    explication: "Rien ne l'atteste chez Churchill. L'idée circulait bien avant lui, sous des formes variées ; l'attribution au Premier ministre britannique ne repose sur aucun texte ni discours retrouvé." },
```

Contre-vérification : REJETÉ, faute de vérification possible. Un constat d'absence demande une source qui a cherché :
le Churchill Project (Hillsdale College) ou Quote Investigator, inaccessibles ici. Aucune source lue ne traite cette
attribution. L'antériorité de l'idée (« sous des formes variées ») n'est pas non plus sourcée.

### 7. Le mensonge répété mille fois (Goebbels)

(bloc d'origine)

```js
  { id: "goebbels-mensonge", niveau: 2, texte: "Un mensonge répété mille fois devient une vérité.", auteur: "Joseph Goebbels", statut: "apocryphe",
    explication: "La phrase ne figure ni dans les discours ni dans le journal de Goebbels. Elle résume, sans le citer, ce que l'on prête à la propagande nazie." },
```

Contre-vérification : REJETÉ, faute de vérification possible, avec une réserve de fond. Affirmer qu'elle ne figure
« ni dans les discours ni dans le journal » suppose une source qui a dépouillé un journal de plusieurs dizaines de
volumes, et aucune n'a pu être lue ici (Quote Investigator, USHMM, Calvin University German Propaganda Archive,
inaccessibles). Il faut aussi éviter la confusion avec la « grosse ficelle » (große Lüge) de « Mein Kampf », que
Goebbels a lui-même reprochée aux Britanniques en 1941 : l'explication devra en tenir compte.

### 8. La culture, ce qui reste (Herriot)

(bloc d'origine)

```js
  { id: "herriot-culture", niveau: 3, texte: "La culture, c'est ce qui reste quand on a tout oublié.", auteur: "Édouard Herriot", statut: "apocryphe",
    explication: "Herriot ne l'a jamais revendiquée : il la donnait lui-même comme le mot d'un « moraliste oriental ». Une forme proche se lit plus tôt chez la pédagogue suédoise Ellen Key." },
```

Contre-vérification : REJETÉ. Faute de vérification d'abord : aucune source lue ne donne le texte de Herriot, sa
référence ni la forme d'Ellen Key, et le TLFi (https://www.cnrtl.fr/definition/culture) ne cite ni l'un ni l'autre.
Problème de statut ensuite : l'en-tête du stock définit « apocryphe » comme « aucune trace chez l'auteur supposé ».
Si Herriot a écrit la phrase en la donnant comme le mot d'un autre, il y a une trace chez lui. Le statut
« deformee », ou une explication sur l'attribution erronée, serait alors plus juste. À reprendre avec la référence
exacte de Herriot (« Notes et maximes », 1961 ?) et celle d'Ellen Key.

### 9. « Tout est perdu, fors l'honneur » (François Ier)

(bloc d'origine)

```js
  { id: "francois1-honneur", niveau: 2, texte: "Tout est perdu, fors l'honneur.", auteur: "François Ier, après Pavie (1525)", statut: "deformee",
    explication: "La lettre du roi à sa mère après la défaite de Pavie dit : « de toutes choses ne m'est demeuré que l'honneur et la vie qui est sauve ». La formule célèbre en est un raccourci postérieur." },
```

Contre-vérification : REJETÉ, faute de vérification possible. Le texte de la lettre à Louise de Savoie (février 1525)
n'a pu être lu dans aucune édition : Gallica, Persée et francearchives sont inaccessibles. Le TLFi
(https://www.cnrtl.fr/definition/fors) ne cite pas la formule. La citation entre guillemets de l'explication reste
donc non vérifiée.

### 10. « Le style, c'est l'homme » (Buffon)

(bloc d'origine)

```js
  { id: "buffon-style", niveau: 2, texte: "Le style, c'est l'homme.", auteur: "Buffon", statut: "deformee",
    explication: "Le « Discours sur le style », prononcé à l'Académie française en 1753, dit : « le style est l'homme même ». Le raccourci perd le sens : Buffon oppose le style, propre à l'auteur, aux connaissances, qui appartiennent à tous." },
```

Contre-vérification : REJETÉ, une seule source lue. Le TLFi (https://www.cnrtl.fr/definition/style) confirme
« Le style est l'homme même » et le « discours de réception à l'Académie française, prononcé en août 1753 ». Il faut
une seconde source sérieuse, ou le texte du discours (academie-francaise.fr, Gallica, inaccessibles ici). Problème de
fond aussi : « le raccourci perd le sens » est excessif. Le TLFi glose la formule par « le style reflète
l'individualité de son auteur » et donne la forme courte comme un emploi courant. Le raccourci retire « même » sans
inverser l'idée. Si l'élément est soumis de nouveau, écrire plutôt : « La formule courte retire « même » ; Buffon
voulait dire que les faits et les découvertes passent d'un auteur à l'autre, alors que le style appartient à celui
qui écrit », et dater du 25 août 1753 seulement après vérification sur une seconde source.
