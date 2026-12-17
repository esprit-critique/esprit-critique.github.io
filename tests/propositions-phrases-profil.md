# Sources des phrases d'accueil qui évoquent un effet (17 décembre 2026)

> **Bilan de la contre-vérification (17 décembre 2026)** : 1 validé (point 2), 1 à corriger (point 1), 0 rejeté.
> Sources lues dans Europe PMC (notices PubMed avec résumé : PubMed lui-même refuse les requêtes automatiques) et sur le
> site de l'université de Nottingham.

Le propriétaire garde ces phrases telles quelles (`static/profil.js`) ; il faut seulement une source vérifiée, notée en
commentaire, pour l'effet qu'elles évoquent. Si l'effet n'est pas établi, le dire : la phrase sera alors adoucie
(« peut paraître ») et le propriétaire consulté.

1. `profil.js:792` « Une partie de nuit ? Méfiez-vous : à cette heure-ci, tout semble convaincant. » et
   `profil.js:795` « À cette heure-ci, une théorie bizarre paraît plus convaincante. »
   Pistes : Frenda, Patihis, Loftus, Lewis et Fenn, « Sleep deprivation and false memories », Psychological Science,
   2014 (privation de sommeil → plus de faux souvenirs après désinformation) ; Tubbs, Fernandez, Grandner, Perlis et
   Klerman, « The Mind After Midnight: Nocturnal Wakefulness, Behavioral Dysregulation, and Psychopathology »,
   Frontiers in Network Physiology, 2022 (hypothèse : l'éveil nocturne altère le jugement) ; études sur fatigue et
   pensée analytique / croyance aux théories du complot, s'il en existe de sérieuses.
   Question : l'effet « la nuit / la fatigue, on accepte plus facilement des affirmations douteuses » est-il établi,
   plausible (hypothèse publiée), ou non soutenu ?

   Contre-vérification : À CORRIGER (hypothèse plausible, non établie ; l'heure elle-même n'est testée par aucune étude).
   - Frenda, S. J., Patihis, L., Loftus, E. F., Lewis, H. C. et Fenn, K. M. (2014). Sleep deprivation and false
     memories. *Psychological Science*, 25(9), 1674-1681. doi:10.1177/0956797614534694 (PMID 25031301). Résumé lu :
     24 h sans sommeil augmentent les faux souvenirs dans une tâche de désinformation, « under certain conditions » :
     seulement si la privation précède l'encodage de l'événement, pas si elle le suit. Il s'agit de mémoire, pas de
     croyance en une affirmation.
   - Jolley, D., Dinnick, I., Burgin, L., Ryan, S., Morgan-Finn, O. et Muncer, S. (2026, en ligne 2025). Investigating
     the link between sleep quality and belief in conspiracy theories. *Journal of Health Psychology*, 31(1), 296-313.
     doi:10.1177/13591053251320598 (PMID 40071516). Résumé lu, et communiqué de l'université de Nottingham
     (12 mars 2025) : 540 + 575 participants ; un mauvais sommeil sur le mois écoulé est corrélé à une plus forte
     croyance aux théories du complot (et la renforce après exposition à une théorie sur l'incendie de Notre-Dame),
     avec un effet indirect par la dépression. Sommeil mesuré, non manipulé : pas de lien causal démontré.
   - Tubbs, A. S., Fernandez, F. X., Grandner, M. A., Perlis, M. L. et Klerman, E. B. (2022). The Mind After Midnight:
     nocturnal wakefulness, behavioral dysregulation, and psychopathology. *Frontiers in Network Physiology*, 1,
     830338. doi:10.3389/fnetp.2021.830338 (PMID 35538929, PMC9083440). Revue qui *propose* une hypothèse (biais
     attentionnels, affect négatif, désinhibition préfrontale la nuit) ; elle ne traite pas de crédulité.
   - Une étude de terrain (festival, 2023, université de Maastricht) serait négative ; vue seulement dans un résultat
     de recherche, non lue : à ne pas citer.
   Fidélité : « tout semble convaincant » et « une théorie bizarre paraît plus convaincante » à cette heure-ci = non
   soutenu tel quel ; « fatigué, on peut se laisser plus facilement convaincre » = hypothèse plausible. Formulations
   proposées au propriétaire : « Une partie de nuit ? Méfiez-vous : fatigué, on se laisse plus facilement
   convaincre. » et « Quand on manque de sommeil, une théorie bizarre peut paraître plus convaincante. C'est le moment
   idéal pour ne pas la croire. »
   Commentaire proposé pour `profil.js` :
   ```
   // Source : Frenda et al. (2014), Psychological Science, 25(9), 1674-1681, doi:10.1177/0956797614534694
   // (24 h sans sommeil : plus de faux souvenirs après désinformation) ; Jolley et al. (2026), Journal of Health
   // Psychology, 31(1), 296-313, doi:10.1177/13591053251320598 (mauvais sommeil corrélé à la croyance aux théories
   // du complot). Hypothèse plausible, non établie : d'où « peut ».
   ```

2. `profil.js:778` « la régularité bat l'acharnement » : effet d'espacement. Piste : Cepeda, Pashler, Vul, Wixted et
   Rohrer, « Distributed practice in verbal recall tasks: A review and quantitative synthesis », Psychological
   Bulletin, 2006 (déjà cité dans le guide, `index.html`).

   Contre-vérification : VALIDÉ (établi).
   - Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T. et Rohrer, D. (2006). Distributed practice in verbal recall
     tasks: a review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354-380.
     doi:10.1037/0033-2909.132.3.354 (PMID 16719566). Résumé lu : méta-analyse de 839 comparaisons (317 expériences,
     184 articles) ; à temps d'étude égal, des séances espacées donnent un meilleur souvenir que des séances massées,
     et l'intervalle optimal croît avec le délai de rétention.
   - Source indépendante : Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J. et Willingham, D. T. (2013).
     Improving students' learning with effective learning techniques. *Psychological Science in the Public
     Interest*, 14(1), 4-58. doi:10.1177/1529100612453266 (PMID 26173288). Résumé lu : la pratique distribuée reçoit
     l'appréciation « high utility », avec les tests de rappel.
   Fidélité : « la régularité bat l'acharnement » = établi, à lire comme « répartir vaut mieux que tout faire d'un
   coup » (la comparaison porte sur un même temps total).
   Commentaire proposé pour `profil.js` :
   ```
   // Source : Cepeda et al. (2006), Psychological Bulletin, 132(3), 354-380, doi:10.1037/0033-2909.132.3.354
   // (effet d'espacement, 839 comparaisons) ; confirmé par Dunlosky et al. (2013), Psychological Science in the
   // Public Interest, 14(1), 4-58.
   ```
