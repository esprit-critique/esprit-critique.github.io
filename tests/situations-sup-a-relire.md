# Situations supplémentaires (casSup), à relire

**Relu par le propriétaire du site le 4 décembre 2026** (relecture déclarée) : plus rien en attente.

Deux situations de plus par fiche, utilisées en priorité pendant les révisions (une sur deux, en alternance).
Elles sont écrites pour l'exercice : personnages et scènes fictifs. Celles qui évoquent une expérience connue
le font sans chiffre précis ; leurs chiffres, quand il y en a, sont fictifs. À corriger dans `static/donnees.js` (champ `casSup`).

## Heuristique de disponibilité (`biais:disponibilite`)

1. Depuis qu'une amie s'est fait voler son vélo devant la gare, Nora est persuadée que les vols de vélos y sont devenus quotidiens, sans avoir jamais consulté le moindre chiffre.
2. Interrogé sur le métier le plus dangereux, Paul cite policier, parce qu'il en voit chaque soir dans les séries, sans penser aux bûcherons ni aux marins pêcheurs.

## Négligence du taux de base (`biais:taux-de-base`)

1. Un test de dépistage repère presque tous les malades et se trompe rarement chez les bien-portants. Positif, Victor se croit malade à coup sûr, sans se demander que la maladie ne touche qu'une personne sur mille.
2. Un homme calme, qui aime lire et ranger, est-il plutôt bibliothécaire ou agriculteur ? Lucie répond « bibliothécaire » sans tenir compte du fait que les agriculteurs sont bien plus nombreux que les bibliothécaires.

## Erreur de conjonction (`biais:conjonction`)

1. Un supporter juge plus probable que son équipe « gagne la finale après avoir été menée à la mi-temps » que simplement qu'elle « gagne la finale ».
2. Après avoir lu le portrait d'une militante écologiste, des lecteurs jugent plus probable qu'elle soit « institutrice et membre d'une association de protection de la nature » que simplement « institutrice ».

## Erreur du joueur (`biais:erreur-du-joueur`)

1. Une pièce est tombée cinq fois de suite sur pile. Mathis parie sur face au sixième lancer, persuadé que face « est dû ».
2. Une joueuse de loto évite les numéros sortis la semaine précédente, convaincue qu'ils ont « moins de chances » de ressortir.

## Négligence de la régression vers la moyenne (`biais:regression-moyenne`)

1. Un élève obtient la meilleure note de la classe à un contrôle de mathématiques, bien au-dessus de ses notes habituelles. Au contrôle suivant, il retrouve son niveau ordinaire, et ses parents en concluent qu'il s'est reposé sur ses lauriers.
2. Les élèves qui ont eu les pires notes au premier contrôle suivent un soutien ; au second contrôle, leurs notes remontent, et le professeur y voit la preuve de l'efficacité du soutien, sans groupe de comparaison.

## Biais du survivant (`biais:survivant`)

1. « Les chansons d'autrefois étaient bien meilleures : celles qu'on entend encore aujourd'hui sont des chefs-d'œuvre. »
2. Un site de conseils ne publie que les témoignages de créateurs d'entreprise qui ont réussi en quittant tout du jour au lendemain, et recommande d'en faire autant.

## Sophisme du procureur (`biais:procureur`)

1. Une empreinte de chaussure correspond à une pointure que porte un homme sur cinquante. L'enquêteur en conclut que le suspect, qui chausse cette pointure, n'a qu'une chance sur cinquante d'être innocent.
2. Le témoin d'un délit en voiture a retenu deux lettres de la plaque, que partagent une voiture sur mille. Un avocat de la partie civile affirme que le propriétaire d'une telle voiture est donc coupable à 99,9 %, dans une ville qui compte plusieurs centaines de milliers de voitures.

## Paradoxe de Simpson (`biais:simpson`)

1. Un médicament semble moins efficace qu'un autre sur l'ensemble des patients. Pourtant, il fait mieux chez les jeunes comme chez les âgés : il a simplement été donné surtout à des patients âgés, plus difficiles à soigner.
2. Le taux de réussite global d'une université est plus faible pour les candidates que pour les candidats. Mais, filière par filière, les candidates réussissent aussi bien ou mieux : elles postulent surtout dans les filières les plus sélectives.

## Négligence de la taille de l'échantillon (`biais:taille-echantillon`)

