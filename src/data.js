// Beddel ghir had l-fichier bach tbeddel les informations.
export const profile = {
  name: 'Rachid Outaghzante',
  pitch:
    "J'aide les petites équipes de développement à détecter les bugs avant la mise en ligne grâce à des tests fonctionnels.",
  email: 'rachidoutagh@gmail.com',
  whatsapp: '+212 632170795',
  location: 'Azilal, Maroc',
  linkedin: 'https://www.linkedin.com/in/rachid-outaghzante-220801370',
  github: 'https://github.com/rachidoutagh-ai',
}

export const roles = [
  'Testeur QA',
  'Développeur Web Full Stack',
  'Passionné par la qualité logicielle',
]

export const about = [
  "J'ai découvert ma passion pour la technologie et la programmation, ce qui m'a amené à me spécialiser en Développement Digital à l'OFPPT Azilal. J'y ai acquis de solides bases en développement frontend et backend.",
  "J'aime tester des applications web et mobiles, identifier les bugs et vérifier leur bon fonctionnement. Je préfère travailler sur des projets innovants, avec des équipes et des entreprises qui veulent améliorer la qualité de leurs logiciels.",
]

export const details = [
  { icon: 'fa-graduation-cap', title: 'Éducation', text: 'Développement Digital (Full Stack)', sub: 'OFPPT Azilal' },
  { icon: 'fa-location-dot', title: 'Localisation', text: 'Azilal, Maroc', sub: 'Mobile' },
  { icon: 'fa-bug', title: 'Spécialité', text: 'QA Testing', sub: 'Tests fonctionnels et manuels' },
  { icon: 'fa-language', title: 'Langues', text: 'Arabe, Français, Anglais', sub: 'Portfolio bilingue' },
]

export const services = [
  { icon: 'fa-list-check', title: 'Tests fonctionnels', text: 'Vérification des fonctionnalités de vos applications web et mobiles.' },
  { icon: 'fa-bug', title: 'Rapports de bugs', text: 'Des rapports clairs, avec les étapes pour reproduire et des captures d’écran.' },
  { icon: 'fa-rotate', title: 'Re-test', text: 'Contrôle des corrections avant la mise en ligne.' },
]

// bars : compétences avec un niveau (%). tags : compétences sans niveau.
export const skills = [
  { icon: 'fa-bug', title: 'QA Testing', bars: [], tags: ['Tests fonctionnels', 'Tests manuels', 'Rapports de bugs', 'Re-test'] },
  { icon: 'fa-laptop-code', title: 'Développement Frontend', bars: [['HTML5 / CSS3', 90], ['JavaScript (ES6+)', 80], ['Bootstrap 5', 85]], tags: ['React'] },
  { icon: 'fa-code', title: 'Langages de Programmation', bars: [['Python', 80], ['Java', 75]], tags: ['PHP', 'SQL'] },
  { icon: 'fa-toolbox', title: 'Outils & Méthodes', bars: [['Git / GitHub', 85], ['VS Code / Dev Tools', 90], ['OOP Concepts', 75], ['Problem Solving', 80]], tags: ['Digital Design'] },
]

export const featured = {
  title: "Gestion du Système d'Information",
  text: "Une application web complète conçue pour administrer efficacement les flux de travail, l'allocation des ressources et les métriques de données, avec une interface soignée et une expérience utilisateur fluide.",
  tags: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
  demo: 'https://rachidoutagh-ai.github.io/Systeme_Information/',
  code: 'https://github.com/rachidoutagh-ai/Systeme_Information',
}

export const projects = [
  {
    icon: 'fa-terminal',
    type: 'Développement Python',
    title: 'Gestion des Rendez-vous',
    text: 'Un programme écrit en Python pour gérer des rendez-vous.',
    tags: ['Python'],
    code: 'https://github.com/rachidoutagh-ai/gestion_Rendez-vous',
  },
]
