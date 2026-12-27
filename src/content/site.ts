export const profile = {
  firstName: 'Priyanshu',
  lastName: 'Chaudhary',
  role: 'Full-Stack Engineering \u00B7 Generative AI',
  availability: 'Open to internship opportunities',
  githubUrl: 'https://github.com/priyanshu911chaudhary-prog',
  university: 'Bennett University',
  degree: 'B.Tech \u2014 Computer Science & Engineering',
  universityLocation: 'Greater Noida, India',
  expectedGraduation: 2028,
  email: null as string | null,
} as const

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'lab', label: 'Lab' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export type FeaturedProject = {
  id: 'archon' | 'prism' | 'fit-pro'
  name: string
  category: string
  description: string
  technologies: readonly string[]
  repositoryUrl: string
  liveUrl: string | null
  artwork: 'integration' | 'automation' | 'dashboard'
  image: { src: string; alt: string } | null
}

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: 'archon',
    name: 'Archon',
    category: 'Developer tooling / Static analysis',
    description: 'Explore JavaScript and TypeScript codebases through interactive dependency graphs and analyze potential downstream impact before making changes.',
    technologies: ['Next.js', 'Fastify', 'PostgreSQL', 'ts-morph', 'Gemini'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/Archon-Code-Intelligence-Engine',
    liveUrl: null,
    artwork: 'integration',
    image: null,
  },
  {
    id: 'prism',
    name: 'PRism',
    category: 'Developer tooling / Generative AI',
    description: 'Evidence-based GitHub pull request reviews with private pre-review, finding follow-up across revisions, and durable background jobs.',
    technologies: ['Next.js', 'PostgreSQL', 'RabbitMQ', 'Gemini', 'LangGraph'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/PRism-Code-Review-Platform',
    liveUrl: null,
    artwork: 'automation',
    image: null,
  },
  {
    id: 'fit-pro',
    name: 'fit-PRO',
    category: 'Full-stack application / Generative AI',
    description: 'Track workouts, nutrition and hydration, review weekly progress, and receive AI coaching grounded in personal activity logs.',
    technologies: ['Next.js', 'MongoDB', 'Redis', 'Gemini', 'LangGraph'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/Fit-PRO-AI-Powered-Fitness-Personal-Analytics-Platform',
    liveUrl: 'https://fit-pro.live/',
    artwork: 'dashboard',
    image: null,
  },
]

export const capabilities = [
  { name: 'Full-Stack Engineering', description: 'End-to-end web applications.' },
  { name: 'Backend & Infrastructure', description: 'Reliable systems and developer tools.' },
  { name: 'Generative AI', description: 'Practical AI-powered product capabilities.' },
  { name: 'Creative Development', description: 'Interactive graphics and motion.' },
] as const

export const creativeProjects = [
  {
    name: 'Fizzi',
    description: 'Immersive 3D product storytelling.',
    url: 'https://fizziii.netlify.app/',
  },
  {
    name: 'Net-Craft Studio',
    description: 'Motion-driven editorial web studio concept.',
    url: 'https://net-craftt.netlify.app/',
  },
] as const

export const achievement = {
  event: 'BU-SIH 2026',
  rank: 5,
  teams: '591+',
} as const
