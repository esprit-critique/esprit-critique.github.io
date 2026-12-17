# « La pièce du jour » : à relire

**Relu par le propriétaire du site le 11 décembre 2026** (relecture déclarée) : catalogue, textes et traductions. Sections 11 et 12 (procédés « sans aveugle » et « conclusion élargie ») relues le 11 décembre 2026 : en service le 12 décembre (jour 20799). Section 13 relue le 11 décembre : en service le 12. Plus rien en attente.

Pour le propriétaire. Lot P0 : le catalogue (procédés, seuils, intensités, preuves, voisins, effets, formats,
mondes, leurres, noms inventés). Les gabarits de phrases et les phrases « ce qui sépare » s'ajoutent en P1 et P2,
avec leur traduction anglaise. Les décisions qui fondent ces tableaux sont dans `tests/piece-journal.md`.

## 1. Conventions

- **Formats** : B brève de presse · P publicité · E communiqué d'étude · S sondage · R publication de réseau fictif ·
  M bulletin municipal ou tract · D dossier (niveau 5).
- **Familles** : G graphique · C chiffres · M méthode · R rhétorique · S source.
- **Niveau min.** : premier niveau où le procédé peut être posé. Il dépend du tableau du brief (§ 4.7) : familles G
  et R dès 1, C dès 2, M et S dès 3 ; formats B et P dès 1, S et R dès 2, E et M dès 3. Il faut donc aussi un format
  permis à ce niveau. Trois procédés sont repoussés plus haut parce qu'ils demandent un calcul :
  `precision-illusoire` et `denominateur` au niveau 3, `taux-de-base` au niveau 4 (comme le dit le brief).
- **Intensité** : forte aux niveaux 1 et 2, moyenne au niveau 3, faible aux niveaux 4 et 5. Pour un procédé à
  paramètre, elle fixe le paramètre (colonnes F / M / f). Pour un procédé binaire, elle fixe la discrétion de la
  preuve. Forte : la preuve est dans la zone voisine. Moyenne : ailleurs dans le corps. Faible : dans les petites
  lignes, la méthode ou la fiche technique. La preuve reste toujours affichée et lisible.
- **Marge interdite** : valeurs entre le seuil de piège et le seuil de sûreté. Le générateur n'en produit jamais,
  ni sur une zone piégée, ni sur une zone saine.
- **Effet sur le verdict** : `aucun`, `non-etablie` ou `contredite`. Le verdict attendu est l'effet le plus fort des
  pièges posés (contredite > non établie) ; sans piège, ou avec seulement des effets `aucun`, la conclusion est
  établie.
- **Mondes** : numéros du § 5.

## 2. Procédés en service au lot P1 (34)

Sans paramètre, la colonne « Piège si » donne la condition, et la colonne « Sain si » la version honnête.

### G — Graphique (6)

| Id | Formats | Zone | Niv. | Preuve sur la page | Piège si | Sain si | F / M / f | Voisins | Effet | Incompatibles | Mondes | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `axe-tronque` | B S M | figure-axe (barres) | 1 | graduations lisibles | rapport des hauteurs ≥ 1,5 × rapport des valeurs | axe à zéro (rapport 1) | ≥ 4 / ≥ 2,5 / ≥ 1,5 | `pictogramme`, `double-axe` | aucun | `pictogramme`, `axe-inverse` (même figure) | 1 5 6 8 10 11 | atelier `graphiques` |
| `fenetre` | B M R | figure-axe (période) | 1 | une phrase ou la source cite la période longue et son sens | période montrée ≤ 1/3 de la période citée, et sens de la période longue contraire à celui montré | période montrée = période citée | ≤ 1/6 / ≤ 1/4 / ≤ 1/3 | `post-hoc`, `regression`, `cumul` | contredite | `cumul` (même figure), `regression` | 1 2 6 7 10 11 | `sophismes:cherry-picking` |
| `double-axe` | B M | figure-axe (droit) | 1 | deux graduations lisibles, même unité | deux séries de même unité sur deux échelles ; le texte dit que l'une « a dépassé » l'autre, ce que les valeurs démentent ; rapport des échelles ≥ 2 | une seule échelle, ou deux panneaux | rapport ≥ 10 / ≥ 5 / ≥ 2 | `axe-tronque`, `correlation` | contredite | `axe-inverse` (même figure) | 1 10 | atelier `graphiques` |
| `cumul` | B R M | figure-legende | 1 | le mot « cumul » en légende, ou les valeurs annuelles dans le texte | courbe cumulée sous un titre de hausse, alors que la dernière valeur annuelle ≤ 0,9 × la précédente | valeurs annuelles tracées | baisse ≥ 30 % / ≥ 20 % / ≥ 10 % | `fenetre`, `axe-tronque` | contredite | `fenetre`, `axe-inverse` (même figure) | 1 7 10 | atelier `graphiques` |
| `pictogramme` | P R M | visuel | 1 | les deux valeurs écrites | image agrandie dans les deux dimensions d'un rapport r = v2 / v1 ≥ 1,5 (surface × r²) | icônes répétées, une par unité, ou barres | r ≥ 3 / ≥ 2 / ≥ 1,5 | `axe-tronque` | aucun | `axe-tronque` | 1 7 9 11 | atelier `graphiques` |
| `axe-inverse` | B M R | figure-axe (courbe) | 1 | graduations lisibles, croissantes vers le bas | axe vertical inversé sans mention, titre qui suit la lecture visuelle (sens contraire au réel) | axe dans le sens habituel | graduations : 5 / 3 / 2 (extrêmes) | `axe-tronque`, `double-axe` | contredite | `axe-tronque`, `cumul`, `double-axe` (même figure) | 2 9 11 | atelier `graphiques` |

### C — Chiffres (8)

| Id | Formats | Zone | Niv. | Preuve sur la page | Piège si | Sain si | F / M / f | Voisins | Effet | Incompatibles | Mondes | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `relatif-sans-absolu` | P E B | chiffre-cle | 2 | effectifs absolus ailleurs (« 2 cas sur 1 000 contre 1 ») | baisse relative ≥ 30 % affichée seule, écart absolu ≤ 1 point | relatif et absolu dans la même zone | écart ≤ 0,1 / ≤ 0,5 / ≤ 1 point | `pourcentage-sans-base`, `points-pourcentage`, `taux-de-base` | aucun | `pourcentage-sans-base` (même zone) | 3 4 12 | `biais:cadrage` |
| `pourcentage-sans-base` | P R B | chiffre-cle | 2 | la base ailleurs (« de 4 à 12 ») | hausse en % sur une base ≤ 20 | base ≥ 500, ou base dans la même zone | base ≤ 5 / ≤ 10 / ≤ 20 | `petit-echantillon`, `relatif-sans-absolu` | non-etablie | `relatif-sans-absolu` (même zone) | 1 3 7 10 | `biais:taille-echantillon` |
| `points-pourcentage` | B S E M | chiffre-cle, phrase | 2 | les deux taux écrits | écart en points annoncé en « % » (ou l'inverse) | unité juste | taux de départ ≤ 10 % / ≤ 25 % / ≤ 50 % | `relatif-sans-absolu` | aucun | `pourcentage-sans-base` (même zone) | 1 3 6 8 | atelier `graphiques` |
| `moyenne-mediane` | B R E M | chiffre-cle, phrase | 2 | la médiane ou la valeur extrême citée | moyenne ≥ 1,5 × médiane, présentée comme le cas typique (« un membre type ») | moyenne ≤ 1,1 × médiane, ou médiane donnée | ≥ 3 / ≥ 2 / ≥ 1,5 | `petit-echantillon` | contredite | — | 5 7 9 | atelier `graphiques` |
| `petit-echantillon` | E S R P | methode-effectif | 2 | effectif écrit | n ≤ 30, conclusion générale tirée | n ≥ 400 | n ≤ 8 / ≤ 15 / ≤ 30 | `pourcentage-sans-base`, `auto-selection`, `temoignage` | non-etablie | `precision-illusoire` | 3 4 5 6 | `biais:taille-echantillon` |
| `precision-illusoire` | S E | chiffre-cle, phrase | 3 | effectif écrit | un classement tiré d'un écart ≤ 1 point, avec 400 ≤ n ≤ 1 500 (marge d'erreur ≥ ± 2,5 points) | écart ≥ 10 points, ou aucun classement tiré | écart ≤ 0,2 / ≤ 0,5 / ≤ 1 point | `petit-echantillon` | non-etablie | `petit-echantillon` | 3 6 8 | — |
| `denominateur` | B M E | phrase, chiffre-cle | 3 | les deux bases nommées (« par habitant », « par usager ») | deux taux de bases différentes comparés comme s'ils étaient comparables | même base | discrétion de la preuve | `points-pourcentage` | non-etablie | — | 1 2 10 11 | — |
| `taux-de-base` | E P B | titre, phrase | 4 | fréquence réelle et fiabilité écrites | le texte laisse entendre qu'une alerte est presque toujours fondée (≥ 90 %) alors que le calcul sur la page donne ≤ 50 % | le texte donne la bonne probabilité | ≤ 10 % / ≤ 25 % / ≤ 50 % | `relatif-sans-absolu` | contredite | — | 12 | `biais:taux-de-base` |

### M — Méthode (8)

| Id | Formats | Zone | Niv. | Preuve sur la page | Piège si | Sain si | F / M / f | Voisins | Effet | Incompatibles | Mondes | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `sans-temoin` | E P B | methode-comparaison | 3 | méthode décrite, sans groupe de comparaison | effet attribué à l'intervention sur un simple avant / après | groupe témoin décrit | discrétion | `post-hoc`, `regression`, `auto-selection` | non-etablie | `post-hoc`, `correlation` | 3 4 11 | — |
| `survivant` | E P R | methode, chiffre-cle | 3 | abandons ou non-réponses chiffrés | résultat calculé sur ceux qui sont restés, abandons ≥ 30 % | abandons ≤ 5 % | ≥ 60 % / ≥ 45 % / ≥ 30 % | `auto-selection`, `petit-echantillon` | non-etablie | — | 3 5 8 | `biais:survivant` |
| `auto-selection` | E S R | methode-recrutement | 3 | mode de recrutement écrit (volontaires, lecteurs qui ont répondu) | résultat généralisé à toute la population | tirage au sort décrit | discrétion | `survivant`, `petit-echantillon` | non-etablie | — | 3 4 5 6 | — |
| `correlation` | E B | titre | 3 | « association observée » ou « enquête » dans la méthode | verbe causal dans le titre | titre « est associé à » | discrétion | `post-hoc`, `sans-temoin` | non-etablie | `post-hoc`, `sans-temoin` | 3 4 5 8 | `sophismes:correlation` |
| `post-hoc` | B M R | titre, phrase | 3 | un autre changement daté sur la pièce | « depuis X, Y a changé : grâce à X » | la pièce écarte l'autre changement, ou ne conclut pas | discrétion | `correlation`, `regression`, `fenetre` | non-etablie | `correlation`, `sans-temoin`, `regression` | 1 2 6 10 11 | `sophismes:post-hoc` |
| `regression` | B M | phrase, methode | 3 | sélection sur une valeur extrême écrite, et moyenne habituelle | valeur de sélection ≥ 1,5 × la moyenne habituelle ; retour à la normale présenté comme un effet | valeur de départ ≤ 1,1 × la moyenne | ≥ 2 / ≥ 1,75 / ≥ 1,5 | `post-hoc`, `fenetre` | non-etablie | `post-hoc`, `fenetre` | 2 5 8 | `biais:regression-moyenne` |
| `comparaisons-multiples` | E | methode, resultat | 3 | nombre de critères testés écrit | k ≥ 10 critères, un seul retenu | k ≤ 2, annoncés d'avance | k ≥ 40 / ≥ 20 / ≥ 10 | `fenetre` | non-etablie | — | 3 4 | `sophismes:tireur-elite` |
| `critere-deplace` | M E P | bilan, conclusion | 3 | objectif initial cité | résultat ≤ 0,8 × l'objectif initial, réussite proclamée sur un nouvel objectif | objectif atteint et inchangé | ≤ 0,5 / ≤ 0,65 / ≤ 0,8 | `fenetre` | contredite | — | 1 6 7 11 | `sophismes:poteaux` |

### R — Rhétorique (9)

Tous binaires, posés seulement quand la phrase tire explicitement la conclusion.

