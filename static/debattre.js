// debattre.js : section « Débattre ». Le débat truqué, Réparer l'argument, Reformuler sans trahir,
// Le débat à deux, et la rubrique « S'entraîner » des fiches de sophismes.
// Tous les débats, personnages, chiffres et études de ce fichier sont fictifs, et présentés comme tels.
// Chaque réplique fautive correspond à la définition de sa fiche et ne relève pas aussi de sa voisine
// (champ « distinction ») ; environ 60 % des répliques sont recevables, y compris des répliques
// impolies mais valides et des appels à une expertise pertinente.

// ===================== Débats =====================
// Réplique : { qui, texte, sophisme: id de la fiche ou null, pourquoi }

const DEBATS = [
  {
    id: "trottinettes",
    titre: "Les trottinettes en libre-service",
    contexte: "Conseil de quartier. Faut-il garder les trottinettes en libre-service dans le centre ? Nadia est pour, Yves est contre ; Mme Roux préside.",
    repliques: [
      { qui: "Nadia", texte: "Le comptage de la mairie indique 1 200 trajets en trottinette par jour ; d'après l'enquête jointe, un tiers remplacent un trajet en voiture.", sophisme: null,
        pourquoi: "Une donnée précise, avec sa source. On peut discuter la méthode de l'enquête, mais l'argument est recevable." },
      { qui: "Yves", texte: "Elles encombrent les trottoirs : la semaine dernière, j'en ai photographié quarante couchées en travers du passage, autour de la gare.", sophisme: null,
        pourquoi: "Un constat précis à l'appui d'une affirmation limitée (elles encombrent certains trottoirs). Il ne généralise pas au-delà." },
      { qui: "Nadia", texte: "Vous dites ça parce que vous tenez le garage de la rue Pasteur : évidemment que vous préférez qu'on prenne la voiture.", sophisme: "ad-hominem",
        pourquoi: "Elle attaque les intérêts d'Yves au lieu de répondre à son constat sur les trottoirs. Ses intérêts ne rendent ses photos ni vraies ni fausses.",
        proche: "Signaler un conflit d'intérêts peut être légitime, quand on demande en conséquence d'autres sources. Ici, Nadia s'en sert pour écarter des photos que chacun peut vérifier : c'est ce qui en fait une attaque personnelle." },
      { qui: "Yves", texte: "Si on laisse faire les trottinettes, demain ce seront les vélos-cargos partout, puis plus personne ne pourra marcher sur un trottoir, et les personnes âgées ne sortiront plus de chez elles.", sophisme: "pente-glissante",
        pourquoi: "Une chaîne de conséquences de plus en plus graves, dont aucune étape n'est justifiée." },
      { qui: "Mme Roux", texte: "Revenons aux faits : la police municipale a relevé onze accidents impliquant une trottinette cette année, contre quatre l'an dernier, pour deux fois plus de trajets.", sophisme: null,
        pourquoi: "Des chiffres sourcés, rapportés au nombre de trajets : c'est exactement ce qu'il faut pour comparer." },
      { qui: "Nadia", texte: "En mars, en avril et en juin, aucun accident n'a été signalé : la sécurité n'est donc pas un problème.", sophisme: "cherry-picking",
        pourquoi: "Elle ne retient que les trois mois sans accident, en passant sous silence les onze accidents de l'année qu'on vient de citer." },
      { qui: "Yves", texte: "Je ne demande pas leur suppression : je propose des emplacements de stationnement obligatoires, comme le font d'autres villes.", sophisme: null,
        pourquoi: "Il précise sa position et propose une solution intermédiaire : rien de fallacieux." },
      { qui: "Nadia", texte: "Soit on garde les trottinettes telles qu'elles sont, soit on retourne au tout-voiture.", sophisme: "faux-dilemme",
        pourquoi: "Yves vient de proposer une troisième voie (des emplacements obligatoires) : réduire le choix à deux options est un faux dilemme." },
      { qui: "Karim", texte: "Je suis kinésithérapeute. Cette année, trois de mes patients se sont blessés en trottinette ; ça ne dit rien de la fréquence en ville, mais ces blessures touchent souvent le poignet et la tête.", sophisme: null,
        pourquoi: "Une expertise pertinente, dont il précise lui-même les limites : il ne tire pas de fréquence de trois cas." },
      { qui: "Yves", texte: "Tout le monde ici est contre ces engins, il suffit d'écouter la salle : c'est bien la preuve qu'ils sont dangereux.", sophisme: "popularite",
        pourquoi: "L'avis majoritaire de la salle ne prouve rien sur le danger réel : seuls les accidents et leur fréquence le peuvent." },
      { qui: "Mme Roux", texte: "Les accidents ont augmenté, mais les trajets aussi. Avant de conclure, comparons avec les accidents de vélo sur la même distance.", sophisme: null,
        pourquoi: "Elle demande un point de comparaison pertinent avant de conclure : une démarche saine." },
      { qui: "Nadia", texte: "D'accord : demandons ces chiffres au service de la voirie avant le vote.", sophisme: null,
        pourquoi: "Accepter de vérifier avant de décider n'a rien de fallacieux." }
    ]
  },
  {
    id: "cantine",
    titre: "Un repas végétarien par semaine",
    contexte: "Conseil d'administration d'un collège. Claire, parent d'élève, propose un repas végétarien par semaine ; Bernard, autre parent, s'y oppose. M. Diallo est le chef cuisinier, Mme Petit l'infirmière scolaire.",
    repliques: [
      { qui: "Claire", texte: "Nous avons interrogé les élèves : sur 300 réponses, 140 disent qu'ils mangeraient un plat végétarien s'il est bon.", sophisme: null,
        pourquoi: "Elle rapporte un résultat d'enquête pour montrer que la demande existe, sans en faire une preuve que l'idée est bonne." },
      { qui: "Bernard", texte: "Un repas sans viande va contre la nature humaine : nos dents et notre estomac sont ceux d'un omnivore, donc la viande est ce qui est bon pour un enfant.", sophisme: "nature",
        pourquoi: "Il tire de ce qui est « naturel » la conclusion que c'est bon, sans examiner les besoins nutritionnels réels. Un omnivore peut d'ailleurs se nourrir sans viande un jour par semaine." },
      { qui: "M. Diallo", texte: "En tant que cuisinier, je peux dire qu'un plat de pois chiches et de riz, servi en quantité suffisante, apporte les protéines d'un repas : légumineuses et céréales se complètent.", sophisme: null,
        pourquoi: "Une expertise pertinente, sur une question de son métier. L'autorité est légitime quand elle porte sur le domaine de compétence." },
      { qui: "Bernard", texte: "Donc vous voulez interdire la viande à nos enfants et en faire des végétariens de force ?", sophisme: "homme-de-paille",
        pourquoi: "Claire propose un repas sur cinq ; Bernard lui prête une interdiction totale, plus facile à rejeter." },
      { qui: "Claire", texte: "Personne ne parle d'interdire : il s'agit d'un repas sur cinq.", sophisme: null,
        pourquoi: "Elle rétablit sa position, ce qui est la bonne réponse à un homme de paille." },
      { qui: "Mme Petit", texte: "Côté santé, un repas végétarien équilibré par semaine ne pose aucun problème à des collégiens. Ce qui m'inquiète davantage, ce sont les plateaux qui reviennent à moitié pleins.", sophisme: null,
        pourquoi: "Un avis compétent, dans son domaine, qui déplace utilement le débat vers le gaspillage." },
      { qui: "Bernard", texte: "Depuis l'ouverture du collège, on a toujours servi de la viande tous les midis, et ça a très bien marché.", sophisme: "tradition",
        pourquoi: "L'ancienneté d'une pratique ne dit pas si elle est la meilleure ; et l'infirmière vient de signaler un problème de gaspillage." },
      { qui: "Claire", texte: "Le gaspillage s'explique par une seule chose : les portions de viande sont trop grosses.", sophisme: "cause-unique",
        pourquoi: "Le gaspillage dépend de nombreux facteurs (goût, durée du repas, faim, présentation des plats) ; elle n'en retient qu'un." },
      { qui: "Bernard", texte: "Une cantine, c'est comme un restaurant : les clients choisissent ce qu'ils veulent. Si les élèves veulent de la viande, on doit leur en servir.", sophisme: "fausse-analogie",
        pourquoi: "La ressemblance ne porte pas sur l'essentiel : une cantine scolaire a des obligations d'équilibre alimentaire et un public qui ne choisit pas son établissement." },
      { qui: "M. Diallo", texte: "Je propose un essai sur un trimestre, en pesant les restes les jours avec et sans viande. On saura ce que les élèves mangent vraiment.", sophisme: null,
        pourquoi: "Une proposition de mesure, qui permettra de trancher par les faits." },
      { qui: "Bernard", texte: "Je veux bien voir les pesées. Mais la plupart des parents que je connais sont contre : c'est bien la preuve que c'est une mauvaise idée.", sophisme: "popularite",
        pourquoi: "Que des parents de son entourage soient contre ne dit rien de l'intérêt de ce repas : c'est justement ce que l'essai, et un questionnaire aux familles, permettront d'établir." },
      { qui: "Claire", texte: "D'accord pour un questionnaire aux familles en même temps que l'essai.", sophisme: null,
        pourquoi: "Un accord sur la démarche : rien de fallacieux." }
    ]
  },
  {
    id: "teletravail",
    titre: "Deux jours de télétravail",
    contexte: "Réunion d'équipe dans un bureau d'études. Léa demande deux jours de télétravail par semaine. Marc et Sofia, la cheffe d'équipe, hésitent ; Paul dirige l'entreprise.",
    repliques: [
      { qui: "Léa", texte: "Je mets une heure dix pour venir : deux jours de télétravail, ce sont presque cinq heures de transport en moins par semaine, et je travaille mieux sans les interruptions de l'open space.", sophisme: null,
        pourquoi: "Un calcul simple et une expérience personnelle, présentée comme telle." },
      { qui: "Marc", texte: "Mon cousin a essayé le télétravail, il ne faisait plus rien de ses journées. Le télétravail rend les gens paresseux.", sophisme: "generalisation-hative",
        pourquoi: "Un seul cas, celui de son cousin, ne permet pas de conclure sur tous les télétravailleurs." },
      { qui: "Sofia", texte: "Depuis que Léa télétravaille le vendredi, nous avons perdu le contrat Durand : la preuve que ça ne marche pas.", sophisme: "post-hoc",
        pourquoi: "La perte du contrat a suivi le télétravail ; rien ne montre qu'elle en résulte." },
      { qui: "Léa", texte: "D'après le courrier du client, le contrat Durand a été perdu sur le prix. Le vendredi n'y est pour rien.", sophisme: null,
        pourquoi: "Elle répond par un fait vérifiable qui contredit l'explication proposée." },
      { qui: "Marc", texte: "Tu te plains des interruptions de l'open space, toi qui viens bavarder à mon bureau dix fois par jour ? Commence par ne plus nous interrompre.", sophisme: "tu-quoque",
        pourquoi: "Il rejette l'argument de Léa en pointant l'écart entre ce qu'elle dit (les interruptions gênent) et ce qu'elle fait (elle interrompt les autres), sans discuter l'argument lui-même : qu'elle interrompe ou non, les interruptions peuvent la gêner.",
        proche: "Toute attaque contre la personne n'est pas un « toi aussi » : il faut que la réplique oppose ses paroles à ses actes. Lui reprocher ses retards, par exemple, aurait été une attaque personnelle ordinaire." },
      { qui: "Paul", texte: "Le télétravail ne réglera pas tous les problèmes de concentration de l'open space : ce n'est donc pas la peine de l'essayer.", sophisme: "nirvana",
        pourquoi: "Il rejette une amélioration partielle parce qu'elle n'est pas une solution parfaite." },
      { qui: "Sofia", texte: "Ce qui m'inquiète, ce sont les nouveaux : ils apprennent beaucoup en écoutant les conversations au bureau.", sophisme: null,
        pourquoi: "Une objection pertinente, qui porte sur une conséquence réelle de la mesure." },
      { qui: "Léa", texte: "C'est un vrai point. On pourrait fixer les jours de télétravail pour que les nouveaux aient toujours quelqu'un à côté d'eux.", sophisme: null,
        pourquoi: "Elle reconnaît l'objection et y répond : un modèle de discussion honnête." },
      { qui: "Paul", texte: "De toute façon, ceux qui réclameront du télétravail, je m'en souviendrai au moment des augmentations.", sophisme: "ad-baculum",
        pourquoi: "Une menace voilée remplace les raisons : on cède par crainte, pas parce qu'on est convaincu." },
      { qui: "Marc", texte: "Ça, c'est une menace, pas un argument. Et je reconnais que l'exemple de mon cousin ne prouvait rien.", sophisme: null,
        pourquoi: "Dénoncer une menace n'est pas un sophisme, et revenir sur son propre argument faible non plus." },
      { qui: "Sofia", texte: "Proposons un essai de trois mois, avec un point sur les délais et l'accueil des nouveaux à la fin.", sophisme: null,
        pourquoi: "Un essai avec des critères fixés à l'avance : rien de fallacieux." },
      { qui: "Paul", texte: "Va pour l'essai. Je retire ce que j'ai dit sur les augmentations.", sophisme: null,
        pourquoi: "Recevable : il accepte l'essai et retire sa menace." }
    ]
  },
  {
    id: "barbecues",
    titre: "Les barbecues sur les balcons",
    contexte: "Assemblée de copropriété. Mme Garnier demande d'interdire les barbecues sur les balcons ; Hugo et Inès s'y opposent. M. Lemaire préside le conseil syndical.",
    repliques: [
      { qui: "Mme Garnier", texte: "La fumée du barbecue du troisième entre chez moi dès que j'ouvre la fenêtre ; je ne peux plus aérer le dimanche midi.", sophisme: null,
        pourquoi: "Un témoignage direct sur une gêne précise : c'est un élément du débat." },
      { qui: "Hugo", texte: "Avez-vous enfin arrêté de vous plaindre de tous vos voisins ?", sophisme: "question-piege",
        pourquoi: "La question présuppose qu'elle se plaint de tous ses voisins ; répondre « oui » ou « non » revient à l'admettre." },
      { qui: "M. Lemaire", texte: "Le règlement actuel ne dit rien des barbecues ; l'assureur de l'immeuble demande seulement qu'ils ne soient pas au charbon.", sophisme: null,
        pourquoi: "Un rappel des faits utiles à la décision." },
      { qui: "Inès", texte: "On n'a aucune preuve que cette fumée soit nocive : elle est donc sans danger.", sophisme: "ignorance",
        pourquoi: "L'absence de preuve d'un danger n'est pas une preuve d'innocuité : avant de conclure, il faudrait chercher les études existantes, ou mesurer." },
      { qui: "Mme Garnier", texte: "Vous dites qu'on n'a aucune preuve : le voisin du deuxième a prêté son capteur de particules. Pendant les grillades, les relevés sur mon balcon dépassent nettement ceux de la rue.", sophisme: null,
        pourquoi: "Elle apporte une mesure, imparfaite mais réelle, là où Inès affirmait qu'il n'y avait aucune preuve." },
      { qui: "Inès", texte: "Une mesure sur un balcon, ça ne prouve rien : il faudrait un laboratoire agréé, sur une année entière, dans plusieurs immeubles.", sophisme: "poteaux",
        pourquoi: "Une fois la mesure fournie, elle exige une preuve bien plus lourde sans reconnaître qu'on vient de lui en apporter une. On peut discuter la fiabilité du capteur, mais il faut alors le dire et le justifier." },
      { qui: "M. Lemaire", texte: "L'une dit que la fumée est dangereuse, l'autre qu'elle est inoffensive : la vérité est sûrement entre les deux, elle est un peu nocive.", sophisme: "juste-milieu",
        pourquoi: "La vérité ne se trouve pas forcément à mi-chemin : seules des mesures peuvent dire ce qu'il en est." },
      { qui: "Inès", texte: "Entre un petit gril électrique et un grand barbecue à charbon, il existe mille modèles intermédiaires : impossible de tracer une limite, donc on ne peut rien interdire.", sophisme: "continuum",
        pourquoi: "L'absence de frontière nette n'efface pas la différence entre les extrêmes : on peut fixer une limite, même un peu arbitraire." },
      { qui: "Hugo", texte: "Je retire ma question de tout à l'heure, elle était déplacée. Mais l'été, le balcon est la seule pièce extérieure de beaucoup d'entre nous.", sophisme: null,
        pourquoi: "Il retire une attaque et avance un intérêt légitime à prendre en compte." },
      { qui: "Mme Garnier", texte: "Je le comprends. D'après la notice que j'ai apportée, un barbecue électrique fume beaucoup moins qu'un barbecue à charbon : on pourrait n'autoriser que ceux-là.", sophisme: null,
        pourquoi: "Une proposition de compromis, appuyée sur un document vérifiable." },
      { qui: "M. Lemaire", texte: "Le règlement peut fixer une règle précise : barbecues électriques uniquement, et jamais après 22 heures. Une limite a toujours une part d'arbitraire, mais elle reste utile.", sophisme: null,
        pourquoi: "Il répond justement au sophisme du continuum : une limite arbitraire peut être raisonnable." },
      { qui: "Inès", texte: "Je voterai pour, à condition qu'on refasse le point l'an prochain.", sophisme: null,
        pourquoi: "Un accord assorti d'une condition : rien de fallacieux." }
    ]
  },
  {
    id: "vacances",
    titre: "La montagne ou la mer ?",
    contexte: "Quatre amis choisissent leur semaine de vacances : un gîte à la montagne ou une location au bord de la mer.",
    repliques: [
      { qui: "Amina", texte: "D'après les deux annonces, le gîte coûte 60 € de moins par personne pour la semaine.", sophisme: null,
        pourquoi: "Un fait vérifiable, utile à la décision." },
      { qui: "Thomas", texte: "Si un endroit est agréable, il est plein de touristes en août. Le village de la côte est plein de touristes en août : c'est donc qu'il est agréable.", sophisme: "affirmation-consequent",
        pourquoi: "De « si agréable, alors plein » et « plein », on ne peut pas conclure « agréable » : un village peut être plein pour d'autres raisons (il est le seul accessible, ou le moins cher)." },
      { qui: "Julie", texte: "Si on va à la montagne, on fera du sport. Si on choisit la mer, on ne va pas à la montagne : donc on ne fera aucun sport de la semaine.", sophisme: "negation-antecedent",
        pourquoi: "De « si montagne, alors sport » et « pas montagne », on ne peut pas conclure « pas de sport » : on peut faire du sport ailleurs." },
      { qui: "Bastien", texte: "Il y a du kayak et des sentiers côtiers près de la location : on peut faire du sport à la mer aussi.", sophisme: null,
        pourquoi: "Un contre-exemple concret, qui répond exactement au raisonnement précédent." },
      { qui: "Amina", texte: "Chacune des quatre randonnées du topo-guide est facile : les enchaîner toutes les quatre dans la journée sera donc facile aussi.", sophisme: "composition",
        pourquoi: "Ce qui est vrai de chaque partie ne l'est pas forcément du tout : quatre randonnées faciles à la suite font une journée éprouvante." },
      { qui: "Thomas", texte: "On cherche un endroit calme. D'après la météo marine, la mer sera calme toute la semaine : c'est donc là qu'on trouvera le calme qu'on cherche.", sophisme: "equivoque",
        pourquoi: "« Calme » change de sens en cours de route : une mer sans vagues n'est pas un lieu sans bruit ni foule." },
      { qui: "Julie", texte: "Les avis sur le gîte signalent un bruit de route la nuit ; deux personnes sur une trentaine s'en plaignent.", sophisme: null,
        pourquoi: "Elle rapporte un inconvénient avec sa proportion, sans l'exagérer." },
      { qui: "Bastien", texte: "Si vous choisissez la montagne, je vais passer une semaine malheureux, et ce sera votre faute. Vous voulez vraiment me faire ça ?", sophisme: "emotion",
        pourquoi: "Il cherche à culpabiliser les autres au lieu de donner des raisons de préférer la mer.",
        proche: "Ce n'est pas un appel aux conséquences : celui-ci juge une affirmation vraie ou fausse selon ses effets, alors que Bastien ne discute la vérité de rien. Sa préférence est même une vraie raison (Amina le dit ensuite) : ce qui est fautif, c'est d'en faire une culpabilisation." },
      { qui: "Amina", texte: "Tu préfères la mer, et c'est une vraie raison de la choisir. Mais le budget de Thomas est serré.", sophisme: null,
        pourquoi: "Dans un choix de vacances, les préférences de chacun sont des raisons pertinentes : elle les prend en compte sans en faire un chantage." },
      { qui: "Thomas", texte: "C'est vrai, mon budget est serré : 60 € de différence, ça compte pour moi.", sophisme: null,
        pourquoi: "Une contrainte réelle, exprimée simplement." },
      { qui: "Julie", texte: "Et si on prenait la montagne cette année et la mer l'an prochain ?", sophisme: null,
        pourquoi: "Une proposition qui tient compte des deux préférences." },
      { qui: "Bastien", texte: "D'accord, à condition de réserver la mer dès maintenant pour l'an prochain.", sophisme: null,
        pourquoi: "Un accord avec une condition : rien de fallacieux." }
    ]
  },
  {
    id: "football",
    titre: "Sélectionner les enfants dès 8 ans ?",
    contexte: "Réunion d'un club de football amateur. Gilles, le président, veut former des équipes par niveau dès 8 ans ; Sandrine, mère d'un joueur, s'y oppose. Mehdi est éducateur au club.",
    repliques: [
      { qui: "Sandrine", texte: "Mon fils de 8 ans rentre en pleurant quand il ne joue que cinq minutes. Pensez aux larmes de ces enfants avant de voter contre.", sophisme: "emotion",
        pourquoi: "Son témoignage était recevable, mais la phrase finale culpabilise ceux qui ne sont pas d'accord au lieu de dire pourquoi des temps de jeu égaux vaudraient mieux : l'émotion remplace la raison." },
      { qui: "Gilles", texte: "Tous les vrais clubs sélectionnent leurs joueurs dès le plus jeune âge.", sophisme: null,
        pourquoi: "Une affirmation générale, discutable, mais pas encore un sophisme : on peut la vérifier en cherchant des contre-exemples." },
      { qui: "Sandrine", texte: "Le club de Saint-Martin ne fait aucune sélection avant 12 ans, et trois de ses anciens joueurs sont aujourd'hui en centre de formation.", sophisme: null,
        pourquoi: "Un contre-exemple précis, ce qui est la bonne façon de mettre à l'épreuve une généralisation." },
      { qui: "Gilles", texte: "Saint-Martin n'est pas un vrai club, c'est une garderie avec des ballons.", sophisme: "vrai-ecossais",
        pourquoi: "Face au contre-exemple, il redéfinit « vrai club » pour en exclure Saint-Martin et sauver sa généralisation." },
      { qui: "Mehdi", texte: "Dans les formations d'éducateur que j'ai suivies, on recommande de faire jouer tous les enfants à cet âge : beaucoup progressent tard, et on ne peut pas savoir lesquels.", sophisme: null,
        pourquoi: "Une expertise pertinente, accompagnée de sa raison : l'autorité porte sur son domaine." },
      { qui: "Gilles", texte: "Et le parking du club, il n'est toujours pas refait ! Voilà ce dont on devrait parler.", sophisme: "hareng-rouge",
        pourquoi: "Il change de sujet au lieu de répondre à l'argument de l'éducateur." },
      { qui: "Sandrine", texte: "Un célèbre chef cuisinier, grand amateur de football, a dit à la télévision qu'il faut sélectionner dès 6 ans : ça devrait vous convaincre.", sophisme: "autorite",
        pourquoi: "La notoriété de ce chef ne fait pas de lui un spécialiste de la formation des enfants." },
      { qui: "Mehdi", texte: "Aimer le football ne fait pas de lui un spécialiste de la formation. Regardons plutôt ce qui se passe dans notre club.", sophisme: null,
        pourquoi: "Il conteste à juste titre la compétence de l'autorité invoquée, puis revient aux faits." },
      { qui: "Gilles", texte: "Les équipes qui jouent le plus de matchs sont celles qui gagnent le plus de trophées : faisons jouer les meilleurs plus souvent, et on gagnera.", sophisme: "correlation",
        pourquoi: "Les équipes qui gagnent jouent plus de matchs parce qu'elles avancent dans les compétitions : rien ne montre que jouer davantage soit la cause de leurs victoires." },
      { qui: "Gilles", texte: "L'idée que la sélection précoce n'aide pas à repérer les talents ne peut pas être vraie : sinon, tout notre système de recrutement n'aurait servi à rien.", sophisme: "consequences",
        pourquoi: "Il rejette une affirmation parce que ses conséquences lui déplaisent, sans examiner les preuves." },
      { qui: "Mehdi", texte: "Je propose des groupes par niveau à l'entraînement, mais des temps de jeu égaux en match.", sophisme: null,
        pourquoi: "Une proposition qui répond aux deux préoccupations." },
      { qui: "Gilles", texte: "Je n'y crois pas trop, mais essayons jusqu'à la fin de la saison.", sophisme: null,
        pourquoi: "Sceptique, mais prêt à essayer : rien de fallacieux." }
    ]
  },
  {
    id: "bibliotheque",
    titre: "La bibliothèque ouverte le dimanche",
    contexte: "Conseil municipal. Faut-il ouvrir la bibliothèque le dimanche ? Fatou, habitante, est pour ; René, conseiller, est contre. Élodie dirige la bibliothèque, Yann est adjoint à la culture.",
    repliques: [
      { qui: "Fatou", texte: "Je travaille en semaine jusqu'à 19 heures, comme beaucoup de parents de l'école, et le samedi la bibliothèque est bondée. Le dimanche serait le seul moment calme pour y aller avec mes enfants.", sophisme: null,
        pourquoi: "Un besoin concret, présenté comme le sien et celui d'autres parents : recevable." },
      { qui: "René", texte: "L'ouverture le dimanche, c'est une idée née dans les grandes chaînes de magasins pour vendre plus : elle n'a rien à faire dans un service public.", sophisme: "genetique",
        pourquoi: "Il juge l'idée d'après son origine supposée, sans examiner ses effets pour une bibliothèque." },
      { qui: "Élodie", texte: "Dans notre réseau, les trois bibliothèques déjà ouvertes le dimanche accueillent ce jour-là plus de familles que n'importe quel autre jour, d'après leurs bilans annuels.", sophisme: null,
        pourquoi: "Des données pertinentes et sourcées, présentées par une professionnelle du domaine." },
      { qui: "René", texte: "C'est aussi ce que réclame le collectif « Libérons le dimanche », dont les dirigeants ont été condamnés pour fraude : voilà avec qui vous voulez faire cause commune.", sophisme: "association",
        pourquoi: "Il discrédite l'idée parce que des personnes jugées détestables la défendent aussi, et non par ses défauts propres." },
      { qui: "Yann", texte: "Le vrai sujet, c'est le coût : deux agents payés double le dimanche, soit environ 18 000 € par an d'après le service du personnel.", sophisme: null,
        pourquoi: "Une objection chiffrée et sourcée, qui porte sur le fond." },
      { qui: "René", texte: "Je cite le compte rendu de l'an dernier, où Mme Élodie déclarait : « Ouvrir le dimanche épuiserait l'équipe… » Je m'arrête là, la suite n'a pas d'importance : elle est donc contre.", sophisme: "hors-contexte",
        pourquoi: "Il coupe la phrase à dessein. La suite pouvait en changer le sens, ce que la réplique suivante confirme." },
      { qui: "Élodie", texte: "Ma phrase se terminait par « … sans recrutement supplémentaire ». Avec deux agents de plus, l'équipe ne serait pas épuisée.", sophisme: null,
        pourquoi: "Elle rétablit le contexte de sa citation : c'est la bonne réponse." },
      { qui: "Yann", texte: "La culture, c'est la littérature et les beaux-arts. Les bandes dessinées et les jeux vidéo que les familles emprunteraient le dimanche n'en font pas partie : ouvrir ce jour-là ne servirait donc pas la mission culturelle de la bibliothèque.", sophisme: "definition-persuasive",
        pourquoi: "Il restreint le sens du mot « culture » pour en exclure ce qu'il veut écarter, tout en gardant son prestige." },
      { qui: "René", texte: "Ouvrir la bibliothèque le dimanche ou supprimer le repos dominical de tous les salariés de la ville, c'est la même chose : dans les deux cas, on fait travailler des gens le dimanche.", sophisme: "fausse-equivalence",
        pourquoi: "Deux agents d'un côté, tous les salariés de la ville de l'autre : un trait commun ne rend pas les deux mesures équivalentes." },
      { qui: "Élodie", texte: "Deux collègues se sont déjà portées volontaires, à condition d'avoir un jour de repos en semaine.", sophisme: null,
        pourquoi: "Une information concrète, qui répond à l'objection." },
      { qui: "Yann", texte: "Je propose un essai le premier dimanche de chaque mois, avec un comptage des entrées.", sophisme: null,
        pourquoi: "Un essai mesurable : rien de fallacieux." },
      { qui: "René", texte: "Faites votre essai. Mais après un dimanche par mois, ce sera tous les dimanches, puis les jours fériés, et bientôt les agents n'auront plus un seul jour de repos.", sophisme: "pente-glissante",
        pourquoi: "Il prédit une suite de conséquences de plus en plus graves sans en justifier aucune : un essai d'un dimanche par mois, avec des volontaires qui gardent un jour de repos en semaine, n'y mène pas." }
    ]
  },
  {
    id: "marche",
    titre: "Une rue piétonne le jour du marché",
    contexte: "Réunion de l'association des commerçants. Faut-il fermer la rue du marché aux voitures le samedi matin ? Antoine, habitant, est pour ; Léon, boulanger, est contre. Maryse est fleuriste, Mme Benali élue de quartier.",
    repliques: [
      { qui: "Mme Benali", texte: "La proposition : fermer la rue aux voitures le samedi de 8 heures à 14 heures. Les livraisons resteraient possibles avant 8 heures.", sophisme: null,
        pourquoi: "Un exposé précis de la proposition, ce qui évite les malentendus." },
      { qui: "Léon", texte: "Je ne peux pas savoir comment viennent mes clients du samedi, mais beaucoup me disent se garer devant la boutique.", sophisme: null,
        pourquoi: "Il présente un indice limité en reconnaissant lui-même ses limites." },
      { qui: "Antoine", texte: "Les rues piétonnes font gagner les commerces, baisser la pollution, revenir les oiseaux, diminuer la criminalité, monter la valeur des logements, disparaître les accidents, venir les touristes, rendre les gens plus heureux… et je pourrais en citer vingt autres.", sophisme: "brandolini",
        pourquoi: "Une avalanche d'affirmations non étayées, impossibles à vérifier une à une dans le temps du débat." },
      { qui: "Maryse", texte: "On ne peut pas vérifier tout ça ce soir. Concentrons-nous sur un seul point : la fréquentation des commerces.", sophisme: null,
        pourquoi: "La bonne réponse à un mitraillage : ramener le débat à un point vérifiable." },
      { qui: "Antoine", texte: "Parmi la centaine de commerces fermés en ville depuis dix ans, j'en ai repéré quatre groupés autour du carrefour du Marché, le plus fréquenté par les voitures : la circulation fait fermer les commerces.", sophisme: "tireur-elite",
        pourquoi: "Il repère après coup un regroupement parmi des fermetures dispersées dans toute la ville, et l'interprète comme un effet, sans tenir compte des autres." },
      { qui: "Léon", texte: "Ce carrefour est aussi celui qui compte le plus de commerces : il est normal d'y voir plus de fermetures.", sophisme: null,
        pourquoi: "Il propose une explication plus simple du regroupement : c'est une objection pertinente." },
      { qui: "Maryse", texte: "La rue piétonne est une bonne idée, parce qu'une rue sans voitures vaut mieux qu'une rue avec des voitures.", sophisme: "petition-principe",
        pourquoi: "La prémisse redit la conclusion sous une autre forme : rien n'est démontré." },
      { qui: "Mme Benali", texte: "Une ville voisine a compté les visiteurs de son marché avant et après l'avoir rendu piéton. Je peux demander ses chiffres et sa méthode.", sophisme: null,
        pourquoi: "Elle propose de s'appuyer sur une mesure comparable, en vérifiant la méthode." },
      { qui: "Léon", texte: "Antoine a mitraillé vingt arguments sans preuve : sa position est donc fausse, la rue piétonne ne marchera pas.", sophisme: "sophisme-sophisme",
        pourquoi: "Qu'un argument soit mauvais ne rend pas sa conclusion fausse : la rue piétonne peut marcher ou non, pour d'autres raisons." },
      { qui: "Antoine", texte: "Tu as raison, j'en ai trop accumulé. Mais ça ne règle pas la question : il nous faut des chiffres.", sophisme: null,
        pourquoi: "Il reconnaît un défaut de forme sans abandonner sa position, et demande des preuves : recevable." },
      { qui: "Maryse", texte: "Testons trois samedis, en comptant les passants et les ventes, et comparons avec les mêmes samedis de l'an dernier.", sophisme: null,
        pourquoi: "Un essai avec un point de comparaison : la bonne méthode." },
      { qui: "Léon", texte: "Vu comme ça, d'accord. Mais si mes ventes baissent nettement, on arrête.", sophisme: null,
        pourquoi: "Un accord avec un critère d'arrêt : rien de fallacieux." }
    ]
  }
];

