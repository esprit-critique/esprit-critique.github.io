# Propositions : atelier « Imprévisible ? »

> **Bilan de la contre-vérification (3 décembre 2026)** : 0 validé, 1 à corriger (`pfc-wang-2014`, texte corrigé
> ci-dessous), 2 rejetés en l'état (`oracle-aaronson`, `cachette-rth-1996`, déplacés dans « Écartés »). Les deux rejets
> ne disent pas que les faits sont faux : leur source primaire n'a pas pu être lue depuis la session, ni deux sources
> secondaires sérieuses. Hôtes refusés par le proxy ou introuvables : www.scottaaronson.com, scottaaronson.blog,
> arxiv.org, link.springer.com, pubs.aeaweb.org, econweb.ucsd.edu, arielrubinstein.tau.ac.il, escholarship.org,
> pmc.ncbi.nlm.nih.gov, www.nature.com, web.archive.org, Wikipédia. Lisibles : PubMed Central (texte intégral, par
> l'API E-utilities), Crossref et GitHub. Les deux rejets sont réexaminables : la page à lire et un texte prêt figurent
> sous chacun. En attendant, ils sont à inscrire dans `tests/a-verifier.md`, et rien n'en est affiché.

Textes attribués ou chiffrés que l'atelier « Imprévisible ? » (`static/devin-interface.js`, moteur `static/devin.js`)
afficherait dans ses explications. À contre-vérifier par l'agent `verificateur-sources` avant intégration : seuls les
éléments VALIDÉS ou corrigés entrent dans `static/`.

Ce qui n'est pas ici, parce que ce n'est pas un fait attribué : la description du programme lui-même (experts,
pondération, tests binomiaux, correction de Holm), qui décrit le code du site et se vérifie par le banc `devin`.

Déjà sur le site, et repris tel quel (atelier « Écrire le hasard », `static/perception.js`) : « Quand on demande
d'inventer une suite aléatoire, la plupart des gens changent trop souvent de face et évitent les longues séries
(synthèses de Wagenaar, 1972, et de Falk et Konold, 1997). »

## pfc-wang-2014

Texte à afficher (explication, niveau 2), **corrigé** à la contre-vérification :

> Dans une expérience publiée en 2014, 360 étudiants, par groupes de six, ont joué 300 manches de
> pierre-feuille-ciseaux. Chaque coup revenait à peu près une fois sur trois, comme au hasard, mais les choix
> dépendaient du résultat de la manche précédente. Après une victoire, rejouer le même coup était, des trois choix
> possibles, le plus fréquent ; après une défaite, dans quatre des cinq variantes du jeu (le gain d'une victoire
> changeait de l'une à l'autre), les joueurs changeaient plus souvent de coup qu'ils ne le gardaient (Wang, Xu et
> Zhou, *Scientific Reports*).

Texte initialement proposé (remplacé) : « Dans une expérience publiée en 2014, 360 étudiants ont joué 300 manches de
pierre-feuille-ciseaux. Leurs choix n'étaient pas au hasard : ils réagissaient au résultat de la manche précédente, en
rejouant plus souvent le même coup après une victoire qu'après une défaite (Wang, Xu et Zhou, *Scientific Reports*). »

Source pressentie : Zhijian Wang, Bin Xu, Hai-Jun Zhou, « Social cycling and conditional responses in the
Rock-Paper-Scissors game », *Scientific Reports*, 4, 5830, 2014, https://doi.org/10.1038/srep05830 (texte intégral :
https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5376050/ ; prépublication arXiv:1404.5199).

