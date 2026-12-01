# Audit d'expérience (1er décembre 2026)

Agrément de la promenade, facilité d'usage, plaisir de l'œil, pour quatre profils à parts égales. Rien n'a été modifié
dans `static/` pendant cet audit. Phase 2 (solutions) à la fin du document.

Hors champ, conformément à la demande : les tics visuels, les espacements et le registre grec (passe du 1er décembre,
`claude/funny-cannon-bvul83`) ; le trait de Müller-Lyer, le filet du spectre, le méandre et les portraits en figures
rouges.

## 1. Méthode

**Banc.** Serveur local (`python3 -m http.server` dans `static/`), Chromium de Playwright, service worker bloqué,
stockage vierge à chaque tâche (sauf quand la tâche porte sur la reprise). Quatre configurations : 390 × 844 et
1 280 × 800, clair et sombre (`colorScheme`). Variantes : mode sobre (`reglages.sobre = true` posé avant le chargement),
version anglaise (`/en/`), Pièce du jour (`PIECE_VISIBLE` forcé à `true` par interception de `piece.js`, sans toucher au
dépôt). Scripts et captures : dossier de travail de la session, hors dépôt (`taches.js`, `mesures.js`, `etats.js`,
dossier `cap/`).

**Comptage des actions.** Un clic, une touche ou une saisie compte 1. Un défilement compte 1 par tranche de 80 % de la
zone utile (sous l'en-tête collant, au-dessus des barres fixes) qu'il faut parcourir pour amener la cible à l'écran.
Le temps « avant la première chose intéressante » est mesuré en position (pixels, écrans) plutôt qu'en secondes : un
script n'a pas de vitesse de lecture.

**Mesures scriptées** (`mesures.js`, 13 vues × 4 configurations × 4 variantes) :
- hiérarchie : poids visuel de chaque élément du premier écran = taille × graisse × contraste, doublé pour un aplat
  plein (bouton, puce active) ; les cinq plus lourds ;
- densité : mots et contrôles par tranche d'écran ;
- longueur de défilement : hauteur en écrans, et position du premier élément « essentiel » de chaque vue ;
- cohérence : signature calculée (fond, couleur, bordure, rayon, hauteur, corps, graisse) de chaque bouton et lien,
  regroupée par classe et par libellé ;
- cibles : contrôles de moins de 44 px (consigne du site) et de moins de 24 px (WCAG 2.2, 2.5.8) ;
- contraste, nom accessible, contrôles collés : `tests/controle-affichage.js` du dépôt, injecté ;
- focus : 45 tabulations sur l'accueil, indicateur calculé (`outline` ou `box-shadow`) et recouvrement par une barre
  fixe (WCAG 2.4.7, 2.4.11) ;
- mouvement : animations en cours au repos ; animations lancées au changement de vue et au premier clic avec
  `prefers-reduced-motion: reduce` ;
- stabilité : CLS et LCP (`PerformanceObserver`), chargement en réseau lent simulé (400 kbit/s, 400 ms).

**Grilles.** Les dix heuristiques de Nielsen (citées « N1 » à « N10 ») ; WCAG 2.2 niveau AA (critère cité par son
numéro). Pour l'apprentissage : pratique de récupération avec correction et espacement (Dunlosky et al., 2013 ;
Carpenter et al., 2022) ; ludification (Sailer et Homner, 2020). Sources en fin de document.

