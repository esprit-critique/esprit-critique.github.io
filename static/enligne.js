// enligne.js : section « Se protéger en ligne » (refonte, lot 7). Deux ateliers : « Vrai message ou hameçonnage ? »
// (détections et fausses alertes, sensibilité d′ comme « Le débat truqué », puis « Trouver l'indice ») et « Lequel
// résiste le plus longtemps ? » (mots de passe : le calcul de l'entropie, avec une hypothèse d'attaque explicite).
// Messages fictifs : aucune marque réelle ; les domaines sont en .example, réservé, qui ne peut pas exister.
// Dépend d'app.js, ateliers.js, niveaux.js (deroulerNiveaux, tirerSelonNiveau) et debattre.js (dPrime), à l'appel.

SECTIONS_ATELIERS.push({ id: "enligne", titre: "Se protéger en ligne", intro: "Messages, liens, mots de passe : l'esprit critique là où on s'en sert le plus souvent. Crier à l'arnaque partout est aussi une erreur." });

PICTOS.hamecon = '<path d="M30 6v20a9 9 0 0 1-18 0v-4" /><path d="M12 22l-4 4M12 22l4 4"/><circle cx="30" cy="6" r="2.5" class="plein"/><path d="M6 40h36" class="pointille"/>';
PICTOS.cadenas = '<rect x="10" y="21" width="28" height="21" rx="3" class="fond"/><rect x="10" y="21" width="28" height="21" rx="3"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/><circle cx="24" cy="31" r="2.5" class="plein"/><path d="M24 33.5v3.5"/>';

