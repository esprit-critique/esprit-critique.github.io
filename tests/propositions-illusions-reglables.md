# Propositions : nouvelles figures de « L'illusion qui résiste » (décembre 2026)

> **Bilan de la contre-vérification (1er décembre 2026, sections 1 et 2 seulement)** : 1 validé (Delbœuf),
> 1 à corriger (Ponzo), 0 rejeté. Section 3 non revérifiée, comme demandé. Plusieurs sites étaient injoignables
> depuis la session (Wikipédia, Britannica, michaelbach.de, archive.org, research.unipd.it) : les vérifications
> passent par PubMed, PubMed Central (texte intégral) et Crossref.

Atelier `#chiffres/illusion` (`static/perception.js`) : le visiteur règle un élément jusqu'à ce qu'il paraisse égal à
un autre, puis l'écart réel s'affiche. Deux figures nouvelles demandent une source ; les autres (Jastrow, contraste
simultané) reprennent celles déjà vérifiées de `static/illusions.js`. À contre-vérifier par l'agent
`verificateur-sources` avant intégration : seuls les éléments « VALIDÉ » ou corrigés entrent dans `static/`.

## 1. Illusion de Ponzo

- **Texte affiché (explication)** : « Deux traits de même longueur, placés entre deux lignes qui se rapprochent comme
  des rails vus au loin : celui qui est près du point de rencontre paraît plus long. C'est l'illusion de Ponzo. »
- **Source affichée** : « Mario Ponzo, 1911. »
- **Faits à vérifier** : l'illusion porte le nom du psychologue italien Mario Ponzo ; il l'a décrite (ou démontrée) en
  1911 (l'année est parfois donnée comme 1912 ou 1910 : laquelle est celle de la publication primaire ?) ; le trait
  proche du point de convergence paraît plus long.
- Sources pressenties : Ponzo, M. (1911 ?), « Intorno ad alcune illusioni nel campo delle sensazioni tattili,
  sull'illusione di Aristotele e fenomeni analoghi », *Archiv für die gesamte Psychologie* ; encyclopédies (Britannica,
  APA Dictionary of Psychology).

