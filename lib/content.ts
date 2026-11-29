export type Locale = "fr" | "en";

export const site = {
  name: "Faeshyn",
  email: "contact@faeshyn.fr",
  instagram: "https://www.instagram.com/mvriuus_/",
  instagramHandle: "@mvriuus_",
  discord: "https://discord.gg/arvenis",
  guns: "https://guns.lol/an",
  cafeSite: "https://cafe-fr.com",
};

export type Counts = { members: number; online: number };

export const projects = [
  {
    code: "france",
    name: "Le Café Français",
    kind: { fr: "Communauté francophone", en: "French-speaking community" },
    role: { fr: "Gérant", en: "Manager" },
    logo: "/img/projets/cafe-logo.webp",
    banner: "/img/projets/cafe-logo.webp",
    href: "https://discord.gg/france",
    site: "https://cafe-fr.com",
    fallback: { members: 9271, online: 511 },
  },
  {
    code: "arvenis",
    name: "Arvenis",
    kind: { fr: "Collectif de bots Discord", en: "Discord bot collective" },
    role: { fr: "CEO", en: "CEO" },
    logo: "/img/projets/arvenis-logo.webp",
    banner: "/img/projets/arvenis-logo.webp",
    href: "https://discord.gg/arvenis",
    fallback: { members: 427, online: 65 },
  },
  {
    code: "UVfazTaEBj",
    name: "Nico Là",
    kind: { fr: "Communauté d'influenceur", en: "Creator community" },
    role: { fr: "Administrateur", en: "Administrator" },
    logo: "/img/projets/nico-pdp.webp",
    banner: "/img/projets/nico-banner.webp",
    href: "https://discord.gg/UVfazTaEBj",
    fallback: { members: 30121, online: 1635 },
  },
  {
    code: "byilhan",
    name: "Byilhan",
    kind: { fr: "Communauté d'influenceur", en: "Creator community" },
    role: { fr: "Administrateur", en: "Administrator" },
    logo: "/img/projets/byilhan-pdp.webp",
    banner: "/img/projets/byilhan-banner.webp",
    href: "https://discord.gg/byilhan",
    fallback: { members: 74123, online: 5544 },
  },
  {
    code: "SCr2TFptsx",
    name: "Guizzi",
    kind: { fr: "Communauté d'influenceur", en: "Creator community" },
    role: { fr: "Créateur du serveur", en: "Server creator" },
    logo: "/img/projets/guizzi-pdp.webp",
    banner: "/img/projets/guizzi-banner.webp",
    href: "https://discord.gg/SCr2TFptsx",
    fallback: { members: 7727, online: 1110 },
  },
  {
    code: "Xk6xZ36vXt",
    name: "CIT",
    kind: { fr: "Communauté gaming", en: "Gaming community" },
    role: { fr: "Administrateur", en: "Administrator" },
    logo: "/img/projets/cit-pdp.webp",
    banner: "/img/projets/cit-banner.webp",
    href: "https://discord.gg/Xk6xZ36vXt",
    fallback: { members: 10498, online: 571 },
  },
  {
    code: "CfQPWT9rkE",
    name: "Jayzz",
    kind: { fr: "Communauté d'influenceur", en: "Creator community" },
    role: { fr: "Administrateur", en: "Administrator" },
    logo: "/img/projets/jayzz-pdp.webp",
    banner: "/img/projets/jayzz-banner.webp",
    href: "https://discord.gg/CfQPWT9rkE",
    fallback: { members: 2284, online: 137 },
  },
  {
    code: "6TtmSPjHD3",
    name: "GuiGui",
    kind: { fr: "Communauté d'influenceur", en: "Creator community" },
    role: { fr: "Administrateur", en: "Administrator" },
    logo: "/img/projets/guigui-pdp.webp",
    banner: "/img/projets/guigui-banner.webp",
    href: "https://discord.gg/6TtmSPjHD3",
    fallback: { members: 36794, online: 1609 },
  },
] as const;

export type Project = (typeof projects)[number];