// ===================== Messages =====================
// texte : morceaux du message (le passage révélateur, « indice », est l'un d'eux) ; fraude : vrai ou faux ;
// levier : la fiche du mécanisme exploité (pour un vrai message : null)
const MESSAGES_ENLIGNE = [
  { id: "colis-frais", niveau: 1, canal: "SMS", de: "+33 7 •• •• •• ••", fraude: true, levier: "biais:aversion-perte", indice: 2,
    texte: ["Expressia : votre colis n° 4482 est bloqué au dépôt.", "Des frais de 1,99 € sont à régler sous 24 h, sinon il sera renvoyé.", "Payer ici : expressia-frais-livraison.example/payer"],
    explication: "Le lien ne mène pas au site du transporteur mais à un domaine inventé pour l'occasion, et la petite somme sert à obtenir votre numéro de carte. La menace de perdre le colis joue sur l'aversion à la perte." },
  { id: "mediatheque", niveau: 1, canal: "Courriel", de: "Médiathèque de Saint-Aubin <contact@mediatheque-saint-aubin.example>", fraude: false, levier: null, indice: 1,
    texte: ["Bonjour, les trois livres que vous avez empruntés sont à rendre avant le 18 novembre.", "Vous pouvez prolonger le prêt depuis votre compte, sur le site de la médiathèque.", "Bonne lecture !"],
    explication: "Rien n'est demandé : ni lien, ni paiement, ni identifiant. Le message renvoie au site que vous connaissez déjà, sans vous presser." },
  { id: "banque-suspension", niveau: 1, canal: "Courriel", de: "Banque Duroc <securite@banque-duroc.securite-clients.example>", fraude: true, levier: "sophismes:ad-baculum", indice: 1,
    texte: ["Activité inhabituelle détectée sur votre compte.", "Il sera suspendu dans 2 heures si vous ne confirmez pas vos identifiants.", "[Confirmer mes identifiants]"],
    explication: "Une banque ne demande jamais vos identifiants par courriel. La menace d'une suspension imminente sert à vous empêcher de réfléchir : c'est un appel à la peur." },
  { id: "proche-detresse", niveau: 1, canal: "SMS", de: "Numéro inconnu", fraude: true, levier: "sophismes:emotion", indice: 0,
    texte: ["Maman c'est moi, j'ai cassé mon téléphone, c'est mon nouveau numéro.", "Tu peux m'envoyer 450 € pour une facture urgente ?", "Je te rembourse demain, je ne peux pas appeler."],
    explication: "Un « nouveau numéro » et l'impossibilité d'appeler empêchent la seule vérification utile : rappeler la personne à son numéro habituel. L'urgence et l'affection font le reste." },
  { id: "rendez-vous", niveau: 1, canal: "SMS", de: "Cabinet médical", fraude: false, levier: null, indice: 1,
    texte: ["Votre rendez-vous chez le Dr Lemaire est confirmé le jeudi 14 à 10 h 30.", "Pour annuler, appelez le cabinet au numéro habituel."],
    explication: "Pas de lien, pas de paiement, et il renvoie au numéro que vous connaissez : un rappel ordinaire." },
  { id: "amende-sms", niveau: 1, canal: "SMS", de: "Numéro inconnu", fraude: true, levier: "biais:aversion-perte", indice: 2,
    texte: ["Avis : un stationnement impayé de 35 € est enregistré à votre nom.", "Sans paiement sous 48 h, il sera majoré à 135 €.", "Régler ici : amendes-paiement-rapide.example"],
    explication: "Le lien mène à un domaine inventé, et la majoration annoncée presse de payer sans vérifier. Une amende se vérifie en tapant soi-même l'adresse du site officiel, jamais par un lien reçu." },
  { id: "piscine", niveau: 1, canal: "Courriel", de: "Piscine de Saint-Aubin <accueil@piscine-saint-aubin.example>", fraude: false, levier: null, indice: 1,
    texte: ["La piscine sera fermée du 2 au 6 décembre pour vidange.", "Les abonnements seront prolongés d'autant, sans démarche de votre part.", "À bientôt dans les bassins !"],
    explication: "Une simple information : rien à faire, ni lien, ni paiement, ni identifiant." },
  { id: "support-virus", niveau: 2, canal: "Courriel", de: "Support Fenestra <alerte@fenestra-support-technique.example>", fraude: true, levier: "biais:autorite", indice: 1,
    texte: ["Nous avons détecté 3 virus sur votre ordinateur.", "Appelez immédiatement notre technicien certifié au numéro ci-dessous pour éviter la perte de vos données.", "Ne redémarrez pas votre appareil."],
    explication: "Aucun éditeur ne repère des virus sur votre ordinateur pour vous l'annoncer par courriel. Le titre de « technicien certifié » joue sur l'autorité ; au téléphone, on vous demandera d'installer un logiciel de prise de contrôle." },
  { id: "attestation", niveau: 2, canal: "Courriel", de: "Caisse de retraite Horizon <ne-pas-repondre@caisse-horizon.example>", fraude: false, levier: null, indice: 1,
    texte: ["Votre attestation fiscale 2025 est disponible dans votre espace personnel.", "Connectez-vous comme d'habitude sur notre site, en tapant son adresse.", "Nous ne vous demanderons jamais votre mot de passe par courriel."],
    explication: "Le message vous invite à taper vous-même l'adresse du site, sans lien à suivre : c'est exactement ce qu'il faut faire." },
  { id: "rh-paie", niveau: 2, canal: "Courriel", de: "Service RH <rh@arcane-paie.example>", fraude: true, levier: "biais:autorite", indice: 0,
    texte: ["De : rh@arcane-paie.example (votre entreprise écrit d'habitude depuis @arcane.example)", "Mise à jour obligatoire : reconnectez-vous avec votre mot de passe professionnel avant ce soir,", "sinon votre salaire de novembre sera retardé."],
    explication: "L'adresse de l'expéditeur ressemble à celle de l'entreprise sans être la sienne. L'autorité du service et la menace sur le salaire servent à obtenir votre mot de passe." },
  { id: "livraison-demain", niveau: 2, canal: "SMS", de: "Expressia", fraude: false, levier: null, indice: 1,
    texte: ["Expressia : votre colis sera livré demain entre 9 h et 13 h.", "Suivi dans l'application Expressia."],
    explication: "Aucun lien, aucune somme : une information que l'on peut vérifier dans l'application déjà installée." },
  { id: "concours", niveau: 2, canal: "Courriel", de: "Service fidélité <cadeaux@super-tirage.example>", fraude: true, levier: "biais:conformisme", indice: 1,
    texte: ["Félicitations, vous avez été tiré au sort parmi nos clients les plus fidèles !", "Déjà 8 254 personnes ont réclamé leur lot : il n'en reste que 3.", "Payez seulement les frais de port (2 €) pour recevoir le vôtre."],
    explication: "Vous n'avez participé à aucun tirage. Le nombre de gagnants qui auraient déjà réclamé leur lot pousse à faire comme eux, et la rareté à ne pas réfléchir ; les frais de port servent à prendre votre numéro de carte." },
  { id: "compte-reseau", niveau: 2, canal: "Courriel", de: "Équipe Photogram <securite@photogram-verification.example>", fraude: true, levier: "sophismes:ad-baculum", indice: 2,
    texte: ["Votre compte a été signalé pour violation des droits d'auteur.", "Sans contestation sous 24 h, il sera définitivement supprimé.", "Contester : photogram-verification.example/appel"],
    explication: "La menace de suppression et le délai très court poussent à cliquer sans réfléchir ; le domaine n'est pas celui du réseau social. Une vraie notification se consulte dans l'application elle-même." },
  { id: "mutuelle", niveau: 2, canal: "Courriel", de: "Mutuelle Alizé <info@mutuelle-alize.example>", fraude: false, levier: null, indice: 0,
    texte: ["Votre remboursement de 23,50 € du 4 novembre a été versé sur votre compte.", "Le détail figure dans votre espace adhérent.", "Nous ne vous demandons aucune information par courriel."],
    explication: "De l'argent versé sur le compte déjà connu, sans rien à confirmer : rien ne ressemble à une escroquerie." },
  { id: "banque-lien", niveau: 3, canal: "Courriel", de: "Banque Duroc <noreply@banque-duroc.example>", fraude: true, levier: "biais:autorite", indice: 2,
    texte: ["Votre relevé de novembre est disponible.", "Consultez-le dans votre espace client :", "https://banque-duroc.example.releve-securise.example/connexion"],
    explication: "Le nom de l'expéditeur s'affiche comme celui de la banque, ce qui se falsifie facilement. Mais le lien mène au domaine releve-securise.example : dans une adresse, c'est la fin du nom du site qui compte (la partie qui précède le premier « / » après « https:// »), pas son début." },
  { id: "banque-appareil", niveau: 3, canal: "Courriel", de: "Banque Duroc <noreply@banque-duroc.example>", fraude: false, levier: null, indice: 2,
    texte: ["Une connexion à votre espace a eu lieu depuis un nouvel appareil le 9 novembre à 21 h 12.", "Si c'est vous, il n'y a rien à faire.", "Sinon, appelez votre conseiller au numéro inscrit au dos de votre carte."],
    explication: "Inquiétant, mais légitime : rien n'est demandé, aucun lien, et il renvoie au numéro que vous possédez déjà. Crier à l'arnaque ici, c'est une fausse alerte." },
  { id: "collegue-cartes", niveau: 3, canal: "Message", de: "Julien (compta)", fraude: true, levier: "biais:autorite", indice: 2,
    texte: ["Salut, c'est Julien de la compta.", "Le directeur a besoin de 4 cartes cadeaux de 100 € pour un client, tu peux les acheter et m'envoyer les codes ?", "Il est en réunion, ne l'appelle pas."],
    explication: "Des cartes cadeaux dont on envoie les codes ne laissent presque aucune trace : c'est un moyen de paiement très prisé des escrocs. Interdire de vérifier auprès du directeur est le signe décisif." },
  { id: "parents-eleves", niveau: 3, canal: "Courriel", de: "Association des parents d'élèves <bureau@ape-jules-ferry.example>", fraude: false, levier: null, indice: 1,
    texte: ["Comme décidé à l'assemblée générale,", "la cotisation de 12 € se règle à la rentrée, en espèces ou par chèque, auprès de la trésorière.", "Merci à tous !"],
    explication: "Une somme modeste, décidée en réunion, réglée en main propre : rien qui ressemble à une escroquerie." },
  { id: "abonnement", niveau: 3, canal: "Courriel", de: "Streamia <facturation@streamia-compte.example>", fraude: true, levier: "biais:aversion-perte", indice: 1,
    texte: ["Votre paiement a été refusé.", "Vos listes et votre historique seront supprimés dans 48 h.", "Mettez à jour votre carte : streamia-compte.example/paiement"],
    explication: "La perte annoncée de vos listes joue sur l'aversion à la perte ; le domaine n'est pas celui du service. En cas de doute, ouvrez l'application elle-même plutôt que le lien." },
  { id: "faux-recrutement", niveau: 3, canal: "Message", de: "Agence Talenta", fraude: true, levier: "biais:couts-irrecuperables", indice: 2,
    texte: ["Bonjour, votre profil nous intéresse pour une mission à domicile payée 300 € par jour.", "Il suffit d'aimer des vidéos et d'en envoyer des captures d'écran.", "Pour débloquer vos premiers gains, versez d'abord 50 € de frais d'inscription."],
    explication: "Un emploi ne se paie pas pour être obtenu. Les premiers « gains », souvent affichés sans être versés, servent à réclamer d'autres frais : plus on a payé, plus on hésite à renoncer." },
  { id: "mairie-travaux", niveau: 3, canal: "Courriel", de: "Mairie de Saint-Aubin <contact@saint-aubin.example>", fraude: false, levier: null, indice: 2,
    texte: ["Des travaux sur le réseau d'eau auront lieu rue des Tilleuls le 12 décembre.", "L'eau sera coupée de 8 h à 16 h.", "Aucune intervention chez vous n'est prévue : signalez à la mairie toute personne qui se présenterait en son nom."],
    explication: "Une information pratique, sans lien ni demande ; le message met même en garde contre les faux agents qui profitent de ce genre de travaux." },
  // Niveau 4 : arnaques plus crédibles (petite somme à recevoir, appel annoncé) et vrais messages qui inquiètent
  { id: "remboursement", niveau: 4, canal: "Courriel", de: "Administration fiscale <avis@fiscal-service.example>", fraude: true, levier: "biais:autorite", indice: 2,
    texte: ["Après examen de votre déclaration, vous avez droit à un remboursement de 248,90 €.", "Pour le recevoir, confirmez vos coordonnées bancaires avant le 30 novembre :", "https://remboursement.fiscal-service.example/dossier"],
    explication: "Un remboursement d'impôt arrive sur le compte déjà connu de l'administration : elle n'a pas à vous redemander vos coordonnées par un lien. Le gain annoncé remplace la menace, mais le procédé est le même : obtenir vos données bancaires." },
  { id: "point-relais", niveau: 4, canal: "SMS", de: "Expressia", fraude: false, levier: null, indice: 1,
    texte: ["Expressia : votre colis n'a pas pu être livré.", "Il vous attend au point relais Tabac du Centre jusqu'au 22 novembre ; présentez le code 4821 et une pièce d'identité.", "Bonne journée."],
    explication: "Un échec de livraison inquiète, mais rien n'est demandé : ni lien, ni paiement. Le colis attend dans un commerce réel, contre un code et une pièce d'identité." },
  { id: "faux-conseiller", niveau: 4, canal: "SMS", de: "Banque Duroc", fraude: true, levier: "biais:autorite", indice: 1,
    texte: ["Banque Duroc : opération suspecte de 1 240 € en cours sur votre carte.", "Un conseiller va vous appeler pour la bloquer : ne raccrochez pas et suivez ses instructions.", "Service sécurité."],
    explication: "Le message prépare un faux appel : le « conseiller » vous demandera de valider une opération ou de donner un code, prétendument pour bloquer la fraude. Le nom affiché d'un SMS ou d'un appel se falsifie. Raccrochez, et appelez le numéro inscrit au dos de votre carte." },
  { id: "reinitialisation", niveau: 4, canal: "Courriel", de: "Streamia <noreply@streamia.example>", fraude: false, levier: null, indice: 2,
    texte: ["Vous venez de demander un nouveau mot de passe.", "Si c'est bien vous, ouvrez l'application Streamia et suivez la notification.", "Si ce n'est pas vous, ignorez ce message : votre mot de passe actuel reste valable."],
    explication: "Le message ne contient aucun lien, renvoie à l'application déjà installée, et dit quoi faire si vous n'êtes pour rien dans la demande : sans rien faire, rien ne change." },
  { id: "code-verification", niveau: 4, canal: "SMS", de: "Streamia", fraude: true, levier: "biais:autorite", indice: 1,
    texte: ["Streamia : votre code de vérification est 482 913.", "Un agent va vous appeler : communiquez-lui ce code pour sécuriser votre compte.", "Ne le partagez avec personne d'autre."],
    explication: "Un code de vérification ne se donne à personne, agent compris : quelqu'un essaie d'entrer dans votre compte et il lui manque ce code. La dernière phrase imite les vrais messages pour rassurer." },
  { id: "facture-energie", niveau: 4, canal: "Courriel", de: "Énergie Lumen <factures@lumen-energie.example>", fraude: false, levier: null, indice: 1,
    texte: ["Votre facture de novembre, 87,40 €, est disponible.", "Elle sera prélevée le 5 décembre sur le compte habituel.", "Pour la consulter, ouvrez votre espace client depuis l'application ou en tapant notre adresse."],
    explication: "Le prélèvement se fait sur le compte déjà connu ; aucun lien, aucune coordonnée demandée." },
  // Niveau 5 : imitations très proches, adresses réelles détournées, vrais messages qui ressemblent à des arnaques
  { id: "domaine-zero", niveau: 5, canal: "Courriel", de: "Banque Duroc <noreply@banque-dur0c.example>", fraude: true, levier: "biais:autorite", indice: 1,
    texte: ["Votre relevé de novembre est disponible dans votre espace client.", "https://banque-dur0c.example/connexion", "Merci de votre confiance."],
    explication: "Tout est copié sur le vrai message de la banque, sauf une lettre : « dur0c » s'écrit avec un zéro. Un domaine qui ressemble à celui de la banque n'est pas le sien ; le plus sûr reste de taper soi-même l'adresse du site." },
  { id: "changement-iban", niveau: 5, canal: "Courriel", de: "Atelier Morel <compta@atelier-morel.example> (votre fournisseur habituel)", fraude: true, levier: "biais:autorite", indice: 1,
    texte: ["Bonjour, suite à un changement de banque,", "merci de régler désormais nos factures sur le nouvel IBAN joint, dès celle de novembre.", "Cordialement, le service comptable."],
    explication: "L'adresse est bien celle du fournisseur : sa messagerie a pu être piratée. Un changement d'IBAN annoncé par courriel se vérifie toujours en appelant le fournisseur au numéro que vous connaissez déjà, jamais à celui du message." },
  { id: "paiement-refuse", niveau: 5, canal: "SMS", de: "Banque Duroc", fraude: false, levier: null, indice: 1,
    texte: ["Banque Duroc : paiement de 89,90 € chez Librairie Lumière refusé.", "Plafond atteint : vous pouvez le modifier depuis votre application.", "Ce message ne nécessite aucune réponse."],
    explication: "Un paiement refusé inquiète, mais le message ne demande rien et renvoie à l'application que vous avez déjà. Si vous venez de payer dans cette librairie, il dit simplement vrai : y voir une arnaque serait une fausse alerte." },
  { id: "amende", niveau: 5, canal: "Courriel", de: "Ville de Saint-Aubin <stationnement@saint-aubin-paiement.example>", fraude: true, levier: "sophismes:ad-baculum", indice: 2,
    texte: ["Votre véhicule a dépassé la durée de stationnement autorisée.", "Réglez l'amende de 35 € sous 48 heures pour éviter sa majoration :", "saint-aubin-paiement.example/amende"],
    explication: "Une amende de stationnement se règle par l'avis officiel reçu ou sur le site public de paiement des amendes, pas par un lien dans un courriel. Le domaine imite celui de la ville, et la menace de majoration pousse à payer sans vérifier." },
  { id: "douane", niveau: 5, canal: "Courriel", de: "Expressia <suivi@expressia.example>", fraude: true, levier: "biais:autorite", indice: 2,
    texte: ["Votre colis n° 7713 est en attente de dédouanement.", "Réglez les droits de 3,20 € sur notre page sécurisée :", "https://expressia.example-douane.example/payer"],
    explication: "L'expéditeur affiché est bien celui du transporteur, mais il se falsifie. L'adresse du lien se termine par example-douane.example : c'est ce site-là qu'on ouvre, pas celui d'Expressia." },
  { id: "fuite-donnees", niveau: 5, canal: "Courriel", de: "Streamia <noreply@streamia.example>", fraude: false, levier: null, indice: 1,
    texte: ["Votre adresse figure dans une fuite de données d'un autre site.", "Par précaution, changez votre mot de passe depuis l'application ou en tapant notre adresse.", "Nous ne vous demanderons jamais votre mot de passe."],
    explication: "Le message inquiète, mais il ne contient aucun lien et vous laisse passer par l'application ou par l'adresse que vous tapez vous-même : c'est un vrai conseil de sécurité." }
];

