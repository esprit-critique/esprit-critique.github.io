# Grand test : sources jamais ouvertes (lot 2 sur 6, vrai ou faux)

**Bilan de la contre-vérification (7 décembre 2026)** : 25 éléments ; 22 VALIDÉS, 3 À CORRIGER (vf-diamant-graphite,
vf-chameau-bosse, vf-lemmings), 0 REJETÉ. Aucune valeur de vérité n'est fausse. Pour plusieurs éléments, la source affichée est
remplacée : la source d'origine n'a pas pu être lue (LPO, ITAVI, IMCCE, Météo-France, Observatoire de Paris, Société
chimique de France, Schmidt-Nielsen, Lewis et Linn, résolution de l'UAI), ou elle était trop vague. Points les plus
fragiles : l'estimation de 1,3 × 10⁵⁰ atomes (page source non lue, recalculée) et l'article de Science sur la chouette
(lu par le communiqué de l'université et par National Geographic). Note : dans ce fichier, « On’l'associe » et
« démonstration’a » sont des coquilles de la copie ; les données (static/grand-test-donnees.js) sont justes.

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

## vf-evier-hemisphere

- Affirmation (FAUSSE) : L'eau d'un évier tourne en se vidant dans un sens au nord de l'équateur et dans l'autre au sud, à cause de la rotation de la Terre.
- Explication : À l'échelle d'un évier, la rotation de la Terre a un effet minuscule : la forme du bac et les remous décident du sens. L'effet existe à grande échelle, pour les cyclones, ce qui rend l'idée crédible. Dans un même évier, l'eau peut tourner dans les deux sens.
- Source actuelle : Shapiro (1962), Nature, 196 ; force de Coriolis

Contre-vérification : VALIDÉ. Article de Nature (nature.com/articles/1961080b0) derrière un mur d'accès : vérifié via
MIT Technology Review (technologyreview.com/2012/10/24/183079/, Shapiro, Nature, 1962 : effet décelable seulement en
cuve calme et protégée, noyé sinon par le remplissage, les écarts de température…) et le Geophysical Institute de
l'université d'Alaska (gi.alaska.edu/alaska-science-forum/bathtub-vortex-0 : effet « presque infiniment petit » à
cette échelle, une rotation initiale l'emporte). Affirmation bien fausse pour un évier ordinaire.
Source à afficher : FR : Shapiro (1962), Nature, 196 ; force de Coriolis / EN : Shapiro (1962), Nature, 196; Coriolis force

## vf-metal-plus-froid

- Affirmation (FAUSSE) : Dans une même pièce, une poignée en métal est plus froide qu'une planche en bois.
- Explication : Les deux sont à la même température, celle de la pièce. Le métal paraît plus froid parce qu'il emporte plus vite la chaleur de la main. Notre peau sent un flux de chaleur, pas une température.
- Source actuelle : Conduction thermique ; Lewis et Linn (1994), Journal of Research in Science Teaching

Contre-vérification : VALIDÉ. Lu : HyperPhysics, université d'État de Géorgie (hyperphysics.gsu.edu/hbase/thermo/woodmet.html :
« With both objects at 0 C, steel feels colder than wood », car sa conductivité thermique est bien plus élevée) ;
concordant : Physics Van de l'université de l'Illinois (van.physics.illinois.edu/ask/listing/1829). Lewis et Linn (1994),
JRST, 31(6), 657-677 existe (notice Scilit / ERIC EJ490053), mais le texte intégral (Wiley, 403) n'a pas pu être lu :
l'exemple du métal et du bois n'y est pas confirmé, d'où une source affichée sans lui.
Source à afficher : FR : HyperPhysics (université d'État de Géorgie), conduction thermique / EN : HyperPhysics (Georgia State University), thermal conduction

## vf-etoile-polaire

- Affirmation (FAUSSE) : L'étoile Polaire est l'étoile la plus brillante du ciel nocturne.
- Explication : Elle est seulement d'éclat moyen ; la plus brillante est Sirius. Son importance pour s'orienter fait croire qu'elle brille plus. Elle se distingue surtout parce qu'elle reste presque immobile au nord.
- Source actuelle : Catalogues d'étoiles ; Union astronomique internationale

Contre-vérification : VALIDÉ. Lu : NASA Science, « What is the North Star and how do you find it? »
(science.nasa.gov/solar-system/skywatching/what-is-the-north-star-and-how-do-you-find-it/ : « isn't the brightest star in
the sky », « always stays in roughly the same place in the sky ») ; NASA APOD du 11 juin 2000 (science.nasa.gov/image-article/
apod-2000-june-11-sirius-the-brightest-star-in-the-night : « Sirius is the brightest star in the night sky ») ; concordant :
EarthSky (Polaris 47e ou 48e étoile la plus brillante).
Source à afficher : FR : NASA, « What is the North Star? » et APOD (Sirius) / EN : NASA, “What is the North Star?” and APOD (Sirius)

## vf-etoiles-filantes

- Affirmation (FAUSSE) : Les étoiles filantes sont des étoiles qui se déplacent dans le ciel.
- Explication : Ce sont de petites poussières qui brûlent en entrant dans l'atmosphère, à une centaine de kilomètres d'altitude. Le nom trompe. Les vraies étoiles sont bien trop loin pour qu'on les voie bouger ainsi.
- Source actuelle : NASA ; Observatoire de Paris

Contre-vérification : VALIDÉ. Lu : NASA Science (science.nasa.gov/solar-system/meteors-meteorites/facts/ : météoroïdes
« from dust grains to small asteroids », appelés « shooting stars » quand ils brûlent dans l'atmosphère) ; CNES
(cnes.fr/dossiers/etoiles-filantes : « traînées lumineuses laissées par des poussières ou des petits cailloux », grains
consumés vers 80 km) ; Observatoire royal de Belgique (robinfo.oma.be/fr/faq/quest-ce-quune-etoile-filante-meteore :
traînée visible à partir d'environ 100 km). « Une centaine de kilomètres » reste une bonne approximation (80 à 100 km).
Rien trouvé de l'Observatoire de Paris sur ce point : source affichée remplacée.
Source à afficher : FR : CNES, « Les étoiles filantes » ; NASA, Meteors and Meteorites / EN : CNES (French space agency), “Les étoiles filantes”; NASA, Meteors and Meteorites

## vf-lune-nuit

- Affirmation (FAUSSE) : La Lune n'est visible que la nuit.
- Explication : La Lune est souvent visible en plein jour, surtout autour du premier et du dernier quartier. On’l'associe à la nuit parce qu'elle s'y voit mieux. Son lever ne suit pas celui du Soleil.
- Source actuelle : Éphémérides de l'Institut de mécanique céleste (IMCCE)

Contre-vérification : VALIDÉ. Lu : Space.com (space.com/7267-moon-daylight.html : « The best times in the month to see the
moon in daylight are close to first and last quarter ») ; The Conversation, D. Hamacher, université de Melbourne
(theconversation.com/curious-kids-why-can-i-sometimes-see-the-moon-in-the-daytime-83969 : premier quartier levé vers
midi, la Lune se lève environ 50 minutes plus tard chaque jour) ; BBC Sky at Night Magazine (« we can often see it during
the day »). Les éphémérides de l'IMCCE n'ont pas été ouvertes : source affichée remplacée.
Source à afficher : FR : Hamacher (2017), The Conversation ; Space.com, « Why do we see the Moon in daylight? » / EN : Hamacher (2017), The Conversation; Space.com, “Why do we see the Moon in daylight?”

## vf-eclairs-chaleur

- Affirmation (FAUSSE) : Les « éclairs de chaleur » d'une soirée d'été sont des éclairs produits sans orage, par la chaleur.
- Explication : Ce sont les éclairs d'orages trop lointains pour qu'on entende le tonnerre. Le ciel au-dessus de nous est clair, d'où l'idée qu'il n'y a pas d'orage. Le tonnerre ne porte qu'à une quinzaine de kilomètres environ.
- Source actuelle : Météo-France ; NOAA

Contre-vérification : VALIDÉ. Lu : National Weather Service, NOAA (weather.gov/safety/lightning-heat : « lightning from a
distant thunderstorm », « the sound of thunder can only be heard for about 10 miles from a flash », soit environ 16 km) ;
concordant : Institut royal météorologique de Belgique (meteo.be, FAQ « tonnerre sans éclairs ou inversement » : l'éclair
se voit de très loin, le son peut ne pas nous parvenir). Rien de Météo-France n'a été trouvé sur ce point : source
affichée réduite à la NOAA.
Source à afficher : FR : National Weather Service (NOAA), « Heat lightning » / EN : National Weather Service (NOAA), “Heat lightning”

## vf-ebullition-everest

- Affirmation (VRAIE) : Au sommet de l'Everest, l'eau bout à environ 70 °C.
- Explication : La pression de l'air y est environ trois fois plus faible qu'au niveau de la mer, et l'eau bout à plus basse température. On cuit donc plus lentement en altitude. C'est le principe inverse de l'autocuiseur.
- Source actuelle : Tables de pression de vapeur de l'eau ; physique de l'ébullition

Contre-vérification : VALIDÉ. Lu : Moore et al. (2012), Extreme Physiology & Medicine, 1:2 (pmc.ncbi.nlm.nih.gov/articles/
PMC3707097 : pression mesurée au sommet en 1981, « 253 torr or 337 hPa », soit environ trois fois moins que 1 013 hPa) ;
Pew Research Center (2015 : « about 162 degrees » Fahrenheit, soit environ 72 °C) ; concordant : manuel de chimie Lumen
Learning (« about 70°C »). À 337 hPa, les tables de pression de vapeur donnent une ébullition vers 71 °C.
Source à afficher : FR : Moore et al. (2012), Extreme Physiology & Medicine (pression au sommet : 337 hPa) ; tables de pression de vapeur de l'eau / EN : Moore et al. (2012), Extreme Physiology & Medicine (summit pressure: 337 hPa); water vapour pressure tables

## vf-plume-marteau

- Affirmation (VRAIE) : Sur la Lune, un astronaute a lâché un marteau et une plume : ils ont touché le sol en même temps.
- Explication : Sans air pour freiner la plume, les deux tombent à la même vitesse. La démonstration’a été filmée lors de la mission Apollo 15, en 1971. Elle illustre la prédiction de Galilée.
- Source actuelle : NASA, mission Apollo 15 (1971)

Contre-vérification : VALIDÉ. Lu : NASA NSSDC, « Apollo 15 Hammer-Feather Drop » (nssdc.gsfc.nasa.gov/planetary/lunar/
apollo_15_feather_drop.html : David Scott lâche un marteau et une plume, qui « strike the lunar surface simultaneously »,
« as Galileo had concluded ») ; concordant : NASA Science, « The Apollo 15 Hammer-Feather Drop » et vidéo Britannica datée
du 2 août 1971. Filmé par la caméra de télévision du rover lunaire.
Source à afficher : FR : NASA, « The Apollo 15 Hammer-Feather Drop » (1971) / EN : NASA, “The Apollo 15 Hammer-Feather Drop” (1971)

## vf-lumiere-huit-minutes

- Affirmation (VRAIE) : La lumière du Soleil met environ huit minutes à nous parvenir.
- Explication : À 150 millions de kilomètres et 300 000 km par seconde, le trajet prend environ 8 minutes et 20 secondes. Nous voyons donc le Soleil tel qu'il était un peu plus tôt. Plus on regarde loin, plus on regarde dans le passé.
- Source actuelle : Union astronomique internationale (unité astronomique) ; vitesse de la lumière

Contre-vérification : VALIDÉ. Lu : Smithsonian National Air and Space Museum, « Ask an Explainer »
(howthingsfly.si.edu/ask-an-explainer/how-long-does-it-take-light-sun-get-earth : « about 8 minutes and 20 seconds ») ;
NASA Scientific Visualization Studio (svs.gsfc.nasa.gov/11084 : « Light takes eight minutes to travel the 93 million
miles »). Calcul : 149 597 870 700 m (unité astronomique, UAI 2012) / 299 792 458 m/s ≈ 499 s. La résolution de l'UAI
n'a pas pu être ouverte (404) : source affichée remplacée.
Source à afficher : FR : Smithsonian National Air and Space Museum ; NASA (vitesse de la lumière et distance Terre-Soleil) / EN : Smithsonian National Air and Space Museum; NASA (speed of light and Earth–Sun distance)

## vf-iss-90-minutes

- Affirmation (VRAIE) : La Station spatiale internationale fait le tour de la Terre en environ une heure et demie.
- Explication : Elle file à près de 28 000 km/h, à environ 400 km d'altitude. Son équipage voit donc une quinzaine de levers de Soleil par jour. Plus une orbite est basse, plus elle est rapide.
- Source actuelle : NASA, fiche de la Station spatiale internationale

Contre-vérification : VALIDÉ. Lu : NASA, « Space Station Facts and Figures » (nasa.gov/international-space-station/
space-station-facts-and-figures/ : « orbiting Earth about every 90 minutes », « 16 orbits … 16 sunrises and sunsets » en
24 heures) ; Agence spatiale canadienne (asc-csa.gc.ca/eng/multimedia/search/image/7993 : « altitude of 400 km »,
« 28,000 KM/H », « every 90 minutes »). « Une quinzaine » pour 16 reste juste.
Source à afficher : FR : NASA, « Space Station Facts and Figures » ; Agence spatiale canadienne / EN : NASA, “Space Station Facts and Figures”; Canadian Space Agency

## vf-glace-volume

- Affirmation (VRAIE) : Une même masse d'eau prend plus de place sous forme de glace que sous forme liquide.
- Explication : En gelant, l'eau se dilate d'environ 9 % : c'est pourquoi la glace flotte et qu'une bouteille pleine éclate au congélateur. La plupart des liquides font l'inverse. Cette exception protège la vie sous la glace des lacs.
- Source actuelle : Masse volumique de la glace (0,917 g/cm³) ; manuels de physique

Contre-vérification : VALIDÉ. Lu : USGS Water Science School (usgs.gov/water-science-school/science/water-density :
« Upon freezing, the density of ice decreases by about 9 percent ») ; HyperPhysics, université d'État de Géorgie
(hyperphysics.gsu.edu/hbase/Chemical/waterdens.html : la dilatation au gel fait flotter la glace et les plans d'eau gèlent
par le haut) ; concordant : manuel de Penn State (« volume is a little over 9% greater ») et manuel d'océanographie de
Segar (glace à 0,917 g/cm³). Une baisse de 8,3 % de la masse volumique correspond bien à une hausse de 9 % du volume.
Source à afficher : FR : USGS, « Water Density » ; masse volumique de la glace (0,917 g/cm³) / EN : USGS, “Water Density”; density of ice (0.917 g/cm³)

## vf-air-azote

- Affirmation (VRAIE) : L'air que nous respirons est composé en majorité d'azote, et non d'oxygène.
- Explication : L'air sec contient environ 78 % d'azote et 21 % d'oxygène. On pense à l'oxygène parce que c'est lui qui nous fait vivre. L'azote, lui, ne sert presque à rien à notre respiration.
- Source actuelle : Composition de l'atmosphère (NOAA ; manuels de chimie)

Contre-vérification : VALIDÉ. Lu : NOAA JetStream, « Introduction to the Atmosphere » (noaa.gov/jetstream/atmosphere :
air sec, azote 78,084 %, oxygène 20,946 %) ; concordant : NASA, Earth Fact Sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/
earthfact.html : 78,08 % et 20,95 %).
Source à afficher : FR : NOAA, « Introduction to the Atmosphere » ; NASA, Earth Fact Sheet / EN : NOAA, “Introduction to the Atmosphere”; NASA, Earth Fact Sheet

## vf-saturne-flotterait

- Affirmation (VRAIE) : Saturne est en moyenne moins dense que l'eau.
- Explication : Sa masse volumique moyenne est d'environ 0,69 g/cm³, contre 1 pour l'eau. Faite surtout d'hydrogène et d'hélium, c'est une planète gazeuse. C'est la seule du Système solaire dans ce cas.
- Source actuelle : NASA, fiche de Saturne

Contre-vérification : VALIDÉ. Lu : NASA Science, « Saturn: Facts » (science.nasa.gov/saturn/facts/ : « the only planet in
our solar system with an average density that is less than water », surtout hydrogène et hélium) ; NASA NSSDC, Planetary
Fact Sheet (nssdc.gsfc.nasa.gov/planetary/factsheet/ : 687 kg/m³, soit 0,69 g/cm³).
Source à afficher : FR : NASA, « Saturn: Facts » et Planetary Fact Sheet / EN : NASA, “Saturn: Facts” and Planetary Fact Sheet

## vf-venus-plus-chaude

- Affirmation (VRAIE) : La surface de Vénus est plus chaude que celle de Mercure, pourtant plus proche du Soleil.
- Explication : L'épaisse atmosphère de gaz carbonique de Vénus retient la chaleur : plus de 450 °C. Mercure, sans atmosphère, perd sa chaleur la nuit. La distance au Soleil n'est pas le seul facteur.
- Source actuelle : NASA, fiches de Vénus et de Mercure

Contre-vérification : VALIDÉ. Lu : NASA Science, « Venus: Facts » (science.nasa.gov/venus/venus-facts/ : « Venus is hotter
even than the innermost planet, charbroiled Mercury », 467 °C, atmosphère surtout de gaz carbonique, effet de serre) ;
NASA Science, « Mercury: Facts » (science.nasa.gov/mercury/facts/ : jusqu'à 430 °C le jour, −180 °C la nuit, pas de
véritable atmosphère, « that title belongs to nearby Venus ») ; Planetary Fact Sheet (464 °C de moyenne pour Vénus).
Source à afficher : FR : NASA, fiches « Venus: Facts » et « Mercury: Facts » / EN : NASA, “Venus: Facts” and “Mercury: Facts”

## vf-mars-annee

- Affirmation (VRAIE) : Une année sur Mars dure presque deux années terrestres.
- Explication : Mars fait le tour du Soleil en 687 jours terrestres. Plus loin du Soleil, elle parcourt une orbite plus longue, plus lentement. Ses saisons durent donc environ deux fois plus longtemps.
- Source actuelle : NASA, fiche de Mars

Contre-vérification : VALIDÉ. Lu : NASA Science, « Mars: Facts » (science.nasa.gov/mars/facts/ : « A year on Mars lasts
669.6 sols, which is the same as 687 Earth days », saisons plus longues que sur Terre) ; Planetary Fact Sheet (période
orbitale 687,0 jours). 687 jours = 1,88 année terrestre : « presque deux » et « environ deux fois » restent justes.
Source à afficher : FR : NASA, « Mars: Facts » / EN : NASA, “Mars: Facts”

## vf-eclipse-coincidence

- Affirmation (VRAIE) : Le Soleil est environ 400 fois plus large que la Lune, mais aussi environ 400 fois plus loin : c'est pourquoi ils paraissent de la même taille.
- Explication : Cette coïncidence permet les éclipses totales, où la Lune couvre juste le disque du Soleil. Elle n'a rien de nécessaire. Comme la Lune s'éloigne lentement, les éclipses totales disparaîtront dans un avenir lointain.
- Source actuelle : NASA ; diamètres et distances moyens du Soleil et de la Lune

Contre-vérification : VALIDÉ. Lu : NASA Space Place, « How Is the Sun Completely Blocked in an Eclipse? »
(spaceplace.nasa.gov/total-solar-eclipse/en/ : Lune « 400 times smaller » et « about 400 times closer », plus de
600 millions d'années avant la disparition des éclipses totales) ; concordant : Smithsonian National Air and Space Museum,
« Limited Edition: Total Solar Eclipses » (airandspace.si.edu/stories/editorial/limited-edition-total-solar-eclipses).
Calcul : 1 391 400 / 3 475 ≈ 400 ; 149,6 / 0,384 millions de km ≈ 390.
Source à afficher : FR : NASA Space Place ; Smithsonian National Air and Space Museum / EN : NASA Space Place; Smithsonian National Air and Space Museum

## vf-cartes-combinaisons

- Affirmation (VRAIE) : Il existe plus de façons de mélanger un jeu de 52 cartes que d'atomes dans la planète Terre.
- Explication : Le nombre d'ordres possibles est 52 × 51 × … × 1, environ 8 × 10⁶⁷, contre environ 10⁵⁰ atomes pour la Terre. Les produits grandissent bien plus vite qu'on ne l'imagine. Un mélange soigneux produit presque sûrement un ordre jamais vu.
- Source actuelle : Calcul : 52! ≈ 8,07 × 10⁶⁷ ; estimation du nombre d'atomes de la Terre (≈ 1,3 × 10⁵⁰)

Contre-vérification : VALIDÉ. Calcul refait : 52! = 8,0658 × 10⁶⁷. Atomes de la Terre : l'estimation de 1,33 × 10⁵⁰ est
attribuée au Jefferson Lab (education.jlab.org/qa/mathatom_05.html, redirigée, non lue) ; Fermilab (« Inquiring Minds »)
donne 10⁴⁹ à 10⁵⁰ (403, vu seulement en résumé de recherche). Calcul de contrôle : 5,97 × 10²⁴ kg / masse atomique moyenne
d'environ 26,5 (fer, oxygène, silicium, magnésium) ≈ 1,35 × 10⁵⁰. Même avec 10⁵¹, l'écart dépasse 10¹⁶ : valeur de vérité
sûre.
Source à afficher : FR : Calcul : 52! ≈ 8,07 × 10⁶⁷ ; atomes de la Terre ≈ 1,3 × 10⁵⁰ (masse de la Terre, NASA, divisée par la masse moyenne d'un atome) / EN : Calculation: 52! ≈ 8.07 × 10⁶⁷; atoms in the Earth ≈ 1.3 × 10⁵⁰ (Earth’s mass, NASA, divided by the mean mass of an atom)

## vf-diamant-graphite

- Affirmation (VRAIE) : Le diamant et la mine d'un crayon (graphite) sont faits du même élément chimique.
- Explication : Les deux sont du carbone pur ; seule l'organisation des atomes change. Dans le diamant, chaque atome est lié solidement à quatre voisins. Dans le graphite, les atomes forment des feuillets qui glissent.
- Source actuelle : Manuels de chimie ; Société chimique de France

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : manuel de chimie générale de l'université de North Texas
(chem.libretexts.org, « 8.21: Diamond and Graphite » : deux formes cristallines du carbone, chaque atome du diamant
entouré de quatre liaisons, feuillets de graphite tenus par de faibles forces et qui glissent, « graphite every time you
write with a pencil ») ; Royal Society of Chemistry, « On this day: Nicolas-Jacques Conté » (edu.rsc.org/resources/
on-this-day-aug-04-nicolas-jacques-cont-born/10804.article : mines faites de graphite en poudre « mixing … with clay »,
méthode toujours en usage). Correction : la mine d'un crayon n'est pas du carbone pur (graphite mêlé d'argile) ; la
phrase « Les deux sont du carbone pur » est à préciser. La Société chimique de France n'a pas été lue : source remplacée.
Source à afficher : FR : Manuel de chimie générale (LibreTexts), « Diamond and Graphite » ; Royal Society of Chemistry / EN : General chemistry textbook (LibreTexts), “Diamond and Graphite”; Royal Society of Chemistry
```
explication FR : Le diamant et le graphite sont deux formes de carbone pur ; seule l'organisation des atomes change. Dans le diamant, chaque atome est lié solidement à quatre voisins. Dans le graphite, les atomes forment des feuillets qui glissent ; la mine d'un crayon en est faite, mêlée d'argile.
explication EN : Diamond and graphite are two forms of pure carbon; only the arrangement of the atoms changes. In diamond, each atom is firmly bonded to four neighbours. In graphite, the atoms form sheets that slide; pencil lead is made of it, mixed with clay.
```

## vf-plante-masse-sol

- Affirmation (FAUSSE) : Un arbre tire l'essentiel de sa masse des matières qu'il puise dans le sol.
- Explication : L'essentiel de la masse d'un arbre vient du gaz carbonique de l'air, fixé par la photosynthèse, et de l'eau. On voit les racines plonger dans la terre, d'où l'idée inverse. Le sol fournit surtout de l'eau et des minéraux en petite quantité.
- Source actuelle : Photosynthèse ; expérience de van Helmont (XVIIe siècle) ; manuels de biologie végétale

Contre-vérification : VALIDÉ. Lu : Ask A Biologist, université d'État de l'Arizona (askabiologist.asu.edu/recipe-plant-growth :
« A large majority of that material comes from thin air », « They don't get their carbon from the soil », le sol fournit
l'eau et des minéraux) ; Botanical Society of America (botany.org, « Trees, you and CO2 » : « Trees store carbon,
sequestered from the air, as the wood ») ; College of Saint Benedict and Saint John's University (faculty.csbsju.edu/
SSAUPE/biol115/van_helmont.htm : saule de 5 à 169 livres en cinq ans, terre réduite d'environ 2 onces, publié en 1648).
Source à afficher : FR : Ask A Biologist (université d'État de l'Arizona) ; expérience de van Helmont (publiée en 1648) / EN : Ask A Biologist (Arizona State University); van Helmont’s experiment (published 1648)

## vf-chameau-bosse

- Affirmation (FAUSSE) : Les chameaux stockent de l'eau dans leur bosse.
- Explication : La bosse est une réserve de graisse. Les chameaux tiennent longtemps sans boire grâce à d'autres adaptations, comme une urine très concentrée. Ils peuvent ensuite boire une centaine de litres en quelques minutes.
- Source actuelle : Encyclopédies de zoologie ; Schmidt-Nielsen (1964), Desert Animals

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : Natural History Museum de Londres (nhm.ac.uk/discover/
how-do-camels-survive-in-deserts.html : bosses « made of fat », « thick, syrupy urine », boivent « vast amounts of liquid
quite quickly ») ; FAO (fao.org/4/x5525e/x5525e07.htm : au premier abreuvement, des chameaux déshydratés reprennent
environ 80 à 100 litres) ; EarthSky (« up to 100 liters of water during a single visit to the well »). Le délai « en
quelques minutes » n'a pu être lu que dans un résumé de recherche (lettre de Nature, 1963 : environ 30 gallons en
10 minutes ; texte inaccessible) : remplacé par « d'un seul coup ». Schmidt-Nielsen (1964) n'a pas été lu : source remplacée.
Source à afficher : FR : Natural History Museum de Londres ; FAO / EN : Natural History Museum, London; FAO
```
explication FR : La bosse est une réserve de graisse. Les chameaux tiennent longtemps sans boire grâce à d'autres adaptations, comme une urine très concentrée. Ils peuvent ensuite boire une centaine de litres d'un seul coup.
explication EN : The hump is a fat reserve. Camels go a long time without drinking thanks to other adaptations, such as very concentrated urine. They can then drink around a hundred litres in one go.
```

## vf-oisillon-odeur

- Affirmation (FAUSSE) : Si l'on touche un oisillon tombé du nid, ses parents l'abandonneront à cause de l'odeur humaine.
- Explication : La plupart des oiseaux ont un odorat faible et n'abandonnent pas un petit pour cette raison. L'idée sert sans doute à dissuader de manipuler les oiseaux. Mieux vaut d'ailleurs laisser au sol un jeune déjà emplumé : ses parents le nourrissent.
- Source actuelle : Ligue pour la protection des oiseaux (LPO) ; Audubon Society

Contre-vérification : VALIDÉ. Lu : National Audubon Society, « When You Should—and Should Not—Rescue Baby Birds »
(audubon.org/magazine/when-you-should-and-should-not-rescue-baby-birds : « The idea that once you've touched a baby bird
it will be rejected is not true », odorat « not very well developed », jeunes au sol « likely under surveillance by their
parents ») ; Ville de Paris, « Comment réagir face à un jeune animal sauvage isolé ? » (paris.fr/pages/comment-reagir-
face-a-un-jeune-animal-sauvage-isole-17506 : « l'odeur de l'homme n'empêche pas ses parents de s'occuper de lui », ils
« continuent de s'en occuper, même au sol »). Les fiches LPO n'ont été vues qu'en résumé de recherche (lien redirigé) :
source affichée remplacée. L'origine de l'idée reste une hypothèse, que le texte présente bien avec « sans doute ».
Source à afficher : FR : National Audubon Society ; Ville de Paris, « Comment réagir face à un jeune animal sauvage isolé ? » / EN : National Audubon Society; City of Paris, guidance on young wild animals

## vf-herisson-lait

- Affirmation (FAUSSE) : Une soucoupe de lait est une bonne façon d'aider un hérisson.
- Explication : Les hérissons digèrent mal le lactose : le lait peut les rendre malades. L'image du hérisson buvant du lait vient de vieilles habitudes. Un peu d'eau leur convient mieux.
- Source actuelle : Ligue pour la protection des oiseaux (LPO) ; centres de soins de la faune sauvage

Contre-vérification : VALIDÉ. Lu : Hedgehog Street, programme du People's Trust for Endangered Species et de la British
Hedgehog Preservation Society (hedgehogstreet.org/what-should-we-be-feeding-hedgehogs/ : « Hedgehogs are lactose
intolerant so please do not give them milk », « a shallow dish of water ») ; Woodland Trust (woodlandtrust.org.uk/blog/
2024/03/what-hedgehogs-eat : « lactose intolerant and milk can make them ill », « only offer them water »). Aucune page de
la LPO lue : source affichée remplacée.
Source à afficher : FR : Hedgehog Street (PTES et British Hedgehog Preservation Society) ; Woodland Trust / EN : Hedgehog Street (PTES and British Hedgehog Preservation Society); Woodland Trust

## vf-poule-coq

- Affirmation (FAUSSE) : Une poule ne pond des œufs que si un coq vit avec elle.
- Explication : Une poule pond sans coq ; ses œufs ne sont simplement pas fécondés. On mélange ponte et reproduction. Les œufs du commerce viennent en général de poules sans coq.
- Source actuelle : Institut technique de l'aviculture (ITAVI) ; manuels de zootechnie

Contre-vérification : VALIDÉ. Lu : J. Jacob, université du Kentucky, Poultry Extension (poultry.extension.org/articles/
poultry-related-youth-programs/do-you-need-a-rooster-for-a-hen-to-lay-an-egg/ : « A hen … does not need the help of a
rooster … in order to lay an egg », œufs alors infertiles) ; ministère de l'Agriculture, « Le bien-être et la protection
des poules pondeuses » (agriculture.gouv.fr/telecharger/94018, PDF lu : poule pondeuse « qui produit des œufs pour la
consommation humaine. Ces œufs ne sont pas fécondés par un coq ») ; concordant : Ask Extension (« The short answer is
no »). L'ITAVI n'a pas été lu : source affichée remplacée.
Source à afficher : FR : Ministère de l'Agriculture, « Le bien-être et la protection des poules pondeuses » ; université du Kentucky / EN : French Ministry of Agriculture, laying hens fact sheet; University of Kentucky

## vf-hibou-tour

- Affirmation (FAUSSE) : Une chouette peut faire faire à sa tête un tour complet.
- Explication : Elle peut tourner la tête d'environ 270 degrés, pas 360. C'est déjà beaucoup plus que nous, d'où l'impression d'un tour complet. Des adaptations de ses vaisseaux sanguins le permettent.
- Source actuelle : de Kok-Mercado et al. (2013), Science, 339

Contre-vérification : VALIDÉ. Article de Science (science.org/doi/10.1126/science.339.6119.514) : 403. Vérifié via le
communiqué de l'université Johns Hopkins relayé par EurekAlert (eurekalert.org/news-releases/469762 : « by as much as
270 degrees in either direction », quatre adaptations vasculaires, F. de Kok-Mercado et al., résultats salués dans
Science du 1er février 2013) et National Geographic (nationalgeographic.com/animals/article/how-owls-twist-heads-almost-
360-degrees : « a maximum of 270 degrees », artères de secours) ; concordant : ScienceDaily.
Source à afficher : FR : de Kok-Mercado et al. (2013), université Johns Hopkins, Science, 339 / EN : de Kok-Mercado et al. (2013), Johns Hopkins University, Science, 339

## vf-lemmings

- Affirmation (FAUSSE) : Les lemmings se jettent en masse du haut des falaises lors de suicides collectifs.
- Explication : Ce comportement n'existe pas. L'idée doit beaucoup à un documentaire de 1958 dont les scènes ont été mises en scène. Les populations de lemmings varient fortement, et ils migrent parfois, avec des noyades accidentelles.
- Source actuelle : Encyclopédies de zoologie ; enquêtes sur le documentaire « White Wilderness » (1958)

Contre-vérification : À CORRIGER. Valeur de vérité juste. Lu : R. Woodford, « Lemming Suicide Myth », Alaska Fish & Wildlife
News, département de la Pêche et de la Chasse de l'Alaska, septembre 2003 (adfg.alaska.gov, articles_id=56 : « Lemmings do
not commit mass suicide. It's a myth », scènes de « White Wilderness » truquées, populations qui « fluctuate enormously »,
« Disney likely confused dispersal with migration », « Sometimes they drown ») ; concordant : Office for Science and Society
de l'université McGill (mcgill.ca/oss/node/2587 : mythe « completely fabricated », enquête de la CBC, dispersion quand la
population est trop forte). Correction : les biologistes cités parlent de dispersion, non de migration, ce que l'explication
reprenait à tort ; « mises en scène » répété avec « scènes » est remplacé par « truquées ».
Source à afficher : FR : Département de la Pêche et de la Chasse de l'Alaska (2003) ; université McGill, Office for Science and Society / EN : Alaska Department of Fish and Game (2003); McGill University, Office for Science and Society
```
explication FR : Ce comportement n'existe pas. L'idée doit beaucoup à un documentaire de 1958 dont les scènes ont été truquées. Les populations de lemmings varient fortement, et ils se dispersent parfois en masse, avec des noyades accidentelles.
explication EN : This behaviour does not exist. The idea owes a lot to a 1958 documentary whose scenes were faked. Lemming populations vary greatly, and they sometimes disperse en masse, with accidental drownings.
```
