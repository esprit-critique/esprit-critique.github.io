# Propositions : situations saines, lot 4 (quiz)

**Bilan de la contre-vérification (11 décembre 2026)** : 20 éléments examinés ; 8 validés, 12 à corriger, 0 rejetés. Chaque situation a été relue contre la fiche proche de `static/donnees.js` (définition, forme, distinction) et contre sa version anglaise (`static/en/fiches.js`) ; les 20 identifiants « proche » existent, aucune de ces fiches n'a encore de situation saine, aucune ne recoupe le lot 3, et chaque « fautive » reprend mot pour mot le `cas` ou le `cas2` de sa fiche (vérifié par script). Les 20 situations sont saines ; les corrections portent surtout sur des écarts inutiles avec la fautive, et sur trois points de fond : `autocomplaisance-examens` (la situation inversait l'asymétrie au lieu de la supprimer, en contradiction avec son explication), `endogroupe-exposes` (nom anglais « In-group favouritism » au lieu de « Ingroup bias », et faute de construction « les aurait fait donner »), `malediction-savoir-notice` (pronom ambigu, anglais peu idiomatique). Aucun chiffre ni aucune personne réels ; guillemets et apostrophes anglais conformes. Aucun élément écarté, donc pas de section « Écartés ».

Décision du 11 décembre 2026 : une situation saine pour chacune des 40 fiches qui n'en ont pas, en deux lots. Lot 4 :
les 20 dernières (8 biais, 12 sophismes). Même principe qu'aux lots 2 et 3 : chaque situation reprend le décor d'une
situation fautive de sa fiche (`cas` ou `cas2`, citée en « fautive ») et change un seul point ; courtes. Situations
inventées : aucun chiffre réel, aucune personne réelle. À contre-vérifier (raisonnement, et non sources) avant
intégration.

# Biais

## faux-consensus-election
- type : biais
- proche : biais:faux-consensus
- fautive : Au lendemain d'une élection, Valérie est stupéfaite : « Je ne connais personne qui a voté pour lui. Comment a-t-il pu gagner ? »
- cas FR : Au lendemain d'une élection, Valérie ne connaît personne qui a voté pour le vainqueur. Elle en conclut que son entourage ne ressemble pas à l'ensemble des électeurs.
- explication FR : Valérie ne prend pas ses proches pour un échantillon de tout le pays : elle tire de l'écart une leçon sur son entourage. Le faux consensus l'aurait conduite à croire que la plupart des électeurs pensaient comme elle.
- cas EN : The day after an election, Valérie knows nobody who voted for the winner. She concludes that the people around her are not like the electorate as a whole.
- explication EN : Valérie does not take her circle for a sample of the whole country: she draws a lesson about her circle from the gap. The false consensus effect would have led her to believe that most voters thought as she does.

Contre-vérification : VALIDÉ. Valérie tire de l'écart une leçon sur la représentativité de son entourage, ce qui est la parade même de la fiche (« Se demander si son entourage est représentatif ») ; aucune autre notion. Même décor que le `cas`, une seule différence (la conclusion tirée). Explication juste, traduction fidèle, nom anglais conforme (« False consensus effect »). Aucun parti pris politique (« le vainqueur », sans camp).

## pensee-groupe-lancement
- type : biais
- proche : biais:pensee-groupe
- fautive : Avant le lancement d'un produit, des ingénieurs signalent un défaut de sécurité. La direction, sûre du projet et pressée par le calendrier, écarte l'alerte. Les ingénieurs n'insistent pas pour ne pas paraître déloyaux.
- cas FR : Avant le lancement d'un produit, des ingénieurs signalent un défaut de sécurité. La direction reporte le lancement et recueille les objections de chacun, de façon anonyme.
- explication FR : La direction examine l'alerte au lieu de l'écarter, et permet à chacun d'exprimer un doute sans paraître déloyal. La pensée de groupe aurait fait passer le consensus et le calendrier avant l'examen du défaut.
- cas EN : Before a product launch, engineers report a safety flaw. Management postpones the launch and collects everyone’s objections anonymously.
- explication EN : Management examines the warning instead of dismissing it, and lets everyone voice a doubt without seeming disloyal. Groupthink would have put consensus and the schedule before examining the flaw.

