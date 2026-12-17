**Bilan de la contre-vérification (17 décembre 2026)** : 12 citations ; 9 VALIDÉES, 3 À CORRIGER (Huxley : page 244 ;
Feynman n° 9 : texte du livre ; Descartes : lien), 0 REJETÉE. Aucune n'est apocryphe ni rangée parmi les « attribuées ».

# Citations de l'accueil (17 décembre 2026)

Le propriétaire a demandé des citations « qui ont du caractère », dans l'esprit des `PHRASES_DU_JOUR`
(`static/profil.js`). Toutes les phrases existantes restent. Intégration prévue : un tableau dédié, `CITATIONS_ACCUEIL`
(objets `id`, `texte`, `auteur`, `depuis`), tiré dans la même rotation que `PHRASES_DU_JOUR` (`tirerSansRemise`, sel 37).
Un élément daté (`depuis`) n'entre qu'à partir de ce jour et ne rebat pas les jours passés (app.js, `tirerSansRemise`).
Pour ne pas souffler les réponses du quiz `CITATIONS` (`jeux-donnees.js`), cette liste reprend aucune de ses citations :
ni Feynman « fool yourself », ni Hume, ni Russell, ni Kant, ni Laplace (sa phrase explique la question « Sagan »).

Format : texte original ; traduction affichée ; source ; lien.

1. **Darwin** : « Ignorance more frequently begets confidence than does knowledge. »
   FR : « L'ignorance engendre plus souvent l'assurance que ne le fait le savoir. »
   *The Descent of Man*, 1871, Introduction. https://www.gutenberg.org/cache/epub/2300/pg2300.txt (lu le 17 décembre 2026).
   Contre-vérification : VALIDÉ. Gutenberg 2300 relu : Introduction, « ignorance more frequently begets confidence than does knowledge » (milieu de phrase, sens intact : ce sont ceux qui savent peu qui affirment avec assurance) ; majuscule initiale ajoutée seulement. Traduction fidèle.
2. **Francis Bacon** : « Quod enim mavult homo verum esse, id potius credit. » (*Novum Organum*, 1620, livre I, aphorisme 49)
   FR : « Ce que l'homme préférerait voir vrai, il le croit plus volontiers. »
   Traduction de Devey (1902), lue : « for man always believes more readily that which he prefers. » https://www.gutenberg.org/cache/epub/45988/pg45988.txt
   Contre-vérification : VALIDÉ. Latin relu sur Logic Museum (texte bilingue, aph. XLIX) : « quod enim mavult homo verum esse, id potius credit » ; Devey relu (Gutenberg 45988, aph. XLIX). Traduction française fidèle au latin.
3. **Montaigne** : « On me faict hayr les choses vray-semblables quand on me les plante pour infallibles. »
   FR modernisé : « On me fait haïr les choses vraisemblables quand on me les plante pour infaillibles. »
   *Essais*, III, 11, « Des boiteux » (exemplaire de Bordeaux). https://fr.wikisource.org/wiki/Essais/Livre_III/Chapitre_11
   Contre-vérification : VALIDÉ. Phrase relue mot pour mot sur Wikisource (III, 11, « Des boyteux », orthographe de l'exemplaire de Bordeaux). Modernisation fidèle (« plante pour » = pose comme).
4. **Montaigne** : « Il n'y a que les fols certains et resolus. »
   FR modernisé : « Il n'y a que les fous certains et résolus. »
   *Essais*, I, 26, « De l'institution des enfants ». https://fr.wikisource.org/wiki/Essais/Livre_I/Chapitre_26
   Contre-vérification : VALIDÉ. « Il n'y a que les fols certains et resolus. » relu sur Wikisource, I, 26 (« De l'institution des enfans »). Modernisation fidèle.
5. **Henri Poincaré** : « Douter de tout ou tout croire, ce sont deux solutions également commodes, qui l'une et l'autre nous dispensent de réfléchir. »
   *La Science et l'Hypothèse*, 1902, Introduction. https://fr.wikisource.org/wiki/La_Science_et_l%E2%80%99Hypoth%C3%A8se/Introduction
   Contre-vérification : VALIDÉ. Phrase relue mot pour mot dans l'introduction (Wikisource). Remarque : idée voisine de la phrase existante « Douter de tout est aussi une façon de ne rien examiner. » (`PHRASES_DU_JOUR`), sans doublon de texte.
6. **Blaise Pascal** : « On se persuade mieux, pour l'ordinaire, par les raisons qu'on a soi-même trouvées, que par celles qui sont venues dans l'esprit des autres. »
   *Pensées*, fragment 10 (Brunschvicg), 737 (Lafuma). https://fr.wikisource.org/wiki/Pens%C3%A9es_(Pascal,_%C3%A9d._Brunschvicg)/Pens%C3%A9es/Section_I
   Contre-vérification : VALIDÉ. Fragment 10 (Brunschvicg) relu mot pour mot sur Wikisource ; numérotation « 737-10 » (Lafuma-Brunschvicg) confirmée par l'édition Lafuma mise en ligne par Stanford (web.stanford.edu/~jsabol/certainty/readings/Pascal-PenseesFr.pdf).
