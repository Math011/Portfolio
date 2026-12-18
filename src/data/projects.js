import Project1Content from '../pages/ProjectDetailPage/projectContents/Project1Content';
import Project2Content from '../pages/ProjectDetailPage/projectContents/Project2Content';
import Project3Content from '../pages/ProjectDetailPage/projectContents/Project3Content';
import Project4Content from '../pages/ProjectDetailPage/projectContents/Project4Content';

const BASE = import.meta.env.BASE_URL;

// Liste des projets — couleurs des ballons depuis la palette du site
export const projects = [
  // Projet mis en avant en premier : c'est le plus proche des postes visés.
  // Son id reste 4 pour garder des URL stables (/project/4).
  {
    id: 4,
    titleKey: 'project4_title',
    descriptionKey: 'project4_description',
    fullDescriptionKey: 'project4_fullDescription',

    image: `${BASE}images/projects/opendesk/opendesk-portal-user.jpg`,

    gallery: [
      `${BASE}images/projects/opendesk/opendesk-portal-user.jpg`,
      `${BASE}images/projects/opendesk/opendesk-pods.jpg`,
      `${BASE}images/projects/opendesk/opendesk-files.jpg`,
      `${BASE}images/projects/opendesk/opendesk-calendar.jpg`,
      `${BASE}images/projects/opendesk/opendesk-chat.jpg`,
    ],

    customContent: Project4Content,

    tags: ['Kubernetes', 'Helm', 'k3s', 'Keycloak'],

    // Code du stage non public : pas de lien GitHub
    githubLink: null,

    liveLink: '#',

    color: '#3E6A7A'
  },

  {
    id: 1,
    titleKey: 'project1_title',
    descriptionKey: 'project1_description',
    fullDescriptionKey: 'project1_fullDescription',

    image: `${BASE}images/projects/portfolio/portfolio-home.jpg`,

    gallery: [
      `${BASE}images/projects/portfolio/portfolio-home.jpg`,
      `${BASE}images/projects/portfolio/portfolio-about.jpg`,
      `${BASE}images/projects/portfolio/portfolio-contact.jpg`,
    ],

    customContent: Project1Content,
    tags: ['React', 'Vite', 'Vitest', 'EmailJS'],

    githubLink: 'https://github.com/Math011/Portfolio',

    liveLink: '#',

    color: '#D9732D'
  },

  {
    id: 2,
    titleKey: 'project2_title',
    descriptionKey: 'project2_description',
    fullDescriptionKey: 'project2_fullDescription',

    image: `${BASE}images/projects/news/news-home.jpg`,

    gallery: [
      `${BASE}images/projects/news/news-home.jpg`,
      `${BASE}images/projects/news/news-in-game.jpg`,
      `${BASE}images/projects/news/news-resultats.jpg`,
    ],

    customContent: Project2Content,

    tags: ['JavaScript', 'Canvas'],

    githubLink: 'https://github.com/Math011/news',

    liveLink: '#',

    color: '#5A7046'
  },

  {
    id: 3,
    titleKey: 'project3_title',
    descriptionKey: 'project3_description',
    fullDescriptionKey: 'project3_fullDescription',

    image: `${BASE}images/projects/docker-symfony-template/docker-symfony-react.jpg`,

    gallery: [
      `${BASE}images/projects/docker-symfony-template/docker-symfony-react.jpg`,
      `${BASE}images/projects/docker-symfony-template/docker-symfony.jpg`,
    ],

    customContent: Project3Content,

    tags: ['Shell', 'Docker', 'Symfony', 'PostgreSQL'],

    githubLink: 'https://github.com/Math011/docker-symfony-template',

    liveLink: '#',

    color: '#8B5A2B'
  },
];

// Export default pour compatibilité
export default projects;