Contre-vérification : À CORRIGER (mineur). Situation saine : la direction suspend la décision et recueille les objections sans exposer leurs auteurs, ce qui répond aux deux ressorts de la fautive (alerte écartée, peur de paraître déloyal). Explication juste. En anglais, le `cas` de la fiche dit « engineers point out a safety flaw » ; la saine dit « report », seconde différence inutile.
```
cas EN : Before a product launch, engineers point out a safety flaw. Management postpones the launch and collects everyone’s objections anonymously.
```

## malediction-savoir-notice
- type : biais
- proche : biais:malediction-savoir
- fautive : Les ingénieurs qui ont conçu une machine à café rédigent une notice pleine de termes techniques et d'abréviations. Ils la jugent parfaitement claire, mais les clients appellent massivement le service après-vente.
- cas FR : Les ingénieurs d'une machine à café font lire leur notice à des clients qui ne connaissent pas l'appareil, et réécrivent chaque passage où ils bloquent.
- explication FR : Les ingénieurs ne se fient pas à leur propre impression de clarté : ils testent la notice auprès de ceux qui ignorent ce qu'eux savent. La malédiction du savoir leur aurait fait juger claire une notice qu'eux seuls comprennent.
- cas EN : The engineers behind a coffee machine have customers who do not know the appliance read their manual, and rewrite every passage where they get stuck.
- explication EN : The engineers do not trust their own sense of clarity: they test the manual on people who do not know what they know. The curse of knowledge would have had them judge clear a manual only they understand.

Contre-vérification : À CORRIGER. Situation saine : le test auprès de lecteurs novices est la parade à la malédiction du savoir. Trois défauts de forme. (1) « Les ingénieurs d'une machine à café » s'écarte sans raison du « Les ingénieurs qui ont conçu une machine à café » de la fautive. (2) « où ils bloquent » est ambigu (les ingénieurs ou les clients ?) ; même ambiguïté en anglais (« where they get stuck »). (3) L'anglais « have customers who do not know the appliance read their manual » est lourd, et « judge clear a manual only they understand » n'est pas idiomatique.
```
cas FR : Les ingénieurs qui ont conçu une machine à café font lire leur notice à des clients qui ne connaissent pas l'appareil, et réécrivent chaque passage où ces lecteurs bloquent.
cas EN : The engineers who designed a coffee machine have their manual read by customers unfamiliar with the appliance, and rewrite every passage where those readers get stuck.
explication EN : The engineers do not trust their own sense of clarity: they test the manual on people who do not know what they know. The curse of knowledge would have led them to think a manual clear when only they understand it.
```

## endogroupe-exposes
- type : biais
- proche : biais:endogroupe
- fautive : Des élèves répartis au hasard entre une équipe « bleue » et une équipe « verte » pour une journée attribuent ensuite plus de points aux membres de leur couleur, sans même les connaître.
- cas FR : Des élèves répartis au hasard entre une équipe « bleue » et une équipe « verte » notent des exposés sans savoir de quelle équipe est chaque auteur.
- explication FR : En notant sans connaître l'équipe de l'auteur, les élèves ne peuvent favoriser la leur : seule la qualité de l'exposé compte. Le favoritisme envers son groupe les aurait fait donner plus de points à leur couleur.
- cas EN : Pupils randomly split into a “blue” team and a “green” team mark presentations without knowing which team each author belongs to.
- explication EN : By marking without knowing the author’s team, the pupils cannot favour their own: only the quality of the presentation counts. In-group favouritism would have had them give more points to their own colour.