1. Après avoir interrogé ses trois colocataires, Léo affirme que « la plupart des étudiants » préfèrent travailler la nuit.
2. Les communes où le taux d'une maladie rare est le plus élevé sont presque toutes de très petits villages ; un journal y cherche une cause locale, sans remarquer que les taux les plus bas se trouvent aussi dans de très petits villages.

## Effet d'ancrage (`biais:ancrage`)

1. Avant une négociation salariale, l'employeur annonce d'emblée un chiffre bas. Sonia, qui espérait bien plus, finit par accepter un salaire à peine supérieur à cette première proposition.
2. On demande à des participants les deux derniers chiffres de leur numéro de téléphone, puis le prix qu'ils paieraient pour une bouteille de vin. Ceux dont les chiffres sont élevés proposent des prix nettement plus élevés.

## Effet de cadrage (`biais:cadrage`)

1. Une station-service annonce « 5 centimes de remise par litre pour paiement en espèces ». Une autre, aux mêmes prix, annonce « 5 centimes de supplément par litre pour paiement par carte ». Les clients jugent la seconde bien plus injuste.
2. Une mairie présente un projet comme « préservant 200 emplois sur 600 » ; une autre présentation dit « supprimant 400 emplois sur 600 ». Les habitants approuvent bien plus la première.

## Aversion à la perte (`biais:aversion-perte`)

1. Un salarié vit une baisse de sa prime de 200 € comme un coup dur, alors qu'une hausse de 200 € l'année précédente lui avait à peine fait plaisir.
2. Lucas refuse de changer d'opérateur pour une offre moins chère, de peur de perdre ses avantages actuels, qu'il juge pourtant mineurs quand on lui demande de les citer.

## Biais des coûts irrécupérables (`biais:couts-irrecuperables`)

1. Au cinéma, Karim s'ennuie profondément après une demi-heure, mais reste jusqu'à la fin parce qu'il « a payé sa place ».
2. Une municipalité poursuit la construction d'un stade dont le coût a triplé et dont personne ne veut plus, au motif que « des millions y ont déjà été investis ».

## Biais du statu quo (`biais:statu-quo`)

1. Lors du renouvellement de son contrat d'assurance, Martine garde sans les lire les mêmes options qu'il y a dix ans, alors que sa situation a complètement changé.
2. Une cantine sert par défaut une salade en accompagnement, les frites étant disponibles sur demande : la plupart des élèves gardent la salade. Quand l'ordre est inversé, la plupart gardent les frites.

## Effet de dotation (`biais:dotation`)

1. Après avoir gagné une bouteille de vin à une tombola, Julien refuse de la céder pour 30 €, alors qu'il n'aurait jamais dépensé plus de 10 € pour la même bouteille chez le caviste.
2. Sophie refuse de vendre sa vieille voiture au prix du marché, qu'elle juge « ridicule », alors qu'elle n'en paierait jamais autant pour une voiture équivalente.

## Effet de leurre (`biais:leurre`)

1. Une salle de sport propose un abonnement de 3 mois à 90 €, un de 10 mois à 300 € et un de 12 mois à 300 €. Personne ne prend celui de 10 mois, mais depuis qu'il existe, l'abonnement annuel se vend beaucoup mieux.
2. Un journal propose un abonnement numérique à 60 €, un abonnement papier à 120 € et un abonnement « papier + numérique » à 120 €. Presque tous les abonnés choisissent la formule combinée.

## Effet IKEA (`biais:ikea`)

1. Après avoir monté seul une étagère bancale, Hugo refuse de la remplacer par une neuve, qu'il trouve « moins belle ».
2. Après avoir tricoté elle-même une écharpe irrégulière, Margot la trouve plus belle que celles du magasin, qu'une amie juge pourtant bien mieux faites.

## Biais du résultat (`biais:resultat`)

1. Un conducteur grille un feu rouge sans accident ; ses amis le félicitent pour son « bon réflexe ». Un autre, qui fait de même et cause un accrochage, est jugé irresponsable.
2. Une entreprise récompense un trader dont un placement très risqué a rapporté gros, alors qu'elle avait sanctionné l'année précédente un collègue dont le même type de placement avait échoué.

## Biais d'omission (`biais:omission`)

