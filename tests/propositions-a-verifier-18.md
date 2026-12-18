# Faits de `tests/a-verifier.md` revérifiés (18 décembre 2026)

**Bilan de la contre-vérification (18 décembre 2026)** : 4 validés (1, 3, 6, 7), 3 à corriger (2, 4, 5), 3 rejetés
(8, 9, 10, introuvables, déplacés dans « Écartés »). Le point 11 ne propose rien : hors bilan.

Nouvelle recherche sur les points encore ouverts. Chaque page citée a été lue le 18 décembre 2026 (page elle-même, ou
texte intégral récupéré par l'API de PubMed Central ou d'archive.org). Rien n'est modifié dans `static/` ni dans
`tests/a-verifier.md` : ce fichier est une proposition, à contre-vérifier par l'agent `verificateur-sources`.

Bilan : 4 trouvés, 1 trouvé en partie, 2 corrigés, 4 introuvables (apophénie, cryptomnésie, secundum quid,
Monte-Carlo).

1. **Inauguration du Colisée (80)** (paire `pompei` / `colisee` de `PAIRES_CELEBRES`, déjà affichée) : lu sur la page
   elle-même, ce que le lot du 19 novembre n'avait pu faire.
   - Parc archéologique du Colisée, « Blood and the Arena » : « the long series of events organised by the Emperor
     Titus between June and September of 80 AD, to mark the opening of the amphitheatre and lasting 100 days. »
     https://colosseo.it/en/event/blood-and-the-arena/
   - Même site, « Stories from the Colosseum. Epigraphy lessons: the Lampadius inscription » : « the monument's
     recently rediscovered inaugural inscription, dated to 80 AD. »
     https://colosseo.it/en/event/stories-from-the-colosseum-epigraphy-lessons-the-lampadius-inscription/
   - Concorde avec Dion Cassius, LXVI, 24-26 (LacusCurtius) : l'incendie de Rome « in the following year » (après
     l'éruption de 79), puis « in dedicating the hunting-theatre and the baths that bear his name he produced many
     remarkable spectacles » (25, 1), puis la mort de Titus « in the consulship of Flavius and Pollio » (81).
     https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/66*.html
   Avis : TROUVÉ. Le commentaire de `jeux-donnees.js` peut rester tel quel (« lue sur la page » au lieu d'extraits).
   Contre-vérification : VALIDÉ. Les deux pages de colosseo.it, relues, portent mot pour mot les passages cités ;
   Dion Cassius LXVI, 24, 1 ; 25, 1 ; 26, 1 (LacusCurtius), relu comme source indépendante, concorde (incendie
   « in the following year », dédicace de l'amphithéâtre, mort de Titus sous le consulat de Flavius et Pollion).

2. **Hanus et Fox (2015), badges et classement en cours** (guide `#guide/sobre`, non cité) : le résumé de l'éditeur
   reste masqué (Semantic Scholar : « fields have been elided by the publisher: {'abstract'} » ; OpenAlex : aucun
   résumé ; ERIC : absent). Deux articles revus, en texte intégral sur PMC, décrivent le résultat de la même façon :
   - Balci, Secaur et Morris, *Education and Information Technologies*, 27, 8669-8704, 2022 (PMC8916940,
     doi:10.1007/s10639-022-10983-z) : « Hanus and Fox (2015) gamified a lesson with implemented badges, a leaderboard,
     and coins and found that students in the gamified course showed less intrinsic motivation, satisfaction,
     empowerment, and lower final exam scores than those in the non-gamified class. »
   - Nadi-Ravandi et Batooli, *Education and Information Technologies*, 27, 10207-10238, 2022 (PMC9002043,
     doi:10.1007/s10639-022-11048-x) : « Hanus and Fox's findings highlights the negative effect of long-term
     gamification courses on intrinsic motivation, academic achievement and satisfaction ».
   Proposition (guide, français) : « Dans un cours d'un semestre doté de badges et d'un classement, les étudiants ont
   fini moins motivés et moins satisfaits, avec de moins bonnes notes à l'examen final, qu'avec le même cours sans eux
   (Hanus et Fox, 2015). » Commentaire : « vérifié via Balci et al. (2022) et Nadi-Ravandi et Batooli (2022), qui
   citent Hanus et Fox (2015) ; résumé de l'éditeur illisible ».
   Avis : TROUVÉ (deux sources secondaires revues, concordantes). Un corrigendum de 2018 existe (dblp, `HanusF18`),
   non lu : ne donner aucun chiffre.
   Contre-vérification : À CORRIGER. Les deux citations sont exactes (PMC8916940 et PMC9002043 relus ; référence
   donnée par Nadi-Ravandi et Batooli : *Computers & Education*, 80, 152-161, doi:10.1016/j.compedu.2014.08.019).
   Corrigendum : Crossref le classe « erratum » (pas une rétractation), *Computers & Education*, 127, 298, 2018,
   doi:10.1016/j.compedu.2018.09.019 ; contenu toujours illisible, mais les deux articles de 2022 qui décrivent le
   résultat sont postérieurs. Deux corrections : (a) « d'un semestre » n'est dit par aucune des deux sources lues
   (Nadi-Ravandi et Batooli : « long-term ») ; (b) le résultat est discuté : Balci et al. (2022), dans le même article,
   écrivent « Contrary to Hanus and Fox […] the badges and leaderboards, implemented alone or together, did not
   negatively affect students' quiz performances and motivation throughout the semester ». Texte corrigé :
   « Dans un cours suivi sur plusieurs mois, doté de badges et d'un classement, les étudiants ont fini moins motivés et
   moins satisfaits, avec de moins bonnes notes à l'examen final, qu'avec le même cours sans eux (Hanus et Fox, 2015).
   D'autres études n'ont pas retrouvé cet effet (Balci et al., 2022). » Commentaire inchangé, plus : « effet non
   retrouvé par Balci et al. (2022) ; corrigendum de 2018 (doi:10.1016/j.compedu.2018.09.019) non lu ».

3. **Reductio ad Hitlerum (S3, étymologie)** : source primaire lue. Leo Strauss, *Natural Right and History*,
   University of Chicago Press, 1953, p. 42-43 (texte numérisé sur archive.org,
   `natural-right-and-history-leo-strauss-1953`, et une seconde copie, `leo-strauss-natural-right-and-history`) :
   « we must avoid the fallacy that in the last decades has frequently been used as a substitute for the reductio ad
   absurdum: the reductio ad Hitlerum. A view is not refuted by the fact that it happens to have been shared by
   Hitler. » https://archive.org/details/natural-right-and-history-leo-strauss-1953
   Proposition : « Reductio ad Hitlerum : expression de Leo Strauss (Droit naturel et histoire, 1953), formée sur
   reductio ad absurdum, “réduction à l'absurde” : réfuter une idée parce que Hitler l'a partagée. »
   Avis : TROUVÉ pour l'expression, sa page et le jeu sur *reductio ad absurdum* (dit par Strauss lui-même). Ne pas
   écrire que Strauss l'a « inventée » ni « en 1951 » : l'article de *Measure* (1951) n'est cité que par Wikipédia.
   Contre-vérification : VALIDÉ. Source primaire relue (texte intégral archive.org,
   `Natural Right and History -- Leo Strauss -- 1953_djvu.txt`) : le passage est mot pour mot, à cheval sur les
   pages 42 et 43 (« A view is not / [p. 43] refuted by the fact that it happens to have been shared by Hitler »).
   La source primaire suffit ; garder la réserve de l'auteur (ni « inventée » ni « 1951 »).

4. **Illusion de Ponzo, article de 1912** : l'article reste introuvable en ligne (les 53 tomes numérisés par Google sur
   archive.org parcourus ce jour par recherche de « Ponzo » dans leur texte : aucun ; tome 58 absent). Deux articles
   revus le citent avec la même référence (Archives italiennes de biologie, 58, 327-329, 1912) :
   - Bertamini, « Phenomenology, Quantity, and Numerosity », *Journal of Intelligence*, 11, 197, 2023 (PMC10607661,
     doi:10.3390/jintelligence11100197) : « Ponzo did not discover the Ponzo illusion. In his writing, he makes clear
     that the effect was already well known, and he did not claim to have found a new illusion. Instead, he made use
     of this size contrast effect to study other topics, such as the Moon illusion (Ponzo 1912) ». (Article distinct
     de Bertamini et Wade 2023, *Perception*, écarté le 18 novembre.)
   - Mruczek, Fanelli, Kelly et Caplovitz, *Frontiers in Human Neuroscience*, 16, 959367, 2022 (PMC9519898) : « in
     the Ponzo illusion (Ponzo, 1912), converging lines around a pair of equally sized circles alters the perceived
     size of the circles » ; référence : « Rapports entre quelques illusions visuelles de contraste angulaire et
     l'appréciation de grandeur des astres à l'horizon ».
   Proposition : « Elle porte le nom de Mario Ponzo, qui s'en servit en 1912 pour étudier l'illusion de la Lune ; il ne
   prétendait pas l'avoir découverte. » Commentaire : « vérifié via Bertamini (2023) et Mruczek et al. (2022), qui
   citent Ponzo (1912) ».
   Avis : CORRIGÉ (l'origine de l'illusion n'est pas Ponzo ; l'usage de 1912 est sourcé par deux articles revus).
   `tests/a-verifier.md` exigeait l'article de 1912 lu : au propriétaire de dire si la règle des deux sources
   secondaires suffit ici.
   Contre-vérification : À CORRIGER. Relus : Bertamini (2023, PMC10607661) porte bien « Ponzo did not discover the
   Ponzo illusion », « makes clear that the effect was already well known » et « to study other topics, such as the
   Moon illusion », avec la référence Arch. ital. biol., 58, 327-329 ; Mruczek et al. (2022, PMC9519898) donnent la
   même référence et le titre « Rapports entre quelques illusions visuelles de contraste angulaire et l'appréciation
   de grandeur des astres à l'horizon ». L'usage de 1912 pour la grandeur des astres à l'horizon a donc deux sources
   concordantes ; mais « il ne prétendait pas l'avoir découverte » ne repose que sur Bertamini (un seul auteur, déjà
   la réserve de `static/perception.js`). Texte corrigé : « Elle porte le nom de Mario Ponzo, qui s'en servit en
   1912 pour étudier pourquoi la Lune et le Soleil paraissent plus grands à l'horizon. » Commentaire : « vérifié via
   Bertamini (2023) et Mruczek et al. (2022), qui citent Ponzo (1912), Arch. ital. biol., 58, 327-329 ; Ponzo n'en
   est pas le découvreur selon Bertamini seul : ne pas l'afficher ». Le site dit déjà « l'illusion dite de Ponzo » :
   rien n'y contredit ce texte.