// ===================== Réparer l'argument =====================
// Un argument fautif (sophisme s) et quatre réécritures :
//   rep    : vraie réparation, qui garde la conclusion et corrige le raisonnement [texte, pourquoi]
//   autre  : garde la conclusion mais commet un autre sophisme [texte, id du sophisme]
//   acc    : simple accusation de sophisme, qui ne répare rien
//   concl  : change de conclusion pour échapper au défaut
// Situations fictives.

const NIVEAU_1_REPARATIONS = ["ad-hominem", "tu-quoque", "popularite", "tradition", "nature", "emotion", "ad-baculum", "homme-de-paille", "faux-dilemme", "generalisation-hative",
  "post-hoc", "pente-glissante", "autorite", "nirvana", "vrai-ecossais", "composition", "ignorance", "cherry-picking", "hareng-rouge", "brandolini"];
const REPARATIONS = [
  { s: "ad-hominem", arg: "Ne suis pas son projet de budget pour le club : il a raté son bac.",
    rep: ["Ne suis pas son projet de budget : il oublie l'assurance des locaux, 900 € par an, et il est donc en déficit.", "La critique porte sur le contenu du budget, ce qui peut réellement le mettre en défaut."],
    autre: ["Ne suis pas son projet de budget : huit des neuf membres du bureau l'ont jugé mauvais dès la première lecture.", "popularite"],
    acc: "Son bac n'a rien à voir avec la qualité d'un budget : ton reproche vise la personne, pas les chiffres qu'elle présente.",
    concl: "Il a raté son bac, c'est vrai, mais je n'ai pas lu son projet de budget : il est peut-être bon, je te laisse en juger." },
  { s: "tu-quoque", arg: "Tu me dis de ranger mon téléphone pendant les repas, alors que tu passes tes soirées sur le tien : ton conseil ne vaut rien.",
    rep: ["Ton conseil ne me concerne pas vraiment : je ne regarde mon téléphone à table que pour les appels d'astreinte, une fois par semaine.", "La réponse porte sur le bien-fondé du conseil dans son cas, et non sur la conduite de celui qui le donne."],
    autre: ["Ton conseil ne vaut rien : chez nous, depuis trois générations, le téléphone reste sur la table pendant les repas.", "tradition"],
    acc: "Mes soirées sur le téléphone ne rendent pas mon conseil mauvais : tu réponds à ma conduite, pas à ce que je te conseille.",
    concl: "Tu passes aussi beaucoup de temps sur ton téléphone le soir : rangeons-les tous les deux pendant les repas, et n'en parlons plus." },
  { s: "association", arg: "Ne votons pas pour la réduction de l'éclairage nocturne : c'est ce que réclame un groupuscule extrémiste.",
    rep: ["Ne réduisons pas l'éclairage nocturne des passages souterrains : la police municipale y a relevé la moitié des agressions de l'an dernier, de nuit.", "Le refus s'appuie sur une conséquence de la mesure elle-même, et non sur ceux qui la défendent."],
    autre: ["Ne votons pas pour la réduction de l'éclairage nocturne : depuis que la ville existe, ses rues sont éclairées toute la nuit.", "tradition"],
    acc: "Qu'un groupuscule extrémiste réclame aussi cette mesure ne dit rien de ses effets : l'argument vise ceux qui la défendent, pas la mesure.",
    concl: "Ce groupuscule extrémiste réclame la mesure, c'est un fait ; elle peut quand même être bonne, et je ne sais pas encore quoi voter." },
  { s: "autorite", arg: "Ce matelas soigne le mal de dos : un champion de tennis l'affirme dans la publicité.",
    rep: ["Ce matelas soulage le mal de dos : dans un essai tiré au sort, ses utilisateurs souffraient moins que les autres après trois mois.", "Une étude comparative remplace le témoignage d'une célébrité hors de son domaine."],
    autre: ["Ce matelas soigne le mal de dos : il s'en vend plus de 3 000 par mois dans le pays, et il est en tête des ventes de literie depuis deux ans.", "popularite"],
    acc: "Un champion de tennis n'est pas médecin : son avis sur le mal de dos ne vaut pas plus que celui d'un autre client.",
    concl: "Ce champion de tennis aime visiblement son matelas, et il dort sans doute très bien dessus après ses longues journées d'entraînement." },
  { s: "popularite", arg: "Cette crème anti-rides est efficace : c'est la plus vendue du pays.",
    rep: ["Cette crème atténue les rides : dans un essai en double aveugle, les rides mesurées ont diminué davantage qu'avec une crème neutre.", "Une mesure contrôlée remplace le nombre d'acheteurs, qui ne dit rien de l'efficacité."],
    autre: ["Cette crème anti-rides est efficace : ses quinze ingrédients sont tous d'origine naturelle, sans conservateur ni parfum de synthèse.", "nature"],
    acc: "Le nombre de personnes qui achètent une crème ne dit rien de son effet sur les rides : on peut très bien vendre beaucoup d'un produit inutile.",
    concl: "Cette crème est très populaire : on la trouve dans toutes les pharmacies du pays, et beaucoup de gens l'offrent en cadeau." },
  { s: "tradition", arg: "Il faut garder la réunion du lundi à 8 heures : on l'a toujours faite à cette heure-là.",
    rep: ["Il faut garder la réunion du lundi à 8 heures : c'est le seul créneau où les équipes de nuit et de jour sont présentes en même temps.", "La raison invoquée est une utilité actuelle, et non l'ancienneté de l'habitude."],
    autre: ["Il faut garder la réunion à 8 heures : sinon, on finira par ne plus faire de réunion du tout, et l'équipe se désorganisera.", "pente-glissante"],
    acc: "Avoir toujours fait la réunion à 8 heures n'est pas une raison de la garder : une habitude peut être ancienne et mauvaise.",
    concl: "On a toujours fait la réunion du lundi à 8 heures ; on pourrait aussi la déplacer, je n'ai pas vraiment d'avis sur la question." },
  { s: "nature", arg: "Ce sirop à base de plantes est sans danger pour les enfants : il est entièrement naturel.",
    rep: ["Ce sirop est sans danger pour les enfants aux doses indiquées : ses effets indésirables ont été étudiés chez l'enfant et sont rares et bénins.", "La sécurité repose sur des données de tolérance, pas sur l'origine naturelle des ingrédients."],
    autre: ["Ce sirop est sans danger pour les enfants : sa recette se transmet depuis le XIXe siècle, de grand-mère en petits-enfants.", "tradition"],
    acc: "Bien des plantes sont toxiques, la digitale ou le laurier-rose par exemple : être naturel ne garantit pas d'être sans danger.",
    concl: "Ce sirop est fabriqué à partir de plantes cueillies dans la région, et son flacon en verre brun porte une jolie étiquette dessinée à la main." },
  { s: "emotion", arg: "Il faut acheter ce détecteur de fumée : imaginez vos enfants pris au piège dans les flammes.",
    rep: ["Il faut un détecteur de fumée : il donne l'alerte dès les premières fumées, même la nuit, quand tout le monde dort.", "Le danger est décrit par ses mécanismes, sans chercher à effrayer pour emporter l'accord."],
    autre: ["Il faut acheter ce détecteur de fumée : dans notre rue, quatorze maisons sur quinze en sont déjà équipées.", "popularite"],
    acc: "Décrire des enfants pris au piège des flammes cherche à faire peur, pas à montrer que ce détecteur est utile.",
    concl: "Les incendies domestiques sont terrifiants, surtout quand ils surviennent la nuit, pendant que toute la famille dort." },
  { s: "consequences", arg: "Mon équipe ne peut pas avoir commis d'erreur de calcul dans ce dossier : sinon, tout le projet serait à refaire.",
    rep: ["Mon équipe n'a pas fait d'erreur de calcul : un second ingénieur a tout refait indépendamment et trouve les mêmes résultats.", "Une vérification indépendante remplace le refus d'envisager une conséquence désagréable."],
    autre: ["Mon équipe ne peut pas s'être trompée : elle a toujours rendu des calculs justes jusqu'ici, donc elle ne se trompera jamais.", "generalisation-hative"],
    acc: "Qu'une erreur oblige à tout refaire ne la rend pas moins probable : les conséquences d'une erreur ne disent pas si elle a eu lieu.",
    concl: "Si mon équipe s'est trompée dans ce dossier, tout le projet est à refaire, et je préfère ne pas imaginer la réaction du client." },
  { s: "genetique", arg: "La semaine de quatre jours est une mauvaise idée : elle a été inventée par un patron qui voulait faire de la publicité à son entreprise.",
    rep: ["La semaine de quatre jours ne convient pas à notre accueil : il doit ouvrir cinq jours, et nos effectifs ne couvrent pas le cinquième.", "L'objection porte sur les effets de la mesure dans ce cas précis, et non sur son origine."],
    autre: ["La semaine de quatre jours est une mauvaise idée : avec elle, on finira par ne plus travailler que trois jours, puis deux.", "pente-glissante"],
    acc: "Qu'un patron ait inventé cette idée pour sa publicité ne dit rien de ses effets : tu juges son origine, pas la mesure.",
    concl: "La semaine de quatre jours a une origine publicitaire : un patron l'a lancée pour faire parler de son entreprise dans les journaux." },
  { s: "ad-baculum", arg: "Tu vas soutenir mon projet en réunion, sinon je ne t'aiderai plus pour tes dossiers.",
    rep: ["Soutiens mon projet en réunion : il réduit de moitié les délais de livraison, et tes clients s'en plaignent depuis des mois.", "Une raison qui concerne l'intérêt du projet remplace la menace."],
    autre: ["Soutiens mon projet en réunion : sur les douze personnes de l'équipe, onze l'ont déjà soutenu, et tu serais le seul à t'y opposer.", "popularite"],
    acc: "Ta menace ne dit rien de la valeur de ton projet : tu cherches à me faire céder, pas à me convaincre.",
    concl: "Fais comme tu veux en réunion ; de mon côté, je ne t'aiderai plus pour tes dossiers, j'ai déjà assez de travail avec les miens." },
  { s: "homme-de-paille", arg: "Tu proposes de limiter les écrans à une heure par jour pour les enfants ? Donc tu veux les priver de toute technologie et en faire des marginaux.",
    rep: ["Une limite d'une heure par jour est trop basse : les devoirs de collège demandent déjà souvent plus d'une heure d'ordinateur.", "L'objection porte sur la proposition réelle (une heure par jour), et non sur une caricature."],
    autre: ["Ta proposition ne vaut rien : tu passes toi-même trois ou quatre heures par soir devant ton écran, et tu voudrais en priver les enfants.", "tu-quoque"],
    acc: "Personne n'a parlé de priver les enfants de toute technologie : tu déformes sa proposition pour la rendre plus facile à attaquer.",
    concl: "Les enfants ont besoin de technologie aujourd'hui, et je ne sais pas trop combien d'heures d'écran par jour seraient raisonnables." },
  { s: "hareng-rouge", arg: "On me reproche le retard du chantier de l'école ? Parlons plutôt de la propreté des rues, qui s'est beaucoup améliorée.",
    rep: ["Le chantier de l'école a trois mois de retard : l'entreprise de charpente a fait faillite, et la nouvelle s'est engagée à livrer en mars.", "La réponse porte enfin sur la question posée : le retard et ses causes."],
    autre: ["Le retard ? Vous préférez donc qu'on bâcle le chantier pour gagner trois mois, et que le toit de l'école s'effondre un jour sur les enfants ?", "homme-de-paille"],
    acc: "La propreté des rues n'a rien à voir avec le chantier de l'école : vous changez de sujet au lieu de répondre sur le retard.",
    concl: "La propreté des rues s'est beaucoup améliorée cette année, et les habitants du quartier de l'école me le disent souvent au marché." },
  { s: "question-piege", arg: "Pourquoi as-tu encore oublié de payer la facture d'électricité ce mois-ci ?",
    rep: ["La facture d'électricité de ce mois-ci n'apparaît pas sur le relevé : l'as-tu payée ?", "La question ne présuppose plus ce qui reste à établir : elle demande d'abord le fait."],
    autre: ["Tu as oublié la facture : je n'ai trouvé aucun reçu dans le tiroir ni dans tes courriels, c'en est la preuve.", "ignorance"],
    acc: "Ta question suppose que j'ai oublié de payer, ce que tu n'as jamais vérifié : y répondre, c'est déjà l'admettre.",
    concl: "Il faudrait penser à payer la facture d'électricité ce mois-ci ; je ne sais plus lequel de nous deux s'en occupe d'habitude." },
  { s: "poteaux", arg: "Tu voulais une preuve que le nouveau logiciel fait gagner du temps ? Ce test chronométré ne compte pas : il faudrait le refaire sur six mois avec toute l'équipe.",
    rep: ["Ton test montre un gain de temps à la saisie, je l'accepte ; pour conclure à un gain global, il faudrait aussi mesurer la relecture.", "Il reconnaît que la preuve demandée a été fournie, puis justifie précisément ce qui manque encore."],
    autre: ["Ton test chronométré ne compte pas : tu es payé par l'éditeur du logiciel depuis deux ans, et tu as tout intérêt à ce qu'il soit adopté.", "ad-hominem"],
    acc: "Tu réclames une nouvelle preuve chaque fois qu'on t'en apporte une : tu changes les règles pour ne jamais avoir tort.",
    concl: "D'accord, le nouveau logiciel fait gagner du temps : je retire ce que j'ai dit, et n'en parlons plus." },
  { s: "brandolini", arg: "Ce restaurant est le pire de la ville : la serveuse était lente, la musique trop forte, les prix exagérés, le parking trop loin, les chaises inconfortables, le menu trop court, la lumière trop vive, et je pourrais continuer.",
    rep: ["Ce restaurant est le pire que j'aie essayé en ville : deux plats sur trois arrivés froids, et un plat facturé que nous n'avions pas pris.", "Deux faits précis et vérifiables remplacent une liste de griefs impossibles à examiner."],
    autre: ["Ce restaurant est le pire de la ville : mes huit collègues y sont allés ce mois-ci, et aucun n'y retournera.", "popularite"],
    acc: "Une longue liste de petits reproches n'en fait pas un grave : tu accumules les détails pour impressionner, sans rien démontrer.",
    concl: "Je n'ai pas aimé ma soirée dans ce restaurant, voilà tout ; d'autres clients y passent sans doute de très bons moments." },
  { s: "faux-dilemme", arg: "Soit on achète la voiture neuve, soit on ne part plus jamais en vacances.",
    rep: ["Il nous faut une voiture fiable : la nôtre est tombée trois fois en panne cette année. Neuve ou d'occasion, peu importe.", "Le raisonnement part d'un besoin réel et laisse ouvertes les autres options."],
    autre: ["Il faut acheter la voiture neuve : dans notre rue, sept voisins sur dix ont changé de voiture l'an dernier.", "popularite"],
    acc: "Acheter une voiture neuve ou renoncer aux vacances : il existe bien d'autres possibilités, que tu passes sous silence.",
    concl: "On pourrait aussi louer une voiture pour les vacances, ou partir en train ; on verra bien le moment venu, rien ne presse." },
  { s: "juste-milieu", arg: "Le vendeur dit que la maison vaut 400 000 €, l'acheteur 300 000 € : elle vaut donc 350 000 €.",
    rep: ["La maison vaut environ 350 000 € : c'est le prix moyen au mètre carré des cinq ventes comparables du quartier cette année.", "L'estimation vient de données de marché, et non du point médian entre deux prétentions intéressées."],
    autre: ["La maison vaut 350 000 € : un ami de l'acheteur, professeur de mathématiques, a refait le calcul et en est certain.", "autorite"],
    acc: "Couper la poire en deux ne donne pas la valeur d'une maison : le milieu entre deux prix peut être aussi faux que chacun d'eux.",
    concl: "Le vendeur et l'acheteur pourraient s'entendre à 350 000 €, ou à un autre prix : c'est à eux de négocier, pas à moi." },
  { s: "fausse-analogie", arg: "Un employé, c'est comme une machine : il suffit de l'entretenir régulièrement pour qu'il produise toujours autant.",
    rep: ["Un employé reste plus productif s'il prend ses congés : dans notre service, les arrêts maladie baissent l'année qui suit des congés pris en entier.", "Le constat porte sur les employés eux-mêmes, sans transférer des propriétés d'une machine."],
    autre: ["Un employé produit toujours autant s'il est bien traité : c'est ce que répètent les deux cents managers interrogés par notre fédération professionnelle.", "popularite"],
    acc: "Un employé n'est pas une machine : il se fatigue, se lasse, change d'emploi, et la comparaison oublie tout ce qui les distingue.",
    concl: "Les machines doivent être entretenues régulièrement, sinon elles tombent en panne au pire moment, et les réparations coûtent cher." },
  { s: "fausse-equivalence", arg: "Oublier de rendre un livre à la bibliothèque ou voler dans un magasin, c'est pareil : dans les deux cas, on garde ce qui ne nous appartient pas.",
    rep: ["Oublier de rendre un livre est un tort, bien moindre qu'un vol : on prive les autres lecteurs, d'où la pénalité de retard.", "Le tort est reconnu pour lui-même, sans être assimilé à une faute bien plus grave."],
    autre: ["Oublier de rendre un livre, c'est grave : aujourd'hui un livre, demain un vol, après-demain un cambriolage.", "pente-glissante"],
    acc: "Oublier un livre et voler dans un magasin n'ont ni la même intention ni la même gravité : les mettre sur le même plan est trompeur.",
    concl: "Voler dans un magasin est un délit puni par la loi, et oublier de rendre un livre à la bibliothèque coûte parfois une petite amende." },
  { s: "nirvana", arg: "Ce casque de vélo ne protège pas de tous les accidents : autant ne pas le porter.",
    rep: ["Ce casque ne protège pas de tout, mais il réduit le risque de blessure grave à la tête : il vaut donc la peine d'être porté.", "La solution est jugée sur ce qu'elle améliore, et non comparée à une protection parfaite qui n'existe pas."],
    autre: ["Pas besoin de casque : mon grand-père a fait du vélo soixante ans sans en porter, et sans le moindre accident.", "generalisation-hative"],
    acc: "Aucune protection n'est parfaite : rejeter le casque parce qu'il ne protège pas de tout, c'est exiger l'impossible.",
    concl: "Aucun casque de vélo ne protège de tous les accidents ; chacun fait comme il veut, et moi je ne sais pas si je vais le porter." },
  { s: "post-hoc", arg: "J'ai changé de coiffeur, et le lendemain j'ai décroché l'emploi : ce nouveau coiffeur me porte chance.",
    rep: ["J'ai décroché cet emploi parce que j'avais préparé l'entretien : la recruteuse m'a dit avoir retenu ma présentation du dossier.", "La cause invoquée est appuyée par une information directe, et non par une simple succession."],
    autre: ["Ce coiffeur porte chance : sur la vingtaine de clients que je connais chez lui, presque tous disent que leurs affaires vont mieux depuis.", "popularite"],
    acc: "Avoir changé de coiffeur la veille ne montre pas que le coiffeur y est pour quelque chose : ce qui précède n'est pas forcément une cause.",
    concl: "J'ai changé de coiffeur la veille de mon entretien d'embauche, et ma nouvelle coupe me plaît beaucoup plus que l'ancienne." },
  { s: "correlation", arg: "Les élèves qui dorment le plus ont les meilleures notes : dormir davantage améliore donc les résultats.",
    rep: ["Dormir davantage améliore les résultats : des classes tirées au sort pour commencer une heure plus tard ont dormi plus et eu de meilleures notes.", "Une expérience avec tirage au sort écarte les facteurs communs (motivation, milieu familial) qui pouvaient expliquer le lien observé."],
    autre: ["Dormir davantage améliore les résultats : les quarante professeurs du lycée en sont convaincus, et ils le répètent aux parents à chaque réunion.", "popularite"],
    acc: "Les bons élèves dorment peut-être plus pour une autre raison, un emploi du temps plus léger par exemple : un lien ne prouve pas une cause.",
    concl: "Les élèves qui dorment le plus ont les meilleures notes ; c'est un constat curieux, et je ne sais pas trop quoi en penser." },
  { s: "pente-glissante", arg: "Si on autorise les chiens dans le parc, bientôt il y aura des chevaux, puis des vaches, et le parc deviendra une ferme.",
    rep: ["Autoriser les chiens au parc demande des poubelles adaptées : au parc voisin, faute d'équipement, les déjections ont triplé en un an.", "La conséquence annoncée est directe et appuyée sur un exemple, sans chaîne d'étapes imaginaires."],
    autre: ["N'autorisons pas les chiens : depuis son ouverture en 1920, ce parc a toujours été interdit aux animaux, et ses habitués y sont attachés.", "tradition"],
    acc: "Rien ne permet de passer des chiens aux chevaux puis aux vaches : chaque étape de ton enchaînement est supposée, jamais montrée.",
    concl: "Les chevaux et les vaches n'ont rien à faire dans un parc municipal ; pour les chiens, je n'ai pas d'avis, faites comme vous voulez." },
  { s: "tireur-elite", arg: "Les trois dernières pannes de la photocopieuse ont eu lieu un mardi : le mardi lui porte malheur.",
    rep: ["La photocopieuse tombe plus souvent en panne le mardi : douze des vingt pannes de l'année, le jour où l'on imprime les fiches de paie.", "Le lien est établi sur toutes les pannes de l'année, et non sur les trois dernières repérées après coup, avec un mécanisme plausible."],
    autre: ["Le mardi porte malheur à la photocopieuse : le technicien de maintenance, qui répare ces machines depuis vingt-cinq ans, en est persuadé.", "autorite"],
    acc: "Trois pannes un mardi peuvent très bien tenir du hasard : tu remarques les coïncidences et oublies les pannes des autres jours.",
    concl: "La photocopieuse est souvent en panne ces derniers temps, et le technicien met toujours une semaine à venir la réparer." },
  { s: "cause-unique", arg: "Si les élèves ont de moins bons résultats en lecture, c'est uniquement à cause des téléphones portables.",
    rep: ["Les téléphones jouent sans doute un rôle dans la baisse en lecture, parmi d'autres facteurs, comme le sommeil ou le temps de lecture.", "Le facteur est conservé, mais à sa place parmi les autres."],
    autre: ["C'est la faute des téléphones : depuis leur arrivée dans les poches des collégiens, vers 2010, les résultats en lecture n'ont cessé de baisser.", "post-hoc"],
    acc: "Une baisse des résultats en lecture a sûrement plusieurs causes : n'en retenir qu'une seule simplifie à l'excès.",
    concl: "Les élèves passent beaucoup de temps sur leur téléphone, le soir comme le week-end, et beaucoup d'enseignants s'en inquiètent." },
  { s: "generalisation-hative", arg: "Les deux stagiaires de l'an dernier étaient en retard tous les matins : les stagiaires ne sont jamais ponctuels.",
    rep: ["Les deux stagiaires de l'an dernier étaient souvent en retard : précisons les horaires au prochain dès le premier jour.", "La conclusion reste à la mesure des deux cas observés, sans les étendre à tous les stagiaires."],
    autre: ["Les stagiaires ne sont jamais ponctuels : demande à n'importe qui dans l'entreprise, tout le monde te le dira.", "popularite"],
    acc: "Deux stagiaires ne disent rien de tous les autres : tu tires une règle générale de deux cas seulement.",
    concl: "Nos deux derniers stagiaires arrivaient en retard tous les matins ; espérons que ceux de cette année seront plus ponctuels." },
  { s: "vrai-ecossais", arg: "Aucun vrai cuisinier n'utilise de bouillon en cube. — Le chef du restaurant étoilé d'à côté en utilise. — Alors ce n'est pas un vrai cuisinier.",
    rep: ["Beaucoup de cuisiniers préfèrent un bouillon maison, plus savoureux ; certains, même réputés, utilisent du bouillon en cube.", "La généralisation est corrigée face au contre-exemple, au lieu de redéfinir « vrai cuisinier »."],
    autre: ["Aucun vrai cuisinier n'utilise de bouillon en cube : un vrai bouillon se fait avec des os et des légumes, comme le veut la nature.", "nature"],
    acc: "Exclure ce chef des « vrais cuisiniers » dès qu'il contredit ta règle, c'est rendre ta règle impossible à démentir.",
    concl: "Ce chef étoilé utilise du bouillon en cube ; chacun cuisine comme il l'entend, et je ne vais pas lui donner de leçons." },
  { s: "composition", arg: "Chaque ingrédient de ce gâteau est délicieux : le gâteau sera forcément délicieux.",
    rep: ["Ce gâteau a de bonnes chances d'être délicieux : la recette a été testée plusieurs fois, et ses ingrédients sont de qualité.", "C'est la recette elle-même, déjà éprouvée, qui justifie la conclusion, et non la seule qualité de chaque ingrédient."],
    autre: ["Ce gâteau sera délicieux : ma grand-mère le prépare exactement de cette façon depuis cinquante ans, à chaque anniversaire de la famille.", "tradition"],
    acc: "Des ingrédients délicieux séparément peuvent donner un mélange raté : ce qui vaut pour chaque partie ne vaut pas forcément pour le tout.",
    concl: "Chaque ingrédient de ce gâteau est délicieux pris séparément : le beurre, le chocolat, les noisettes et même la farine de la ferme." },
  { s: "cherry-picking", arg: "Notre newsletter marche très bien : regardez ces trois numéros qui ont été lus par 60 % des abonnés.",
    rep: ["Notre newsletter marche plutôt bien : 38 % d'ouverture en moyenne sur l'année, contre 25 % pour les lettres comparables du secteur.", "La conclusion s'appuie sur l'ensemble des numéros et sur un point de comparaison, et non sur les meilleurs seulement."],
    autre: ["Notre newsletter marche très bien : depuis qu'on l'envoie le mardi matin, il y a six mois, nos ventes en ligne ont augmenté de 15 %.", "post-hoc"],
    acc: "Trois numéros choisis parmi des dizaines ne disent rien de l'ensemble : tu montres seulement ceux qui t'arrangent.",
    concl: "Trois de nos numéros ont été lus par 60 % des abonnés, et l'équipe de rédaction est très fière de ces trois-là en particulier." },
  { s: "affirmation-consequent", arg: "Si le chat a mangé, sa gamelle est vide. Sa gamelle est vide : donc il a mangé.",
    rep: ["La gamelle n'a pu se vider que si le chat a mangé : personne d'autre n'y a accès. Pleine ce matin, elle est vide : il a mangé.", "La prémisse affirme cette fois que seul le repas du chat peut vider la gamelle : la conclusion découle alors du raisonnement."],
    autre: ["Le chat a mangé : toute la famille en est persuadée, et personne ici n'en doute.", "popularite"],
    acc: "La gamelle peut s'être vidée autrement, si le chien l'a trouvée par exemple : une gamelle vide ne prouve pas que le chat a mangé.",
    concl: "La gamelle du chat est vide ce matin ; je la remplirai tout à l'heure, en rentrant des courses." },
  { s: "negation-antecedent", arg: "Si on prend le train de 8 heures, on sera à l'heure. On ne prend pas le train de 8 heures : donc on sera en retard.",
    rep: ["Seul le train de 8 heures arrive avant la réunion, le suivant arrive trop tard. On ne le prend pas : donc on sera en retard.", "La prémisse établit cette fois une condition nécessaire (« seulement si ») : la conclusion découle alors du raisonnement."],
    autre: ["On sera en retard : tout le monde au bureau le sait, sans ce train-là, on arrive toujours en retard.", "popularite"],
    acc: "Le train de 8 heures n'est peut-être pas le seul moyen d'arriver à l'heure : ne pas le prendre ne condamne pas au retard.",
    concl: "On ne prendra pas le train de 8 heures ; on verra bien à quelle heure on arrive, je ne peux rien promettre." },
  { s: "petition-principe", arg: "Ce guide de voyage est fiable, car il est écrit par des auteurs dignes de confiance ; et ces auteurs sont dignes de confiance, puisqu'ils écrivent un guide fiable.",
    rep: ["Ce guide de voyage est fiable : sur les vingt adresses que nous avons vérifiées sur place, dix-neuf correspondaient à sa description.", "La fiabilité est établie par une vérification extérieure, et non par un cercle qui suppose la conclusion."],
    autre: ["Ce guide de voyage est fiable : c'est le plus vendu en librairie depuis cinq ans, avec plus de 200 000 exemplaires écoulés.", "popularite"],
    acc: "Les auteurs sont fiables parce que le guide l'est, et le guide parce que les auteurs le sont : ton argument tourne en rond.",
    concl: "Les auteurs de ce guide sont connus ; quant à savoir s'il est fiable, je n'en sais rien, je ne l'ai pas encore ouvert." },
  { s: "ignorance", arg: "Personne n'a prouvé que ce complément alimentaire est inefficace : il marche donc.",
    rep: ["Ce complément alimentaire n'a pas encore fait ses preuves : en attendant des essais comparatifs, on ne peut pas dire qu'il marche.", "L'absence de preuve conduit à suspendre le jugement, au lieu d'être prise pour une preuve."],
    autre: ["Ce complément alimentaire marche : il est fait à 100 % de plantes cueillies à la main, sans additif ni produit de synthèse.", "nature"],
    acc: "Que personne n'ait prouvé qu'il est inefficace ne prouve pas qu'il marche : c'est à celui qui le vend d'apporter la preuve.",
    concl: "Personne n'a étudié ce complément alimentaire ; il est vendu en pharmacie, en boîtes de soixante gélules, au goût de citron." },
  { s: "sophisme-sophisme", arg: "Pour défendre ce sirop contre le rhume, tu as seulement dit que « tout le monde le prend » : c'est un appel à la popularité, donc ce sirop est inefficace.",
    rep: ["Ce sirop est sans doute inefficace : dans les essais publiés, il ne fait pas mieux qu'un placebo. Ton appel à la popularité ne prouvait rien.", "La conclusion s'appuie sur des essais, et non sur la faiblesse de l'argument adverse."],
    autre: ["Ce sirop est inefficace : son laboratoire a déjà été condamné deux fois pour publicité mensongère, sur d'autres produits.", "genetique"],
    acc: "Dire « tout le monde le prend » est un appel à la popularité : cet argument ne prouve pas que le sirop marche.",
    concl: "Ton argument pour ce sirop est fallacieux, et je n'ai pas envie d'en débattre plus longtemps : prends-le si tu veux." },
  { s: "equivoque", arg: "Une loi doit être respectée. La gravité est une loi. Donc il faut respecter la gravité.",
    rep: ["La gravité est une loi de la nature, inévitable : il faut en tenir compte, en chargeant une étagère par exemple.", "« Loi » garde un seul sens (une loi de la nature), et « respecter » devient « tenir compte » : le raisonnement ne joue plus sur les mots."],
    autre: ["Il faut respecter la gravité : c'est une force de la nature, et ce qui est naturel mérite toujours le respect.", "nature"],
    acc: "Le mot « loi » n'a pas le même sens en droit et en physique : ton raisonnement passe de l'un à l'autre sans le dire.",
    concl: "La gravité est une loi de la physique, que tout le monde apprend au collège avec la chute des corps et la pomme de Newton." },
  { s: "hors-contexte", arg: "Le maire veut fermer la piscine : il a déclaré « Il faut fermer la piscine ». (Sa phrase complète : « Il faut fermer la piscine l'été prochain pour refaire le toit, puis la rouvrir en septembre. »)",
    rep: ["Le maire veut fermer la piscine l'été prochain, le temps de refaire le toit : il l'a dit dans sa phrase complète.", "La citation est rendue en entier, et la conclusion ne dit que ce qu'elle dit : une fermeture temporaire."],
    autre: ["Le maire veut fermer la piscine : au marché ce matin, tous les habitants que j'ai croisés en parlaient, et ils en étaient sûrs.", "popularite"],
    acc: "Sa phrase complète dit tout autre chose : citer seulement le début lui fait dire ce qu'il n'a pas dit.",
    concl: "Le maire a parlé de la piscine lors de son dernier discours, et beaucoup d'habitants en ont discuté ensuite sur les réseaux sociaux." },
  { s: "continuum", arg: "Un euro de plus ne fait pas de quelqu'un un riche. Donc, en ajoutant un euro à la fois, personne ne devient jamais riche : la richesse n'existe pas.",
    rep: ["Il n'y a pas de seuil précis de richesse, mais 1 000 € et 10 millions d'euros de patrimoine, ce n'est pas pareil : un seuil conventionnel peut servir.", "L'absence de frontière nette est reconnue sans nier la différence entre les extrêmes."],
    autre: ["La richesse n'existe pas : c'est une notion inventée par les journaux au XIXe siècle pour vendre des histoires de millionnaires.", "genetique"],
    acc: "Qu'il n'y ait pas de limite nette entre deux états ne veut pas dire qu'ils sont identiques : le jour et la nuit existent malgré le crépuscule.",
    concl: "Un euro de plus ne change rien à la vie de quelqu'un ; pour le reste, la question de la richesse me dépasse un peu." },
  { s: "definition-persuasive", arg: "Être un bon parent, c'est ne jamais dire non à son enfant : ceux qui posent des limites sont donc de mauvais parents.",
    rep: ["Des limites arbitraires ou jamais expliquées peuvent nuire à un enfant : c'est ce que certains psychologues reprochent aux interdits sans raison.", "Le reproche porte sur des pratiques précises, avec leurs raisons, au lieu de redéfinir « bon parent » pour condamner tous ceux qui posent des limites."],
    autre: ["Ceux qui posent des limites sont de mauvais parents : la plupart ont eux-mêmes été élevés trop sévèrement, et ils reproduisent ce qu'ils ont subi.", "genetique"],
    acc: "Tu définis « bon parent » à ta façon pour que ta conclusion soit vraie d'avance : personne n'accepterait cette définition.",
    concl: "Certains parents disent souvent non à leurs enfants, d'autres presque jamais ; chaque famille a sa façon de faire." },
  { s: "cherry-picking", id: "cherry-sport", arg: "Ce club de sport est très efficace : sur sa page, cinq membres montrent leurs 20 kilos perdus.",
    rep: ["Ce club est plutôt efficace : d'après son bilan publié, ses membres inscrits depuis un an ont perdu 4 kilos en moyenne.", "La conclusion s'appuie sur tous les membres, et non sur les cinq meilleurs résultats."],
    autre: ["Ce club de sport est très efficace : il a ouvert il y a trente ans et a vu passer des générations de sportifs.", "tradition"],
    acc: "Cinq réussites affichées sur une page ne disent rien des centaines de membres qui n'ont rien perdu : ce sont les meilleurs cas.",
    concl: "Cinq membres de ce club ont perdu 20 kilos, et leurs photos avant et après sont affichées en grand sur la page d'accueil." }
];