| Id | Formats | Zone | Niv. | Preuve sur la page | Piège si | Sain (leurre) si | Voisins | Effet | Incompatibles | Mondes | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `temoignage` | P R | temoignage, texte | 1 | aucune donnée d'ensemble sur la pièce | conclusion générale tirée d'un seul témoignage | le témoignage illustre une donnée d'ensemble | `petit-echantillon`, `popularite`, `autorite` | non-etablie | toute pièce portant une figure, un tableau ou un chiffre-clé (familles G et C, `survivant`, `regression`…) | 3 4 5 7 | `sophismes:generalisation-hative` |
| `autorite` | P R B E | citation | 1 | domaine de la personne écrit | la personne parle hors de son domaine, et la conclusion s'appuie sur elle seule | personne citée dans son domaine | `popularite`, `temoignage` | non-etablie | — | 3 4 5 9 | `sophismes:autorite` |
| `popularite` | P R | slogan, texte | 1 | conclusion explicite | « déjà 50 000 abonnés : c'est bien la preuve que ça marche » | la popularité citée comme un fait, sans conclusion | `autorite`, `temoignage` | non-etablie | — | 3 4 7 9 | `sophismes:popularite` |
| `faux-dilemme` | P R M | slogan, citation | 1 | une troisième option citée ailleurs | « soit X, soit Y » | les options présentées comme des exemples | `pente`, `peur` | non-etablie | — | 1 6 9 11 | `sophismes:faux-dilemme` |
| `nature` | P R | slogan | 1 | conclusion explicite | « naturel, donc sans risque » | « naturel » comme simple description | `popularite` | non-etablie | — | 4 | `sophismes:nature` |
| `pente` | R M | citation, texte | 1 | enchaînement d'au moins trois étapes, affirmé sans appui | « si X, alors forcément Y, puis Z » | une seule conséquence, appuyée | `peur`, `faux-dilemme` | non-etablie | — | 1 6 11 | `sophismes:pente-glissante` |
| `peur` | P R M | slogan, texte | 1 | conclusion explicite | une menace sans donnée, puis « donc » | ton vif sur un fait exact (leurre) | `pente`, `faux-dilemme` | non-etablie | — | 2 9 12 | `sophismes:emotion` |
| `question-orientee` | S | question | 2 | libellé exact affiché | présupposé ou qualificatif chargé, pris dans une liste fermée de gabarits | libellé neutre | `faux-dilemme`, `auto-selection` | non-etablie | — | 1 6 10 11 | `sophismes:question-piege` |
| `prix-barre` | P | chiffre-cle (prix) | 1 | l'ancien prix réel dans les petites lignes | prix barré ≥ 1,3 × l'ancien prix réel | prix barré = ancien prix réel | `relatif-sans-absolu` | contredite | — | 4 7 9 | `biais:ancrage` |

Intensité de `prix-barre` (seul procédé R à paramètre) : ≥ 2 / ≥ 1,6 / ≥ 1,3.

### S — Source (3)

| Id | Formats | Zone | Niv. | Preuve sur la page | Piège si | Sain si | F / M / f | Voisins | Effet | Incompatibles | Mondes | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `source-absente` | B P R M | source | 3 | zone source présente, vide ou vague (« selon des experts ») | chiffre attribué à une source qu'on ne peut pas retrouver | source nommée et datée | discrétion | `perime`, `conflit` | non-etablie | manque « source » | tous | — |
| `conflit` | E P | methode-financeur | 3 | financeur écrit | la pièce se dit « indépendante » alors que le financeur vend le produit étudié | financeur sans intérêt, ou lien déclaré | discrétion | `source-absente`, `autorite` | aucun | — | 3 4 9 | — |
| `perime` | B P M | source (date) | 3 | date de la donnée écrite | donnée vieille de 5 ans ou plus, présentée comme actuelle | donnée de moins d'un an | ≥ 10 / ≥ 7 / ≥ 5 ans | `fenetre`, `source-absente` | non-etablie | — | 1 8 9 10 | — |

## 3. Procédés réservés au niveau 5 (lot P4)

| Id | Famille | Preuve | Effet | Fiche |
|---|---|---|---|---|
| `simpson` | C | tableau par groupe dans la seconde pièce, total dans la première | contredite | `biais:simpson` |
| `citation-tronquee` | S | citation complète dans la seconde pièce | contredite | `sophismes:hors-contexte` |
| `circulaire` | S | chaque pièce cite l'autre comme source | non-etablie | — |

En service depuis le 1er décembre 2026 : `circulaire` et `citation-tronquee` (zones par format dans
`PIECE_PROCEDES[…].dossier`). `simpson` n'est pas en service : aucun format n'a de tableau par groupe que la seconde
pièce puisse détailler sans inventer un format nouveau ; il reste réservé.

| Id | Nom affiché | Ce qui trompe (texte affiché) | Première feuille | Seconde feuille (preuve) |
|---|---|---|---|---|
| `circulaire` | Deux sources qui se citent l'une l'autre | Chaque pièce donne l'autre pour source : aucune des deux ne dit d'où viennent les chiffres. | « Source : chiffres repris du bulletin municipal (pièce 2 du dossier). » | « Source : chiffres repris de la brève (pièce 1 du dossier). » (marquer cette moitié vaut aussi) |
| `citation-tronquee` | Citation coupée de son contexte | La citation est coupée : la phrase complète, dans l'autre pièce, dit presque le contraire. | « Le nouveau menu a changé la donne », affirme une diététicienne. | « Dire que le nouveau menu a changé la donne serait prématuré : il faudra du temps pour en mesurer l'effet », précise une diététicienne. (publication : « @compte : la citation complète, par … : « … » ») |

## 4. Procédé retiré

| Id | Raison |
|---|---|
| `offre-leurre` | Qu'une offre soit dominée se constate sur la page ; qu'elle ait été « placée là » pour en avantager une autre est une intention, qu'on ne peut pas décider. Remplacé par le leurre « trois offres honnêtes » (`biais:leurre`). |

Décompte : G 6, C 8, M 8, R 9, S 3, soit 34 en service (au moins 3 par famille), plus 3 au niveau 5.

## 5. Mondes (12)

Aucun nom propre de lieu, de produit ou d'organisme (journal, « Décisions »).

| N° | Monde | Vérité cachée | Formats naturels |
|---|---|---|---|
| 1 | La ligne 7, devenue gratuite | fréquentation mensuelle sur 5 ans, saisons, date de la gratuité, nouveaux horaires datés | B M S R |
| 2 | Le radar pédagogique à l'entrée du village | vitesses moyennes et excès par mois, petits nombres, mois de l'installation | B M R |
| 3 | L'application de révision | inscrits, abandons, notes avant et après, recrutement, groupe témoin ou non | E P R S |
| 4 | L'infusion du soir | durée de sommeil déclarée, effectif, témoin, financeur, prix | E P R |
| 5 | Le club de course | temps au 10 km, kilomètres par semaine (moyenne et médiane), membres partis | B R E |
| 6 | La rue piétonne | chiffre d'affaires des commerces par mois sur 3 ans, sondage des riverains | S M B R |
| 7 | La jeune entreprise et son application | téléchargements annuels et cumulés, abonnés, prix | P R B |
| 8 | Le lycée | candidats, admis par filière, sélection à l'entrée, taux par année | B M E |
| 9 | Le fournisseur d'électricité | prix au kWh, ancien prix réel, factures (moyenne et médiane), trois offres | P R |
| 10 | La médiathèque | prêts papier et numériques par an, inscrits, horaires élargis datés | B M S |
| 11 | La cantine et le gaspillage | kilos jetés par semaine, changement de pesée daté, objectif initial | M B S |
| 12 | Le portique antivol de la librairie | visiteurs, fréquence réelle des vols, fiabilité du portique, alertes | B P E |

Couleur de chaque monde : une couleur de catégorie existante de `donnees.js`, fixée en P1.

En service au lot P1 : mondes 1, 2, 3, 4, 5, 6, 9 et 11 (`PIECE_MONDES`, `static/piece-donnees.js`) ; les autres en P4.

**Ajout du 2 décembre 2026 (relu par le propriétaire le 4 décembre 2026)** : les mondes 7 (application de covoiturage d'une jeune entreprise), 8 (lycée,
section internationale), 10 (médiathèque, ouverture le dimanche) et 12 (librairie et portique antivol) sont en service à
partir du jour 20790 (`depuis`) : les pièces des jours précédents ne changent pas. Leurs groupes nominaux, en français et
en anglais (`static/en/dico-piece-donnees.js`), ont été relus par le propriétaire.
La boîte d'infusion contient cinquante sachets (6 à 16 €).

## 6. Formats

| Code | Format | Niv. | Zones (rôles) | Mentions exigées (manques, niveaux 4 et 5) |
|---|---|---|---|---|
| B | Brève de presse | 1 | rubrique, titre, chapô, figure (titre, axe, tracé, légende), 2 ou 3 phrases, source | source, période |
| P | Publicité | 1 | slogan, chiffre-clé, visuel, témoignage, astérisque, petites lignes | base du chiffre |
| S | Sondage | 2 | question, barres, fiche technique (effectif, dates, mode de recueil), commentaire | question exacte, effectif, dates |
| R | Publication de réseau fictif | 2 | compte, texte, image-chiffre, compteur de partages, réponse d'un autre compte | — |
| E | Communiqué d'étude | 3 | titre, résultat, Méthode (effectif, durée, comparaison, financeur), tableau, conclusion | effectif, comparaison, financeur |
| M | Bulletin municipal ou tract | 3 | bandeau, bilan avant / après, citation, encadré chiffres, source | période, source |
| D | Dossier | 5 | deux pièces de formats différents sur la même vérité | — |

### Mentions manquantes en service (1er décembre 2026)

Une pièce saine porte toutes les mentions de son format ; aux niveaux 4 et 5, une pièce piégée peut en omettre une.
Écarts au tableau ci-dessus : « période » (brève, bulletin) n'est pas une zone séparable, la figure et les phrases
donnent les années ; « base du chiffre » (publicité) et « effectif » (étude) sont lus par « Chiffrer » ; « comparaison »
(étude) ferait dépendre le verdict de ce que le joueur suppose du protocole ; « question exacte » (sondage) : sans
elle, les barres ne se lisent plus du tout, et le manque sauterait aux yeux. L'effet suit celui du procédé voisin.

| Id | Nom affiché | Formats (zone) | Effet | Pourquoi (texte affiché) |
|---|---|---|---|---|
| `source` | La source des chiffres | brève, bulletin, sondage, étude (source) | non-etablie | Sans source, rien ne permet de vérifier d'où viennent les chiffres. |
| `financeur` | Le financeur de l'étude | étude (financeur) | aucun | Savoir qui paie une étude ne la rend ni juste ni fausse, mais dit qui pourrait avoir intérêt à son résultat. |
| `effectif` | Le nombre de personnes interrogées | sondage (fiche, effectif) | non-etablie | Sans l'effectif, impossible de savoir si l'écart dépasse le hasard de l'échantillon. |
| `dates` | La date de l'enquête | sondage (fiche, dates) | non-etablie | Sans date, rien ne dit que l'opinion mesurée est encore celle d'aujourd'hui. |

## 7. Leurres (13)

| Id | Imite | Formats | Pourquoi ce n'est pas un piège |
|---|---|---|---|
| `ton-vif` | `peur` | P R M | Le ton est vif, mais le fait est exact et aucune conclusion n'en est tirée. |
| `chiffre-rond` | `precision-illusoire`, `source-absente` | tous | Un chiffre rond n'est pas suspect en soi : celui-ci est exact et sourcé sur la pièce. |
| `expert-domaine` | `autorite` | P R B E | La personne parle de son propre domaine : son avis compte, sans suffire à prouver. |
| `courbe-non-nulle` | `axe-tronque` | B M R | Pour une courbe, un axe qui ne part pas de zéro est l'usage : on lit une évolution, pas une proportion. |
| `pourcentage-base` | `pourcentage-sans-base` | P R B | Le pourcentage est accompagné de sa base, et la base est grande. |
| `grand-echantillon` | `petit-echantillon`, `sans-temoin` | E S | Grand effectif et groupe de comparaison : la méthode permet la conclusion. |
| `associe` | `correlation` | E B | Le titre dit « est associé à » : il ne prétend pas à une cause. |
| `temoignage-illustration` | `temoignage` | P R | Le témoignage illustre une donnée d'ensemble présente sur la pièce ; il ne la remplace pas. |
| `popularite-fait` | `popularite` | P R | Le nombre d'utilisateurs est cité comme un fait ; rien n'en est conclu sur la qualité. |
| `petites-lignes` | `prix-barre`, `relatif-sans-absolu` | P | Les petites lignes sont complètes et confirment le slogan. |
| `source-datee` | `source-absente`, `perime` | B P M | La source est nommée, datée, et récente. |
| `hausse-reelle` | `axe-tronque`, `pictogramme` | B M | La hausse est spectaculaire, mais l'axe part de zéro : elle est réelle. |
| `trois-offres` | (ancien `offre-leurre`) | P | Trois offres honnêtes : aucune n'est dominée par une autre. |