export const reviews = [
  {
    name: "Byilhan",
    initial: "B",
    hue: 250,
    image: "/img/projets/byilhan-pdp.webp",
    context: {
      fr: "Influenceur · serveur Discord Byilhan",
      en: "Creator · Byilhan Discord server",
    },
    text: {
      fr: "Marius effectue un travail complet et sérieux. Toujours disponible et investi dans la tâche qui lui est confiée. Je travaille avec lui depuis plusieurs mois et pour l'instant je n'ai pas eu de retour négatif à lui transmettre. Il sait faire preuve de rigueur et de discipline dans le travail que nous avons pu effectuer en commun. Il a une très bonne aisance sur Discord, l'utilisation de l'application ainsi que l'ensemble des fonctionnalités de celle-ci, et apporte un réel plus à l'équipe.",
      en: "Marius does thorough, serious work. Always available and invested in the task at hand. I have been working with him for several months and so far I have had nothing negative to pass on. He is rigorous and disciplined in the work we have done together. He is very comfortable with Discord and everything the app can do, and he is a real asset to the team.",
    },
  },
  {
    name: "Biscotte",
    initial: "B",
    hue: 20,
    context: {
      fr: "Administration du serveur depuis 2 ans",
      en: "Server administration for 2 years",
    },
    text: {
      fr: "Administrateur depuis 2 ans, je remercie Marius pour le travail qu'il a accompli et qu'il continue de fournir sur mon serveur. Toujours à l'écoute, réactif et professionnel, il assure une gestion impeccable, que ce soit en matière de sécurité ou d'animation de la communauté sur mon Discord.",
      en: "As an administrator for 2 years, I want to thank Marius for the work he has done and keeps doing on my server. Always attentive, responsive and professional, he keeps everything running cleanly, from security to community life on my Discord.",
    },
  },
  {
    name: "Stizo",
    initial: "S",
    hue: 160,
    context: {
      fr: "Restructuration du serveur & recrutements staff",
      en: "Server rebuild & staff hiring",
    },
    text: {
      fr: "L'action de Marius au sein du serveur a été bénéfique pour les membres et staffs. Sa restructuration professionnelle et complète a permis une meilleure inclusion des membres au sein du serveur. Sa mise en place efficace de recrutements Staff a également permis aux membres de profiter d'une modération et animation de qualité et professionnelle. Ainsi, son action sur le serveur est qualitative et professionnelle ! Merci à lui !",
      en: "Marius's work on the server helped both members and staff. His full, professional rebuild made members feel more included. The staff hiring process he set up also gave the community solid, professional moderation and animation. His work is high quality. Thank you!",
    },
  },
  {
    name: "Zea",
    initial: "Z",
    hue: 280,
    context: {
      fr: "Création des serveurs, gestion du staff & événements",
      en: "Server creation, staff & events",
    },
    text: {
      fr: "Par rapport à ton taff et tout, rien à dire, c'était parfait. Toujours carré, efficace. T'as géré de A à Z, que ce soit la création des serveurs, la gestion du staff ou l'organisation des événements. Franchement, un vrai atout. Merci pour tout ce que tu m'as apporté, t'es grave un bosseur !",
      en: "Nothing to say about the work, it was perfect. Always sharp and efficient. You handled everything from server creation to staff and events. A real asset. Thank you for all of it, you work hard.",
    },
  },
  {
    name: "Evan V",
    initial: "E",
    hue: 200,
    context: {
      fr: "Gestion du serveur Discord d'Evan",
      en: "Running Evan's Discord server",
    },
    text: {
      fr: "Marius a fait un super travail en aidant à gérer le Discord d'Evan pendant plusieurs mois. Il a su maintenir une bonne organisation, gérer les situations rapidement et veiller à une ambiance agréable pour tous. Tout s'est très bien passé grâce à son implication et son sérieux !",
      en: "Marius did a great job helping run Evan's Discord for several months. He kept things organized, handled situations quickly and made sure the vibe stayed good for everyone. It all went well thanks to how involved and serious he is.",
    },
  },
  {
    name: "Guizzi",
    initial: "G",
    hue: 40,
    image: "/img/projets/guizzi-pdp.webp",
    context: {
      fr: "Création d'un serveur communautaire",
      en: "Building a community server",
    },
    text: {
      fr: "Marius a été rapide, efficace et à l'écoute pour la création de mon serveur communautaire. Il a su proposer des solutions adaptées et livrer un travail pro et bien structuré. Je recommande sans hésitation !",
      en: "Marius was fast, effective and attentive when building my community server. He suggested the right solutions and delivered professional, well-structured work. I recommend him without hesitation.",
    },
  },
  {
    name: "CIT",
    initial: "C",
    hue: 120,
    image: "/img/projets/cit-pdp.webp",
    context: {
      fr: "Administration & croissance du serveur",
      en: "Administration & server growth",
    },
    text: {
      fr: "Très bon administrateur dévoué, qui aide à l'agrandissement de mon serveur de jour en jour.",
      en: "A dedicated administrator who helps my server grow day after day.",
    },
  },
] as const;