Contre-vérification : À CORRIGER. Situation saine au sens où la notation à l'aveugle empêche le favoritisme (comme la Claire du lot 2, elle montre la parade plutôt qu'une absence de biais ; l'explication le dit honnêtement : « ne peuvent favoriser la leur »). Trois corrections. (1) Le nom anglais de la notion sur le site est « Ingroup bias » (`static/en/fiches.js`), et non « In-group favouritism ». (2) En français, « les aurait fait donner plus de points » est fautif : avec un infinitif suivi de son propre complément d'objet, il faut « leur aurait fait donner » ; et « à leur couleur » doit reprendre « aux membres de leur couleur » de la fautive. (3) La saine retire « pour une journée » et « ensuite », et l'anglais dit « split into » au lieu du « split between » du `cas` anglais : écarts inutiles avec la fautive.
```
cas FR : Des élèves répartis au hasard entre une équipe « bleue » et une équipe « verte » pour une journée notent ensuite des exposés sans savoir de quelle équipe est chaque auteur.
explication FR : En notant sans connaître l'équipe de l'auteur, les élèves ne peuvent favoriser la leur : seule la qualité de l'exposé compte. Le favoritisme envers son groupe leur aurait fait donner plus de points aux membres de leur couleur.
cas EN : Pupils randomly split between a “blue” team and a “green” team for a day then mark presentations without knowing which team each author belongs to.
explication EN : By marking without knowing the author’s team, the pupils cannot favour their own: only the quality of the presentation counts. Ingroup bias would have had them give more points to members of their own colour.
```

## dunning-kruger-epidemie
- type : biais
- proche : biais:dunning-kruger
- fautive : Après avoir lu quelques articles, Antoine affirme mieux comprendre la gestion d'une épidémie que les épidémiologistes. Il juge leurs modèles « inutilement compliqués ».
- cas FR : Après avoir lu quelques articles sur les épidémies, Antoine dit en savoir assez pour suivre les débats, mais pas pour juger les modèles des épidémiologistes.
- explication FR : Antoine mesure les limites de ce qu'il a appris : quelques articles ne valent pas des années de métier. L'effet Dunning-Kruger l'aurait conduit à se croire plus compétent que les spécialistes.
- cas EN : After reading a few articles on epidemics, Antoine says he knows enough to follow the debates, but not to judge the epidemiologists’ models.
- explication EN : Antoine gauges the limits of what he has learned: a few articles are no match for years of practice. The Dunning-Kruger effect would have led him to think himself more competent than the specialists.

Contre-vérification : VALIDÉ. Antoine borne lui-même sa compétence (suivre les débats, et non juger les modèles) : c'est l'inverse d'une surestimation de soi, et aucune autre notion n'apparaît. Même décor que le `cas` (« sur les épidémies » ne fait que préciser le sujet des articles). Explication juste, traduction fidèle, nom anglais conforme.

## autocomplaisance-examens
- type : biais
- proche : biais:autocomplaisance
- fautive : Après un examen réussi, Hugo explique qu'il avait bien travaillé. Après un examen raté, il explique que le sujet était mal conçu et que le correcteur était trop sévère.
- cas FR : Après un examen raté, Hugo reconnaît qu'il avait peu révisé ; après un examen réussi, que le sujet portait sur ce qu'il connaissait le mieux.
- explication FR : Hugo cherche les causes de la même façon dans la réussite et dans l'échec : il y voit tantôt son travail, tantôt les circonstances. Le biais d'autocomplaisance lui aurait fait garder les réussites pour lui et mettre les échecs sur le compte des autres.
- cas EN : After failing an exam, Hugo admits he had revised little; after passing one, that the paper covered what he knew best.
- explication EN : Hugo looks for causes in the same way for success and failure: he sees sometimes his work, sometimes the circumstances. Self-serving bias would have had him keep the successes for himself and blame the failures on others.