1. En vendant sa voiture, Luc ne mentionne pas un défaut de freinage qu'il connaît : « Je n'ai pas menti, je n'ai rien dit. » Il trouverait pourtant malhonnête d'affirmer que les freins sont en bon état.
2. Des personnes interrogées jugent plus grave de casser volontairement une vitrine que de laisser quelqu'un la casser sans intervenir, alors qu'elles auraient pu l'en empêcher sans risque.

## Biais d'impact (`biais:prevision-affective`)

1. Persuadée qu'une mutation dans une ville lointaine la rendrait malheureuse pour des années, Agnès la refuse ; ses collègues mutés disent s'être habitués en quelques mois.
2. Avant ses résultats d'examen, Nathan est sûr qu'un échec le plongera dans le désespoir tout l'été. Recalé, il est d'humeur ordinaire au bout d'une semaine.

## Biais rétrospectif (`biais:retrospectif`)

1. Après un krach boursier, un chroniqueur affirme que « tout le monde pouvait le voir venir », alors qu'il recommandait d'acheter la semaine précédente.
2. Une fois le coupable d'un roman policier révélé, Clémence assure qu'elle l'avait deviné dès le début, alors qu'elle soupçonnait un autre personnage jusqu'au dernier chapitre.

## Effet de désinformation (`biais:faux-souvenirs`)

1. Des témoins qui ont vu un accident estiment la vitesse des voitures bien plus élevée quand on leur demande à quelle vitesse elles « se sont écrasées » l'une contre l'autre plutôt qu'à quelle vitesse elles « se sont touchées ».
2. À force d'entendre ses parents raconter qu'il s'était perdu dans un supermarché à quatre ans, Simon finit par « se souvenir » de détails précis de cet épisode, qui n'a jamais eu lieu.

## Effet de primauté (`biais:primaute`)

1. Lors d'un jury, la première candidate entendue impressionne ; les membres jugent ensuite les autres par comparaison avec elle, et la retiennent à la fin, alors qu'une candidate entendue plus tard avait de meilleures notes.
2. Dans un comparatif présenté oralement, les clients retiennent surtout les deux premiers produits de la liste et choisissent plus souvent l'un d'eux.

## Biais de négativité (`biais:negativite`)

1. Un restaurant a reçu cinquante avis élogieux et un seul avis très négatif. Hésitante, Julie renonce à y réserver à cause de ce seul avis.
2. Après une journée de vacances agréable gâchée en fin d'après-midi par une dispute de dix minutes, Marc décrit la journée comme « ratée ».

## Règle du pic et de la fin (`biais:pic-fin`)

1. Une randonnée de six heures, pénible au début mais terminée par une descente facile au coucher du soleil, laisse aux marcheurs un meilleur souvenir qu'une randonnée de quatre heures, agréable mais achevée sous un orage.
2. Un repas de mariage long et ennuyeux se termine par un dessert spectaculaire et un discours émouvant. Plusieurs invités le décrivent ensuite comme « une soirée magnifique ».

## Illusion de fréquence (`biais:frequence`)

1. Depuis qu'un ami s'est cassé la jambe au ski, Anaïs a l'impression de croiser des gens en béquilles à chaque coin de rue.
2. Après avoir appris le nom d'un petit oiseau, Chloé le repère à chaque promenade et pense qu'il est devenu bien plus commun dans la région.

## Cryptomnésie (`biais:cryptomnesie`)

1. Un compositeur présente une mélodie comme sa création ; on lui fait remarquer qu'elle ressemble beaucoup à une chanson populaire de son adolescence, qu'il ne se rappelle pas avoir écoutée.
2. Une étudiante est fière d'une formule qu'elle croit avoir trouvée seule pour son mémoire ; son directeur lui montre qu'elle figure mot pour mot dans un article qu'elle avait annoté un an plus tôt.

## Biais de confirmation (`biais:confirmation`)

1. Convaincu que son horoscope est fiable, Damien retient chaque prédiction qui s'est réalisée et oublie toutes les autres.
2. Pour savoir si un placement est bon, Laure cherche en ligne « pourquoi ce placement est un bon choix », et jamais « risques de ce placement ».

## Biais de croyance (`biais:croyance-logique`)

1. « Tout ce qui est fait avec des fruits est sain. Les bonbons sont faits avec des fruits. Donc les bonbons sont sains. » Un élève juge ce raisonnement mal construit, alors qu'il est valide : c'est la première prémisse qui est fausse.
2. « Les médicaments sont utiles. Ce sirop est utile. Donc ce sirop est un médicament. » Plusieurs participants le jugent valide parce que la conclusion leur paraît plausible.