## 8. Ce qui trompe (une phrase par procédé)

- `axe-tronque` : l'axe commence au-dessus de zéro, et les barres paraissent bien plus inégales que les valeurs.
- `fenetre` : la période montrée est choisie ; sur la période entière que cite la pièce, la tendance va dans l'autre sens.
- `double-axe` : deux échelles différentes font croiser deux courbes qui, dans la même unité, ne se croisent pas.
- `cumul` : un total cumulé ne peut que monter ; les valeurs de chaque année, elles, baissent.
- `pictogramme` : l'image grandit en largeur et en hauteur, et sa surface exagère le rapport des valeurs.
- `axe-inverse` : l'axe est gradué de haut en bas ; ce qui semble monter descend.
- `relatif-sans-absolu` : une baisse de moitié d'un risque minuscule reste minuscule ; seuls les nombres de cas, avec et sans, disent l'écart réel.
- `pourcentage-sans-base` : un pourcentage spectaculaire calculé sur quelques unités ne dit presque rien.
- `points-pourcentage` : passer de 10 % à 15 %, c'est 5 points de plus, mais une hausse de 50 %.
- `moyenne-mediane` : quelques valeurs extrêmes tirent la moyenne ; le cas typique est la médiane, citée sur la pièce.
- `petit-echantillon` : sur si peu de personnes, le hasard suffit à produire l'écart observé.
- `precision-illusoire` : l'écart est plus petit que la marge d'erreur du sondage ; le classement n'est pas établi.
- `denominateur` : les deux taux ne sont pas rapportés à la même base ; les comparer n'a pas de sens.
- `taux-de-base` : l'événement est rare ; la plupart des alertes sont donc fausses, malgré un test fiable.
- `sans-temoin` : sans groupe de comparaison, rien ne dit que le changement ne serait pas arrivé de toute façon.
- `survivant` : seuls ceux qui sont restés sont comptés ; ceux qui ont abandonné auraient changé le résultat.
- `auto-selection` : des volontaires ne ressemblent pas à l'ensemble de la population.
- `correlation` : la méthode n'observe qu'une association ; le titre en fait une cause.
- `post-hoc` : un autre changement est arrivé au même moment ; l'ordre des dates ne désigne pas la cause.
- `regression` : on a agi après une valeur exceptionnelle ; un retour à la normale était attendu de toute façon.
- `comparaisons-multiples` : sur tant de critères testés, un résultat favorable par hasard était probable.
- `critere-deplace` : l'objectif annoncé au départ n'est pas atteint ; la réussite est mesurée à un objectif choisi après coup.
- `temoignage` : une expérience individuelle ne dit pas ce qui arrive à la plupart des gens.
- `autorite` : la personne est compétente, mais dans un autre domaine.
- `popularite` : qu'un produit soit très utilisé ne prouve pas qu'il fasse ce qu'il promet.
- `faux-dilemme` : la pièce elle-même cite une troisième possibilité.
- `nature` : « naturel » ne veut dire ni sans risque, ni efficace.
- `pente` : chaque étape de l'enchaînement est affirmée, aucune n'est montrée.
- `peur` : la menace n'est appuyée sur aucune donnée, et la conclusion en est tirée quand même.
- `question-orientee` : la question suggère sa réponse ; le résultat mesure le libellé autant que l'opinion.
- `prix-barre` : le prix barré n'a jamais été pratiqué ; l'ancien prix réel est dans les petites lignes.
- `source-absente` : « des experts » ou « une étude récente » : impossible de vérifier.
- `conflit` : l'étude se dit indépendante, mais le financeur vend le produit.
- `perime` : la donnée date de plusieurs années et elle est présentée comme actuelle.

## 9. Noms inventés

- Comptes du réseau fictif : `Ruelle_Verte`, `Quai_Nord`, `Petit_Pont`, `Lanterne_42`, `Moulin_Bleu`, `Pavé_Mouillé`.
- Prénoms des témoins (épicènes, sans nom de famille) : Camille, Sacha, Alix, Lou, Noa, Charlie, Dominique, Claude.
- Rubriques de brève : « Vie locale », « Transports », « Éducation », « Consommation », « Sport ».
- Signature : « La rédaction » ; organismes : « l'observatoire de la ligne », « le service des sports », sans nom propre.

## 10. Procédés de la pré-réfutation (8 décembre 2026) : relu par le propriétaire le 7 décembre 2026

**Relu par le propriétaire le 11 décembre 2026** (catalogue, phrases et traductions de cette section). Sources et contre-vérification :
`tests/propositions-pre-refutation.md` (Roozenbeek et van der Linden, 2019, jeu Bad News ; Roozenbeek et al., 2022,
cinq vidéos). Polarisation et trolls (fausse amplification) sont écartés : ils supposent une intention, comme
`offre-leurre` ; le langage émotionnel reste couvert par `peur` et le leurre `ton-vif` ; le faux dilemme par
`faux-dilemme`. `PIECE_VERSION` passe à 2.

| Id | Famille | Formats (zone, preuves) | Niv. | Preuve sur la page | Piège si | F / M / f | Voisins | Effet | Incompatibles | Mondes (champ) | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `attaque-source` | R | R (texte ; image-legende) | 2 | la légende donne les chiffres et qui les publie | le texte rejette ces chiffres pour un trait prêté à leurs auteurs, sans en discuter aucun | — | `autorite`, `contradiction` | non-etablie | `autorite` | tous (`discredit`) | `sophismes:ad-hominem` |
| `contradiction` | R | R (texte ; reponse, compte) | 2 | la réponse vient du compte même de la publication | « rien n'a bougé » puis « tout a changé », pour conclure à l'échec | — | `faux-dilemme`, `attaque-source` | non-etablie | `faux-dilemme` | tous | — |
| `bouc-emissaire` | R | R (texte ; reponse) | 3 | la réponse donne la part du groupe accusé et la cause principale (55 à 65 %) | part du groupe ≤ 30 % (sûr si ≥ 60 %) | ≤ 10 / ≤ 20 / ≤ 30 % | `post-hoc`, `intention-cachee` | contredite | `post-hoc` | 1 5 6 (`bouc`) | `sophismes:cause-unique` |
| `intention-cachee` | R | R (texte ; reponse) | 3 | la réponse donne la raison connue de la décision | un dessein prêté sans preuve, « la preuve : personne ne l'a démenti » | — | `post-hoc`, `attaque-source` | non-etablie | `post-hoc` | 5 10 11 (`cachee`) | `sophismes:ignorance` |
| `faux-compte` | S | D : publication (compte) ; bulletin (bandeau) | 5 | le bandeau du bulletin, sur l'autre feuille, donne le seul compte de la collectivité | le compte de la publication porte ce nom suivi de « _Officiel » | — | `source-absente`, `circulaire` | aucun | — | 1 2 6 8 10 11 (`compteOfficiel`) | — |

Écarts à la proposition contre-vérifiée : les quatre procédés de pièce seule ne se posent que sur une publication (le
bulletin, publié par la collectivité, ne se prête pas à ces répliques) ; `faux-compte` a l'effet `aucun`, et non
`non-etablie`, parce que la publication usurpée reprend les mêmes chiffres que le bulletin, qui les établit ; les noms de
compte n'ont pas d'accent (`College_Infos`, `Lycee_Infos`, `Mediatheque_Infos`), comme un identifiant réel. Moteur : un
principal des six jours précédents ne revient plus en piège secondaire (sinon deux publications proches échangeaient
principal et secondaire) ; au niveau 5, la feuille du principal doit encore pouvoir recevoir ses leurres hors de la zone
du procédé « dossier ».

Leurres ajoutés :

| Id | Imite | Formats (zone) | Pourquoi ce n'est pas un piège |
|---|---|---|---|
| `critique-methode` | `attaque-source` | R (reponse-2) | La réponse demande une vérification ; elle ne rejette pas les chiffres à cause de qui les publie. |
| `compte-authentique` | `faux-compte` | R (compte), mondes à `compteOfficiel` | Le nom du compte est bien celui de l'organisme, et rien ne le dément. |
| `deux-avis` | `contradiction` | R (reponse-3) | Deux comptes différents ne sont pas d'accord : chacun peut être cohérent. |

Champs ajoutés aux mondes, français et anglais :

| Monde | Champ | Français | Anglais |
|---|---|---|---|
| tous | `discredit` | de gens qui ne prennent jamais le bus · qui ne passent jamais par cette route · qui n'ont pas mis les pieds dans un lycée depuis vingt ans · qui n'ont jamais eu d'insomnie · qui n'ont jamais couru un marathon · qui n'ont jamais tenu un commerce · qui ne mangent jamais à la cantine · qui ne savent même pas lire une facture · qui n'ont jamais partagé une voiture · qui n'ont jamais enseigné · qui n'ouvrent jamais un livre · qui n'ont jamais tenu une librairie | people who never take the bus · who never drive down that road · who haven't set foot in a secondary school for twenty years · who have never had insomnia · who have never run a marathon · who have never run a shop · who never eat in the canteen · who can't even read a bill · who have never shared a car · who have never taught · who never open a book · who have never run a bookshop |
| 1 bus | `bouc` | les retards de la ligne 7 ; les cars de tourisme garés aux arrêts ; les travaux du pont | delays on line 7; the tour coaches parked at the stops; the bridge works |
| 5 course | `bouc` | l'attente aux vestiaires du club ; les coureurs du groupe du samedi ; la fermeture d'une douche sur deux | the queue at the club changing rooms; the runners in the Saturday group; half the showers being closed |
| 6 rue | `bouc` | les embouteillages autour de la rue piétonne ; les camionnettes de livraison ; les travaux de voirie | the traffic jams around the pedestrian street; the delivery vans; the roadworks |
| 5 course | `cachee` | écarter en douce les débutants ; la piste est réservée aux scolaires en semaine | quietly push out beginners; the track is booked for schools on weekdays |
| 11 cantine | `cachee` | faire des économies sur le dos des élèves ; il a été choisi par les élèves eux-mêmes, lors d'un vote | save money at the pupils' expense; the pupils chose it themselves, in a vote |
| 10 médiathèque | `cachee` | vider les librairies du quartier ; c'est le jour que les habitants avaient le plus demandé lors de la consultation | empty the local bookshops; it is the day residents asked for most in the consultation |
| 1 2 6 8 10 11 | `compteOfficiel` | Mairie_Infos (bus, rue), Commune_Infos, Lycee_Infos, Mediatheque_Infos, College_Infos | (inchangés) |

Noms et phrases « ce qui trompe » :

| Id | Nom (FR / EN) | Ce qui trompe (FR) | Ce qui trompe (EN) |
|---|---|---|---|
| `attaque-source` | Attaquer la source au lieu des chiffres / Attacking the source instead of the figures | Les chiffres critiqués sont sur la pièce, et personne n'en conteste aucun : on s'en prend seulement à ceux qui les ont publiés. | The figures under attack are on the item, and nobody disputes any of them: only the people who published them are attacked. |
| `contradiction` | Deux affirmations qui s'excluent / Two claims that rule each other out | Le même compte avance deux raisons qui ne peuvent pas être vraies ensemble, pour la même conclusion. | The same account puts forward two reasons that cannot both be true, for the same conclusion. |
| `bouc-emissaire` | Un groupe désigné comme seul coupable / One group blamed for everything | Un seul groupe est accusé de tout ; la pièce montre qu'il ne pèse qu'une petite part du problème. | A single group is blamed for everything; the item shows it accounts for only a small part of the problem. |
| `intention-cachee` | Un dessein caché, prouvé par le silence / A hidden plan, proved by silence | Aucune preuve du dessein secret : l'absence de démenti est prise pour une preuve, alors qu'une raison connue est donnée sur la pièce. | No evidence of the secret plan: the lack of a denial is taken as proof, while a known reason is given on the item. |
| `faux-compte` | Compte qui se fait passer pour un autre / Account posing as another | Le nom du compte imite celui de l'organisme, à un mot près : le bulletin, dans l'autre pièce, donne son seul vrai compte. | The account name imitates the organisation's, give or take a word: the newsletter, in the other item, gives its only real account. |

