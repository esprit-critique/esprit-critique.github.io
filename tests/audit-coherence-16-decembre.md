# Audit de cohérence du 16 décembre 2026

Relecture, par l'agent `verificateur`, des éléments ajoutés ou réécrits depuis le 7 décembre 2026 : énoncé, options,
réponse attendue et explication lus ensemble, en français et en anglais. Constats recontrôlés avant correction.

## Corrigé (branche `audit-coherence`)

- [x] 2. Pièce, conclusion honnête plus large que l'échantillon : une étude tirait ses participants « parmi les
      familles » ou « parmi les clients » et concluait « chez les lycéens » ou « chez les adultes », ce que le procédé
      « conclusion élargie » apprend à marquer. Le recrutement nomme désormais les participants (`piece.js`,
      `methode-recrutement`) : la version élargie se voit aussi au monde lycée (point « à trancher » de
      `tests/piece-a-relire.md`, section 12).
- [x] 3. Anglais : « lycéens » traduit « secondary school students » (« students » couvrait l'université).
- [x] 4. « Qui doit prouver ? », `ecrans` : l'explication disait que la cohorte « ne suffit pas », ce qui appelait
      « Aucune ne permet de conclure » selon la consigne ; elle dit désormais qu'elle permet une conclusion provisoire.
- [x] 5 à 8. « Changer d'avis » : retirés `ignorance` (la réparation suspend le jugement, que le curseur ne note pas),
      `cherry-sport` (réparation sans comparaison, sur les seuls inscrits restés) et `ad-hominem` (l'avis de huit
      lecteurs du budget est un indice réel) ; thèses ramenées à ce que la réparation soutient (`association`,
      `brandolini`, `cherry-picking`) ; `tireur-elite` précisé (« quel que soit l'usage qu'on en fait ce jour-là »).
- [x] 9. Saine `biais:surprecision` : budget et dépassements passés donnés, pour qu'on puisse juger la fourchette.
- [x] 10. Saine `biais:simpson` : « poste par poste » (un service mêle plusieurs postes).
- [x] 11. Saine `sophismes:genetique`, anglais : la règle réelle et datée (préposition finale), sans source, remplacée
      par la règle non nommée du français.
- [x] 12. « Vu ailleurs » `t-survivant-s` : « celui qui casse le moins par vélo ».
- [x] 13. Débat, réplique de Sandrine : la question rhétorique finale, proche d'une question piège, devient une
      injonction (« Pensez aux larmes de ces enfants avant de voter contre »), appel à l'émotion sans ambiguïté.
- [x] 1 (en partie). Pièce, « effet minuscule » : « réel mais minuscule » devient « minuscule » (rien n'établit que
      l'écart de 0,1 soit réel).

## À trancher par le propriétaire

- [x] 1. Pièce, « effet minuscule », verdict « contredite » : le titre (« améliore nettement ») est bien contredit par
      l'écart de 0,1, mais la zone « Conclusion : … améliore … », saine, ne l'est pas ; or l'étape demande « La
      conclusion de la pièce est : ». Au format étude, le joueur lit naturellement la zone « Conclusion ». Trois pistes :
      (a) verdict « non établie » pour ce procédé ; (b) poser aussi « nettement » dans la zone conclusion (elle devient
      piégée) ; (c) au format étude, demander « L'affirmation du titre est : ». Recommandé : (c), qui vaut pour tous les
      procédés « contredite » de l'étude, ou (a) si l'on veut ne toucher qu'à ce procédé.
      Tranché le 16 décembre : (c), adapté. Le titre d'une étude est le plus souvent neutre (« X et Y : les résultats
      d'une étude ») et « conclusion étendue » piège la zone Conclusion, pas le titre : « L'affirmation du titre est : »
      n'aurait pas de sens. La question devient « L'affirmation la plus forte de l'étude (titre ou conclusion) est : »
      (format étude seul, aucun verdict changé).

## Sans défaut relevé

Les 90 situations saines (hors 9 à 11), les 48 documents « Vu ailleurs » (hors 12), les 30 positions de « Reformuler »,
le procédé « sans aveugle », les syllogismes ajoutés au Grand test, les 20 questions d'unités.

## Non relu

Cas célèbres raccourcis le 11 décembre et lot 12 contre leurs sources ; `DEFENDABLES` ; réécritures de « Réparer » du
11 décembre hors `CHANGER_AVIS` ; débats en entier ; explications repliées sous « Pour aller plus loin » ; pièces de
niveau 5 avec les nouveaux procédés.