5. **Cache-cache de Rubinstein, Tversky et Heller (1996-1997)** : l'« évitement des cases des bouts » n'est pas le
   résultat de RTH tel quel.
   - Hargreaves Heap, Rojo Arjona et Sugden, *Econometrica*, 2014, manuscrit accepté (dépôt de l'université d'East
     Anglia) : « an experiment by Christenfeld (1995), which, in fact, found that when individuals pick from a row of
     identical items, they tend to avoid the end locations (CI, p. 1732) » ; et, dans leurs propres jeux à quatre
     cases, « seekers tended to favor the central non-oddity […], but hiders did not ».
     https://ueaeprints.uea.ac.uk/48508/1/ECTA11132_final.pdf
   - Crawford, « “Fatal Attraction” and Level-k Thinking in Games with Non-neutral Frames », 2018 (version de
     l'auteur ; parue dans *Journal of Economic Behavior & Organization*, 156, 219-224) : dans RTH, « hiders and
     seekers both tended to favor the action the labeling RTH argued made least salient (like the central-A action in
     the A-B-A-A framing), with seekers favoring the least salient action even more than hiders » ; il rapporte aussi
     que, pour RTH, les cacheurs ne s'attendaient pas à ce que « the seekers too, will tend to avoid the endpoints ».
     https://econweb.ucsd.edu/~vcrawfor/GamesWithNonNeutralFramesRevised1Oct18.pdf (texte extrait du PDF, mise en
     page abîmée : citation à relire sur le PDF.)
   Proposition, si l'atelier en veut une : « Dans les cases A, B, A, A, cacheurs et chercheurs choisissent le plus
   souvent le A du milieu, et les chercheurs plus encore (Rubinstein, Tversky et Heller, 1996). » Commentaire :
   « vérifié via Crawford (2018) et Hargreaves Heap et al. (2014), qui citent RTH ». L'évitement des bouts d'une
   rangée est à attribuer à Christenfeld (1995), *Psychological Science*, 6(1), 50-55, non lu.
   Avis : CORRIGÉ.
   Contre-vérification : À CORRIGER. PDF de Crawford relu (texte décodé du PDF) : « hiders and seekers both tended to
   favor the action the labeling RTH argued made least salient (like the central-A action in the A-B-A-A framing),
   with seekers favoring the least salient action even more than hiders » et « did not expect that the seekers too,
   will tend to avoid the endpoints » sont exacts ; le PDF confirme aussi la phrase sur Christenfeld (1995) citée
   via Hargreaves Heap et al. Le dépôt de l'UEA refuse la lecture automatique (Anubis) : non relu. Mais « favor »
   veut dire « plus souvent que l'équilibre », soit une fois sur quatre, et non « le plus souvent » : une note de
   Crawford signale un traitement où, chez les cacheurs, les A des bouts dépassent le A du milieu, « which is still
   chosen above chance ». Texte corrigé : « Dans les cases A, B, A, A, cacheurs et chercheurs choisissent le A du
   milieu plus d'une fois sur quatre, plus souvent que le hasard, et les chercheurs plus encore (Rubinstein, Tversky
   et Heller, 1996). » Commentaire inchangé.

