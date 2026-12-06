# Sources des cas célèbres déjà publiés (lot 3 sur 5)

**Bilan de la contre-vérification (6 décembre 2026)** : 11 cas ; 6 VALIDÉ, 4 À CORRIGER, 1 REJETÉ.
- VALIDÉ : verite-illusoire, illusion-controle, apophenie, attribution (réserve : primaire non lue), halo (réserve :
  primaire lue seulement par extraits du moteur de recherche), conformisme (source affichée changée pour Asch 1955,
  Scientific American, seule lue).
- À CORRIGER : barnum (moyenne 4,26 ou 4,30 selon les sources, année 1948 non établie : texte arrondi, cas fragile),
  raisonnement-motive (accroissement de l'écart chez les plus numérates non retrouvé par Connor et al., 2020 : à
  signaler), faux-consensus (pancarte « publicitaire » non sûre), autorite (« 2 sur 18 », « Astroten », doses et
  « conditions plus réalistes » sans source sérieuse : retirés).
- REJETÉ : pensee-groupe (Challenger : doublon de l'explication VRAI_FAUX « challenger » et lien avec la pensée de groupe
  contesté par Vaughan, 1996).

Rédigé le 6 décembre 2026. Ces cas sont **en ligne** sur les fiches, mais leur source n'a jamais été enregistrée ni
contre-vérifiée (ils datent pour la plupart de la première version du site). Pour chacun, la source proposée vient de
mémoire : **rien n'est vérifié**.

À vérifier pour chaque cas :
1. **Les faits du texte** (dates, chiffres, noms, citations), sur la source primaire si possible, sinon sur deux
   sources secondaires sérieuses et concordantes (« vérifié via X, qui cite Y »).
2. **Le lien publié** : une source sérieuse rattache-t-elle elle-même ce cas à la notion de la fiche ? Sinon : REJETÉ.
3. **Doublon** : le cas ne doit pas répéter le champ `exemple` de sa fiche, ni un contenu d'atelier
   (`static/jeux-donnees.js` : VRAI_FAUX ; `static/experiences.js` : PROBLEMES).
4. **La source à afficher**, courte, en français et en anglais (comme les 24 cas déjà sourcés de `static/donnees.js`,
   champs `celebreSource` / `celebre2Source`) : auteurs, titre entre guillemets si utile, revue ou éditeur, année.