Contre-vérification : À CORRIGER. Le nom est juste, et le sens de l'effet aussi. L'année et l'attribution sont
fausses : Ponzo n'a pas découvert l'illusion, et l'article sur l'illusion d'Aristote est un article sur le toucher, cité
à tort à propos de l'illusion visuelle. Cet article ne date d'ailleurs pas de 1911 : il a paru en 1910 dans
*Archiv für die gesamte Psychologie* (vol. 16, p. 307) ; la version de 1911 est une version abrégée, parue dans les
*Archives italiennes de biologie*.
- Nom et attribution : Bertamini et Wade, « Mario Ponzo (1928) on perception of numerosity: A translation and
  commentary », *Perception*, 52(8), 2023, p. 545-575, doi:10.1177/03010066231176744. Résumé lu
  (https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pubmed&id=37248612&rettype=abstract&retmode=text,
  PMID 37248612) : « how his name came to be associated with an illusion he did not discover », et « papers on touch
  mentioned in relation to the Ponzo illusion ». Bibliographie de l'article lue sur Crossref
  (https://api.crossref.org/works/10.1177/03010066231176744) : Ponzo 1910, *Archiv für die Gesamte Psychologie*,
  16, 307 ; Ponzo 1911, *Archives Italiennes de Biologie*, p. 20 ; Ponzo, *Archives Italiennes de Biologie*, 58, 327.
- Confirmation, même premier auteur, donc pas tout à fait indépendante : Bertamini, « Phenomenology, Quantity, and
  Numerosity », *Journal of Intelligence*, 2023, doi:10.3390/jintelligence11100197, texte intégral lu sur PubMed
  Central (PMC10607661, via https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=10607661). Il écrit :
  « Ponzo did not discover the Ponzo illusion. In his writing, he makes clear that the effect was already well known,
  and he did not claim to have found a new illusion. Instead, he made use of this size contrast effect to study other
  topics, such as the Moon illusion (Ponzo 1912) ». Le même article décrit l'illusion comme un « contrast effect ».
- L'article de 1912 (*Archives italiennes de biologie*, 58, p. 327-329) n'a toujours pas pu être lu : il est déjà
  inscrit dans `tests/a-verifier.md`. L'année 1912 n'a qu'une seule source secondaire et ne doit donc pas être affichée.
- Sens de l'effet, deux sources indépendantes lues en texte intégral sur PubMed Central : *Frontiers in Psychology*,
  2024, doi:10.3389/fpsyg.2024.1360160 (PMC11056548) : « a bar located near the apex of converging lines appears
  longer than a bar of the same size located at the base of the layout » ; *Proceedings of the Royal Society B*,
  2024, doi:10.1098/rspb.2024.0414 (PMC11285872) : « the upper of two parallel horizontal lines of equal length appears
  to be longer than the bottom ». Le texte affiché (explication) est donc juste, sans changement.
- **Source affichée corrigée** : « Illusion nommée d'après Mario Ponzo, qui ne l'a pas découverte (Bertamini et Wade,
  Perception, 2023). » Commentaire à mettre dans le code : « vérifié sur le résumé de Bertamini et Wade 2023
  (PMID 37248612) et sur Bertamini 2023 (PMC10607661) ; année de 1912 non affichée (article non lu, voir
  tests/a-verifier.md) ».
- Au propriétaire de juger si cette mention suffit : la négation (« ne l'a pas découverte ») repose sur un seul
  auteur, lu sur deux publications revues. Faute de mieux, on peut se replier sur « Illusion dite de Ponzo », sans
  date ni attribution.

## 2. Illusion de Delbœuf

- **Texte affiché (explication)** : « Un cercle entouré d'un anneau proche paraît plus grand qu'un cercle identique
  laissé seul. C'est l'illusion de Delbœuf, cousine de celle d'Ebbinghaus. »
- **Source affichée** : « Joseph Delbœuf, 1865. »
- **Faits à vérifier** : l'illusion porte le nom du philosophe et psychologue belge Joseph Delbœuf ; première
  description en 1865 (certaines sources donnent 1892, année d'un autre article : laquelle est la première
  publication ?) ; un anneau proche fait paraître le cercle intérieur plus grand ; le rapprochement avec l'illusion
  d'Ebbinghaus est courant dans la littérature.
- Sources pressenties : Delbœuf, J. (1865), « Note sur certaines illusions d'optique : essai d'une théorie
  psychophysique de la manière dont l'œil apprécie les distances et les angles », *Bulletin de l'Académie royale des
  sciences, des lettres et des beaux-arts de Belgique* ; Delbœuf, J. (1892), *Revue scientifique* ; articles de revue
  sur l'illusion (par exemple Roberts, Harris et Yates, 2005, *Perception*).

Contre-vérification : VALIDÉ. L'année 1865 est la bonne, pas 1892 : 1892 est un article ultérieur de Delbœuf, « Sur une
nouvelle illusion d'optique », *Bulletins de l'Académie royale de Belgique*, 24, p. 545-558. L'article de 1865 lui-même
n'a pas été lu (Académie royale de Belgique, numérisations injoignables). Deux sources secondaires revues et
concordantes, lues :
- Nicolas, S., « Joseph Delboeuf on Visual Illusions: A Historical Sketch », *The American Journal of Psychology*,
  108(4), 1995, p. 563-574, doi:10.2307/1423073. Résumé lu sur PubMed (PMID 8585601 ; PubMed attribue l'article par
  erreur à « Evans RB », l'auteur est Serge Nicolas selon Crossref : https://api.crossref.org/works/10.2307/1423073) :
  « This illusion was presented and analyzed for the first time in 1865 and not, as stated by numerous investigators,
  in 1892 or 1893. »
- Urale et Schwarzkopf, « Effects of cortical distance on the Ebbinghaus and Delboeuf illusions », *Perception*,
  2023, doi:10.1177/03010066231175014, texte intégral lu sur PubMed Central (PMC10291393). L'article cite « Delboeuf,
  F. J. (1865). Note sur certaines illusions d'optique […]. Bulletins de l'Académie Royale des Sciences, Lettres et
  Beaux-Arts de Belgique, 19, 195–216 ». Sur le sens de l'effet : « Most observers will perceive the white filled-in
  circle in E (close ring) as larger than that in D (far ring) ». Sur le lien avec Ebbinghaus : « it likely shares a
  common mechanism with the Ebbinghaus illusion » (Pressey 1977, Sherman et Chouinard 2016 : environ un quart de
  variabilité commune ; Girgus, Coren et Agdern 1972, « The interrelationship between the Ebbinghaus and Delboeuf
  illusions »). « Cousine » est donc juste.
- Sens de l'effet, source indépendante : Parrish, Brosnan et Beran, *Journal of Experimental Psychology: Animal
  Learning and Cognition*, 2015, doi:10.1037/xan0000078, lu sur PubMed Central (PMC4594174) : « Dots encircled by a
  large ring are underestimated in terms of their size, whereas dots encircled by a small ring are overestimated ».
  Cet article cite pourtant Delbœuf 1892 dans sa bibliographie, ce qui confirme la confusion relevée par Nicolas.
- Nuance, sans correction obligatoire : l'effet s'inverse quand l'anneau est loin ou grand. Le mot « proche » rend
  le texte juste ; pour signaler cette inversion, ajouter « ; un anneau lointain le fait au contraire paraître plus
  petit ». Il faut alors que la figure réglable utilise bien un anneau proche.
- **Source affichée retenue** : « Joseph Delbœuf, 1865. » Forme plus complète possible, à la manière de
  `illusions.js` : « Joseph Delbœuf, Bulletins de l'Académie royale de Belgique, 1865. » Commentaire à mettre dans
  le code : « vérifié via Nicolas 1995 (American Journal of Psychology) et Urale et Schwarzkopf 2023 (Perception), qui
  citent Delbœuf 1865 ».

## Écartés

Aucun.

## 3. Reprises (déjà vérifiées dans `static/illusions.js`, à ne pas revérifier)

- Jastrow : « Joseph Jastrow, American Journal of Psychology, 1892. »
- Contraste simultané : « Michel-Eugène Chevreul, De la loi du contraste simultané des couleurs, 1839. »