6. **Cum hoc ergo propter hoc (S23)** : seconde source trouvée, en plus de l'IEP (« Fallacies », déjà noté).
   - Seifert, Harrington, Michal et Shah, *Cognitive Research: Principles and Implications*, 7, 4, 2022 (PMC8755867,
     doi:10.1186/s41235-021-00347-5) : « cum hoc ergo propter hoc (“with this, therefore because of this”)—occurs when
     two coinciding events are assumed to be related through cause and effect. »
   - Trajanoska et Rivadeneira, *Current Osteoporosis Reports*, 16, 531-540, 2018 (PMC6153565) : « cum hoc ergo propter
     hoc (“with this, therefore because of this”) and post hoc ergo propter hoc (“after this, therefore because of
     this”) ».
   Proposition inchangée (`tests/propositions-etymologies.md`, S23) : « Cum hoc ergo propter hoc : en latin, “avec
   ceci, donc à cause de ceci”. »
   Avis : TROUVÉ (IEP et deux articles revus concordent mot pour mot).
   Contre-vérification : VALIDÉ. Seifert et al. (PMC8755867) relu : « This error in reasoning—cum hoc ergo propter hoc
   (“with this, therefore because of this”) » ; avec l'IEP déjà noté, deux sources sérieuses concordent.

7. **Paréidolie (B33)** : Larousse, dictionnaire de français, « paréidolie » : « (du grec eidôlon, simulacre,
   fantôme, image) » ; définition : « Tendance naturelle à voir des formes familières (un visage, un animal, par
   exemple) dans des images vagues ou ambiguës ».
   https://www.larousse.fr/dictionnaires/francais/par%C3%A9idolie
   Le préfixe *para-* n'y est pas expliqué ; Merriam-Webster et Etymonline refusent la lecture automatique (403) ;
   le dictionnaire de l'Académie de médecine n'a pas l'entrée.
   Avis : TROUVÉ en partie (une seule source sérieuse). Possible seulement : « du grec eidôlon, “image” (Larousse) »,
   si une source unique de dictionnaire suffit au propriétaire ; sinon, rien.
   Contre-vérification : VALIDÉ, pour « du grec eidôlon, “image” » seulement. Larousse relu (« du grec eidôlon,
   simulacre, fantôme, image »). Seconde source indépendante lue : Dictionary.com (Random House), « pareidolia » :
   « from German Pareidolien, plural of Pareidolie, equivalent to par(a)- + eidol(on) + -ia ». Deux dictionnaires
   concordent sur *eidôlon* ; aucun des deux ne glose *para-* : ne rien en dire. Commentaire : « vérifié dans Larousse
   et Dictionary.com ».