// ===================== Reformuler sans trahir =====================
// Positions fictives, chacune avec quatre reformulations :
//   fidele : ce que l'auteur a dit, ni plus ni moins
//   paille : une version déformée, plus extrême ou plus faible, facile à réfuter
//   acier  : la version la plus forte que l'auteur accepterait encore (meilleures raisons, objections prévues)
//   hors   : une reformulation qui parle d'autre chose
// niveau : 1, l'homme de paille est grossier ; 2, il reste plausible ; 3, il est subtil, ou la version d'acier est proche
// de la fidèle (décision du 10 décembre 2026 : des niveaux, pour que le badge « Homme d'acier » soit atteignable)

const REFORMULATIONS = [
  { id: "telephone-college", niveau: 1, auteur: "Sonia, principale de collège",
    position: "Au collège, les téléphones restent éteints dans les sacs, pendant les cours comme à la récréation. Si un élève doit joindre ses parents, il peut appeler depuis le bureau de la vie scolaire.",
    fidele: "Dans l'établissement, l'appareil reste rangé et coupé toute la journée, en classe comme dans la cour ; en cas de besoin, une ligne fixe permet de prévenir la famille.",
    paille: "Au collège, elle veut que les téléphones restent éteints dans les sacs du matin au soir, et que les élèves ne puissent jamais joindre leurs parents de la journée.",
    acier: "Ranger les téléphones protège l'attention en cours et les échanges à la récréation, sans couper les familles : le collège assure le lien quand il le faut.",
    hors: "Elle trouve les cartables beaucoup trop lourds, surtout en sixième, et voudrait que chaque élève dispose d'un casier fermé à clé dans le couloir du rez-de-chaussée." },
  { id: "pain-levain", niveau: 1, auteur: "Julien, boulanger",
    position: "Je laisse lever ma pâte toute une nuit. Le pain sort plus tard du four, mais il a plus de goût et se garde deux ou trois jours.",
    fidele: "Il choisit une fermentation longue, d'une nuit entière : la fournée est retardée, mais la mie est plus savoureuse et le pain tient plusieurs jours.",
    paille: "Il pense que tout pain qui n'a pas levé une nuit entière est sans goût, que les boulangers plus rapides trompent leurs clients et qu'il faudrait leur interdire l'appellation de pain artisanal.",
    acier: "Une pousse lente coûte du temps mais améliore la saveur et la conservation : pour un pain mangé sur plusieurs jours, l'attente se justifie.",
    hors: "Il trouve que le prix de la farine a trop augmenté ces deux dernières années, au point qu'il hésite à augmenter encore celui de sa baguette." },
  { id: "escaliers", niveau: 1, auteur: "Nadia, médecin du travail",
    position: "Je conseille aux employés de prendre l'escalier pour monter deux ou trois étages. Ce n'est pas du sport, mais ces petits efforts, répétés chaque jour, comptent.",
    fidele: "Pour quelques niveaux, elle recommande de délaisser l'ascenseur : sans remplacer une activité physique, ce mouvement quotidien a son utilité.",
    paille: "Elle conseille aux employés de prendre l'escalier à chaque étage plutôt que de faire du sport, comme si ces petits efforts suffisaient à rester en forme.",
    acier: "Quelques étages à pied chaque jour ne remplacent pas le sport, mais ces efforts courts s'additionnent et se glissent sans peine dans une journée assise.",
    hors: "Elle trouve que les bureaux manquent de lumière naturelle, et que les salariés installés au fond des grands plateaux s'en plaignent souvent en fin de journée." },
  { id: "jardin-partage", niveau: 1, auteur: "Rémi, président d'une association de quartier",
    position: "Nous voulons transformer le terrain vague de la rue Pasteur en jardin partagé. Les habitants pourraient y cultiver une parcelle, et l'école voisine y amènerait ses élèves une fois par semaine.",
    fidele: "Son association propose de faire de cette friche un potager collectif, avec des parcelles pour le quartier et une visite hebdomadaire de la classe d'à côté.",
    paille: "Il veut transformer le terrain vague de la rue Pasteur en jardin réservé aux membres de son association, et en fermer l'accès au reste du quartier.",
    acier: "Le jardin donnerait un usage à un terrain délaissé, ouvert à tous les habitants, et un lieu où l'école voisine apprendrait dehors chaque semaine.",
    hors: "Il se plaint que la rue Pasteur soit mal éclairée le soir." },
  { id: "cuisine-saison", niveau: 1, auteur: "Claire, cheffe d'une cantine",
    position: "Je compose les menus avec des fruits et légumes de saison. En hiver, il y a moins de tomates et plus de choux, mais ils coûtent moins cher et ont plus de goût.",
    fidele: "Ses menus suivent le calendrier des récoltes : l'hiver, les choux remplacent souvent les tomates, ce qui coûte moins cher à la cantine et donne des plats plus savoureux.",
    paille: "Elle refuse de servir des tomates en hiver et oblige les enfants à manger du chou pendant des mois, qu'ils aiment ça ou non, pour faire des économies sur leur dos.",
    acier: "Suivre les saisons réduit un peu le choix certains mois, mais donne des produits moins chers et meilleurs : un bon échange pour une cantine au budget serré.",
    hors: "Elle trouve que les enfants n'ont pas assez de temps pour déjeuner : avec un seul service et une longue file d'attente, certains mangent en dix minutes à peine." },
  { id: "teletravail", niveau: 2, auteur: "Isabelle, directrice d'une agence",
    position: "J'accorde deux jours de télétravail par semaine à ceux qui le souhaitent. Je garde trois jours au bureau, parce que les nouveaux apprennent beaucoup en voyant travailler leurs collègues.",
    fidele: "Elle autorise le travail à distance deux jours sur cinq, mais tient à une majorité de jours sur place pour que les recrues se forment au contact des autres.",
    paille: "Elle n'accorde que deux jours de télétravail par semaine parce qu'elle pense que ses salariés travaillent moins chez eux, et veut garder les nouveaux sous surveillance au bureau.",
    acier: "Bien des tâches se font à distance, mais une part du métier s'apprend en regardant faire : deux jours chez soi et trois au bureau ménagent les deux, surtout pour les nouveaux.",
    hors: "Elle trouve que les transports en commun jusqu'à l'agence coûtent trop cher." },
  { id: "musee-gratuit", niveau: 2, auteur: "Thomas, conservateur de musée",
    position: "Je voudrais rendre l'entrée gratuite le premier dimanche du mois. Les recettes baisseraient un peu, mais des familles qui ne viennent jamais pourraient découvrir le musée.",
    fidele: "Il souhaite un jour sans billet chaque mois, en acceptant un léger manque à gagner pour attirer un public qui n'en franchit jamais la porte.",
    paille: "Il voudrait rendre l'entrée du musée gratuite tous les jours, sans se soucier des recettes, pour que tout le monde puisse le découvrir.",
    acier: "Une gratuité limitée à un dimanche par mois coûte peu et lève le premier obstacle pour des familles éloignées des musées, qui pourraient ensuite revenir.",
    hors: "Il regrette que les salles soient trop chauffées en hiver, ce qui fatigue les visiteurs et abîme, selon lui, certains tableaux anciens." },
  { id: "covoiturage", niveau: 2, auteur: "Lina, directrice d'une entreprise de 200 salariés",
    position: "Nous réservons les places de parking les plus proches de l'entrée aux salariés qui viennent en covoiturage. Il y a moins de voitures sur le site, et ceux qui habitent loin y gagnent.",
    fidele: "L'entreprise donne les meilleurs emplacements à ceux qui partagent leur véhicule : le site est moins encombré et les longs trajets coûtent moins aux intéressés.",
    paille: "Elle veut obliger tous les salariés à covoiturer, et pénaliser ceux qui viennent seuls en voiture, même quand aucun collègue n'habite sur leur trajet.",
    acier: "Réserver les meilleures places au covoiturage incite sans contraindre : le parking se libère, et l'avantage va surtout aux longs trajets.",
    hors: "Elle trouve que le restaurant d'entreprise ferme trop tôt." },
  { id: "bibliotheque-dimanche", niveau: 2, auteur: "Paul, maire d'une petite commune",
    position: "Je propose d'ouvrir la bibliothèque le dimanche matin plutôt que le lundi matin. Le lundi, presque personne ne vient ; le dimanche, les familles ont du temps.",
    fidele: "Il veut déplacer une matinée d'ouverture du début de semaine au week-end, parce que le lundi est presque désert et que les familles sont plus libres le dimanche.",
    paille: "Il veut faire travailler les bibliothécaires tous les dimanches, sans se soucier de leur vie de famille.",
    acier: "Pour les mêmes heures d'ouverture, mieux vaut ouvrir quand le public peut venir : un dimanche matin sert plus d'habitants qu'un lundi désert.",
    hors: "Il trouve que la commune manque de pistes cyclables, en particulier sur la route départementale qui mène au collège et à la nouvelle zone commerciale." },
  { id: "diner-ecrans", niveau: 2, auteur: "Sophie, mère de trois enfants",
    position: "À la maison, pas d'écran pendant le dîner, pour nous comme pour les enfants. C'est le seul moment où l'on se raconte vraiment nos journées.",
    fidele: "Chez elle, téléphones et télévision sont bannis du repas du soir pour tous, adultes compris, afin de préserver ce temps d'échange.",
    paille: "À la maison, pas d'écran pour les enfants, ni au dîner ni le reste du temps : elle pense que c'est le seul moyen de les protéger.",
    acier: "Le dîner est souvent le seul moment où la famille est réunie : une règle sans écran, suivie aussi par les parents, protège cet échange.",
    hors: "Elle trouve que ses enfants se couchent trop tard le week-end." },
  { id: "semaine-quatre-jours", niveau: 3, auteur: "Antoine, patron d'une petite entreprise",
    position: "Nous testons pendant six mois la semaine de quatre jours, sans baisse de salaire. Si la production baisse ou si les clients s'en plaignent, nous reviendrons à cinq jours.",
    fidele: "Son entreprise essaie pour un temps limité quatre jours payés comme cinq, et reviendra en arrière si l'activité baisse ou si la satisfaction des clients en souffre.",
    paille: "Il est convaincu que la semaine de quatre jours ne fera pas baisser la production, et compte la garder au bout des six mois, quel que soit l'avis des clients.",
    acier: "Faute de savoir si quatre jours suffisent, il le mesure : un essai de six mois, jugé sur deux critères fixés d'avance, la production et l'avis des clients.",
    hors: "Il pense que les petites entreprises paient trop de charges par rapport aux grandes, et qu'elles ont bien plus de mal à recruter quand un salarié part à la retraite." },
  { id: "vote-seize-ans", niveau: 3, auteur: "Léa, élue municipale",
    position: "Je suis favorable à ce que les jeunes de seize ans votent aux élections municipales. Les décisions locales, comme les transports ou les équipements sportifs, les concernent directement.",
    fidele: "Elle soutient l'ouverture du scrutin municipal dès seize ans, parce que les choix de la commune, transports ou équipements sportifs par exemple, touchent directement ces jeunes.",
    paille: "Elle veut abaisser le droit de vote à seize ans pour toutes les élections, parce que les jeunes de cet âge sont aussi informés que les adultes.",
    acier: "Les choix municipaux touchent directement les adolescents, transports et équipements sportifs en tête ; voter à seize ans à ce scrutin proche d'eux pourrait aussi leur en donner l'habitude.",
    hors: "Elle trouve que les séances du conseil municipal durent trop longtemps." },
  { id: "generique", niveau: 3, auteur: "Hugo, pharmacien",
    position: "Je propose le générique à mes clients, sauf quand leur médecin a écrit « non substituable » sur l'ordonnance. Le principe actif est le même, et il coûte moins cher à l'Assurance maladie.",
    fidele: "Il oriente vers le générique, sauf mention contraire du prescripteur, puisque la substance active est identique et la dépense publique moindre.",
    paille: "Il propose le générique à tous ses clients et passe outre quand le médecin a écrit « non substituable » : seul compte ce que coûte le médicament à l'Assurance maladie.",
    acier: "Même principe actif, coût moindre : proposer le générique par défaut est raisonnable, tant qu'on respecte le médecin qui l'a exclu pour un patient.",
    hors: "Il trouve que les pharmacies de garde sont trop éloignées les unes des autres la nuit, surtout pour les personnes âgées qui n'ont pas de voiture ou ne conduisent plus." },
  { id: "travaux-nuit", niveau: 3, auteur: "Karim, ingénieur à la voirie",
    position: "Nous refaisons la chaussée la nuit, même si cela coûte plus cher. De jour, trois semaines de bouchons feraient perdre bien plus de temps à des milliers d'automobilistes.",
    fidele: "Son service travaille de nuit malgré le surcoût, parce que des travaux de jour bloqueraient la circulation pendant trois semaines, au prix de beaucoup de temps perdu pour de très nombreux conducteurs.",
    paille: "Il fait refaire la chaussée la nuit sans regarder à la dépense : pour lui, quelques automobilistes gênés de jour comptent plus que tout ce que cela coûte.",
    acier: "Le travail de nuit coûte plus au chantier, mais bien moins que trois semaines de bouchons pour des milliers de conducteurs : au total, c'est l'option la moins chère.",
    hors: "Il trouve que la ville compte trop de ronds-points, qui ralentissent les bus et que les cyclistes jugent dangereux ; il en remplacerait plusieurs par des feux tricolores." },
  { id: "cours-anglais", niveau: 3, auteur: "Élise, professeure d'anglais",
    position: "En classe, je parle presque uniquement anglais, même avec les débutants. Je passe au français pour expliquer une règle de grammaire difficile, puis je reviens à l'anglais.",
    fidele: "Elle enseigne presque entièrement dans la langue étudiée, dès le premier niveau, et ne revient au français que le temps d'éclaircir un point de grammaire ardu.",
    paille: "En classe, elle ne parle qu'anglais, même avec les débutants, et refuse de passer au français, même pour une règle de grammaire difficile.",
    acier: "Entendre l'anglais le plus possible fait progresser, même les débutants ; un bref détour par le français pour une règle difficile évite d'en perdre en route.",
    hors: "Elle trouve que les manuels d'anglais changent trop souvent, ce qui oblige les familles à en racheter chaque fois et les professeurs à refaire une partie de leurs cours." },
  { id: "devoirs", niveau: 2, auteur: "Hélène, professeure des écoles",
    position: "Je donne peu de devoirs écrits à mes élèves de CM1. À la maison, certains ont un parent pour les aider, d'autres non : les devoirs creusent les écarts. Je préfère qu'ils lisent un quart d'heure chaque soir.",
    fidele: "Comme tous les enfants ne trouvent pas d'aide chez eux, elle réduit le travail écrit du soir et demande plutôt quinze minutes de lecture quotidienne.",
    paille: "Elle pense que les enfants n'ont pas à travailler en dehors de l'école : les devoirs ne serviraient qu'à fatiguer les familles le soir, et elle les supprimerait volontiers dans toutes les classes.",
    acier: "Le travail à la maison profite surtout aux enfants aidés ; mieux vaut un exercice que tous peuvent faire seuls, comme la lecture, qui entretient aussi un apprentissage essentiel.",
    hors: "Elle trouve que les programmes de CM1 sont trop chargés, et qu'on demande aux enfants d'apprendre trop de choses en une seule année." },
  { id: "voiture-electrique", niveau: 3, auteur: "Marc, garagiste",
    position: "Je conseille une voiture électrique aux clients qui roulent surtout en ville et peuvent recharger chez eux. Pour ceux qui font souvent de longs trajets sans borne sur leur route, je reste plus prudent.",
    fidele: "Il oriente vers l'électrique ceux qui circulent en zone urbaine et branchent leur véhicule à domicile ; pour les grands parcours sans recharge possible, il nuance son avis.",
    paille: "Il conseille la voiture électrique seulement aux clients qui ne sortent jamais de la ville : pour tous les autres, il la juge sans intérêt.",
    acier: "L'intérêt d'une voiture électrique dépend de l'usage : excellent en ville avec une recharge à domicile, plus incertain quand les longs trajets dépendent de bornes rares ; le conseil part donc des trajets réels.",
    hors: "Il trouve que les voitures électriques coûtent trop cher à l'achat, et que les aides publiques ne compensent pas l'écart de prix avec une voiture à essence de même gamme, même en comptant plusieurs années d'entretien." },
  { id: "reunions", niveau: 2, auteur: "Sofia, cheffe d'équipe",
    position: "Je voudrais supprimer la réunion d'équipe du vendredi. La moitié des points pourrait passer par écrit, et elle tombe au moment où chacun essaie de finir sa semaine.",
    fidele: "Elle aimerait abandonner le point d'équipe de fin de semaine : beaucoup de sujets se régleraient par message, et le créneau gêne tout le monde.",
    paille: "Elle veut supprimer toutes les réunions d'équipe et faire passer tout le travail par messages écrits, même les décisions qui demandent une vraie discussion.",
    acier: "Une réunion ne se justifie que pour ce qui demande vraiment un échange : si la moitié des points du vendredi peuvent se traiter par écrit, il vaut mieux les traiter ainsi et libérer un créneau où chacun a besoin de se concentrer.",
    hors: "Elle trouve que l'équipe travaille trop le vendredi, et voudrait que chacun puisse partir plus tôt en fin de semaine." },
  { id: "potager", niveau: 3, auteur: "Bernard, jardinier amateur",
    position: "Je n'utilise plus d'engrais chimique dans mon potager. Le compost suffit pour les légumes que je fais pousser, et je n'ai pas vu de différence de récolte depuis trois ans.",
    fidele: "Depuis trois saisons, il nourrit ses cultures au compost seul, sans produit de synthèse, et ses rendements n'ont pas bougé.",
    paille: "Il pense que les engrais chimiques sont du poison pour la terre comme pour ceux qui mangent les légumes, et que toute l'agriculture devrait s'en passer au plus vite, comme lui l'a fait dans son potager.",
    acier: "Pour un potager familial, le compost apporte assez de nutriments : trois ans de récoltes comparables le suggèrent, même si une seule parcelle ne permet pas de généraliser.",
    hors: "Il pense que les légumes du marché sont moins bons que ceux de son potager, parce qu'ils sont cueillis trop tôt, transportés trop loin et gardés trop longtemps en chambre froide." },
  { id: "velo-ecole", niveau: 1, auteur: "Nadia, mère d'élève",
    position: "J'aimerais que l'école organise des rangs à vélo le matin, encadrés par des parents. Beaucoup d'enfants habitent à moins de deux kilomètres, et les voitures devant l'école rendent le carrefour dangereux.",
    fidele: "Elle souhaite des convois cyclistes accompagnés par des adultes le matin, car de nombreux élèves vivent tout près et la circulation rend le croisement risqué.",
    paille: "Elle veut que l'école impose les rangs à vélo le matin à tous les enfants, et que plus aucune voiture de parent ne s'approche du carrefour, même pour ceux qui habitent loin.",
    acier: "Pour des enfants qui habitent à moins de deux kilomètres, un trajet à vélo encadré est faisable et retire des voitures d'un carrefour dangereux ; l'encadrement répond à l'objection de la sécurité.",
    hors: "Elle trouve que les enfants ne font pas assez de sport à l'école, et voudrait davantage d'heures d'éducation physique dans la semaine, avec des activités en plein air comme le vélo ou la course d'orientation." },
  { id: "lecture-ecran", niveau: 3, auteur: "Yann, libraire",
    position: "Je ne dis pas que les liseuses sont mauvaises. Mais pour les longs textes difficiles, beaucoup de mes clients me disent mieux retenir sur papier, et j'ai la même impression.",
    fidele: "Il ne condamne pas les tablettes de lecture ; simplement, pour les ouvrages longs et ardus, lui comme nombre d'acheteurs ont le sentiment de garder plus en mémoire avec un livre imprimé.",
    paille: "Il dit que les liseuses sont mauvaises : sur écran, ses clients ne retiendraient rien des textes, longs ou courts.",
    acier: "Pour les textes longs et exigeants, plusieurs lecteurs, dont lui, ont l'impression de mieux retenir sur papier ; c'est une raison de garder ce support pour ce type de lecture, en attendant des mesures plus solides que des impressions.",
    hors: "Il pense que les librairies sont menacées par la vente en ligne, et que les lecteurs devraient acheter leurs livres en magasin." },
  { id: "chien", niveau: 2, auteur: "Inès, propriétaire d'un chien",
    position: "Je laisse mon chien sans laisse au parc seulement tôt le matin, quand il est presque vide. Il revient au rappel, et je le rattache dès qu'un enfant ou un autre chien arrive.",
    fidele: "Elle ne lâche son animal qu'à l'aube, quand l'endroit est désert ; il obéit quand elle l'appelle, et elle remet la laisse à la moindre arrivée.",
    paille: "Elle laisse son chien sans laisse au parc, convaincue qu'il revient toujours au rappel et que les autres promeneurs n'ont pas à s'en inquiéter.",
    acier: "Laisser un chien obéissant courir dans un parc presque vide ne fait guère courir de risque, à condition de le rattacher dès que d'autres usagers arrivent : c'est ce qu'elle fait.",
    hors: "Elle trouve que le parc n'est pas assez entretenu, avec des pelouses abîmées et trop peu de poubelles." },
  { id: "fast-fashion", niveau: 3, auteur: "Claire, couturière",
    position: "J'achète moins de vêtements qu'avant, mais de meilleure qualité. Une veste bien cousue dure dix ans ; trois vestes bon marché qui se déforment en un an finissent par coûter plus cher.",
    fidele: "Elle achète moins souvent, mais des pièces solides : un habit bien fait tient des années, quand des modèles bon marché vite usés reviennent plus cher à la longue.",
    paille: "Elle pense que les gens qui achètent des vêtements bon marché gaspillent leur argent, et que tout le monde devrait se mettre à acheter des vêtements de marque, quels que soient ses moyens.",
    acier: "Sur la durée, un vêtement solide peut coûter moins cher que plusieurs vêtements fragiles ; c'est vrai pour qui peut avancer la somme et choisit des pièces qu'il portera longtemps.",
    hors: "Elle trouve que les vêtements sont mal taillés aujourd'hui, et qu'on ne trouve plus de tailles adaptées à toutes les morphologies." },
  { id: "sieste", niveau: 1, auteur: "Paul, directeur d'une PME",
    position: "J'ai aménagé une salle de repos où chacun peut faire une sieste de vingt minutes après le déjeuner. Je n'oblige personne, mais plusieurs salariés disent être plus efficaces l'après-midi.",
    fidele: "Il met à disposition, sans contrainte, un lieu pour s'assoupir brièvement après le repas, et certains employés y gagnent, disent-ils, de l'énergie pour l'après-midi.",
    paille: "Il a aménagé une salle de repos parce qu'il veut que tous ses salariés fassent la sieste après le déjeuner, pour être plus efficaces l'après-midi.",
    acier: "Proposer une courte sieste, sans l'imposer, ne coûte presque rien et peut aider ceux qui sont fatigués l'après-midi ; ses salariés le disent, même si leurs témoignages ne valent pas une mesure.",
    hors: "Il trouve que les pauses déjeuner sont trop courtes dans son entreprise, et voudrait les allonger d'une demi-heure pour que chacun puisse manger tranquillement et sortir prendre l'air avant de reprendre." },
  { id: "cantine-bio", niveau: 2, auteur: "M. Diallo, cuisinier de cantine",
    position: "Je préfère acheter des légumes à des producteurs de la région, même s'ils ne sont pas tous bio. Ils sont cueillis plus mûrs, et je peux aller voir comment ils sont cultivés.",
    fidele: "Il se fournit auprès de maraîchers proches, labellisés ou non, pour des produits récoltés à maturité et des pratiques qu'il peut constater sur place.",
    paille: "Il pense que le bio ne sert à rien, et que les labels ne sont qu'un argument de vente pour des légumes plus chers.",
    acier: "Pour une cantine, la fraîcheur et la possibilité de vérifier soi-même les pratiques d'un producteur proche peuvent compter davantage qu'un label : c'est un choix de qualité, qui ne s'oppose pas au bio.",
    hors: "Il trouve que les enfants ne mangent pas assez de légumes à la cantine, et qu'ils en laissent une bonne partie dans leur assiette." },
  { id: "jeux-video", niveau: 2, auteur: "Amina, mère de deux enfants",
    position: "Mes enfants jouent aux jeux vidéo le week-end, une heure par jour. Je ne trouve pas ça mauvais en soi ; ce que je surveille, c'est que ça ne remplace ni le sommeil ni les amis.",
    fidele: "Elle accorde une heure de console les samedis et dimanches ; elle n'y voit rien de mal, tant que cela n'empiète ni sur les nuits ni sur les copains.",
    paille: "Elle laisse ses enfants jouer sans limite aux jeux vidéo, persuadée qu'ils ne font aucun mal, et ne voit pas pourquoi elle surveillerait ce qu'ils y font ou le temps qu'ils y passent.",
    acier: "Le temps de jeu compte moins que ce qu'il remplace : une heure le week-end est raisonnable tant que le sommeil et les amis n'en pâtissent pas.",
    hors: "Elle trouve que les jeux vidéo sont trop chers, surtout les nouveautés qui sortent avant les fêtes." },
  { id: "marche-pied", niveau: 1, auteur: "Léon, retraité",
    position: "Je fais mes courses à pied plutôt qu'en voiture quand c'est à moins d'un kilomètre. Ça me fait marcher, et je ne cherche plus de place pour me garer.",
    fidele: "Pour les commerces tout proches, il laisse la voiture au garage : il bouge davantage et n'a plus à tourner pour stationner.",
    paille: "Il pense qu'il faut faire toutes ses courses à pied plutôt qu'en voiture, quelle que soit la distance, et ne plus jamais chercher de place pour se garer.",
    acier: "Pour des courses toutes proches, la marche est souvent plus simple que la voiture, une fois compté le stationnement, et elle fait bouger régulièrement.",
    hors: "Il trouve que les magasins de son quartier ferment trop tôt le soir pour ceux qui travaillent." },
  { id: "notes", niveau: 1, auteur: "Hugo, professeur de collège",
    position: "En sixième, je remplace certaines notes par des appréciations détaillées. Les élèves lisent la note et ignorent le commentaire ; sans note, ils lisent enfin ce qu'il faut corriger.",
    fidele: "Sur une partie des copies de ses jeunes collégiens, il écrit un avis développé au lieu d'un chiffre, pour que les remarques soient enfin lues.",
    paille: "En sixième, il remplace les notes par des appréciations parce qu'il juge que les élèves n'ont pas à être évalués du tout.",
    acier: "Un commentaire ne sert que s'il est lu ; si la note détourne l'attention du commentaire, la retirer sur certains devoirs aide l'élève à savoir quoi corriger, sans renoncer à l'évaluer ailleurs.",
    hors: "Il trouve que les classes de sixième sont trop chargées pour qu'un professeur puisse suivre chaque élève." },
  { id: "voisins", niveau: 3, auteur: "Mme Garnier, habitante d'un immeuble",
    position: "Je propose une boîte d'échange de livres dans le hall. Ça ne coûte rien, et plusieurs voisins m'ont dit avoir des cartons de livres qu'ils ne relisent pas.",
    fidele: "Elle suggère d'installer à l'entrée de l'immeuble un coin de troc gratuit, puisque plusieurs habitants ont chez eux des ouvrages qui dorment.",
    paille: "Elle veut transformer le hall en bibliothèque, et demande à tous les voisins de vider leurs cartons de livres sur des étagères qui couvriraient les murs.",
    acier: "Une boîte d'échange ne coûte rien, donne une seconde vie aux livres que plusieurs voisins n'utilisent plus, et peut se retirer facilement si elle pose problème.",
    hors: "Elle trouve que le hall de l'immeuble est trop sombre, et voudrait que le syndic remplace les ampoules par un éclairage plus puissant, qui s'allume dès qu'on entre." },
  { id: "transports", niveau: 1, auteur: "Fatou, habitante d'un quartier périphérique",
    position: "Je voudrais un bus le dimanche dans notre quartier. Beaucoup d'habitants n'ont pas de voiture, et sans bus ils ne peuvent pas rendre visite à leur famille ce jour-là.",
    fidele: "Elle réclame une desserte dominicale : faute de véhicule, bien des résidents ne peuvent pas, ce jour-là, aller voir leurs proches.",
    paille: "Elle veut des bus dans le quartier tous les jours et à toute heure, y compris la nuit, pour que les habitants sans voiture n'en aient jamais besoin, quel qu'en soit le coût.",
    acier: "Le dimanche est le jour des visites familiales ; pour les habitants sans voiture, une ligne de bus fait la différence entre y aller ou non, ce qui justifie une desserte même réduite.",
    hors: "Elle trouve que les bus de semaine sont souvent en retard, surtout aux heures de pointe." }
];

