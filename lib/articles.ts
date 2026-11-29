export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; text: string }
  | { type: "bot"; name: string; badge?: string; kicker: string; text: string; items?: string[] };

export type Article = {
  slug: string;
  category: string;
  minutes: number;
  date: string;
  title: string;
  excerpt: string;
  blocks: Block[];
};

export const articles: Article[] = [
  {
    slug: "bots-arvenis-discord",
    category: "Outils",
    minutes: 4,
    date: "17 octobre 2026",
    title: "Les bots Arvenis : gérer, protéger et animer son serveur Discord",
    excerpt:
      "Manage, Écho, Warden et Hiboursier : à quoi sert chacun des bots que j'utilise sur mes serveurs.",
    blocks: [
      {
        type: "p",
        text: "Les bots sont les meilleurs alliés d'un serveur bien tenu : ils accueillent, modèrent, automatisent et animent pendant que l'équipe se concentre sur l'essentiel. Sur mes projets, j'utilise les bots développés par Arvenis, le collectif que je dirige. Voici à quoi sert chacun d'eux.",
      },
      {
        type: "bot",
        name: "Manage BOT",
        kicker: "Gestion · Modération · Sécurité",
        text: "Le bot complet pour gérer et sécuriser votre serveur Discord. C'est la base d'une communauté bien encadrée.",
        items: [
          "Modération : les outils pour faire respecter le règlement.",
          "Sécurité : la protection du serveur et de ses membres.",
          "Modmail : un canal privé pour que les membres puissent contacter l'équipe.",
          "Automatisation : les tâches répétitives prises en charge, sans intervention du staff.",
        ],
      },
      {
        type: "bot",
        name: "Écho BOT",
        kicker: "Gestion vocale",
        text: "La gestion simple et automatisée de vos salons vocaux privés. Les membres disposent de leurs propres salons et choisissent qui peut y accéder, sans que l'équipe ait à s'en occuper.",
        items: [
          "Salons privés : des vocaux personnels pour les membres.",
          "Automatisation : les salons se gèrent tout seuls.",
          "Gestion des accès : chacun décide qui entre dans son salon.",
        ],
      },
      {
        type: "bot",
        name: "Warden BOT",
        kicker: "Administration · Protection",
        text: "Un bot polyvalent pour administrer, protéger et automatiser votre serveur. Il couvre la protection, la modération, l'administration et l'automatisation : de quoi garder un serveur propre et sous contrôle au quotidien.",
      },
      {
        type: "bot",
        name: "Hiboursier BOT",
        badge: "Nouveau",
        kicker: "Économie · Casino · Clans",
        text: "Un bot d'économie complet, avec des saisons, un casino, des clans, des braquages et bien d'autres choses encore. Idéal pour donner aux membres une raison de revenir chaque jour.",
        items: [
          "Économie : solde, banque, travail, bourse, entreprises et prêts entre membres.",
          "Casino et jeux : machine à sous, roulette, blackjack, poker, courses, duels et loterie.",
          "Clans : trésor commun, classement et guerres entre clans.",
          "Braquages : montez un braquage en équipe, ou mettez une prime sur un membre.",
          "Saisons : classement de saison et palmarès, avec quêtes et succès.",
          "Progression : niveaux, métiers, boutique, objets et mariage.",
        ],
      },
      { type: "h2", text: "Quel bot pour quel besoin ?" },
      {
        type: "ul",
        items: [
          "Gérer et sécuriser votre serveur : Manage, complété par Warden pour l'administration et la protection.",
          "Organiser les salons vocaux : Écho.",
          "Animer et fidéliser votre communauté : Hiboursier.",
        ],
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Quand je prends en charge un serveur, j'installe et je configure les bots Arvenis selon vos besoins. Pour les découvrir ou poser vos questions, rejoignez le serveur Arvenis : discord.gg/arvenis.",
      },
    ],
  },
  {
    slug: "organiser-evenement-discord",
    category: "Animation",
    minutes: 4,
    date: "17 octobre 2026",
    title: "Organiser un événement Discord qui marche",
    excerpt: "Format, annonce, déroulé, suivi : la méthode pour qu'un événement donne envie de revenir.",
    blocks: [
      {
        type: "p",
        text: "Un événement réussi peut réveiller un serveur en une soirée. Un événement raté, à l'inverse, laisse un salon vocal vide et un animateur découragé. La différence se joue rarement le jour J : elle se prépare avant, et se prolonge après.",
      },
      { type: "h2", text: "Choisir un format adapté à sa communauté" },
      {
        type: "p",
        text: "Un format qui fonctionne ailleurs ne fonctionnera pas forcément chez vous. Partez de ce que vos membres font déjà sur le serveur : s'ils parlent beaucoup de jeux, une soirée de jeu ; s'ils partagent leurs créations, un concours ; s'ils débattent, un débat en vocal.",
      },
      {
        type: "ul",
        items: [
          "Soirée jeux ou quiz : simple à lancer, idéale pour créer du lien.",
          "Concours : dessin, montage, capture d'écran… il fait participer même les plus discrets.",
          "Débat ou session questions-réponses : parfait avec un invité ou un créateur.",
        ],
      },
      { type: "h2", text: "Annoncer au bon moment" },
      {
        type: "p",
        text: "Une annonce le jour même touche trop peu de monde, une annonce trois semaines avant est oubliée. Le bon rythme : une première annonce quelques jours avant, un rappel la veille, puis un dernier message une heure avant le début. Utilisez la fonction « Événements » de Discord : les membres peuvent s'y inscrire et reçoivent une notification au lancement.",
      },
      { type: "h2", text: "Préparer le déroulé" },
      {
        type: "p",
        text: "Notez à l'avance les étapes, la durée et le rôle de chacun dans l'équipe : qui anime, qui modère, qui gère les imprévus. Testez le matériel et les permissions des salons avant le début. Rien ne fait fuir les participants plus vite que dix minutes de réglages en direct.",
      },
      { type: "h2", text: "Animer sans s'essouffler" },
      {
        type: "p",
        text: "Un bon animateur parle aux participants par leur pseudo, relance les plus discrets et garde un rythme soutenu. Prévoyez des temps forts réguliers : une manche, un vote, une annonce de gagnant. Et terminez à l'heure prévue : mieux vaut laisser les membres sur leur faim que les voir partir un par un.",
      },
      { type: "h2", text: "Faire durer l'effet après l'événement" },
      {
        type: "p",
        text: "Publiez les résultats, remerciez les participants et partagez quelques moments forts. Demandez enfin ce qu'ils ont aimé et ce qu'ils voudraient la prochaine fois : c'est le meilleur moyen de faire d'un événement ponctuel un rendez-vous attendu.",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Un format qui ressemble à vos membres, une annonce bien rythmée, un déroulé préparé et un vrai suivi : c'est la recette d'un événement qui donne envie de revenir. Besoin d'aide pour animer votre communauté ? Parlons-en.",
      },
    ],
  },
  {
    slug: "discord-createurs-de-contenu",
    category: "Créateurs",
    minutes: 5,
    date: "17 octobre 2026",
    title: "Discord pour les créateurs de contenu : bien lancer sa communauté",
    excerpt: "Pourquoi ouvrir un serveur, comment le lancer et le faire vivre sans y passer ses journées.",
    blocks: [
      {
        type: "p",
        text: "Sur les réseaux sociaux, vous parlez à votre audience. Sur Discord, votre audience se parle entre elle. C'est ce qui en fait un outil précieux pour un créateur de contenu : à condition de bien le lancer, et de ne pas porter le serveur seul.",
      },
      { type: "h2", text: "Pourquoi un serveur Discord ?" },
      {
        type: "p",
        text: "Un serveur rassemble vos abonnés les plus fidèles au même endroit. Vous y annoncez vos contenus sans dépendre d'un algorithme, vous recueillez des idées et des retours, et vos membres créent des liens entre eux. Une communauté qui se parle reste plus longtemps, et revient plus souvent sur vos contenus.",
      },
      { type: "h2", text: "Bien préparer le lancement" },
      {
        type: "p",
        text: "Avant d'annoncer le serveur, tout doit être prêt : un règlement clair, une structure simple, quelques bots d'accueil et de modération, et au moins une ou deux personnes de confiance pour encadrer. Les premiers jours attirent beaucoup de monde d'un coup : c'est là que se forme la première impression.",
      },
      {
        type: "ul",
        items: [
          "Peu de salons au départ : une discussion générale, vos annonces, un espace pour les créations ou les clips.",
          "Des rôles qui ont du sens : abonnés, membres actifs, soutiens… ils valorisent votre communauté.",
          "Un accueil soigné : un message de bienvenue qui donne le ton et explique où aller.",
        ],
      },
      { type: "h2", text: "Faire vivre le serveur sans y passer ses journées" },
      {
        type: "p",
        text: "Votre présence compte, mais elle n'a pas besoin d'être permanente. Quelques rendez-vous réguliers suffisent : un message quand un contenu sort, une session en vocal de temps en temps, un événement chaque mois. Entre deux, ce sont les rituels et l'équipe qui font vivre le serveur.",
      },
      { type: "h2", text: "S'entourer d'une équipe de confiance" },
      {
        type: "p",
        text: "Plus votre audience grandit, plus le serveur demande du temps : modération, réponses, animation, gestion des conflits. Une équipe bien choisie et bien formée vous libère pour créer, tout en gardant une ambiance qui vous ressemble. C'est exactement le travail que je fais pour les créateurs que j'accompagne.",
      },
      { type: "h2", text: "Protéger son image" },
      {
        type: "p",
        text: "Votre serveur porte votre nom : ce qui s'y passe vous engage. Une modération réactive, des règles appliquées de la même façon pour tous et des permissions bien réglées évitent qu'un débordement ne devienne un problème public.",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Un serveur Discord est le meilleur moyen de transformer une audience en communauté. Bien préparé et bien entouré, il travaille pour vous, même quand vous êtes occupé à créer. Vous voulez lancer ou reprendre le vôtre ? Je peux m'en occuper.",
      },
    ],
  },
  {
    slug: "erreurs-serveur-discord",
    category: "Communauté",
    minutes: 4,
    date: "17 octobre 2026",
    title: "5 erreurs qui font fuir les membres de votre serveur Discord",
    excerpt:
      "Accueil absent, trop de salons, règlement flou… les pièges les plus courants et comment les éviter.",
    blocks: [
      {
        type: "p",
        text: "Un serveur Discord peut attirer des centaines de nouveaux membres… et les perdre aussi vite. Souvent, ce n'est pas le sujet de la communauté qui pose problème, mais quelques erreurs d'organisation faciles à corriger. Voici les cinq que je rencontre le plus souvent en reprenant des serveurs.",
      },
      { type: "h2", text: "1. Un accueil inexistant" },
      {
        type: "p",
        text: "Le nouveau membre arrive, voit une longue liste de salons et ne sait pas par où commencer. Résultat : il repart sans avoir écrit un seul message.",
      },
      {
        type: "p",
        text: "Prévoyez un salon d'accueil clair, un message de bienvenue et un chemin évident : lire le règlement, choisir ses rôles, se présenter. Les premières minutes décident souvent de tout.",
      },
      { type: "h2", text: "2. Trop de salons" },
      {
        type: "p",
        text: "Un salon par sujet semble une bonne idée… jusqu'à ce que chacun soit vide. Une conversation éparpillée sur vingt salons donne l'impression d'un serveur mort, même quand il compte beaucoup de membres.",
      },
      {
        type: "p",
        text: "Commencez avec peu de salons, et n'en créez un nouveau que lorsqu'une discussion déborde vraiment de son salon d'origine.",
      },
      { type: "h2", text: "3. Un règlement flou, ou appliqué au cas par cas" },
      {
        type: "p",
        text: "Un règlement trop long n'est pas lu, un règlement trop vague ne protège personne. Et des règles appliquées différemment selon les membres créent vite un sentiment d'injustice.",
      },
      {
        type: "p",
        text: "Rédigez des règles courtes et concrètes, et définissez une échelle de sanctions connue de toute l'équipe de modération.",
      },
      { type: "h2", text: "4. Une modération absente… ou trop sévère" },
      {
        type: "p",
        text: "Sans modération, les conflits s'installent et les membres les plus calmes partent les premiers. À l'inverse, une équipe qui sanctionne tout étouffe la conversation.",
      },
      {
        type: "p",
        text: "Le bon équilibre : une équipe présente, qui explique avant de sanctionner et qui intervient vite sur les vrais débordements.",
      },
      { type: "h2", text: "5. Aucune raison de revenir" },
      {
        type: "p",
        text: "Un serveur où il ne se passe rien finit par être oublié, même s'il est parfaitement rangé.",
      },
      {
        type: "p",
        text: "Créez des rendez-vous réguliers : un événement chaque semaine, un concours chaque mois, un débat, l'annonce d'une nouveauté. Ce sont eux qui transforment des visiteurs en habitués.",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Accueillir, simplifier, encadrer, animer : ce sont les quatre piliers d'une communauté qui dure. Si votre serveur ne coche pas encore toutes ces cases, faites le diagnostic express ou parlons-en directement.",
      },
    ],
  },
  {
    slug: "structurer-salons-discord",
    category: "Organisation",
    minutes: 5,
    date: "17 octobre 2026",
    title: "Comment bien structurer les salons de son serveur Discord",
    excerpt:
      "Catégories, noms, permissions : la méthode pour qu'un nouveau membre s'y retrouve en quelques secondes.",
    blocks: [
      {
        type: "p",
        text: "La structure d'un serveur, c'est sa première impression. En quelques secondes, un nouveau membre doit comprendre où il est, ce qu'il peut faire et où parler. Voici la méthode que j'applique quand je structure ou restructure un serveur.",
      },
      { type: "h2", text: "Pensez parcours, pas liste" },
      {
        type: "p",
        text: "Avant de créer le moindre salon, posez-vous une question : que doit faire un membre pendant ses cinq premières minutes ? En général : découvrir le serveur, lire les règles, choisir ses rôles, puis rejoindre la discussion. Votre structure doit suivre ce parcours, de haut en bas.",
      },
      { type: "h2", text: "Les catégories essentielles" },
      {
        type: "ul",
        items: [
          "Accueil : règlement, annonces, choix des rôles.",
          "Communauté : discussion générale, présentations, partage de médias.",
          "Événements : annonces d'événements, concours, résultats.",
          "Support : questions, tickets, suggestions.",
          "Vocal : quelques salons vocaux, pas plus que nécessaire.",
        ],
      },
      {
        type: "p",
        text: "Selon votre projet, ajoutez une catégorie dédiée (jeux, créations, bots…), mais gardez ce socle.",
      },
      { type: "h2", text: "Des noms clairs et cohérents" },
      {
        type: "p",
        text: "Un bon nom de salon se comprend sans cliquer dessus. Choisissez un format et tenez-vous-y : par exemple un émoji suivi d'un nom court, comme « 💬 | discussion » ou « 📢 | annonces ». L'émoji aide à repérer les salons d'un coup d'œil, à condition de rester sobre.",
      },
      { type: "h2", text: "Moins, mais mieux" },
      {
        type: "p",
        text: "Un salon vide fait plus de mal qu'un salon manquant. Fusionnez les salons peu actifs, archivez ceux qui ne servent plus, et ne créez un nouveau salon que lorsque le besoin est réel.",
      },
      { type: "h2", text: "Des permissions par catégorie" },
      {
        type: "p",
        text: "Réglez les permissions au niveau des catégories plutôt que salon par salon : c'est plus lisible et plus sûr. Les salons d'information restent en lecture seule, les salons du staff sont invisibles pour les membres, et les nouveaux ne voient que l'essentiel tant qu'ils n'ont pas validé le règlement.",
      },
      { type: "h2", text: "Un exemple de structure" },
      {
        type: "code",
        text: "📌 Accueil\n# 📜 | règlement\n# 📢 | annonces\n# 🎭 | rôles\n\n💬 Communauté\n# 💬 | discussion\n# 👋 | présentations\n# 📸 | médias\n\n🎉 Événements\n# 📅 | événements\n# 🍬 | concours\n\n🛟 Support\n# ❓ | aide\n# 🎫 | tickets\n\n🔊 Vocal\n🔊 | salon vocal",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Une bonne structure ne se remarque pas : on s'y retrouve, tout simplement. Si votre serveur a grandi sans plan et que vous voulez le remettre d'aplomb, je peux m'en charger.",
      },
    ],
  },
  {
    slug: "recruter-equipe-moderation",
    category: "Staff",
    minutes: 5,
    date: "17 octobre 2026",
    title: "Recruter et former une équipe de modération",
    excerpt: "Définir les rôles, choisir les bons profils et garder une équipe motivée sur la durée.",
    blocks: [
      {
        type: "p",
        text: "Une communauté qui grandit ne peut pas reposer sur une seule personne. À partir d'un certain nombre de membres, une équipe de modération devient indispensable : pour la sécurité, pour l'ambiance et pour votre propre tranquillité. Voici comment je recrute et forme mes équipes.",
      },
      { type: "h2", text: "Savoir quand recruter" },
      {
        type: "p",
        text: "Les signes ne trompent pas : des messages problématiques qui restent en ligne pendant des heures, des conflits qui dégénèrent, des questions sans réponse. Mieux vaut recruter un peu trop tôt que trop tard, car former quelqu'un prend du temps.",
      },
      { type: "h2", text: "Définir les rôles avant de chercher des profils" },
      {
        type: "ul",
        items: [
          "Modération : faire respecter le règlement et gérer les conflits.",
          "Animation : organiser des événements et faire vivre les salons.",
          "Support : répondre aux questions et traiter les tickets.",
        ],
      },
      {
        type: "p",
        text: "Des rôles clairs évitent que tout le monde fasse tout… ou que personne ne fasse rien.",
      },
      { type: "h2", text: "Un processus de recrutement simple" },
      {
        type: "ul",
        items: [
          "Une candidature écrite : disponibilités, expérience, motivation. Elle montre déjà le sérieux du candidat.",
          "Un échange en vocal : pour vérifier le bon sens, le calme et la façon de communiquer.",
          "Une période d'essai : quelques semaines avec des permissions limitées, avant de confirmer le poste.",
        ],
      },
      { type: "h2", text: "Former, puis outiller" },
      {
        type: "p",
        text: "Un nouveau modérateur a besoin de repères : une charte de modération, une échelle de sanctions commune et des exemples de situations déjà rencontrées. Côté outils, prévoyez un salon réservé au staff, des logs pour garder une trace des actions et des bots pour automatiser les tâches les plus répétitives.",
      },
      { type: "h2", text: "Garder une équipe motivée" },
      {
        type: "p",
        text: "Une équipe de modération travaille souvent dans l'ombre. Reconnaissez son travail, faites des points réguliers, répartissez la charge et écoutez ses retours : c'est ce qui fait la différence entre une équipe qui tient six mois et une équipe qui tient des années.",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Bien recruter, c'est d'abord savoir ce qu'on cherche. Bien former, c'est donner à chacun les moyens d'agir de façon cohérente. Besoin d'aide pour constituer votre équipe ? Je peux m'en occuper.",
      },
    ],
  },
];

export const featuredSlugs = [
  "erreurs-serveur-discord",
  "structurer-salons-discord",
  "recruter-equipe-moderation",
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