Contre-vérification : À CORRIGER. Le raisonnement proposé ne répond pas à son explication : Hugo attribue l'échec à lui-même et la réussite aux circonstances, soit l'asymétrie inverse de celle de la fautive, et non une recherche des causes « de la même façon dans la réussite et dans l'échec ». Un joueur peut y voir un autre travers (l'autodénigrement), et la situation change deux choses à la fois par rapport à la fautive (les deux attributions et l'ordre des examens). Correction : garder la première phrase de la fautive (réussite attribuée au travail, plausible) et changer seulement l'explication de l'échec, qui devient elle aussi une cause personnelle ; la symétrie devient visible.
```
cas FR : Après un examen réussi, Hugo explique qu'il avait bien travaillé. Après un examen raté, il reconnaît qu'il avait peu révisé.
explication FR : Hugo explique la réussite et l'échec de la même façon, par son propre travail : il ne garde pas le mérite pour lui en rejetant la faute sur d'autres. Le biais d'autocomplaisance lui aurait fait attribuer l'échec au sujet ou au correcteur.
cas EN : After passing an exam, Hugo explains that he had worked hard. After failing an exam, he admits that he had revised little.
explication EN : Hugo explains success and failure the same way, by his own work: he does not keep the credit while putting the blame on others. Self-serving bias would have had him blame the failure on the paper or the marker.
```

## angle-mort-jure
- type : biais
- proche : biais:angle-mort
- fautive : Un juré, sûr de son impartialité, affirme que le passé de l'accusé, longuement évoqué par la presse, influence sans doute les autres jurés, mais n'a « aucune influence » sur son propre jugement.
- cas FR : Un juré sait que la presse a longuement évoqué le passé de l'accusé. Il se dit que cela peut l'influencer lui aussi, et s'en tient aux pièces du dossier.
- explication FR : Le juré se croit exposé à l'influence comme les autres, et s'en protège en s'appuyant sur le dossier. L'angle mort des biais l'aurait fait voir l'influence chez les autres jurés seulement.
- cas EN : A juror knows the press has dwelt at length on the defendant’s past. He tells himself it may influence him too, and sticks to the evidence in the case file.
- explication EN : The juror thinks himself as open to influence as the others, and guards against it by relying on the case file. The bias blind spot would have had him see the influence only in the other jurors.

Contre-vérification : À CORRIGER (mineur). Situation saine : le juré s'inclut parmi ceux que la presse peut influencer et s'en protège ; explication juste, nom anglais conforme (« Bias blind spot »). En anglais, le `cas` de la fiche dit « widely covered by the press » ; la saine dit « the press has dwelt at length on », seconde différence inutile.
```
cas EN : A juror knows that the defendant’s past has been widely covered by the press. He tells himself it may influence him too, and sticks to the evidence in the case file.
```

## surprecision-projet
- type : biais
- proche : biais:surprecision
- fautive : Un chef de projet se dit sûr à 90 % que le coût final sera compris entre 98 000 et 102 000 €. Le projet coûte finalement 140 000 €.
- cas FR : Sûr à 90 %, un chef de projet situe le coût final entre 90 000 et 150 000 € : ses projets passés ont souvent dépassé leur budget.
- explication FR : Sa fourchette est assez large pour tenir compte de ce qui lui a échappé par le passé, comme l'exige une certitude de 90 %. L'excès de précision lui aurait fait donner une marge bien trop étroite.
- cas EN : 90% sure, a project manager puts the final cost between €90,000 and €150,000: his past projects have often gone over budget.
- explication EN : His range is wide enough to allow for what escaped him in the past, as 90% certainty requires. Overprecision would have had him give far too narrow a margin.

Contre-vérification : À CORRIGER (mineur). Situation saine : une fourchette large, justifiée par les dépassements passés, convient à une certitude de 90 % ; explication juste, chiffres inventés et cohérents. Mais la tournure s'écarte de la fautive (`cas2`) sans raison (« Sûr à 90 %, un chef de projet situe… » au lieu de « Un chef de projet se dit sûr à 90 % que… »), et l'anglais « 90% sure, a project manager puts… » est maladroit. Reprendre la tournure de la fautive, en ne changeant que la fourchette et sa justification.
```
cas FR : Un chef de projet se dit sûr à 90 % que le coût final sera compris entre 90 000 et 150 000 € : ses projets passés ont souvent dépassé leur budget.
cas EN : A project manager says he is 90% sure that the final cost will be between €90,000 and €150,000: his past projects have often gone over budget.
```

# Sophismes

## association-eclairage
- type : sophisme
- proche : sophismes:association
- fautive : Lors d'une réunion municipale, un élu rejette une proposition de réduction de l'éclairage public : « C'est exactement ce que réclame ce mouvement extrémiste. Vous voulez vraiment être dans leur camp ? »
- cas FR : En réunion municipale, une élue note qu'un mouvement extrémiste réclame aussi la réduction de l'éclairage public, puis juge la mesure sur son coût et sur la sécurité.
- explication FR : Elle mentionne qui d'autre défend la mesure, mais la juge sur ses effets. Le déshonneur par association l'aurait conduite à la rejeter parce qu'un groupe détestable la soutient.
- cas EN : At a council meeting, a councillor notes that an extremist movement also wants street lighting reduced, then judges the measure on its cost and on safety.
- explication EN : She mentions who else supports the measure, but judges it on its effects. Guilt by association would have led her to reject it because a detestable group supports it.

Contre-vérification : À CORRIGER. Situation saine : l'élue mentionne le soutien d'un mouvement extrémiste mais juge la mesure sur le fond. Trois écarts avec la fautive. (1) « une élue » et « En réunion » au lieu de « un élu » et « Lors d'une réunion » : différences inutiles (le genre change aussi tout l'anglais). (2) En anglais, le `cas` de la fiche dit « At a town council meeting » et « cut public lighting » ; la saine dit « council meeting » et « street lighting ». (3) L'explication anglaise écrit « detestable group » alors que la définition anglaise de la fiche dit « considered despicable » ; et, en français, « un groupe détestable » affirme ce que la fiche présente comme un jugement (« jugé détestable »).
```
cas FR : Lors d'une réunion municipale, un élu note qu'un mouvement extrémiste réclame aussi la réduction de l'éclairage public, puis juge la mesure sur son coût et sur la sécurité.
explication FR : Il mentionne qui d'autre défend la mesure, mais la juge sur ses effets. Le déshonneur par association l'aurait conduit à la rejeter parce qu'un groupe jugé détestable la soutient.
cas EN : At a town council meeting, a councillor notes that an extremist movement is also demanding cuts to public lighting, then judges the measure on its cost and on safety.
explication EN : He mentions who else supports the measure, but judges it on its effects. Guilt by association would have led him to reject it because a group considered despicable supports it.
```

