import genderizeApiCover from '../assets/genderize-api-cover.svg'
import profileApiCover from '../assets/profile-api-cover.svg'
import profileApiIIcover from '../assets/profile-api-ii-cover.svg'
import nexusPortfolioImage from '../assets/nexus-portfolio.png'

export const projectCards = [
  {
    id: 'genderize-api',
    number: '01',
    title: 'Genderize API',
    category: 'STAGE 1 · REST API',
    description: 'A Flask REST API that predicts gender from a name through Genderize.io, with confidence checks, input validation, and clear error handling.',
    image: genderizeApiCover,
    link: 'https://genderize-api-production-32f6.up.railway.app',
    repository: 'https://github.com/BakoJoseph/genderize-api',
    technologies: ['Python', 'Flask'],
  },
  {
    id: 'profile-api-main',
    number: '02',
    title: 'Profile API',
    category: 'STAGE 2 · MAIN BRANCH',
    description: 'Generates profiles from a name using external APIs, classifies age groups and gender, and stores the results in MongoDB.',
    image: profileApiCover,
    link: 'https://profile-api-production-da51.up.railway.app',
    repository: 'https://github.com/BakoJoseph/profile-api/tree/main',
    technologies: ['Python', 'Flask', 'MongoDB'],
  },
  {
    id: 'profile-api-ii',
    number: '03',
    title: 'Profile API · Branch II',
    category: 'STAGE 2 · SECOND BRANCH',
    description: 'An expanded profile API with filtering, sorting, pagination, and rule-based natural-language search across demographic data.',
    image: profileApiIIcover,
    link: 'https://insighta-profile-api-production.up.railway.app',
    repository: 'https://github.com/BakoJoseph/profile-api/tree/profile-api-II',
    technologies: ['Python', 'Flask', 'MongoDB'],
  },
  {
    id: 'nexus-portfolio',
    number: '04',
    title: 'Nexus Portfolio',
    category: 'FULL-STACK WEB EXPERIENCE',
    description: 'A bold portfolio experience with a vivid violet identity and animated honeycomb backdrop.',
    image: nexusPortfolioImage,
    link: 'https://codex-nexus-portfolio.vercel.app',
    technologies: ['React', 'Vite', 'Framer Motion'],
  },
]
