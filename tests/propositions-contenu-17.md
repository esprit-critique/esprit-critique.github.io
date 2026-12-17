# Nouveau contenu (17 décembre 2026)

Bilan de la contre-vérification (17 décembre 2026) : 4 validés, 1 à corriger, 0 rejeté (sur 5 éléments).
Partie A : A1, A2, A3 validés ; A4 à corriger (« frôle » rend la preuve ambiguë). Partie B : faux dilemme validé.

## A. Documents « Vu ailleurs » (`TRANSFERT`, `static/donnees.js`)

Comme pour le stock existant, ce sont deux paires (un document fautif et un document sain dans le même décor), sur
deux notions qui n'en avaient pas : `biais:disponibilite` et `sophismes:ignorance`. Les documents sont fictifs et
n'affirment aucun fait réel, donc il n'y a rien à sourcer. Ils évitent aussi tout sujet réel controversé (antennes,
vaccins) : chaque document ne doit défendre qu'une seule lecture.

1. `t-disponibilite` (fautif). Message d'un collègue. « Cet été, on part en voiture, pas en avion. Depuis le crash du
   mois dernier, je ne vois que ça aux informations : l'avion, c'est devenu trop risqué. »
   Explication : « Ce qui rend l'avion “trop risqué” à ses yeux, c'est un accident récent qu'on lui remet sans cesse
   sous les yeux, pas une comparaison des risques des deux trajets. Juger de la fréquence d'un danger d'après les
   exemples qui viennent à l'esprit, c'est l'heuristique de disponibilité. »
   Contre-vérification : VALIDÉ. Aucun fait réel affirmé (crash non daté, non situé ; l'explication ne dit pas que
   la voiture est plus dangereuse). Lecture unique : la raison donnée est la couverture médiatique récente, ce que nomme
   la fiche `disponibilite` (définition et mécanisme : « récence, couverture médiatique ») ; c'est presque la situation
   de son `exemple`, sans doublon d'élément de `TRANSFERT` (aucun `t-disponibilite`). Les voisines plausibles
   (négativité, illusion de fréquence, vérité illusoire, taux de base) sont dans `lies` et donc écartées des leurres par
   `PROCHES` ; la généralisation hâtive est un sophisme et ne peut pas figurer parmi les options d'un biais.
2. `t-disponibilite-s` (sain). Message d'un collègue. « Avion ou voiture pour cet été ? Pour en avoir le cœur net,
   j'ai cherché les chiffres d'accidents par kilomètre parcouru pour les deux, sur dix ans, publiés par l'organisme
   de sécurité des transports. On choisira d'après ça, pas d'après le crash du mois dernier. »
   Explication : « Le risque est jugé sur des chiffres comparables et une longue période, pas sur l'accident qui vient
   à l'esprit : rien ne cloche. »
   Contre-vérification : VALIDÉ. L'organisme est anonyme et aucun chiffre ni résultat n'est donné : rien à sourcer.
   La décision est différée aux chiffres, ce qui évite d'affirmer quel mode est le plus sûr. Même décor que A1.
3. `t-ignorance` (fautif). Message dans le groupe de l'immeuble. « Ma voiture a été rayée dans le parking. J'ai
   demandé au voisin du troisième de me prouver que ce n'était pas lui : il n'a pas pu. Pour moi, l'affaire est
   réglée. »
   Explication : « Le voisin est déclaré coupable parce qu'il ne peut pas prouver son innocence : l'absence de preuve
   contraire tient lieu de preuve, et la charge de la preuve est renversée. C'est l'appel à l'ignorance. »
   Contre-vérification : VALIDÉ. Fictif, aucun fait réel. Lecture unique et conforme à la fiche `ignorance`
   (définition, `autresNoms` « renversement de la charge de la preuve ») ; pas d'attaque de la personne (pas
   d'ad hominem), pas de changement d'exigence (le déplacement des poteaux, seule `distinction` et seul lien, est de
   toute façon exclu des leurres). Aucun `t-ignorance` existant.
4. `t-ignorance-s` (sain). Message dans le groupe de l'immeuble. « Ma voiture a été rayée dans le parking. La caméra
   de l'entrée montre une trottinette qui frôle la portière à 18 h 12, et la rayure est à la hauteur du guidon. J'ai
   porté plainte en joignant la vidéo. »
   Explication : « La conclusion repose sur un élément positif, la vidéo, et pas sur l'absence de preuve contraire :
   rien ne cloche. »
   Contre-vérification : À CORRIGER. « Frôler » veut dire passer tout près, avec ou sans contact : un lecteur attentif
   peut objecter que la vidéo ne montre pas le choc et répondre « quelque chose cloche » (lecture post hoc), ce qui
   donne deux lectures au document sain. Texte corrigé : « Ma voiture a été rayée dans le parking. La caméra de
   l'entrée montre une trottinette dont le guidon racle la portière à 18 h 12, à la hauteur exacte de la rayure. J'ai
   porté plainte en joignant la vidéo. » Explication inchangée.