## ad-baculum-reunion
- type : sophisme
- proche : sophismes:ad-baculum
- fautive : En réunion, un directeur clôt la discussion sur un projet contesté : « Ceux qui pensent que ce projet est une erreur peuvent aussi réfléchir à leur avenir dans l'entreprise. »
- cas FR : En réunion, un directeur clôt la discussion sur un projet contesté : « Ceux qui pensent que c'est une erreur peuvent proposer mieux d'ici vendredi. »
- explication FR : Le directeur invite à des contre-propositions au lieu de menacer ceux qui doutent. L'appel à la force aurait fait taire l'objection par une menace sur leur avenir.
- cas EN : In a meeting, a director closes the discussion on a disputed project: “Those who think it’s a mistake can propose something better by Friday.”
- explication EN : The director invites counter-proposals instead of threatening those who have doubts. An appeal to force would have silenced the objection with a threat to their future.

Contre-vérification : À CORRIGER (mineur). Situation saine : l'invitation à contre-proposer remplace la menace ; explication juste, nom anglais conforme (« Appeal to force »). Deux écarts inutiles avec la fautive : « que c'est une erreur » au lieu de « que ce projet est une erreur » (FR et EN), et « disputed project » au lieu du « contested project » du `cas` anglais.
```
cas FR : En réunion, un directeur clôt la discussion sur un projet contesté : « Ceux qui pensent que ce projet est une erreur peuvent proposer mieux d'ici vendredi. »
cas EN : In a meeting, a director closes the discussion on a contested project: “Those who think this project is a mistake can propose something better by Friday.”
```