**Mesuré ou jugé.** Chaque problème dit d'où vient sa preuve : **[mesure]** (script, chiffre reproductible),
**[capture]** (constat visuel sur une capture nommée), **[jugement]** (avis d'expert, discutable). La gravité est un
jugement : *bloquant* (la tâche échoue ou un critère WCAG AA n'est pas tenu), *gênant* (la tâche réussit au prix d'un
détour, d'une perte ou d'une hésitation nette), *mineur*.

**Limites.** Pas de vrai lecteur d'écran (NVDA, VoiceOver) : ce qui en dépend est noté « à vérifier ». Pas d'utilisateur
réel : les hésitations sont celles d'un parcours scripté qui suit les libellés. Le serveur local ne compresse pas : les
temps de chargement en réseau lent sont des estimations.

## 2. Les tâches

Chiffres : mode normal, français ; « 390 » et « 1 280 » regroupent clair et sombre, identiques à une action près.

### Profil 1 : grand public curieux, sur téléphone

| Tâche | 390 | 1 280 | Constat |
|---|---|---|---|
| P1.1 Comprendre ce que propose le site en 30 s | 0 action ; 124 mots dans le premier écran | 0 ; 155 mots | La définition de « biais » est dans le premier écran (carte de bienvenue). Mais le titre le plus lourd est une salutation (« Bien le bonjour ») et aucun bouton plein n'est visible. Accueil : 6,1 écrans (3,6 sur ordinateur). |
| P1.2 Savoir ce qu'est un biais (présentation) | 4 (3 « Suivant », 1 défilement) | 3 | Quatre écrans ; « Commencer : Premiers pas », la seule action principale proposée au nouveau venu, n'apparaît qu'au 4e. Le focus va bien au titre de chaque étape. |
| P1.3 Jouer la situation du jour | 3 (2 défilements) | 2 | Première question à 1 713 px, soit 2,0 écrans (1,6 sur ordinateur). Correction visible tout de suite. Focus perdu (`BODY`) après la réponse. Une pastille « +5 points de lucidité » s'affiche après une réponse **fausse** et couvre l'explication. |
| P1.4 Lire une fiche depuis l'accueil, puis revenir | 2 | 2 | Le retour arrière ramène l'accueil **en haut** : 2 285 px perdus sur téléphone (1 814 px sur ordinateur), à redéfiler. |

### Profil 2 : lycéen ou étudiant qui révise

| Tâche | 390 | 1 280 | Constat |
|---|---|---|---|
| P2.1 Faire une série de 10 au quiz | 42 (31 clics, 11 défilements) | 36 (5 défilements) | Trois clics par question (réponse, certitude, suivante). Correction visible 10 fois sur 10. Sur téléphone, le premier choix de la première question est sous le pli (1,03 écran) : sept puces et une case le précèdent. Bilan : graphique « face au hasard » avant la liste des notions à revoir. |
| P2.2 Voir ce qu'il faut réviser, le lendemain | 1 | 1 | Très bon : l'accueil du lendemain ouvre sur « 10 notions frappent à la porte… » et un bouton plein « Réviser les notions dues (10) » à 501 px. |
| P2.3 Reprendre une série interrompue | 22 | 19-20 | Aller-retour par les onglets : la série est gardée (« Question 5 / 10 »). Rechargement ou fermeture : **série perdue** (« Question 1 / 10 »). L'accueil propose alors « Continuer le quiz », qui relance une série neuve. |
| P2.4 Voir sa progression | 2 | 2 | Le profil montre maîtrise, grade, courbe, toile, barres, calendrier ; il ne nomme pas les notions ratées et oriente vers « le domaine le moins avancé » (un atelier), pas vers les révisions. |
| P2.5 Faire le défi du jour | 30 (7 défilements) | 27 (4) | Sans impasse ; 12 questions. |

### Profil 3 : enseignant qui prépare une séance (ordinateur surtout)

| Tâche | 390 | 1 280 | Constat |
|---|---|---|---|
| P3.1 Trouver la fiche « effet de halo » | 3 | 4 | Excellent : « halo », « effet de halo », « halo effect », « halo effet » mènent à la fiche en tête. « biais de halo » propose d'abord un article du guide. |
| P3.2 Trouver l'atelier sur Monty Hall | navigation 7, recherche 3 | 5 et 4 | Trouvé dans « Raisonner » au premier essai ; les sections sont repliées sauf celle de l'atelier conseillé. |
| P3.3 Montrer une fiche en classe (lien, projection, impression) | 5 | 4 | Adresse propre (`#biais/halo`), titre de 56 px sur ordinateur. **Impression** : 3 pages A4 dont la dernière ne porte que deux liens de navigation ; les contrôles s'impriment (« Marquer comme acquise », « Partager cette carte », champ « Où ? », « Je l'ai repéré », « ← Biais ») ; l'adresse de la fiche n'est pas imprimée. « Partager cette carte » télécharge une image, sans proposer le lien. |
| P3.4 Lister les sophismes d'une famille | 3 | 3 | Filtres clairs, mais il faut deviner la famille d'une notion (« Diversion » est rangée sous « Esquive »). |
| P3.5 Trouver un parcours pour une séance | 4 | 4 | Durée indiquée (« 6 étapes · environ 20 min »). Rien n'indique un usage en classe ou à plusieurs (jugement : contenu, hors champ de cette passe). |

### Profil 4 : clavier et lecteur d'écran

| Tâche | 390 | 1 280 | Constat |
|---|---|---|---|
| P4.1 Aller au contenu puis à la première question | 11 touches | 11 | Le lien d'évitement est le premier arrêt et donne le focus à `main`. Neuf tabulations jusqu'à la situation du jour. |
| P4.2 Répondre au quiz au clavier | 10 | 10 | Les raccourcis (1-4, 7-9, Entrée) marchent ; mais le focus reste sur l'onglet « Quiz » de la navigation pendant toute la série, et le changement de vue n'est pas annoncé autrement que par le titre du document. |
| P4.3 Chercher une fiche au clavier | 4 | 4 | « / » donne le focus à la recherche ; combobox correcte (`aria-activedescendant`) ; arrivée sur la fiche avec le focus sur `BODY`. Titres de la fiche bien hiérarchisés (h1 > h2 > h3). |
| P4.4 Focus visible et non masqué (45 tabulations) | 5 masqués | 0 | Indicateur présent sur tous les contrôles. Sur téléphone (et donc sur ordinateur zoomé à 200 %), **cinq contrôles reçoivent le focus entièrement sous la barre de navigation fixe** (`Suivant`, `Passer l'accueil`, `Commencer une série`, `Tous les biais`, `Tous les sophismes`). |
| P4.5 Changer de vue par un lien du contenu | 2 | 2 | Après « Lire la fiche », focus sur `BODY` ; la tabulation suivante repart bien du haut de la fiche (Chrome garde le point de départ), mais un lecteur d'écran ne reçoit rien. |

## 3. Mesures transverses

| Vue | Hauteur 390 (écrans) | Hauteur 1 280 | Avant l'essentiel 390 (écrans) | 1 280 | Mots par écran (max, 390) | CLS 390 / 1 280 |
|---|---|---|---|---|---|---|
| `#accueil` (nouveau) | 6,1 | 3,6 | 1,05 | 0,66 | 124 | 0 / 0,013 |
| `#biais` (liste) | 7,5 | 7,4 | 0,58 | 0,53 | 229 | 0 / 0 |
| `#biais/halo` | 4,2 | 3,5 | 0,41 | 0,28 | 117 | 0 / 0 |
| `#quiz` | 2,0 | 1,6 | 1,03 | 0,69 | 87 | 0 / 0 |
| `#ateliers` | 5,6 | 3,6 | 0,80 | 0,36 | 127 | 0 / 0 |
| `#parcours` | 5,1 | 2,8 | 0,42 | 0,22 | 123 | 0 / 0 |
| `#profil` (vide) | 1,9 | 1,6 | 0,23 | 0,05 | 107 | 0 / 0 |
| `#guide` | 32,0 | 20,8 | 0,99 | 0,90 | 424 | 0 / 0 |
| `#tests/monty-hall` | 1,9 | 1,6 | 0,73 | 0,48 | 63 | 0 / 0 |

