# Audits du 10 décembre 2026 : données et sécurité

Deux audits menés par agents, sans modification du dépôt. Ce fichier garde ce qui reste à faire ; les corrections
déjà faites sont sur la branche `correctifs-audit` (PR suivant #209).

## Audit des données, de la maîtrise et de la cohérence (branches #206 à #208)

- [x] 1. Partie abandonnée notée sur 5 dans un historique sur 10 (« Reformuler ») : maîtrise de 350 à 750. Même défaut
      pour « Grandeurs » (sur 3) et « Corrélation » (sur 2). `deroulerNiveaux` prend `points` et `max`.
- [x] 2. Défi libre : quitter avant le bilan permettait de rejouer à 10/10. Marqué dès « Commencer » (`uniques`,
      clé `defi-libre-debut|<graine>`), 600 marques au plus.
- [x] 3. Pièce libre : `3-042` repayait `3-42`. Clé canonique.
- [x] 4. « Chiffrer » : un taux d'abandon bas tombait en première place (81 %). Écart resserré près des bornes, le même
      pour toutes les places. Près de 0, inévitable.
- [x] 5. Classiques : part de hasard par niveau `[0.35, 0.29, 0.17, 0.11, 0.2]` (`maitriseNotee` accepte un tableau).
- [x] 6. « Cette partie a fait baisser votre maîtrise » après un 10/10 (ancien historique migré au niveau 1 après la
      mesure « avant ») : migration faite avant.
- [x] 7. `memeErreur` et `vigilance` sans règle de fusion : `troisVoies`.
- [x] 8. Transfert : paires corrigées du hasard, justes bornées par les vues.
- [x] 9. `fusionnerCompteurs` : jours différents → compteurs locaux (deux fuseaux horaires).
- [x] 10. `uniques` sans purge : purge des marques de défi libre (borne d'import 2 000, qui garde les premières).
- [x] 11. (10 décembre : paragraphe « Si votre maîtrise a baissé » dans l'article du guide) Baisse visible des maîtrises existantes (axe D surtout, −31 à −52 sur la globale) : grades et distinctions
      gardés. À expliquer dans l'article du guide sur la maîtrise si des joueurs s'en étonnent.
- [x] 12. (11 décembre : 15 positions de plus, 10 par niveau ; banc) « Reformuler » : 5 positions par niveau, épuisées en une partie ; critère du niveau 3 (acier proche de la
      fidèle) pas tenu. Écrire 5 à 10 positions de plus par niveau, avec acier proche de la fidèle au niveau 3.
- [x] 13. (11 décembre, après relecture du propriétaire : 22 saines de sophismes raccourcies en gardant le détail qui les rend saines, français et anglais ; 0,62 pour les sophismes, 0,61 pour les biais ; test resserré à 0,65. 10 décembre : mesuré à 0,62 pour les biais et 0,82 pour les sophismes) Saines encore plus longues que les fautives (probabilité 0,81) : raccourcir, ou allonger des fautives, et
      resserrer le test de `tests/_test.html`.
- [x] 14. Saines affaiblies : `ad-hominem` (assemblée), `couts-irrecuperables` (« que ce prix »), `illusion-controle`
      (frère qui n'a jamais joué) ; Ms/Mrs Lindqvist et builder/contractor en anglais.
- [x] 15. `optionsSophisme` : un biais seul parmi les choix. La paire de leurres a le même type de voisine.
- [x] 15 bis. (11 décembre : leurres pris parmi les plus proches en mots ; banc) « Notion → situation » : la situation qui partage le plus de mots avec le nom gagne à 43 %.
- [x] Non vérifié (10 décembre : sans objet, la pièce n'est pas publiée, `PIECE_VISIBLE` vaut false : aucun joueur n'a de réponse enregistrée) : réponse enregistrée d'une pièce du jour jouée avant la mise à jour de « Chiffrer » (options
      changées sans hausse de `PIECE_VERSION`) : le bouton choisi peut ne plus se retrouver à la reprise, ce jour-là.

## Audit de sécurité

Aucune faille critique ni exécution de code possible. CSP, Trusted Types, import (prototype, profondeur, taille),
adresses hostiles, liens externes, pages générées, workflows et réglages du dépôt : sains (détail dans le rapport de
l'agent, résumé ici).

- [x] S1. Important. Sauvegarde piégée qui casse tout le site, durablement : `maitrise.jours` accepte des clés non
      canoniques (`"toString"`, `"1e400"`, `"01"`) ; `photographier` (`progression.js`) plante à chaque chargement.
      Correction : dico de jours qui ne garde que les clés entières canoniques (`maitrise.jours`, `lucidite.jours`,
      autres dicos par jour) ; ajouter ces clés au banc `aleatoire`.
- [x] S2. Important. `themePays` inconnu : « Plus ou moins ? » plante (`chiffres.js`, `retenus` vide). N'accepter que
      `THEMES_PAYS` ; borner de même `modeQuiz`, `typeFiches`, `theme`, `reglages.animations`, `parcours.actif`.
- [x] S3. (11 décembre : actif, lu par GET /repos/…/private-vulnerability-reporting) Important (réglage GitHub, propriétaire). Signalement privé des failles désactivé alors que `security.txt`,
      `SECURITY.md` et `SECURITE.md` y renvoient : Settings → Code security → Private vulnerability reporting.
- [x] S4. Adresses `#constructor`, `#__proto__`, `#toString`… : page vide (`app.js`, `ONGLET_DE[vue]` hérité).
      `Object.hasOwn`.
- [x] S5. Service worker : `/en` et `/biais` (sans barre finale) ne s'ouvrent plus une fois le service worker installé
      (réponse redirigée servie à une navigation). `redirect: "manual"` ou `Response.redirect` ; `/en` au banc
      `hors-ligne`.
- [x] S6. Service worker : cache sans limite (une entrée par variante d'adresse, `?q=…`). Clé `origin + pathname`.
- [x] S7. Synchronisation : la version qui refuse un retour en arrière vient du serveur en clair. La mettre dans le
      contenu chiffré (ou la donnée associée), ou reformuler `SECURITE.md`.
- [x] S8 (noté dans SECURITE.md ; 16 décembre : double authentification exigée et création de Pages par les membres désactivée, lus par l'API). Origine partagée `esprit-critique.github.io` : ne jamais publier un autre dépôt de l'organisation sur Pages ;
      désactiver `members_can_create_pages` ; exiger la double authentification. À noter dans `SECURITE.md`.
- [x] S9. Pages statiques encadrables (pas d'`app.js`) : impact faible, à noter dans `SECURITE.md`.
- [x] S10. (16 décembre : alertes et correctifs automatiques actifs, lus par l'API) Activer les mises à jour de sécurité Dependabot.

## Version anglaise

Balayage de `/en/` dans Chrome (10 décembre 2026, 40 min, environ 60 pages et 40 clics par page) : aucun texte
français affiché. Le bug signalé (explication française en anglais) n'a pas été reproduit ; contrôles statiques
(`tests/en/controle.py`) : OK. À rouvrir si le propriétaire retrouve la page.