Gabarits (`static/piece.js`), avec un exemple rendu :

| Zone | Français | Anglais | Exemple (monde, procédé) |
|---|---|---|---|
| texte | Les chiffres {0} ? Ils viennent {1}. Ces chiffres sont faux, point. | The figures {0}? They come from {1}. Those figures are wrong, full stop. | Les chiffres du club ? Ils viennent de gens qui n'ont jamais couru un marathon. Ces chiffres sont faux, point. |
| texte | Depuis {0}, {1} : rien n'a bougé, pas d'un pouce. Un échec complet ! | Since {0}, {1}: nothing has moved, not an inch. A complete failure! | Depuis la gratuité, la fréquentation de la ligne 7 : rien n'a bougé, pas d'un pouce. Un échec complet ! |
| reponse | {0} : et en plus, depuis {1}, {2} : tout a changé du jour au lendemain. Je le répète : un échec complet ! | {0}: and what's more, since {1}, {2}: everything changed overnight. I'll say it again: a complete failure! | (même compte que la publication) |
| texte | {0} ? C'est la faute {1}, et de personne d'autre ! | {0}? It's all the fault of {1}, and nobody else! | Les retards de la ligne 7 ? C'est la faute des cars de tourisme garés aux arrêts, et de personne d'autre ! |
| texte (rectifié) | {0} : d'abord à cause {1}, d'après le relevé {2}. | {0}: mainly because of {1}, according to figures {2}. | Les retards de la ligne 7 : d'abord à cause des travaux du pont, d'après le relevé de la mairie. |
| reponse | {0} : d'après le relevé {1}, {2} % des cas sont dus {3}, et {4} % {5}. | {0}: according to figures {1}, {2}% of cases are due to {3}, and {4}% to {5}. | @Quai_Nord : d'après le relevé de la mairie, 15 % des cas sont dus aux cars de tourisme garés aux arrêts, et 59 % aux travaux du pont. |
| texte | {0} ? En réalité, {1} veut {2}. La preuve : personne {3} ne l'a démenti. | {0}? In reality, {1} wants to {2}. The proof: nobody {3} has denied it. | L'entraînement du samedi ? En réalité, le club veut écarter en douce les débutants. La preuve : personne du club ne l'a démenti. |
| texte (rectifié) | {0} a une raison connue : {1}. | {0} has a known reason: {1}. | L'entraînement du samedi a une raison connue : la piste est réservée aux scolaires en semaine. |
| reponse | {0} : {1} a une raison connue : {2}. | {0}: {1} has a known reason: {2}. | @Petit_Pont : l'entraînement du samedi a une raison connue : la piste est réservée aux scolaires en semaine. |
| reponse-2 (leurre) | {0} : ces chiffres viennent {1} ; j'aimerais les voir confirmés par un relevé indépendant. | {0}: these figures come {1}; I'd like to see them confirmed by an independent count. | |
| reponse-3 (leurre) | {0} : je ne suis pas d'accord avec ce message : à mon avis, ça change tout. | {0}: I don't agree with this post: in my view, it changes everything. | |
| bandeau | Le journal {0} · Notre seul compte : @{1} | News {0} · Our only account: @{1} | Le journal de la mairie · Notre seul compte : @Mairie_Infos (le compte usurpé : @Mairie_Infos_Officiel) |

## 11. Procédé « sans aveugle » (11 décembre 2026) : relu par le propriétaire le 11 décembre 2026, en service le 12 (jour 20799)

Priorité 3, méthode scientifique (`tests/methode-scientifique-inventaire.md`, lacune 1). Hors service tant que ces
textes ne sont pas relus : `depuis: null` dans `PIECE_PROCEDES`. Pour le mettre en service, remplacer `null` par le
numéro du jour voulu (le lendemain de la publication ; aujourd'hui + 1 = `Math.floor(Date.now() / 864e5) + 1`) : les
pièces d'avant ce jour ne changent pas (banc `piece-moteur`, contrôles « procédé daté »). Situations fictives, aucun
fait chiffré : rien à sourcer. L'effet attendu (attente des participants qui se savent traités) est ce que les essais
contrôlés contre placebo et en aveugle cherchent à neutraliser.

| Id | Famille | Formats (zone, preuves) | Niv. | Preuve sur la page | Piège si | F / M / f | Voisins | Effet | Incompatibles | Mondes (champ) | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `sans-aveugle` | M | E (methode-comparaison) | 4 | la méthode dit ce que recevait le groupe témoin | le groupe témoin ne recevait rien et chacun savait son groupe | — | `sans-temoin`, `auto-selection` | non-etablie | `sans-temoin`, `correlation` | tous | — |

Textes (français, puis anglais) :

- Nom : « Sans placebo, chacun sait son groupe » / “No placebo, everyone knows their group”.
- Ce qui trompe : « Qui se sait dans le groupe qui reçoit quelque chose s'attend à un effet, et cette attente suffit à
  changer le résultat. » / “Those who know they are in the group receiving something expect an effect, and that
  expectation alone can change the result.”
- Zone piégée : « Les participants ont été répartis au hasard en deux groupes ; le groupe témoin ne recevait rien, et
  chacun savait dans quel groupe il était. » / “Participants were randomly split into two groups; the control group
  received nothing, and everyone knew which group they were in.”
- Zone honnête, à partir de sa mise en service (avant : « …en deux groupes, dont un groupe témoin. ») : « Les
  participants ont été répartis au hasard en deux groupes ; le groupe témoin suivait une activité semblable, sans
  savoir laquelle était testée. » / “Participants were randomly split into two groups; the control group followed a
  similar activity, without knowing which one was being tested.”

À trancher en relisant : le nom (« Sans placebo, chacun sait son groupe ») ; le procédé vaut pour les quatre mondes
d'étude (application de révision, infusion, club de course, tutorat), un placebo au sens strict n'existant que pour
l'infusion : ailleurs, le témoin honnête est une « activité semblable ».

## 12. Procédé « conclusion élargie » (11 décembre 2026) : relu par le propriétaire le 11 décembre 2026, en service le 12 (jour 20799)

Priorité 3, « lire une étude » (`tests/methode-scientifique-inventaire.md`, lacune 7 : population, conclusion trop
large). Hors service comme le procédé de la section 11 (`depuis: null`), même mise en service. Situations fictives :
rien à sourcer. La taille de l'effet (effet réel mais minuscule, présenté comme net) n'est pas faite : elle demande de
tirer la vérité de l'étude selon le procédé, comme le profil des séries ; à décider.

| Id | Famille | Formats (zone, preuves) | Niv. | Preuve sur la page | Piège si | F / M / f | Voisins | Effet | Incompatibles | Mondes (champ) | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `conclusion-elargie` | M | E (conclusion ; methode-recrutement) | 4 | le recrutement dit parmi qui l'échantillon a été tiré | la conclusion vaut pour une population plus large | — | `auto-selection`, `petit-echantillon` | non-etablie | `auto-selection` | 4 mondes d'étude (`etude.elargi`) | `sophismes:generalisation-hative` |

Textes (français, puis anglais) :

- Nom : « Conclusion étendue à d'autres que les participants » / “Conclusion extended beyond the participants”.
- Ce qui trompe : « L'étude n'a suivi qu'une population ; rien ne dit que l'effet serait le même chez d'autres. » /
  “The study followed only one population; nothing says the effect would be the same in others.”
- Zone piégée : « Conclusion : {pratique} améliore {résultat} chez {élargi}. » / “Conclusion: {0} improves {1} for {2}.”
  Honnête, inchangée : « …chez les {participants}. »
- Populations élargies (`etude.elargi`) : révision et lycée, « tous les élèves, de l'école primaire à l'université » /
  “all pupils, from primary school to university” ; infusion, « tout le monde, enfants compris » / “everyone, children
  included” ; course, « tous les sportifs, quel que soit leur sport » / “all athletes, whatever their sport”.

Réglé le 16 décembre 2026 (audit de cohérence) : le recrutement d'une étude nomme désormais ses participants (« tiré au sort
parmi les lycéens »), comme la conclusion honnête. Note d'origine : au monde « lycee », le recrutement dit « tiré au sort parmi les familles », preuve moins nette
que « parmi les lycéens » ; un champ de recrutement propre à l'étude la rendrait plus claire.

## 13. Procédé « effet minuscule » (11 décembre 2026) : relu par le propriétaire le 11 décembre 2026, en service le 12 (jour 20799)

« Lire une étude » : la taille de l'effet (décision du 11 décembre). Hors service (`depuis: null`) jusqu'à la
relecture ; même mise en service que les sections 11 et 12. Situations fictives : rien à sourcer.

| Id | Famille | Formats (zone, preuves) | Niv. | Preuve sur la page | Piège si | F / M / f | Voisins | Effet | Incompatibles | Mondes (champ) | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `effet-minuscule` | C | E (titre ; resultat) | 4 | le résultat donne la valeur des deux groupes | le titre dit « nettement » quand l'écart vaut un dixième d'unité | — | `relatif-sans-absolu`, `moyenne-mediane` | contredite | `correlation`, `survivant`, `sans-temoin` | 4 mondes d'étude | — |

Textes (français, puis anglais) :

- Nom : « Effet minuscule présenté comme net » / “A tiny effect presented as clear”.
- Ce qui trompe : « L'écart entre les groupes est réel mais minuscule : « nettement » ne décrit pas ce que l'étude a
  mesuré. » / “The gap between the groups is real but tiny: “clearly” does not describe what the study measured.”
- Zone piégée (titre) : « {Pratique} améliore nettement {résultat} » / “{0} clearly improves {1}”, par exemple
  « Boire l'infusion chaque soir améliore nettement la durée de sommeil déclarée ».
- Preuve : le résultat et le tableau donnent un écart de 0,1 unité dans le bon sens (0,1 point sur 20 ; 0,1 heure,
  soit 6 minutes de sommeil ; 0,1 minute, soit 6 secondes au 10 km). Les pièces honnêtes gardent leurs écarts (0,5,
  1 ou 1,5 unité) et un titre sans « nettement ».

À trancher en relisant : l'effet « contredite » (le titre affirme un effet net que les chiffres démentent) plutôt que
« non établie » ; le seuil de 0,1 unité, choisi pour être minuscule dans les quatre mondes.

## 14. Procédés de publication hors du texte (17 décembre 2026) : PROPOSITION, à relire par le propriétaire

Motif 9 (`tests/priorites-remarques.md`, `tests/motifs-reponses.md`) : dans une publication de réseau, le texte porte
le piège trop souvent, parce que 10 procédés sur 11 l'y posent ; « marquer le texte » devient une stratégie. Trois
procédés dont la zone piégée est ailleurs (image, légende, réponse). **Rien n'est en service** : `static/` est
inchangé ; à la mise en service, `depuis:` (lendemain de la publication) et `PIECE_VERSION` comme aux sections 11 à 13.
Situations fictives : rien à sourcer. Format : R = publication (`reseau`).

| Id | Famille | Formats (zone, preuves) | Niv. | Preuve sur la page | Piège si | F / M / f | Voisins | Effet | Incompatibles | Mondes (champ) | Fiche |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `image-fenetre` | G | R (image-chiffre ; image-legende) | 2 | la légende donne la première et la dernière année de la série, dans l'autre sens | l'image ne garde que les dernières années (≤ 1/3 de la période), qui vont dans le sens contraire de la tendance longue | 2 / 3 / 4 ans sur 12 | `pourcentage-sans-base`, `capture-perimee` | contredite | `pourcentage-sans-base`, `capture-perimee`, `attaque-source` et les procédés posés dans le texte | tous | `sophismes:cherry-picking` |
| `capture-perimee` | S | R (image-legende ; date) | 3 | la date de la publication, plusieurs années après la dernière année de la légende | le texte dit « aujourd'hui » ; les années de la légende s'arrêtent au moins 5 ans avant la publication | 10 / 7 / 5 ans | `image-fenetre`, `attaque-source` | non-etablie | `image-fenetre`, `attaque-source`, `post-hoc`, `pourcentage-sans-base` | tous | — |
| `homme-de-paille` | R | R (reponse-3 ; reponse-2) | 2 | la réponse critiquée, juste au-dessus, demande seulement un relevé indépendant | l'auteur de la publication lui prête l'idée que les chiffres sont inventés | — | `attaque-source`, `contradiction` | aucun | — | tous | `sophismes:homme-de-paille` |