## Effet de vérité illusoire (`biais:verite-illusoire`)

1. Une rumeur affirme que « le verre est un liquide qui coule très lentement ». Après l'avoir lue dans plusieurs forums, Élise la cite à ses amis comme une évidence.
2. Un collègue répète à chaque pause que « les pieds froids font attraper la grippe ». Au bout de quelques semaines, Hélène le cite elle-même comme un fait, sans savoir d'où il vient ni l'avoir jamais vérifié.

## Effet Barnum (`biais:barnum`)

1. Une voyante dit à Fabien : « Vous avez connu une déception récemment, et vous hésitez au sujet d'un choix important. » Il repart convaincu qu'elle lit en lui.
2. Un professeur distribue à toute sa classe le même « profil de personnalité », présenté comme personnalisé. Presque tous les élèves le jugent très ressemblant.

## Illusion de contrôle (`biais:illusion-controle`)

1. À la fête foraine, Léo est persuadé de gagner plus souvent à la roue de la fortune quand c'est lui qui la lance plutôt que le forain.
2. Au bureau, Sabrina insiste pour choisir elle-même son billet de tombola ; un collègue lui propose de l'échanger contre un autre, elle refuse, persuadée que le sien a plus de chances.

## Apophénie (`biais:apophenie`)

1. En observant des nuages, des enfants y voient des animaux, et un adulte y voit un « signe » qui lui confirme sa décision du matin.
2. Un joueur note depuis des mois les résultats de la roulette d'un casino en ligne et pense avoir découvert une « séquence » qui revient, alors que les tirages sont indépendants.

## Raisonnement motivé (`biais:raisonnement-motive`)

1. Propriétaire d'un gros 4 × 4, Bruno trouve « exagérées » les études sur la pollution de ces véhicules, mais partage sans le vérifier un article affirmant que les petites voitures sont plus dangereuses.
2. Quand un sondage est favorable à son candidat, Annie le partage ; quand il est défavorable, elle s'intéresse soudain à la taille de l'échantillon et à la méthode.

## Persévérance des croyances (`biais:perseverance`)

1. Un candidat a été écarté après une rumeur de malhonnêteté, démentie depuis. Le recruteur reconnaît le démenti, mais garde « un doute » et retient un autre candidat.
2. Des participants lisent qu'un pompier qui aime le risque fait un bon pompier, puis on leur explique que cette information était inventée. Ils continuent à penser que le goût du risque aide les pompiers.

## Croyance en un monde juste (`biais:monde-juste`)

1. Apprenant qu'une voisine a été licenciée, Robert commente : « Elle a dû faire quelque chose. On ne licencie pas les gens sans raison. »
2. Face à des sans-abri, Delphine pense qu'ils ont « sûrement fait de mauvais choix », sans rien savoir de leur histoire.

## Erreur fondamentale d'attribution (`biais:attribution`)

1. Un automobiliste qui le double brutalement est pour Hervé un « chauffard », alors que, la veille, il a lui-même doublé ainsi parce qu'il était en retard pour aller chercher sa fille.
2. Des lecteurs d'une dissertation dont on leur dit que le thème a été imposé à l'auteur estiment pourtant que le texte reflète ses opinions personnelles.

## Effet de halo (`biais:halo`)

1. Un acteur célèbre et sympathique donne son avis sur une question économique ; une partie du public le juge compétent sur ce sujet aussi.
2. Un restaurant au décor soigné voit ses plats jugés meilleurs que ceux d'un restaurant ordinaire, alors qu'un test à l'aveugle les classe à égalité.

## Effet de faux consensus (`biais:faux-consensus`)

1. Grand amateur de jazz, Olivier est surpris qu'une radio consacrée au jazz n'ait qu'une faible audience : « Tout le monde aime le jazz. »
2. Végétarienne depuis l'adolescence, Camille est persuadée que la plupart des gens de son âge mangent peu de viande, et s'étonne de la carte du restaurant d'entreprise.

## Conformisme (`biais:conformisme`)

1. À une réunion, chacun approuve à voix haute un projet ; Laura, qui le trouve mal conçu, approuve aussi.
2. Au restaurant, Thomas comptait commander un poisson. Ses trois amis prennent tous une pizza ; il en prend une aussi.