« Essentiel » : première question (accueil, quiz), première fiche (liste), définition (fiche), premier atelier, premier
parcours, grand nombre du profil, premier article du guide.

**Hiérarchie (ce que l'œil voit d'abord)** [mesure, poids calculé] :
- accueil d'un nouveau venu : 1. le titre-salutation (poids 128 à 390 px, 210 à 1 280 px) ; 2. « Ce qu'est Esprit
  critique » (95) ; 3. la phrase en italique. Aucun aplat de bouton dans le premier écran sur téléphone ;
- liste des fiches : le segment actif « Biais 51 » (aplat noir, 157) pèse plus que le titre « Fiches » (150) ;
- quiz : après le titre, la puce active « Tout » (aplat noir, 97) passe avant la situation (57) ;
- fiche sur téléphone : après le titre, « Suivante → » (aplat bleu de la barre fixe, 101) passe avant la définition (63) ;
- Monty Hall : le segment « 3 portes » (146) passe avant le titre de l'atelier (105).

**Cohérence des contrôles** [mesure] : très bonne. Un seul bleu d'action ; quatre familles nettes (bouton plein,
bouton secondaire, puce, choix) ; mêmes rayons, mêmes hauteurs (44 px, 61 px quand deux boutons d'une rangée
s'alignent sur une étiquette de deux lignes). Écarts : « Effacer ma progression » a l'apparence de tous les boutons
secondaires ; « Marquer comme acquise » (bas de fiche, gris) et « Acquise ? » (barre, bleu) font la même chose avec deux
libellés et deux apparences ; « Suivant » est secondaire dans la présentation, « Suivante → » plein sur la fiche.

**Cibles** [mesure] : aucun contrôle de moins de 44 px hors des liens dans le texte, dans aucune configuration. Moins de
24 px : seulement des liens dans une phrase (guide, portrait, « Pour commencer : Démonter un argument (4 min) » des
ateliers), couverts par l'exception « en ligne » de 2.5.8.

**Contraste, noms, débordements** [mesure] : zéro défaut du contrôle d'affichage dans les 4 configurations, hors
« contrôles collés » des onglets du profil (voulu : onglets jointifs).

**Mouvement** [mesure] : aucune animation en cours au repos ; avec `prefers-reduced-motion: reduce`, aucune animation
lancée au changement de vue ni au premier clic, dans aucune vue. Conforme à `DESIGN.md`.

**Stabilité et vitesse** [mesure] : CLS de 0 partout sauf l'accueil sur ordinateur (0,013, bien sous le seuil de 0,1 :
carte de bienvenue et colonnes posées après la police). LCP local de 32 à 232 ms. **Mais** la page est construite par
33 scripts (2,5 Mo non compressés, environ 780 Kio une fois compressés par gzip, estimation à vérifier sur GitHub
Pages) chargés en fin de `body` : en réseau lent simulé (400 kbit/s), l'écran reste vide sous l'en-tête pendant plus
de 6 s, sans indication de chargement (`cap/e-lent-6000.png`). Estimation : environ 4 s à 1,6 Mbit/s (« 4G lente »).