Points à vérifier : 360 étudiants (en 60 groupes de six ?) ; 300 manches ; le sens exact de la réponse
conditionnelle (« win-stay, lose-shift » : après une victoire, le même coup plus souvent ; après une défaite, un
changement plus souvent ; et, s'il est établi, le sens du changement) ; la formulation ne doit pas dire plus que
l'article.

Contre-vérification : À CORRIGER. Source primaire lue en texte intégral (PubMed Central, PMC5376050, par l'API
E-utilities ; identifiants contrôlés : PMID 25060115, DOI 10.1038/srep05830, publié le 25 juillet 2014). Les effectifs
sont exacts, mais la comparaison « plus souvent après une victoire qu'après une défaite » n'est pas dans l'article, et
la moitié « défaite » ne vaut pas pour toutes les variantes.
- Effectifs, exacts : « We recruited a total number of 360 students from different disciplines of Zhejiang University
  to form 60 disjoint populations of size N = 6. Each population then carries out one experimental session by playing
  the RPS game 300 rounds ». Un groupe (a = 1,1) a été écarté de l'analyse, qui porte sur 354 joueurs ; « 360
  étudiants ont joué » reste vrai.
- « Comme au hasard » : fréquences de pierre, feuille et ciseaux de 0,36, 0,33 et 0,32, conformes à l'équilibre de
  Nash ; « However, a player's actions at two consecutive times are not independent but correlated ».
- Après une victoire (sans restriction) : « if a player wins over her opponent in one play, her probability (W0) of
  repeating the same action in the next play is considerably higher than her probabilities (W− and W+) of shifting
  actions ». D'où « des trois choix possibles, le plus fréquent », et non « plus de la moitié des fois ».
- Après une défaite, la phrase est restreinte : « for payoff parameter a ≥ 2, if a player loses to her opponent in one
  play, she is more likely to shift action clockwise (probability L−) than either to keep the old action (L0) or to
  shift action counter-clockwise (L+) ». Le gain d'une victoire a valait 1,1, 2, 4, 9 ou 100, soit quatre variantes
  sur cinq. Comme L− > L0, changer (L− + L+) est plus fréquent que garder.
- Le texte ne compare nulle part W0 et L0 (les valeurs ne sont que dans la figure 3F-J, image non accessible). La
  comparaison initiale ne se déduit pas des deux phrases citées : elle est retirée.
- Sens du changement après une défaite (a ≥ 2) : « clockwise », défini dans l'article comme pierre → ciseaux,
  ciseaux → feuille, feuille → pierre. On passe donc au coup que son propre coup bat, qui est aussi le coup qui bat
  celui de l'adversaire. Non repris dans le texte, par simplicité. Prudence avec les résumés de presse de 2014 :
  d'après les extraits du moteur de recherche (articles non lus), certains donnent le sens inverse (« rock to
  paper »).
- « Win-stay, lose-shift » : les auteurs eux-mêmes préviennent que « the empirically observed CR transition parameters
  […] still differ considerably from those of the win-stay lose-shift strategy ». Ne pas employer l'étiquette.
- Source indépendante lue : Dyson, Wilbiks, Sandhu, Papanicolaou et Lintag, « Negative outcomes evoke cyclic irrational
  decisions in Rock, Paper, Scissors », *Scientific Reports*, 6, 20479, 2016 (PMC4740902, texte intégral). Elle résume
  Wang et al. ainsi : « if I win then I stay with my current item, if I lose then I shift to a new item ». Contre un
  ordinateur, elle retrouve que « a loss more likely prompted item switching than staying », et la même direction
  (« downgrade », par exemple pierre puis ciseaux). Elle ne trouve en revanche qu'une tendance non significative à
  rejouer après une victoire (« No significant differences […] following a win although numerically the data were in
  favour of staying »). Le résultat n'est pas contesté, mais la moitié « victoire » est moins solide hors de l'étude
  de Wang ; le texte l'attribue bien à cette seule étude.
- Non vérifié (inutile au texte) : la prépublication arXiv:1404.5199 (arxiv.org injoignable). Doublon : aucun
  (`grep` de « pierre-feuille », « Wang », « Aaronson », « Rubinstein », « cache-cache » dans `static/*.js` : seuls
  les fichiers de l'atelier en cours, qui ne contiennent encore aucun de ces textes). Rien de politique.

Intégré le 3 décembre 2026, tel que corrigé ci-dessus : explication du niveau 2 (`static/devin-interface.js`).

## Écartés

### oracle-aaronson

Texte proposé (explication, niveaux 1 et 4) :

> Le principe vient d'un petit programme décrit par l'informaticien Scott Aaronson : il devine si l'on va appuyer sur
> la touche F ou sur la touche D, d'après les touches précédentes, et devine juste environ sept fois sur dix.

Sources pressenties :
- Scott Aaronson, *Quantum Computing Since Democritus*, Cambridge University Press, 2013, chapitre 18 « Free Will ».
- Version en ligne du cours : https://www.scottaaronson.com/blog/?p=343 (« Quantum Computing Since Democritus
  Lecture 18: Free Will »).