// ===================== Le débat à deux =====================
// Sujets peu clivants : deux camps, tirés au sort.

const SUJETS_DEBAT = [
  ["Faut-il faire ses courses une fois par semaine plutôt que plusieurs fois ?", "Une fois par semaine", "Plusieurs fois"],
  ["Vaut-il mieux partir en vacances en juillet ou en septembre ?", "En juillet", "En septembre"],
  ["Faut-il apprendre à cuisiner à l'école ?", "Oui, en cours obligatoire", "Non, c'est le rôle des familles"],
  ["Les livres valent-ils mieux en bibliothèque qu'achetés ?", "Emprunter", "Acheter"],
  ["Faut-il se lever tôt le week-end ?", "Oui", "Non"],
  ["Vaut-il mieux vivre en ville ou à la campagne ?", "En ville", "À la campagne"],
  ["Faut-il interdire les téléphones en classe ?", "Oui", "Non"],
  ["Le petit-déjeuner est-il indispensable ?", "Oui", "Non"],
  ["Faut-il préférer le train à l'avion pour les trajets de moins de cinq heures ?", "Le train", "Laisser le choix"],
  ["Vaut-il mieux avoir un chat ou un chien ?", "Un chat", "Un chien"],
  ["Faut-il tutoyer ses collègues ?", "Oui", "Non"],
  ["Faut-il regarder un film en version originale sous-titrée ?", "Version originale", "Version doublée"],
  ["Vaut-il mieux offrir un objet ou une expérience ?", "Un objet", "Une expérience"],
  ["Faut-il faire ses devoirs dès le retour de l'école ?", "Tout de suite", "Après une pause"],
  ["Vaut-il mieux lire le livre avant de voir le film ?", "Le livre d'abord", "Peu importe l'ordre"],
  ["Faut-il fêter son anniversaire en grand ?", "Oui", "Non"],
  ["Vaut-il mieux voyager seul ou en groupe ?", "Seul", "En groupe"],
  ["Faut-il réserver ses vacances longtemps à l'avance ?", "Oui", "Non, à la dernière minute"],
  ["Le sport en salle vaut-il le sport en plein air ?", "En salle", "En plein air"],
  ["Faut-il garder les enfants à la maison le mercredi ?", "Oui", "Non, activités extérieures"],
  ["Vaut-il mieux écrire à la main ou à l'ordinateur pour prendre des notes ?", "À la main", "À l'ordinateur"],
  ["Faut-il se fixer des bonnes résolutions au Nouvel An ?", "Oui", "Non"],
  ["Vaut-il mieux une grande fête ou un dîner entre proches ?", "Une grande fête", "Un dîner entre proches"],
  ["Faut-il apprendre une langue avec une application ?", "Oui", "Non, avec un cours"],
  ["Vaut-il mieux louer ou acheter son logement ?", "Louer", "Acheter"],
  ["Faut-il ranger sa chambre tous les jours ?", "Oui", "Non, une fois par semaine"],
  ["Les jeux de société valent-ils mieux que les jeux vidéo en famille ?", "Les jeux de société", "Les jeux vidéo"],
  ["Faut-il préférer les vacances actives aux vacances de repos ?", "Actives", "De repos"],
  ["Vaut-il mieux travailler en musique ou en silence ?", "En musique", "En silence"],
  ["Faut-il donner de l'argent de poche aux enfants ?", "Oui, chaque semaine", "Non, au cas par cas"]
];