7. **Oliver Cromwell** : « I beseech you, in the bowels of Christ, think it possible you may be mistaken. »
   FR : « Je vous en conjure, par les entrailles du Christ : pensez qu'il est possible que vous vous trompiez. »
   Lettre à l'Assemblée générale de l'Église d'Écosse, 3 août 1650 (Carlyle, *Oliver Cromwell's Letters and Speeches*). https://www.olivercromwell.org/Letters_and_speeches/letters/Letter_129.pdf (Wikiquote : rubrique sourcée).
   Contre-vérification : VALIDÉ. Texte primaire lu : lettre 129 du recueil de la Cromwell Association (https://www.olivercromwell.org/Letters_and_speeches/letters/Letter_129.pdf), « Musselburgh, 3d August, 1650 », « I beseech you, in the bowels of Christ, think it possible you may be mistaken. » Lien remplacé dans le bloc. Traduction fidèle.
8. **Thomas Henry Huxley** : « The great tragedy of Science — the slaying of a beautiful hypothesis by an ugly fact. »
   FR : « La grande tragédie de la science : une belle hypothèse tuée par un fait laid. »
   « Biogenesis and Abiogenesis », discours présidentiel à la British Association, 1870 ; *Collected Essays*, vol. VIII, p. 244 (essai p. 229-271). https://mathcs.clarku.edu/huxley/CE8/B-Ab.html
   Contre-vérification : À CORRIGER. Texte relu sur l'édition de la Clark University (https://mathcs.clarku.edu/huxley/CE8/B-Ab.html, pagination des *Collected Essays*, vol. VIII) : l'essai commence p. 229, la phrase est p. 244 (« But the great tragedy of Science–the slaying of a beautiful hypothesis by an ugly fact–which is so constantly being enacted… »). Corrigé dans le bloc : « vol. VIII, p. 244 » et lien Clark. La phrase originale continue (citation tronquée, sens conservé). Traduction acceptable.
9. **Richard Feynman** : « It does not make any difference how beautiful your guess is. It does not make any difference how smart you are, who made the guess, or what his name is – if it disagrees with experiment it is wrong. »
   FR : « Peu importe que votre hypothèse soit belle, peu importe votre intelligence ou votre nom : si elle est contredite par l'expérience, elle est fausse. »
   *The Character of Physical Law*, 1965, chap. 7, « Seeking New Laws » (Messenger Lectures, Cornell, 1964), p. 156. https://en.wikiquote.org/wiki/Richard_Feynman
   Contre-vérification : À CORRIGER. Le texte proposé mêle la transcription filmée (« doesn't ») et le livre. Le livre (p. 156, d'après Wikiquote, rubrique sourcée) porte : « It does not make any difference how beautiful your guess is. It does not make any difference how smart you are, who made the guess, or what his name is – if it disagrees with experiment it is wrong. » Texte original corrigé dans le bloc ; la traduction française reste juste. Seconde source : The Marginalian (2012), extrait de la conférence de 1964 (« …if it disagrees with experiment, it is wrong »).
10. **Richard Feynman** : « Science is the belief in the ignorance of experts. »
    FR : « La science, c'est croire en l'ignorance des experts. »
    « What is Science? », congrès de la National Science Teachers Association, New York, 1966 ; *The Physics Teacher*, 7(6), 1969, p. 313-320. https://en.wikiquote.org/wiki/Richard_Feynman
    Contre-vérification : VALIDÉ. Texte de la conférence relu (http://www.fotuva.org/feynman/what_is_science.html, reprise de *The Physics Teacher* 7(6), 1969, p. 313-320) : « As a matter of fact, I can also define science another way: Science is the belief in the ignorance of experts. » Contexte : Feynman invite les enseignants à douter des experts, pas à les rejeter ; la phrase seule reste fidèle.
11. **Claude Bernard** : « il faut modifier la théorie pour l'adapter à la nature, et non la nature pour l'adapter à la théorie. »
    *Introduction à l'étude de la médecine expérimentale*, 1865, Ire partie, chap. II, § III. https://fr.wikisource.org/wiki/Introduction_%C3%A0_l%E2%80%99%C3%A9tude_de_la_m%C3%A9decine_exp%C3%A9rimentale/Premi%C3%A8re_partie/Chapitre_II
    Contre-vérification : VALIDÉ. Relu sur Wikisource, § III (« L'expérimentateur doit douter, fuir les idées fixes… ») : « En un mot, il faut modifier la théorie pour l'adapter à la nature, et non la nature pour l'adapter à la théorie. » À l'affichage, majuscule initiale : « Il faut modifier… ».
12. **René Descartes** : « Le premier était de ne recevoir jamais aucune chose pour vraie, que je ne la connusse évidemment être telle. »
    Affichée : « Ne recevoir jamais aucune chose pour vraie que je ne la connusse évidemment être telle. »
    *Discours de la méthode*, 1637, IIe partie (premier des quatre préceptes). https://fr.wikisource.org/wiki/Discours_de_la_m%C3%A9thode/%C3%89dition_Adam_et_Tannery
    Contre-vérification : À CORRIGER (lien seulement). Le lien donné est une page d'index sans le texte. Phrase relue dans l'édition Adam et Tannery (https://fr.wikisource.org/wiki/Discours_de_la_m%C3%A9thode/%C3%89dition_Adam_et_Tannery) : « Le premier estoit de ne receuoir iamais aucune chose pour vraye, que ie ne la connusse euidemment estre telle » ; modernisation fidèle. Lien corrigé dans le bloc.

Écartées : Voltaire, « Le doute n'est pas un état bien agréable, mais l'assurance est un état ridicule » (absente de
Wikiquote, lettre source non retrouvée) ; Marie Curie, « Dans la vie, rien n'est à craindre, tout est à comprendre »
(aucune source primaire trouvée) ; Laplace et Kant (déjà réponses du quiz `CITATIONS`).