Points à vérifier : que le programme prédit bien F ou D ; la proportion annoncée (environ 70 %) et la manière dont
Aaronson la formule (sur quels joueurs, avec quelle réserve) ; l'auteur du programme (Aaronson lui-même, ou un
étudiant ou ami qu'il cite). Si la proportion n'est pas lisible de première main, retirer « et devine juste environ
sept fois sur dix ».

Contre-vérification : REJETÉ en l'état. Le passage n'a pas pu être lu de première main : www.scottaaronson.com et
scottaaronson.blog sont injoignables depuis la session, et le livre n'est lisible nulle part. Aucune source secondaire
sérieuse n'a été trouvée : PubMed Central et Crossref ne donnent rien. Il n'est donc pas affichable selon la règle des
sources, pas même sans la proportion, car l'attribution elle-même n'est pas lue. Ce qui a pu être établi :
- Chapitre du livre, à corriger : « Free will » est le chapitre **19** (p. 290-306), pas le 18. Crossref :
  DOI 10.1017/CBO9780511979309.020 ; le chapitre 1, « Atoms and the void », porte le suffixe .002 et « Fun with the
  Anthropic Principle » le .019. La leçon 18 du cours en ligne correspond au chapitre 19 du livre.
- Adresse, à corriger : d'après l'index du moteur de recherche, le passage est dans les notes de cours
  https://www.scottaaronson.com/democritus/lec18.html (« PHYS771 Lecture 18: Free Will »), et non dans le billet de
  blog ?p=343, dont le texte indexé ne parle pas du programme. Non vérifié de première main.
- Contenu, lu seulement dans une copie qui ne compte pas : le README GitHub de Nick Merrill
  (https://github.com/elsehow/aaronson-oracle), qui cite le livre. On y lit : « In a class I taught at Berkeley, I did
  an experiment where I wrote a simple little program that would let people type either “f” or “d” and would predict
  which key they were going to push next. It's actually very easy to write a program that will make the right
  prediction about 70% of the time. […] I challenged people to try this and the program was getting between 70% and
  80% prediction rates. Then, we found one student that the program predicted exactly 50% of the time. » Cette copie
  répond aux trois points : F ou D, oui ; l'auteur est Aaronson lui-même ; 70 à 80 % chez ceux qu'il a mis au défi,
  dans un cours, sans protocole publié. La version en ligne « Aaronson Oracle » est de Nick Merrill. Les extraits de
  lec18.html cités par le moteur de recherche concordent, mais sont un contenu généré.
- Fond, à reprendre de toute façon :
  1. « Le principe vient de » affirme une origine que l'anecdote n'établit pas. Une machine plus ancienne existe :
     Hagelbarger, « SEER, A SEquence Extrapolating Robot », *IEEE Transactions on Electronic Computers*, EC-5 (1),
     1956, p. 1-7 (référence vérifiée sur Crossref, contenu non lu). Écrire plutôt « fait la même chose ».
  2. Le chiffre est une anecdote de cours, à présenter comme telle (« raconte-t-il »).
  3. Il ira à côté du score de la machine du site, qui prédit un joueur ordinaire vers 58 à 60 % selon le commentaire
     de `static/devin.js` : le visiteur risque de lire une contradiction.
- Texte prêt, à n'utiliser qu'après lecture de lec18.html ou du livre (p. 290-306) : « Un petit programme décrit par
  l'informaticien Scott Aaronson fait la même chose : on appuie « au hasard » sur la touche F ou la touche D, et il
  devine la suivante d'après les précédentes. Dans un de ses cours, raconte-t-il, il devinait juste sept à huit fois
  sur dix. » Source à noter : Aaronson, *Quantum Computing Since Democritus*, Cambridge University Press, 2013,
  chap. 19 « Free will ».

Réexaminé le 15 décembre 2026 : lec18.html lu de première main (HTTP 200) ; le passage concorde avec la copie de
Nick Merrill (« about 70% », « between 70% and 80% »). Texte prêt intégré, complété d'une réserve (anecdote, autres
joueurs, autre programme), aux niveaux gauche-droite (`static/devin-interface.js`).