// ===================== Niveau 3 du débat truqué =====================
// Répliques qui semblent fautives mais ne le sont pas, répliques à deux sophismes (sophisme: [a, b]),
// et choix du sophisme parmi toute sa catégorie. Débats fictifs.
DEBATS.push(
  {
    id: "cameras", niveau: 3,
    titre: "Des caméras dans le parc",
    contexte: "Conseil de quartier. Faut-il installer des caméras dans le parc, après plusieurs vols de vélos ? Mme Ferrand et M. Lenoir sont pour, Mme Vidal et M. Aubry sont contre.",
    repliques: [
      { qui: "Mme Vidal", texte: "Le commissariat m'a transmis ses chiffres : trois vols de vélos en un mois près du kiosque, contre un seul sur toute l'année dernière.", sophisme: null,
        pourquoi: "Des chiffres précis, avec leur source et un point de comparaison." },
      { qui: "M. Aubry", texte: "Le principal défenseur des caméras, M. Lenoir, vend justement des systèmes de vidéosurveillance. Quand il nous parle de leur efficacité, prenons son avis avec prudence, et demandons des chiffres indépendants.", sophisme: null,
        pourquoi: "Ce n'est pas une attaque personnelle : signaler un conflit d'intérêts est pertinent quand on évalue la fiabilité d'un témoignage. Il ne conclut pas que M. Lenoir a tort ; il demande d'autres sources." },
      { qui: "M. Lenoir", texte: "Tout le monde dans ce quartier réclame des caméras, et on en a toujours installé dans les gares : il faut donc en mettre au parc.", sophisme: ["popularite", "tradition"],
        pourquoi: "Deux appels illégitimes : le nombre de partisans (popularité) et une habitude prise ailleurs (tradition) ne disent rien de l'efficacité des caméras dans ce parc." },
      { qui: "Mme Vidal", texte: "Le rapport commandé par la mairie a comparé vingt parcs équipés de caméras à vingt parcs comparables sans caméras : les vols de vélos n'y diffèrent pas nettement.", sophisme: null,
        pourquoi: "S'appuyer sur une étude comparative n'est pas un argument d'autorité : c'est une donnée, dont on peut discuter la méthode." },
      { qui: "M. Lenoir", texte: "Vous racontez n'importe quoi : ce rapport porte sur des parcs du centre-ville, pas sur des parcs de quartier comme le nôtre.", sophisme: null,
        pourquoi: "La forme est brutale, mais l'objection porte sur le fond : les parcs étudiés sont-ils comparables au nôtre ? Le ton n'est pas l'argument." },
      { qui: "Mme Ferrand", texte: "Soit on installe des caméras, soit on abandonne le parc aux voleurs ; et si on cède sur le parc, ce sera bientôt toute la ville.", sophisme: ["faux-dilemme", "pente-glissante"],
        pourquoi: "Elle réduit le choix à deux options alors qu'il en existe d'autres (éclairage, arceaux solides, surveillance) : faux dilemme. Puis elle annonce une suite de conséquences sans justifier aucune étape : pente glissante." },
      { qui: "M. Aubry", texte: "Le budget prévoit d'éteindre l'éclairage du parc la nuit. D'après leur notice, les caméras proposées ne filment pas dans le noir : la nuit, elles ne serviraient à rien.", sophisme: null,
        pourquoi: "Ce n'est pas une pente glissante : chaque étape est justifiée (le budget, la notice) et la conséquence est directe." },
      { qui: "Mme Ferrand", texte: "Personne n'a jamais prouvé que les caméras ne servent à rien. Et le chercheur qui a dirigé ce rapport n'habite même pas notre ville.", sophisme: ["ignorance", "ad-hominem"],
        pourquoi: "L'absence de preuve contraire est prise pour une preuve (appel à l'ignorance) ; puis elle s'en prend à l'auteur du rapport, dont le domicile ne dit rien de la valeur de son étude (attaque personnelle)." },
      { qui: "Mme Vidal", texte: "Les arceaux à vélos du parc sont si mal fixés qu'on peut les dévisser à la main : je l'ai vérifié hier avec le gardien.", sophisme: null,
        pourquoi: "Un constat vérifié sur place, qui suggère une cause simple des vols." },
      { qui: "M. Lenoir", texte: "Vous réclamez le respect du parc, vous qui avez garé votre voiture sur la pelouse la semaine dernière ? Votre avis ne compte pas.", sophisme: "tu-quoque",
        pourquoi: "Il rejette l'avis de Mme Vidal en pointant l'écart entre ce qu'elle défend et ce qu'elle a fait, sans répondre à ses arguments." },
      { qui: "Mme Ferrand", texte: "Une caméra, c'est comme un gardien qui ne dort jamais : avec elle, plus personne n'osera voler.", sophisme: "fausse-analogie",
        pourquoi: "Une caméra n'intervient pas : elle enregistre. La ressemblance avec un gardien ne porte pas sur ce qui compte pour empêcher un vol." },
      { qui: "M. Aubry", texte: "Je propose de commencer par des arceaux solides et un meilleur éclairage, puis de compter les vols pendant six mois avant de décider des caméras.", sophisme: null,
        pourquoi: "Une proposition mesurable, qui commence par la cause la plus probable." }
    ]
  },
  {
    id: "rue-scolaire", niveau: 3,
    titre: "Fermer la rue de l'école aux heures d'entrée",
    contexte: "Réunion de quartier. Faut-il fermer la rue de l'école aux voitures un quart d'heure à l'entrée et à la sortie des classes ? Mme Moreau dirige l'école, Sarah est mère d'élève, M. Petit est commerçant, M. Garcia habite la rue.",
    repliques: [
      { qui: "Mme Moreau", texte: "Entre 8 h 20 et 8 h 35, nous comptons chaque matin une soixantaine de voitures devant l'école. Deux enfants ont été frôlés ce trimestre, d'après le registre de l'école.", sophisme: null,
        pourquoi: "Des faits précis, avec leur source : le registre de l'école." },
      { qui: "M. Petit", texte: "Parler d'enfants frôlés, c'est un appel à l'émotion, fait pour nous effrayer. Votre argument est fallacieux : la rue n'est donc pas dangereuse.", sophisme: "sophisme-sophisme",
        pourquoi: "Il conclut que la rue n'est pas dangereuse parce que l'argument adverse serait fallacieux. Or même un argument mal construit peut défendre une conclusion vraie ; et celui-ci s'appuie sur un registre, pas sur l'émotion." },
      { qui: "Sarah", texte: "Je suis infirmière aux urgences pédiatriques. Dans mon service, les enfants renversés par une voiture ont souvent été touchés à la tête, parce qu'ils sont à la hauteur du capot. Ralentir les voitures devant l'école en réduirait la gravité.", sophisme: null,
        pourquoi: "Ce n'est pas un argument d'autorité fautif : son expérience porte exactement sur le sujet, et elle donne la raison de ce qu'elle avance." },
      { qui: "M. Garcia", texte: "Si on ferme la rue, je ne pourrai plus sortir ma voiture du garage entre 8 h 20 et 8 h 35. Il faudra prévoir une dérogation pour les riverains.", sophisme: null,
        pourquoi: "Une conséquence directe et réelle de la mesure, et une solution : rien de fallacieux." },
      { qui: "M. Petit", texte: "Deux de mes clients m'ont dit qu'ils ne viendraient plus : tous les commerçants du quartier vont faire faillite. D'ailleurs, il y a toujours eu des voitures devant les écoles.", sophisme: ["generalisation-hative", "tradition"],
        pourquoi: "Deux clients ne permettent pas de conclure sur tous les commerces (généralisation hâtive) ; et l'ancienneté d'une habitude ne la justifie pas (appel à la tradition)." },
      { qui: "Mme Moreau", texte: "La boulangerie voisine de l'école de la rue Haute, fermée aux voitures depuis deux ans, a gardé son chiffre d'affaires, d'après sa gérante.", sophisme: null,
        pourquoi: "Un contre-exemple précis, dont elle donne la source ; il ne prouve pas tout, mais il répond à l'objection." },
      { qui: "M. Garcia", texte: "Fermer une rue le matin, c'est comme interdire les voitures dans toute la ville. Et demain, on ne pourra plus circuler nulle part.", sophisme: ["fausse-equivalence", "pente-glissante"],
        pourquoi: "Un quart d'heure dans une rue n'équivaut pas à une interdiction générale (fausse équivalence) ; et rien ne justifie la suite annoncée (pente glissante)." },
      { qui: "Sarah", texte: "Vous habitez la rue et vous sortez votre voiture le matin : c'est normal que la fermeture vous inquiète, et votre demande de dérogation est raisonnable.", sophisme: null,
        pourquoi: "Parler de la situation de M. Garcia n'est pas ici une attaque : elle reconnaît que son intérêt est légitime, et elle discute sa proposition." },
      { qui: "M. Petit", texte: "La fermeture ne supprimera pas tous les dangers : des parents se gareront mal un peu plus loin. Elle ne sert donc à rien.", sophisme: "nirvana",
        pourquoi: "Il rejette une amélioration parce qu'elle n'est pas parfaite." },
      { qui: "Mme Moreau", texte: "C'est vrai, elle ne supprimera pas tout. Les villes qui ont fermé leurs rues scolaires ont compté les voitures avant et après : je peux demander ces comptages.", sophisme: null,
        pourquoi: "Elle reconnaît la limite de la mesure et propose de vérifier son effet : une démarche honnête." },
      { qui: "M. Garcia", texte: "Ceux qui veulent fermer la rue sont les mêmes qui voulaient supprimer le feu d'artifice l'an dernier : des gens qui veulent tout interdire.", sophisme: ["ad-hominem", "homme-de-paille"],
        pourquoi: "Il s'en prend aux personnes et à leurs positions passées au lieu de la proposition (attaque personnelle), et la caricature : fermer une rue un quart d'heure n'est pas « tout interdire » (homme de paille)." },
      { qui: "Sarah", texte: "Proposons un essai d'un trimestre, avec des dérogations pour les riverains, et comptons les voitures et les clients de M. Petit avant et pendant l'essai.", sophisme: null,
        pourquoi: "Un essai mesurable, qui tient compte des objections." }
    ]
  }
);

// ===================== Niveaux 4 et 5 du débat truqué =====================
// Niveau 4 : sophismes discrets, sur un ton raisonnable, et répliques légitimes qui en ont l'air ; on nomme le
// sophisme dans sa catégorie, comme au niveau 3. Niveau 5 : le nombre de sophismes d'une réplique n'est pas annoncé,
// et les choix couvrent une catégorie de plus que celles en jeu. Débats fictifs.
DEBATS.push(
  {
    id: "panneaux", niveau: 4,
    titre: "Des panneaux solaires sur le gymnase",
    contexte: "Conseil municipal. Faut-il couvrir le toit du gymnase de panneaux solaires ? Mme Lambert, adjointe, est pour ; M. Fabre, conseiller, est contre. Samia est ingénieure en électricité ; M. Brun préside le club de basket.",
    repliques: [
      { qui: "Mme Lambert", texte: "D'après le devis de l'installateur, les panneaux produiraient environ 40 % de l'électricité du gymnase ; le bureau d'études de la ville a refait le calcul et trouve le même ordre de grandeur.", sophisme: null,
        pourquoi: "Un chiffre sourcé, vérifié par un tiers : c'est un élément solide du débat." },
      { qui: "M. Fabre", texte: "L'installateur a intérêt à gonfler la production de ses panneaux. Je demande qu'un second bureau d'études, indépendant de lui, refasse l'estimation.", sophisme: null,
        pourquoi: "Ce n'est pas une attaque personnelle : il signale un conflit d'intérêts et en tire une demande raisonnable, une vérification indépendante, sans conclure que le chiffre est faux." },
      { qui: "M. Brun", texte: "Chaque fois qu'on touche à ce gymnase, c'est la catastrophe : la toiture en 2019 et le parquet l'an dernier ont pris des mois de retard. Ce chantier-là gâchera notre saison, c'est certain.", sophisme: "generalisation-hative",
        pourquoi: "Deux chantiers passés ne permettent pas de prédire que celui-ci gâchera la saison : la pose se fait sur le toit, et peut être programmée pendant la fermeture d'été." },
      { qui: "Samia", texte: "Je suis ingénieure en électricité. Sur un toit de cette surface, orienté plein sud, 40 % est plausible. Mais il faudrait d'abord vérifier que la charpente supporte le poids.", sophisme: null,
        pourquoi: "Une expertise pertinente, qui précise elle-même ce qu'il reste à vérifier." },
      { qui: "M. Fabre", texte: "Ces panneaux ne couvriront jamais tous les besoins du gymnase, et encore moins ceux de la ville : ce n'est donc pas la solution.", sophisme: "nirvana",
        pourquoi: "Il rejette une amélioration réelle (40 % de l'électricité) parce qu'elle ne règle pas tout ; personne n'a présenté les panneaux comme la solution complète." },
      { qui: "Mme Lambert", texte: "Toutes les communes voisines en installent sur leurs bâtiments : nous serions bientôt la seule à rester à l'écart.", sophisme: "popularite",
        pourquoi: "Que d'autres communes le fassent ne dit pas si c'est rentable ici. Leurs résultats mesurés, eux, seraient un argument ; leur nombre ne l'est pas.",
        proche: "La réplique ressemble à une comparaison utile, mais elle ne compare rien : elle invoque le nombre de communes, pas ce que les panneaux leur ont rapporté." },
      { qui: "M. Brun", texte: "La mairie veut nous parler d'énergie propre, elle qui a fait goudronner tout le parking du gymnase l'an dernier ? Elle n'est pas crédible sur ce sujet.", sophisme: "tu-quoque",
        pourquoi: "Il rejette le projet en opposant le discours de la mairie à ses actes passés, sans rien dire des panneaux eux-mêmes." },
      { qui: "Samia", texte: "Le parking et les panneaux sont deux questions différentes. Pour la charpente, le rapport d'inspection de 2023 indique qu'elle supporte 25 kg par mètre carré ; ces panneaux en pèsent 12.", sophisme: null,
        pourquoi: "Elle sépare les sujets et répond à sa propre réserve par un document vérifiable." },
      { qui: "M. Fabre", texte: "Admettons pour la charpente. Mais l'électricité solaire n'est qu'une mode lancée par les fabricants de panneaux pour vendre leur marchandise.", sophisme: "genetique",
        pourquoi: "Il juge le projet d'après l'origine supposée de l'idée, et non d'après ce que les panneaux produiraient sur ce toit." },
      { qui: "Mme Lambert", texte: "Monsieur Fabre, avez-vous enfin renoncé à bloquer tous les projets de la majorité ?", sophisme: ["question-piege", "ad-hominem"],
        pourquoi: "La question présuppose qu'il bloque tous les projets, de sorte que toute réponse semble l'admettre (question piège) ; et elle vise l'homme plutôt que ses objections (attaque personnelle)." },
      { qui: "M. Brun", texte: "Si les travaux se font en juillet, pendant la fermeture du gymnase, je n'ai plus d'objection pour le club.", sophisme: null,
        pourquoi: "Il précise à quelle condition son objection tombe : rien de fallacieux." },
      { qui: "M. Fabre", texte: "Je garde des doutes sur le rendement. Votons le projet sous réserve de la contre-expertise.", sophisme: null,
        pourquoi: "Un doute maintenu, mais un vote conditionné à une vérification : c'est recevable." }
    ]
  },
  {
    id: "telephones-college", niveau: 5,
    titre: "Les téléphones au collège",
    contexte: "Conseil d'administration d'un collège. Faut-il obliger les élèves à laisser leur téléphone dans un casier fermé pendant la journée ? M. Petit, le principal, et Mme Henry, professeure, sont pour ; Lucas, délégué des élèves, est contre ; Mme Roy est parent d'élève.",
    repliques: [
      { qui: "M. Petit", texte: "Depuis la rentrée, les surveillants ont relevé 14 incidents liés aux téléphones, dont 9 photos prises sans l'accord des personnes photographiées.", sophisme: null,
        pourquoi: "Des faits précis, avec leur source : le relevé des surveillants." },
      { qui: "Lucas", texte: "Quatorze incidents en deux mois, pour 600 élèves : c'est peu. Je ne vois pas pourquoi tous les élèves devraient perdre leur téléphone pour quelques-uns.", sophisme: null,
        pourquoi: "Il rapporte les incidents au nombre d'élèves et pose une question de proportion : on peut lui répondre, mais l'argument est recevable." },
      { qui: "Mme Henry", texte: "Jusqu'aux années 2000, les collégiens vivaient très bien sans téléphone, et ils apprenaient leurs leçons.", sophisme: "tradition",
        pourquoi: "Que l'on s'en soit passé autrefois ne dit pas si l'interdiction est la meilleure solution aujourd'hui : elle invoque l'ancienneté d'une situation au lieu de ses effets." },
      { qui: "Mme Roy", texte: "D'après le carnet de suivi, les élèves qui passent le plus de temps sur leur téléphone ont les moins bonnes notes de leur classe : le téléphone fait baisser les notes.", sophisme: "correlation",
        pourquoi: "Les deux varient ensemble, mais le carnet ne dit pas lequel cause l'autre, ni si une troisième cause joue sur les deux (sommeil, difficultés familiales)." },
      { qui: "Lucas", texte: "Le carnet ne dit pas ce qui cause quoi : un élève en difficulté peut aussi se réfugier sur son téléphone.", sophisme: null,
        pourquoi: "Il conteste le lien de cause à effet avec une explication possible : une objection juste." },
      { qui: "M. Petit", texte: "Soit on enferme les téléphones dans des casiers toute la journée, soit on accepte que les photos volées continuent.", sophisme: "faux-dilemme",
        pourquoi: "D'autres options existent : interdire les téléphones seulement en classe et dans les vestiaires, sanctionner les photos, sensibiliser les élèves." },
      { qui: "Mme Henry", texte: "Lucas défend les téléphones, mais il a toujours le sien à la main dans la cour : son avis ne compte pas.", sophisme: "ad-hominem",
        pourquoi: "Elle écarte l'avis de Lucas à cause de son comportement, sans discuter ce qu'il dit.",
        proche: "Ce n'est pas un « toi aussi » : Lucas ne critique pas l'usage du téléphone, il le défend, et il n'y a donc aucune contradiction entre ses paroles et ses actes. C'est une attaque personnelle ordinaire." },
      { qui: "Mme Roy", texte: "Je ne suis pas spécialiste du sommeil, mais mon fils dort mal quand il garde son téléphone le soir. Cela dit, le soir ne relève pas du collège.", sophisme: null,
        pourquoi: "Un témoignage présenté comme tel, dont elle reconnaît elle-même qu'il sort du sujet : rien de fallacieux." },
      { qui: "Lucas", texte: "Interdire les téléphones, c'est comme interdire les livres parce que certains élèves lisent en cours. Et après les téléphones, ce seront les montres, puis les calculatrices.", sophisme: ["fausse-analogie", "pente-glissante"],
        pourquoi: "Un livre ne permet pas de photographier ses camarades : la ressemblance ne porte pas sur le problème soulevé (fausse analogie). Puis il annonce une suite d'interdictions sans justifier aucune étape (pente glissante)." },
      { qui: "M. Petit", texte: "Un collège voisin a installé des casiers et laisse un téléphone au bureau de la vie scolaire pour appeler les parents ; d'après son bilan, ses incidents ont baissé de moitié en un an.", sophisme: null,
        pourquoi: "Un exemple sourcé, qui répond aussi à l'objection des appels aux parents. Un seul établissement ne prouve pas tout, mais c'est une information pertinente." },
      { qui: "Lucas", texte: "Un collège, c'est un exemple, pas une preuve. Mais je veux bien qu'on essaie les casiers pendant un trimestre en comptant les incidents.", sophisme: null,
        pourquoi: "Ce n'est pas un déplacement des poteaux : il ne rejette pas l'exemple en exigeant davantage, il en reconnaît la limite et accepte d'en mesurer l'effet ici." },
      { qui: "M. Petit", texte: "Un bon élève, c'est un élève qui sait se passer de son téléphone. Ceux qui réclament de le garder ne sont donc pas de bons élèves.", sophisme: "definition-persuasive",
        pourquoi: "Il redéfinit « bon élève » pour en exclure ceux qui ne partagent pas son avis, en gardant le prestige du mot : la définition tranche le débat à la place des arguments." }
    ]
  }
);