11. **Taux de Lecoutre (1992) et de Tversky et Kahneman (1971, 1972), dates d'`EVENEMENTS`, Itza (source primaire de
    Jones, 1998)** : pas de nouvelle recherche (aucun chiffre précis noté pour les premiers ; Itza a déjà deux sources
    secondaires validées le 17 décembre).

## Écartés

8. **Apophénie (B33) et cryptomnésie (B27)** : Larousse n'a pas « apophénie » ; « cryptomnésie » y figure sans
   étymologie. Académie de médecine : aucune des deux. Merriam-Webster (403).
   Avis : INTROUVABLE. Rien à proposer.
   Contre-vérification : REJETÉ. Aucune étymologie sourcée : rien à intégrer.

9. **Secundum quid (S27)** : pas de nouvelle source lue. Avis : INTROUVABLE.
   Contre-vérification : REJETÉ. Aucune source nouvelle : rien à intégrer.

10. **Monte-Carlo, 18 août 1913 (26 noirs de suite)** : aucune source de 1913. Les six exemplaires de Huff, *How to
    Take a Chance* (1959) sur archive.org sont en prêt contrôlé, recherche plein texte refusée. Les pages trouvées
    (IFLScience, sites de jeux, Wikipédia) ne citent aucune source d'époque ; Papers Past (Nouvelle-Zélande) ne renvoie
    rien de lisible.
    Avis : INTROUVABLE. Garder l'anecdote hors du site.
    Contre-vérification : REJETÉ. Aucune source d'époque ni secondaire sérieuse lue : l'anecdote reste hors du site.
