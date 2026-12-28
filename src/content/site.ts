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
  email: 'priyanshu911chaudhary@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/priyanshu-94678a30b/',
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
  {
    name: 'Full-Stack Engineering',
    description: 'I connect the interface to the data behind it. In Archon, you can trace a code change through an interactive map of dependencies.',
  },
  {
    name: 'Backend & Infrastructure',
    description: 'I move long-running work into background jobs. PRism queues pull request reviews and tracks findings across revisions.',
  },
  {
    name: 'Generative AI',
    description: 'I give models context from the product. In fit-PRO, coaching draws on the workouts, meals and hydration you log.',
  },
  {
    name: 'Creative Development',
    description: 'I use motion to guide attention, from 3D product scenes in Fizzi to editorial page transitions in Net-Craft Studio.',
  },
] as const

export const technologyTracks = [
  ['TypeScript', 'React', 'Next.js', 'JavaScript', 'GSAP', 'Motion', 'Vite'],
  ['Fastify', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ', 'Gemini', 'LangGraph'],
] as const

export const creativeProjects = [
  {
    name: 'Fizzi',
    description: 'Scroll through five soda flavors in a rotating 3D scene.',
    preview: '/lab/fizzi.jpg',
    url: 'https://fizziii.netlify.app/',
  },
  {
    name: 'Net-Craft Studio',
    description: 'A studio concept pairing editorial type with motion.',
    preview: '/lab/net-craft.jpg',
    url: 'https://net-craftt.netlify.app/',
  },
] as const

export const achievement = {
  event: 'BU-SIH 2026',
  rank: 5,
  teams: '591+',
} as const