## question-piege-pertes
- type : sophisme
- proche : sophismes:question-piege
- fautive : Lors d'une conférence de presse, un journaliste demande à un dirigeant : « Combien de temps allez-vous encore cacher les pertes de votre entreprise aux actionnaires ? »
- cas FR : Lors d'une conférence de presse, un journaliste demande à un dirigeant : « Votre entreprise a-t-elle eu des pertes cette année ? Si oui, les actionnaires le savent-ils ? »
- explication FR : La question sépare ce qui est à établir (les pertes, l'information des actionnaires) au lieu de le présupposer. La question piège aurait tenu pour acquis que le dirigeant cache des pertes.
- cas EN : At a press conference, a journalist asks an executive: “Did your company make losses this year? If so, do the shareholders know?”
- explication EN : The question separates what needs establishing (the losses, whether shareholders were told) instead of presupposing it. A loaded question would have taken it for granted that the executive is hiding losses.

Contre-vérification : VALIDÉ. Les deux questions séparent ce qui est à établir (y a-t-il eu des pertes ? les actionnaires le savent-ils ?) ; la seconde est conditionnelle (« Si oui ») et ne présuppose rien. Même décor que le `cas`, explication juste, nom anglais conforme (« Loaded question »). Suggestion facultative pour l'anglais : « Did your company make a loss this year? » est plus idiomatique que « make losses ».

## brandolini-debat
- type : sophisme
- proche : sophismes:brandolini
- fautive : Lors d'un débat public, un invité cite en rafale une vingtaine d'« études » et d'anecdotes. Son contradicteur en réfute trois ; l'invité conclut : « Et les dix-sept autres ? Vous n'avez rien à répondre. »
- cas FR : Lors d'un débat public, un invité défend sa thèse avec deux études, qu'il présente en détail ; son contradicteur a le temps de les discuter une à une.
- explication FR : Peu d'arguments, présentés en détail : l'adversaire peut les examiner, et le débat porte sur leur valeur. Le mitraillage d'arguments aurait noyé le contradicteur sous plus de points qu'il n'en pouvait réfuter.
- cas EN : In a public debate, a guest defends his thesis with two studies, which he presents in detail; his opponent has time to discuss them one by one.
- explication EN : Few arguments, set out in detail: the opponent can examine them, and the debate is about their worth. A Gish gallop would have swamped the opponent with more points than he could rebut.

Contre-vérification : VALIDÉ. Deux études présentées en détail, discutées une à une : ni submersion, ni conclusion tirée des points non réfutés. Même décor que le `cas`, explication juste, nom anglais conforme (« Gish gallop »).

## juste-milieu-voiture
- type : sophisme
- proche : sophismes:juste-milieu
- fautive : Le vendeur estime sa voiture à 10 000 €, l'expert indépendant à 4 000 €. L'acheteur en conclut que sa vraie valeur est sans doute d'environ 7 000 €.
- cas FR : Le vendeur estime sa voiture à 10 000 €, l'expert indépendant à 4 000 €. L'acheteur consulte les annonces de modèles semblables : autour de 4 500 €.
- explication FR : L'acheteur cherche la valeur dans des prix observés, et non à mi-chemin entre deux estimations, dont l'une vient d'une partie intéressée. Le sophisme du juste milieu l'aurait fait conclure à 7 000 €.
- cas EN : The seller values his car at €10,000, the independent expert at €4,000. The buyer checks listings for similar models: around €4,500.
- explication EN : The buyer looks for the value in observed prices, not halfway between two estimates, one of which comes from an interested party. The middle-ground fallacy would have had him settle on €7,000.

Contre-vérification : À CORRIGER (mineur). Situation saine : la valeur est cherchée dans des prix observés, et non à mi-chemin entre deux estimations ; l'explication relève à juste titre que le vendeur est une partie intéressée. Seule correction : le nom anglais de la notion s'écrit sans trait d'union sur le site (« Middle ground fallacy »). Remarque, sans correction exigée : les prix d'annonce sont eux aussi fixés par des vendeurs ; la situation reste saine (on compare des prix de marché), mais une conclusion explicite de l'acheteur, sur la tournure de la fautive, rendrait la différence plus visible (par exemple « … et en conclut que sa vraie valeur est sans doute d'environ 4 500 € »).
```
explication EN : The buyer looks for the value in observed prices, not halfway between two estimates, one of which comes from an interested party. The middle ground fallacy would have had him settle on €7,000.
```

## fausse-equivalence-mensonges
- type : sophisme
- proche : sophismes:fausse-equivalence
- fautive : « Les deux candidats ont déjà menti : ils sont aussi malhonnêtes l'un que l'autre », alors que l'un a menti sur son âge et l'autre sur un détournement de fonds.
- cas FR : « Les deux candidats ont déjà menti, l'un sur son âge, l'autre sur un détournement de fonds : le second mensonge est bien plus grave. »
- explication FR : Le trait commun, avoir menti, est relevé, mais la différence de gravité aussi. La fausse équivalence aurait mis les deux mensonges sur le même plan.
- cas EN : “Both candidates have lied before, one about his age, the other about embezzlement: the second lie is far more serious.”
- explication EN : The shared trait, having lied, is noted, but so is the difference in seriousness. False equivalence would have put the two lies on the same footing.

