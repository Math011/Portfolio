// =============================================================================
// Traductions des projets (source unique pour toutes les pages)
// =============================================================================
export const projectsTranslations = {
  fr: {
    // Titres de section
    projectsPageKicker: "Carnet de route — Chapitre 03",
    projectsPageTitle: "Mes Projets",
    projectKicker: "Projet",
    projectNotFound: "Projet non trouvé",
    projectLink: "Voir le projet →",

    // Page détail projet
    backToProjects: "← Retour aux projets",
    previousProject: "← Précédent",
    nextProject: "Suivant →",
    viewCode: "Voir le code",
    viewLive: "Voir le site",
    technologiesUsed: "Technologies utilisées",
    projectGallery: "Galerie",

    // ---------------------------------------------------------------------
    // Projet 1 — Portfolio (texte simple)
    // ---------------------------------------------------------------------
    project1_title: "Mon Portfolio",
    project1_description: "Portfolio personnel sur le thème du voyage et du road trip.",
    project1_fullDescription: "Portfolio personnel sur le thème du voyage et du road trip. Le visiteur défile à travers un paysage qui se déroule au scroll, et découvre les différentes \"étapes\" du parcours : qui je suis, mes projets, et comment me contacter.",

    // ---------------------------------------------------------------------
    // Projet 2 — InfoSpread Lab (contenu enrichi via Project2Content.js)
    // ---------------------------------------------------------------------
    project2_title: "InfoSpread Lab",
    project2_description: "Simulateur interactif qui modélise la propagation d'une information dans une population.",

    // Paragraphe d'intro (avec lettrine)
    project2_fullDescription: "InfoSpread Lab est un simulateur scientifique qui visualise en temps réel comment une information — vraie ou fausse — se propage dans une population. Construit en JavaScript vanilla et rendu via Canvas, il offre une expérience interactive où l'on peut observer l'émergence de comportements collectifs à partir de règles simples.",

    // Sous-section "dimensions sociales modélisées"
    project2_subLead: "Le simulateur modélise plusieurs dimensions sociales :",
    project2_feature1_title: "Personnalités diverses",
    project2_feature1_desc: "Réceptifs, sceptiques, bavards, introvertis — chaque agent réagit différemment à l'information selon son profil.",
    project2_feature2_title: "Bulles sociales",
    project2_feature2_desc: "La population est divisée en groupes : la transmission est facilitée à l'intérieur d'un groupe et freinée entre groupes.",
    project2_feature3_title: "Déformation progressive",
    project2_feature3_desc: "L'information se transforme en circulant, gagnant en viralité mais perdant en crédibilité.",
    project2_feature4_title: "Événements aléatoires",
    project2_feature4_desc: "Médias, censure, fact-checks, scandales : autant d'événements qui modifient la dynamique en cours de simulation.",

    // Tableau des expériences
    project2_experimentsTitle: "Expériences disponibles",
    project2_experimentsColName: "Expérience",
    project2_experimentsColQuestion: "Question explorée",
    project2_exp1_name: "Viralité explosive",
    project2_exp1_desc: "Quel seuil de viralité déclenche une propagation massive ?",
    project2_exp2_name: "Société sceptique",
    project2_exp2_desc: "Les sceptiques peuvent-ils bloquer les fake news ?",
    project2_exp3_name: "Bulles sociales",
    project2_exp3_desc: "Les groupes isolés ralentissent-ils la diffusion ?",
    project2_exp4_name: "Influenceurs",
    project2_exp4_desc: "Quel impact a un super-diffuseur sur la population ?",
    project2_exp5_name: "Vérité vs Fake",
    project2_exp5_desc: "Une info vraie se propage-t-elle différemment d'une fake news ?",

    // ---------------------------------------------------------------------
    // Projet 3 — Script Symfony (contenu enrichi via Project3Content.js)
    // ---------------------------------------------------------------------
    project3_title: "Script de création de projet Symfony",
    project3_description: "Template Docker réutilisable pour créer des projets Symfony avec PostgreSQL en quelques minutes.",

    // Paragraphe d'intro
    project3_fullDescription: "Template Docker réutilisable conçu pour créer des projets Symfony avec PostgreSQL en quelques minutes.",

    // Sous-section "deux architectures"
    project3_subLead: "Le projet supporte deux architectures :",
    project3_feature1_title: "Symfony + Twig",
    project3_feature1_desc: "Application server-side classique avec rendu Twig.",
    project3_feature2_title: "Symfony API + React/TypeScript",
    project3_feature2_desc: "SPA moderne avec API Platform et frontend React.",

    // Tableau des modules
    project3_modulesTitle: "Modules optionnels disponibles",
    project3_modulesColModule: "Module",
    project3_modulesColDescription: "Description",
    project3_phpunit_desc: "Framework de tests avec un test d'exemple",
    project3_grumphp_desc: "PHPStan, PHP CS Fixer, Twig CS Fixer, YAML Lint, Composer Normalize",
    project3_ci_desc: "GitHub Actions — qualité, tests, build et sécurité",

    // ---------------------------------------------------------------------
    // Projet 4 — openDesk sur Kubernetes (contenu enrichi via Project4Content.jsx)
    // ---------------------------------------------------------------------
    project4_title: "openDesk — suite collaborative souveraine sur Kubernetes",
    project4_description: "Déploiement d'openDesk, alternative européenne et open source à Microsoft 365 et Google Workspace, sur Kubernetes avec Helm.",
    project4_fullDescription: "Pendant mon stage chez <strong>Solita</strong> à Tampere, j'ai déployé <strong>openDesk</strong>, une suite collaborative <strong>souveraine et open source</strong> soutenue par l'État allemand, pour évaluer si elle peut remplacer <strong>Microsoft 365 / Azure</strong> ou <strong>Google Workspace / Gemini</strong> en entreprise. Je l'ai installée en local sur <strong>Kubernetes (k3s)</strong> avec <strong>Helm</strong>, documentée étape par étape, puis j'ai préparé une présentation de démonstration que Solita peut réutiliser auprès de ses clients.",

    project4_stackTitle: "La stack déployée",
    project4_stackColNeed: "Besoin",
    project4_stackColComponent: "Composant openDesk",
    project4_stackColEquivalent: "Équivalent",
    project4_need1: "Identité et connexion unique",
    project4_need2: "Fichiers et partage",
    project4_need3: "Bureautique en ligne",
    project4_need4: "Mail et agenda",
    project4_need5: "Messagerie d'équipe",
    project4_need6: "Visioconférence",
    project4_need7: "Wiki et documentation",
    project4_need8: "Gestion de projet",

    project4_archTitle: "Architecture",
    project4_arch1_title: "Kubernetes léger",
    project4_arch1_desc: "Cluster <strong>k3s</strong> à un nœud sous Ubuntu (WSL 2), avec le stockage <code>local-path</code> intégré.",
    project4_arch2_title: "Déploiement déclaratif",
    project4_arch2_desc: "<strong>Helmfile</strong> et <strong>Helm</strong> installent les applications à partir d'un seul fichier de configuration versionné ; les secrets sont dérivés d'un mot de passe maître jamais stocké dans Git.",
    project4_arch3_title: "Réseau et certificats",
    project4_arch3_desc: "Ingress <strong>haproxy</strong>, <strong>cert-manager</strong> avec une autorité de certification auto-signée, domaine fictif <code>opendesk.test</code> résolu par <code>/etc/hosts</code> et par une zone <strong>CoreDNS</strong> pour les conteneurs.",
    project4_arch4_title: "Déploiement par lots",
    project4_arch4_desc: "Les applications sont activées une par une, en vérifiant la mémoire réservée du cluster et le bon fonctionnement de chacune avant de passer à la suivante.",


    project4_lessonsTitle: "Difficultés et apprentissages",
    project4_lesson1_title: "Mémoire réservée ≠ mémoire utilisée",
    project4_lesson1_desc: "Kubernetes place les pods selon la mémoire <strong>réservée</strong> : à 96 % de réservation, des applications ne démarraient plus alors que la machine utilisait moins de 10 Go. Solution : passer WSL de 15 à 24 Go et ne plus activer de lot au-delà de ~85 %.",
    project4_lesson2_title: "Dépendances cachées",
    project4_lesson2_desc: "Désactiver l'antivirus ClamAV pour gagner de la mémoire provoquait une erreur 500 dans Nextcloud, qui analyse chaque fichier via ce service. La cause n'apparaissait que dans les journaux de Nextcloud.",
    project4_lesson3_title: "Identités entre applications",
    project4_lesson3_desc: "Dans openDesk, l'identifiant interne d'un utilisateur Nextcloud est un <strong>UUID</strong>, pas son nom de connexion : utiliser le nom renvoyait une erreur 401 sur l'API WebDAV.",
    project4_lesson4_title: "Réseau sous WSL",
    project4_lesson4_desc: "L'adresse IP de WSL change à chaque redémarrage et <code>/etc/hosts</code> était réécrit automatiquement. Il a fallu désactiver cette génération et mettre en place un relais de ports pour ouvrir openDesk à un second PC du réseau local.",

    // Schéma d'architecture (ArchitectureDiagram.jsx)
    arch_title: "Schéma d'architecture d'openDesk",
    arch_futureTag: "Évolution prévue",
    arch_futureTitle: "Assistant IA",
    arch_futureText: "Une IA connectée aux applications d'openDesk (fichiers, mail, agenda…) pour lire et produire des documents, avec les droits de l'utilisateur.",
    arch_browser: "Navigateur de l'utilisateur",
    arch_https: "HTTPS — certificat de confiance",
    arch_machine: "PC Windows · Ubuntu sous WSL 2",
    arch_cluster: "Cluster k3s",
    arch_clusterSub: "Kubernetes · un nœud",
    arch_ingress: "routage des adresses, TLS",
    arch_certs: "certificats auto-signés",
    arch_dns: "domaine *.opendesk.test",
    arch_sovereign: "Souverain · open source · UE",
    arch_identity: "portail · annuaire des utilisateurs · connexion unique",
    arch_sso: "chaque application se connecte via Keycloak (OpenID Connect)",
    arch_appFiles: "Fichiers",
    arch_appFilesSub: "+ Collabora Online pour les documents",
    arch_appMail: "Mail et agenda",
    arch_appMailSub: "+ Dovecot, Postfix",
    arch_appChat: "Chat",
    arch_appChatSub: "+ Synapse (Matrix), appels",
    arch_appVideo: "Visio",
    arch_appVideoSub: "réunions avec lien partageable",
    arch_appWiki: "Wiki",
    arch_appWikiSub: "base de connaissances",
    arch_appProjects: "Projets",
    arch_appProjectsSub: "non installé en local : mémoire insuffisante",
    arch_storage: "Volumes persistants · stockage local-path (disque du nœud)",
    arch_deployTitle: "Déploiement",
    arch_deploy1: "<strong>Git</strong> : configuration versionnée",
    arch_deploy2: "<strong>Helmfile + Helm</strong> installent chaque application",
    arch_deploy3: "Secrets dérivés d'un <strong>mot de passe maître</strong>, jamais dans Git",
    arch_deploy4: "Applications activées <strong>par lots</strong>, sous ~85 % de mémoire réservée",
    arch_nextTitle: "Prochaine étape : le cloud",
    arch_next1: "Machine virtuelle cloud dans l'UE",
    arch_next2: "Certificats Let's Encrypt",
    arch_next3: "Stockage Longhorn → OpenProject",
    arch_next4: "Pare-feu et sauvegardes",
    arch_next5: "Connexion d'un assistant IA aux applications",
    arch_caption: "Environnement d'entraînement local",

    // Évaluation (tirée des guides d'installation et du carnet)
    project4_evalTitle: "Peut-elle remplacer Microsoft 365 ?",
    project4_evalStrengths: "Points forts",
    project4_pro1_title: "Une seule suite pour tous les besoins",
    project4_pro1_desc: "Les 8 usages courants de Microsoft 365 ou Google Workspace sont couverts, avec <strong>une seule connexion</strong> pour toutes les applications.",
    project4_pro2_title: "Souveraineté des données",
    project4_pro2_desc: "Logiciels <strong>open source</strong>, hébergés sur un serveur choisi par l'entreprise, par exemple dans l'UE : les données ne dépendent pas d'un fournisseur extra-européen.",
    project4_pro3_title: "Travail en équipe",
    project4_pro3_desc: "Coédition des documents dans Collabora, réunions de l'agenda reliées à un salon de discussion Element, et visios Jitsi ouvertes à des invités sans compte.",
    project4_evalLimits: "Limites constatées",
    project4_con1_title: "Ressources et exploitation",
    project4_con1_desc: "Il faut un serveur conséquent (au minimum 12 cœurs et 32 Go de RAM selon la documentation officielle) et des compétences <strong>Kubernetes</strong> pour l'installer, le mettre à jour et le sauvegarder, là où un abonnement SaaS s'en charge.",
    project4_con2_title: "Migration depuis Google ou Microsoft",
    project4_con2_desc: "Un agenda externe peut être affiché par abonnement iCal, mais il est en lecture seule et, par défaut, rafraîchi une fois par jour seulement (réglable).",
    project4_con3_title: "Mail vers l'extérieur",
    project4_con3_desc: "Il demande un vrai nom de domaine, les enregistrements DNS adaptés (MX, SPF, DKIM, DMARC) et un port d'envoi ouvert chez l'hébergeur.",

    project4_evalVerdict: "<strong>Mon avis :</strong> openDesk peut répondre au besoin d'une entreprise qui veut remplacer Microsoft 365, avec des applications faciles à prendre en main et intuitives pour le chat, la visio, l'agenda ou les fichiers. Des applications mobiles existent aussi (Nextcloud, Element), ce qui est un vrai avantage ; je les testerai une fois la suite en ligne. Reste à confirmer, en utilisation réelle et sur la durée, qu'aucune limite bloquante n'apparaît.",
    project4_resultTitle: "Résultat",
    project4_resultText: "<strong>7 applications sur 8</strong> fonctionnent en local (connexion unique, fichiers, bureautique, mail et agenda, chat, wiki, visio), testées avec plusieurs comptes et depuis un second PC du réseau local. La 8e, <strong>OpenProject</strong>, n'a pas pu être ajoutée : la mémoire disponible sur mon PC ne suffisait plus pour la faire tourner avec les 7 autres, et elle demande aussi un stockage compatible. Elle sera installée lors du déploiement sur une machine virtuelle cloud européenne. Chaque étape et les problèmes rencontrés sont documentés dans des guides d'installation et un carnet de bord, pour pouvoir reproduire l'installation de zéro.",

    // Labels divers
    technologiesLabel: "Technologies",
    roleLabel: "Mon rôle",
    visitSite: "Visiter le site",
  },

  en: {
    // Section titles
    projectsPageKicker: "Road journal — Chapter 03",
    projectsPageTitle: "My Projects",
    projectKicker: "Project",
    projectNotFound: "Project not found",
    projectLink: "View project →",

    // Project detail page
    backToProjects: "← Back to projects",
    previousProject: "← Previous",
    nextProject: "Next →",
    viewCode: "View code",
    viewLive: "View live",
    technologiesUsed: "Technologies used",
    projectGallery: "Gallery",

    // ---------------------------------------------------------------------
    // Project 1 — Portfolio (plain text)
    // ---------------------------------------------------------------------
    project1_title: "My Portfolio",
    project1_description: "A personal portfolio exploring the themes of travel and road trips.",
    project1_fullDescription: "A personal portfolio exploring the themes of travel and road trips. Visitors scroll through a landscape that unfolds as they navigate the page, discovering the various 'stops' along the way: who I am, my projects, and how to contact me.",

    // ---------------------------------------------------------------------
    // Project 2 — InfoSpread Lab (rich content via Project2Content.js)
    // ---------------------------------------------------------------------
    project2_title: "InfoSpread Lab",
    project2_description: "Interactive simulator modeling how information spreads through a population.",

    // Intro paragraph (rendered with drop cap)
    project2_fullDescription: "InfoSpread Lab is a scientific simulator that visualizes in real time how information — true or false — spreads through a population. Built in vanilla JavaScript and rendered via the Canvas API, it offers an interactive experience where collective behaviors emerge from simple rules.",

    // "Social dimensions modeled" sub-section
    project2_subLead: "The simulator models several social dimensions:",
    project2_feature1_title: "Diverse personalities",
    project2_feature1_desc: "Receptive, skeptical, talkative, introverted — each agent reacts differently to information based on its profile.",
    project2_feature2_title: "Social bubbles",
    project2_feature2_desc: "The population is split into groups: transmission is boosted within a group and slowed between groups.",
    project2_feature3_title: "Progressive distortion",
    project2_feature3_desc: "Information transforms as it circulates, gaining virality but losing credibility.",
    project2_feature4_title: "Random events",
    project2_feature4_desc: "Media, censorship, fact-checks, scandals: events that alter the dynamics mid-simulation.",

    // experiments table
    project2_experimentsTitle: "Built-in experiments",
    project2_experimentsColName: "Experiment",
    project2_experimentsColQuestion: "Research question",
    project2_exp1_name: "Explosive virality",
    project2_exp1_desc: "What virality threshold triggers massive propagation?",
    project2_exp2_name: "Skeptical society",
    project2_exp2_desc: "Can skeptics block fake news?",
    project2_exp3_name: "Social bubbles",
    project2_exp3_desc: "Do isolated groups slow down diffusion?",
    project2_exp4_name: "Influencers",
    project2_exp4_desc: "How does a super-spreader impact the population?",
    project2_exp5_name: "Truth vs Fake",
    project2_exp5_desc: "Does truthful information spread differently than fake news?",

    // ---------------------------------------------------------------------
    // Project 3 — Symfony script (rich content via Project3Content.js)
    // ---------------------------------------------------------------------
    project3_title: "Symfony project creation script",
    project3_description: "Reusable Docker template to spin up Symfony projects with PostgreSQL in minutes.",

    // Intro paragraph (rendered with drop cap)
    project3_fullDescription: "Reusable Docker template designed to spin up Symfony projects with PostgreSQL in just a few minutes.",

    // "Two architectures" sub-section
    project3_subLead: "The project supports two architectures:",
    project3_feature1_title: "Symfony + Twig",
    project3_feature1_desc: "Classic server-side application with Twig rendering.",
    project3_feature2_title: "Symfony API + React/TypeScript",
    project3_feature2_desc: "Modern SPA with API Platform and React frontend.",

    // Modules table
    project3_modulesTitle: "Available optional modules",
    project3_modulesColModule: "Module",
    project3_modulesColDescription: "Description",
    project3_phpunit_desc: "Testing framework with a sample test",
    project3_grumphp_desc: "PHPStan, PHP CS Fixer, Twig CS Fixer, YAML Lint, Composer Normalize",
    project3_ci_desc: "GitHub Actions — quality, tests, build and security",

    // ---------------------------------------------------------------------
    // Project 4 — openDesk on Kubernetes (rich content via Project4Content.jsx)
    // ---------------------------------------------------------------------
    project4_title: "openDesk — sovereign workplace suite on Kubernetes",
    project4_description: "Deployed openDesk, a European open-source alternative to Microsoft 365 and Google Workspace, on Kubernetes with Helm.",
    project4_fullDescription: "During my internship at <strong>Solita</strong> in Tampere, I deployed <strong>openDesk</strong>, an <strong>EU sovereign, open-source</strong> workplace suite backed by the German government, to assess whether it can replace <strong>Microsoft 365 / Azure</strong> or <strong>Google Workspace / Gemini</strong> in a company. I installed it locally on <strong>Kubernetes (k3s)</strong> with <strong>Helm</strong>, documented every step, and built a demo presentation that Solita can reuse with its clients.",

    project4_stackTitle: "The deployed stack",
    project4_stackColNeed: "Need",
    project4_stackColComponent: "openDesk component",
    project4_stackColEquivalent: "Equivalent",
    project4_need1: "Identity and single sign-on",
    project4_need2: "Files and sharing",
    project4_need3: "Online office suite",
    project4_need4: "Email and calendar",
    project4_need5: "Team chat",
    project4_need6: "Video conferencing",
    project4_need7: "Wiki and documentation",
    project4_need8: "Project management",

    project4_archTitle: "Architecture",
    project4_arch1_title: "Lightweight Kubernetes",
    project4_arch1_desc: "Single-node <strong>k3s</strong> cluster on Ubuntu (WSL 2), with the built-in <code>local-path</code> storage.",
    project4_arch2_title: "Declarative deployment",
    project4_arch2_desc: "<strong>Helmfile</strong> and <strong>Helm</strong> install the applications from a single versioned configuration file; secrets are derived from a master password that never goes into Git.",
    project4_arch3_title: "Networking and certificates",
    project4_arch3_desc: "<strong>haproxy</strong> ingress, <strong>cert-manager</strong> with a self-signed certificate authority, and a fictitious <code>opendesk.test</code> domain resolved by <code>/etc/hosts</code> and by a <strong>CoreDNS</strong> zone for the containers.",
    project4_arch4_title: "Deployment in batches",
    project4_arch4_desc: "Applications are enabled one at a time, checking the cluster's reserved memory and testing each one before moving on to the next.",


    project4_lessonsTitle: "Challenges and lessons learned",
    project4_lesson1_title: "Reserved memory ≠ used memory",
    project4_lesson1_desc: "Kubernetes schedules pods based on <strong>reserved</strong> memory: at 96% reserved, applications could no longer start while the machine was using less than 10 GB. Fix: raise WSL from 15 to 24 GB and never enable a new batch above ~85%.",
    project4_lesson2_title: "Hidden dependencies",
    project4_lesson2_desc: "Disabling the ClamAV antivirus to save memory caused a 500 error in Nextcloud, which scans every file through that service. The cause only showed up in Nextcloud's logs.",
    project4_lesson3_title: "Identities across applications",
    project4_lesson3_desc: "In openDesk, a Nextcloud user's internal ID is a <strong>UUID</strong>, not their login name: using the login name returned a 401 error on the WebDAV API.",
    project4_lesson4_title: "Networking under WSL",
    project4_lesson4_desc: "The WSL IP address changes on every restart and <code>/etc/hosts</code> was rewritten automatically. I had to disable that generation and set up port forwarding to open openDesk to a second PC on the local network.",

    // Architecture diagram (ArchitectureDiagram.jsx)
    arch_title: "openDesk architecture diagram",
    arch_futureTag: "Planned",
    arch_futureTitle: "AI assistant",
    arch_futureText: "An AI connected to the openDesk applications (files, email, calendar…) to read and produce documents, with the user's own permissions.",
    arch_browser: "User's browser",
    arch_https: "HTTPS — trusted certificate",
    arch_machine: "Windows PC · Ubuntu on WSL 2",
    arch_cluster: "k3s cluster",
    arch_clusterSub: "Kubernetes · single node",
    arch_ingress: "address routing, TLS",
    arch_certs: "self-signed certificates",
    arch_dns: "*.opendesk.test domain",
    arch_sovereign: "Sovereign · open source · EU",
    arch_identity: "portal · user directory · single sign-on",
    arch_sso: "every application signs in through Keycloak (OpenID Connect)",
    arch_appFiles: "Files",
    arch_appFilesSub: "+ Collabora Online for documents",
    arch_appMail: "Email & calendar",
    arch_appMailSub: "+ Dovecot, Postfix",
    arch_appChat: "Chat",
    arch_appChatSub: "+ Synapse (Matrix), calls",
    arch_appVideo: "Video",
    arch_appVideoSub: "meetings with a shareable link",
    arch_appWiki: "Wiki",
    arch_appWikiSub: "knowledge base",
    arch_appProjects: "Projects",
    arch_appProjectsSub: "not installed locally: not enough memory",
    arch_storage: "Persistent volumes · local-path storage (node disk)",
    arch_deployTitle: "Deployment",
    arch_deploy1: "<strong>Git</strong>: versioned configuration",
    arch_deploy2: "<strong>Helmfile + Helm</strong> install every application",
    arch_deploy3: "Secrets derived from a <strong>master password</strong>, never in Git",
    arch_deploy4: "Apps enabled <strong>in batches</strong>, below ~85% reserved memory",
    arch_nextTitle: "Next step: the cloud",
    arch_next1: "EU cloud virtual machine",
    arch_next2: "Let's Encrypt certificates",
    arch_next3: "Longhorn storage → OpenProject",
    arch_next4: "Firewall and backups",
    arch_next5: "Connect an AI assistant to the applications",
    arch_caption: "Local training environment",

    // Assessment (from the installation guides and logbook)
    project4_evalTitle: "Can it replace Microsoft 365?",
    project4_evalStrengths: "Strengths",
    project4_pro1_title: "One suite for every need",
    project4_pro1_desc: "The 8 everyday uses of Microsoft 365 or Google Workspace are covered, with <strong>a single sign-on</strong> for all applications.",
    project4_pro2_title: "Data sovereignty",
    project4_pro2_desc: "<strong>Open-source</strong> software hosted on a server chosen by the company, for example in the EU: data does not depend on a non-European provider.",
    project4_pro3_title: "Teamwork",
    project4_pro3_desc: "Document co-editing in Collabora, calendar meetings linked to an Element chat room, and Jitsi video calls open to guests without an account.",
    project4_evalLimits: "Limitations observed",
    project4_con1_title: "Resources and operations",
    project4_con1_desc: "It needs a substantial server (at least 12 cores and 32 GB of RAM according to the official documentation) and <strong>Kubernetes</strong> skills to install, update and back it up, whereas a SaaS subscription handles that for you.",
    project4_con2_title: "Migrating from Google or Microsoft",
    project4_con2_desc: "An external calendar can be shown through an iCal subscription, but it is read-only and, by default, refreshed only once a day (configurable).",
    project4_con3_title: "Email to the outside world",
    project4_con3_desc: "It requires a real domain name, the right DNS records (MX, SPF, DKIM, DMARC) and an outgoing mail port open at the hosting provider.",

    project4_evalVerdict: "<strong>My take:</strong> openDesk can meet the needs of a company that wants to replace Microsoft 365, with easy-to-use, intuitive applications for chat, video calls, calendar and files. Mobile apps are also available (Nextcloud, Element), which is a real advantage; I will test them once the suite is online. What remains is to confirm, through real day-to-day use, that no blocking issue shows up.",
    project4_resultTitle: "Outcome",
    project4_resultText: "<strong>7 out of 8 applications</strong> run locally (single sign-on, files, office suite, email and calendar, chat, wiki, video), tested with several accounts and from a second PC on the local network. The 8th, <strong>OpenProject</strong>, could not be added: my PC did not have enough memory left to run it alongside the other 7, and it also requires compatible storage. It will be installed during the deployment on a European cloud virtual machine. Every step and the issues encountered are documented in installation guides and a logbook, so the setup can be rebuilt from scratch.",

    // Misc labels
    technologiesLabel: "Technologies",
    roleLabel: "My role",
    visitSite: "Visit website",
  }
};