export const services = [
  {
    icon: "shield",
    title: { fr: "Modération professionnelle", en: "Professional moderation" },
    text: {
      fr: "Un règlement court, appliqué le soir même, et une équipe qui sait désamorcer avant que le vocal dérape.",
      en: "A short ruleset, enforced the same evening, and a team that steps in before voice chat goes sideways.",
    },
    note: {
      fr: "Au Café Français, le règlement tient sur un écran. Le staff l'applique pendant le service.",
      en: "At Le Café Français, the rules fit on one screen. Staff apply them during the evening.",
    },
    tags: {
      fr: ["Règlement", "Gestion des conflits", "Équipe de modération"],
      en: ["Rules", "Conflict management", "Moderation team"],
    },
  },
  {
    icon: "settings",
    title: { fr: "Administration technique", en: "Technical administration" },
    text: {
      fr: "Les rôles au plus juste, les salons rangés, et des bots qui accueillent, modèrent et ouvrent les tickets.",
      en: "Tight roles, tidy channels, and bots that welcome people, moderate and open tickets.",
    },
    note: {
      fr: "J'utilise les bots d'Arvenis, le collectif que je dirige.",
      en: "I use the bots from Arvenis, the collective I run.",
    },
    tags: {
      fr: ["Rôles & permissions", "Bots", "Automatisations"],
      en: ["Roles & permissions", "Bots", "Automations"],
    },
  },
  {
    icon: "users",
    title: { fr: "Développement communautaire", en: "Community growth" },
    text: {
      fr: "Un rendez-vous fixe, un salon qui a une raison d'exister, et une raison de revenir le lendemain.",
      en: "A standing meetup, a channel that exists for a reason, and a reason to come back tomorrow.",
    },
    note: {
      fr: "Concours à 21h, vocal ouvert : c'est comme ça que le Café tient une soirée.",
      en: "A contest at 9pm and an open voice channel: that's how the Café holds an evening.",
    },
    tags: {
      fr: ["Événements", "Fidélisation", "Croissance"],
      en: ["Events", "Retention", "Growth"],
    },
  },
  {
    icon: "message",
    title: { fr: "Gestion des réseaux sociaux", en: "Social media management" },
    text: {
      fr: "Les annonces du serveur et celles d'Instagram racontent la même soirée, pas deux discours.",
      en: "Server announcements and Instagram tell the same evening, not two different stories.",
    },
    note: {
      fr: "Le site du Café Français, cafe-fr.com, est sorti du même travail.",
      en: "The Café Français website, cafe-fr.com, came out of the same work.",
    },
    tags: {
      fr: ["Organisation", "Rédaction", "Stratégie"],
      en: ["Planning", "Copywriting", "Strategy"],
    },
  },
] as const;

