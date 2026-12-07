# Grand test : sources jamais ouvertes (lot 3 sur 6, vrai ou faux)

**Bilan de la contre-vérification (7 décembre 2026)** : 25 éléments ; 13 VALIDÉ (dont 6 avec la seule source affichée changée), 12 À CORRIGER, 0 REJETÉ. Plus fragiles : vf-moyen-age-lavait (Vigarello non lu, appuyé sur une recension et Medievalists.net), vf-foie-regenere (durée humaine de deux à trois mois, pas « quelques semaines »), vf-girafe-vertebres (Solounias, 1999, compte huit cervicales : nuance ajoutée), vf-gladiateurs-salut (rapporté par Suétone et Dion Cassius, prononcé par des condamnés), vf-tortue-cloaque (référence de Priest et Franklin erronée, remplacée).

Rédigé le 7 décembre 2026. Ces éléments sont **en ligne** dans le Grand test (relecture déclarée le 1er novembre 2026),
mais leur source n’a pas été ouverte à la rédaction (`sourceOuverte: false` dans `static/grand-test-donnees.js`).
La source s’affiche telle quelle après la réponse (« Source : … ») ; certaines disent encore « à vérifier ».

À vérifier pour chaque élément :
1. La valeur de vérité (champ vrai) : l’affirmation est-elle bien vraie (ou fausse) ? Et chaque fait de l’explication,
   sur la source primaire si possible, sinon sur deux sources secondaires sérieuses et concordantes.
2. La source à afficher : courte (auteurs, titre si utile, revue ou institution, année), exacte, sans « à vérifier ».

Verdicts : VALIDÉ (donner seulement la source à afficher), À CORRIGER (donner les champs corrigés, en français ET en
anglais britannique, dans un bloc à coller), REJETÉ (l’élément sera masqué : valeur de vérité fausse ou discutée,
fait clé introuvable). Le champ diffusion n’est pas affiché : l’ignorer.

---

## vf-bananier-arbre

- Affirmation (FAUSSE) : Les bananes poussent sur des arbres.
- Explication : Le bananier est une très grande herbe : son « tronc » est fait de feuilles enroulées, sans bois. Sa taille, plusieurs mètres, donne l'illusion d'un arbre. Après avoir donné ses fruits, la tige meurt.
- Source actuelle : Muséum national d'Histoire naturelle ; manuels de botanique