Contre-vérification : VALIDÉ. Le trait commun est reconnu et la différence de gravité affirmée : aucune mise sur le même plan. Même décor que le `cas2`, une seule différence ; explication juste, traduction fidèle, nom anglais conforme (« False equivalence »). Aucun parti pris (candidats anonymes).

## nirvana-harcelement
- type : sophisme
- proche : sophismes:nirvana
- fautive : « Ce programme contre le harcèlement scolaire ne le fera pas disparaître complètement : il est donc inutile de le financer. »
- cas FR : « Ce programme contre le harcèlement scolaire ne le fera pas disparaître, mais il l'a réduit dans les écoles qui l'ont essayé : finançons-le. »
- explication FR : La solution est jugée sur ce qu'elle améliore, et non comparée à une solution parfaite qui n'existe pas. Le sophisme du nirvana l'aurait rejetée parce qu'elle ne règle pas tout.
- cas EN : “This anti-bullying programme won’t make bullying disappear, but it has reduced it in the schools that tried it: let’s fund it.”
- explication EN : The solution is judged by what it improves, not set against a perfect solution that does not exist. The nirvana fallacy would have rejected it for not solving everything.

Contre-vérification : À CORRIGER (mineur). Situation saine : le programme est jugé sur l'amélioration constatée, et non comparé à une solution parfaite. Mais la saine retire « complètement » (FR et EN), présent dans la fautive : la concession devient plus forte (« ne le fera pas disparaître ») et l'écart avec la fautive n'est plus limité à la conclusion.
```
cas FR : « Ce programme contre le harcèlement scolaire ne le fera pas disparaître complètement, mais il l'a réduit dans les écoles qui l'ont essayé : finançons-le. »
cas EN : “This anti-bullying programme won’t make bullying disappear completely, but it has reduced it in the schools that tried it: let’s fund it.”
```

## petition-principe-journal
- type : sophisme
- proche : sophismes:petition-principe
- fautive : « Ce journal est fiable : il a publié un article montrant qu'il était le média le plus fiable du pays. »
- cas FR : « Ce journal est fiable : des enquêtes indépendantes ont vérifié ses articles, et très peu contenaient des erreurs. »
- explication FR : La fiabilité est établie par des vérifications extérieures, et non par ce que le journal dit de lui-même. La pétition de principe aurait pris pour preuve ce qu'il fallait démontrer.
- cas EN : “This newspaper is reliable: independent investigations checked its articles, and very few contained errors.”
- explication EN : Reliability is established by outside checks, not by what the paper says about itself. Begging the question would have taken as proof what needed proving.

Contre-vérification : VALIDÉ. La preuve vient de vérifications indépendantes, et non du journal lui-même : aucune circularité. Même décor que le `cas`, explication juste, nom anglais conforme (« Begging the question »).

## sophisme-sophisme-vaccin
- type : sophisme
- proche : sophismes:sophisme-sophisme
- fautive : Un militant défend la vaccination avec un argument de popularité (« tout le monde est vacciné »). Son contradicteur relève le sophisme et en conclut que les vaccins sont inefficaces.
- cas FR : Un militant défend la vaccination parce que « tout le monde est vacciné ». Son contradicteur relève l'appel à la popularité, puis lit les essais cliniques avant de juger.
- explication FR : Le contradicteur rejette l'argument, pas la conclusion : il va chercher ailleurs de quoi juger l'efficacité des vaccins. Le sophisme du sophisme aurait conclu que les vaccins sont inefficaces parce que l'argument était mauvais.
- cas EN : An activist defends vaccination because “everyone is vaccinated”. His opponent points out the appeal to popularity, then reads the clinical trials before judging.
- explication EN : The opponent rejects the argument, not the conclusion: he looks elsewhere for what would settle whether vaccines work. The fallacy fallacy would have concluded that vaccines do not work because the argument was bad.