## Pensée de groupe (`biais:pensee-groupe`)

1. Dans une association, le bureau, très soudé, prépare un grand gala sans jamais envisager qu'il puisse ne pas attirer de public. Le seul membre qui pose la question est accusé de « casser l'ambiance ».
2. Une équipe de direction très unie valide un plan de rachat en une heure ; personne ne demande d'avis extérieur, et un membre qui doute garde ses réserves pour lui.

## Soumission à l'autorité (`biais:autorite`)

1. Un patient arrête un traitement efficace parce qu'un homme en blouse blanche le lui a conseillé dans une vidéo, sans vérifier s'il est médecin.
2. Lors d'un exercice, une infirmière reçoit par téléphone l'ordre d'administrer un médicament à une dose excessive de la part d'un « médecin » qu'elle ne connaît pas ; elle s'apprête à le faire sans vérifier.

## Effet de simple exposition (`biais:exposition`)

1. Les habitants d'un quartier, d'abord hostiles à une sculpture moderne installée sur la place, finissent pour la plupart par l'apprécier après l'avoir croisée chaque jour pendant un an.
2. Des participants voient défiler des caractères chinois dont ils ignorent le sens, certains plusieurs fois. Ils jugent ensuite plus agréables ceux qu'ils ont vus le plus souvent.

## Malédiction du savoir (`biais:malediction-savoir`)

1. Une professeure de mathématiques expérimentée passe trente secondes sur une démonstration qu'elle juge « évidente » ; la moitié de la classe décroche.
2. Un randonneur habitué au sentier écrit simplement à ses amis : « Tournez après le vieux chêne. » Ne sachant pas lequel des chênes est « le vieux », ils se perdent.

## Favoritisme envers son groupe (`biais:endogroupe`)

1. Supporter d'un club de football, Kévin juge « malin » un geste d'un joueur de son équipe qu'il qualifiait de « tricherie » chez l'adversaire.
2. Dans une entreprise, les salariés d'un étage jugent ceux de l'étage d'au-dessus « moins impliqués », sans pouvoir citer un seul exemple.

## Effet Dunning-Kruger (`biais:dunning-kruger`)

1. Après deux leçons de guitare, Alexis se dit prêt à jouer en concert ; son professeur, guitariste depuis vingt ans, se juge encore « moyen ».
2. Lors d'un concours de grammaire, les candidats qui ont fait le plus de fautes sont ceux qui pensaient avoir le mieux réussi.

## Erreur de planification (`biais:planification`)

1. Pour son déménagement, Rémi prévoit une matinée. Comme pour ses deux déménagements précédents, il lui faut le week-end entier.
2. Une commune annonce l'ouverture de la nouvelle médiathèque pour la rentrée, sans tenir compte du fait que tous ses chantiers récents ont pris un an de retard.

## Biais d'autocomplaisance (`biais:autocomplaisance`)

1. Quand ses plantes poussent bien, Marie se félicite de son « coup de main » ; quand elles meurent, elle accuse la qualité du terreau.
2. Quand ses élèves réussissent l'examen, un professeur y voit la qualité de son enseignement ; quand ils échouent, il met en cause leur manque de travail.

## Biais d'optimisme (`biais:optimisme`)

1. Les fumeurs interrogés reconnaissent que fumer est dangereux, mais estiment leur propre risque de maladie inférieur à celui des autres fumeurs.
2. Avant un long voyage en voiture, Gaspard ne vérifie pas ses pneus : « Il ne m'est jamais rien arrivé. »

## Angle mort des biais (`biais:angle-mort`)

1. Après avoir lu un article sur l'effet de halo, Nicolas explique que ses amis se laissent influencer par l'apparence, mais qu'il juge, lui, les gens sur leurs actes.
2. Une juge reconnaît que les magistrats en général peuvent être influencés par la fatigue, mais affirme qu'elle-même rend des décisions identiques le matin et le soir.

## Excès de précision (`biais:surprecision`)

1. Interrogé sur l'année de construction d'un monument, Yves donne une fourchette de cinq ans dont il se dit sûr à 90 % ; la vraie date est à quarante ans de là.
2. Une équipe estime « à coup sûr » entre 9 500 et 10 500 le nombre de visiteurs d'un salon ; il en vient 6 000.