// Niveaux des débats : 1, sophismes nets ; 2, sophismes plus discrets ; 3, 4 et 5 : les débats ci-dessus
["trottinettes", "cantine", "teletravail", "vacances"].forEach(id => { DEBATS.find(d => d.id === id).niveau = 1; });
["barbecues", "football", "bibliotheque", "marche"].forEach(id => { DEBATS.find(d => d.id === id).niveau = 2; });

// ===================== Réparer l'argument : arguments pièges (niveaux 4 et 5) =====================
// Arguments recevables qui ressemblent à un sophisme : au niveau où le sophisme n'est plus annoncé, il faut aussi
// savoir dire qu'un argument tient. « ressemble » : le sophisme qu'on croit y voir ; « pourquoi » : ce qui le sauve.
// Situations fictives, sans chiffre à sourcer.
// « Changer d'avis » (raisonnement ouvert, décision du 11 décembre 2026 : variante de « Réparer l'argument ») : pour un
// élément de REPARATIONS, la thèse que défend son argument fautif, et le sens où sa réparation la pousse (+1 : elle
// l'appuie, −1 : elle la contredit). Les trois arguments (fautif, autre sophisme, réparation) sont ceux, déjà relus,
// de « Réparer » ; l'argument fautif et l'autre sophisme défendent toujours la thèse. Audit de cohérence du 16 décembre
// 2026 : la thèse est celle que la réparation soutient vraiment (« plutôt bien », pas « très bien ») ; retirés : ignorance
// (la réparation suspend le jugement, que le curseur ne sait pas noter), cherry-sport (réparation sans groupe de
// comparaison, sur les seuls inscrits restés), ad-hominem (l'avis de huit lecteurs du budget est un indice réel)
const CHANGER_AVIS = [
  ["association", "Il ne faut pas réduire l'éclairage nocturne des passages souterrains.", 1],
  ["autorite", "Ce matelas soigne le mal de dos.", 1],
  ["popularite", "Cette crème anti-rides est efficace.", 1],
  ["tradition", "Il faut garder la réunion du lundi à 8 heures.", 1],
  ["nature", "Ce sirop à base de plantes est sans danger pour les enfants.", 1],
  ["emotion", "Il faut acheter un détecteur de fumée.", 1],
  ["consequences", "L'équipe n'a pas commis d'erreur de calcul dans ce dossier.", 1],
  ["brandolini", "Ce restaurant ne vaut pas le détour.", 1],
  ["correlation", "Dormir davantage améliore les résultats scolaires.", 1],
  ["composition", "Ce gâteau sera délicieux.", 1],
  ["cherry-picking", "Notre newsletter marche plutôt bien.", 1],
  ["affirmation-consequent", "Le chat a mangé.", 1],
  ["negation-antecedent", "On sera en retard à la réunion.", 1],
  ["petition-principe", "Ce guide de voyage est fiable.", 1],
  ["sophisme-sophisme", "Ce sirop contre le rhume est inefficace.", 1],
  ["nirvana", "Ce casque de vélo ne vaut pas la peine d'être porté.", -1],
  ["post-hoc", "Ce nouveau coiffeur porte chance.", -1],
  ["tireur-elite", "Le mardi porte malheur à la photocopieuse, quel que soit l'usage qu'on en fait ce jour-là.", -1]
];

const PIEGES_REPARER = [
  { id: "piege-pharmacienne", ressemble: "autorite", arg: "Ne prends pas ce médicament avec du jus de pamplemousse : la notice et ma pharmacienne disent toutes deux que le pamplemousse modifie son effet.",
    pourquoi: "La notice et une pharmacienne sont compétentes sur ce point précis, et elles concordent : s'en remettre à une autorité est légitime quand elle parle de son domaine." },
  { id: "piege-temoin", ressemble: "ad-hominem", arg: "Ne te fie pas à son récit de l'accident : il a reconnu lui-même qu'il était dans la pièce d'à côté et n'a rien vu.",
    pourquoi: "Le reproche vise la seule chose qui compte pour un témoignage : la personne a-t-elle vu ce qu'elle raconte ? Ce n'est pas une attaque personnelle hors sujet." },
  { id: "piege-fuite", ressemble: "pente-glissante", arg: "Si on ne répare pas cette fuite du toit, l'eau va imbiber la charpente, qui finira par pourrir : c'est ce que le couvreur a constaté sur la maison voisine.",
    pourquoi: "Chaque étape est un mécanisme connu, et un cas comparable l'a montré : une chaîne de conséquences n'est un sophisme que si ses étapes ne sont pas justifiées." },
  { id: "piege-ampoules", ressemble: "generalisation-hative", arg: "Nous avons testé deux mille ampoules tirées au hasard dans ce lot, et près d'un tiers ne s'allument pas : refusons la livraison.",
    pourquoi: "Un grand échantillon tiré au hasard représente bien le lot : la généralisation est fondée, et non hâtive." },
  { id: "piege-conduite", ressemble: "popularite", arg: "Dans ce pays, roule à droite : tout le monde le fait, et rouler de l'autre côté serait dangereux.",
    pourquoi: "Pour une convention, ce que fait tout le monde est justement la bonne raison : la règle n'est utile que si chacun la suit." },
  { id: "piege-recette", ressemble: "tradition", arg: "Gardons la recette du pain telle quelle : les deux fois où nous l'avons modifiée, les clients se sont plaints et les ventes ont baissé.",
    pourquoi: "L'argument ne s'appuie pas sur l'ancienneté de la recette, mais sur ce qui s'est passé quand on l'a changée." },
  { id: "piege-filtre", ressemble: "post-hoc", arg: "Depuis qu'on a changé le filtre, l'eau n'a plus le goût de chlore ; on a remis l'ancien une semaine pour vérifier, et le goût est revenu.",
    pourquoi: "Remettre l'ancien filtre et voir le goût revenir est une petite expérience : elle écarte la simple coïncidence dans le temps." },
  { id: "piege-ecole", ressemble: "emotion", arg: "Ralentis devant l'école : à la sortie des classes, des enfants traversent sans regarder, et à faible vitesse on peut encore s'arrêter à temps.",
    pourquoi: "L'argument peut toucher, mais il repose sur des raisons : la conduite des enfants et la distance de freinage. Émouvoir n'est un sophisme que si l'émotion remplace les raisons." }
];

// ===================== Réparer l'argument : prémisse cachée (niveau 3) =====================
// La première proposition est la prémisse dont dépend l'argument ; les autres sont vraies ou plausibles,
// mais l'argument n'en a pas besoin.
const PREMISSES = {
  "ad-hominem": ["Quelqu'un qui a raté son bac ne peut pas faire un budget juste.", "Le budget du club doit être présenté au bureau avant d'être voté.", "Un trésorier doit savoir tenir des comptes sans erreur de calcul.", "Le bac est obligatoire pour être trésorier."],
  "tu-quoque": ["Un conseil ne vaut que si celui qui le donne l'applique lui-même.", "Passer ses soirées sur son téléphone fatigue les yeux et nuit au sommeil.", "Les repas en famille sont un moment important pour se parler.", "Un bon conseil doit être formulé avec gentillesse pour être écouté."],
  "autorite": ["Un champion de tennis sait si un matelas soigne le mal de dos.", "Les matelas fermes conviennent mieux à certains dos que les matelas mous.", "Les sportifs de haut niveau dorment beaucoup pour bien récupérer.", "Le mal de dos est fréquent."],
  "popularite": ["Un produit très vendu est forcément efficace.", "Cette crème est vendue en pharmacie et en grande surface depuis des années.", "Les rides apparaissent avec l'âge.", "Les crèmes chères sont souvent mieux présentées que les autres."],
  "tradition": ["Ce qu'on a toujours fait est la meilleure façon de faire.", "Changer l'heure d'une réunion demande de prévenir toute l'équipe à l'avance.", "L'équipe préfère se réunir le matin, avant les rendez-vous.", "8 heures est une heure matinale."],
  "nature": ["Ce qui est naturel est sans danger.", "Les enfants aiment les sirops sucrés.", "Ce sirop est vendu sans ordonnance.", "Les plantes poussent sans engrais."],
  "emotion": ["Ce qui fait peur justifie à lui seul un achat.", "Un détecteur de fumée doit être installé dans le couloir, près des chambres.", "Les enfants dorment dans leur chambre, à l'étage.", "Les détecteurs de fumée sont chers."],
  "genetique": ["Une idée inventée pour de mauvaises raisons est forcément mauvaise.", "Une mesure de temps de travail se juge d'abord à son coût pour l'entreprise.", "Les patrons cherchent la publicité.", "La semaine de quatre jours existe dans plusieurs pays."],
  "homme-de-paille": ["Limiter les écrans à une heure revient à priver les enfants de toute technologie.", "Les enfants passent beaucoup de temps sur les écrans, surtout le week-end.", "Une heure d'écran par jour suffit pour faire ses devoirs et se détendre.", "Une limite qui vaut pour tous les enfants doit être appliquée de la même façon par toutes les familles."],
  "faux-dilemme": ["Il n'existe aucune autre façon de partir en vacances qu'avec une voiture neuve.", "Notre voiture actuelle consomme beaucoup et tombe souvent en panne sur les longs trajets.", "Les vacances font du bien.", "Une voiture neuve coûte cher, mais elle se revend mieux qu'une voiture d'occasion."],
  "juste-milieu": ["La vraie valeur se trouve toujours à mi-chemin entre deux estimations.", "Les prix de l'immobilier varient beaucoup d'un quartier à l'autre de la même ville.", "L'acheteur connaît bien le quartier.", "Une maison avec un grand jardin se vend en général plus cher qu'un appartement."],
  "fausse-analogie": ["Ce qui vaut pour l'entretien d'une machine vaut aussi pour un être humain.", "Un employé fatigué fait plus d'erreurs qu'un employé reposé, quel que soit son poste.", "Les machines doivent être entretenues.", "La productivité d'un service se mesure en heures travaillées et en dossiers traités."],
  "nirvana": ["Une protection qui n'est pas parfaite ne sert à rien.", "Les accidents de vélo arrivent surtout en ville.", "Les casques sont parfois inconfortables.", "Les cyclistes roulent de plus en plus."],
  "post-hoc": ["Ce qui précède un événement en est la cause.", "Changer de coiffeur coûte cher.", "Les recruteurs reçoivent beaucoup de candidatures.", "L'emploi était très demandé."],
  "correlation": ["Si deux choses varient ensemble, l'une cause l'autre.", "Le sommeil est important pour la santé.", "Les lycéens se couchent tard.", "Les notes sont données sur 20."],
  "pente-glissante": ["Autoriser une chose conduit forcément à autoriser des choses de plus en plus extrêmes.", "Les chiens doivent être tenus en laisse dans les lieux publics où jouent des enfants.", "Le parc a une grande pelouse.", "Une règle adoptée par la mairie s'applique à tous les habitants de la commune, sans exception."],
  "generalisation-hative": ["Deux cas suffisent pour juger tous les stagiaires.", "Les stagiaires changent chaque année.", "Arriver à l'heure est apprécié.", "Les stagiaires sont souvent jeunes."],
  "composition": ["Si chaque ingrédient est délicieux, le mélange l'est aussi.", "Le chocolat se marie bien avec la vanille.", "La recette est facile.", "Les gâteaux maison sont appréciés."],
  "ignorance": ["Ce qui n'a pas été prouvé faux est vrai.", "Les compléments alimentaires se vendent en pharmacie.", "Les essais cliniques prennent du temps.", "Ce complément contient des vitamines."],
  "cherry-picking": ["Les trois meilleurs numéros représentent bien l'ensemble.", "Une newsletter paraît chaque semaine et doit garder ses abonnés.", "Les abonnés lisent surtout le titre et le premier paragraphe.", "Les abonnés ouvrent tous les numéros."],
  "cause-unique": ["Un phénomène complexe n'a qu'une seule cause.", "Les élèves ont souvent un téléphone.", "Les élèves lisent moins de livres qu'avant.", "Les tests de lecture changent d'une année à l'autre."]
};

// ===================== Le débat à deux : cartes contrainte =====================
const CARTES_CONTRAINTE = [
  "Concédez un point avant de répondre.",
  "Trois phrases au plus.",
  "Appuyez-vous sur un chiffre que vous pouvez sourcer.",
  "Répondez à l'argument le plus fort de l'autre, pas au plus faible.",
  "Commencez par poser une question à l'autre.",
  "Donnez un exemple concret.",
  "Citez une objection à votre propre position, puis répondez-y.",
  "Aucun adjectif péjoratif.",
  "Dites ce qui vous ferait changer d'avis.",
  "Reformulez d'abord ce que l'autre vient de dire.",
  "Parlez des conséquences pour une personne précise.",
  "Comparez avec une autre situation, en précisant en quoi elle diffère.",
  "Employez « parce que » au moins deux fois.",
  "Distinguez ce que vous savez de ce que vous supposez.",
  "Proposez un compromis possible.",
  "Un seul argument, mais développé.",
  "Nommez la valeur qui guide votre position : liberté, sécurité, égalité…",
  "Indiquez votre degré de certitude, en pourcentage.",
  "Évitez les mots « toujours » et « jamais ».",
  "Terminez par un point d'accord avec l'autre."
];

// ===================== Outils =====================

// Section « Débattre », après « Raisonner », et son pictogramme : deux bulles de dialogue
SECTIONS_ATELIERS.splice(SECTIONS_ATELIERS.findIndex(s => s.id === "raisonner") + 1, 0,
  { id: "debattre", titre: "Débattre", intro: "Repérer un sophisme au fil d'un échange, réparer un argument, reformuler la position de l'autre : l'esprit critique en situation." });
PICTOS.bulles = '<path d="M4 8h26v16H16l-7 6v-6H4z" class="fond"/><path d="M4 8h26v16H16l-7 6v-6H4z"/><path d="M10 14h14M10 18.5h9"/><path d="M34 18h10v15h-4v6l-7-6H20v-5"/><path d="M26 28.5h12" class="pointille"/>';

const cleSophisme = id => "sophismes:" + id;
const ficheSophisme = id => INDEX.get(cleSophisme(id)).fiche;

// Quatre noms proposés pour une réplique fautive : la bonne réponse et sa voisine (champ distinction), puis une autre
// paire de voisins, sans lien avec la première. Avec deux leurres isolés, la seule paire de voisins désignait la bonne
// réponse (audit des motifs, 10 décembre 2026 : 51 % au lieu de 25 %). Repli : deux leurres, si aucune paire ne convient.
function optionsSophisme(id) {
  const fiche = ficheSophisme(id);
  const voisine = INDEX.get(fiche.distinction[0]);
  const exclues = new Set([cleSophisme(id), fiche.distinction[0], ...(PROCHES.get(cleSophisme(id)) || []), ...(PROCHES.get(fiche.distinction[0]) || [])]);
  const option = cle => ({ cle, fiche: INDEX.get(cle).fiche, type: INDEX.get(cle).type });
  const paire = melanger(SOPHISMES).map(f => [cleSophisme(f.id), f.distinction && f.distinction[0]])
    // Même type de voisine que la bonne réponse : un biais seul dans « Quel sophisme ? » s'éliminait, et désignait sinon
    // sa paire (la bonne réponse si la voisine de celle-ci est un biais ; deux leurres sinon). Audit du 10 décembre 2026
    .find(([a, b]) => b && INDEX.has(b) && !exclues.has(a) && !exclues.has(b) && INDEX.get(b).type === (voisine && voisine.type));
  const memeCategorie = melanger(SOPHISMES.filter(f => f.categorie === fiche.categorie && !exclues.has(cleSophisme(f.id))));
  const autres = melanger(SOPHISMES.filter(f => !exclues.has(cleSophisme(f.id)) && f.categorie !== fiche.categorie));
  const leurres = paire ? paire.map(option) : [...memeCategorie, ...autres].slice(0, 2).map(f => option(cleSophisme(f.id)));
  return melanger([option(cleSophisme(id)), option(fiche.distinction[0]), ...leurres]);
}

// Lien vers la fiche d'un sophisme
const lienSophisme = id => lienVers("#sophismes/" + id, ficheSophisme(id).nom);

// Sophismes d'une réplique, toujours sous forme de liste (une réplique de niveau 3 peut en contenir deux)
const sophismesDe = r => !r.sophisme ? [] : Array.isArray(r.sophisme) ? r.sophisme : [r.sophisme];
const nomsSophismes = ids => ids.map(id => ficheSophisme(id).nom).join(LANGUE === "en" ? " and " : " et ");

// Réciproque de la fonction de répartition de la loi normale centrée réduite (Φ⁻¹),
// par l'approximation rationnelle de Peter Acklam (erreur relative inférieure à 1,15 × 10⁻⁹) :
// une fraction rationnelle au centre, une autre dans chaque queue (p < 0,02425 ou p > 0,97575).
function phiInverse(p) {
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239];
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
  const bas = 0.02425;
  if (p < bas) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - bas) {
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  const q = p - 0.5, r = q * q;
  return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

// Sensibilité d′ de la théorie de la détection du signal, avec la correction de 0,5 (log-linéaire)
// qui évite les taux de 0 ou de 1 : H = (détections + 0,5) / (sophismes + 1), F = (fausses alertes + 0,5) / (recevables + 1)
function dPrime(detections, sophismes, faussesAlertes, recevables) {
  const h = tauxCorrige(detections, sophismes), f = tauxCorrige(faussesAlertes, recevables);
  // Taux bruts égaux (toujours « Recevable », toujours « Sophisme »…) : aucune discrimination, d′ nul. La correction
  // log-linéaire donnait sinon un d′ positif quand les deux nombres diffèrent (+0,15 pour 5 et 7, audit D5)
  if (detections * recevables === faussesAlertes * sophismes) return { d: 0, h, f };
  return { d: phiInverse(h) - phiInverse(f), h, f };
}

// Une réplique de débat, avec son auteur
function blocReplique(r, classe) {
  const bloc = el("div", "replique" + (classe ? " " + classe : ""));
  bloc.append(el("span", "replique-qui", r.qui), el("p", classe ? null : "cas", r.texte));
  return bloc;
}

// Correction d'une réplique : verdict, explication et lien vers la fiche
// Formes particulières d'un sophisme plus général : nommer le sophisme général n'est pas faux, seulement moins précis
// (donnees.js, fiche « tu-quoque » : « une forme particulière d'attaque personnelle »)
const FORMES_PARTICULIERES = { "tu-quoque": "ad-hominem" };
const nommeJuste = (attendu, choisi) => choisi === attendu || FORMES_PARTICULIERES[attendu] === choisi;

// Pourquoi ce n'est pas l'option proche : la distinction de la fiche avec sa voisine (proposée parmi les choix), et,
// si le joueur a choisi une autre fiche, la distinction de celle-ci avec la bonne réponse, ou sa définition.
// attendu : identifiant de sophisme ; cleChoisie : clé complète de la fiche choisie (« sophismes:… », « biais:… ») ou null
function noteProche(attendu, cleChoisie) {
  const bloc = el("div", "note-proche");
  const fiche = ficheSophisme(attendu), cleAttendue = cleSophisme(attendu);
  if (cleChoisie && cleChoisie === cleSophisme(FORMES_PARTICULIERES[attendu] || "")) {
    bloc.appendChild(paragraphe(T("« {0} » n'est pas faux : c'en est la forme générale. « {1} » est plus précis : {2}", INDEX.get(cleChoisie).fiche.nom, fiche.nom, fiche.distinction[1])));
    return bloc;
  }
  const [cleVoisine, texte] = fiche.distinction;
  const voisine = INDEX.get(cleVoisine);
  if (voisine) bloc.appendChild(paragraphe(T("À ne pas confondre avec « {0} » : {1}", voisine.fiche.nom, texte)));
  const autre = cleChoisie && cleChoisie !== cleAttendue && cleChoisie !== cleVoisine ? INDEX.get(cleChoisie) : null;
  if (autre) bloc.appendChild(paragraphe(T("Votre choix, « {0} » : {1}", autre.fiche.nom, autre.fiche.distinction && autre.fiche.distinction[0] === cleAttendue ? autre.fiche.distinction[1] : autre.fiche.definition)));
  return bloc;
}

function corrigerReplique(retour, r, verdict, juste) {
  retour.appendChild(el("p", "verdict " + (juste ? "juste" : "faux"), verdict));
  retour.appendChild(paragraphe(r.pourquoi));
  if (r.proche) retour.appendChild(paragraphe(r.proche));
  if (r.sophisme) {
    const l = el("div", "voir-aussi");
    sophismesDe(r).forEach(id => l.appendChild(lienSophisme(id)));
    retour.appendChild(l);
  }
}

// Niveau 3 : nommer le ou les sophismes parmi tous ceux de leur catégorie (choix multiple si deux sophismes)
// libre (niveau 5) : le nombre de sophismes n'est pas annoncé, et une catégorie de plus que celles en jeu est proposée
function nommerParmiCategories(zone, attendus, conclure, options = {}) {
  const enJeu = [...new Set(attendus.map(id => ficheSophisme(id).categorie))];
  const categories = options.libre ? [...enJeu, melanger([...new Set(SOPHISMES.map(f => f.categorie))].filter(c => !enJeu.includes(c)))[0]] : enJeu;
  const candidats = SOPHISMES.filter(f => categories.includes(f.categorie));
  zone.appendChild(el("p", "consigne", options.libre ? T("Lequel, ou lesquels ? Le nombre n'est pas donné.") : attendus.length > 1 ? T("Cette réplique en contient deux : lesquels ?") : T("Lequel ? (catégorie « {0} »)", T(categories[0]))));
  const choisis = new Set();
  const valider = el("button", "bouton large", "Valider");
  valider.dataset.valider = "1";
  valider.disabled = true;
  const boutons = candidats.map((f, k) => {
    const b = boutonChoix(f.nom, k);
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      if (choisis.has(f.id)) choisis.delete(f.id);
      else if (options.libre || choisis.size < attendus.length) choisis.add(f.id);
      else if (attendus.length === 1) { choisis.clear(); choisis.add(f.id); }
      boutons.forEach((x, j) => { const pris = choisis.has(candidats[j].id); x.classList.toggle("choisi", pris); x.setAttribute("aria-pressed", String(pris)); });
      valider.disabled = options.libre ? choisis.size === 0 : choisis.size !== attendus.length;
    });
    zone.appendChild(b);
    return b;
  });
  zone.appendChild(valider);
  valider.addEventListener("click", () => {
    valider.remove();
    boutons.forEach((b, j) => {
      b.disabled = true;
      b.classList.remove("choisi");
      if (attendus.includes(candidats[j].id)) b.classList.add("juste");
      else if (choisis.has(candidats[j].id) && !attendus.some(id => FORMES_PARTICULIERES[id] === candidats[j].id)) b.classList.add("faux");
    });
    // Chaque sophisme attendu doit être nommé, lui ou sa forme générale (FORMES_PARTICULIERES)
    // En mode libre, un sophisme choisi en trop (ni attendu, ni forme générale d'un attendu) rend la réponse fausse
    const enTrop = [...choisis].some(c => !attendus.some(id => nommeJuste(id, c)));
    const nomme = attendus.every(id => [...choisis].some(c => nommeJuste(id, c))) && !enTrop;
    const exact = attendus.every(id => choisis.has(id));
    conclure(nomme, exact ? T("Juste : {0}.", nomsSophismes(attendus)) : nomme ? T("Juste, et plus précisément : {0}.", nomsSophismes(attendus)) : T("Sophisme repéré, mais il s'agit de : {0}.", nomsSophismes(attendus)), [...choisis]);
  });
}