### cachette-rth-1996

Texte proposé (explication, niveau 3) :

> Les cachettes humaines non plus ne sont pas au hasard. Dans des expériences de cache-cache sur quatre emplacements
> alignés, ceux qui cachent comme ceux qui cherchent évitent les deux extrémités (Rubinstein, Tversky et Heller).

Source pressentie : Ariel Rubinstein, Amos Tversky, Dana Heller, « Naive Strategies in Competitive Games », dans
W. Albers, W. Güth, P. Hammerstein, B. Moldovanu, E. van Damme (dir.), *Understanding Strategic Interaction: Essays in
Honor of Reinhard Selten*, Springer, 1996 ou 1997 (https://link.springer.com/chapter/10.1007/978-3-642-60495-9_30).
Seconde source possible : Vincent P. Crawford et Nagore Iriberri, « Fatal Attraction: Salience, Naïveté, and
Sophistication in Experimental "Hide-and-Seek" Games », *American Economic Review*, 97 (5), 2007, qui réanalyse ces
données.

Points à vérifier : l'année à citer (1996 ou 1997) ; que l'évitement des extrémités vaut pour ceux qui cachent ET
pour ceux qui cherchent ; « quatre emplacements alignés ».

Contre-vérification : REJETÉ en l'état. Ni le chapitre (link.springer.com injoignable, et payant) ni le texte de
Crawford et Iriberri (pubs.aeaweb.org et econweb.ucsd.edu injoignables) n'ont pu être lus. Une seule source
secondaire sérieuse est lisible, le résumé de Crawford et Iriberri, et il ne contient ni « quatre emplacements » ni
l'évitement des extrémités. Ce qui a pu être établi :
- Référence exacte (Crossref, DOI 10.1007/978-3-642-60495-9_30) : chapitre p. 394-402 de *Understanding Strategic
  Interaction: Essays in Honor of Reinhard Selten*. Springer Berlin Heidelberg ; directeurs Albers, Güth, Hammerstein,
  Moldovanu et van Damme, comme indiqué.
- Année : **1997** selon l'éditeur (Crossref, « published-print » 1997, ISBN 978-3-642-64430-6). Crawford et Iriberri
  citent « 1996 » (liste de références de l'article, déposée chez Crossref). Citer 1997, en notant que l'étude est
  souvent datée de 1996.
- Crawford et Iriberri, *American Economic Review*, 97 (5), p. 1731-1750, décembre 2007 (DOI 10.1257/aer.97.5.1731),
  résumé lu sur Crossref : « This paper reconsiders the results of experiments by Rubinstein, Tversky, and others whose
  designs model nonneutral landscapes, in which subjects deviate systematically from equilibrium in response to
  them. » Ce résumé appuie seulement « les cachettes ne sont pas au hasard ».
- Non vérifiés, d'après les seuls extraits du moteur de recherche (contenu généré, qui ne compte pas) :
  - le dispositif : quatre cases en ligne étiquetées A, B, A, A. L'étiquette distincte fait partie de l'expérience, et
    « quatre emplacements alignés » l'omet ;
  - le résultat : le A central est le choix le plus fréquent des deux rôles (37 % chez ceux qui cachent, 46 % chez
    ceux qui cherchent, en agrégé). Les deux bouts sont peu choisis par ceux qui cherchent (13 % et 11 % dans un
    traitement) ;
  - pour ceux qui cachent, aucun chiffre par extrémité n'a été vu.
- Texte prêt, à n'utiliser qu'après lecture du chapitre ou de l'article de Crawford et Iriberri, et seulement si
  l'évitement des deux bouts y est établi pour les deux rôles : « Les cachettes humaines non plus ne sont pas au
  hasard. Dans des expériences de cache-cache où l'on choisit une case parmi quatre, posées en ligne, ceux qui cachent
  comme ceux qui cherchent choisissent moins souvent les deux cases des bouts (Rubinstein, Tversky et Heller, 1997). »