Contre-vérification : À CORRIGER (mineur). Situation saine : le contradicteur rejette l'argument, puis cherche ailleurs (les essais cliniques) de quoi juger la conclusion ; explication juste, nom anglais conforme (« Fallacy fallacy »). Mais la première phrase s'écarte de la fautive (« parce que » au lieu de « avec un argument de popularité (…) ») et la seconde nomme le sophisme autrement (« l'appel à la popularité » au lieu de « le sophisme ») : deux différences inutiles, alors que seule la suite (« puis lit les essais cliniques ») doit changer.
```
cas FR : Un militant défend la vaccination avec un argument de popularité (« tout le monde est vacciné »). Son contradicteur relève le sophisme, puis lit les essais cliniques avant de juger.
cas EN : An activist defends vaccination with an appeal to popularity (“everyone is vaccinated”). His opponent points out the fallacy, then reads the clinical trials before judging.
```

## equivoque-theorie
- type : sophisme
- proche : sophismes:equivoque
- fautive : « L'évolution n'est qu'une théorie, et une théorie, ce n'est qu'une supposition. » Or, en science, une théorie désigne un cadre explicatif solidement confirmé.
- cas FR : « L'évolution est une théorie au sens scientifique : un cadre explicatif solidement confirmé, et non une simple supposition. »
- explication FR : Le mot « théorie » garde un seul sens, le sens scientifique, que la phrase précise. L'équivoque aurait glissé du sens scientifique au sens courant de « supposition ».
- cas EN : “Evolution is a theory in the scientific sense: a well-confirmed explanatory framework, not a mere guess.”
- explication EN : The word “theory” keeps a single meaning, the scientific one, which the sentence spells out. Equivocation would have slipped from the scientific sense to the everyday sense of “guess”.

Contre-vérification : VALIDÉ. Le mot « théorie » garde un seul sens, que la phrase définit : aucun glissement. La phrase reprend le constat qui suit la fautive, ce qui rend la différence visible. Explication juste, traduction fidèle (« guess », comme dans le `cas` anglais), nom anglais conforme (« Equivocation »).

## continuum-verres
- type : sophisme
- proche : sophismes:continuum
- fautive : « Un verre de plus ne change rien à ta capacité à conduire. Donc, même après le cinquième, tu peux encore conduire sans risque. »
- cas FR : « Un verre de plus change peu de chose, mais les effets s'additionnent : au-delà de la limite, tu ne conduis pas. »
- explication FR : L'absence de frontière nette entre deux verres n'efface pas la différence entre un et cinq : une limite conventionnelle permet de trancher. Le sophisme du continuum aurait conclu qu'on peut conduire après le cinquième.
- cas EN : “One more drink changes little, but the effects add up: past the limit, you don’t drive.”
- explication EN : The lack of a sharp line between one drink and the next does not erase the difference between one and five: a conventional limit lets you decide. The continuum fallacy would have concluded you can drive after the fifth.

Contre-vérification : À CORRIGER (mineur). Situation saine : l'absence de frontière nette n'empêche pas de fixer une limite, et l'effet cumulé est reconnu. Explication juste, nom anglais conforme (« Continuum fallacy »). La saine perd « à ta capacité à conduire » de la fautive, et l'anglais « changes little » s'écarte du « makes no difference » du `cas` anglais : reprendre la tournure de la fautive.
```
cas FR : « Un verre de plus change peu de chose à ta capacité à conduire, mais les effets s'additionnent : au-delà de la limite, tu ne conduis pas. »
cas EN : “One more drink makes little difference to your ability to drive, but the effects add up: past the limit, you don’t drive.”
```

## definition-persuasive-artisanal
- type : sophisme
- proche : sophismes:definition-persuasive
- fautive : Une marque qualifie d'« artisanal » un produit fabriqué en usine, au motif qu'« artisanal signifie fabriqué avec soin ».
- cas FR : Une marque qualifie d'« artisanal » un produit fait à la main dans un petit atelier, au sens courant du mot.
- explication FR : Le mot est employé dans son sens habituel, que le produit remplit vraiment. La définition persuasive aurait changé le sens du mot pour l'appliquer à un produit d'usine en gardant son prestige.
- cas EN : A brand calls a product “artisanal” because it is handmade in a small workshop, in the usual sense of the word.
- explication EN : The word is used in its ordinary sense, which the product genuinely meets. A persuasive definition would have changed the word’s meaning to apply it to a factory product while keeping its prestige.

Contre-vérification : VALIDÉ. Le mot « artisanal » est pris dans son sens courant, que le produit remplit : aucune redéfinition. Même décor que le `cas`, une seule différence (le produit et le sens du mot), explication juste, nom anglais conforme (« Persuasive definition »).