function lancerHameconnage(zone) {
  deroulerNiveaux(zone, {
    id: "hameconnage", n: 8, libelle: "Message",
    tirer: niveau => tirerSelonNiveau("hameconnage", MESSAGES_ENLIGNE, 1, niveau)[0],
    estJuste: r => r && r.juste,
    relancer: () => lancerHameconnage(zone)
  }, (m, zone, fini) => {
    const carte = el("div", "message-fictif");
    carte.append(el("p", "message-canal", T("{0} · de : {1}", T(m.canal), m.de)));
    const morceaux = m.texte.map(t => { const p = el("p", "message-morceau", t); carte.appendChild(p); return p; });
    zone.append(el("p", "consigne", "Ce message est-il une tentative d'hameçonnage ?"), carte);
    const boutons = [["Hameçonnage", true], ["Message légitime", false]].map(([texte, fraude], k) => {
      const b = boutonChoix(texte, k);
      b.addEventListener("click", () => {
        boutons.forEach(x => { x.disabled = true; });
        const juste = fraude === m.fraude;
        boutons[m.fraude ? 0 : 1].classList.add("juste");
        if (!juste) b.classList.add("faux");
        const retour = el("div", "retour-quiz");
        retour.appendChild(el("p", "verdict " + (juste ? "juste" : "faux"), juste ? T("Juste.") : m.fraude ? T("C'était une tentative d'hameçonnage.") : T("C'était un vrai message : fausse alerte.")));
        // Trouver l'indice : toucher le passage qui trahit le message (ou qui le rend digne de confiance)
        retour.appendChild(el("p", "consigne", m.fraude ? "Trouver l'indice : touchez le passage qui le trahit." : "Trouver l'indice : touchez le passage qui le rend digne de confiance."));
        const indices = el("div", "indices-message");
        m.texte.forEach((t, i) => {
          const s = el("button", "segment-indice", t);
          s.type = "button";
          s.addEventListener("click", () => {
            indices.querySelectorAll("button").forEach(x => { x.disabled = true; });
            indices.children[m.indice].classList.add("juste");
            if (i !== m.indice) s.classList.add("faux");
            morceaux[m.indice].classList.add("indice-revele");
            indices.after(paragraphe(i === m.indice ? T("Bien vu.") : T("L'indice était : « {0} »", m.texte[m.indice])));
          });
          indices.appendChild(s);
        });
        retour.append(indices, paragraphe(m.explication));
        if (m.levier && INDEX.get(m.levier)) retour.appendChild(lienVers("#" + m.levier.replace(":", "/"), T("Le levier : {0}", INDEX.get(m.levier).fiche.nom), "lien-discret"));
        zone.appendChild(retour);
        fini({ juste, fraude: m.fraude, alerte: fraude }, retour);
      });
      zone.appendChild(b);
      return b;
    });
  }, resultats => {
    const fraudes = resultats.filter(r => r.fraude).length, legitimes = resultats.length - fraudes;
    const detections = resultats.filter(r => r.fraude && r.alerte).length, fausses = resultats.filter(r => !r.fraude && r.alerte).length;
    const { d } = dPrime(detections, fraudes, fausses, legitimes);
    afficherScore(zone, "hameconnage", resultats.filter(r => r.juste).length, resultats.length);
    zone.appendChild(paragraphe(T("Tentatives repérées : {0} sur {1}. Fausses alertes : {2} sur {3} vrais messages. Sensibilité d′ (capacité à distinguer les arnaques des vrais messages) : {4} (0 : au hasard ; 2 et plus : très bonne).", detections, fraudes, fausses, legitimes, fr(Number(d.toFixed(2))))));
    ajouterExplication(zone, "Se méfier sans tout soupçonner", [
      "Les signes qui reviennent : une urgence, une menace ou une récompense ; un lien dont le domaine n'est pas celui de l'expéditeur (dans une adresse, c'est la fin du nom du site qui compte, juste avant le « / » qui le suit) ; une demande inhabituelle : identifiants, code, paiement, cartes cadeaux.",
      "Le bon réflexe ne passe jamais par le message lui-même : on rappelle la personne au numéro que l'on connaît, on tape soi-même l'adresse du site, on ouvre l'application déjà installée. Et un message inquiétant peut être légitime : crier à l'arnaque partout est aussi une erreur."
    ], [["#biais/autorite", "Biais d'autorité"], ["#sophismes/ad-baculum", "Appel à la force"], ["#tests/laterale", "La lecture latérale"]]);
    boutonRejouer(zone, () => lancerHameconnage(zone));
  });
}

