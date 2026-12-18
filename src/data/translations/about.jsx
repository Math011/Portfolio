const BASE = import.meta.env.BASE_URL;

export const aboutTranslations = {
  fr: {
    aboutKicker: "Carnet de route — Chapitre 02",
    aboutTitle: "À propos",
    aboutSub: "Une carte dépliée, des étapes, une trajectoire.",

    bioName: "Mathieu Raudin",
    bioRole: "Développeur Full-Stack",
    bioParagraphs: [
      "Passionné par l’informatique et les nouvelles technologies, j’ai obtenu en 2025 un <strong>Master Manager en architecture et applications logicielles des systèmes d'information</strong> au <strong>CESI</strong>.",
      "J’ai effectué <strong>trois années</strong> de mes études en alternance à la <strong>CPAM du Bas-Rhin</strong>, où j’ai développé avec <strong>Symfony</strong> des applications internes utilisées par plus de <strong>800 employés</strong>, du développement jusqu’au déploiement CI/CD.",
      "Aujourd’hui installé à <strong>Tampere, en Finlande</strong>, je continue de développer des projets avec <strong>Symfony</strong>, <strong>React</strong> et <strong>TypeScript</strong>, avec un intérêt particulier pour les applications <strong>fullstack</strong> et <strong>backend</strong>.",
      "Toujours en quête de nouveaux défis, je souhaite continuer à progresser techniquement et rejoindre une équipe avec laquelle contribuer à des projets ambitieux.",
    ],

    skillsLabel: "Compétences",
    skillsFrontend: "Frontend",
    skillsBackend: "Backend",
    skillsDatabase: "Base de données",
    skillsCloud: "Cloud",
    skillsTesting: "Testing",
    skillsTools: "Outils",

    journeyLabel: "Parcours",
    journeyEducation: "Formation",
    journeyExperience: "Expériences",

    statsLabel: "À retenir",
    statYears: "Années d'expérience",
    statProjects: "Projets",
    statSkills: "Technologies",
    statCoffee: "Café / jour",

    cvDownload: "Voir mon CV",
    cvFile: `${import.meta.env.BASE_URL}cv/cv-mathieu-raudin-fr.pdf`,

    education: [
      {
        years: "Août 2026 - Aujourd'hui",
        title: "Formation d'intégration professionnelle",
        school: "Spring House, Tampere (Finlande)",
        desc: "Apprentissage du finnois.",
      },
      {
        years: "Octobre 2023 - Octobre 2025",
        title: "Master Manager en architecture et applications logicielles des systèmes d'information (Alternance)",
        school: "CESI, Lingolsheim",
        desc: "Stratégie de test, DevSecOps et sécurité applicative. Gestion du portefeuille de projets IT (méthodes Agile).",
      },
      {
        years: "Septembre 2022 - Juin 2023",
        title: "Bachelor Développement Web (Alternance)",
        school: "SupDeWeb3, Strasbourg",
        desc: "Algorithmes, PHP, JavaScript, React, Flutter, Magento, Docker, UX/UI et gestion de projet.",
      },
      {
        years: "Septembre 2020 - Juin 2022",
        title: "BTS SIO option SLAM (Développement logiciel)",
        school: "IRIS, Strasbourg",
        desc: "Développement Python et Java, portfolio web, site e-commerce. Cybersécurité : protection des sites web contre les attaques courantes.",
      },
    ],

    experience: [
      {
        years: "Novembre 2026 - Décembre 2026",
        title: "Développeur Cloud Infrastructure (Stage)",
        company: "Solita, Tampere (Finlande)",
        desc: "Déploiement d'openDesk en local sur Kubernetes avec Helm. Évaluation de la solution comme alternative souveraine européenne à Azure et Gemini. Création d'une présentation de démonstration pour Solita, réutilisable auprès d'autres clients.",
      },
      {
        years: "Septembre 2022 - Octobre 2025",
        title: "Développeur Full-Stack (Alternance)",
        company: "CPAM du Bas-Rhin",
        desc: "Applications Symfony internes utilisées par plus de 800 employés de l'Assurance Maladie. Développeur principal d'un projet interne, avec revues de code par deux développeurs seniors. PHP, JavaScript, PostgreSQL, Docker, Linux, GitLab CI/CD, tests et déploiement, sprints Agile.",
      },
      {
        years: "Janvier 2022 - Février 2022",
        title: "Développeur Web (Stage)",
        company: "Studio Ikadia",
        desc: "Développement full-stack sous WordPress (PHP, HTML, CSS). Mises à jour et corrections de bugs pour les clients.",
      },
      {
        years: "Mai 2021 - Juillet 2021",
        title: "Support informatique (Stage)",
        company: "Acces-Bureautique",
        desc: "Installation, maintenance et supervision des systèmes et réseaux.",
      },
    ],
  },

  en: {
    aboutKicker: "Road journal — Chapter 02",
    aboutTitle: "About",
    aboutSub: "An unfolded map, milestones, a journey.",

    bioName: "Mathieu Raudin",
    bioRole: "Full-Stack Developer",
    bioParagraphs: [
      "Passionate about computer science and new technologies, I earned a <strong>Master's Degree in Software Architecture & Information Systems Management</strong> from <strong>CESI</strong> in 2025.",
      "I spent <strong>three years</strong> of my studies as an apprentice at the <strong>CPAM du Bas-Rhin</strong> (French national health insurance), building internal <strong>Symfony</strong> applications used by <strong>800+ employees</strong>, from development to CI/CD deployment.",
      "Now based in <strong>Tampere, Finland</strong>, I keep building projects with <strong>Symfony</strong>, <strong>React</strong> and <strong>TypeScript</strong>, with a strong interest in <strong>fullstack</strong> and <strong>backend</strong> applications.",
      "Always looking for new challenges, I aim to keep improving my technical skills and join a team where I can contribute to ambitious projects.",
    ],

    skillsLabel: "Skills",
    skillsFrontend: "Frontend",
    skillsBackend: "Backend",
    skillsDatabase: "Database",
    skillsCloud: "Cloud",
    skillsTesting: "Testing",
    skillsTools: "Tools",

    journeyLabel: "Journey",
    journeyEducation: "Education",
    journeyExperience: "Experience",

    statsLabel: "At a glance",
    statYears: "Years of exp.",
    statProjects: "Projects",
    statSkills: "Technologies",
    statCoffee: "Coffee / day",

    cvDownload: "View my CV",
    cvFile: `${import.meta.env.BASE_URL}cv/cv-mathieu-raudin-en.pdf`,

    education: [
      {
        years: "August 2026 - Present",
        title: "Tampere Employment Integration Training",
        school: "Spring House, Tampere (Finland)",
        desc: "Finnish language training.",
      },
      {
        years: "October 2023 - October 2025",
        title: "Master's Degree – Software Architecture & Information Systems Management (Apprenticeship)",
        school: "CESI, Lingolsheim (France)",
        desc: "Testing strategy, DevSecOps and application security. IT project portfolio management (Agile methods).",
      },
      {
        years: "September 2022 - June 2023",
        title: "Bachelor's Degree – Web Development (Apprenticeship)",
        school: "SupDeWeb3, Strasbourg (France)",
        desc: "Algorithms, PHP, JavaScript, React, Flutter, Magento, Docker, UX/UI and project management.",
      },
      {
        years: "September 2020 - June 2022",
        title: "BTS SIO – 2-Year Degree in IT, Software Development",
        school: "IRIS, Strasbourg (France)",
        desc: "Development in Python and Java, web portfolio, e-commerce website. Cybersecurity: protecting websites against common attacks.",
      },
    ],

    experience: [
      {
        years: "November 2026 - December 2026",
        title: "Cloud Infrastructure Developer (Internship)",
        company: "Solita, Tampere (Finland)",
        desc: "Deployed openDesk locally on Kubernetes with Helm. Assessed it as an EU sovereign alternative to Azure and Gemini. Built a demo presentation for Solita, reusable with other clients.",
      },
      {
        years: "September 2022 - October 2025",
        title: "Full-Stack Developer (Apprenticeship)",
        company: "CPAM du Bas-Rhin",
        desc: "Internal Symfony applications used by 800+ employees of the French national health insurance. Main developer on a dedicated internal project, with code reviewed by two senior developers. PHP, JavaScript, PostgreSQL, Docker, Linux, GitLab CI/CD, automated testing and deployment, Agile sprints.",
      },
      {
        years: "January 2022 - February 2022",
        title: "Web Developer (Internship)",
        company: "Studio Ikadia",
        desc: "Full-stack development in a WordPress environment (PHP, HTML, CSS). Updates and bug fixes for existing clients.",
      },
      {
        years: "May 2021 - July 2021",
        title: "IT Support (Internship)",
        company: "Acces-Bureautique",
        desc: "Installed, maintained and monitored computer systems and networks.",
      },
    ],
  },
};