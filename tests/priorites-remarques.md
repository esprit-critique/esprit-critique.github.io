# Remarques sur le site : ordre de priorité

Classement du 6 décembre 2026 des remarques du propriétaire, à cocher au fil des lots. Décision du 18 novembre :
pas de nouvel atelier, on enrichit les ateliers existants.

## Priorité 1

- [x] Documentation cohérente avec le site (README, description du dépôt, nombres). PR #179.
- [x] Retour arrière : la page garde sa position (transitions de vue qui remontaient en haut). PR #179.
- [x] Révisions jamais vides : la série est complétée par des notions vues fragiles et des notions jamais vues,
      étiquetées « Pour consolider » ou « Nouvelle notion ». PR #179.
- [x] Grand test : sources jamais ouvertes ou « à vérifier » contre-vérifiées (tests/propositions-gt-sources-1 à 6.md),
      puis intégrées (source corrigée, textes corrigés en français et en anglais, éléments rejetés masqués). Lots 1 à 7.

## Priorité 2

Décisions du 7 décembre 2026 : piège annoncé à l'ouverture, sans faux fait, et sans que rien ne le laisse deviner ;
lien « Signaler une erreur » ; une réponse défendable vaut un demi-point, avec une explication qualitative soignée ;
environ une question saine sur huit, placée au hasard (ni position ni nombre fixes par série).

- [ ] Réponses « aucun biais » dans le quiz, pour ne pas apprendre à voir des biais partout.
- [ ] Accepter une seconde réponse défendable quand deux notions voisines conviennent.
- [x] Message « Vérifiez-nous » et exercice où l'on vérifie soi-même un cas du site (sans faux fait caché) : piège
      « Le saviez-vous ? » à l'accueil, « Et ce site-ci ? » dans la Lecture latérale.
- [ ] Cas culturellement plus variés dans les prochains lots de cas célèbres.

## Priorité 3

- [ ] Transfert : situations non annoncées, mesure différée.
- [ ] Profil par compétences : notions, raisonnement, calibration, vérification, transfert ; reconnaître, construire,
      changer d'avis.
- [ ] Exercices de méthode scientifique dans les ateliers existants (inventaire d'abord).
- [ ] Désinformation et loi de Brandolini : prolonger l'existant.
- [ ] Découvrir, s'entraîner, combiner, transférer : par les parcours.
- [ ] Raisonnement ouvert et collectif.
- [ ] Densité des pages et premier contact (onboarding).

## Hors code

- [ ] Relecture scientifique indépendante.
- [ ] Relecture de la traduction par un anglophone.
- [x] Lien « Signaler une erreur » (pied de page, fiches, guide, piège, Lecture latérale).

## Reprise (7 décembre 2026, arrêt à la limite d'usage)

Point 4 en cours sur la branche `situations-saines` (commit de travail, pas de PR) : 30 situations saines intégrées
(champ `saine` des fiches, FR et EN, contre-vérifiées dans `tests/propositions-situations-saines.md`), option
« aucune erreur » en dernier, une chance sur huit par question (`PART_SAINES`), clé `vigilance`, bloc « Vigilance » du
portrait, traductions faites. Restent 3 échecs de banc à corriger : `ateliers` « portrait : page affichée (15 cartes) »
(le bloc Vigilance ajoute une carte : mettre le compte à jour) ; `test` « sauvegarde … sans perte (25 clés) » et
« sauvegardes automatiques … » (probablement la nouvelle clé `vigilance` ou la forme de `memoire` : lire le détail du
rapport). Puis bancs complets, PR, CI, fusion. Ensuite point 5 (demi-point, explication qualitative), puis 7.