// ===================== Mots de passe =====================
// Modèles : aléatoire (longueur × log2 de la taille de l'alphabet), phrase de mots tirés au hasard dans une liste de
// 7 776 mots (méthode Diceware : log2(7 776) ≈ 12,9 bits par mot), ou mot de passe choisi par une personne, dont
// l'entropie est estimée d'après la façon dont un attaquant le chercherait (raison écrite).
const LISTE_MOTS = 7776;
const bitsDe = m => m.type === "aleatoire" ? m.longueur * Math.log2(m.alphabet) : m.type === "mots" ? m.mots * Math.log2(LISTE_MOTS) : m.bits;
const ALPHABETS = { 26: "minuscules", 62: "lettres et chiffres", 95: "lettres, chiffres et symboles" };
const MOTS_DE_PASSE = [
  { id: "chat", niveau: 1, a: { texte: "chat", type: "humain", bits: 14, raison: "un mot courant : un attaquant essaie d'abord les quelque 20 000 mots les plus courants, soit environ 14 bits" },
    b: { texte: "x7Kp2mQ9vL", type: "aleatoire", longueur: 10, alphabet: 62 } },
  { id: "123456", niveau: 1, a: { texte: "123456", type: "humain", bits: 3, raison: "il figure en tête de toutes les listes de mots de passe divulgués : il est essayé parmi les tout premiers" },
    b: { texte: "tortue-volcan-agrafe-nuage", type: "mots", mots: 4 } },
  { id: "bonjour", niveau: 1, a: { texte: "Bonjour", type: "humain", bits: 15, raison: "un mot courant avec une majuscule au début, la première variante essayée" },
    b: { texte: "q8#Lz!vR", type: "aleatoire", longueur: 8, alphabet: 95 } },
  { id: "azerty", niveau: 1, a: { texte: "azerty", type: "humain", bits: 5, raison: "une rangée de touches du clavier : les outils d'attaque essaient ces suites parmi les toutes premières" },
    b: { texte: "Rk3pZ9wq", type: "aleatoire", longueur: 8, alphabet: 62 } },
  { id: "vacances", niveau: 1, a: { texte: "Vacances2015", type: "humain", bits: 21, raison: "mot courant (14 bits), majuscule initiale (1 bit) et année (environ 6 bits)" },
    b: { texte: "lune-girafe-bocal", type: "mots", mots: 3 } },
  { id: "password", niveau: 2, a: { texte: "P@ssw0rd!", type: "humain", bits: 20, raison: "un mot courant aux substitutions classiques (a → @, o → 0) et un symbole à la fin : les outils d'attaque appliquent ces règles d'office" },
    b: { texte: "violet-cartable-mangue", type: "mots", mots: 3 } },
  { id: "soleil", niveau: 2, a: { texte: "Soleil2024!", type: "humain", bits: 25, raison: "mot courant (14 bits), majuscule initiale (1 bit), année récente (environ 6 bits), symbole final parmi les plus fréquents (environ 3 bits)" },
    b: { texte: "mxqfbtrzwk", type: "aleatoire", longueur: 10, alphabet: 26 } },
  { id: "chanson", niveau: 2, a: { texte: "J'aime le chocolat", type: "humain", bits: 30, raison: "une phrase courante, choisie par une personne : les mots s'enchaînent de façon prévisible, bien loin de mots tirés au hasard" },
    b: { texte: "plume-garage-ortie-volant", type: "mots", mots: 4 } },
  { id: "chocolat", niveau: 2, a: { texte: "Chocolat!", type: "humain", bits: 18, raison: "mot courant (14 bits), majuscule initiale (1 bit) et symbole final parmi les plus fréquents (environ 3 bits)" },
    b: { texte: "nfqzrtkbwm", type: "aleatoire", longueur: 10, alphabet: 26 } },
  { id: "marseille", niveau: 2, a: { texte: "M@rseille13", type: "humain", bits: 23, raison: "mot courant (14 bits), substitution classique a → @ (1 bit), majuscule initiale (1 bit) et nombre à deux chiffres (environ 7 bits)" },
    b: { texte: "hamac-poivre-cierge", type: "mots", mots: 3 } },
  { id: "fleurs", niveau: 3, a: { texte: "rose-tulipe-lilas-iris-jasmin", type: "humain", bits: 38, raison: "cinq fleurs connues, choisies par une personne parmi quelque 200 : environ 7,6 bits par mot, pas 12,9" },
    b: { texte: "x9Kq2mPz", type: "aleatoire", longueur: 8, alphabet: 62 } },
  { id: "onze-contre-six", niveau: 3, a: { texte: "Tz8qW3mK9pR", type: "aleatoire", longueur: 11, alphabet: 62 },
    b: { texte: "orge-violon-pigeon-sabot-carte-motte", type: "mots", mots: 6 } },
  { id: "cnil", niveau: 3, a: { texte: "k7#Qm2!xZp9&", type: "aleatoire", longueur: 12, alphabet: 95 },
    b: { texte: "brique-hamac-sirop-tulipe-gravier-ourlet-copain", type: "mots", mots: 7 } },
  { id: "quatorze", niveau: 3, a: { texte: "Rx4tQ8vmW2pLz9", type: "aleatoire", longueur: 14, alphabet: 62 },
    b: { texte: "k7#Qm2!xZp9&", type: "aleatoire", longueur: 12, alphabet: 95 } },
  { id: "animaux", niveau: 3, a: { texte: "chien-chat-souris-lapin-cheval", type: "humain", bits: 38, raison: "cinq animaux familiers, choisis par une personne parmi quelque 200 : environ 7,6 bits par mot, pas 12,9" },
    b: { texte: "fjord-pastel-ruban-orage", type: "mots", mots: 4 } },
  // Niveaux 4 et 5 : uniquement des mots de passe tirés au hasard, dont la force se calcule exactement ; écarts de
  // 3,5 à 6 bits au niveau 4, de 1 à 3 bits au niveau 5. Ni la longueur ni les symboles ne suffisent à trancher.
  { id: "six-mots", niveau: 4, a: { texte: "girafe-buvard-falaise-citron-tambour-osier", type: "mots", mots: 6 },
    b: { texte: "T3kQ9wPz7mLx", type: "aleatoire", longueur: 12, alphabet: 62 } },
  { id: "quinze-alnum", niveau: 4, a: { texte: "Kq7mZ2pW9xLr4Tv", type: "aleatoire", longueur: 15, alphabet: 62 },
    b: { texte: "v#8Qm!2zK&p7R", type: "aleatoire", longueur: 13, alphabet: 95 } },
  { id: "vingt-minuscules", niveau: 4, a: { texte: "kpqzrmvbtwxhnjgcdfsl", type: "aleatoire", longueur: 20, alphabet: 26 },
    b: { texte: "ardoise-pinson-velours-cerise-tunnel-gazon-flute", type: "mots", mots: 7 } },
  { id: "neuf-symboles", niveau: 4, a: { texte: "Hq4!rZ8#t", type: "aleatoire", longueur: 9, alphabet: 95 },
    b: { texte: "chalet-bambou-girolle-anis-perchoir", type: "mots", mots: 5 } },
  { id: "onze-alnum", niveau: 4, a: { texte: "tvmqkzhrpwbxd", type: "aleatoire", longueur: 13, alphabet: 26 },
    b: { texte: "p8ZkR3wq7Nm", type: "aleatoire", longueur: 11, alphabet: 62 } },
  { id: "seize-minuscules", niveau: 5, a: { texte: "qzvmrtkpwhxbnjcd", type: "aleatoire", longueur: 16, alphabet: 26 },
    b: { texte: "R4#vq!8Lm%z", type: "aleatoire", longueur: 11, alphabet: 95 } },
  { id: "huit-symboles", niveau: 5, a: { texte: "w9!Kd#2q", type: "aleatoire", longueur: 8, alphabet: 95 },
    b: { texte: "lanterne-cactus-moulin-poivre", type: "mots", mots: 4 } },
  { id: "cinq-mots", niveau: 5, a: { texte: "comete-bocal-serpe-lilas-trompette", type: "mots", mots: 5 },
    b: { texte: "z!4Rq#8vM&", type: "aleatoire", longueur: 10, alphabet: 95 } },
  { id: "dix-alnum", niveau: 5, a: { texte: "Wz3kP9qm7R", type: "aleatoire", longueur: 10, alphabet: 62 },
    b: { texte: "hqzvrpkmwtxbc", type: "aleatoire", longueur: 13, alphabet: 26 } },
  { id: "six-mots-douze", niveau: 5, a: { texte: "marmite-gecko-sablier-noisette-carafe-ruche", type: "mots", mots: 6 },
    b: { texte: "M7#qz!R2v&kP", type: "aleatoire", longueur: 12, alphabet: 95 } }
];
// Hypothèse de calcul, écrite telle quelle dans l'explication : dix milliards d'essais par seconde, l'ordre de grandeur
// d'une attaque hors ligne sur un fichier de mots de passe mal protégé ; en moyenne, on trouve après la moitié des essais
function dureeAttaque(bits) {
  const s = Math.pow(2, bits - 1) / 1e10;
  if (s < 1) return T("moins d'une seconde");
  const unites = [[31557600e9, "milliard d'années", "milliards d'années"], [31557600e6, "million d'années", "millions d'années"], [31557600, "an", "ans"], [86400, "jour", "jours"], [3600, "heure", "heures"], [60, "minute", "minutes"], [1, "seconde", "secondes"]];
  const [u, un, plusieurs] = unites.find(([u]) => s >= u);
  const valeur = Number((s / u).toPrecision(2));
  return T("environ {0} {1}", fr(valeur), T(valeur >= 2 ? plusieurs : un));
}
function descriptionMotDePasse(m) {
  const bits = Math.round(bitsDe(m));
  const comment = m.type === "aleatoire" ? T("{0} caractères tirés au hasard parmi {1} ({2}) : {0} × log2 {1}", m.longueur, m.alphabet, T(ALPHABETS[m.alphabet]))
    : m.type === "mots" ? T("{0} mots tirés au hasard dans une liste de 7 776 : {0} × 12,9 bits", m.mots) : T(m.raison);
  return T("« {0} » : environ {1} bits ({2}). Temps moyen pour le trouver : {3}.", m.texte, bits, comment, dureeAttaque(bits));
}