## Attaque personnelle (`sophismes:ad-hominem`)

1. « Ce chercheur a été condamné pour excès de vitesse : comment croire ses travaux sur le climat ? »
2. Dans un débat sur l'urbanisme, un élu répond à une habitante : « Vous n'êtes pas architecte, alors laissez parler ceux qui savent. »

## Toi aussi (`sophismes:tu-quoque`)

1. Une médecin conseille à un patient d'arrêter de fumer ; il rétorque : « Vous fumez bien, vous ! » et ignore le conseil.
2. Accusé de retards répétés, un employé répond à son chef : « Vous êtes arrivé en retard lundi », et considère la discussion close.

## Déshonneur par association (`sophismes:association`)

1. « Ce projet de piste cyclable est soutenu par un parti que je déteste ; il ne peut donc pas être bon. »
2. « Cet écrivain est apprécié par des personnes peu recommandables : ses romans sont forcément douteux. »

## Argument d'autorité (`sophismes:autorite`)

1. « Mon dentiste m'a dit que ce placement financier était très sûr. »
2. « Un célèbre physicien a affirmé que cette méthode de méditation guérit l'anxiété : c'est donc prouvé. »

## Appel à la popularité (`sophismes:popularite`)

1. « Cette vidéo sur un remède miracle a été vue dix millions de fois : elle ne peut pas raconter n'importe quoi. »
2. « Cette application est la plus téléchargée du moment : elle protège forcément bien vos données. »

## Appel à la tradition (`sophismes:tradition`)

1. « Dans ma famille, on a toujours fait comme ça : pas besoin de changer de méthode pour élever les enfants. »
2. « Le bizutage existe dans cette école depuis sa fondation : c'est une coutume, il n'y a pas lieu de l'interdire. »

## Appel à la nature (`sophismes:nature`)

1. « Ces champignons sont sauvages et naturels, donc ils ne peuvent pas être dangereux. »
2. « Accoucher dans la douleur est naturel ; la péridurale va donc contre la nature et doit être évitée. »

## Appel à l'émotion (`sophismes:emotion`)

1. Une association présente un appareil de purification d'eau en montrant des enfants malades, sans donner aucune donnée sur l'efficacité de l'appareil.
2. « Pensez à toutes ces familles qui vont souffrir ! » s'exclame un député, sans répondre à l'objection précise qu'on lui oppose sur le coût de sa proposition.

## Appel aux conséquences (`sophismes:consequences`)

1. « Si l'univers n'a pas de but, la vie n'aurait aucun sens ; l'univers a donc forcément un but. »
2. « Ce traitement doit fonctionner : sinon, des milliers de patients auraient souffert pour rien. »

## Sophisme génétique (`sophismes:genetique`)

1. « Cette recette a été inventée par une marque de soupe pour vendre ses conserves : elle est donc forcément mauvaise. »
2. « Cette règle de grammaire vient du latin, une langue morte : elle n'a plus lieu d'être. »

## Appel à la force (`sophismes:ad-baculum`)

1. « Si tu continues à défendre cette idée en classe, ta note de participation va s'en ressentir. »
2. Un propriétaire rappelle à son locataire qui conteste une charge : « Le bail se renouvelle l'an prochain, réfléchissez bien. »

## Homme de paille (`sophismes:homme-de-paille`)

1. A : « Il faudrait mieux contrôler la publicité destinée aux enfants. » B : « Tu veux interdire toute publicité et ruiner la presse ? »
2. A : « On pourrait réduire un peu les devoirs à la maison. » B : « Donc tu veux que les élèves ne travaillent plus du tout ? »

## Diversion (`sophismes:hareng-rouge`)

1. Interrogée sur l'augmentation du prix des abonnements, une entreprise de transport rappelle que ses trains sont désormais équipés de prises électriques.
2. Accusé d'avoir dépassé son budget, un organisateur de festival répond longuement sur le succès des concerts de l'année précédente.

## Question piège (`sophismes:question-piege`)

1. Un journaliste demande à un maire : « Pourquoi avez-vous laissé les loyers exploser dans votre ville ? », alors qu'aucun chiffre ne montre de hausse inhabituelle.
2. Un sondage demande : « Quelle mesure devrait-on prendre en priorité contre l'explosion de la délinquance dans votre ville ? », alors que la délinquance y est stable.

