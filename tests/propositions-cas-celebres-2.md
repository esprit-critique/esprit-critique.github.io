# Propositions : cas célèbres des fiches (lot 2)

## Bilan de la contre-vérification (4 décembre 2026)

Agent `verificateur-sources`. 5 cas examinés : **0 validé tel quel, 4 à corriger** (texte corrigé ci-dessous, intégrable
après correction), **1 rejeté** (S-question-piege, section « Écartés »).

- B-angle-mort : À CORRIGER (le résultat sur la volonté et l'angle mort était mal rendu).
- B-omission : À CORRIGER (années 1970 et non 1980 ; « parents américains » et résultat d'Asch mal rendus).
- B-monde-juste : À CORRIGER (date « 1er juillet 1971 » fausse ; participants ni « appelés » ni simples auditeurs).
- S-ad-hominem : À CORRIGER (lettre de Benson d'authenticité discutée : retirée).
- S-question-piege : REJETÉ (citation des mémoires confirmée par une seule source non savante ; chiffre et cadrage
  trop discutés pour un sujet politique sensible).

Aucun cas ne répète le champ `source` de sa fiche (vérifié dans `static/donnees.js`), et aucun n'est déjà employé
dans un champ `celebre`.

---

Rédigé le 4 décembre 2026. Même critère que le lot 1 (`tests/propositions-cas-celebres.md`) : **lien publié
seulement**, faits vérifiés sur la source primaire, cas distinct du champ `source` de la fiche. Rien n'est modifié dans
`static/` avant la contre-vérification de l'agent `verificateur-sources`.

Mode de lecture : recherches sur le web (résumés des moteurs) ; sources primaires **non ouvertes** par l'auteur.

---

## B-angle-mort : les experts de police scientifique

Texte corrigé :

- FR : En 2017, Jeff Kukucka, Saul Kassin et leurs collègues publient une enquête menée auprès de 403 experts de police
  scientifique de 21 pays. La plupart se croient à l'abri des biais cognitifs ou pensent pouvoir les réduire par la
  seule volonté, et moins de la moitié approuvent le travail « à l'aveugle », sans les informations sur l'affaire qui
  pourraient les influencer. Beaucoup voient des biais dans d'autres disciplines mais pas dans la leur, chez leurs
  collègues mais pas chez eux-mêmes.
- EN : In 2017, Jeff Kukucka, Saul Kassin and colleagues published a survey of 403 forensic science examiners from
  21 countries. Most believed they were immune to cognitive bias or could reduce it through willpower alone, and fewer
  than half supported blind testing, which shields examiners from case information that could sway them. Many
  acknowledged bias in other fields but not in their own, and in other examiners but not in themselves.
- Lien publié : Kukucka, J., Kassin, S. M., Zapf, P. A. et Dror, I. E. (2017), « Cognitive bias and blindness: A global
  survey of forensic science examiners », Journal of Applied Research in Memory and Cognition 6(4), 452-459,
  doi:10.1016/j.jarmac.2017.09.001. Le résumé emploie lui-même « bias blind spot (Pronin, Lin, & Ross, 2002) ».

Contre-vérification : À CORRIGER. Le PDF du site de Williams College est bloqué (Cloudflare, 403) ; résumé de l'éditeur
lu via OpenAlex et métadonnées Crossref (revue, volume 6, numéro 4, pages 452-459, quatre auteurs). Le résumé dit :
« we surveyed 403 experienced examiners from 21 countries », « Most examiners believed they are immune to bias or can
reduce bias through mere willpower, and fewer than half supported blind testing », « many examiners showed a bias blind
spot […], acknowledging bias in other domains but not their own, and in other examiners but not themselves ». Erreurs
du texte proposé : (1) « une majorité pense pouvoir s'en garder par la seule volonté » : la majorité porte sur
« immunisés OU réductibles par la volonté », pas sur la volonté seule ; (2) « admettent que les biais touchent leur
discipline […] mais pas eux-mêmes » : c'est l'inverse pour la discipline (d'autres domaines, pas le leur) ;
(3) « (empreintes, ADN, documents…) » : non vérifiable sans le texte intégral, retiré. Source indépendante : page de
Palo Alto University (« Cognitive bias: a cause for concern ») qui confirme l'enquête compagne de 403 examinateurs
(Kukucka, Kassin, Zapf et Dror, 2017).

## B-omission : la coqueluche

Texte corrigé :

- FR : Dans les années 1970, des craintes sur la sécurité du vaccin contre la coqueluche font chuter la vaccination
  dans plusieurs pays, notamment au Royaume-Uni et au Japon, où la maladie revient. En 1994, David Asch, Jonathan Baron
  et leurs collègues interrogent par courrier les lecteurs d'un magazine qui avait publié des articles pour et contre
  ce vaccin. Les répondants qui refusent de faire vacciner leur enfant jugent plus souvent le vaccin plus dangereux que
  l'absence de vaccin. Mais, à croyances égales sur ce danger, ils montrent aussi davantage de biais d'omission : un
  tort causé en agissant leur paraît pire qu'un tort causé en s'abstenant.
- EN : In the 1970s, fears about the safety of the whooping-cough vaccine caused vaccination to drop in several
  countries, notably the United Kingdom and Japan, where the disease came back. In 1994, David Asch, Jonathan Baron and
  colleagues surveyed by mail the readers of a magazine that had published articles for and against the vaccine.
  Respondents who refused to have their child vaccinated were more likely to believe that vaccinating was more
  dangerous than not vaccinating. But even with the same beliefs about that danger, they also showed more omission
  bias: harm caused by acting seemed worse to them than harm caused by not acting.
- Lien publié : Asch, D. A., Baron, J., Hershey, J. C., Kunreuther, H., Meszaros, J., Ritov, I. et Spranca, M. (1994),
  « Omission bias and pertussis vaccination », Medical Decision Making 14(2), 118-123, doi:10.1177/0272989X9401400204
  (PubMed 8028464) : « Omission bias plays a role in decisions not to vaccinate with pertussis vaccine, beyond the role
  played by belief about the risk of vaccination. »
- Contexte : Baker, J. P. (2003), « The pertussis vaccine controversy in Great Britain, 1974-1986 », Vaccine 21,
  4003-4010 (PubMed 12922137) ; Watanabe, M. et Nagai, M. (2005), Expert Rev Vaccines 4(2), 173-184 (PubMed 15889991 :
  suspension au Japon après deux décès de nourrissons en 1974-1975, retour de la maladie, 41 morts en 1979) ;
  Gangarosa, E. J. et al. (1998), Lancet 351, 356-361 (PubMed 9652634 : Suède, Japon, Royaume-Uni et autres pays où
  la vaccination a été perturbée).

Contre-vérification : À CORRIGER. Résumé primaire lu sur PubMed (8028464) : 200 questionnaires envoyés aux abonnés d'un
magazine ayant publié des articles pour et contre le vaccin, 103 réponses (52 %), 43 non-vaccinants (41 %) qui croient
plus souvent la vaccination plus dangereuse (p < 0,001) et montrent plus de biais d'omission à croyances égales
(p = 0,004). Erreurs du texte proposé : (1) « années 1980 » : les crises datent des années 1970 (Royaume-Uni à partir
de 1974, Baker 2003 ; Japon 1974-1975, Watanabe et Nagai 2005 ; vérifié aussi via Gangarosa et al. 1998) ;
(2) « parents américains » : le résumé ne dit ni « américains » ni « parents » (abonnés d'un magazine), retiré ;
(3) « jugent pire de lui nuire par le vaccin […] à risque égal ou plus grand » : le résumé parle d'items de test
mesurant le biais, sans ce détail, remplacé par la formulation du résumé. Distinct du champ `source` (Ritov et Baron
1990, scénario hypothétique ; ici une enquête sur de vrais choix), qui signale déjà la discussion de Connolly et Reb
(2003).

## B-monde-juste : la loterie de la conscription

Texte corrigé :

- FR : En 1971, en pleine guerre du Vietnam, les États-Unis tirent au sort, en direct à la radio, l'ordre d'appel des
  jeunes hommes à la conscription. Zick Rubin et Letitia Anne Peplau réunissent par groupes de six des jeunes hommes de
  19 ans qui écoutent ensemble le tirage et y reçoivent chacun un bon ou un mauvais numéro. En général, ils réagissent
  plus favorablement aux perdants qu'aux gagnants. Chez ceux qui croient le plus en un monde juste, cette compassion
  disparaît : ils jugent les gagnants au moins aussi favorablement que les perdants, et en veulent davantage aux
  perdants, que seul le hasard a désignés.
- EN : In 1971, during the Vietnam War, the United States drew lots live on the radio to set the order in which young
  men would be called up. Zick Rubin and Letitia Anne Peplau brought together groups of six 19-year-old men who listened
  to the draw together, each receiving a good or a bad number. Overall, they reacted more favourably to the losers than
  to the winners. Among those who believed most strongly in a just world, this sympathy vanished: they rated the
  winners at least as favourably as the losers, and resented the losers more, although chance alone had picked them.
- Lien publié : Rubin, Z. et Peplau, L. A. (1973), « Belief in a just world and reactions to another's lot: A study of
  participants in the national draft lottery », Journal of Social Issues 29(4), 73-93,
  doi:10.1111/j.1540-4560.1973.tb00104.x.

Contre-vérification : À CORRIGER. Résumé primaire lu via OpenAlex : « Six-man groups of 19-year-old men listened to the
live broadcast of the 1971 national draft lottery as they received either good or bad lots […] subjects reacted more
favorably to losers […] than to winners. But this sympathetic pattern of reactions was absent among subjects who
received high scores [on the just-world scale] […] they reacted at least as favorably to winners as to losers, and
“resented” losers more than winners. » Erreurs du texte proposé : (1) « 1er juillet 1971 » est faux : le tableau du
Selective Service System (copie archivée de sss.gov/history-and-records/vietnam-lotteries, 18 février 2025) donne
1er juillet 1970 (nés en 1951) et 5 août 1971 (nés en 1952) ; le résumé dit seulement « 1971 national draft lottery »,
ce qui peut désigner l'un ou l'autre selon l'usage (le SSS range le tirage du 1er juillet 1970 sous l'année 1971) :
date précise retirée ; (2) les participants n'étaient pas des « appelés » qui « écoutent » le tirage d'autrui : ils
recevaient eux-mêmes leur numéro et jugeaient les membres de leur groupe ; (3) « jugent plus sévèrement » remplacé par
le résultat exact. Réserve : étude unique, jugée peu concluante par une thèse ultérieure (Boutilier), non lue ici ; le
texte s'en tient aux termes du résumé. Distinct du champ `source` (Lerner et Simmons, 1966).

## S-ad-hominem : Rachel Carson

Texte corrigé :

- FR : En 1962, la biologiste Rachel Carson publie « Printemps silencieux », sur les dégâts des pesticides comme le
  DDT. Une partie des réponses vise sa personne plutôt que ses données : des revues professionnelles de la chimie et de
  l'agriculture, puis la presse grand public, la présentent comme une femme hystérique. Faute de poste dans une
  institution, elle est aussi rejetée comme une amatrice qui ne comprendrait pas la science. Le 15 mai 1963, le rapport
  du comité scientifique du président Kennedy appuie pour l'essentiel ses conclusions.
- EN : In 1962, the biologist Rachel Carson published "Silent Spring", on the damage done by pesticides such as DDT.
  Part of the response targeted her person rather than her data: chemical and agricultural trade journals, and then
  the popular press, portrayed her as a hysterical woman. Because she held no institutional post, she was also
  dismissed as an amateur who did not understand the science. On 15 May 1963, the report of President Kennedy's Science
  Advisory Committee largely backed her conclusions.
- Lien publié : Rachel Carson Center, Environment & Society Portal, « The Personal Attacks on Rachel Carson as a Woman
  Scientist »,
  https://www.environmentandsociety.org/exhibitions/rachel-carsons-silent-spring/personal-attacks-rachel-carson-woman-scientist
  (« Opponents of Silent Spring attacked Rachel Carson personally » ; « Allegations that Carson was just a hysterical
  woman appeared both in the pages of chemical and agricultural trade journals as well as in the popular press » ;
  « As Carson had no institutional affiliation, she was dismissed as an amateur »). Rapport : même portail, « The US
  Federal Government Responds » (« On 15 May 1963, the PSAC released its report » ; « Rachel Carson and the press
  regarded it as a vindication of the book »).

Contre-vérification : À CORRIGER. Page du Rachel Carson Center lue (texte ci-dessus). Correction principale : la lettre
d'Ezra Taft Benson à Eisenhower (« spinster », « probably a communist ») est retirée. Le portail la cite d'après Lear
(1997, p. 429), mais l'article « Silent Spring » de Wikipédia, d'après la note de Lear (p. 573), précise que cette
lettre « could not be located in Eisenhower's archives » et que Frank Graham (1970) attribuait le propos à un membre
d'un comité fédéral : attribution douteuse. Par ailleurs, « vieille fille » et « communiste » venaient tous deux de
cette seule lettre privée, et non de réponses publiques distinctes. Source indépendante : JSTOR Daily, « Rachel
Carson's critics called her a witch » (« Rachel Carson's critics depicted her as hysterical » ; critique de Time :
« hysterically overemphatic ») ; Wikipédia, « Silent Spring » (rapport du PSAC du 15 mai 1963 « largely backing
Carson's scientific claims », d'après le National Women's History Museum). Distinct du champ `source` (Aristote,
Schopenhauer).

---

## Écartés

### S-question-piege : « Le prix en vaut-il la peine ? »

- FR (proposé) : Mai 1996, émission « 60 Minutes ». La journaliste Lesley Stahl demande à Madeleine Albright,
  ambassadrice des États-Unis à l'ONU, si la mort de « plus d'un demi-million d'enfants » irakiens, attribuée aux
  sanctions, est un prix qui en vaut la peine. Albright répond que oui. Dans ses mémoires (2003), elle écrit qu'elle
  aurait dû refuser la question et en relever la prémisse viciée ; ce chiffre a depuis été jugé très surestimé.
- EN (proposé) : May 1996, on "60 Minutes". The journalist Lesley Stahl asked Madeleine Albright, US ambassador to the
  UN, whether the death of "more than half a million" Iraqi children, attributed to sanctions, was a price worth
  paying. Albright answered yes. In her memoirs (2003), she wrote that she should have refused the question and pointed
  out the flawed premise behind it; the figure has since been judged greatly overstated.

Contre-vérification : REJETÉ. Vérifié : diffusion le 12 mai 1996 (FAIR, « We think the price is worth it », et
Wikipédia, « Madeleine Albright ») ; la question exacte est « We have heard that a half million children have died
[…] is the price worth it? » (pas « plus d'un demi-million »). Raisons du rejet : (1) la phrase des mémoires
(« I should have answered the question by reframing it and pointing out the inherent flaws in the premise behind
it », p. 275) n'est confirmée que par la Future of Freedom Foundation (Sheldon Richman, novembre 2003), groupe
d'opinion et non source savante ; le livre est en accès restreint sur archive.org et aucune autre source sérieuse ne
reprend cette phrase (Wikipédia ne cite que « I had fallen into a trap and said something I did not mean ») ;
(2) le lien avec la question piège repose surtout sur le jugement d'Albright elle-même, partie intéressée, et sur une
chronique d'opinion (Rocky Mountain News, 2002) ; (3) « ce chiffre a depuis été jugé très surestimé » mêle deux
estimations : Dyson et Cetorelli (2017, BMJ Global Health 2:e000311, résumé lu) portent sur l'enquête UNICEF de 1999,
postérieure à l'émission, alors que le chiffre de 1996 venait d'une estimation de 1995 ; le corriger demanderait des
sources non lues ici. Sujet politique sensible : le doute persistant impose le rejet.