function lancerMotsDePasse(zone) {
  deroulerNiveaux(zone, {
    id: "mots-de-passe", n: 6, libelle: "Paire",
    tirer: niveau => { const p = tirerSelonNiveau("mots-de-passe", MOTS_DE_PASSE, 1, niveau)[0]; return { ...p, ordre: melanger([p.a, p.b]) }; },
    relancer: () => lancerMotsDePasse(zone)
  }, (p, zone, fini) => {
    zone.append(el("p", "consigne", "Lequel résiste le plus longtemps à un attaquant ?"));
    const plusFort = bitsDe(p.ordre[0]) >= bitsDe(p.ordre[1]) ? 0 : 1;
    const boutons = p.ordre.map((m, k) => {
      const b = boutonChoix(m.texte, k);
      b.classList.add("mot-de-passe");
      b.addEventListener("click", () => {
        boutons.forEach(x => { x.disabled = true; });
        boutons[plusFort].classList.add("juste");
        if (k !== plusFort) b.classList.add("faux");
        const retour = el("div", "retour-quiz");
        retour.append(el("p", "verdict " + (k === plusFort ? "juste" : "faux"), k === plusFort ? T("Juste.") : T("Le plus solide : « {0} ».", p.ordre[plusFort].texte)),
          paragraphe(descriptionMotDePasse(p.ordre[0])), paragraphe(descriptionMotDePasse(p.ordre[1])));
        zone.appendChild(retour);
        fini(k === plusFort, retour);
      });
      zone.appendChild(b);
      return b;
    });
  }, resultats => {
    afficherScore(zone, "mots-de-passe", resultats.filter(Boolean).length, resultats.length);
    ajouterExplication(zone, "La longueur avant la complexité", [
      "Chaque bit d'entropie double le nombre d'essais nécessaires. Un caractère tiré au hasard parmi 95 vaut 6,6 bits, un mot tiré au hasard dans une liste de 7 776 en vaut 12,9 : une phrase de quelques mots vraiment tirés au hasard bat souvent un mot de passe court et compliqué. Ce qui ruine un mot de passe, c'est d'être choisi par une personne : les attaquants essaient d'abord les mots courants, les substitutions classiques et les années.",
      "Pour les retenir tous : un gestionnaire de mots de passe, et un mot de passe différent pour chaque site."
    ], [["#guide/securite", "La sécurité de ce site"]], [
      "Hypothèse de calcul : dix milliards d'essais par seconde, l'ordre de grandeur d'une attaque hors ligne sur un fichier de mots de passe mal protégé. Un site qui limite le nombre d'essais rend l'attaque bien plus lente. Sans autre mesure, la CNIL recommande au moins 80 bits : par exemple 12 caractères mêlant majuscules, minuscules, chiffres et caractères spéciaux, 14 caractères mêlant majuscules, minuscules et chiffres, sans caractère spécial obligatoire, ou une phrase de passe d'au moins 7 mots (délibération n° 2022-100 du 21 juillet 2022). Le code de synchronisation de ce site compte 80 bits, tirés au hasard."
    ]);
    boutonRejouer(zone, () => lancerMotsDePasse(zone));
  });
}

EXPERIENCES.push(
  { id: "hameconnage", section: "enligne", picto: "hamecon", couleur: "#a8432e", duree: "4 min", titre: "Vrai message ou hameçonnage ?",
    resume: "Huit messages fictifs : arnaque ou vrai message ? On compte les tentatives repérées et les fausses alertes, puis on cherche l'indice.", lancer: lancerHameconnage },
  { id: "mots-de-passe", section: "enligne", picto: "cadenas", couleur: "#44546a", duree: "3 min", titre: "Lequel résiste le plus longtemps ?",
    resume: "Deux mots de passe : lequel tiendra le plus longtemps face à un attaquant ? Le calcul de l'entropie, avec son hypothèse d'attaque.", lancer: lancerMotsDePasse }
);