Relecture d'ensemble : le document 1 pourrait aussi se lire comme un post hoc ? Non, il n'affirme aucune cause. Comme
une généralisation hâtive à partir d'un seul cas ? C'est le plus proche. Mais le texte insiste sur le fait que
l'accident « est partout aux informations » : c'est la facilité de rappel qui décide, ce qui est la marque de la
disponibilité. Le document 3 n'attaque pas la personne du voisin (pas d'ad hominem) : il exige de lui une preuve
négative.

## B. Cas célèbres pour des fiches qui n'en ont pas

Critère : il faut une source publiée qui rattache elle-même l'événement à la notion, et un seul cas par fiche.
Fiches sans cas : leurre, prévision affective, illusion de fréquence, croyance logique, Barnum, persévérance ; et
18 sophismes.

1. **Faux dilemme (`faux-dilemme`)**. Le 20 septembre 2001, devant le Congrès, George W. Bush déclare : « Every
   nation, in every region, now has a decision to make. Either you are with us, or you are with the terrorists. » Dans
   *Philosophy Now* (n° 52, 2005, « The Bush Disjunction »), le philosophe Paul Keeling y voit « quite simply, a false
   dichotomy » : la phrase ne laisse aucune place à un pays qui ne soutiendrait ni l'un ni l'autre camp.
   - Source primaire : Maison-Blanche (archives), « Address to a Joint Session of Congress and the American People »,
     20 septembre 2001. https://georgewbush-whitehouse.archives.gov/news/releases/2001/09/20010920-8.html (lu)
   - Lien avec la notion : Paul Keeling, « The Bush Disjunction », *Philosophy Now*, 52, 2005.
     https://philosophynow.org/issues/52/The_Bush_Disjunction (lu : « It is, quite simply, a false dichotomy. »)
   Proposition de `celebre` : « Le 20 septembre 2001, devant le Congrès, George W. Bush déclare : “Chaque nation, dans
   chaque région, doit maintenant prendre une décision : ou vous êtes avec nous, ou vous êtes avec les terroristes.”
   Le philosophe Paul Keeling y voit “tout simplement une fausse dichotomie” : la phrase ne laisse aucune place à qui
   ne soutient aucun des deux camps. »
   Contre-vérification : VALIDÉ. Source primaire relue : la page des archives (titre « President Declares “Freedom at
   War with Fear” », sous-titre « Address to a Joint Session of Congress and the American People », 20 septembre 2001)
   porte mot pour mot « Every nation, in every region, now has a decision to make. Either you are with us, or you are
   with the terrorists. » Source du lien relue : Paul Keeling, *Philosophy Now*, n° 52 (© 2005), « It is, quite simply,
   a false dichotomy. », et « Not with us does not entail whom we are with, or indeed, whether we are with anybody » :
   la paraphrase « aucune place à qui ne soutient aucun des deux camps » est fidèle. Source indépendante lue :
   W. Russ Payne, *How to be a Reasonable Person*, chap. 5.02 « False Dichotomy » (LibreTexts,
   https://human.libretexts.org/Bookshelves/Philosophy/Logic_and_Reasoning/How_to_be_a_Reasonable_Person%3A_A_Short_Introduction_to_Thinking_Critically_(Payne)/05%3A_Logical_Fallacies/5.02%3A_False_Dichotomy),
   qui en fait « a famous example of the false dichotomy fallacy » (il cite la phrase de façon approchée, « You are
   either with us or you are with the terrorists », d'où l'intérêt de garder la citation de la source primaire).
   Traduction juste (« now has a decision to make » rendu par « doit maintenant prendre une décision » ; les deux
   phrases réunies par deux-points, comme chez Keeling). Texte neutre : il qualifie une forme logique, d'après une
   source publiée, sans juger la politique. Pour l'intégration : `celebreSource` proposé, « Maison-Blanche, “Address to
   a Joint Session of Congress and the American People”, 20 septembre 2001 ; Paul Keeling, “The Bush Disjunction”,
   Philosophy Now, n° 52, 2005 » ; noter que l'`exemple` de la fiche (« Soit vous êtes avec nous, soit vous êtes contre
   nous. ») devient voisin du cas célèbre, sans le doubler.

Écartés : la théorie des dominos (Eisenhower, 7 avril 1954) pour la pente glissante, car aucune source sérieuse lue ne
la qualifie elle-même de pente glissante. Forer (1949) pour l'effet Barnum : l'article est payant, les chiffres
(4,26 sur 5) ne se lisent que sur des sources secondaires faibles, et l'étude est déjà la source de la fiche.
L'offre d'abonnement de *The Economist* pour l'effet de leurre : elle n'est rapportée que par Dan Ariely (2008), dont
plusieurs travaux sont contestés.