export const faqs = [
  {
    q: { fr: "Combien coûtent vos services ?", en: "How much do your services cost?" },
    a: {
      fr: "Il n'y a pas de prix fixe : chaque projet est différent. Je vous propose un devis sur mesure, adapté à vos besoins et à votre communauté.",
      en: "There is no fixed price: every project is different. I send a tailored quote based on your needs and your community.",
    },
  },
  {
    q: { fr: "Comment se déroule une mission ?", en: "How does a project work?" },
    a: {
      fr: "Tout commence par une prise de contact. Nous fixons ensuite un appel pour échanger sur vos objectifs, puis je mets en place le projet.",
      en: "It starts with a message. We then book a call to talk through your goals, and I set the project up from there.",
    },
  },
  {
    q: { fr: "Sous quel délai répondez-vous ?", en: "How fast do you reply?" },
    a: {
      fr: "Je réponds à chaque demande en une semaine maximum.",
      en: "I reply to every request within a week.",
    },
  },
  {
    q: { fr: "Quels moyens de paiement acceptez-vous ?", en: "Which payment methods do you accept?" },
    a: {
      fr: "Le paiement se fait par virement bancaire ou par PayPal.",
      en: "Payment is by bank transfer or PayPal.",
    },
  },
  {
    q: { fr: "Proposez-vous une gestion sur la durée ?", en: "Do you offer ongoing management?" },
    a: {
      fr: "Oui. Au-delà de la mise en place, je peux assurer la gestion de votre communauté sur le long terme.",
      en: "Yes. Beyond the setup, I can run your community over the long term.",
    },
  },
  {
    q: { fr: "Avec qui travaillez-vous ?", en: "Who do you work with?" },
    a: {
      fr: "J'accompagne principalement des créateurs de contenu et des entreprises.",
      en: "I mainly work with content creators and companies.",
    },
  },
  {
    q: { fr: "De quels accès avez-vous besoin ?", en: "What access do you need?" },
    a: {
      fr: "Sur Discord, j'ai besoin de la totalité des accès au serveur. Pour les réseaux sociaux, les accès demandés dépendent de la mission.",
      en: "On Discord I need full access to the server. For social media, the access depends on the brief.",
    },
  },
  {
    q: { fr: "Quels bots utilisez-vous ?", en: "Which bots do you use?" },
    a: {
      fr: "J'utilise les bots développés par Arvenis, le collectif que je dirige.",
      en: "I use the bots built by Arvenis, the collective I run.",
    },
    link: { href: "/conseils/bots-arvenis-discord", fr: "Découvrez-les ici", en: "See them here" },
  },
  {
    q: { fr: "Pouvez-vous recruter et gérer un staff ?", en: "Can you hire and manage a staff?" },
    a: {
      fr: "Oui. Je dispose d'équipes et je mène des recrutements pour constituer un staff adapté à votre communauté.",
      en: "Yes. I have teams and I run hiring to build a staff that fits your community.",
    },
    link: { href: "/staff", fr: "Postulez ici", en: "Apply here" },
  },
  {
    q: { fr: "Pouvez-vous intervenir sur un serveur existant ?", en: "Can you work on an existing server?" },
    a: {
      fr: "Oui. Je peux reprendre et restructurer un serveur déjà en place, comme en créer un de zéro.",
      en: "Yes. I can take over and rebuild a server that already exists, or create one from scratch.",
    },
  },
] as const;