Verdicts : VALIDÉ (source à afficher prête), À CORRIGER (texte corrigé FR et EN, à coller tel quel, et source),
REJETÉ (le cas sera retiré de la fiche : mieux vaut pas de cas qu'un cas douteux).

---

## biais:verite-illusoire (celebre)

- FR : Fazio, Brashier, Payne et Marsh (2015) : la répétition rend plus crédible l'affirmation « Le sari est la jupe plissée portée par les Écossais », y compris chez des participants qui savent par ailleurs qu'il s'agit du kilt.
- EN : Fazio, Brashier, Payne and Marsh (2015): repetition makes the statement “A sari is the pleated skirt worn by Scots” more credible, even among participants who otherwise know that it is a kilt.
- Notion : Effet de vérité illusoire (Illusory truth effect)
- Exemple de la fiche (doublon interdit) : Des idées fausses largement répétées, comme « on n'utilise que 10 % de son cerveau », finissent par passer pour des faits établis.
- Source proposée (non vérifiée) : Fazio, L. K., Brashier, N. M., Payne, B. K. et Marsh, E. J. (2015), « Knowledge does not protect against illusory truth », Journal of Experimental Psychology: General 144(5), 993-1002.

Contre-vérification : VALIDÉ. Source primaire lue (PDF de l'article, lien du laboratoire de L. Fazio, Vanderbilt :
https://my.vanderbilt.edu/buildingknowledgelab/ → Google Drive) : « Reading a statement like “A sari is the name of the
short pleated skirt worn by Scots” increased participants’ later belief that it was true, even if they could correctly
answer the question “What is the name of the short pleated skirt worn by Scots?” » ; en-tête : JEP: General 2015,
Vol. 144, No. 5, 993–1002, doi:10.1037/xge0000098. Concordant : https://en.wikipedia.org/wiki/Illusory_truth_effect
(section Processing fluency). Lien publié : titre et objet même de l'article. Pas de doublon (ni VRAI_FAUX ni PROBLEMES).
Source à afficher : FR : Fazio, Brashier, Payne et Marsh, « Knowledge does not protect against illusory truth », Journal of Experimental Psychology: General, 2015 / EN : Fazio, Brashier, Payne and Marsh, “Knowledge does not protect against illusory truth”, Journal of Experimental Psychology: General, 2015

## biais:barnum (celebre)

- FR : En 1948, Bertram Forer remet à ses 39 étudiants un « profil personnalisé », en réalité identique pour tous et tiré d'un livre d'astrologie. La note moyenne de justesse qu'ils lui attribuent est de 4,26 sur 5.
- EN : In 1948, Bertram Forer gave his 39 students a “personalised profile” that was in fact identical for everyone and taken from an astrology book. The average accuracy rating they gave it was 4.26 out of 5.
- Notion : Effet Barnum (Barnum effect)
- Exemple de la fiche (doublon interdit) : Les horoscopes et certains tests de personnalité en ligne reposent sur ce type de formulations.
- Source proposée (non vérifiée) : Forer, B. R. (1949), « The fallacy of personal validation: a classroom demonstration of gullibility », Journal of Abnormal and Social Psychology 44(1), 118-123.

Contre-vérification : À CORRIGER. Source primaire inaccessible (copies raggeduniversity.co.uk : 403 ; archive de
l'université d'Arizona : hors ligne ; Scribd : deux premières pages seulement). Secondaires lues :
https://en.wikipedia.org/wiki/Barnum_effect (39 étudiants, vignette « assembled by Forer from a newsstand astrology
book », moyenne **4,30** sur une échelle de 0 à 5, cite Forer 1949) ; https://en.wikipedia.org/wiki/Bertram_Forer
(« The average evaluation was 4.26 ») ; Skeptic’s Dictionary, https://skepdic.com/forer.html via moteur (4,26, « astrology
column », 1948). Les sources divergent sur la moyenne (4,26 ou 4,30) et sur l'année (expérience datée de 1948 sans
appui primaire lu ; article de 1949) : on garde ce qui est concordant (39 étudiants, profil identique tiré en grande
partie d'un livre d'astrologie, note moyenne supérieure à 4 sur 5) et on date par la publication. Lien publié : l'effet
s'appelle aussi « effet Forer » (Wikipedia, Barnum effect). Pas de doublon. Cas fragile : aucune source savante lue.

```
FR : Forer (1949) remet à ses 39 étudiants un « profil personnalisé », en réalité identique pour tous et tiré en grande partie d'un livre d'astrologie. Ils lui donnent en moyenne une note de justesse supérieure à 4 sur 5.
EN : Forer (1949) gave his 39 students a “personalised profile” that was in fact identical for everyone and largely taken from an astrology book. On average they rated its accuracy above 4 out of 5.
```
Source à afficher : FR : Forer, « The fallacy of personal validation », Journal of Abnormal and Social Psychology, 1949 / EN : Forer, “The fallacy of personal validation”, Journal of Abnormal and Social Psychology, 1949

## biais:illusion-controle (celebre)

- FR : Dans l'expérience de Langer, des participants ayant choisi eux-mêmes leur billet de loterie demandent en moyenne 8,67 $ pour le revendre, contre 1,96 $ pour ceux à qui le billet avait été attribué. Klusowski, Small et Simmons (2021) contestent cette interprétation : l'effet apparaît rarement dans des expériences mieux contrôlées.
- EN : In Langer’s experiment, participants who had chosen their own lottery ticket asked on average $8.67 to sell it back, against $1.96 for those who had been assigned the ticket. Klusowski, Small and Simmons (2021) dispute this interpretation: the effect rarely appears in better-controlled experiments.
- Notion : Illusion de contrôle (Illusion of control)
- Exemple de la fiche (doublon interdit) : Aux dés, des joueurs lancent plus fort quand ils veulent un grand nombre et plus doucement pour un petit.
- Source proposée (non vérifiée) : Langer, E. J. (1975), « The illusion of control », Journal of Personality and Social Psychology 32(2), 311-328 ; Klusowski, J., Small, D. A. et Simmons, J. P. (2021), « Does choice cause an illusion of control? », Psychological Science 32(2).