// Mode chrono du débat truqué : des répliques de tous les débats, « recevable » ou « sophisme »
function chronoDebat(zone, relancer) {
  const toutes = DEBATS.flatMap(d => d.repliques);
  partieChrono(zone, {
    cle: "debat", titre: "Le débat truqué, en chrono", relancer,
    tirer: () => {
      const r = toutes[Math.floor(Math.random() * toutes.length)];
      return { texte: r.qui + " : « " + r.texte + " »", options: ["Recevable", "Sophisme"], juste: r.sophisme ? 1 : 0, explication: r.pourquoi };
    }
  });
}

// « Changer d'avis » : trois thèses (dont une que la réparation contredit), l'accord du joueur de 0 à 100, puis les trois
// arguments, mélangés. Bien réviser une thèse : bouger d'au moins 10 points dans le sens de l'argument solide, et pas de
// 10 points vers la thèse pour un sophisme ; déjà au bout du curseur, elle n'est pas notée. Ni points ni maîtrise.
function changerAvis(zone, relancer) {
  const element = cle => REPARATIONS.find(x => (x.id || x.s) === cle);
  const contre = CHANGER_AVIS.filter(c => c[2] < 0), pour = CHANGER_AVIS.filter(c => c[2] > 0);
  const tours = melanger([melanger(contre)[0], ...melanger(pour).slice(0, 2)]);
  let t = 0, bons = 0, total = 0;
  const tour = () => {
    zone.replaceChildren();
    if (t >= tours.length) return bilanAvis();
    const [cle, these, sens] = tours[t], x = element(cle);
    const args = melanger([{ texte: x.arg, sophisme: x.s }, { texte: x.autre[0], sophisme: x.autre[1] }, { texte: x.rep[0], solide: true, pourquoi: x.rep[1] }]);
    zone.append(el("p", "consigne", T("Changer d'avis : thèse {0} sur {1}", t + 1, tours.length)), el("p", "cas", these));
    const curseur = el("input", "curseur");
    curseur.type = "range"; curseur.min = 0; curseur.max = 100; curseur.step = 5; curseur.value = 50;
    curseur.setAttribute("aria-label", T("Votre accord avec la thèse"));
    const aff = el("p", "valeur-curseur");
    const maj = () => { aff.textContent = typo(T("Votre accord : {0} sur 100", curseur.value)); };
    curseur.addEventListener("input", maj);
    maj();
    const consigne = el("p", "consigne", "Avant tout argument, à quel point êtes-vous d'accord ?");
    const valider = el("button", "bouton", "Valider");
    valider.dataset.valider = "1";
    const suite = el("div");
    zone.append(consigne, aff, curseurAvecBoutons(curseur, 5, aff), valider, suite);
    // La thèse entière est notée, pas chaque argument : ne jamais toucher le curseur passait les deux sophismes, et
    // « déjà au bout » passait l'argument solide (8 sur 9 sans rien lire ; audit des motifs du 16 décembre 2026, n° 2)
    let k = -1, avant = 50, sophismeVers = 0, solideBouge = 0, solideAuBout = false;
    valider.addEventListener("click", () => {
      const v = Number(curseur.value);
      if (k >= 0) {
        const a = args[k], d = v - avant;
        const auBout = a.solide && d * sens < 10 && (sens > 0 ? avant >= 95 : avant <= 5);
        if (a.solide) { solideBouge = d * sens; solideAuBout = auBout; } else sophismeVers = Math.max(sophismeVers, d);
        const bien = a.solide ? d * sens >= 10 : d < 10;
        const retour = el("div", "retour-quiz");
        retour.append(el("p", "verdict " + (auBout ? "" : bien ? "juste" : "faux"), a.solide
          ? (auBout ? T("Vous étiez déjà au bout du curseur : cet argument ne pouvait pas vous faire bouger davantage.")
            : bien ? T("Bien révisé : cet argument apporte une raison, et vous en avez tenu compte.")
            : T(sens > 0 ? "Cet argument apporte une raison d'être plus d'accord : il méritait de vous faire bouger." : "Cet argument apporte une raison d'être moins d'accord : il méritait de vous faire bouger."))
          : (bien ? T("Bien tenu : ce sophisme ne donnait aucune raison de bouger.") : T("Ce sophisme ne donnait aucune raison d'être plus d'accord."))),
          a.solide ? paragraphe(a.pourquoi) : paragraphe(T("Sophisme : {0}.", ficheSophisme(a.sophisme).nom) + " " + ficheSophisme(a.sophisme).definition));
        if (!a.solide) { const l = el("div", "voir-aussi"); l.appendChild(lienSophisme(a.sophisme)); retour.appendChild(l); }
        suite.appendChild(retour);
      }
      avant = v; k++;
      if (k >= args.length) {
        // Bien révisé : l'argument solide a fait bouger d'au moins 10 points dans son sens, et aucun sophisme d'autant vers
        // la thèse ; déjà au bout du curseur avant l'argument solide, la thèse ne compte que si un sophisme a fait bouger
        if (!solideAuBout || sophismeVers >= 10) { total++; bons += solideBouge >= 10 && sophismeVers < 10 ? 1 : 0; }
        valider.remove(); curseur.disabled = true;
        const b = boutonSuivant(t === tours.length - 1 ? "Voir le bilan" : "Thèse suivante", () => { t++; tour(); });
        suite.appendChild(b);
        montrer(suite.lastChild.previousSibling || suite);
        return;
      }
      consigne.textContent = T("Après l'argument {0}, à quel point êtes-vous d'accord ?", k + 1);
      suite.append(el("p", "consigne", T("Argument {0} sur {1}", k + 1, args.length)), el("p", "cas", args[k].texte));
      montrer(suite);
    });
  };
  const bilanAvis = () => {
    zone.append(el("p", "consigne", "Bilan"), paragraphe(total ? T("Révisé à bon escient : {0} sur {1} thèses.", bons, total)
      : T("Aucune thèse n'a pu être notée : vous étiez au bout du curseur avant chaque argument solide.")));
    ajouterExplication(zone, "Changer d'avis, à bon escient", [
      "Un esprit ouvert ne change pas d'avis à chaque argument : il bouge quand on lui donne une raison, et seulement alors. Un sophisme, même habile, ne devrait pas déplacer votre accord ; un argument solide le devrait, même s'il va contre ce que vous pensiez.",
      "Une thèse compte comme révisée à bon escient quand l'argument solide vous a fait bouger d'au moins 10 points dans son sens, sans qu'un sophisme vous ait fait bouger d'autant vers la thèse. Si vous étiez déjà au bout du curseur, elle n'est pas notée.",
      "Une des trois thèses était contredite par son argument solide : c'est là que l'on mesure si l'on sait réviser sa position."
    ], [["#tests/reparer", "Réparer l'argument"]]);
    noterActivite();
    boutonRejouer(zone, () => changerAvis(zone, relancer));
    const retour = el("button", "lien-bouton", "Revenir à « Réparer l'argument »");
    retour.addEventListener("click", relancer);
    zone.appendChild(retour);
  };
  tour();
}

// ===================== Ateliers =====================