## Déplacement des poteaux (`sophismes:poteaux`)

1. « Les voitures électriques ne dépasseront jamais 200 km d'autonomie. » Quand elles les dépassent : « De toute façon, elles ne remplaceront jamais l'essence pour les longs trajets. »
2. Un parent promet une console si son fils a 14 de moyenne. Le fils obtient 14 ; le parent exige alors 15 dans chaque matière.

## Mitraillage d'arguments (`sophismes:brandolini`)

1. Dans une vidéo de dix minutes, un influenceur enchaîne quarante affirmations sur l'alimentation ; un nutritionniste met trois heures à en vérifier cinq, et l'influenceur se moque de sa « lenteur ».
2. Lors d'une réunion publique, un opposant au projet pose vingt questions d'affilée et quitte la salle avant les réponses, en déclarant : « Vous voyez, ils n'ont rien à dire. »

## Faux dilemme (`sophismes:faux-dilemme`)

1. « Si tu n'es pas d'accord avec moi, c'est que tu défends les fraudeurs. »
2. « Soit on ferme complètement la piscine municipale, soit on augmente les impôts de tout le monde. » Ni des tarifs adaptés ni des horaires réduits ne sont envisagés.

## Sophisme du juste milieu (`sophismes:juste-milieu`)

1. Un élève dit que 7 × 8 font 56, un autre 64. Leur camarade tranche : « Coupons la poire en deux : 60. »
2. Un fabricant affirme que son produit ne contient aucune substance toxique ; une analyse indépendante en trouve une dose dangereuse. Un chroniqueur conclut que le produit est sans doute « un peu toxique ».

## Fausse analogie (`sophismes:fausse-analogie`)

1. « Une entreprise est comme une famille : on ne renvoie pas un membre de sa famille, donc une entreprise ne devrait jamais licencier. »
2. « Le cerveau est comme un muscle : plus on fait de mots croisés, plus on devient intelligent dans tous les domaines. »

## Fausse équivalence (`sophismes:fausse-equivalence`)

1. « Oublier de rendre un livre à la bibliothèque ou voler dans une librairie, c'est la même chose : dans les deux cas, on garde un livre qui n'est pas à soi. »
2. « Ce journal a déjà fait une erreur de date, cet autre a inventé une interview entière : aucun des deux n'est fiable, ils se valent. »

## Sophisme du nirvana (`sophismes:nirvana`)

1. « Le casque de vélo ne protège pas de tout : autant ne pas en porter. »
2. « Ce médicament n'est efficace que chez sept patients sur dix ; il ne mérite donc pas d'être prescrit. »

## Post hoc ergo propter hoc (`sophismes:post-hoc`)

1. « J'ai changé de dentifrice en janvier, et je n'ai pas eu un seul rhume de l'hiver : ce dentifrice renforce les défenses. »
2. « Le nouveau maire est arrivé en mars, et le chômage a baissé en avril : c'est grâce à lui. »

## Corrélation prise pour causalité (`sophismes:correlation`)

1. « Les gens qui vont souvent chez le médecin sont plus souvent malades : les médecins rendent donc malade. »
2. « Les quartiers où il y a le plus de pompiers sont ceux où il y a le plus d'incendies : les pompiers provoquent des incendies. »

## Pente glissante (`sophismes:pente-glissante`)

1. « Si on laisse les enfants jouer aux jeux vidéo une heure par jour, ils finiront par arrêter l'école et ne plus sortir de leur chambre. »
2. « Si on autorise les terrasses à rester ouvertes jusqu'à minuit, ce sera bientôt le bruit toute la nuit, puis les bagarres, et le quartier deviendra invivable. »

## Sophisme du tireur d'élite (`sophismes:tireur-elite`)

1. Un voyant publie en fin d'année la liste des prédictions qui se sont réalisées, sans mentionner les dizaines d'autres qui ont échoué.
2. Un investisseur sélectionne après coup, dans des années de cours de bourse, les quelques motifs qui ont précédé une hausse, et y voit une méthode infaillible.

## Cause unique (`sophismes:cause-unique`)

1. « Si les jeunes lisent moins, c'est uniquement à cause des écrans. »
2. « La victoire de l'équipe s'explique entièrement par l'arrivée du nouvel entraîneur. »

## Généralisation hâtive (`sophismes:generalisation-hative`)