Contre-vérification : VALIDÉ. Klusowski et al. lu en source primaire
(https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/36-Klusowski-Small-Simmons-2021.pdf, Psychological
Science 32(2), 159-172) : « Across 17 studies, we found no evidence that choice causes an illusion of control. Choice
rarely made people feel more likely to achieve preferable outcomes… » et « such patterns rarely occur in cleanly designed
experiments » ; l'article présente Langer (1975) comme l'origine de l'idée. Langer 1975 inaccessible (Scribd vide) :
chiffres vérifiés via Clark et Wohl, « Langer’s illusion of control and the cognitive model of disordered gambling »,
Addiction 117(4), 2022 (https://pmc.ncbi.nlm.nih.gov/articles/PMC9292938/ : « mean = $8.67 » contre « mean = $1.96 »),
et Tobias-Webb et al., Quarterly Journal of Experimental Psychology 70(8), 2017
(https://pmc.ncbi.nlm.nih.gov/articles/PMC5399809 : « mean selling prices: $8.67 vs. $1.96 »), qui citent Langer 1975.
Les deux secondaires ont L. Clark pour coauteur (indépendance partielle). Lien publié : titre de Langer. Pas de doublon
avec l'exemple (dés). Résultat discuté : déjà signalé dans le texte.
Source à afficher : FR : Langer, « The illusion of control », Journal of Personality and Social Psychology, 1975 ; Klusowski, Small et Simmons, Psychological Science, 2021 / EN : Langer, “The illusion of control”, Journal of Personality and Social Psychology, 1975; Klusowski, Small and Simmons, Psychological Science, 2021

## biais:apophenie (celebre)

- FR : Le « visage sur Mars », photographié par la sonde Viking 1 en 1976 dans la région de Cydonia. Les images à plus haute résolution de Mars Global Surveyor (1998, 2001) montrent une simple butte érodée.
- EN : The “face on Mars”, photographed by the Viking 1 probe in 1976 in the Cydonia region. Higher-resolution images from Mars Global Surveyor (1998, 2001) show a simple eroded mesa.
- Notion : Apophénie (Apophenia)
- Exemple de la fiche (doublon interdit) : Voir des visages dans les nuages, les prises électriques ou l'avant des voitures.
- Source proposée (non vérifiée) : NASA Science (2001), « Unmasking the Face on Mars » ; lien avec la paréidolie : à confirmer (NASA ou source savante).

Contre-vérification : VALIDÉ. Lus : Phil Plait, « The Face on Mars and Other Cases of Cosmic Pareidolia », Scientific
American, 28 juin 2024 (https://www.scientificamerican.com/article/the-face-on-mars-and-other-cases-of-cosmic-pareidolia/ :
Viking 1, 25 juillet 1976, région de Cydonia, « just a mesa », image MOC de 2001, croyants « had fallen prey to a
psychological phenomenon called pareidolia ») ; BBC Sky at Night Magazine
(https://www.skyatnightmagazine.com/space-science/face-on-mars : Viking 1 le 25 juillet 1976, Mars Global Surveyor le
5 avril 1998 et le 8 avril 2001, « an eroded rock », « an example of pareidolia ») ; légende NASA/JPL PIA01439
(https://www.jpl.nasa.gov/images/pia01439-mars-orbiter-camera-views-the-face-on-mars-best-view-from-viking/ : image MGS
de 1998, région de Cydonia). La page NASA « Unmasking the Face on Mars » (2001) n'a pas pu être ouverte (archive vide).
Lien publié : paréidolie, forme visuelle de l'apophénie, que la fiche couvre (son exemple porte sur les visages). Pas de
doublon (l'exemple vise les visages du quotidien, pas Mars).
Source à afficher : FR : NASA/JPL, images de Mars Global Surveyor, 1998 et 2001 ; Phil Plait, « The Face on Mars and Other Cases of Cosmic Pareidolia », Scientific American, 2024 / EN : NASA/JPL, Mars Global Surveyor images, 1998 and 2001; Phil Plait, “The Face on Mars and Other Cases of Cosmic Pareidolia”, Scientific American, 2024

## biais:raisonnement-motive (celebre)

- FR : Kahan, Peters, Dawson et Slovic (2017) : les participants les plus à l'aise avec les chiffres interprètent mieux un tableau de résultats sur une crème contre les irritations cutanées. Quand les mêmes chiffres portent sur l'interdiction du port d'armes, leurs réponses se polarisent selon leurs opinions politiques, et l'écart est le plus grand chez les plus compétents en calcul.
- EN : Kahan, Peters, Dawson and Slovic (2017): the participants most comfortable with numbers interpret a table of results on a skin-rash cream better. When the same figures concern a ban on carrying guns, their answers polarise according to their political views, and the gap is largest among the most numerate.
- Notion : Raisonnement motivé (Motivated reasoning)
- Exemple de la fiche (doublon interdit) : Un fumeur juge peu convaincantes les études sur les méfaits du tabac, mais trouve solide un article affirmant que la pollution est la vraie cause des cancers du poumon.
- Source proposée (non vérifiée) : Kahan, D. M., Peters, E., Dawson, E. C. et Slovic, P. (2017), « Motivated numeracy and enlightened self-government », Behavioural Public Policy 1(1), 54-86.

Contre-vérification : À CORRIGER. Résumé primaire lu (https://www.cambridge.org/core/journals/behavioural-public-policy/article/abs/motivated-numeracy-and-enlightened-selfgovernment/EC9F2410D5562EF10B7A5E2539063806
et https://scholarsbank.uoregon.edu/items/e034d504-ed17-4e0c-a713-ac3f85a8187a/full) : plus numérates meilleurs sur
« a new skin-rash treatment » ; réponses « politically polarized – and even less accurate » quand les données portent sur
« a gun control ban » ; « such polarization did not abate among subjects highest in numeracy; instead, it increased ».
BPP 1(1), 54-86, 2017. Les faits du texte sont justes, mais la partie la plus frappante est discutée : Connor, Sullivan,
Alfano et Tintarev, « Motivated numeracy and active reasoning in a Western European sample », Behavioural Public Policy,
en ligne 2020 (https://www.cambridge.org/core/product/5C462D05ED2D1FCAD2715F10287E6A0A/core-reader) : « We reproduce
the motivated numeracy effect, though we do not find evidence of increased polarization of high-numeracy participants. »
Il faut le signaler. Lien publié : titre (« motivated numeracy »). Pas de doublon.

```
FR : Kahan, Peters, Dawson et Slovic (2017) : les participants les plus à l'aise avec les chiffres interprètent mieux un tableau de résultats sur une crème contre les irritations cutanées. Quand les mêmes chiffres portent sur l'interdiction du port d'armes, leurs réponses se polarisent selon leurs opinions politiques, et l'écart est le plus grand chez les plus compétents en calcul. Une réplication européenne (Connor et al., 2020) retrouve l'effet, mais pas ce creusement de l'écart chez les plus compétents.
EN : Kahan, Peters, Dawson and Slovic (2017): the participants most comfortable with numbers interpret a table of results on a skin-rash cream better. When the same figures concern a ban on carrying guns, their answers polarise according to their political views, and the gap is largest among the most numerate. A European replication (Connor et al., 2020) finds the effect, but not this wider gap among the most numerate.
```
Source à afficher : FR : Kahan, Peters, Dawson et Slovic, « Motivated numeracy and enlightened self-government », Behavioural Public Policy, 2017 ; Connor, Sullivan, Alfano et Tintarev, Behavioural Public Policy, 2020 / EN : Kahan, Peters, Dawson and Slovic, “Motivated numeracy and enlightened self-government”, Behavioural Public Policy, 2017; Connor, Sullivan, Alfano and Tintarev, Behavioural Public Policy, 2020

## biais:attribution (celebre)

- FR : Ross, Amabile et Steinmetz (1977) : des participants tirés au sort jouent le rôle de questionneur, qui invente des questions difficiles, ou de candidat. Candidats et observateurs jugent ensuite le questionneur plus cultivé, sans tenir compte de l'avantage que lui donnait son rôle.
- EN : Ross, Amabile and Steinmetz (1977): participants chosen by lot play the role of questioner, who invents difficult questions, or of contestant. Contestants and observers then judge the questioner to be more knowledgeable, without taking into account the advantage his role gave him.
- Notion : Erreur fondamentale d'attribution (Fundamental attribution error)
- Exemple de la fiche (doublon interdit) : Un conducteur qui nous coupe la route est jugé « irresponsable », alors que, lorsque nous le faisons, c'est « parce que nous étions pressés ».
- Source proposée (non vérifiée) : Ross, L. D., Amabile, T. M. et Steinmetz, J. L. (1977), « Social roles, social control, and biases in social-perception processes », Journal of Personality and Social Psychology 35(7), 485-494.

Contre-vérification : VALIDÉ (avec réserve). Source primaire non lue (copie gwern.net : scan sans texte, téléchargement
interrompu). Vérifié via Terache et al., International Review of Social Psychology, 2020
(https://perso.uclouvain.be/vincent.yzerbyt/Terache%20et%20al.%20IRSP%202020.pdf : « the classical quiz paradigm used to
study the fundamental attribution error (Ross et al., 1977) », questionneurs qui composent les questions, rôles attribués
au hasard ; réplication : « questioners appeared more competent both for observers and answerers but not for
questioners »), et Gibbins et Walker, Journal of Social Psychology 136(5), 1996
(https://researchprofiles.canberra.edu.au/en/publications/social-roles-social-norms-and-self-presentation-in-the-quiz-effec/ :
le « quiz effect » est d'ordinaire expliqué comme une erreur fondamentale d'attribution), qui citent Ross et al. 1977.
Nuance : Gibbins et Walker proposent une explication normative (modestie) plutôt que cognitive ; l'effet lui-même est
répliqué (Terache et al.), donc le texte, factuel, reste juste. Pas de doublon.
Source à afficher : FR : Ross, Amabile et Steinmetz, Journal of Personality and Social Psychology, 1977 / EN : Ross, Amabile and Steinmetz, Journal of Personality and Social Psychology, 1977

## biais:halo (celebre)

- FR : Nisbett et Wilson (1977) : des étudiants regardent un enseignant à l'accent belge, filmé soit chaleureux, soit froid. Chaleureux, son apparence et son accent sont jugés attrayants ; froid, irritants. Les participants nient que son attitude ait influencé ces jugements.
- EN : Nisbett and Wilson (1977): students watch a teacher with a Belgian accent, filmed either warm or cold. When he is warm, his appearance and accent are judged appealing; when cold, irritating. Participants deny that his attitude influenced these judgements.
- Notion : Effet de halo (Halo effect)
- Exemple de la fiche (doublon interdit) : Un orateur charismatique est spontanément jugé plus compétent et plus honnête, sans élément pour en juger.
- Source proposée (non vérifiée) : Nisbett, R. E. et Wilson, T. D. (1977), « The halo effect: Evidence for unconscious alteration of judgments », Journal of Personality and Social Psychology 35(4), 250-256.

Contre-vérification : VALIDÉ (avec réserve). Le PDF primaire (dépôt de l'université du Michigan,
https://deepblue.lib.umich.edu/bitstream/handle/2027.42/92158/TheHaloEffect.pdf) ne s'ouvre pas directement (page
JavaScript), mais son texte est restitué mot pour mot par le moteur de recherche : « Ss who saw the warm instructor rated
his appearance, mannerisms, and accent as appealing, whereas those who saw the cold instructor rated these attributes as
irritating » ; « Ss were unaware of this influence… Ss who saw the cold instructor actually believed that the direction
of influence was opposite to the true direction » ; instructeur « a native French-speaking Belgian who spoke English with
a fairly pronounced accent » ; 118 étudiants ; JPSP 35, 250-256. Concordant : Skeptic’s Dictionary (haloeffect, via
moteur, « strong Belgian accent »). Lien publié : titre de l'article. Pas de doublon.
Source à afficher : FR : Nisbett et Wilson, « The halo effect: Evidence for unconscious alteration of judgments », Journal of Personality and Social Psychology, 1977 / EN : Nisbett and Wilson, “The halo effect: Evidence for unconscious alteration of judgments”, Journal of Personality and Social Psychology, 1977

## biais:faux-consensus (celebre)

- FR : Ross, Greene et House (1977) demandent à des étudiants de se promener sur le campus avec une pancarte publicitaire. Ceux qui acceptent estiment qu'une majorité d'étudiants accepterait aussi ; ceux qui refusent, qu'une majorité refuserait.
- EN : Ross, Greene and House (1977) ask students to walk around campus wearing an advertising sandwich board. Those who agree estimate that a majority of students would agree too; those who refuse, that a majority would refuse.
- Notion : Effet de faux consensus (False consensus effect)
- Exemple de la fiche (doublon interdit) : Un lecteur assidu d'un journal pense que la majorité de la population partage la ligne éditoriale de ce journal.
- Source proposée (non vérifiée) : Ross, L., Greene, D. et House, P. (1977), « The "false consensus effect" », Journal of Experimental Social Psychology 13(3), 279-301.

Contre-vérification : À CORRIGER (détail). Source primaire inaccessible (copie is.muni.cz vide). Vérifié via Brett
Pelham, blog Character & Context de la Society for Personality and Social Psychology, 25 octobre 2019
(https://spsp.org/news-center/blog/pelham-false-consensus : pancarte-sandwich « Repent », trente minutes sur le campus ;
ceux qui acceptent pensent qu'« a clear majority » accepterait, ceux qui refusent qu'« a clear majority » refuserait), et
Conor Feehly, Discover Magazine, 13 avril 2021
(https://www.discovermagazine.com/can-we-all-agree-that-the-false-consensus-effect-is-fascinating-and-weird-42416 :
pancarte « Eat at Joe’s », 62 % contre 33 %), qui citent Ross et al. 1977. Le libellé de la pancarte diverge selon les
sources (« Repent » ou « Eat at Joe’s ») : « publicitaire » n'est donc pas sûr ; on le retire. Lien publié : l'article
nomme l'effet. Pas de doublon.

```
FR : Ross, Greene et House (1977) demandent à des étudiants de se promener une demi-heure sur le campus avec une grande pancarte-sandwich. Ceux qui acceptent estiment qu'une majorité d'étudiants accepterait aussi ; ceux qui refusent, qu'une majorité refuserait.
EN : Ross, Greene and House (1977) ask students to walk around campus for half an hour wearing a large sandwich board. Those who agree estimate that a majority of students would agree too; those who refuse, that a majority would refuse.
```
Source à afficher : FR : Ross, Greene et House, « The false consensus effect », Journal of Experimental Social Psychology, 1977 / EN : Ross, Greene and House, “The false consensus effect”, Journal of Experimental Social Psychology, 1977

## biais:conformisme (celebre)

- FR : Dans les expériences d'Asch, un participant doit dire laquelle de trois lignes a la même longueur qu'une ligne de référence, après plusieurs complices qui donnent tous la même réponse fausse. Environ trois quarts des participants se conforment au moins une fois à cette réponse manifestement fausse. La conformité chute nettement dès qu'un seul autre participant donne la bonne réponse.
- EN : In Asch’s experiments, a participant has to say which of three lines is the same length as a reference line, after several confederates who all give the same wrong answer. About three quarters of participants go along with this obviously wrong answer at least once. Conformity drops sharply as soon as one other participant gives the right answer.
- Notion : Conformisme (Conformity)
- Exemple de la fiche (doublon interdit) : Pendant un examen oral collectif, un étudiant change sa réponse après avoir entendu les trois candidats précédents en donner une autre, alors qu'il était sûr de lui.
- Source proposée (non vérifiée) : Asch, S. E. (1956), « Studies of independence and conformity », Psychological Monographs 70(9).

Contre-vérification : VALIDÉ (source à changer). La monographie de 1956 n'est disponible qu'en scan non lisible (seul
le résumé APA lu : 123 sujets, comparaison d'une ligne étalon avec trois lignes). Lu en source primaire : Asch,
« Opinions and Social Pressure », Scientific American, novembre 1955 (texte intégral,
https://archive.org/details/solomon-asch_confirmaty, fichier solomon_original_djvu.txt) : « about one quarter of the
subjects were completely independent and never agreed with the erroneous judgments of the majority » ; « Seventy-five per
cent of experimental subjects agree with the majority in varying degrees » ; avec un partenaire véridique, la pression
« was reduced to one fourth: that is, subjects answered incorrectly only one fourth as often ». Concordant :
https://en.wikipedia.org/wiki/Asch_conformity_experiments (« 74% of participants gave at least one incorrect answer »).
Lien publié : expérience fondatrice du conformisme. Pas de doublon. Le texte n'a pas à changer ; seule la source
affichée passe à l'article de 1955, réellement lu.
Source à afficher : FR : Asch, « Opinions and Social Pressure », Scientific American, 1955 / EN : Asch, “Opinions and Social Pressure”, Scientific American, 1955

## biais:pensee-groupe (celebre)

- FR : Challenger (1986). La veille du lancement, les ingénieurs de Morton Thiokol, dont Roger Boisjoly, recommandent de ne pas lancer par grand froid, à cause des joints toriques. Sous la pression de la NASA, la direction de l'entreprise revient sur cet avis. La navette se désintègre 73 secondes après le décollage.
- EN : Challenger (1986). The day before the launch, engineers at Morton Thiokol, including Roger Boisjoly, recommend not launching in the cold, because of the O-rings. Under pressure from NASA, the company’s management reverses that advice. The shuttle breaks apart 73 seconds after liftoff.
- Notion : Pensée de groupe (Groupthink)
- Exemple de la fiche (doublon interdit) : Un comité de direction valide un projet risqué à l'unanimité, alors que plusieurs membres avaient des réserves qu'ils n'ont pas exprimées.
- Source proposée (non vérifiée) : Rapport de la commission Rogers (1986) ; lien avec la pensée de groupe : Esser, J. K. et Lindoerfer, J. S. (1989), « Groupthink and the space shuttle Challenger accident », Journal of Behavioral Decision Making 2(3). Attention : l'affirmation VF « challenger » (static/jeux-donnees.js) porte sur le même événement ; vérifier le doublon.

Contre-vérification : REJETÉ (doublon et lien contesté). Les faits sont exacts, lus dans le rapport Rogers : chapitre V
(https://www.nasa.gov/history/rogersrep/v1ch5.htm : Boisjoly, « we should not fly outside of our data base, which was
53 degrees » ; réaction de Hardy et Mulloy ; caucus de Thiokol où Mason demande à Lund de « take off his engineering hat
and put on his management hat » ; Thiokol « reversed its position… to accommodate a major customer ») et chapitre III
(https://www.nasa.gov/history/rogersrep/v1ch3.htm : « Structural breakup of the vehicle began at approximately 73
seconds »). Mais : 1) doublon : l'explication de l'affirmation VRAI_FAUX « challenger » (static/jeux-donnees.js) dit
déjà « La veille du lancement, les ingénieurs recommandent de le reporter à cause du froid ; leur direction finit par
l'autoriser », soit le cœur du cas ; 2) le lien avec la pensée de groupe est publié (Esser et Lindoerfer, Journal of
Behavioral Decision Making, 1989, doi:10.1002/bdm.3960020304 ; résumé non ouvert, seulement vu via moteur de recherche)
mais contesté : Diane Vaughan, The Challenger Launch Decision (University of Chicago Press, 1996), l'explique par la
« normalisation de la déviance » (https://www.press.uchicago.edu/ucp/books/book/chicago/C/bo22781921.html ;
https://magazine.columbia.edu/article/challenger-disaster-normalization-deviance). Cas à retirer de la fiche.

## biais:autorite (celebre)

- FR : Hofling et al. (1966) : un faux médecin ordonne par téléphone à des infirmières de nuit d'administrer 20 mg d'un médicament fictif, l'« Astroten », dont l'étiquette indique une dose maximale de 10 mg. 21 infirmières sur 22 s'apprêtent à le faire avant d'être arrêtées. Une réplication dans des conditions plus réalistes (Rank et Jacobson, 1977) n'en compte que 2 sur 18.
- EN : Hofling et al. (1966): a fake doctor orders night-shift nurses by phone to give 20 mg of a fictitious drug, “Astroten”, whose label states a maximum dose of 10 mg. 21 nurses out of 22 prepare to do so before being stopped. A replication under more realistic conditions (Rank and Jacobson, 1977) finds only 2 out of 18.
- Notion : Soumission à l'autorité (Obedience to authority)
- Exemple de la fiche (doublon interdit) : Un employé applique une consigne manifestement abusive parce qu'elle vient de la hiérarchie.
- Source proposée (non vérifiée) : Hofling, C. K. et al. (1966), « An experimental study in nurse-physician relationships », Journal of Nervous and Mental Disease 143(2), 171-180.

Contre-vérification : À CORRIGER. Source primaire inaccessible (ni texte ni résumé en ligne). Lus : AHRQ PSNet,
https://psnet.ahrq.gov/issue/experimental-study-nurse-physician-relationships (institution fédérale américaine :
infirmières appelées par un médecin inconnu, « an excessive dose of an unfamiliar medication », « all but one of the
nurses agreed to the order with minimal hesitation » ; J Nerv Ment Dis 1966;143(2):171-80) ;
https://en.wikipedia.org/wiki/Hofling_hospital_experiment (20 mg d'« Astroten », étiquette « 10 mg was the maximum daily
dose », 21 sur 22, cite Hofling 1966). Rank et Jacobson : seul le titre est vérifié (Europe PMC : « Hospital nurses'
compliance with medication overdose orders: a failure to replicate », Journal of Health and Social Behavior, 1977,
188-193) ; le chiffre « 2 sur 18 » ne vient que de Wikipedia (qui cite un magazine étudiant), de Simply Psychology et
d'une fiche de révision : insuffisant, on le retire, ainsi que le détail du protocole, que seul le titre (« a failure to replicate ») confirme ; de même pour « conditions plus réalistes », non sourcé (Wikipedia
dit : médicament connu, vrai nom de médecin, infirmières libres de se consulter). Le nom « Astroten » et les doses
reposent sur Wikipedia seul : on les retire aussi. Lien publié : Wikipedia et PSNet présentent l'étude comme une étude
d'obéissance à l'autorité médicale. Pas de doublon.

```
FR : Hofling et al. (1966) : un médecin inconnu ordonne par téléphone à des infirmières de nuit d'administrer une dose excessive d'un médicament qu'elles ne connaissent pas. Toutes sauf une s'apprêtent à le faire avant d'être arrêtées. Une tentative de réplication (Rank et Jacobson, 1977) ne retrouve pas ce résultat.
EN : Hofling et al. (1966): an unknown doctor orders night-shift nurses by phone to give an excessive dose of a drug they do not know. All but one prepare to do so before being stopped. A replication attempt (Rank and Jacobson, 1977) fails to reproduce this result.
```
Source à afficher : FR : Hofling et al., « An experimental study in nurse-physician relationships », Journal of Nervous and Mental Disease, 1966 ; Rank et Jacobson, Journal of Health and Social Behavior, 1977 / EN : Hofling et al., “An experimental study in nurse-physician relationships”, Journal of Nervous and Mental Disease, 1966; Rank and Jacobson, Journal of Health and Social Behavior, 1977