export const diagnosis = {
  questions: [
    {
      label: { fr: "Règlement", en: "Rules" },
      tip: {
        fr: "Affichez un règlement court et clair, et faites-le accepter dès l'arrivée (écran d'accueil ou rôle à valider).",
        en: "Show a short, clear ruleset and have people accept it on arrival (welcome screen or a role to claim).",
      },
      ask: {
        fr: "Votre serveur a-t-il un règlement clair et visible ?",
        en: "Does your server have clear, visible rules?",
      },
      answers: [
        { score: 2, fr: "Affiché et accepté dès l'arrivée", en: "Shown and accepted on arrival" },
        { score: 1, fr: "Oui, mais peu de membres le lisent", en: "Yes, but few members read it" },
        { score: 0, fr: "Non, pas vraiment", en: "Not really" },
      ],
    },
    {
      label: { fr: "Rôles", en: "Roles" },
      tip: {
        fr: "Faites le tri dans vos rôles : un rôle = un usage, avec des permissions au plus juste.",
        en: "Clean up your roles: one role, one purpose, with the tightest permissions that still work.",
      },
      ask: {
        fr: "Vos rôles et permissions sont-ils bien organisés ?",
        en: "Are your roles and permissions well organized?",
      },
      answers: [
        { score: 2, fr: "Oui, chaque rôle a un usage précis", en: "Yes, every role has a clear purpose" },
        { score: 1, fr: "À peu près, il y a des doublons", en: "Roughly, there are duplicates" },
        { score: 0, fr: "Pas du tout, c'est le flou", en: "Not at all, it's a mess" },
      ],
    },
    {
      label: { fr: "Salons", en: "Channels" },
      tip: {
        fr: "Regroupez vos salons par catégories et supprimez ceux qui ne servent plus : un nouveau doit s'y retrouver en quelques secondes.",
        en: "Group channels into categories and delete the ones that no longer matter. A newcomer should find their way in seconds.",
      },
      ask: {
        fr: "Un nouveau membre s'y retrouve-t-il facilement dans vos salons ?",
        en: "Can a new member find their way through your channels?",
      },
      answers: [
        { score: 2, fr: "Oui, tout est rangé par catégories", en: "Yes, everything is grouped by category" },
        { score: 1, fr: "Il y a un peu trop de salons", en: "There are a few too many channels" },
        { score: 0, fr: "Non, on s'y perd", en: "No, it's easy to get lost" },
      ],
    },
    {
      label: { fr: "Bots", en: "Bots" },
      tip: {
        fr: "Automatisez l'accueil, la modération et les tickets avec des bots bien configurés.",
        en: "Automate welcome, moderation and tickets with bots that are actually configured.",
      },
      ask: {
        fr: "Utilisez-vous des bots pour automatiser votre serveur ?",
        en: "Do you use bots to automate your server?",
      },
      answers: [
        { score: 2, fr: "Oui, bien configurés (accueil, modération, tickets)", en: "Yes, well set up (welcome, moderation, tickets)" },
        { score: 1, fr: "Quelques-uns, mais mal réglés", en: "A few, but poorly configured" },
        { score: 0, fr: "Aucun", en: "None" },
      ],
    },
    {
      label: { fr: "Modération", en: "Moderation" },
      tip: {
        fr: "Constituez une petite équipe de modération formée, avec des règles d'intervention communes.",
        en: "Build a small, trained moderation team with shared rules for how they step in.",
      },
      ask: {
        fr: "Avez-vous une équipe de modération active ?",
        en: "Do you have an active moderation team?",
      },
      answers: [
        { score: 2, fr: "Oui, organisée et formée", en: "Yes, organized and trained" },
        { score: 1, fr: "Une ou deux personnes, quand elles peuvent", en: "One or two people, when they can" },
        { score: 0, fr: "Personne", en: "Nobody" },
      ],
    },
    {
      label: { fr: "Animation", en: "Activity" },
      tip: {
        fr: "Créez des rendez-vous réguliers (événements, concours, débats) pour donner aux membres une raison de revenir.",
        en: "Create regular meetups (events, contests, debates) so members have a reason to come back.",
      },
      ask: {
        fr: "Organisez-vous des événements ou des rendez-vous ?",
        en: "Do you run events or regular meetups?",
      },
      answers: [
        { score: 2, fr: "Oui, régulièrement", en: "Yes, regularly" },
        { score: 1, fr: "De temps en temps", en: "Now and then" },
        { score: 0, fr: "Jamais", en: "Never" },
      ],
    },
  ],
  verdicts: [
    {
      min: 80,
      title: { fr: "Serveur solide", en: "Solid server" },
      text: {
        fr: "Votre base est saine. Pour aller plus loin, misez sur la croissance, les événements et la fidélisation.",
        en: "Your foundation is healthy. To go further, focus on growth, events and retention.",
      },
    },
    {
      min: 50,
      title: { fr: "Bonne base, à optimiser", en: "Good base, room to tighten" },
      text: {
        fr: "L'essentiel est là, mais quelques réglages feraient vraiment la différence pour vos membres.",
        en: "The essentials are there, but a few adjustments would really change things for your members.",
      },
    },
    {
      min: 0,
      title: { fr: "Une restructuration s'impose", en: "A rebuild is due" },
      text: {
        fr: "Votre serveur a du potentiel, mais il manque des fondations pour retenir et faire grandir votre communauté.",
        en: "Your server has potential, but it is missing the foundations that keep a community and help it grow.",
      },
    },
  ],
  perfect: {
    fr: "Continuez à faire évoluer votre serveur avec vos membres : sondages, nouveautés et partenariats.",
    en: "Keep evolving the server with your members: polls, new features and partnerships.",
  },
};