Textes (français, puis anglais) :

- `image-fenetre`
  - Nom : « Image qui part d'une année choisie » / “An image that starts from a chosen year”.
  - Ce qui trompe : « L'image ne montre que les dernières années : sur toute la période, que donne sa légende, la
    tendance va dans l'autre sens. » / “The image only shows the last few years: over the whole period, given in its
    caption, the trend goes the other way.”
  - Zone piégée (image) : « {v1} → {v2} ({a1} → {a2}) » / “{0} → {1} ({2} → {3})”, par exemple « 412 → 371 (2023 → 2025) ».
  - Le texte reprend l'image (conclusion tolérée) : « {Mesure} : en baisse depuis {a1}. La tendance est claire ! » /
    “{0}: down since {1}. The trend is clear!”
  - Preuve : la légende inchangée (« Données … : 280 en 2014, 371 en 2025. ») ; la pièce rectifiée rend à l'image toute la période.
  - Effet sur la conclusion : contredite (la tendance annoncée est l'inverse de celle de la période entière).
- `capture-perimee`
  - Nom : « Image d'anciens chiffres présentée comme actuelle » / “An image of old figures presented as current”.
  - Ce qui trompe : « Les chiffres de l'image s'arrêtent plusieurs années avant la publication : ils ne disent pas où
    l'on en est aujourd'hui. » / “The figures in the image stop several years before the post: they do not say where
    things stand today.”
  - Zone piégée (légende) : la légende ordinaire, années reculées de 5 à 10 ans (« Données … : 280 en 2007, 371 en 2018. »).
  - Le texte perd ses années (conclusion tolérée) : « {Mesure} : de {v1} à {v2} {unité}. Voilà où on en est
    aujourd'hui ! » / “{0}: from {1} to {2} {3}. That is where things stand today!”
  - Preuve : la zone date (« Publié le … »), qui existe déjà.
  - Effet sur la conclusion : non établie (rien ne dit ce qu'est devenue la mesure depuis).
- `homme-de-paille`
  - Nom : « Critique déformée pour mieux la rejeter » / “A criticism distorted to dismiss it”.
  - Ce qui trompe : « L'auteur répond à une critique que personne n'a faite : la réponse qu'il cite demandait seulement
    un relevé indépendant. » / “The author answers a criticism nobody made: the reply he quotes only asked for an
    independent count.”
  - Zone piégée (troisième réponse, du compte de la publication) : « @{compte} : @{critique} prétend donc que les
    chiffres {de l'acteur} sont inventés ? Ridicule. » / “@{0}: so @{1} claims the figures {2} are made up? Ridiculous.”
  - Preuve : la deuxième réponse reprend le texte du leurre `critique-methode` (« ces chiffres viennent … ; j'aimerais
    les voir confirmés par un relevé indépendant »), posé ici comme preuve.
  - Effet sur la conclusion : aucun (les chiffres du texte restent établis ; seule la réplique est fautive). Aide aussi
    la part visée de 20 % de pièces « sans effet ».

Mesure (Node, 730 pièces du jour par niveau, jours 20800 à 21529, prototype jetable hors de `static/` avec ces trois
procédés en service dès le premier jour) : part des pièges posés dans le texte, parmi les pièges des publications.

| Niveau | Aujourd'hui | Avec les trois procédés | Pièges hors du texte (avec) |
|---|---|---|---|
| 2 | 100 / 140 = 71 % | 75 / 140 = 54 % | image 46, réponse 19 |
| 3 | 91 / 115 = 79 % | 61 / 124 = 49 % | légende 27, image 20, réponse 16 |
| 4 | 148 / 196 = 76 % | 114 / 202 = 56 % | légende 43, image 41, réponse 33 |

À trancher en relisant, et à régler à l'intégration (le prototype passe 126 vérifications sur 132 du banc
`piece-moteur`) :
- `image-fenetre` réécrit le texte pour qu'il affirme la tendance de l'image : il doit donc être incompatible avec les
  dix procédés posés dans le texte (sinon il efface leur piège), ce qui le laisse seul sur sa pièce. Autre choix : ne
  pas toucher au texte, et l'effet devient « aucun » (l'image contredit un texte juste).
- `capture-perimee` : `detecte` doit viser la légende (drapeau `capture`), sinon il prend la source datée des autres
  formats pour un piège ; la question « Chiffrer » (variation entre les deux valeurs de la légende) reste juste, les
  valeurs ne changeant pas.
- Au niveau 4, avec trois procédés de plus, le banc « chaque procédé vu au moins une fois tous les 60 jours » échoue
  (`homme-de-paille`, `attaque-source`, `intention-cachee` absents plus de 60 jours) : la fenêtre ou l'avance de
  rotation est à revoir.
- Les autres échecs du prototype viennent de l'absence de ces procédés dans le catalogue relu (effets, oracle) : ils
  tombent avec cette section une fois relue.

## Textes ajoutés au lot P4 (1er décembre 2026), français et anglais

| Endroit | Français | Anglais |
|---|---|---|
| Onglet du profil | Procédés | Tricks |
| Tableau, état vide | Aucun procédé rencontré · Chaque procédé rencontré dans une pièce viendra se placer ici, avec le nombre de fois où vous l'avez repéré. · Expertiser une pièce | No trick met yet · Each trick you meet in an item will appear here, with the number of times you spotted it. · Examine an item |
| Angle mort | Votre angle mort · Repéré {0} fois sur {1}. Taux corrigés : {2} de détection pour ce procédé, {3} de fausses alertes sur les leurres. · Votre angle mort apparaîtra quand un procédé aura été rencontré trois fois. | Your blind spot · Spotted {0} times out of {1}. Corrected rates: {2} detection for this trick, {3} false alarms on decoys. · Your blind spot will appear once a trick has been met three times. |
| États d'un procédé | jamais rencontré · repéré {0} fois sur {1} · rencontré {0} fois, jamais repéré | never met · spotted {0} times out of {1} · met {0} times, never spotted |
| Familles | Graphique, Chiffres, Méthode, Rhétorique, Source | Graph, Figures, Method, Rhetoric, Source |
| Distinctions | Contre-expert (dix relevés exacts au niveau 3 ou plus) · Sang-froid (cinq pièces saines reconnues sans fausse alerte) · Angle mort comblé (un procédé manqué trois fois, puis trouvé trois fois de suite) · Tour du cabinet (chaque famille repérée trois fois) | Counter-expert · Cool head · Blind spot closed · Round of the cabinet |
| Atelier | Le tableau des procédés : votre angle mort | The table of tricks: your blind spot |
| Mode sobre | La pièce et le vrai ou faux du jour | The item and the true or false of the day |

## Tous les textes et gabarits, français et anglais (lot P5, 1er décembre 2026)

Relevé complet, tiré des dictionnaires `static/en/dico-piece*.js` (une ligne par texte ou gabarit ; `{0}`, `{1}`… sont
les valeurs que le code insère). Pour le refaire après une modification : relire ce tableau contre les dictionnaires,
qui font foi. Les barres verticales des textes sont remplacées par « / » pour ne pas couper le tableau.

### `piece-donnees.js`

| Français | Anglais |
|---|---|
| Transports | Transport |
| la ligne 7 | line 7 |
| la fréquentation de la ligne 7 | ridership on line 7 |
| voyageurs par jour | passengers per day |
| la gratuité | free fares |
| la mairie | the town hall |
| de la mairie | from the town hall |
| les habitants | residents |
| des bus toutes les dix minutes au lieu de vingt | buses every ten minutes instead of twenty |
| la part des déplacements faits en bus | the share of trips made by bus |
| les réservations du bus de nuit | night bus bookings |
| réservations | bookings |
| une spécialiste des transports urbains | an urban transport specialist |
| un chef cuisinier | a chef |
| un centre-ville asphyxié | a choked town centre |
| un tarif réduit pour les jeunes | a reduced fare for young people |
| le centre-ville finira paralysé | the town centre will grind to a halt |
| Êtes-vous favorable à la gratuité de la ligne 7 ? | Are you in favour of free fares on line 7? |
| Vie locale | Local life |
| l'entrée du village | the village entrance |
| le nombre de conducteurs en excès de vitesse à l'entrée du village | the number of drivers speeding at the village entrance |
| conducteurs par jour | drivers per day |
| le radar pédagogique | the speed display sign |
| la commune | the council |
| de la commune | from the council |
| un nouveau ralentisseur | a new speed bump |
| la part des conducteurs en excès de vitesse | the share of drivers who speed |
| un spécialiste de la sécurité routière | a road safety specialist |
| une championne de natation | a swimming champion |
| le radar | the speed sign |
| des accidents à répétition | accident after accident |
| un ralentisseur | a speed bump |
| un drame finira par arriver | a tragedy is bound to happen |
| Le radar pédagogique vous paraît-il utile ? | Do you find the speed display sign useful? |
| Éducation | Education |
| l'application de révision | the revision app |
| le nombre de lycéens inscrits sur l'application de révision | the number of secondary school students signed up to the revision app |
| le nouveau mode quiz | the new quiz mode |
| l'éditeur de l'application | the app's publisher |
| de l'éditeur de l'application | from the app's publisher |
| les lycéens | secondary school students |
| une réforme du baccalauréat | a reform of the final exams |
| la part des lycéens qui révisent en ligne | the share of students who revise online |
| les inscriptions au mode hors ligne | offline mode sign-ups |
| d'échouer à l'examen | of failing the exam |
| les utilisateurs de l'application | app users |
| lycéens | students |
| réviser avec l'application chaque jour | revising with the app every day |
| la note en mathématiques | the maths mark |
| points sur 20 | points out of 20 |
| l'abonnement annuel | the annual subscription |
| une professeure de mathématiques | a maths teacher |
| un footballeur | a footballer |
| réviser avec l'application | revising with the app |
| rater son année | failing your year |
| travailler avec un camarade | working with a classmate |
| vous risquez de tout perdre le jour de l'examen | you could lose everything on exam day |
| L'application vous aide-t-elle à réviser ? | Does the app help you revise? |
| Consommation | Consumer |
| l'infusion du soir | the bedtime herbal tea |
| les ventes de l'infusion du soir | sales of the bedtime herbal tea |
| boîtes par mois | boxes per month |
| la nouvelle recette | the new recipe |
| le fabricant | the maker |
| du fabricant | from the maker |
| les clients | customers |
| une campagne de publicité à la radio | a radio advertising campaign |
| la part des clients qui rachètent une boîte | the share of customers who buy another box |
| les abonnements à la livraison mensuelle | monthly delivery subscriptions |
| de se réveiller plusieurs fois par nuit | of waking up several times a night |
| les buveurs d'infusion | herbal tea drinkers |
| boire l'infusion chaque soir | drinking the herbal tea every evening |
| la durée de sommeil déclarée | reported sleep time |
| le fabricant de l'infusion | the herbal tea's maker |
| la boîte de cinquante sachets | the box of fifty tea bags |
| un chercheur spécialiste du sommeil | a sleep researcher |
| un acteur de cinéma | a film actor |
| des nuits blanches | sleepless nights |
| se coucher à heure fixe | going to bed at a set time |
| votre fatigue ne fera que s'aggraver | your tiredness will only get worse |
| Recommanderiez-vous l'infusion du soir ? | Would you recommend the bedtime herbal tea? |
| Sport | Sport |
| le club de course | the running club |
| le nombre d'adhérents du club de course | the number of members of the running club |
| adhérents | members |
| l'entraînement du samedi | the Saturday training session |
| le club | the club |
| du club | from the club |
| les adhérents | members |
| l'ouverture d'une nouvelle piste | the opening of a new track |
| la part des adhérents qui terminent un semi-marathon | the share of members who finish a half marathon |
| la distance courue chaque semaine | the distance run each week |
| un adhérent type | a typical member |
| de se blesser dans l'année | of getting injured during the year |
| suivre le programme du club | following the club's programme |
| le temps au 10 km | the 10 km time |
| la marque de chaussures du club | the club's shoe brand |
| l'adhésion annuelle | the annual membership |
| une entraîneuse d'athlétisme | an athletics coach |
| un pianiste | a pianist |
| rejoindre le club | joining the club |
| rester sur son canapé | staying on the sofa |
| courir avec des amis | running with friends |
| votre forme va décliner | your fitness will decline |
| Êtes-vous satisfait de l'entraînement du samedi ? | Are you satisfied with the Saturday training session? |
| la rue piétonne | the pedestrian street |
| le chiffre d'affaires des commerces de la rue | the turnover of the shops in the street |
| milliers d'euros par mois | thousand euros per month |
| la piétonnisation | pedestrianisation |
| les riverains | local residents |
| l'ouverture d'un grand parking | the opening of a large car park |
| la part des passants qui font un achat | the share of passers-by who buy something |
| le chiffre d'affaires mensuel des commerces | the monthly turnover of the shops |
| milliers d'euros | thousand euros |
| un commerce type | a typical shop |
| une urbaniste | an urban planner |
| un astronaute | an astronaut |
| la mort du commerce | the death of local shops |
| une circulation réservée aux livraisons | traffic restricted to deliveries |
| les commerces fermeront les uns après les autres | the shops will close one after another |
| Êtes-vous favorable à la piétonnisation de la rue ? | Are you in favour of pedestrianising the street? |
| la cantine du collège | the school canteen |
| le gaspillage à la cantine du collège | food waste at the school canteen |
| kilos par semaine | kilos per week |
| le nouveau menu | the new menu |
| le collège | the school |
| du collège | from the school |
| les élèves | pupils |
| des assiettes plus petites | smaller plates |
| la part des plateaux terminés | the share of trays finished |
| les inscriptions à l'atelier cuisine | cooking workshop sign-ups |
| une diététicienne | a dietitian |
| un champion d'échecs | a chess champion |
| des poubelles pleines | overflowing bins |
| des portions servies à la demande | portions served on request |
| la cantine deviendra une décharge | the canteen will become a rubbish tip |
| Le nouveau menu vous plaît-il ? | Do you like the new menu? |
| le fournisseur d'électricité | the electricity supplier |
| le nombre d'abonnés du fournisseur d'électricité | the number of customers of the electricity supplier |
| abonnés | customers |
| l'offre heures creuses | the off-peak plan |
| le fournisseur | the supplier |
| du fournisseur | from the supplier |
| les abonnés | customers |
| une hausse générale des tarifs | a general price increase |
| la part des abonnés satisfaits | the share of satisfied customers |
| les abonnés à l'offre verte | green plan customers |
| la facture mensuelle | the monthly bill |
| un foyer type | a typical household |
| l'abonnement mensuel | the monthly subscription |
| un ingénieur en énergie | an energy engineer |
| une chanteuse | a singer |
| des factures qui s'envolent | soaring bills |
| réduire sa consommation | using less energy |
| Êtes-vous satisfait de l'offre heures creuses ? | Are you satisfied with the off-peak plan? |
| Pavé_Mouillé | Wet_Cobble |
| Camille | Camille |
| Sacha | Sacha |
| Alix | Alix |
| Lou | Lou |
| Noa | Noa |
| Charlie | Charlie |
| Dominique | Dominique |
| Claude | Claude |
| Brève | News item |
| Publicité | Advert |
| Sondage | Poll |
| Publication | Social media post |
| Communiqué d'étude | Study press release |
| Bulletin municipal | Council newsletter |
| La source des chiffres | The source of the figures |
| Sans source, rien ne permet de vérifier d'où viennent les chiffres. | Without a source, there is no way to check where the figures come from. |
| Le financeur de l'étude | Who funded the study |
| Savoir qui paie une étude ne la rend ni juste ni fausse, mais dit qui pourrait avoir intérêt à son résultat. | Knowing who pays for a study makes it neither right nor wrong, but it tells you who might have an interest in its result. |
| Le nombre de personnes interrogées | The number of people surveyed |
| Sans l'effectif, impossible de savoir si l'écart dépasse le hasard de l'échantillon. | Without the sample size, there is no telling whether the gap exceeds the chance variation of the sample. |
| La date de l'enquête | The date of the survey |
| Sans date, rien ne dit que l'opinion mesurée est encore celle d'aujourd'hui. | Without a date, nothing says the opinion measured is still today's. |
| Axe qui ne part pas de zéro | Axis that doesn't start at zero |
| L'axe commence au-dessus de zéro : les barres paraissent bien plus inégales que les valeurs. | The axis starts above zero: the bars look far more unequal than the values. |
| Période choisie | Cherry-picked period |
| La période montrée est choisie : sur toute la période que cite la pièce, la tendance va dans l'autre sens. | The period shown is cherry-picked: over the whole period the item cites, the trend goes the other way. |
| Valeurs cumulées présentées comme une hausse | Cumulative values shown as a rise |
| Un total cumulé ne peut que monter ; les valeurs de chaque année, elles, baissent. | A running total can only go up; the yearly values are falling. |
| Axe inversé | Inverted axis |
| L'axe est gradué de haut en bas : ce qui semble monter descend. | The axis runs from top to bottom: what seems to rise is falling. |
| Risque relatif sans le risque absolu | Relative risk without the absolute risk |
| Une baisse de moitié d'un risque minuscule reste minuscule : seuls les nombres de cas, avec et sans, disent l'écart réel. | Halving a tiny risk still leaves a tiny risk: only the numbers of cases, with and without, show the real difference. |
| Pourcentage sur une base minuscule | Percentage of a tiny base |
| Un pourcentage spectaculaire calculé sur quelques unités ne dit presque rien. | A spectacular percentage calculated on a handful of cases says almost nothing. |
| Pour cent et points de pourcentage confondus | Percent and percentage points confused |
| Passer de 10 % à 15 %, c'est 5 points de plus, mais une hausse de 50 %. | Going from 10% to 15% is 5 points more, but a 50% rise. |
| Moyenne tirée par une valeur extrême | Average pulled by an extreme value |
| Quelques valeurs extrêmes tirent la moyenne ; le cas typique est la médiane, citée sur la pièce. | A few extreme values pull the average; the typical case is the median, quoted in the item. |
| Échantillon trop petit pour conclure | Sample too small to conclude |
| Sur si peu de personnes, le hasard suffit à produire l'écart observé. | With so few people, chance alone can produce the gap observed. |
| Aucun groupe de comparaison | No comparison group |
| Sans groupe de comparaison, rien ne dit que le changement ne serait pas arrivé de toute façon. | Without a comparison group, nothing says the change would not have happened anyway. |
| Seuls ceux qui sont restés sont comptés | Only those who stayed are counted |
| Seuls ceux qui sont restés sont comptés ; ceux qui ont abandonné auraient changé le résultat. | Only those who stayed are counted; those who dropped out would have changed the result. |
| Volontaires non représentatifs | Unrepresentative volunteers |
| Des volontaires ne ressemblent pas à l'ensemble de la population. | Volunteers are not like the population as a whole. |
| Corrélation présentée comme une cause | Correlation presented as a cause |
| La méthode n'observe qu'une association ; le titre en fait une cause. | The method only observes an association; the headline turns it into a cause. |
| « Après, donc à cause de » | “After, therefore because of” |
| Un autre changement est arrivé au même moment : l'ordre des dates ne désigne pas la cause. | Another change happened at the same time: the order of dates does not identify the cause. |
| Retour à la normale pris pour un effet | Return to normal mistaken for an effect |
| On a agi après une valeur exceptionnelle : un retour à la normale était attendu de toute façon. | Action was taken after an exceptional value: a return to normal was expected anyway. |
| Objectif changé après coup | Goal moved after the fact |
| L'objectif annoncé au départ n'est pas atteint ; la réussite est mesurée à un objectif choisi après coup. | The goal announced at the start was not met; success is measured against a goal chosen after the fact. |
| Autorité hors de son domaine | Authority outside their field |
| La personne est compétente, mais dans un autre domaine. | The person is competent, but in another field. |
| « Tout le monde le fait » | “Everyone does it” |
| Qu'un produit soit très utilisé ne prouve pas qu'il fasse ce qu'il promet. | A product being widely used does not prove it does what it promises. |
| Deux options, comme s'il n'y en avait pas d'autres | Two options, as if there were no others |
| La pièce elle-même cite une troisième possibilité. | The item itself mentions a third possibility. |
| « Naturel, donc bon » | “Natural, therefore good” |
| « Naturel » ne veut dire ni sans risque, ni efficace. | “Natural” means neither risk-free nor effective. |
| Appel à la peur | Appeal to fear |
| La menace n'est appuyée sur aucune donnée, et la conclusion en est tirée quand même. | The threat is backed by no data, and the conclusion is drawn anyway. |
| Prix de référence gonflé | Inflated reference price |
| Le prix barré n'a jamais été pratiqué : l'ancien prix réel est dans les petites lignes. | The crossed-out price was never charged: the real former price is in the small print. |
| Chiffre sans source vérifiable | Figure without a verifiable source |
| « Des experts » ou « une étude récente » : impossible de vérifier. | “Experts” or “a recent study”: impossible to check. |
| Étude financée par celui qu'elle avantage | Study funded by the party it benefits |
| L'étude se dit indépendante, mais son financeur vend le produit étudié. | The study calls itself independent, but its funder sells the product studied. |
| Donnée ancienne présentée comme actuelle | Old data presented as current |
| La donnée date de plusieurs années, et elle est présentée comme actuelle. | The data is several years old, and it is presented as current. |
| Deux sources qui se citent l'une l'autre | Two sources that cite each other |
| Chaque pièce donne l'autre pour source : aucune des deux ne dit d'où viennent les chiffres. | Each item gives the other as its source: neither says where the figures come from. |
| Citation coupée de son contexte | Quote cut from its context |
| La citation est coupée : la phrase complète, dans l'autre pièce, dit presque le contraire. | The quote is cut short: the full sentence, in the other item, says almost the opposite. |
| Le ton est vif, mais le fait est exact et aucune conclusion n'en est tirée. | The tone is lively, but the fact is accurate and no conclusion is drawn from it. |
| Un chiffre rond n'est pas suspect en soi : celui-ci est exact et sa source est donnée. | A round number is not suspicious in itself: this one is accurate and its source is given. |
| La personne parle de son propre domaine : son avis compte, sans suffire à prouver. | The person is speaking about their own field: their opinion counts, without being proof. |
| Pour une courbe, un axe qui ne part pas de zéro est l'usage : on lit une évolution, pas une proportion. | For a line chart, an axis that doesn't start at zero is standard: you read a change, not a proportion. |
| Le pourcentage est accompagné de sa base, et la base est grande. | The percentage comes with its base, and the base is large. |
| Un grand effectif, tiré au sort : la méthode permet la conclusion. | A large, randomly drawn sample: the method supports the conclusion. |
| Le titre parle d'un lien observé : il ne prétend pas à une cause. | The headline speaks of an observed link: it does not claim a cause. |
| Le nombre d'utilisateurs est cité comme un fait ; rien n'en est conclu sur la qualité. | The number of users is given as a fact; nothing is concluded from it about quality. |
| La source est nommée, datée, et récente. | The source is named, dated and recent. |
| La hausse est spectaculaire, mais l'axe part de zéro : elle est réelle. | The rise is spectacular, but the axis starts at zero: it is real. |
| inscrits | sign-ups |
| clients | customers |
| adultes | adults |
| coureurs | runners |
| km | km |
| euros | euros |
| vos factures vont exploser | your bills will explode |

### `piece.js`

| Français | Anglais |
|---|---|
| *{0} sur 1 000 parmi {1}, contre {2} sur 1 000 sans. | *{0} in 1,000 among {1}, compared with {2} in 1,000 without. |
| *De {0} à {1} {2}. | *From {0} to {1} {2}. |
| *Enquête auprès de {0} {1}. | *Survey of {0} {1}. |
| **Prix pratiqué jusqu'au mois dernier : {0} €. | **Price charged until last month: €{0}. |
| Autre possibilité, tout aussi valable : {0}. | Another option, just as valid: {0}. |
| Prix toutes taxes comprises. | Price includes all taxes. |
| en hausse | up |
| en baisse | down |
| {0} : un lien observé avec {1} | {0}: an observed link with {1} |
| {0} améliore {1} | {0} improves {1} |
| {0} et {1} : les résultats d'une étude | {0} and {1}: the results of a study |
| {0} : {1} de {2} %, c'est bien la preuve que ça marche | {0}: {1} {2}%, proof that it works |
| {0} : {1} de {2} % depuis {3} | {0}: {1} {2}% since {3} |
| {0} : {1} {2} en {3}, {4} en {5}. | {0}: {1} {2} in {3}, {4} in {5}. |
| Graphique en barres | Bar chart |
| Courbe | Line chart |
| axe vertical gradué de {0} (en haut) à {1} (en bas) | vertical axis running from {0} (top) to {1} (bottom) |
| axe vertical gradué de {0} à {1} | vertical axis running from {0} to {1} |
| {0} valeurs, de {1} ({2}) à {3} ({4}) | {0} values, from {1} ({2}) to {3} ({4}) |
| Valeurs cumulées depuis {0}, en {1} | Cumulative values since {0}, in {1} |
| Valeurs annuelles, en {0} | Yearly values, in {0} |
| Sur {0} ans, de {1} à {2}, la tendance est {3} : {4} %. | Over {0} years, from {1} to {2}, the trend is {3}: {4}%. |
| à la hausse | upward |
| à la baisse | downward |
| Médiane pour {0} : {1} {2}. | Median for {0}: {1} {2}. |
| Plus de {0} {1} en {2}, d'après les relevés. | More than {0} {1} in {2}, according to the records. |
| {0} : {1} {2} pour {3}, en moyenne. | {0}: {1} {2} for {3}, on average. |
| {0} : {1} {2} pour {3}, en médiane. | {0}: {1} {2} for {3}, as a median. |
| En {0}, {1} a aussi mis en place {2}. | In {0}, {1} also introduced {2}. |
| Recommandation : {0}, qui l'utilise tous les jours. | Recommended by {0}, who uses it every day. |
| Recommandation : {0}. | Recommended by {0}. |
| « Sans {0}, {1}. Il faut donc continuer », prévient {2}. | “Without {0}, {1}. So we must carry on,” warns {2}. |
| « C'est {0} ou {1} », tranche {2}. | “It's {0} or {1},” declares {2}. |
| « Depuis {0}, c'est {1} de {2} % : c'est bien la preuve que cela marche », se félicite {3}. | “Since {0}, it's {1} {2}%: proof that it works,” says {3}, delighted. |
| « {0} a changé la donne », affirme {1}. | “{0} has changed everything,” says {1}. |
| « Dire que {0} a changé la donne serait prématuré : il faudra du temps pour en mesurer l'effet », précise {1}. | “To say that {0} has changed everything would be premature: it will take time to measure its effect,” {1} explains. |
| « {0} a changé la donne, c'est net », affirme {1}. | “{0} has changed the game, clearly,” says {1}. |
| « Il faudra du temps pour mesurer l'effet de cette décision », estime {0}. | “It will take time to measure the effect of this decision,” says {0}. |
| Source : chiffres repris {0}. | Source: figures taken {0}. |
| de la brève (pièce {0} du dossier) | from the news item (item {0} in this file) |
| du bulletin municipal (pièce {0} du dossier) | from the council newsletter (item {0} in this file) |
| du sondage (pièce {0} du dossier) | from the poll (item {0} in this file) |
| du communiqué d'étude (pièce {0} du dossier) | from the study press release (item {0} in this file) |
| de la publicité (pièce {0} du dossier) | from the advert (item {0} in this file) |
| Source : une étude récente. | Source: a recent study. |
| Source : selon des experts. | Source: according to experts. |
| Source : relevés {0}, {1} (chiffres actuels). | Source: records {0}, {1} (current figures). |
| Source : relevés {0}, publiés en {1}, consultables sur demande. | Source: records {0}, published in {1}, available on request. |
| Source : relevés {0}, {1}. | Source: records {0}, {1}. |
| Déjà {0} {1} : c'est bien la preuve que ça marche ! | Already {0} {1}: proof that it works! |
| Déjà {0} {1}. | Already {0} {1}. |
| 100 % naturel, donc forcément sans danger. | 100% natural, so it must be safe. |
| Ingrédients d'origine naturelle. | Ingredients of natural origin. |
| Sans {0}, {1}. Alors, qu'attendez-vous ? | Without {0}, {1}. So what are you waiting for? |
| Sans {0}, {1}. Ouvrez les yeux ! | Without {0}, {1}. Open your eyes! |
| C'est simple : {0}, ou {1}. | It's simple: {0}, or {1}. |
| {0} : {1} € seulement. Oui, vraiment ! | {0}: only €{1}. Yes, really! |
| {0} : de {1} à {2} {3}. Énorme ! | {0}: from {1} to {2} {3}. Huge! |
| Depuis {0}, {1} est {2} de {3} %. C'est bien la preuve que ça marche ! | Since {0}, {1} is {2} {3}%. Proof that it works! |
| {0} : {1} {2} en moyenne. Voilà ce que vit {3} ! | {0}: {1} {2} on average. That's life for {3}! |
| {0} : {1} {2} en médiane. Voilà ce que vit {3}. | {0}: {1} {2} as a median. That's life for {3}. |
| {0} : à découvrir, et à juger par vous-même. | {0}: try it, and judge for yourself. |
| {0} : de {1} à {2} {3} entre {4} et {5}. À méditer. | {0}: from {1} to {2} {3} between {4} and {5}. Food for thought. |
| Risque {0} réduit de {1} %* | Risk {0} cut by {1}%* |
| Risque {0} : {1} sur 1 000 au lieu de {2}, soit {3} point de pourcentage de moins | Risk {0}: {1} in 1,000 instead of {2}, i.e. {3} percentage points lower |
| {0} : +{1} % en un an, de {2} à {3} | {0}: +{1}% in one year, from {2} to {3} |
| {0} % de {1} satisfaits* | {0}% of {1} satisfied* |
| Données {0} : {1} {2} en {3}, {4} en {5}. | Data {0}: {1} {2} in {3}, {4} in {5}. |
| « Je recommande, sans hésiter », témoigne {0}. | “I recommend it, without hesitation,” says {0}. |
| {0} € au lieu de {1} €** | €{0} instead of €{1}** |
| Oui {0} % · Non {1} % · Sans avis {2} % (axe de {3} à {4} %) | Yes {0}% · No {1}% · No opinion {2}% (axis from {3} to {4}%) |
| Le oui | Yes |
| {0} répondent donc majoritairement oui. | {0} therefore mostly answer yes. |
| {0} sont donc partagés. | {0} are therefore divided. |
| {0} personnes interrogées : un échantillon solide. | {0} people surveyed: a solid sample. |
| {0} personnes interrogées. | {0} people surveyed. |
| {0} participants au départ, suivis pendant {1} semaines ; {2} sont allés jusqu'au bout. | {0} participants at the start, followed for {1} weeks; {2} saw it through to the end. |
| Enquête réalisée en {0}. | Survey carried out in {0}. |
| Questionnaire en ligne, rempli par des volontaires. | Online questionnaire, filled in by volunteers. |
| Échantillon tiré au sort parmi {0}. | Random sample drawn from {0}. |
| {0} partages | {0} shares |
| @{0}, {1} : les chiffres tiennent, mais il faudra du recul pour juger. | @{0}, {1}: the figures hold up, but it will take time to judge. |
| {0} : en {1}, il y a aussi eu {2}. | {0}: in {1}, there was also {2}. |
| {0} : ou bien {1}, non ? | {0}: or {1}, surely? |
| {0} : la citation complète, par {1} : « Dire que {2} a changé la donne serait prématuré ». | {0}: the full quote, from {1}: “To say that {2} has changed everything would be premature.” |
| {0} : la médiane est de {1} {2} ; quelques valeurs extrêmes tirent la moyenne. | {0}: the median is {1} {2}; a few extreme values pull the average. |
| {0} : de {1} à {2} {3}, en réalité. | {0}: from {1} to {2} {3}, actually. |
| {0} : source ? | {0}: source? |
| {0} : intéressant, merci. | {0}: interesting, thanks. |
| {0} : on en reparle dans un an. | {0}: let's talk again in a year. |
| Publié le {0} | Published on {0} |
| Avant : {0} · Après : {1} | Before: {0} · After: {1} |
| {0} : {1} {2} avant, {3} après. | {0}: {1} {2} before, {3} after. |
| {0} : {1} {2} chez les participants arrivés au bout, contre {3} au départ. | {0}: {1} {2} among participants who saw it through, compared with {3} at the start. |
| Groupe suivi : {0} · Groupe témoin : {1} | Followed group: {0} · Control group: {1} |
| {0} : {1} {2} dans le groupe suivi, {3} dans le groupe témoin. | {0}: {1} {2} in the followed group, {3} in the control group. |
| Les participants ont été répartis au hasard en deux groupes, dont un groupe témoin. | Participants were randomly split into two groups, one of them a control group. |
| Étude d'observation : on a comparé ceux qui le faisaient déjà à ceux qui ne le faisaient pas. | Observational study: those already doing it were compared with those who were not. |
| Mesure avant puis après, sur les mêmes participants, sans groupe de comparaison. | Measured before and after, on the same participants, with no comparison group. |
| Étude indépendante, financée par {0}. | Independent study, funded by {0}. |
| Étude financée par un organisme public, sans lien avec {0}. | Study funded by a public body, with no link to {0}. |
| Conclusion : {0} améliore {1} chez les {2}. | Conclusion: {0} improves {1} among {2}. |
| Le journal {0} : ça bouge, et on vous dit tout ! | News {0}: things are moving, and we tell you everything! |
| Le journal {0} | News {0} |
| Avant {0} : {1} {2}, en {3}. | Before {0}: {1} {2}, in {3}. |
| Avant {0} : {1} {2} en moyenne par an. | Before {0}: {1} {2} on average per year. |
| Après : {0} {1}. | After: {0} {1}. |
| Moyenne des trois années précédentes : {0} {1}. | Average of the three previous years: {0} {1}. |
| L'année suivante avait été exceptionnelle. | The following year had been exceptional. |
| Dernier relevé : {0} {1}. | Latest figure: {0} {1}. |
| Autre piste étudiée : {0}. | Another option considered: {0}. |
| Objectif annoncé en {0} : {1} % sur {2}. | Goal announced in {0}: {1}% on {2}. |
| Objectif atteint : {0} %, au-delà des {1} % visés cette année. | Goal met: {0}%, beyond the {1}% targeted this year. |
| Résultat : {0} %, objectif atteint. | Result: {0}%, goal met. |
| Résultat : {0} %, objectif pas encore atteint. | Result: {0}%, goal not yet met. |
| {0} passe de {1} % à {2} %, soit une hausse de {3} %. | {0} goes from {1}% to {2}%, a rise of {3}%. |
| {0} passe de {1} % à {2} %, soit {3} points de plus. | {0} goes from {1}% to {2}%, {3} points more. |
| {0} passe de {1} % à {2} %, soit {3} points de moins. | {0} goes from {1}% to {2}%, {3} points less. |

### `piece-interface.js`

| Français | Anglais |
|---|---|
| Repérer | Spot |
| Nommer | Name |
| Chiffrer | Calculate |
| Conclure | Conclude |
| établie par ce qu'elle montre | supported by what it shows |
| non établie, mais peut-être vraie | not supported, but possibly true |
| contredite par la pièce elle-même | contradicted by the item itself |
| Pièce libre · document fictif | Free item · fictional document |
| Archives : sans point | Archive: no points |
| Document fictif, peut-être truqué | Fictional document, possibly doctored |
| Une pièce à expertiser | An item to examine |
| La pièce n° {0} | Item no. {0} |
| La pièce du jour | The item of the day |
| Expertise | Examination |
| Pièce {0} du dossier | Item {0} of the file |
| rectifiée | corrected |
| Pièce rectifiée | Corrected item |
| Pièce à expertiser | Item to examine |
| Pièce {0} sur 2 : {1} | Item {0} of 2: {1} |
| Pièce libre | Free item |
| Dossier n° {0} | File no. {0} |
| Pièce n° {0} | Item no. {0} |
| Niveau {0}, {1} | Level {0}, {1} |
| Document fictif | Fictional document |
| Version rectifiée | Corrected version |
| La rédaction | The editors |
| Communiqué | Press release |
| Méthode | Method |
| Fiche technique | Technical details |
| Axe de {0} à {1} % | Axis from {0} to {1}% |
| Revenez à l'étape « Repérer » pour changer vos marques. | Go back to the “Spot” step to change your marks. |
| Aucune marque posée | No marks placed |
| 1 marque posée | 1 mark placed |
| {0} marques posées | {0} marks placed |
| 1 mention manquante signalée | 1 missing item flagged |
| {0} mentions manquantes signalées | {0} missing items flagged |
| {0} (pièce {1}) | {0} (item {1}) |
| Étapes | Steps |
| Un piège se cache dans cette pièce. Touchez la zone qui trompe. | One trap is hidden in this item. Tap the part that misleads. |
| Touchez les zones qui trompent. Si rien ne cloche, déclarez « Rien à signaler » : la retenue rapporte autant que la détection. | Tap the parts that mislead. If nothing is wrong, declare “Nothing to report”: restraint earns as much as detection. |
| Contre-expertise | Expert review |
| Rien à signaler | Nothing to report |
| Il manque quelque chose | Something is missing |
| Quelle mention la pièce aurait-elle dû donner ? | What information should the item have given? |
| Continuer | Continue |
| Pour chaque marque, quel procédé est à l'œuvre ? | For each mark, which trick is at work? |
| Marque {0} : « {1} » | Mark {0}: “{1}” |
| Revoir mes marques | Review my marks |
| Votre relevé est-il exact ? | Is your report accurate? |
| Votre relevé : rien à signaler. | Your report: nothing to report. |
| Avant le verrouillage, tout se modifie ; après, plus rien. | Before locking, everything can be changed; after, nothing can. |
| Verrouiller mon relevé | Lock my report |
| Modifier mon relevé | Change my report |
| Chiffrer ({0} sur {1}) | Figures ({0} of {1}) |
| Votre réponse, en % | Your answer, in % |
| Écrivez un nombre, par exemple −12 ou 35. | Enter a number, for example −12 or 35. |
| La conclusion du dossier est : | The conclusion of the file is: |
| La conclusion de la pièce est : | The item's conclusion is: |
| Pièce {0} : {1} | Item {0}: {1} |
| D'après la pièce, de combien {0} a-t-il varié entre {1} et {2}, en pourcentage ? | According to the item, by what percentage did {0} change between {1} and {2}? |
| D'après l'encadré chiffré, de combien le dernier relevé s'écarte-t-il de la moyenne des trois années précédentes, en pourcentage ? | According to the figures box, by what percentage does the latest figure differ from the average of the three previous years? |
| Par rapport au prix pratiqué jusqu'au mois dernier, quelle est la vraie remise, en pourcentage ? | Compared with the price charged until last month, what is the real discount, as a percentage? |
| Combien de points de pourcentage séparent le oui du non ? | How many percentage points separate yes from no? |
| Quelle part des participants, en pourcentage, a quitté l'étude avant la fin ? | What percentage of participants left the study before the end? |
| Trouvé | Found |
| Manqué | Missed |
| Fausse alerte | False alarm |
| Leurre évité | Decoy avoided |
| Ni juste ni faux | Neither right nor wrong |
| marque {0} | mark {0} |
| La preuve est ici :  | The proof is here:  |
| (voisin : la moitié des points du nom) | (close: half the naming points) |
| Il ressemble à : {0} | It looks like: {0} |
| Cette source renvoie à l'autre pièce, qui renvoie à celle-ci : la marquer vaut d'avoir trouvé la boucle, comptée une seule fois. | This source points to the other item, which points back to this one: marking it counts as finding the loop, only once. |
| Cette conclusion n'est pas établie, à cause d'un piège ailleurs sur la pièce : la marquer ne compte ni juste ni faux. C'est le piège lui-même qu'il fallait trouver. | This conclusion is not supported, because of a trap elsewhere in the item: marking it counts as neither right nor wrong. The trap itself was what you had to find. |
| Cette conclusion n'est pas établie, faute d'une mention que la pièce aurait dû donner : la marquer ne compte ni juste ni faux. C'est le manque qu'il fallait signaler. | This conclusion is not established, because the item leaves out information it should have given: marking it counts as neither right nor wrong. The missing information was what you had to flag. |
| Rien ne cloche ici : ce que dit cette zone est exact, et elle n'en tire aucune conclusion. | Nothing wrong here: what this part says is accurate, and it draws no conclusion from it. |
| Atelier « {0} » | “{0}” workshop |
| Trouvé : il manquait {0}. | Found: {0} was missing. |
| Manqué : il manquait {0}. | Missed: {0} was missing. |
| Une pièce honnête aurait dit :  | An honest item would have said:  |
| Fausse alerte :  | False alarm:  |
| figure bien sur la pièce. | is indeed on the item. |
| Repérage | Spotting |
| Nom | Naming |
| Chiffre | Figure |
| Verdict | Verdict |
| Pièce saine, reconnue comme telle : rien à signaler, et vous l'avez vu. | A sound item, recognised as such: nothing to report, and you saw it. |
| Pièce saine : il n'y avait rien à signaler. | A sound item: there was nothing to report. |
| Pièges et mentions manquantes : {0} trouvé(s) sur {1} ; fausses alertes : {2}. | Traps and missing information: {0} found out of {1}; false alarms: {2}. |
| Pièges : {0} trouvé(s) sur {1} ; fausses alertes : {2}. | Traps: {0} found out of {1}; false alarms: {2}. |
| sûr | sure |
| plutôt sûr | fairly sure |
| au hasard | guessing |
| Vous étiez {0}, et votre relevé était exact. | You were {0}, and your report was accurate. |
| Vous étiez {0}, et votre relevé n'était pas exact. | You were {0}, and your report was not accurate. |
| Votre réponse :  | Your answer:  |
| Réponse attendue : {0} % | Expected answer: {0}% |
| (à {0} points près) | (within {0} points) |
| Votre verdict :  | Your verdict:  |
| Conclusion attendue : {0}. | Expected conclusion: {0}. |
| Une preuve fautive ne rend pas la conclusion fausse : elle ne l'établit pas, voilà tout. | Faulty evidence doesn't make the conclusion false: it just doesn't support it. |
| Voir la pièce d'origine | See the original item |
| Voir la pièce rectifiée | See the corrected item |
| Partager mon relevé | Share my report |
| Image du relevé | Report image |
| Une pièce libre, au même niveau | A free item, at the same level |
| Pièce rectifiée affichée. | Corrected item shown. |
| Pièce d'origine affichée. | Original item shown. |
| Pièce libre · niveau {0} · {1}/10 | Free item · level {0} · {1}/10 |
| Pièce n° {0} · niveau {1} · {2}/10 | Item no. {0} · level {1} · {2}/10 |
| Relevé copié : {0} | Report copied: {0} |
| ● trouvé   ○ manqué   × fausse alerte | ● found   ○ missed   × false alarm |
| Relevé : {0} trouvé(s), {1} manqué(s), {2} fausse(s) alerte(s) | Report: {0} found, {1} missed, {2} false alarm(s) |
| Une nouvelle pièce demain, la même pour tout le monde à ce niveau. | A new item tomorrow, the same for everyone at this level. |
| Partager | Share |
| Revoir la contre-expertise | Review the expert review |
| Dossier : {0} et {1} | File: {0} and {1} |
| Un document fictif, le même pour tout le monde à ce niveau. Repérez ce qui trompe, ou déclarez qu'il n'y a rien à signaler. Une seule tentative par jour. | A fictional document, the same for everyone at this level. Spot what misleads, or declare there is nothing to report. One attempt per day. |
| Examiner la pièce | Examine the item |
| Documents fictifs · repérer, nommer, chiffrer, conclure · partage par l'adresse | Fictional documents · spot, name, quantify, conclude · share by address |
| Une pièce libre, niveau {0} | A free item, level {0} |
| record {0} / 10, {1} pièce(s) | best {0} / 10, {1} item(s) |
| pas encore joué | not played yet |
| Vos records | Your best scores |
| Le tableau des procédés : votre angle mort | The table of tricks: your blind spot |
| Archives | Archive |
| Les pièces des jours passés apparaîtront ici. | Items from past days will appear here. |
| Archives : rejouées sans point, sans effet sur la série de jours. | Archive: replayed without points, with no effect on your streak. |
| Lire une pièce | Reading an item |
| La pièce du jour est un document fictif : brève, publicité, sondage, publication, communiqué d'étude ou bulletin municipal. Elle peut cacher des procédés qui trompent, ou ne rien cacher du tout. | The item of the day is a fictional document: a news item, an advert, a poll, a social media post, a study press release or a council newsletter. It may hide misleading tricks, or hide nothing at all. |
| Méthode : lire la conclusion, puis chercher ce qui la soutient. Un chiffre a-t-il sa base ? Un graphique, son axe ? Une étude, un groupe de comparaison ? Une citation, une personne compétente dans ce domaine ? Chaque piège laisse sa preuve sur la page : rien ne se devine. | Method: read the conclusion, then look for what supports it. Does a figure have its base? A chart, its axis? A study, a comparison group? A quote, someone competent in that field? Every trap leaves its proof on the page: nothing has to be guessed. |
| Notation, sur 10 : le repérage (pièges trouvés, moins la moitié des fausses alertes), le nom du procédé (un procédé voisin vaut la moitié), puis, dès le niveau 3, une question chiffrée et le verdict sur la conclusion. Tout marquer ne rapporte rien, et reconnaître une pièce saine rapporte autant que trouver un piège. | Scoring, out of 10: spotting (traps found, minus half the false alarms), naming the trick (a close one is worth half), then, from level 3, a numerical question and the verdict on the conclusion. Marking everything earns nothing, and recognising a sound item earns as much as finding a trap. |
| Une preuve fautive ne rend pas une conclusion fausse : elle ne l'établit pas. La contre-expertise le dit, et montre la version honnête de la même pièce. | Faulty evidence doesn't make a conclusion false: it just doesn't support it. The expert review says so, and shows the honest version of the same item. |
| Graphique | Graph |
| Chiffres | Figures |
| Rhétorique | Rhetoric |
| Source | Source |
| Aucun procédé rencontré | No trick met yet |
| Chaque procédé rencontré dans une pièce viendra se placer ici, avec le nombre de fois où vous l'avez repéré. | Each trick you meet in an item will appear here, with the number of times you spotted it. |
| Expertiser une pièce | Examine an item |
| Votre angle mort | Your blind spot |
| Repéré {0} fois sur {1}. Taux corrigés : {2} de détection pour ce procédé, {3} de fausses alertes sur les leurres. | Spotted {0} times out of {1}. Corrected rates: {2} detection for this trick, {3} false alarms on decoys. |
| Votre angle mort apparaîtra quand un procédé aura été rencontré trois fois. | Your blind spot will appear once a trick has been met three times. |
| jamais rencontré | never met |
| repéré {0} fois sur {1} | spotted {0} times out of {1} |
| rencontré {0} fois, jamais repéré | met {0} times, never spotted |
| 1 à 6 min | 1 to 6 min |
| Pièces à expertiser | Items to examine |
| Des documents fictifs, peut-être truqués : repérer ce qui trompe, nommer le procédé, puis lire la contre-expertise. | Fictional documents, possibly rigged: spot what misleads, name the trick, then read the expert review. |
| Contre-expert | Counter-expert |
| Dix relevés exacts au niveau 3 ou plus. | Ten exact reports at level 3 or above. |
| Sang-froid | Cool head |
| Cinq pièces saines reconnues sans fausse alerte. | Five sound items recognised without a false alarm. |
| Angle mort comblé | Blind spot closed |
| Un procédé manqué trois fois, puis trouvé trois fois de suite. | A trick missed three times, then found three times in a row. |
| Tour du cabinet | Round of the cabinet |
| Chaque famille de procédés repérée trois fois : graphique, chiffres, méthode, rhétorique, source. | Each family of tricks spotted three times: graph, figures, method, rhetoric, source. |
| Un document fictif, peut-être truqué. Repérez ce qui trompe, nommez le procédé, puis lisez la contre-expertise. | A fictional document, possibly rigged. Spot what misleads, name the trick, then read the expert review. |
| Des documents fictifs, peut-être truqués, à expertiser comme la pièce du jour : repérer, nommer, chiffrer, conclure. Les pièces libres se partagent par leur adresse. | Fictional documents, possibly rigged, to examine like the item of the day: spot, name, calculate, conclude. Free items can be shared by their address. |
