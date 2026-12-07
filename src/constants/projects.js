import hngInternshipImage from '../assets/hng-internship.jpg'
import nexusPortfolioImage from '../assets/nexus-portfolio.png'

export const projectCards = [
  {
    id: 'genderize-api',
    number: '01',
    title: 'Genderize API',
    category: 'STAGE 1 · REST API',
    description: 'A Flask REST API that predicts gender from a name through Genderize.io, with confidence checks, input validation, and clear error handling.',
    image: hngInternshipImage,
    imageFit: 'contain',
    link: 'https://genderize-api-production-32f6.up.railway.app',
    repository: 'https://github.com/BakoJoseph/genderize-api',
    technologies: ['Python', 'Flask'],
  },
  {
    id: 'profile-api',
    number: '02',
    title: 'Profile API',
    category: 'STAGE 2 · PROFILE MANAGEMENT',
    description: 'A Flask and MongoDB API for demographic profiles, with filtering, sorting, pagination, and rule-based natural-language search.',
    image: hngInternshipImage,
    imageFit: 'contain',
    link: 'https://insighta-profile-api-production.up.railway.app',
    repository: 'https://github.com/BakoJoseph/profile-api/tree/profile-api-II',
    technologies: ['Python', 'Flask', 'MongoDB'],
  },
  {
    id: 'nexus-portfolio',
    number: '03',
    title: 'Nexus Portfolio',
    category: 'FULL-STACK WEB EXPERIENCE',
    description: 'A bold portfolio experience with a vivid violet identity and animated honeycomb backdrop.',
    image: nexusPortfolioImage,
    link: 'https://codex-nexus-portfolio.vercel.app',
    technologies: ['React', 'Vite', 'Framer Motion'],
  },
]