Contre-vérification : VALIDÉ. Lu : ProMusa, Musapedia, « Morphology of banana plant » (https://www.promusa.org/Morphology+of+banana+plant : « a tree-like perennial herb », sans tissu ligneux ; « the fruit-bearing stem dies down », relayé par les rejets) et « Banana pseudostem » (https://www.promusa.org/Banana+pseudostem : « formed by the tightly packed overlapping leaf sheaths », plus de 3 m selon les variétés) ; source indépendante : Watson et Dallwitz, The Families of Flowering Plants, Musaceae (https://www-archiv.fdm.uni-hamburg.de/b-online/delta/angio/www/musaceae.htm : « Very large herbs (with pseudo-stems constituted by massive leaf bases) »). La page du Muséum citée n'a pas été lue : remplacée.
Source à afficher : FR : ProMusa, Musapedia (morphologie du bananier) ; Watson et Dallwitz, The Families of Flowering Plants / EN : ProMusa, Musapedia (banana plant morphology); Watson and Dallwitz, The Families of Flowering Plants

## vf-cacahuete-noix

- Affirmation (FAUSSE) : La cacahuète est une noix.
- Explication : C'est une graine de légumineuse, de la famille des pois et des haricots, qui mûrit sous terre. Sa coque et son goût la rapprochent des noix. Son nom de botanique est l'arachide.
- Source actuelle : Manuels de botanique ; Muséum national d'Histoire naturelle

Contre-vérification : À CORRIGER. Lu : NC State Extension, Arachis hypogaea (https://plants.ces.ncsu.edu/plants/arachis-hypogaea/ : famille des Fabaceae, « The peanut is a legume, not a true nut », fleurs aériennes et fruit qui se développe sous terre, « geocarpy ») ; la recherche concorde (Britannica, page bloquée à la lecture). Valeur de vérité juste au sens botanique, mais deux défauts : (1) en anglais, « peanut » est couramment rangé parmi les « nuts » (usage culinaire) ; sans « au sens botanique », l'affirmation devient discutable en anglais ; (2) « Son nom de botanique est l'arachide » est inexact (arachide est le nom courant de la plante ; le nom botanique est Arachis hypogaea), et l'anglais « Its botanical name is the groundnut » est faux. La page du Muséum citée n'a pas été lue : remplacée.
Source à afficher : FR : NC State Extension, fiche Arachis hypogaea / EN : NC State Extension, Arachis hypogaea plant profile
```
texte FR : Au sens botanique, la cacahuète est une noix.
texte EN : Botanically, the peanut is a nut.
explication FR : C'est la graine d'une légumineuse, de la famille des pois et des haricots, dont la gousse mûrit sous terre. Sa coque et son goût la rapprochent des noix. La plante est l'arachide, Arachis hypogaea.
explication EN : It is the seed of a legume, of the pea and bean family, whose pod ripens underground. Its shell and taste make it resemble nuts. The plant is Arachis hypogaea, also called the groundnut.
```

## vf-rhinoceros-corne

- Affirmation (FAUSSE) : La corne d'un rhinocéros est faite d'os.
- Explication : Elle est faite de kératine, comme nos ongles et nos cheveux. Sa dureté fait penser à de l'os. Elle n'est d'ailleurs pas attachée au crâne comme une corne de vache.
- Source actuelle : Encyclopédies de zoologie ; Hieronymus, Witmer et Ridgely (2006)

Contre-vérification : VALIDÉ. Lu : page des auteurs (laboratoire Witmer, Ohio University, https://sites.ohio.edu/witmerl/2006_rhino_horn.htm) : la corne est « composed entirely of tiny keratin tubes embedded in a keratinous matrix », avec « no bony core », contrairement aux cornes des bovins ; référence complète : Journal of Morphology, 267(10), 1172-1176. La recherche fait ressortir le texte de l'article : cornes ancrées au derme qui recouvre les os du nez et du front, sans cheville osseuse. Les « encyclopédies de zoologie » ne sont pas une source précise : retirées.
Source à afficher : FR : Hieronymus, Witmer et Ridgely (2006), Journal of Morphology, 267 / EN : Hieronymus, Witmer and Ridgely (2006), Journal of Morphology, 267

## vf-mycorhizes

- Affirmation (VRAIE) : La plupart des plantes vivent associées à des champignons du sol qui aident leurs racines à absorber l'eau et les minéraux.
- Explication : Ces associations, les mycorhizes, concernent la grande majorité des plantes terrestres. Le champignon reçoit des sucres en échange. Elles existent depuis les premières plantes terrestres.
- Source actuelle : Smith et Read (2008), Mycorrhizal Symbiosis ; Brundrett et Tedersoo (2018), New Phytologist

Contre-vérification : VALIDÉ. Lu : l'article primaire, Brundrett et Tedersoo (2018), New Phytologist, 220, 1108-1115, doi 10.1111/nph.14976 (PDF hébergé par l'université de Tartu, https://sisu.ut.ee/wp-content/uploads/sites/474/brundretttedersoonew_phytologist_-_2018_-_brundrett_-_evolutionary_history_of_mycorrhizal_symbioses_and_global_host_plant_diversity.pdf) : mycorhizes à arbuscules chez 72 % des plantes à fleurs, plus 2 % EcM, 1,5 % ErM, 10 % orchidées, 7 % inconstantes ; « 8% remain NM » ; bénéfice pour le champignon : « carbon energy » ; « the origin of AM in early land plants », premiers fossiles bien conservés dans le chert de Rhynie (407 Ma). Smith et Read (2008) non lu : retiré de la source affichée.
Source à afficher : FR : Brundrett et Tedersoo (2018), New Phytologist, 220 / EN : Brundrett and Tedersoo (2018), New Phytologist, 220

## vf-poulpe-neurones

- Affirmation (VRAIE) : Chez la pieuvre, la majorité des neurones se trouvent dans les bras, et non dans le cerveau.
- Explication : Environ deux tiers de ses neurones sont dans ses huit bras, qui contrôlent en partie leurs propres mouvements. Son système nerveux est très décentralisé. Un bras séparé peut encore réagir quelque temps.
- Source actuelle : Hochner (2012), Current Biology, 22 ; Young (1971)

Contre-vérification : VALIDÉ (source affichée changée). Hochner (2012) non lisible (cell.com refuse l'accès). Lu à la place : Zullo, Eichenstein, Maiole et Hochner (2019), « Motor control pathways in the nervous system of Octopus vulgaris arm », Journal of Comparative Physiology A, 205(2), 271-279 (https://pmc.ncbi.nlm.nih.gov/articles/PMC6478645) : « 180 million neurons in the central brain are connected with more than 40,000,000 neurons in each of the eight arms », soit plus de 320 millions dans les bras, près des deux tiers ; source indépendante : National Geographic (https://www.nationalgeographic.com/science/article/why-octopus-arms-dont-get-tangled), d'après Nesher et al. (2014), Current Biology : « the severed limb will still move about for at least an hour ». Young (1971) non lu : retiré.
Source à afficher : FR : Zullo, Eichenstein, Maiole et Hochner (2019), Journal of Comparative Physiology A, 205 / EN : Zullo, Eichenstein, Maiole and Hochner (2019), Journal of Comparative Physiology A, 205

## vf-koala-sommeil

- Affirmation (VRAIE) : Un koala dort ou se repose environ vingt heures par jour.
- Explication : Les feuilles d'eucalyptus, pauvres en énergie et difficiles à digérer, imposent une vie au ralenti. On les croit souvent paresseux. C'est en fait une économie d'énergie.
- Source actuelle : Nagy et Martin (1985), Australian Journal of Zoology ; Australian Koala Foundation

Contre-vérification : VALIDÉ. Lu : résumé primaire, Nagy et Martin (1985), Australian Journal of Zoology, 33, 655-665 (https://connectsci.au/zo/article-abstract/33/5/655/42666) : « about 4.7 h eating, 4 min travelling, 4.8 h resting while awake and 14.5 h sleeping in a 24-h period », soit 19,3 h de sommeil ou de repos ; source indépendante : National Geographic, fiche Koala (https://www.nationalgeographic.com/animals/mammals/facts/koala) : « may sleep for 18 to 22 hours », eucalyptus difficile à digérer, « very little energy ». La page de l'Australian Koala Foundation lue (savethekoala.com, faits sur le koala) ne parle pas du sommeil : retirée.
Source à afficher : FR : Nagy et Martin (1985), Australian Journal of Zoology, 33 / EN : Nagy and Martin (1985), Australian Journal of Zoology, 33

## vf-flamant-couleur

- Affirmation (VRAIE) : Les flamants roses doivent leur couleur à ce qu'ils mangent.
- Explication : Les pigments des algues et des petits crustacés qu'ils filtrent colorent leurs plumes. En captivité, sans ces pigments, ils pâlissent. Les poussins naissent d'ailleurs gris.
- Source actuelle : Fox (1962), Comparative Biochemistry ; zoos et muséums

Contre-vérification : À CORRIGER. Lu : San Diego Zoo Wildlife Alliance, fiche Flamingo (https://animals.sandiegozoo.org/animals/flamingo) : couleur venue des « carotenoid pigments » des algues et petits crustacés filtrés ; en zoo, granulés avec « a pigment that helps keep them "in the pink" » ; poussins « covered in gray down » ; source indépendante : Smithsonian's National Zoo, American flamingo (https://nationalzoo.si.edu/animals/american-flamingo) : « A pigment in their food gives their feathers their flamboyant pink color », mais « Chicks hatch covered with white down ». Valeur de vérité confirmée. Deux faits à ajuster : la couleur des poussins varie selon les sources (gris ou blanc) ; la pâleur en captivité sans pigments n'est confirmée que par une page de vulgarisation (WebExhibits), les deux zoos disent seulement qu'on ajoute un pigment à leur nourriture. Fox (1962) non lu : retiré.
Source à afficher : FR : San Diego Zoo Wildlife Alliance ; Smithsonian's National Zoo / EN : San Diego Zoo Wildlife Alliance; Smithsonian's National Zoo
```
explication FR : Les pigments des algues et des petits crustacés qu'ils filtrent colorent leurs plumes. En zoo, on ajoute un pigment à leur nourriture pour qu'ils gardent leur couleur. Les poussins naissent d'ailleurs couverts d'un duvet gris ou blanc.
explication EN : The pigments in the algae and small crustaceans they filter colour their feathers. In zoos, a pigment is added to their food so that they keep their colour. Chicks are, besides, born covered in grey or white down.
```

## vf-chat-sucre

- Affirmation (VRAIE) : Les chats ne perçoivent pas le goût sucré.
- Explication : Un des gènes du récepteur du goût sucré est inactif chez le chat. Carnivores stricts, ils n'en ont pas besoin. Ils perçoivent en revanche certains goûts que nous ne sentons pas.
- Source actuelle : Li et al. (2005), PLOS Genetics, 1(1)

Contre-vérification : À CORRIGER. Lu : l'article primaire, Li et al. (2005), « Pseudogenization of a sweet-receptor gene accounts for cats' indifference toward sugar », PLOS Genetics, 1(1), e3 (https://journals.plos.org/plosgenetics/article?id=10.1371/journal.pgen.0010003) : Tas1r2 est chez le chat « an unexpressed pseudogene » ; même délétion et mêmes codons stop chez le tigre et le guépard ; chats indifférents aux sucres et aux édulcorants. Valeur de vérité et deux premières phrases confirmées. La troisième phrase (« certains goûts que nous ne sentons pas ») n'est pas dans la source : l'article signale des réponses aux acides aminés et aux nucléotides, sans dire que l'humain ne les perçoit pas. Remplacée par un fait de l'article.
Source à afficher : FR : Li et al. (2005), PLOS Genetics, 1(1) / EN : Li et al. (2005), PLOS Genetics, 1(1)
```
explication FR : Un des gènes du récepteur du goût sucré est inactif chez le chat. Carnivores stricts, ils n'en ont pas besoin. Le même gène est d'ailleurs hors d'usage chez le tigre et le guépard.
explication EN : One of the genes for the sweet-taste receptor is inactive in cats. As strict carnivores, they have no need of it. The same gene is, besides, out of action in tigers and cheetahs.
```

## vf-tardigrade-espace

- Affirmation (VRAIE) : Des tardigrades, minuscules animaux de moins d'un millimètre, ont survécu à plusieurs jours dans le vide spatial.
- Explication : En 2007, des tardigrades déshydratés ont passé dix jours en orbite, exposés au vide ; une partie a survécu et s'est reproduite. Ils peuvent entrer dans un état de vie suspendue. Ce sont parmi les animaux les plus résistants connus.
- Source actuelle : Jönsson et al. (2008), Current Biology, 18

Contre-vérification : VALIDÉ. Lu : résumé primaire, Jönsson, Rabbow, Schill, Harms-Ringdahl et Rettberg (2008), Current Biology, 18, R729-R731 (dépôt du DLR, https://elib.dlr.de/55523/) : survie au vide spatial sans perte de survie, quelques individus rétablis après vide et rayonnement solaire, « the first animal » sur cette liste ; source indépendante : ESA, « Tiny animals survive exposure to space » (https://www.esa.int/Our_Activities/Human_Spaceflight/Research/Tiny_animals_survive_exposure_to_space) : mission Foton-M3, septembre 2007, 12 jours de vol, vide « not a problem for water bears ». La durée d'exposition de 10 jours et la reproduction après retour sont rapportées par National Geographic (2008) ; les 12 jours de l'ESA sont la durée du vol, compatible.
Source à afficher : FR : Jönsson et al. (2008), Current Biology, 18 ; ESA / EN : Jönsson et al. (2008), Current Biology, 18; ESA

## vf-girafe-vertebres

- Affirmation (VRAIE) : Une girafe a le même nombre de vertèbres dans le cou qu'un être humain.
- Explication : Presque tous les mammifères en ont sept, girafe comprise. Chez la girafe, chacune est simplement très allongée. La longueur du cou ne dit rien du nombre d'os.
- Source actuelle : Galis (1999), Journal of Experimental Zoology ; manuels d'anatomie comparée

Contre-vérification : À CORRIGER (nuance mineure). Lu : Galis (1999), J. Exp. Zool., 285(1), 19-26, résumé (https://pubmed.ncbi.nlm.nih.gov/10327647/ via la recherche : « Mammals have seven cervical vertebrae, a number that remains remarkably constant ») ; source indépendante lue en texte intégral : Badlangana, Adams et Manger (2009), Zoological Journal of the Linnean Society, 155(3), 736-757 (https://zenodo.org/records/5445023/files/source.pdf) : « The giraffe has seven cervical vertebrae », exceptions mammaliennes : lamantins et paresseux ; mais « Despite a report by Solounias (1999) indicating that the giraffe has eight cervical vertebrae » (Journal of Zoology, 247, lu en résumé sur cambridge.org). Valeur de vérité juste selon l'avis dominant ; le désaccord est à signaler en une demi-phrase.
Source à afficher : FR : Galis (1999), Journal of Experimental Zoology, 285 ; Badlangana, Adams et Manger (2009), Zoological Journal of the Linnean Society / EN : Galis (1999), Journal of Experimental Zoology, 285; Badlangana, Adams and Manger (2009), Zoological Journal of the Linnean Society
```
explication FR : Presque tous les mammifères en ont sept, girafe comprise, même si une étude de 1999 lui en a compté huit. Chez la girafe, chacune est simplement très allongée. La longueur du cou ne dit rien du nombre d'os.
explication EN : Almost all mammals have seven, giraffes included, although one 1999 study counted eight in the giraffe. In giraffes, each one is simply very elongated. The length of the neck says nothing about the number of bones.
```

## vf-champignons-animaux

- Affirmation (VRAIE) : Les champignons sont plus proches parents des animaux que des plantes.
- Explication : Leur ADN montre qu'ils partagent avec les animaux un ancêtre commun plus récent qu'avec les plantes. Comme les animaux, ils ne font pas de photosynthèse. Leur aspect immobile les fait ranger à tort près des plantes.
- Source actuelle : Baldauf et Palmer (1993), PNAS, 90 ; classifications phylogénétiques

Contre-vérification : VALIDÉ. Lu : Baldauf et Palmer (1993), « Animals and fungi are each other's closest relatives: congruent evidence from multiple proteins », PNAS, 90(24), 11558-11562, résumé sur le dépôt de l'université de York (https://eprints.whiterose.ac.uk/id/eprint/529/) : séquences de 25 protéines, quatre insertions ou délétions propres aux animaux et aux champignons, aucun appui à un groupe animaux-plantes ou champignons-plantes ; « animals and fungi are sister groups ». Les séquences étudiées sont des protéines déduites de gènes : « Leur ADN montre » reste juste au sens large. Notion de manuel (groupe des opisthocontes).
Source à afficher : FR : Baldauf et Palmer (1993), PNAS, 90 / EN : Baldauf and Palmer (1993), PNAS, 90

## vf-banane-baie

- Affirmation (VRAIE) : Au sens botanique, la banane est une baie.
- Explication : Une baie est un fruit charnu issu d'une seule fleur, dont les graines sont dans la chair : c'est le cas de la banane. Les graines des bananes cultivées sont réduites à de petits points noirs. Le mot courant « baie » désigne surtout de petits fruits.
- Source actuelle : Manuels de botanique

Contre-vérification : À CORRIGER. Lu : Watson et Dallwitz, The Families of Flowering Plants, Musaceae (https://www-archiv.fdm.uni-hamburg.de/b-online/delta/angio/www/musaceae.htm) : « Fruit fleshy; indehiscent; a berry; 20–100 seeded » ; source indépendante : ProMusa, Musapedia, « Morphology of banana plant » (https://www.promusa.org/Morphology+of+banana+plant) : variétés cultivées aux fleurs « mostly sterile », fruit formé sans pollinisation (parthénocarpie), graines seulement après pollinisation. Valeur de vérité confirmée. Deux précisions : une baie vient d'un seul ovaire (pas seulement d'une seule fleur : la fraise vient d'une seule fleur et n'est pas une baie) ; les « petits points noirs » ne sont décrits que par des pages de vulgarisation, remplacés par le fait lu chez ProMusa.
Source à afficher : FR : Watson et Dallwitz, The Families of Flowering Plants ; ProMusa, Musapedia / EN : Watson and Dallwitz, The Families of Flowering Plants; ProMusa, Musapedia
```
explication FR : Une baie est un fruit charnu issu d'un seul ovaire, dont les graines sont dans la chair : c'est le cas de la banane. Les bananes cultivées se forment sans pollinisation et n'ont presque pas de graines. Le mot courant « baie » désigne surtout de petits fruits.
explication EN : A berry is a fleshy fruit from a single ovary, whose seeds are in the flesh: this is the case for the banana. Cultivated bananas develop without pollination and have almost no seeds. The everyday word “berry” mainly refers to small fruits.
```

## vf-tortue-cloaque

- Affirmation (VRAIE) : Certaines tortues d'eau douce peuvent tirer une partie de leur oxygène de l'eau par l'arrière de leur corps.
- Explication : Certaines espèces australiennes absorbent l'oxygène de l'eau par leur cloaque, ce qui leur permet de rester très longtemps immergées. On croit que toutes les tortues doivent remonter respirer. Elles doivent le faire, mais beaucoup moins souvent.
- Source actuelle : Priest et Franklin (2002), Journal of Experimental Zoology ; travaux sur Rheodytes leukops

Contre-vérification : VALIDÉ (source affichée corrigée). La référence actuelle est fausse : Priest et Franklin (2002) a paru dans le Journal of Herpetology, 36(4), 555-561, pas dans le Journal of Experimental Zoology (non lu). Lu à la place : Gordos et Franklin (2002), « Diving behaviour of two Australian bimodally respiring turtles, Rheodytes leukops and Emydura macquarii, in a natural setting », Journal of Zoology, 258(3), 335-342 (https://www.cambridge.org/core/journals/journal-of-zoology/article/diving-behaviour-of-two-australian-bimodally-respiring-turtles-rheodytes-leukops-and-emydura-macquarii-in-a-natural-setting/5E15555B96B1A226EAFEFEABD6D08118) : plongée maximale de 623 min chez R. leukops contre 67 min, attribuée à « reliance […] upon aquatic respiration » ; source indépendante : FitzGibbon et Franklin (2010), Australian Zoologist, 35(2), 276-282 (https://connectsci.au/az/article-split/35/2/276/267449/The-importance-of-the-cloacal-bursae-as-the) : chez la tortue australienne Elseya albagula, respiration aquatique égale à 70 % des besoins en oxygène, dont 48 % par les bourses cloacales.
Source à afficher : FR : Gordos et Franklin (2002), Journal of Zoology, 258 ; FitzGibbon et Franklin (2010), Australian Zoologist, 35 / EN : Gordos and Franklin (2002), Journal of Zoology, 258; FitzGibbon and Franklin (2010), Australian Zoologist, 35

## vf-antibiotiques-virus

- Affirmation (FAUSSE) : Les antibiotiques sont efficaces contre les virus, comme ceux du rhume.
- Explication : Les antibiotiques agissent sur les bactéries, pas sur les virus. On les associe aux maladies en général, d'où la confusion. Les prendre sans raison favorise les bactéries résistantes.
- Source actuelle : Organisation mondiale de la santé ; Santé publique France

Contre-vérification : VALIDÉ. Lu : Institut Pasteur, fiche « Résistance aux antibiotiques » (https://www.pasteur.fr/fr/centre-medical/fiches-maladies/resistance-aux-antibiotiques) : « Les antibiotiques tuent les bactéries, ou bloquent leur prolifération », infections virales « comme le rhume ou la grippe contre lesquelles les antibiotiques n'ont aucune action », consommation excessive « qui accélère le phénomène de résistance » ; source indépendante : OMS, aide-mémoire « Antimicrobial resistance » (https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance) : « taking them when they are not needed » est l'un des principaux moteurs de la résistance (la page ne parle pas des virus). Santé publique France non lu : remplacé.
Source à afficher : FR : Institut Pasteur ; Organisation mondiale de la santé / EN : Institut Pasteur; World Health Organization

## vf-cellules-sept-ans

- Affirmation (FAUSSE) : Toutes les cellules du corps sont remplacées tous les sept ans.
- Explication : Les cellules se renouvellent à des rythmes très différents : quelques jours pour l'intestin, presque jamais pour la plupart des neurones du cortex ou le cristallin. Le chiffre de sept ans est une moyenne mal comprise. Il n'y a pas de « nouveau corps » tous les sept ans.
- Source actuelle : Spalding, Bhardwaj, Buchholz, Druid et Frisén (2005), Cell, 122

Contre-vérification : À CORRIGER. Lu : résumé primaire, Spalding et al. (2005), Cell, 122(1), 133-143 (OSTI, https://www.osti.gov/biblio/877846) : « whereas non-neuronal cells are exchanged, occipital neurons are as old as the individual » ; source indépendante : Times Higher Education (2005, https://www.timeshighereducation.com/198208.article), entretien avec Jonas Frisén : cellules de surface de l'intestin qui durent « only five days », neurones du cortex visuel « as old as the subjects themselves », âge moyen des cellules d'un adulte peut-être « 7 to 10 years » (estimation provisoire). Valeur de vérité confirmée. Deux faits à retirer : le cristallin n'est pas dans la source ; « une moyenne mal comprise » comme origine du chiffre de sept ans n'est étayé nulle part (le mythe est plus ancien que l'étude).
Source à afficher : FR : Spalding, Bhardwaj, Buchholz, Druid et Frisén (2005), Cell, 122 / EN : Spalding, Bhardwaj, Buchholz, Druid and Frisén (2005), Cell, 122
```
explication FR : Les cellules se renouvellent à des rythmes très différents : quelques jours pour la surface de l'intestin, jamais pour les neurones du cortex visuel, aussi vieux que la personne. Une étude de 2005 estime que l'âge moyen des cellules d'un adulte pourrait être de sept à dix ans, mais cette moyenne mélange des cellules très jeunes et très vieilles. Il n'y a pas de « nouveau corps » tous les sept ans.
explication EN : Cells renew at very different rates: a few days for the surface of the gut, never for the neurons of the visual cortex, which are as old as the person. A 2005 study estimates that the average age of an adult's cells may be seven to ten years, but this average mixes very young and very old cells. There is no “new body” every seven years.
```

## vf-chewing-gum

- Affirmation (FAUSSE) : Un chewing-gum avalé reste des années dans l'estomac.
- Explication : Il n'est pas digéré, mais il est évacué comme le reste en quelques jours. L'idée vient sans doute d'une mise en garde faite aux enfants. Seuls des cas extrêmes, avec de grandes quantités, posent problème.
- Source actuelle : Milov, Andres, Erhart et Bailey (1998), Pediatrics ; sociétés de gastro-entérologie

Contre-vérification : À CORRIGER (une phrase). Lu : Scientific American, « Fact or Fiction?: Chewing Gum Takes Seven Years to Digest » (https://www.scientificamerican.com/article/fact-or-fiction-chewing-gum-takes-seven-years-to-digest/), entretien avec David Milov, premier auteur de l'article de Pediatrics : coloscopies et capsules ne montrent aucun chewing-gum ancien, « usually it's not something that's any more than a week old », non digéré ; le rapport de 1998 décrit trois enfants obstrués après des ingestions répétées ; l'origine du mythe est inconnue, il persiste parce qu'il dissuade d'avaler. Référence primaire confirmée par la recherche : Milov et al., « Chewing gum bezoars of the gastrointestinal tract », Pediatrics, 1998, 102(2), e22 (PubMed 9685468, page non lisible). « Sans doute d'une mise en garde faite aux enfants » présente comme origine ce qui n'est qu'un effet : reformulé.
Source à afficher : FR : Milov, Andres, Erhart et Bailey (1998), Pediatrics, 102 ; Scientific American / EN : Milov, Andres, Erhart and Bailey (1998), Pediatrics, 102; Scientific American
```
explication FR : Il n'est pas digéré, mais il est évacué comme le reste, en général en moins d'une semaine. D'origine inconnue, l'idée persiste parce qu'elle dissuade les enfants d'en avaler. Seuls des cas extrêmes, avec de grandes quantités, posent problème.
explication EN : It is not digested, but it passes out like everything else, usually within a week. Of unknown origin, the idea persists because it discourages children from swallowing gum. Only extreme cases, with large quantities, cause problems.
```

## vf-coeur-eternuement

- Affirmation (FAUSSE) : Le cœur s'arrête de battre pendant un éternuement.
- Explication : Il continue de battre ; seul son rythme peut varier un instant avec la pression dans la poitrine. La sensation de « suspension » nourrit le mythe. Un électrocardiogramme le montre.
- Source actuelle : Sociétés de cardiologie ; manuels de physiologie

Contre-vérification : À CORRIGER (une phrase). Lu : Cleveland Clinic, « Does your heart stop when you sneeze? » (https://health.clevelandclinic.org/does-your-heart-stop-when-you-sneeze/), avec le cardiologue Kenneth Mayuga : « Though it may feel like it, your heart doesn't stop » ; la pression dans la poitrine comprime brièvement le cœur ; le rythme peut ralentir un instant ; en médecine, un arrêt suppose une pause d'au moins trois secondes, ce que l'éternuement ne provoque généralement pas. La recherche fait ressortir la même réponse (« No ») de la Bibliothèque du Congrès, Everyday Mysteries (page refusée à la lecture). « Un électrocardiogramme le montre » n'est dans aucune source lue : remplacé par le critère des trois secondes. Les « sociétés de cardiologie » ne sont pas une source précise : remplacées.
Source à afficher : FR : Cleveland Clinic / EN : Cleveland Clinic
```
explication FR : Il continue de battre ; seul son rythme peut ralentir un instant avec la pression dans la poitrine. La sensation de « suspension » nourrit le mythe. Les cardiologues ne parlent d'arrêt qu'à partir d'une pause d'au moins trois secondes, ce qu'un éternuement ne provoque pas en général.
explication EN : It keeps beating; only its rhythm may slow for a moment with the pressure in the chest. The sensation of “suspension” feeds the myth. Cardiologists speak of the heart stopping only after a pause of at least three seconds, which a sneeze does not generally cause.
```

## vf-empreintes-jumeaux

- Affirmation (VRAIE) : De vrais jumeaux n'ont pas les mêmes empreintes digitales.
- Explication : Les empreintes se forment dans l'utérus sous l'effet de petites différences de pression et de position. Les gènes n'en fixent que l'allure générale. On peut donc distinguer de vrais jumeaux par leurs empreintes.
- Source actuelle : Jain, Prabhakar et Pankanti (2002), Pattern Recognition ; manuels de dermatoglyphie

Contre-vérification : VALIDÉ (source affichée changée). Jain, Prabhakar et Pankanti (2002), Pattern Recognition, 35, 2653-2663 : référence confirmée par la recherche, texte non lisible. Lu à la place : résumé de « Discriminability of Fingerprints of Twins », bibliothèque du National Institute of Justice (https://www.ojp.gov/ncjrs/virtual-library/abstracts/discriminability-fingerprints-twins) : même classe générale de motif plus fréquente chez les jumeaux (42 % contre 25 %), mais « twins can be successfully discriminated using fingerprints » ; source indépendante : Washington State University, Ask Dr. Universe (https://askdruniverse.wsu.edu/2020/02/07/people-different-fingerprints/) : « even identical twins have different fingerprints », crêtes « guided by genes », croissance inégale des couches de peau et frottement des doigts contre la paroi de l'utérus.
Source à afficher : FR : National Institute of Justice, « Discriminability of Fingerprints of Twins » ; Washington State University / EN : National Institute of Justice, “Discriminability of Fingerprints of Twins”; Washington State University

## vf-foie-regenere

- Affirmation (VRAIE) : Le foie peut repousser après qu'on en’a retiré une partie.
- Explication : Après l'ablation d'une grande partie, le foie retrouve en quelques semaines un volume proche de l'initial. C'est ce qui rend possibles les greffes à partir d'un donneur vivant. Peu d'organes humains en sont capables.
- Source actuelle : Michalopoulos (2007), Journal of Cellular Physiology ; manuels de physiologie

Contre-vérification : À CORRIGER (durée). Lu : UPMC, « Living-Donor Liver Transplant » (https://www.upmc.com/services/transplant/services/procedures/living-liver-donor-surgery) : « the liver is one of the only organs in the human body that can regenerate or regrow » ; repousse à la taille d'origine en « eight to 10 weeks », ailleurs « about three months » ; la recherche fait ressortir la Mayo Clinic (« within a couple of months », page refusée à la lecture). Michalopoulos (2007), J. Cell. Physiol., 213(2), 286-300 : référence confirmée par la recherche, non lu ; il y est question du rat, dont le foie se reconstitue en 1 à 2 semaines. Chez l'humain, « quelques semaines » est trop court : deux à trois mois.
Source à afficher : FR : UPMC (centre de transplantation de Pittsburgh) / EN : UPMC (Pittsburgh transplant centre)
```
explication FR : Après l'ablation d'une grande partie, le foie retrouve en deux à trois mois un volume proche de l'initial. C'est ce qui rend possibles les greffes à partir d'un donneur vivant. Peu d'organes humains en sont capables.
explication EN : After the removal of a large part, the liver regains a volume close to the original within two to three months. This is what makes living-donor transplants possible. Few human organs are capable of it.
```

## vf-oreille-equilibre

- Affirmation (VRAIE) : L'oreille interne sert aussi à garder l'équilibre.
- Explication : Elle contient des canaux remplis de liquide qui détectent les mouvements de la tête. Une inflammation de l'oreille interne peut d'ailleurs provoquer des vertiges. L'équilibre combine ces signaux avec la vue et le toucher.
- Source actuelle : Manuels de physiologie ; Kandel et al., Principles of Neural Science

Contre-vérification : VALIDÉ (source affichée changée). Lu : National Institute on Deafness and Other Communication Disorders (NIH), « Balance Disorders » (https://www.nidcd.nih.gov/health/balance-disorders) : système vestibulaire de l'oreille interne, « semicircular canals contain three fluid-filled ducts » qui détectent la rotation de la tête ; il travaille avec la vue et avec les signaux des muscles et des capteurs du toucher ; labyrinthite : « An infection or inflammation of the inner ear that causes dizziness and loss of balance ». Notion de manuel : une source institutionnelle suffit. Kandel et al. non lu : retiré.
Source à afficher : FR : National Institute on Deafness and Other Communication Disorders (NIH, États-Unis) / EN : National Institute on Deafness and Other Communication Disorders (NIH, USA)

## vf-newton-pomme

- Affirmation (FAUSSE) : Newton’a eu l'idée de la gravitation en recevant une pomme sur la tête.
- Explication : Selon le témoignage d'un ami, Newton aurait vu une pomme tomber, pas reçu de pomme sur la tête. L'anecdote a été enjolivée pour être plus frappante. Sa théorie est le fruit de vingt ans de calculs.
- Source actuelle : Stukeley (1752), Memoirs of Sir Isaac Newton's Life ; Royal Society

Contre-vérification : À CORRIGER (une phrase). Lu : Scientific American, blog Observations (https://www.scientificamerican.com/blog/observations/whats-the-real-story-with-newton-and-the-apple-see-for-yourself/), qui cite le manuscrit de Stukeley mis en ligne par la Royal Society : « It was occasion'd by the fall of an apple, as he sat in contemplative mood » ; source indépendante : Physics World, « Newton's apple: the birth of a… » (https://physicsworld.com/a/newtons-apple-the-birth-of-a/) : plus ancien récit connu, par Stukeley, « a friend of the great physicist », pages 42-43 des Memoirs ; l'anecdote situe l'épisode en 1666. Aucun récit d'époque ne parle d'une pomme reçue sur la tête : valeur de vérité confirmée. « Vingt ans de calculs » n'est dans aucune source lue : remplacé par les dates (1666 selon le récit, Principia en 1687, date de manuel).
Source à afficher : FR : William Stukeley, Memoirs of Sir Isaac Newton's Life (1752), manuscrit de la Royal Society / EN : William Stukeley, Memoirs of Sir Isaac Newton's Life (1752), Royal Society manuscript
```
explication FR : Selon le témoignage d'un ami, Newton aurait vu une pomme tomber, pas reçu de pomme sur la tête. L'anecdote a été enjolivée pour être plus frappante. Le récit place la scène en 1666 ; sa théorie de la gravitation n'a été publiée qu'en 1687.
explication EN : According to a friend’s account, Newton saw an apple fall, not get hit by one. The anecdote was embellished to make it more striking. The account places the scene in 1666; his theory of gravitation was not published until 1687.
```

## vf-guillotin

- Affirmation (FAUSSE) : La guillotine a été conçue par le docteur Guillotin.
- Explication : Guillotin’a proposé un mode d'exécution identique pour tous ; la machine a été mise au point par le chirurgien Antoine Louis. Elle a d'abord été surnommée « louisette ». Le nom de Guillotin y est resté attaché, à son grand regret.
- Source actuelle : Arasse (1987), La Guillotine et l'imaginaire de la Terreur ; Encyclopædia Universalis

Contre-vérification : VALIDÉ (source affichée changée). Lu : bibliothèque de langues modernes de l'université d'Oxford, « Great French Lives: Joseph-Ignace Guillotin » (https://bookshelf.mml.ox.ac.uk/?p=605) : proposition que « les délits du même genre seront punis du même genre de supplice, quels que soient le rang et l'état du coupable » ; prototype dû à Laquiante, Tobias Schmidt et Antoine Louis ; la machine faillit s'appeler « Louison » ; nom « an enduring embarrassment to Guillotin and his family », qui changea de nom ; source indépendante : EBSCO Research Starters, « France Adopts the Guillotine » (https://ebsco.com/research-starters/history/france-adopts-guillotine) : le chirurgien Antoine Louis conçoit la machine, Schmidt la construit, surnoms « louison » ou « louisette », nom resté « in spite of Guillotin's protests ». Arasse et l'Encyclopædia Universalis non lus : remplacés.
Source à afficher : FR : Université d'Oxford, Great French Lives ; EBSCO Research Starters / EN : University of Oxford, Great French Lives; EBSCO Research Starters

## vf-gladiateurs-salut

- Affirmation (FAUSSE) : Les gladiateurs saluaient l'empereur avant chaque combat par « Ceux qui vont mourir te saluent ».
- Explication : La formule n'est attestée qu'une fois, lors d'une bataille navale organisée par l'empereur Claude. Elle a été popularisée par la peinture et le cinéma. Rien n'indique qu'elle était habituelle.
- Source actuelle : Suétone, Vie de Claude, 21 ; historiens de Rome

Contre-vérification : À CORRIGER. Lu : source primaire, Suétone, Vie de Claude, 21, 6 (trad. Loeb, LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Suetonius/12Caesars/Claudius*.html) : lors d'une fausse bataille navale sur le lac Fucin, « the combatants cried out "Hail, emperor, they who are about to die salute thee" », Claude répond « Or not », et tous refusent alors de combattre, « maintaining that they had been pardoned » ; source primaire indépendante : Dion Cassius, épitomé du livre 60 (61), 33, 4 (LacusCurtius, https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Cassius_Dio/61*.html) : ce sont des condamnés qui saluent ainsi Claude lors de la même bataille navale. Valeur de vérité confirmée. Corrections : la formule n'est pas « attestée qu'une fois » mais rapportée par deux auteurs pour un seul événement, et par des condamnés, non des gladiateurs ; « popularisée par la peinture et le cinéma » n'est dans aucune source lue : remplacé par la suite du récit de Suétone.
Source à afficher : FR : Suétone, Vie de Claude, 21 ; Dion Cassius, Histoire romaine, livre 60 / EN : Suetonius, Life of Claudius, 21; Cassius Dio, Roman History, book 60
```
explication FR : La formule n'est rapportée, par Suétone et Dion Cassius, que pour un seul événement : une bataille navale donnée par l'empereur Claude, où combattaient des condamnés. À sa réponse, « ou pas », ils refusèrent d'abord de se battre, se croyant graciés. Rien n'indique qu'elle était habituelle.
explication EN : The phrase is reported, by Suetonius and Cassius Dio, for a single event only: a naval battle staged by the emperor Claudius, fought by condemned men. At his reply, “or not”, they at first refused to fight, believing themselves pardoned. Nothing indicates that it was customary.
```

## vf-pouce-baisse

- Affirmation (FAUSSE) : On sait avec certitude que, dans l'arène romaine, un pouce tourné vers le bas réclamait la mort du gladiateur vaincu.
- Explication : Les textes parlent d'un « pouce tourné » sans dire dans quel sens. L'image du pouce vers le bas vient surtout d'un tableau de Gérôme, en 1872. Le sens réel du geste reste débattu.
- Source actuelle : Corbeill (2004), Nature Embodied ; historiens de Rome

Contre-vérification : VALIDÉ (source affichée changée). Lu : Encyclopaedia Romana (James Grout, hébergée par l'université de Chicago, https://penelope.uchicago.edu/encyclopaedia_romana/gladiators/polliceverso.html) : « pollice verso » et « converso pollice » chez Juvénal et Prudence, aucune preuve textuelle claire de la position du pouce ; selon Corbeill, pouce pressé sur le poing pour la grâce, pouce dressé pour la mort ; le tableau de Gérôme, Pollice Verso (1872), traduit « Thumbs Down », a répandu l'idée fausse ; source indépendante : Archaeology (Archaeological Institute of America), « The Language of the Arena » (https://archaeology.org/issues/online/features/the-language-of-the-arena/) : « Which way (up? down? in? out?) is not clear, and remains a source of debate ». Corbeill (2004) non lu directement : cité via l'Encyclopaedia Romana.
Source à afficher : FR : Encyclopaedia Romana (université de Chicago) ; revue Archaeology ; Corbeill (2004), Nature Embodied / EN : Encyclopaedia Romana (University of Chicago); Archaeology magazine; Corbeill (2004), Nature Embodied

## vf-moyen-age-lavait

- Affirmation (FAUSSE) : Au Moyen Âge, les gens ne se lavaient pour ainsi dire jamais.
- Explication : Les villes médiévales comptaient de nombreuses étuves, des bains publics, et l'on se lavait aussi à la maison. Le recul de ces bains date plutôt des XVIe et XVIIe siècles, par crainte des épidémies. Le cliché projette une époque sur une autre.
- Source actuelle : Vigarello (1985), Le Propre et le Sale ; historiens de l'hygiène

Contre-vérification : À CORRIGER. Vigarello non lu directement. Lu : Livres Hebdo, recension de la réédition de Le Propre et le Sale (S. J. Rose, 2013, https://www.livreshebdo.fr/article/histoire-deau) : « Dans le Paris de Saint Louis, on compte plusieurs dizaines d'étuves », bains publics à vapeur ; édits qui les repoussent hors des murs, puis la peste comme « véritable coup de grâce », l'eau devenant suspecte ; source indépendante : Medievalists.net, « Did people in the Middle Ages take baths? » (https://www.medievalists.net/2013/04/did-people-in-the-middle-ages-take-baths/), d'après les historiens M. M. Bjerregaard et V. Smith : plus de 32 étuves à Paris au XIIIe siècle ; « The popularity of public bathhouses declined rapidly in many parts of Europe in the sixteenth century », par crainte de la peste et de la syphilis (Érasme, 1526). Valeur de vérité confirmée. Deux faits à ajuster : « on se lavait aussi à la maison » n'est pas étayé tel quel (la source dit qu'un bain privé était hors de portée de la plupart, réservé aux maisons aisées) ; le recul est daté du XVIe siècle, la peste et la syphilis étant citées, pas « les XVIe et XVIIe siècles par crainte des épidémies » sans précision.
Source à afficher : FR : Medievalists.net ; Livres Hebdo, recension de Vigarello, Le Propre et le Sale (2013) / EN : Medievalists.net; Livres Hebdo, review of Vigarello, Le Propre et le Sale (2013)
```
explication FR : Les villes médiévales comptaient de nombreuses étuves, des bains publics : plus de trente à Paris au XIIIe siècle. Ces bains ont surtout reculé au XVIe siècle, par crainte de la peste et de la syphilis. Le cliché projette une époque sur une autre.
explication EN : Medieval towns had many bathhouses, or public baths: more than thirty in Paris in the 13th century. These baths declined mainly in the 16th century, out of fear of plague and syphilis. The cliché projects one era onto another.
```