export const marquee = {
  fr: ["Modération", "Administration", "Bots & automatisations", "Engagement", "Événements", "Réseaux sociaux"],
  en: ["Moderation", "Administration", "Bots & automations", "Engagement", "Events", "Social media"],
};

export const loaderTips = {
  fr: [
    "Un nouveau membre décide en quelques secondes s'il reste sur un serveur.",
    "Moins de salons, c'est souvent plus de messages.",
    "Un rendez-vous régulier donne aux membres une raison de revenir.",
    "Les rôles servent aussi à guider les nouveaux venus.",
    "Un staff bien formé vaut mieux qu'un grand staff.",
    "Un message d'accueil personnalisé change la première impression.",
    "Un règlement court est un règlement lu.",
  ],
  en: [
    "A new member decides in seconds whether they stay.",
    "Fewer channels often means more messages.",
    "A regular meetup gives members a reason to return.",
    "Roles are also there to guide newcomers.",
    "A trained staff beats a large staff.",
    "A personal welcome changes the first impression.",
    "A short ruleset is a ruleset people read.",
  ],
};

export const ui = {
  fr: {
    localeLabel: "FR",
    otherLocale: "EN",
    otherHref: "/en",
    available: "Disponible pour de nouvelles collaborations",
    nav: [
      { href: "#presentation", label: "Présentation" },
      { href: "#services", label: "Services" },
      { href: "#diagnostic", label: "Diagnostic" },
      { href: "#projets", label: "Serveurs" },
      { href: "#avis", label: "Avis" },
      { href: "#contact", label: "Contact" },
    ],
    join: "Rejoindre l'équipe",
    contact: "Contact",
    workTogether: "Travaillons ensemble",
    skip: "Aller au contenu",
    heroTitle: ["Je fais grandir", "vos", "communautés", "Discord"],
    heroLead:
      "Du Café Français aux communautés de Nico Là et Byilhan. Six questions pour voir si votre serveur tient un soir de semaine.",
    seeProjects: "Faire le diagnostic",
    contactMe: "Voir ce soir",
    membersIn: "membres réunis dans mes communautés",
    trust:
      "CEO d'Arvenis, gérant du Café Français et administrateur des communautés de Nico Là et Byilhan.",
    trustBold: ["Arvenis", "Café Français", "Nico Là", "Byilhan"],
    scroll: "Scroll",
    online: "En ligne",
    idle: "Inactif",
    offline: "Hors ligne",
    servicesEyebrow: "Le métier",
    servicesTitleA: "Quatre gestes",
    servicesTitleB: "concrets",
    servicesLead: "Pas une plaquette. Un exemple tiré des serveurs que je tiens vraiment.",
    projectsEyebrow: "Ce soir",
    projectsTitleA: "Qui est",
    projectsTitleB: "là",
    projectsLead: "Les présences sont lues en direct chez Discord. Les membres, c'est la salle. Les gens en ligne, c'est le service.",
    onlineWord: "en ligne",
    membersWord: "membres",
    seeMore: "Voir d'autres communautés",
    seeLess: "Réduire",
    siteByMe: "Site web développé par moi",
    nextServer: "Votre serveur pourrait être le prochain.",
    reviewsEyebrow: "Sur la table",
    reviewsTitleA: "Des mots",
    reviewsTitleB: "laissés là",
    reviewChannel: "Ce que mes clients disent de mon travail",
    client: "CLIENT",
    moreReviews: "Voir 3 avis de plus",
    diagEyebrow: "Une minute",
    diagTitleA: "Répondez",
    diagTitleB: "sans détour",
    diagLead: "Six questions. Un score sur 100. Trois chantiers à traiter en premier.",
    question: "Question",
    result: "Résultat",
    back: "Retour",
    improve: "Améliorer mon serveur",
    share: "Partager mon score",
    copied: "Lien copié",
    restart: "Recommencer",
    shareText: (score: number) =>
      `J'ai obtenu ${score}/100 au diagnostic express de mon serveur Discord. Et le vôtre ?`,
    diagMessage: (score: number, weak: string[]) =>
      `Bonjour, j'ai fait le diagnostic express : ${score}/100.${weak.length ? ` À améliorer : ${weak.join(", ")}.` : ""}`,
    tipsEyebrow: "Conseils",
    tipsTitleA: "Mes conseils pour votre",
    tipsTitleB: "serveur",
    tipsLead: "Des astuces concrètes, tirées de mon expérience, pour faire grandir votre communauté.",
    read: "Lire l'article",
    minRead: "min de lecture",
    allTips: "Voir tous les conseils",
    faqEyebrow: "FAQ",
    faqTitleA: "Vos questions, mes",
    faqTitleB: "réponses",
    faqLead: "Une autre question ?",
    writeMe: "Écrivez-moi",
    faqLeadEnd: ", je vous réponds directement.",
    moreFaq: "Voir toutes les questions",
    contactEyebrow: "Contact",
    contactTitle: "Posez votre serveur sur la table.",
    contactLead: "Décrivez la soirée que vous voulez tenir. Je reviens vers vous dans la semaine, avec une proposition.",
    projectType: "Type de projet",
    projectsTypes: ["Création de serveur", "Restructuration", "Gestion & modération", "Réseaux sociaux", "Autre"],
    size: "Taille de la communauté",
    sizes: ["Pas encore lancée", "Moins de 500 membres", "500 à 5 000 membres", "Plus de 5 000 membres"],
    name: "Nom ou pseudo",
    email: "E-mail",
    discord: "Pseudo Discord (facultatif)",
    delay: "Délai souhaité",
    delays: ["Dès que possible", "Dans le mois", "Pas pressé"],
    message: "Parlez-moi de votre projet",
    send: "Envoyer ma demande",
    sending: "Envoi…",
    or: "Ou directement",
    thanksTitle: "Votre demande est prête.",
    thanksText:
      "Rien n'est envoyé automatiquement depuis cette démo. Ouvrez votre messagerie pour transmettre le message à contact@faeshyn.fr.",
    openMail: "Ouvrir ma messagerie",
    another: "Écrire une autre demande",
    required: "Choisissez une option et remplissez les champs obligatoires.",
    badEmail: "Indiquez une adresse e-mail valide.",
    footerBio: "Gérant du Café Français, CEO d'Arvenis, administrateur des communautés de Nico Là et Byilhan.",
    navigation: "Navigation",
    social: "Social",
    allLinks: "Tous mes liens",
    backTop: "Retour en haut",
    rights: "Tous droits réservés.",
    legal: "Mentions légales",
    terms: "CGU",
    crafted: "Conçu avec soin",
    quoteCta: "Demander un devis",
    loaderKnow: "Le saviez-vous ?",
    membersLabel: "membres",
    chatPlaceholder: "Envoyer un message dans #💬 | discussion",
    welcomeTag: "GÉRANT",
  },
  en: {
    localeLabel: "EN",
    otherLocale: "FR",
    otherHref: "/",
    available: "Available for new collaborations",
    nav: [
      { href: "#presentation", label: "About" },
      { href: "#services", label: "Services" },
      { href: "#diagnostic", label: "Checkup" },
      { href: "#projets", label: "Servers" },
      { href: "#avis", label: "Reviews" },
      { href: "#contact", label: "Contact" },
    ],
    join: "Join the team",
    contact: "Contact",
    workTogether: "Let's work together",
    skip: "Skip to content",
    heroTitle: ["I grow your", "communities", "on Discord", ""],
    heroLead:
      "From Le Café Français to the Nico Là and Byilhan communities. Six questions to see if your server can hold a weeknight.",
    seeProjects: "Take the checkup",
    contactMe: "See tonight",
    membersIn: "members across my communities",
    trust: "CEO of Arvenis, manager of Le Café Français and administrator of the Nico Là and Byilhan communities.",
    trustBold: ["Arvenis", "Café Français", "Nico Là", "Byilhan"],
    scroll: "Scroll",
    online: "Online",
    idle: "Idle",
    offline: "Offline",
    servicesEyebrow: "The work",
    servicesTitleA: "Four concrete",
    servicesTitleB: "moves",
    servicesLead: "Not a brochure. An example from servers I actually run.",
    projectsEyebrow: "Tonight",
    projectsTitleA: "Who is",
    projectsTitleB: "here",
    projectsLead: "Presence is read live from Discord. Members are the room. People online are the service.",
    onlineWord: "online",
    membersWord: "members",
    seeMore: "See more communities",
    seeLess: "Show less",
    siteByMe: "Website I built",
    nextServer: "Your server could be next.",
    reviewsEyebrow: "On the table",
    reviewsTitleA: "Notes they",
    reviewsTitleB: "left",
    reviewChannel: "What clients say about the work",
    client: "CLIENT",
    moreReviews: "See 3 more reviews",
    diagEyebrow: "One minute",
    diagTitleA: "Answer",
    diagTitleB: "plainly",
    diagLead: "Six questions. A score out of 100. Three things to fix first.",
    question: "Question",
    result: "Result",
    back: "Back",
    improve: "Improve my server",
    share: "Share my score",
    copied: "Link copied",
    restart: "Start over",
    shareText: (score: number) =>
      `I scored ${score}/100 on the express checkup for my Discord server. What about yours?`,
    diagMessage: (score: number, weak: string[]) =>
      `Hi, I took the express checkup: ${score}/100.${weak.length ? ` To improve: ${weak.join(", ")}.` : ""}`,
    tipsEyebrow: "Tips",
    tipsTitleA: "Advice for your",
    tipsTitleB: "server",
    tipsLead: "Concrete tips, drawn from experience, to grow your community.",
    read: "Read the article",
    minRead: "min read",
    allTips: "See all tips",
    faqEyebrow: "FAQ",
    faqTitleA: "Your questions,",
    faqTitleB: "answered",
    faqLead: "Another question?",
    writeMe: "Write to me",
    faqLeadEnd: ", I reply directly.",
    moreFaq: "See every question",
    contactEyebrow: "Contact",
    contactTitle: "Set your server on the table.",
    contactLead: "Describe the evening you want to hold. I come back within a week, with a proposal.",
    projectType: "Project type",
    projectsTypes: ["New server", "Restructure", "Management & moderation", "Social media", "Other"],
    size: "Community size",
    sizes: ["Not launched yet", "Under 500 members", "500 to 5,000 members", "Over 5,000 members"],
    name: "Name or handle",
    email: "Email",
    discord: "Discord handle (optional)",
    delay: "Timing",
    delays: ["As soon as possible", "Within the month", "No rush"],
    message: "Tell me about your project",
    send: "Send my request",
    sending: "Sending…",
    or: "Or directly",
    thanksTitle: "Your request is ready.",
    thanksText:
      "This demo does not send anything on its own. Open your mail app to deliver the message to contact@faeshyn.fr.",
    openMail: "Open my mail app",
    another: "Write another request",
    required: "Pick an option and fill in the required fields.",
    badEmail: "Enter a valid email address.",
    footerBio: "Manager of Le Café Français, CEO of Arvenis, administrator of the Nico Là and Byilhan communities.",
    navigation: "Navigation",
    social: "Social",
    allLinks: "All my links",
    backTop: "Back to top",
    rights: "All rights reserved.",
    legal: "Legal notice",
    terms: "Terms",
    crafted: "Made with care",
    quoteCta: "Request a quote",
    loaderKnow: "Did you know?",
    membersLabel: "members",
    chatPlaceholder: "Message #💬 | discussion",
    welcomeTag: "MANAGER",
  },
} as const;

export type Copy = (typeof ui)[Locale];

export function copy(locale: Locale): Copy {
  return ui[locale];
}

export function homePath(locale: Locale) {
  return locale === "en" ? "/en" : "/";
}

export function formatCount(n: number, locale: Locale) {
  return new Intl.NumberFormat(locale === "en" ? "en-US" : "fr-FR")
    .formatToParts(Math.round(n))
    .map((part) => (part.type === "group" ? "\u00a0" : part.value))
    .join("");
}