**États vides, d'erreur, de chargement** [mesure, capture] : bons. Recherche sans résultat (« Aucun résultat pour
« zzzqqq ». », lu aussi par le statut), liste filtrée vide, adresse inconnue (annonce « Cette page n'existe pas. »),
révisions vides (dessin, explication, action), profil vide (un seul état vide au lieu de quatre graphiques), stockage
bloqué (le site s'affiche et prévient). Seul manque : l'état de chargement ci-dessus.

**Retours après action** [mesure] : correction immédiate et visible au quiz (10 / 10) ; « Marquer comme acquise » change
de libellé (« ✓ Acquise — retirer ») et la barre se synchronise ; « Repérage noté. » est annoncé. Mais le même libellé
« Je l'ai repéré » fait deux choses : dans la barre fixe, il descend au champ « Où ? » et y met le focus, sans rien
noter ; au bas de la fiche, il enregistre. Les pastilles de points s'affichent au bas de l'écran, au-dessus du contenu.

## 4. Variantes

### Mode sobre

Toutes les tâches rejouées dans les 4 configurations avec `reglages.sobre = true` ; mesures de toutes les vues.

- **Accueil** : 1,9 écran (contre 6,1) ; la situation du jour est à 460 px (0,5 écran, contre 2,0) ; une seule
  tabulation après le lien d'évitement pour l'atteindre (contre 9). Un nouveau venu qui a choisi ce mode à l'étape 3 de
  la présentation n'a plus d'explication du site : voulu, il vient de la lire.
- **Lendemain** : « 10 notions à revoir », une séance bornée (12 questions, « S'arrêter ici » toujours visible), un
  bouton « Commencer ». Le meilleur parcours de révision du site.
- **Profil** : progression repliée derrière « Voir ma progression », réglages tout de suite : conforme à l'intention.
- **Défi du jour et vrai ou faux du jour** : absents de l'accueil sobre et de « Autres activités » ; aucune adresse ne
  les montre (l'adresse `#defi` fait défiler vers une carte absente). Choix de conception défendable (distraction),
  mais le lien manque pour qui les cherche (mineur, ajouté en M12).
- Inchangés par le mode : série perdue au rechargement (G5), focus après réponse et changement de vue (G7, G8),
  impression (G12). Le focus masqué (B1) disparaît sur l'accueil sobre, trop court pour passer sous la barre ; il
  reste sur les autres vues.
- Mesures : zéro défaut de contraste, de cible ou de nom ; aucune animation en mouvement réduit.

### Version anglaise (passage rapide)

Mesures de toutes les vues dans les 4 configurations, tâches rejouées sur `/en/`.

- Même structure, mêmes constats : accueil de 5,8 écrans sur téléphone, première question à 1 641 px (1,9 écran),
  présentation en quatre étapes, focus sur `BODY` après une réponse, série perdue au rechargement, focus masqué sous la
  barre du bas (4 contrôles sur 45 à 390 px : « Take the challenge », « Check », « Another illusion », « All »). Les
  tâches P1.4 et P4.5 n'ont pas abouti en anglais pour une raison du script (libellé du lien cherché), pas du site.
- Zéro défaut de contraste, de nom, de cible ou de débordement ; les libellés anglais, plus courts, ne cassent aucune
  rangée de boutons (`Similar concepts`, `Timed, 60 s` tiennent sur deux lignes de puces, comme en français).
- Typographie anglaise respectée sur les écrans relus (guillemets “ ”, pas d'espace avant « : », date britannique).
- Une nuance de ton : « Well, good morning » rend « Bien le bonjour » de façon un peu appuyée en tête de page (jugement).

### Pièce du jour (drapeau activé localement)

`PIECE_VISIBLE` forcé à `true` par interception de `piece.js` dans le navigateur de test (dépôt inchangé). Tâche PJ.1 :
ouvrir la pièce depuis l'accueil, marquer trois zones ; mesures de `#piece`.

- **Entrée** : la carte « La pièce du jour » remplace le défi du jour ; sur l'accueil, son lien est à 2 219 px sur
  téléphone (2,6 écrans) et 1 725 px sur ordinateur : même problème de profondeur que G3.
- **Premier écran** : titre, phrase de consigne, barre d'étapes, puis la feuille ; les zones sont de vrais boutons
  (44 px, zéro défaut de contraste, de nom ou de cible), numérotées à la marque : très lisible.
- **Sur téléphone, la consigne précise et « Continuer » sont sous la feuille** : « Un piège se cache dans cette pièce.
  Touchez la zone qui trompe. » n'est pas dans le premier écran, et après trois marques il faut défiler (3 défilements
  sur 7 actions) pour trouver la suite. Sur ordinateur, la colonne de droite règle la question.
- Le surtitre « La pièce du jour » répète le titre juste dessous (mineur).
- « Un piège » au singulier, alors que l'on peut poser plusieurs marques sans retour sur ce nombre : à clarifier
  (jugement, mineur).
- Mouvement réduit respecté ; CLS de 0 à 0,0002.

Ces constats sont notés **PJ** dans le tableau de la phase 2 ; ils ne pèsent pas dans la gravité globale, l'écran
n'étant pas publié.

## 5. Problèmes

Profils : **P1** grand public, **P2** révision, **P3** enseignant, **P4** clavier et lecteur d'écran. Captures :
`cap/` du dossier de travail (`t-<tâche>-<étape>-<largeur>-<thème>.png`, `m-<vue>-<largeur>-<thème>.png`).

### Bloquant

| N° | Problème | Profil | Écran | Preuve | Grille |
|---|---|---|---|---|---|
| B1 | Sur téléphone, le contrôle qui reçoit le focus peut être **entièrement caché** sous la barre de navigation fixe : 5 contrôles sur 45 tabulations de l'accueil (`Suivant`, `Passer l'accueil`, `Commencer une série`, `Tous les biais`, `Tous les sophismes`). Aucun `scroll-padding` dans `style.css`. Touche aussi l'ordinateur zoomé à 200 % (même mise en page). | P4 | toutes les vues, 390 px | [mesure] P4.4 ; `cap/preuve-focus-cache-14.png` | WCAG 2.4.11 (AA) ; technique C43 |

### Gênant

| N° | Problème | Profil | Écran | Preuve | Grille |
|---|---|---|---|---|---|
| G1 | **Nouveau venu sans action principale visible.** Premier écran du téléphone : aucun bouton plein ; « Suivant » (secondaire) à 1,05 écran. La seule invitation claire, « Commencer : Premiers pas », n'arrive qu'à l'étape 4 sur 4 de la présentation (4 actions). Le bloc « appel à l'action » existe mais est caché tant que la présentation est là (`.accueil-tete:has(.carte-bienvenue) .appel-action { display: none }`). | P1 | accueil | [mesure] P1.1, P1.2, hiérarchie | N6 (reconnaître plutôt que se souvenir), N8 |
| G2 | **Le titre le plus lourd ne dit rien.** « Bien le bonjour » (h1, 40 à 56 px) pèse 128 à 210 contre 95 pour « Ce qu'est Esprit critique » ; la promesse du site est dans une phrase grise de 15 px. | P1, P3 | accueil | [mesure] hiérarchie ; [jugement] | N8 |
| G3 | **Accueil long et chargé pour un premier passage** : 6,1 écrans sur téléphone, 11 blocs ; la première question à 2,0 écrans (1 713 px) ; « Votre maîtrise : Novice, 0 », « Objectif du jour : 0 sur 60 points de lucidité », « 0 / 90 fiches acquises » montrés à quelqu'un qui n'a encore rien fait ; le programme du jour liste les trois cartes qui suivent juste dessous. Le mode sobre, lui, montre la question à 0,5 écran. | P1 | accueil | [mesure] P1.3, densité ; `cap/accueil-390-light.png` | N8 ; charge cognitive (principe de cohérence) |
| G4 | **Retour arrière : l'accueil remonte en haut.** Après « Lire la fiche » puis Retour, 2 285 px (téléphone) ou 1 814 px (ordinateur) à redéfiler pour retrouver sa place. La liste des fiches, elle, garde sa position (`etat.defilement`). | P1, P2 | accueil | [mesure] P1.4, 4 configurations | N3 (contrôle et liberté) |
| G5 | **Série de quiz perdue au rechargement** ou à la fermeture (les réponses comptent, mais la série et son bilan disparaissent) ; l'accueil propose alors « Continuer le quiz », qui relance « Question 1 / 10 ». | P2 | quiz, accueil | [mesure] P2.3 | N1, N3 |
| G6 | **Entrée dans le quiz encombrée sur téléphone** : sept puces qui mêlent trois choses (le contenu : Biais, Sophismes ; la source : À réviser ; le mode : Notions proches, Réponse libre, Chrono) et une case, avant la situation ; premier choix à 1,03 écran ; la puce active noire pèse plus que la situation. | P1, P2 | quiz | [mesure] hiérarchie, essentiel ; `cap/t-P2.1-q1-390-light.png` | N8, N4 |
| G7 | **Focus perdu après une réponse** hors du quiz : la carte est redessinée et le focus tombe sur `BODY` (situation du jour, 4 configurations). Au quiz, le focus reste sur l'onglet « Quiz » de la navigation pendant toute la série. | P4 | accueil, quiz | [mesure] P1.3, P4.2 | WCAG 2.4.3 (ordre du focus) |
| G8 | **Changement de vue silencieux** pour un lecteur d'écran : le titre du document change, mais le focus n'est pas porté au nouveau titre (`BODY` après un lien du contenu, l'onglet après un onglet). Recommandation courante : focus sur le h1 de la nouvelle vue. | P4 | toutes | [mesure] P4.3, P4.5 ; à vérifier avec NVDA et VoiceOver | WCAG 2.4.3 ; BBC GEL, web.dev |
| G9 | **Écran vide pendant le chargement** : la page est construite par 33 scripts (2,5 Mo, environ 780 Kio compressés) ; en réseau lent, rien sous l'en-tête pendant plus de 6 s, sans indicateur. | P1 | toutes, premier chargement | [mesure] `cap/e-lent-6000.png` ; poids [estimation] | N1 (état du système) |
| G10 | **Plusieurs monnaies de progression** visibles dès le départ : points de lucidité, maîtrise sur 1 000, grade, objectif du jour, série, distinctions, records. Une pastille « +5 points de lucidité » suit une réponse **fausse** (le barème récompense l'étalonnage, ce que rien ne dit à cet endroit) et couvre l'explication. | P1, P2 | accueil, quiz, profil | [capture] `t-P1.3-apres-reponse-390-light.png` ; [jugement] | N2 (langage de l'utilisateur) ; Sailer et Homner 2020 |
| G11 | **« Que réviser ? » a deux réponses** : l'accueil et le quiz renvoient aux notions dues (bien), le profil renvoie au « domaine le moins avancé » (un atelier) et ne nomme aucune notion ratée. | P2 | profil | [mesure] P2.4 ; [jugement] | N4 (cohérence) |
| G12 | **Impression d'une fiche** : 3 pages A4 dont une ne porte que deux liens ; boutons, champ et « ← Biais » imprimés ; adresse de la fiche absente du papier. | P3 | fiche | [capture] `cap/pdf-fiche.png` | N8 ; usage en classe |

### Mineur

| N° | Problème | Profil | Écran | Preuve | Grille |
|---|---|---|---|---|---|
| M1 | Bilan de série : le graphique « face au hasard » et deux phrases de statistique passent avant « Reviendront demain » (la liste qui sert). | P1, P2 | bilan du quiz | [capture] `t-P2.1-bilan-390-light.png` ; [jugement] | N8 |
| M2 | Trois clics par question (réponse, certitude, suivante) : 31 clics pour 10 questions. La certitude a un but (étalonnage) ; son coût n'est expliqué nulle part au moment de répondre. | P2 | quiz | [mesure] P2.1 | N7 (efficacité) |
| M3 | Même libellé, deux effets : « Je l'ai repéré » (barre fixe : descend au champ ; bas de fiche : enregistre) ; « Acquise ? » (barre) et « Marquer comme acquise » (bas) pour une seule action. | P1 | fiche | [mesure] | N4 |
| M4 | Fiche sur téléphone : barres fixes = 15 % de l'écran ; « Suivante → », aplat bleu, est le 2e élément le plus lourd, devant la définition. | P1, P3 | fiche, 390 px | [mesure] P1.4, hiérarchie | N8 |
| M5 | Pastilles et annonces au bas de l'écran, au-dessus du contenu (explication de la correction, liste du bilan). | P1, P2 | accueil, quiz | [capture] `t-P2.1-bilan-390-light.png` | N8 |
| M6 | « Partager cette carte » télécharge une image ; rien ne propose le lien, ce que cherche un enseignant. | P3 | fiche | [mesure] P3.3 | N2 |
| M7 | Familles de sophismes à deviner (« Diversion » est sous « Esquive ») ; « biais de halo » ne trouve pas la fiche en tête. | P3 | fiches, recherche | [mesure] P3.1, P3.4 | N6 |
| M8 | « Effacer ma progression » devait être rouge (`.bouton-danger`, `style.css:407`) mais s'affiche en bleu comme tout bouton secondaire : `.bouton.secondaire` (ligne 409, spécificité plus forte) l'emporte. La confirmation existe ; le signal visuel manque. | tous | guide, « Vos données » | [mesure] signatures, 4 configurations | N5 (prévention des erreurs) |
| M9 | Guide : 32 écrans sur téléphone ; sommaire en tête, aucun lien de retour au sommaire dans les articles. | P3 | guide | [mesure] | N7 |
| M10 | Segments actifs noirs (« Biais 51 », « 3 portes ») plus lourds que le titre de la vue. | tous | fiches, ateliers | [mesure] hiérarchie | N8 |
| M11 | `#zone-quiz` entière en `aria-live="polite"` : chaque question redessinée peut être relue en bloc, ou pas du tout selon le lecteur. | P4 | quiz | [jugement] ; à vérifier avec un lecteur d'écran | WCAG 4.1.3 |
| M12 | Mode sobre : le défi du jour et le vrai ou faux du jour ne sont plus atteignables (ni carte, ni lien dans « Autres activités »). | P2 | accueil sobre | [mesure] P2.5 sobre | N3 |

### Refonte de la navigation : à signaler, non planifiée

Rien ne l'impose. La navigation à cinq onglets tient (taux de réussite de 100 % sur les tâches, recherche excellente).
Une seule tension structurelle : le **Profil** n'est pas un onglet (bouton rond de l'en-tête), alors que c'est là que
vivent la progression, les réglages et la sauvegarde, et que la présentation le désigne comme « Profil (votre
personnage, en haut) ». Le régler demanderait de revoir la barre du bas : hors de l'ampleur permise.

## 6. Cinq points forts à ne pas casser

1. **La recherche** : tolérante (anglais, ordre des mots, numéro « B 38 »), au clavier (« / », flèches, Entrée), trois
   actions de la question à la fiche. C'est le meilleur chemin de l'enseignant.
2. **La boucle de révision** : correction immédiate et toujours visible (10 / 10), notions ratées listées au bilan, et
   le lendemain l'accueil ouvre sur « Réviser les notions dues (10) », à une action. C'est exactement la pratique de
   récupération espacée avec correction que recommande la littérature.
3. **La cohérence des contrôles** : un seul bleu d'action, quatre familles de contrôles, 44 px partout, zéro défaut de
   contraste dans les quatre configurations et les deux langues.
4. **Le respect du mouvement réduit et la stabilité** : aucune animation sous `prefers-reduced-motion`, CLS nul ou
   négligeable, états vides dessinés et utiles.
5. **Le mode sobre** : la situation du jour dans le premier écran, une séance bornée avec une fin nette ; la preuve que
   le site sait être direct.

## Sources

- Nielsen, J. (1994, mis à jour 2024). *10 Usability Heuristics for User Interface Design*. Nielsen Norman Group.
  https://www.nngroup.com/articles/ten-usability-heuristics/
- W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/ — en particulier
  *Understanding 2.4.11 Focus Not Obscured (Minimum)*,
  https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html, et la technique C43 (*Using CSS
  scroll-padding to un-obscure content*), https://www.w3.org/WAI/WCAG22/Techniques/css/C43
- BBC GEL, *Routing* (gestion du focus et du titre au changement de vue d'une application d'une page),
  https://bbc.github.io/gel/foundations/routing ; Google, *The user's focus is directed to new content added to the
  page*, https://developer.chrome.com/docs/lighthouse/accessibility/managed-focus
- Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., Willingham, D. T. (2013). Improving students' learning with
  effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4-58 ; synthèse récente :
  Carpenter, S. K., Pan, S. C., Butler, A. C. (2022). The science of effective learning with spacing and retrieval
  practice. *Nature Reviews Psychology*, 1, 496-511, https://www.nature.com/articles/s44159-022-00089-1 (sans
  correction, la récupération ratée n'aide pas ; l'espacement optimal dépend de l'échéance).
- Sailer, M., Homner, L. (2020). The gamification of learning: a meta-analysis. *Educational Psychology Review*, 32,
  77-112, https://link.springer.com/article/10.1007/s10648-019-09498-w (effet moyen sur l'apprentissage, r ≈ 0,3 ;
  effets sur la motivation moins stables).
- Oregon State University Ecampus, *Inspire* : utilisabilité et charge cognitive extrinsèque dans les cours en ligne,
  https://ecampus.oregonstate.edu/faculty/inspire/tag/usability/ (jugement de praticiens, pas une étude).

Non retenu faute de source primaire vérifiée : le chiffre souvent attribué à Nielsen d'un abandon de la page « en 10 à
20 secondes » (seules des reprises de blogs ont été trouvées) ; l'audit n'en dépend pas.

## 7. Phase 2 : solutions proposées (rien n'est appliqué)

Ampleur : style, libellés, aides, ordre des blocs, entrée dans le quiz, reprise. Ni contenu de fiche, ni donnée, ni
forme d'une clé de sauvegarde. Bénéfice : **++** fort, **+** net, **·** faible. Effort : **XS** quelques lignes,
**S** une demi-journée au plus, **M** davantage. Tri : rapport bénéfice / effort décroissant.

| N° | Solution | Problème | Bénéfice / effort | Fichiers | Risque | Vérification |
|---|---|---|---|---|---|---|
| S1 | `scroll-padding-bottom` sur `html` égal à la hauteur de la barre du bas (+ barre de la fiche) sous 1 040 px ; `scroll-padding-top` égal à l'en-tête collant au-delà de 760 px | B1 | ++ / XS | `style.css` | Ancres du guide déjà décalées par `scroll-margin` : vérifier qu'elles ne le sont pas deux fois | P4.4 : 0 contrôle masqué sur 45, dans les 4 configurations ; capture d'une ancre du guide |
| S2 | `.bouton.bouton-danger` (spécificité) pour que « Effacer ma progression » soit enfin rouge | M8 | + / XS | `style.css` | Nul | Signature mesurée rouge, contraste 4,5:1 en clair et sombre |
| S3 | Bilan de série : « Reviendront demain » et la phrase de bilan avant le graphique « face au hasard » | M1 | + / XS | `app.js` | Nul | Capture du bilan ; position de la liste |
| S4 | Retour à l'accueil depuis une fiche : retrouver la position quittée (comme la liste des fiches), seulement par Retour ou lien de retour | G4 | ++ / S | `app.js` | La hauteur de l'accueil peut avoir changé (carte répondue) : borner au bas de page | P1.4 : défilement au retour ≈ défilement au départ |
| S5 | Après une réponse (situation, défi, vrai ou faux, quiz), focus sur le verdict (`tabindex="-1"`, sans défilement) ; au quiz, la touche Entrée continue de passer à la suite | G7 | ++ / S | `app.js` | Lecture du verdict par les lecteurs d'écran, à vérifier ; ne pas voler le focus d'un clic à la souris (`:focus-visible` seulement) | P1.3, P4.2 : focus sur le verdict, plus jamais `BODY` |
| S6 | Au changement de vue (pas au premier chargement, pas entre onglets du profil), focus sur le h1 de la vue (`tabindex="-1"`, `preventScroll`) | G8 | ++ / S | `app.js`, `style.css` | Contour sur un titre au clic : n'afficher l'anneau qu'avec `:focus-visible` ; bancs qui lisent `activeElement` | P4.3, P4.5 : focus sur le h1 ; les autres bancs restent verts |
| S7 | Nouveau venu : montrer l'appel à l'action (« Commencer : Premiers pas », plein, et « Plutôt le quiz ») sous la phrase d'accueil, au lieu de le cacher tant que la présentation est ouverte | G1 | ++ / S | `style.css` (règle `:has`), `app.js` | Doublon avec l'étape 4 de la présentation : y garder le même bouton | P1.1 : un bouton plein dans le premier écran à 390 px ; hiérarchie |
| S8 | Message « Chargement… » statique dans `main` (les deux `index.html`), retiré par `app.js` au premier affichage | G9 | + / S | `index.html`, `en/index.html`, `app.js` | Aucun script en ligne ajouté (CSP inchangée) ; banc `csp` | Capture à 400 kbit/s : message visible avant les scripts |
| S9 | Impression d'une fiche : masquer barre, boutons, champs, liens de navigation, spectre ; imprimer l'adresse de la fiche sous le titre (`data-adresse` + `attr()`) | G12 | + / S | `style.css`, `app.js` | Faible | PDF A4 de `#biais/halo` : 2 pages, aucun contrôle, adresse présente |
| S10 | Quiz, libellé honnête : « Continuer le quiz » seulement si une série est en cours, sinon « Une nouvelle série » | G5 (partiel) | + / XS | `app.js` | Nul | P2.3 : libellé selon l'état |
| S11 | Profil, vue d'ensemble : une ligne « À revoir au quiz : N notions » et son bouton, avant les graphiques | G11 | + / S | `profil.js` | Faible | P2.4 : le profil nomme les révisions dues |
| S12 | Entrée dans le quiz : une rangée « Tout, Biais, Sophismes, À réviser (n) » ; les modes (Notions proches, Réponse libre, Chrono) repliés sous « Autres façons de jouer » (`details`, ouvert si l'un d'eux est actif) | G6 | ++ / M | `app.js`, `style.css`, textes anglais | Habitudes des visiteurs ; banc `test` du quiz | P2.1 : premier choix dans le premier écran à 390 px ; hiérarchie |
| S13 | Accueil d'un nouveau venu resserré : la situation du jour juste après l'en-tête, le Grand test après les trois cartes du jour ; « Votre maîtrise » et « Votre progression » cachées tant que rien n'est fait (comme l'état vide unique du profil) | G3 | ++ / M | `app.js`, `profil.js` | Ordre décrit dans `DESIGN.md` (« Accueil ») à mettre à jour ; habitués inchangés | P1.3 : première question à moins d'un écran et demi à 390 px ; hauteur de l'accueil |
| S14 | Pastilles de points : dire pourquoi (« +5 points : réponse donnée », « +8 : réponse juste ») et les poser en haut de l'écran sur téléphone, loin de l'explication | G10, M5 | + / S | `progression.js`, `style.css` | Textes anglais ; position vs en-tête | Capture après réponse fausse : explication non couverte |
| S15 | Nouveau venu : h1 = la promesse (« Repérer les biais et les sophismes ») ; la salutation passe en ligne de date. Habitués inchangés | G2 | + / S | `app.js`, `DESIGN.md` | **Change une règle de `DESIGN.md`** (« le titre est une salutation ») | Hiérarchie : le titre dit ce qu'est le site |
| S16 | Barre de la fiche : « Je l'ai repéré » → « Noter un repérage » (le bouton du bas, qui enregistre, garde son libellé) | M3 | · / XS | `app.js`, anglais | Nul | Libellés distincts |
| S17 | Recherche : « biais de X », « effet de X », « sophisme de X » cherchés aussi comme « X » | M7 | · / S | `recherche.js` | Faux positifs ; `tests/recherche-melange.js` | P3.1 : « biais de halo » → la fiche en tête |
| S18 | Guide : lien « Sommaire » à la fin de chaque article | M9 | · / S | `index.html`, `en/index.html` (ou ajout par `app.js`) | Faible | Capture |
| S19 | Pièce du jour (non publiée) : sur téléphone, consigne de l'étape au-dessus de la feuille, « Continuer » collant en bas | PJ | + / S | `piece-interface.js`, `style.css` | Écran derrière un drapeau | PJ.1 : moins de défilements |
| S20 | Mode sobre : « Défi du jour » et « Vrai ou faux du jour » dans « Autres activités », avec une adresse qui les montre | M12 | · / M | `app.js` | Va contre l'esprit du mode : à trancher | P2.5 en sobre |
| S21 | Région vivante du quiz limitée au verdict (au lieu de toute la zone) | M11 | ? / M | `app.js` | Sans test avec NVDA ou VoiceOver, on peut empirer | **À ne faire qu'avec un vrai lecteur d'écran** |

**Non proposé** : la certitude au quiz (M2) a une raison pédagogique (étalonnage) ; les segments actifs noirs (M4,
M10) relèvent de l'identité que la passe précédente a gardée ; « Partager cette carte » (M6) : une image est un choix
assumé, un bouton « Copier le lien » s'ajouterait sans difficulté si vous le voulez ; le poids des scripts (G9) demande
une étape de construction ou du chargement différé, hors de l'ampleur permise.

**Ce que je recommande en un seul lot** : S1 à S11 (accessibilité, retours, petites erreurs ; peu de risque), puis S12
et S13, qui changent le plus l'expérience du téléphone. S15 seulement si vous acceptez de changer la règle du titre.

## 8. Phase 3 : appliqué (choix du propriétaire : tout) et vérifié

Tâches et mesures rejouées après coup, dans les mêmes conditions (4 configurations, sobre, anglais, Pièce du jour).
Captures avant et après dans le dossier de travail (`cap-avant/`, `cap/`, `apres/`).

| N° | Fait | Vérification (avant → après) |
|---|---|---|
| S1 | `scroll-padding` bas (onglets, barre de fiche) et haut (en-tête collant, `--haut-entete` mesuré par `majHautEntete()`) ; `scroll-margin` du guide et des ateliers ramenées à 16 et 12 px | P4.4 : 5 contrôles masqués sur 45 → 0 (390 px, FR et EN) ; ancre du guide à 1 280 px : article à 93 px, sous l'en-tête (69 px) |
| S2 | `.bouton.bouton-danger` après `.bouton.secondaire` | Couleur mesurée : rouge (`rgb(238, 149, 130)` en sombre) |
| S3 | Bilan : liste « Reviendront demain » avant le graphique | Capture du bilan |
| S4 | Position de l'accueil notée dans `history.state` à chaque clic, rendue au retour | P1.4 : retour à 0 px → retour à 2 360 px (390) et 1 753 px (1 280), la position quittée |
| S5 | `focusSur()` : verdict après une réponse, consigne de certitude, situation suivante ; vrai ou faux du jour ; `derouler()` des ateliers (seulement si le focus était perdu) | P1.3 : `BODY` → verdict ; P4.2 : Entrée passe enfin à la question 2 (avant : l'onglet gardait le focus et Entrée relançait le quiz) |
| S6 | Focus au h1 de la nouvelle vue (sauf premier affichage, onglets du profil, ancres du guide, défi, saisie) | P4.3, P4.5 : `BODY` → h1 de la fiche |
| S7, S13, S15 | Nouveau venu : titre « Repérer les biais et les sophismes », salutation dans la ligne de date, « Commencer : Premiers pas » et « Plutôt le quiz » au-dessus de la présentation, situation avant le programme, ni maîtrise ni tuiles à zéro tant qu'aucune progression n'existe, introduction chiffrée retirée (la présentation la donne) ; Grand test après les trois cartes du jour, pour tous | Premier écran à 390 px : un bouton plein (aucun avant) ; première question 1 713 → 1 195 px (2,0 → 1,4 écran), 1 279 → 808 px sur ordinateur ; accueil 6,1 → 5,4 écrans ; hiérarchie : 1. le titre-promesse, 2. « Commencer : Premiers pas » |
| S8 | « Chargement… » statique, fixe, hors de `main`, retenu 0,5 s ; retiré par `app.js` (et par `verifierChargement()`) | Réseau lent simulé : message visible à 3 s ; CLS inchangé (0 à 0,014) — dans `main`, il montait à 0,028 |
| S9 | Impression : barre, pied, repérage, navigation, rail, spectre masqués ; adresse imprimée (`data-adresse`) | PDF A4 de `#biais/halo` : 3 → 2 pages, aucun contrôle, adresse au bas |
| S10 | « Reprendre le quiz : question n sur 10 » si une série est en cours, sinon « Une nouvelle série de quiz » | P2.3 : le libellé ne promet plus une reprise impossible |
| S11 | Profil, vue d'ensemble : « N notions à revoir aujourd'hui » et « Réviser (N) », ou la date de la prochaine révision | Lendemain d'une série : « 11 notions à revoir aujourd'hui. » |
| S12 | « Autres façons de jouer » (`details`) pour Notions proches, Réponse libre, Chrono ; ouvert si l'un est actif | Premier choix du quiz : 1,03 → 0,88 écran à 390 px (dans le premier écran) |
| S14 | Annonces en haut sur téléphone ; raison des points | Capture : « +5 points de lucidité : pour avoir répondu », en haut, l'explication découverte |
| S16 | Barre de la fiche : « Repéré ? » (descend au champ) | Libellés distincts |
| S17 | Recherche : seconde lecture sans « biais de », « effet de », « sophisme de », « … bias » (fiches seulement) | « biais de halo », « halo bias » → la fiche en tête |
| S18 | « Revenir au sommaire » sous chaque article du guide (17), hors de l'article (pas dans la recherche) | Compte des liens |
| S19 | Pièce du jour : consigne de « Repérer » dans la barre d'étapes, cachée sur ordinateur | Capture 390 px : consigne au-dessus de la feuille. « Continuer » reste sous la feuille (pas de bouton collant ajouté : il aurait doublé celui du rail) |
| S20 | Mode sobre : « Le défi et le vrai ou faux du jour » dans « Autres activités » (`#defi`) | Les deux cartes s'affichent, la page s'y place |
| S21 | `aria-live` retiré de `#zone-quiz` | **À vérifier avec NVDA et VoiceOver** : le verdict et la question suivante reçoivent le focus et devraient être lus |

Inchangé partout : zéro défaut de contraste, de nom, de cible ou de débordement ; aucune animation en mouvement
réduit ; aucune erreur JavaScript. Reste ouvert : la série de quiz perdue au rechargement (G5, seul le libellé a
changé), le poids des scripts (G9), la lecture réelle par un lecteur d'écran.

**Suites (même jour).** G5 est corrigé : la série de quiz en cours est gardée sur l'appareil (clé `quizEnCours`) et
reprise après un rechargement, le même jour, dans le même mode. Le motif « titre puis phrase qui l'explique » est
retiré des pages, des cartes et du portrait (voir `DESIGN.md`, « Textes de l'interface ») ; la phrase qui résume le
site est passée de l'accueil au guide. Restent ouverts : la lecture par un vrai lecteur d'écran et le poids des scripts.