EXPERIENCES.push(
  // ---------------------------------------------------------------
  {
    id: "debat-truque",
    section: "debattre",
    picto: "bulles",
    couleur: "#a8432e",
    duree: "6 min",
    titre: "Le débat truqué",
    resume: T("Un débat fictif, réplique par réplique : recevable ou sophisme ? Et lequel ? Attention aux fausses alertes : un ton vif ou une autorité compétente ne font pas un sophisme. {0} débats.", DEBATS.length),
    lancer(zone) {
      // Le débat est tiré au niveau du joueur ; le niveau s'ajuste d'une partie à l'autre
      const niveau = niveauAtelier("debat-truque").niveau;
      const debat = tirerSelonNiveau("debats", DEBATS, 1, niveau)[0];
      const relancer = () => EXPERIENCES.find(e => e.id === "debat-truque").lancer(zone);
      zone.replaceChildren();
      derouler(zone, debat.repliques, (r, zone, fini) => {
        if (r === debat.repliques[0]) {
          zone.insertBefore(choixNiveau("debat-truque", relancer), zone.firstChild);
          // Mode sobre : pas de chrono (même choix que pour le quiz : le site entraîne la réflexion lente)
          if (!modeSobre()) {
            const chrono = el("button", "lien-bouton", "Mode chrono : 60 secondes");
            chrono.addEventListener("click", () => chronoDebat(zone, relancer));
            zone.insertBefore(chrono, zone.children[1]);
          }
        }
        zone.appendChild(el("p", "consigne", T("{0} (niveau {1})", T(debat.titre), debat.niveau)));
        zone.appendChild(paragraphe(debat.contexte, "source"));
        // Les deux répliques précédentes, pour suivre l'échange
        const k = debat.repliques.indexOf(r);
        debat.repliques.slice(Math.max(0, k - 2), k).forEach(p => zone.appendChild(blocReplique(p, "precedente")));
        zone.appendChild(blocReplique(r));
        const choix = [boutonChoix("Recevable", 0), boutonChoix("Sophisme", 1)];
        choix.forEach(b => zone.appendChild(b));
        const terminer = (resultat, verdict, juste, note) => {
          const retour = el("div", "retour-quiz");
          corrigerReplique(retour, r, verdict, juste);
          if (note) retour.insertBefore(note, retour.lastChild);
          zone.appendChild(retour);
          fini(resultat, retour);
        };
        choix[0].addEventListener("click", () => {
          choix.forEach(b => { b.disabled = true; });
          choix[0].classList.add(r.sophisme ? "faux" : "juste");
          if (r.sophisme) choix[1].classList.add("juste");
          terminer({ sophisme: !!r.sophisme, alerte: false, nomme: false },
            r.sophisme ? T("Sophisme manqué : {0}.", nomsSophismes(sophismesDe(r))) : T("Juste : réplique recevable."), !r.sophisme);
        });
        choix[1].addEventListener("click", () => {
          choix.forEach(b => { b.disabled = true; });
          if (!r.sophisme) {
            choix[1].classList.add("faux");
            choix[0].classList.add("juste");
            terminer({ sophisme: false, alerte: true, nomme: false }, "Fausse alerte : cette réplique est recevable.", false);
            return;
          }
          choix[1].classList.add("juste");
          const attendus = sophismesDe(r);
          // Niveau 3 : choisir parmi tous les sophismes de la catégorie (ou des catégories) concernée(s)
          if (debat.niveau >= 3) return nommerParmiCategories(zone, attendus, (nomme, verdict, choisis) => {
            const note = el("div");
            // Une note par sophisme attendu ; le choix du joueur n'y figure que s'il n'en attendait qu'un, ou s'il a nommé sa forme générale
            const cleDe = c => c ? cleSophisme(c) : null;
            attendus.forEach(id => note.appendChild(noteProche(id, cleDe(attendus.length === 1 ? choisis[0] : choisis.find(c => !attendus.includes(c) && FORMES_PARTICULIERES[id] === c)))));
            terminer({ sophisme: true, alerte: true, nomme }, verdict, nomme, note);
          }, { libre: debat.niveau === 5 });
          zone.appendChild(el("p", "consigne", "Lequel ?"));
          const options = optionsSophisme(r.sophisme);
          const boutons = options.map((o, i) => {
            const b = boutonChoix(o.fiche.nom, i);
            b.addEventListener("click", () => {
              boutons.forEach(x => { x.disabled = true; });
              const choisi = o.cle.startsWith("sophismes:") ? o.cle.slice(10) : null;
              const nomme = nommeJuste(r.sophisme, choisi);
              boutons[options.findIndex(x => x.cle === cleSophisme(r.sophisme))].classList.add("juste");
              if (!nomme) b.classList.add("faux");
              terminer({ sophisme: true, alerte: true, nomme }, choisi === r.sophisme ? T("Juste : {0}.", ficheSophisme(r.sophisme).nom)
                : nomme ? T("Juste, et plus précisément : {0}.", ficheSophisme(r.sophisme).nom) : T("Sophisme repéré, mais il s'agit de : {0}.", ficheSophisme(r.sophisme).nom), nomme, noteProche(r.sophisme, o.cle));
            });
            zone.appendChild(b);
            return b;
          });
        });
      }, resultats => {
        const sophismes = resultats.filter(x => x.sophisme).length, recevables = resultats.length - sophismes;
        const detections = resultats.filter(x => x.sophisme && x.alerte).length;
        const nommes = resultats.filter(x => x.nomme).length;
        const fausses = resultats.filter(x => !x.sophisme && x.alerte).length;
        const justes = resultats.filter(x => x.sophisme === x.alerte).length;
        const { d } = dPrime(detections, sophismes, fausses, recevables);
        noterPartieEntiere("debat-truque", niveau, resultats.map(x => x.sophisme === x.alerte));
        const historique = lire("debats", []);
        historique.push({ j: aujourdHui(), d: Number(d.toFixed(2)), det: detections, s: sophismes, fa: fausses, r: recevables, id: debat.id });
        ecrire("debats", historique.slice(-30));
        afficherScore(zone, "debat-truque", justes, resultats.length);
        const liste = el("ul", "liste-simple");
        liste.append(el("li", null, T("Sophismes repérés : {0} sur {1}", detections, sophismes) + (detections ? T(nommes > 1 ? ", dont {0} bien nommés" : ", dont {0} bien nommé", nommes) : "")),
          el("li", null, T("Fausses alertes : {0} sur {1} répliques recevables", fausses, recevables)),
          el("li", null, T("Sensibilité d′ = {0}", fr(Number(d.toFixed(2))))));
        zone.appendChild(liste);
        zone.appendChild(paragraphe("Le d′ mesure votre capacité à distinguer les sophismes des répliques recevables, indépendamment de votre tendance à crier au sophisme : 0 correspond au hasard, 1 à une distinction nette, 2 ou plus à une très bonne distinction. Avec douze répliques, la mesure reste approximative.", "source"));
        const { h, f } = dPrime(detections, sophismes, fausses, recevables);
        const z = x => fr(Number(x.toFixed(2)));
        zone.appendChild(calculEnDetail([
          "Taux de détection H et taux de fausses alertes F, avec une correction de 0,5 qui évite les taux de 0 ou de 1 :",
          T("= H = (détections + 0,5) / (sophismes + 1) = ({0} + 0,5) / ({1} + 1) = {2}", detections, sophismes, z(h)),
          T("= F = (fausses alertes + 0,5) / (recevables + 1) = ({0} + 0,5) / ({1} + 1) = {2}", fausses, recevables, z(f)),
          "On convertit chaque taux en écart à la moyenne d'une loi normale (Φ⁻¹, la réciproque de sa fonction de répartition), puis on fait la différence :",
          T("= d′ = Φ⁻¹(H) − Φ⁻¹(F) = {0} − ({1}) = {2}", z(phiInverse(h)), z(phiInverse(f)), z(d)),
          "Répondre « sophisme » à tout ferait monter H, mais aussi F : le d′ ne bougerait guère. Seule une meilleure distinction le fait monter."
        ]));
        ajouterExplication(zone, "Repérer sans tout soupçonner", [
          "On peut apprendre à reconnaître des techniques de manipulation : après de courtes vidéos présentant cinq d'entre elles (langage émotionnel, incohérence, faux dilemme, bouc émissaire, attaque personnelle), des participants les repéraient mieux, avec des effets de 0,28 à 0,68 écart-type en laboratoire, et d'environ 5 % lors d'un essai sur YouTube (Roozenbeek et al., Science Advances, 2022).",
          "Mais un entraînement peut aussi rendre méfiant envers tout. En réanalysant deux jeux de ce type avec les outils de la détection du signal, Modirrousta-Galian et Higham (2023) concluent qu'ils font surtout répondre « faux » plus souvent, sans mieux distinguer le vrai du faux ; ce résultat est discuté. D'où le décompte séparé des fausses alertes, et le d′, qui en tient compte.",
          "Un ton vif, une affirmation discutable ou l'avis d'un expert compétent ne sont pas des sophismes. Et une conclusion n'est pas fausse parce qu'elle a été mal défendue."
        ], [["#sophismes/sophisme-sophisme", "Sophisme du sophisme"], ["#guide/debattre", "Débattre honnêtement"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "debat-truque").lancer(zone), "Un autre débat");
      }, "Réplique", { id: "debat-truque", points: r => r && r.sophisme === r.alerte ? 1 : 0 });
    }
  },
  // ---------------------------------------------------------------
  {
    id: "reparer",
    section: "debattre",
    picto: "bulles",
    couleur: "#3d6b4f",
    duree: "5 min",
    titre: "Réparer l'argument",
    resume: T("Dénoncer un sophisme ne suffit pas. Parmi quatre réécritures, trouvez celle qui corrige le raisonnement : elle appuie la conclusion, ou une conclusion plus juste, sur une raison valable. {0} arguments, dix par partie.", REPARATIONS.length),
    lancer(zone) {
      const LIBELLES = {
        rep: "Réparation",
        autre: "Autre sophisme",
        acc: "Simple accusation",
        concl: "Conclusion abandonnée"
      };
      // Niveaux : 1 et 2, réparer ; 3, trouver d'abord la prémisse cachée dont dépend l'argument ; 4, le sophisme n'est
      // plus annoncé : le reconnaître (parmi quatre, dont son voisin, ou « Aucun »), puis réparer ; 5, le reconnaître,
      // trouver la prémisse cachée, puis réparer. Chaque étape compte pour une part égale. Aux niveaux 4 et 5, environ
      // une question sur cinq est un argument qui tient (PIEGES_REPARER) : la bonne réponse est alors « Aucun ».
      const niveauDe = x => NIVEAU_1_REPARATIONS.includes(x.s) && !x.id ? 1 : 2;
      const relancerReparer = () => EXPERIENCES.find(e => e.id === "reparer").lancer(zone);
      deroulerNiveaux(zone, {
        id: "reparer", n: 10, libelle: "Argument", relancer: relancerReparer,
        // Variante « Changer d'avis » (raisonnement ouvert), proposée avant la première question
        avant: z => { const b = el("button", "lien-bouton", "Variante : changer d'avis"); b.addEventListener("click", () => changerAvis(zone, relancerReparer)); z.appendChild(b); },
        estJuste: justeOuPresque,
        // Niveaux 4 et 5 : une question sur cinq environ est un argument qui tient, pour que « il y a forcément un
        // sophisme » ne devienne pas une certitude
        tirer: niveau => niveau >= 4 && Math.random() < 0.2
          ? Object.assign({ piege: true, identifier: true }, tirerSelonNiveau("reparer:piege", PIEGES_REPARER, 1, 4, x => x.id, () => 4)[0])
          : niveau === 3 || niveau === 5
          ? Object.assign({ premisse: true, identifier: niveau === 5 }, tirerSelonNiveau("reparer:" + niveau, REPARATIONS.filter(x => PREMISSES[x.s] && !x.id), 1, niveau, x => x.s, () => niveau)[0])
          : niveau === 4
            ? Object.assign({ identifier: true }, tirerSelonNiveau("reparer:4", REPARATIONS, 1, 4, x => x.id || x.s, () => 4)[0])
            : tirerSelonNiveau("reparer", REPARATIONS, 1, niveau, x => x.id || x.s, niveauDe)[0]
      }, (x, zone, fini) => {
        zone.appendChild(el("p", "consigne", x.identifier ? T("Cet argument tient-il ?") : T("Cet argument commet un sophisme : {0}", ficheSophisme(x.s).nom.toLowerCase())));
        zone.appendChild(el("p", "cas", x.arg));
        // Étapes avant la réparation (niveaux 3 à 5) : points obtenus à chacune, 0 ou 1
        const pointsEtapes = [];
        const etapeReparation = () => {
        zone.appendChild(el("p", "consigne", "Quelle réécriture le répare, en appuyant sa conclusion sur une raison valable ?"));
        const options = melanger([["rep", x.rep[0]], ["autre", x.autre[0]], ["acc", x.acc], ["concl", x.concl]]);
        const boutons = options.map(([type, texte], i) => {
          const b = boutonChoix(texte, i);
          b.addEventListener("click", () => {
            boutons.forEach(y => { y.disabled = true; });
            boutons[options.findIndex(([t]) => t === "rep")].classList.add("juste");
            if (type !== "rep") b.classList.add("faux");
            const retour = el("div", "retour-quiz");
            retour.appendChild(el("p", "verdict " + (type === "rep" ? "juste" : "faux"), type === "rep" ? "Juste." : "Ce n'est pas une réparation."));
            const explications = {
              rep: x.rep[1],
              autre: T("Garde la conclusion, mais commet un autre sophisme : {0}.", ficheSophisme(x.autre[1]).nom.toLowerCase()) + " " + ficheSophisme(x.autre[1]).definition,
              acc: "Dénoncer le sophisme ne fournit aucune raison, ni pour la conclusion ni contre elle : l'argument n'est pas réparé.",
              concl: "Évite le défaut en renonçant à ce que l'argument voulait établir, sans apporter de raison : rien n'est réparé."
            };
            const liste = el("ul", "liste-simple");
            ["rep", "autre", "acc", "concl"].forEach(t => {
              const li = el("li");
              li.append(el("strong", null, T("{0} : ", T(LIBELLES[t]))), texteNoeud(explications[t]));
              liste.appendChild(li);
            });
            retour.appendChild(liste);
            const l = el("div", "voir-aussi");
            l.appendChild(lienSophisme(x.s));
            if (x.autre[1] !== x.s) l.appendChild(lienSophisme(x.autre[1]));
            retour.appendChild(l);
            zone.appendChild(retour);
            fini(pointsEtapes.length ? (pointsEtapes.reduce((a, b) => a + b, 0) + (type === "rep" ? 1 : 0)) / (pointsEtapes.length + 1) : type === "rep", retour);
          });
          zone.appendChild(b);
          return b;
        });
        };
        // Niveaux 4 et 5 : reconnaître le sophisme, parmi quatre dont son voisin ; la note dit ce qui les sépare
        const etapeIdentifier = suite => {
          zone.appendChild(el("p", "consigne", x.piege ? "Quel sophisme commet-il, s'il en commet un ?" : "D'abord : quel sophisme commet-il, s'il en commet un ?"));
          // Quatre sophismes en deux paires de voisins (le bon, ou celui auquel le piège ressemble, avec sa voisine), puis
          // « Aucun ». Avec trois, la seule paire de voisins restante désignait la bonne réponse (audit des motifs)
          const cible = x.piege ? x.ressemble : x.s;
          const options = [...optionsSophisme(cible), { cle: "aucun", fiche: { nom: T("Aucun : l'argument tient") } }];
          const boutonsS = options.map((o, k) => {
            const b = boutonChoix(o.fiche.nom, k);
            b.addEventListener("click", () => {
              boutonsS.forEach(y => { y.disabled = true; });
              const bon = options.findIndex(y => y.cle === (x.piege ? "aucun" : cleSophisme(x.s)));
              boutonsS[bon].classList.add("juste");
              if (x.piege) {
                const tient = o.cle === "aucun";
                if (!tient) b.classList.add("faux");
                const retourP = el("div", "retour-quiz");
                const l = el("div", "voir-aussi");
                l.appendChild(lienSophisme(x.ressemble));
                retourP.append(el("p", "verdict " + (tient ? "juste" : "faux"), tient ? T("Juste : l'argument tient.") : T("L'argument tient : il ne commet aucun sophisme.")),
                  paragraphe(x.pourquoi), paragraphe(T("Il ressemble pourtant à : {0}.", ficheSophisme(x.ressemble).nom.toLowerCase()), "source"), l);
                zone.appendChild(retourP);
                return fini(tient, retourP);
              }
              const nomme = nommeJuste(x.s, o.cle.startsWith("sophismes:") ? o.cle.slice(10) : null);
              if (!nomme) b.classList.add("faux");
              pointsEtapes.push(nomme ? 1 : 0);
              const retourS = el("div", "retour-quiz");
              retourS.append(el("p", "verdict " + (nomme ? "juste" : "faux"), T(nomme ? "Juste : {0}." : "Il s'agit de : {0}.", ficheSophisme(x.s).nom)), noteProche(x.s, o.cle));
              zone.appendChild(retourS);
              const bouton = el("button", "bouton", x.premisse ? "Trouver la prémisse cachée" : "Réparer l'argument");
              bouton.dataset.suivant = "1";
              bouton.addEventListener("click", () => { bouton.remove(); suite(); remonter([...zone.querySelectorAll(".consigne")].pop(), true); });
              retourS.appendChild(bouton);
              montrer(retourS);
            });
            zone.appendChild(b);
            return b;
          });
        };
        if (x.piege) return etapeIdentifier();
        if (!x.premisse) return x.identifier ? etapeIdentifier(etapeReparation) : etapeReparation();
        if (x.identifier) return etapeIdentifier(etapePremisse);
        etapePremisse();
        function etapePremisse() {
        zone.appendChild(el("p", "consigne", x.identifier ? "Ensuite : de quelle prémisse cachée dépend cet argument ?" : "D'abord : de quelle prémisse cachée dépend cet argument ?"));
        const premisses = melanger(PREMISSES[x.s].map((t, k) => [t, k === 0]));
        const boutonsP = premisses.map(([t, bonne], k) => {
          const b = boutonChoix(t, k);
          b.addEventListener("click", () => {
            boutonsP.forEach(y => { y.disabled = true; });
            boutonsP[premisses.findIndex(([, j]) => j)].classList.add("juste");
            if (!bonne) b.classList.add("faux");
            pointsEtapes.push(bonne ? 1 : 0);
            const retourP = el("div", "retour-quiz");
            retourP.append(el("p", "verdict " + (bonne ? "juste" : "faux"), bonne ? T("Juste.") : T("La prémisse cachée est : « {0} »", T(PREMISSES[x.s][0]))),
              paragraphe("C'est elle qui, une fois écrite, montre la faille : elle est fausse ou au moins discutable. Les autres propositions peuvent être vraies, mais l'argument n'en a pas besoin."));
            zone.appendChild(retourP);
            const suite = el("button", "bouton", "Réparer l'argument");
            suite.dataset.suivant = "1";
            suite.addEventListener("click", () => { suite.remove(); etapeReparation(); remonter([...zone.querySelectorAll(".consigne")].pop(), true); });
            retourP.appendChild(suite);
            montrer(retourP);
          });
          zone.appendChild(b);
          return b;
        });
        }
      }, resultats => {
        const totalRep = Number(sommeResultats(resultats).toFixed(1));
        afficherScore(zone, "reparer", totalRep, resultats.length, fr(totalRep) + " / " + resultats.length);
        ajouterExplication(zone, "Critiquer, puis reconstruire", [
          "Repérer un sophisme montre qu'un argument ne prouve pas sa conclusion ; cela ne montre pas que la conclusion est fausse. Pour savoir ce qu'elle vaut, il faut chercher de meilleures raisons, pour ou contre.",
          "Une réparation donne à la conclusion, ou à une conclusion plus juste, un appui légitime : un fait vérifiable, une comparaison, une mesure, ou une prémisse qui rend le raisonnement valide. Quand aucun appui n'existe, la conclusion honnête est souvent plus modeste, et il faut le reconnaître."
        ], [["#sophismes/sophisme-sophisme", "Sophisme du sophisme"], ["#guide/methode", "Examiner une affirmation"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "reparer").lancer(zone));
      }, "Argument");
    }
  },
  // ---------------------------------------------------------------
  {
    id: "reformuler",
    section: "debattre",
    picto: "bulles",
    couleur: "#2f6db5",
    duree: "5 min",
    titre: "Reformuler sans trahir",
    resume: T("Avant de critiquer une position, savoir la redire : trouvez la reformulation fidèle, puis la version la plus forte que son auteur accepterait encore. {0} positions.", REFORMULATIONS.length),
    lancer(zone) {
      const TYPES_REFORMULATION = {
        fidele: ["Fidèle", "Elle dit ce que l'auteur a dit, ni plus ni moins."],
        paille: ["Homme de paille", "Elle déforme la position en la rendant plus extrême ou plus faible : facile à réfuter, mais ce n'est plus la sienne."],
        acier: ["Homme d'acier", "Elle garde la position et la renforce : meilleures raisons, limites assumées, objections prévues. L'auteur l'accepterait, et c'est elle qu'il faut discuter."],
        hors: ["Hors sujet", "Elle parle d'autre chose que de la position exprimée."]
      };
      // Les deux confusions les plus fréquentes, entre deux versions que l'auteur accepterait : ce qui les sépare
      const CONFUSIONS = {
        "fidele-acier": "Les deux versions sont acceptables pour l'auteur, mais l'homme d'acier en dit plus que lui : il ajoute des raisons, des conditions ou des limites qu'il n'a pas formulées. Fidèle veut dire ni plus ni moins.",
        "acier-fidele": "La version fidèle est exacte, mais elle ne renforce rien : ni meilleure raison, ni limite assumée, ni réponse à une objection. C'est la version d'acier qu'il faut discuter.",
        "acier-paille": "L'homme de paille change la position au lieu de la renforcer : il la rend plus extrême ou plus faible, et l'auteur ne la reconnaîtrait pas.",
        "fidele-paille": "L'homme de paille ressemble à la position, mais il la grossit : l'auteur ne la reconnaîtrait pas."
      };
      // Juste : les deux questions réussies (fidèle puis acier) ; c'est ce qui fait monter le niveau
      deroulerNiveaux(zone, {
        id: "reformuler", n: 5, libelle: "Position", estJuste: r => r === 2, points: r => r, max: 2,
        relancer: () => EXPERIENCES.find(e => e.id === "reformuler").lancer(zone),
        tirer: niveau => tirerSelonNiveau("reformuler", REFORMULATIONS, 1, niveau)[0]
      }, (x, zone, fini) => {
        zone.appendChild(el("p", "consigne", x.auteur));
        zone.appendChild(el("p", "cas", "« " + x.position + " »"));
        const options = melanger(["fidele", "paille", "acier", "hors"]);
        let points = 0;
        const etape = (question, attendu, suite) => {
          zone.appendChild(el("p", "consigne", question));
          const boutons = options.map((t, i) => {
            const b = boutonChoix(x[t], i);
            b.addEventListener("click", () => {
              boutons.forEach(y => { y.disabled = true; });
              boutons[options.indexOf(attendu)].classList.add("juste");
              if (t !== attendu) b.classList.add("faux");
              else points++;
              const retour = el("div", "retour-quiz");
              retour.appendChild(el("p", "verdict " + (t === attendu ? "juste" : "faux"), (t === attendu ? T("Juste : ") : T("Réponse : ")) + T(TYPES_REFORMULATION[attendu][0]).toLowerCase() + "."));
              retour.appendChild(paragraphe(TYPES_REFORMULATION[attendu][1]));
              if (t !== attendu) retour.appendChild(paragraphe(T("Votre choix : {0}.", T(TYPES_REFORMULATION[t][0]).toLowerCase()) + " " + T(TYPES_REFORMULATION[t][1]), "source"));
              if (t !== attendu && CONFUSIONS[attendu + "-" + t]) retour.appendChild(paragraphe(CONFUSIONS[attendu + "-" + t]));
              zone.appendChild(retour);
              // Les boutons désactivés perdent le focus : la correction le reçoit, le lecteur d'écran la lit
              focusSur(retour.querySelector(".verdict"));
              suite(retour);
            });
            zone.appendChild(b);
            return b;
          });
        };
        etape("Quelle reformulation est fidèle ?", "fidele", retour => {
          const continuer = el("button", "bouton", "Deuxième question");
          continuer.dataset.suivant = "1";
          continuer.style.marginTop = "12px";
          continuer.addEventListener("click", () => {
            continuer.remove();
            etape("Quelle version est la plus forte que l'auteur accepterait encore ?", "acier", retour2 => fini(points, retour2));
            focusSur([...zone.querySelectorAll(".consigne")].pop());   // la nouvelle question, et non le haut de la page
            // Safari mène à son terme le défilement doux de montrer() : sans cela, la page glisse sous la question
            remonter([...zone.querySelectorAll(".consigne")].pop(), true);
          });
          retour.appendChild(continuer);
          montrer(retour);
        });
      }, resultats => {
        afficherScore(zone, "reformuler", resultats.reduce((a, b) => a + b, 0), 2 * resultats.length);
        ajouterExplication(zone, "Redire avant de répondre", [
          "Les règles de Rapoport, rapportées par Daniel Dennett, commencent par là : reformuler la position de l'autre si clairement qu'il dise « je n'aurais pas dit mieux ». On répond alors à ce qu'il pense vraiment, et il est plus disposé à écouter.",
          "L'homme d'acier va plus loin : discuter la meilleure version d'une position. Si elle résiste, on a appris quelque chose ; si elle tombe, la critique est solide."
        ], [["#guide/debattre", "Débattre honnêtement (règles de Rapoport)"], ["#sophismes/homme-de-paille", "Homme de paille"]]);
        boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "reformuler").lancer(zone));
      });
    }
  },
  // ---------------------------------------------------------------
  {
    id: "debat-a-deux",
    section: "debattre",
    picto: "bulles",
    couleur: "#8a3f8f",
    duree: "15 min",
    titre: "Le débat à deux",
    resume: "Sur un seul téléphone, pour deux personnes : un sujet et des camps tirés au sort, des temps de parole minutés, des reformulations à faire valider, puis chacun défend l'autre camp.",
    lancer(zone) {
      zone.replaceChildren();
      let minuteur = null;
      const arreter = () => { if (minuteur) clearInterval(minuteur); minuteur = null; };
      zone.appendChild(paragraphe("Posez le téléphone entre vous. Deux personnes, A et B ; le site tire le sujet et les camps, puis vous guide étape par étape. Pas de score : le but est de se comprendre."));
      const ligne = el("div", "ligne");
      const noms = ["A", "B"].map(lettre => {
        const champ = el("input", "champ");
        champ.placeholder = T("Prénom de {0}", lettre);
        champ.setAttribute("aria-label", T("Prénom de la personne {0}", lettre));
        ligne.appendChild(champ);
        return champ;
      });
      zone.appendChild(ligne);
      const option = el("label", "option-certitude");
      const avecCartes = el("input");
      avecCartes.type = "checkbox";
      option.append(avecCartes, texteNoeud(" Avec cartes contrainte (une consigne tirée au sort à chaque prise de parole)"));
      zone.appendChild(option);
      const tirer = el("button", "bouton large", "Tirer un sujet");
      tirer.dataset.valider = "1";
      zone.appendChild(tirer);
      tirer.addEventListener("click", () => {
        const [sujet, campA, campB] = melanger(SUJETS_DEBAT)[0];
        const [pourA, pourB] = Math.random() < 0.5 ? [campA, campB] : [campB, campA];
        const a = noms[0].value.trim() || "A", b = noms[1].value.trim() || "B";
        const etapes = [
          [T("{0} défend sa position", a), 90, T("{0} défend « {1} ». {2} écoute sans interrompre.", a, T(pourA), b)],
          [T("{0} reformule", b), 0, T("{0} redit la position de {1} avec ses propres mots, jusqu'à ce que {1} confirme.", b, a)],
          [T("{0} défend sa position", b), 90, T("{0} défend « {1} ». {2} écoute sans interrompre.", b, T(pourB), a)],
          [T("{0} reformule", a), 0, T("{0} redit la position de {1} avec ses propres mots, jusqu'à ce que {1} confirme.", a, b)],
          [T("{0} défend l'autre camp", a), 60, T("{0} défend maintenant « {1} », du mieux possible.", a, T(pourB))],
          [T("{0} défend l'autre camp", b), 60, T("{0} défend maintenant « {1} », du mieux possible.", b, T(pourA))],
          ["Points d'accord", 0, "Ensemble, notez les points sur lesquels vous êtes d'accord."]
        ];
        let i = 0;
        const cartes = melanger(CARTES_CONTRAINTE);
        const afficher = () => {
          arreter();
          zone.replaceChildren();
          if (i >= etapes.length) return bilan();
          entete(zone, i + 1, etapes.length, "Étape");
          zone.appendChild(el("p", "consigne", sujet));
          const [titre, duree, consigne] = etapes[i];
          zone.appendChild(el("h3", "titre-etape", titre));
          zone.appendChild(el("p", "cas", consigne));
          const suivant = el("button", "bouton", i === etapes.length - 1 ? "Terminer" : "Étape suivante");
          suivant.dataset.suivant = "1";
          suivant.addEventListener("click", () => { i++; afficher(); remonter(); });
          if (duree && avecCartes.checked) zone.appendChild(el("p", "carte-contrainte", T("Carte contrainte : {0}", T(cartes[i]))));
          if (duree) {
            let reste = duree, enPause = true;
            const affichage = el("p", "minuteur", "");
            const maj = () => { affichage.textContent = Math.floor(reste / 60) + ":" + String(reste % 60).padStart(2, "0"); affichage.classList.toggle("fini", reste === 0); };
            maj();
            const pause = el("button", "bouton secondaire", "Démarrer");
            pause.addEventListener("click", () => {
              enPause = !enPause;
              pause.textContent = enPause ? "Reprendre" : "Pause";
              if (enPause) arreter();
              else minuteur = setInterval(() => {
                if (!affichage.isConnected) return arreter();
                reste = Math.max(0, reste - 1);
                maj();
                if (reste === 0) { arreter(); pause.disabled = true; pause.textContent = "Temps écoulé"; }
              }, 1000);
            });
            const actions = el("div", "actions");
            actions.append(pause, suivant);
            zone.append(affichage, actions);
          } else if (titre === "Points d'accord") {
            const liste = el("ul", "liste-simple accords");
            const champ = el("input", "champ");
            champ.placeholder = "Un point d'accord";
            champ.setAttribute("aria-label", "Un point d'accord");
            const ajouter = el("button", "bouton secondaire", "Ajouter");
            ajouter.dataset.valider = "1";
            ajouter.addEventListener("click", () => {
              if (!champ.value.trim()) return champ.focus();
              liste.appendChild(el("li", null, champ.value.trim()));
              champ.value = "";
              champ.focus();
            });
            const l = el("div", "ligne");
            l.append(champ, ajouter);
            zone.append(l, liste, suivant);
          } else {
            const qui = i === 1 ? b : a, auteur = i === 1 ? a : b;
            const oui = el("button", "bouton", "Oui, c'est ça");
            oui.addEventListener("click", () => { oui.disabled = true; oui.textContent = T("{0} confirme", auteur); zone.appendChild(suivant); });
            zone.appendChild(paragraphe(T("Quand {0} se reconnaît dans la reformulation de {1}, {0} touche :", auteur, qui), "source"));
            zone.appendChild(oui);
          }
          zone.appendChild(paragraphe("Pour comprendre ce que l'autre pense, demandez-le-lui plutôt que de le deviner : dans 25 expériences, se mettre à la place d'autrui n'a pas rendu plus juste le jugement porté sur ses pensées, alors que le lui demander l'a rendu plus juste (Eyal, Steffel et Epley, 2018).", "source"));
        };
        const bilan = () => {
          noterPartie("debat-a-deux");
          zone.appendChild(el("p", "consigne", "Pour finir"));
          zone.appendChild(el("h3", null, "Avons-nous commis un sophisme ?"));
          zone.appendChild(paragraphe("Repassez l'échange ensemble. Si l'un de ces sophismes vous dit quelque chose, ouvrez la fiche : sans reproche, c'est ainsi qu'on s'améliore."));
          CATEGORIES_SOPHISMES.forEach(c => {
            const bloc = el("div", "voir-aussi");
            bloc.style.margin = "4px 0 10px";
            SOPHISMES.filter(f => f.categorie === c.nom).forEach(f => bloc.appendChild(lienSophisme(f.id)));
            zone.append(el("p", "consigne", c.nom), bloc);
          });
          ajouterExplication(zone, "Pourquoi ces étapes", [
            "Reformuler jusqu'à ce que l'autre se reconnaisse oblige à écouter ; défendre l'autre camp fait découvrir ses meilleures raisons. Ce sont les deux premières règles de Rapoport, rapportées par Daniel Dennett.",
            "Demander à l'autre ce qu'il pense, plutôt que l'imaginer, est la seule méthode qui a amélioré la compréhension d'autrui dans les expériences d'Eyal, Steffel et Epley (2018)."
          ], [["#guide/debattre", "Débattre honnêtement"]]);
          boutonRejouer(zone, () => EXPERIENCES.find(e => e.id === "debat-a-deux").lancer(zone), "Un autre sujet");
        };
        afficher();
      });
    }
  }
);

// Ateliers à éprouver depuis les fiches : chaque sophisme a une réplique de débat et un exercice de réparation
SOPHISMES.forEach(f => {
  const cle = cleSophisme(f.id);
  ATELIERS_DES_FICHES[cle] = [...new Set([...(ATELIERS_DES_FICHES[cle] || []), "#tests/debat-truque", "#tests/reparer"])];
});
ATELIERS_DES_FICHES["sophismes:homme-de-paille"].push("#tests/reformuler");

// ===================== S'entraîner, sur les fiches de sophismes =====================
// Trois mini-exercices tirés des débats et des réparations (jamais des situations cas et cas2,
// réservées au quiz). Renvoie null si la fiche n'a pas de contenu.

function entrainementFiche(type, fiche) {
  if (type !== "sophismes") return null;
  const repliques = DEBATS.flatMap(d => d.repliques.filter(r => r.sophisme === fiche.id).map(r => ({ r, d })));
  const reparation = REPARATIONS.find(x => x.s === fiche.id);
  const voisine = fiche.distinction && INDEX.get(fiche.distinction[0]);
  const repliqueVoisine = voisine && voisine.type === "sophismes"
    ? DEBATS.flatMap(d => d.repliques.filter(r => r.sophisme === voisine.fiche.id).map(r => ({ r, d })))[0] : null;
  if (!repliques.length && !reparation) return null;
  const bloc = el("div", "entrainement");

  // 1. Une réplique de débat : recevable ou sophisme ?
  if (repliques.length) {
    // Sur la fiche d'un sophisme, une réplique toujours fautive se devinerait sans la lire : une fois sur deux, on montre
    // à la place une réplique recevable du même débat
    const { r: fautive, d } = repliques[0];
    const recevables = d.repliques.filter(x => !x.sophisme);
    const r = recevables.length && Math.random() < 0.5 ? melanger(recevables)[0] : fautive;
    const attendu = r.sophisme ? 1 : 0;
    const ex = el("div", "exercice");
    ex.append(el("p", "consigne", T("Dans un débat : {0}", T(d.titre).toLowerCase())), blocReplique(r, "replique-fiche"));
    const choix = [boutonChoix("Recevable", 0), boutonChoix("Sophisme", 1)];
    choix.forEach((b, k) => {
      b.addEventListener("click", () => {
        choix.forEach(x => { x.disabled = true; });
        choix[attendu].classList.add("juste");
        if (k !== attendu) choix[k].classList.add("faux");
        const retour = el("div", "retour-quiz");
        const verdict = r.sophisme ? (k === 1 ? "Juste : c'est un exemple de ce sophisme." : "Non : c'est un exemple de ce sophisme.")
          : (k === 0 ? "Juste : cette réplique est recevable." : "Non : cette réplique est recevable, même sur la fiche d'un sophisme.");
        corrigerReplique(retour, r, verdict, k === attendu);
        ex.appendChild(retour);
      });
      ex.appendChild(b);
    });
    bloc.appendChild(ex);
  }

  // 2. Réparer l'argument
  if (reparation) {
    const ex = el("div", "exercice");
    ex.append(el("p", "consigne", "Réparer l'argument"), el("p", "replique-fiche-texte", reparation.arg));
    const options = melanger([["rep", reparation.rep[0]], ["autre", reparation.autre[0]], ["acc", reparation.acc], ["concl", reparation.concl]]);
    const boutons = options.map(([t, texte], i) => {
      const b = boutonChoix(texte, i);
      b.addEventListener("click", () => {
        boutons.forEach(x => { x.disabled = true; });
        boutons[options.findIndex(([u]) => u === "rep")].classList.add("juste");
        if (t !== "rep") b.classList.add("faux");
        const retour = el("div", "retour-quiz");
        retour.appendChild(el("p", "verdict " + (t === "rep" ? "juste" : "faux"), t === "rep" ? "Juste." : "La réparation est la réponse en vert."));
        retour.appendChild(paragraphe(reparation.rep[1]));
        ex.appendChild(retour);
      });
      ex.appendChild(b);
      return b;
    });
    bloc.appendChild(ex);
  }

  // 3. Duel avec la notion voisine, à partir d'une réplique de débat
  if (repliqueVoisine && repliques.length) {
    // L'une des deux répliques, au hasard : celle de ce sophisme ou celle de sa voisine
    const cible = melanger([{ r: repliques[0].r, f: fiche }, { r: repliqueVoisine.r, f: voisine.fiche }])[0];
    const ex = el("div", "exercice");
    ex.append(el("p", "consigne", "Notion voisine : laquelle des deux ?"), blocReplique(cible.r, "replique-fiche"));
    const noms = melanger([fiche, voisine.fiche]);
    const boutons = noms.map((f, i) => {
      const b = boutonChoix(f.nom, i);
      b.addEventListener("click", () => {
        boutons.forEach(z => { z.disabled = true; });
        boutons[noms.indexOf(cible.f)].classList.add("juste");
        if (f !== cible.f) b.classList.add("faux");
        const retour = el("div", "retour-quiz");
        retour.appendChild(el("p", "verdict " + (f === cible.f ? "juste" : "faux"), (f === cible.f ? T("Juste : ") : T("Réponse : ")) + cible.f.nom + "."));
        retour.appendChild(paragraphe(cible.r.pourquoi));
        const p = el("p", "distinction");
        p.append(el("strong", null, "Ce qui les distingue : "), texteNoeud(fiche.distinction[1]));
        retour.appendChild(p);
        ex.appendChild(retour);
      });
      ex.appendChild(b);
      return b;
    });
    bloc.appendChild(ex);
  }
  return bloc;
}