1. Après avoir été mal servi deux fois dans des restaurants italiens, Fabrice déclare que « la cuisine italienne est surfaite ».
2. Ayant croisé trois touristes impolis venant du même pays, Nadia conclut que « tous les gens de ce pays sont mal élevés ».

## Aucun vrai Écossais (`sophismes:vrai-ecossais`)

1. « Aucun vrai amateur de cinéma ne regarde des films sur son téléphone. — Moi, je le fais souvent. — Alors tu n'es pas un vrai amateur. »
2. « Un vrai sportif ne mange jamais de sucre. — Cette championne mange des desserts. — Alors ce n'est pas une vraie sportive. »

## Composition et division (`sophismes:composition`)

1. « Chaque pièce de cette voiture est très légère, donc la voiture est très légère. »
2. « Ce pays est riche : chacun de ses habitants doit donc être riche. »

## Cueillette de cerises (`sophismes:cherry-picking`)

1. Un site présente la seule étude favorable à son produit, en omettant les neuf autres qui ne montrent aucun effet.
2. Pour démontrer que l'hiver a été doux, un chroniqueur ne cite que les trois journées les plus chaudes de la saison.

## Affirmation du conséquent (`sophismes:affirmation-consequent`)

1. « S'il a gagné au loto, il s'achète une belle voiture. Il s'est acheté une belle voiture. Donc il a gagné au loto. »
2. « Si le chat a renversé le vase, il y a de l'eau par terre. Il y a de l'eau par terre. Donc c'est le chat. »

## Négation de l'antécédent (`sophismes:negation-antecedent`)

1. « S'il pleut, la route est mouillée. Il ne pleut pas. Donc la route n'est pas mouillée. »
2. « Si tu manges trop de sucre, tu auras des caries. Tu ne manges pas de sucre, donc tu n'auras jamais de caries. »

## Pétition de principe (`sophismes:petition-principe`)

1. « Je suis quelqu'un d'honnête, et vous pouvez me croire, puisque je ne mens jamais. »
2. « Ce traitement fonctionne, car ceux qui le suivent vont mieux ; et ceux qui vont mieux le doivent forcément à ce traitement. »

## Appel à l'ignorance (`sophismes:ignorance`)

1. « On n'a jamais prouvé que ce lac n'abrite pas un monstre : c'est donc qu'il y en a un. »
2. « Les médecins n'ont pas expliqué toutes les guérisons survenues dans ce sanctuaire : elles sont donc miraculeuses. »

## Sophisme du sophisme (`sophismes:sophisme-sophisme`)

1. Pour défendre une baisse de vitesse sur une route, un élu invoque surtout la peine des familles de victimes. Son adversaire relève l'appel à l'émotion et conclut que limiter la vitesse ne sert à rien.
2. Un ami affirme que fumer est dangereux « parce que tout le monde le sait ». Le fumeur relève l'appel à la popularité et en conclut que fumer n'est sans doute pas si dangereux.

## Équivoque (`sophismes:equivoque`)

1. « Rien n'est meilleur que le bonheur. Un sandwich vaut mieux que rien. Donc un sandwich vaut mieux que le bonheur. »
2. « Il faut respecter la loi. La loi du plus fort est une loi. Donc il faut respecter la loi du plus fort. »

## Citation hors contexte (`sophismes:hors-contexte`)

1. Une affiche de film cite la critique d'un journal : « Un spectacle… inoubliable ». La phrase complète était : « Un spectacle d'un ennui inoubliable. »
2. Un militant diffuse la phrase d'un médecin « Ce vaccin a des effets secondaires », sans la suite : « … rares et bénins, comme tous les vaccins. »

## Sophisme du continuum (`sophismes:continuum`)

1. « Un cheveu de moins ne rend pas chauve. Donc on peut perdre ses cheveux un par un sans jamais devenir chauve. »
2. « Une minute de retard ne compte pas, deux non plus, ni trois : on ne peut donc reprocher à personne d'arriver une heure en retard. »

## Définition persuasive (`sophismes:definition-persuasive`)

1. « Un impôt, c'est un vol légalisé. Cette nouvelle redevance est donc un vol. »
2. « Le terme « liberté » désigne pour moi le droit de faire ce que je veux sans limite ; les règles de stationnement sont donc une atteinte à la liberté. »
