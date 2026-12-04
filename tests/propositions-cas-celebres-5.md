**Bilan de la contre-vérification (4 décembre 2026)** : 0 validé, 1 à corriger (B-simpson), 2 rejetés
(B-survivant, B-taille-echantillon, tous deux doublons du contenu déjà présent dans la fiche).

# Propositions : deuxièmes cas célèbres (lot 5, champ `celebre2`)

Rédigé le 4 décembre 2026. Même critère que le lot 4 : **lien publié seulement**, faits vérifiés sur la source
primaire, autre événement que le `celebre` et la `source` de la fiche. Sources primaires non ouvertes par l'auteur.

---

## B-simpson : les calculs rénaux

- FR : En 1986, une étude publiée dans le British Medical Journal compare notamment deux façons d'opérer les calculs
  rénaux. La chirurgie ouverte réussit mieux pour les calculs de moins de 2 cm (93 % contre 87 %), et mieux aussi pour
  les plus gros (73 % contre 69 %). Pourtant, tous calculs confondus, la néphrolithotomie percutanée semble meilleure
  (83 % contre 78 %) : elle avait surtout été employée pour les petits calculs, plus faciles à traiter. En 1994,
  Julious et Mullee en font un exemple du paradoxe de Simpson.
- EN : In 1986, a study published in the British Medical Journal compared, among other things, two ways of operating
  on kidney stones. Open surgery did better for stones under 2 cm (93% against 87%), and better for larger ones too
  (73% against 69%). Yet, with all stones combined, percutaneous nephrolithotomy looked better (83% against 78%): it
  had mostly been used on small stones, which are easier to treat. In 1994, Julious and Mullee used it as an example of
  Simpson’s paradox.
- Lien publié : Charig, C. R., Webb, D. R., Payne, S. R. et Wickham, J. E. (1986), « Comparison of treatment of renal
  calculi by open surgery, percutaneous nephrolithotomy, and extracorporeal shockwave lithotripsy », BMJ 292, 879-882
  (doi:10.1136/bmj.292.6524.879) ; Julious, S. A. et Mullee, M. A. (1994), « Confounding and Simpson's paradox », BMJ
  309, 1480-1481 (doi:10.1136/bmj.309.6967.1480).
- Contre-vérification : À CORRIGER. Résumé primaire de Charig et al. lu (PubMed, PMID 3083922) : 350 opérations
  ouvertes et 350 percutanées ; succès (calculs éliminés ou < 2 mm à trois mois) 273 (78 %) contre 289 (83 %) ; l'étude
  compare trois méthodes (plus la lithotripsie extracorporelle), d'où « notamment ». Texte de Julious et Mullee
  inaccessible (image) ; chiffres par taille vérifiés via Bonovas et Piovani (2023), « Simpson's Paradox in Clinical
  Research: A Cautionary Tale », J. Clin. Med. 12, 1633 (https://pmc.ncbi.nlm.nih.gov/articles/PMC9960320/,
  tableau 1 : < 2 cm 81/87 = 93,1 % contre 234/270 = 86,7 % ; ≥ 2 cm 192/263 = 73,0 % contre 55/80 = 68,8 %), qui cite
  Charig (1986) et Julious et Mullee (1994), et via Peng Ding (2023), A First Course in Causal Inference
  (https://arxiv.org/pdf/2305.18793, § 1.3, « the classic kidney stone example is from Charig et al. (1986) »), mêmes
  effectifs. Corrections : « deux opérations » → « notamment deux façons d'opérer » (trois méthodes comparées) ;
  seuil « moins de 2 cm » et chiffres par taille ajoutés ; nom exact de la méthode ; phrase reliant explicitement le
  cas au paradoxe (Julious et Mullee). « Étude britannique » remplacé par la revue, l'affiliation n'ayant pas été lue.

---

## Écartés

### B-survivant : les fonds de placement disparus

- FR : Les palmarès des fonds de placement ne comptent que les fonds encore ouverts : ceux qui ont mal fini ont été
  fermés ou fusionnés. En 1996, Edwin Elton, Martin Gruber et Christopher Blake suivent aussi les fonds disparus : sans
  eux, la performance moyenne des fonds américains est surestimée chaque année.
- EN : Mutual fund rankings only count funds that are still open: those that did badly were closed or merged. In 1996,
  Edwin Elton, Martin Gruber and Christopher Blake also tracked the funds that had disappeared: without them, the average
  performance of US funds is overstated every year.
- Lien publié : Elton, E. J., Gruber, M. J. et Blake, C. R. (1996), « Survivorship bias and mutual fund performance »,
  Review of Financial Studies 9(4), 1097-1120.
- À vérifier : l'ampleur (environ 0,9 point par an ?) si on la donne ; période étudiée.
- Contre-vérification : REJETÉ. Doublon : le `celebre` de la fiche `survivant` (static/donnees.js) cite déjà les
  fonds d'investissement fermés et Elton, Gruber et Blake (1996). Le cas ne peut pas servir de deuxième cas distinct.

### B-taille-echantillon : le cancer du rein dans les comtés américains

- FR : Les comtés des États-Unis où le cancer du rein est le plus rare sont surtout ruraux, peu peuplés, dans le
  Midwest, le Sud et l'Ouest ; ceux où il est le plus fréquent… aussi. Le statisticien Howard Wainer (2007) explique ce
  paradoxe : avec peu d'habitants, les taux varient beaucoup par hasard, et se retrouvent aux deux extrêmes. Daniel
  Kahneman reprend l'exemple en 2011.
- EN : The US counties where kidney cancer is rarest are mostly rural, sparsely populated, in the Midwest, the South and
  the West; so are the counties where it is most common. The statistician Howard Wainer (2007) explained the paradox:
  with few inhabitants, rates vary widely by chance, and end up at both extremes. Daniel Kahneman took up the example
  in 2011.
- Lien publié : Wainer, H. (2007), « The most dangerous equation », American Scientist 95(3), 249-256 ; Kahneman (2011),
  Thinking, Fast and Slow, chapitre 10.
- À vérifier : période des données ; « Midwest, Sud et Ouest » ; ne pas répéter le cas existant (fondation Gates :
  Wainer en parle dans le même article ; c'est un autre exemple, à garder distinct).
- Contre-vérification : REJETÉ. Doublon : le champ `exemple` de la fiche `taille-echantillon` (static/donnees.js et
  static/en/fiches.js) présente déjà les comtés américains où le cancer du rein est le plus rare et le plus fréquent,
  et un `casSup` en reprend le schéma (petits villages, maladie rare). Sources non examinées plus avant : le motif suffit.
