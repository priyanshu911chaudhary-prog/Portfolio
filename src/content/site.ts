export const profile = {
  firstName: 'Priyanshu',
  availability: 'Open to internship opportunities',
  githubUrl: 'https://github.com/priyanshu911chaudhary-prog',
  university: 'Bennett University',
  degree: 'B.Tech \u2014 Computer Science & Engineering',
  universityLocation: 'Greater Noida, India',
  expectedGraduation: 2028,
  email: 'priyanshu911chaudhary@gmail.com',
  linkedInUrl: 'https://www.linkedin.com/in/priyanshu-94678a30b/',
} as const

export const builds = [
  'full-stack web apps',
  'AI code reviewers',
  'interactive code maps',
  '3D web experiences',
] as const

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'build', label: 'Build' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'lab', label: 'Lab' },
] as const

export type FeaturedProject = {
  id: 'archon' | 'prism' | 'fit-pro'
  name: string
  category: string
  description: string
  technologies: readonly string[]
  repositoryUrl: string
  liveUrl: string | null
  reel?: string
}

// Vite only emits the reels that have actually been supplied.
const reels = import.meta.glob<string>('../assets/reels/*.mp4', {
  eager: true, query: '?url', import: 'default',
})

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: 'prism',
    name: 'PRism',
    category: 'AI pull request review',
    description: 'Review a GitHub pull request privately or publish feedback directly on GitHub. Compare findings across pushes to see what changed.',
    technologies: ['Next.js', 'PostgreSQL', 'RabbitMQ', 'Pinecone', 'Gemini', 'LangGraph'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/PRism-Code-Review-Platform',
    liveUrl: null,
    reel: reels['../assets/reels/prism.mp4'],
  },
  {
    id: 'archon',
    name: 'Archon',
    category: 'Codebase analysis',
    description: 'Explore a JavaScript or TypeScript repository as an interactive map. Follow imports and function calls to see which files a change could affect.',
    technologies: ['Next.js', 'Fastify', 'ts-morph', 'PostgreSQL', 'Redis', 'BullMQ'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/Archon-Code-Intelligence-Engine',
    liveUrl: null,
    reel: reels['../assets/reels/archon.mp4'],
  },
  {
    id: 'fit-pro',
    name: 'fit-PRO',
    category: 'Fitness journal & AI coaching',
    description: 'Log workouts, meals, and hydration, then compare your week with your goals. Ask an AI coach questions about your own training history.',
    technologies: ['Next.js', 'MongoDB', 'Redis', 'BullMQ', 'LangGraph', 'Gemini'],
    repositoryUrl: 'https://github.com/priyanshu911chaudhary-prog/Fit-PRO-AI-Powered-Fitness-Personal-Analytics-Platform',
    liveUrl: 'https://fit-pro.live/',
    reel: reels['../assets/reels/fit-pro.mp4'],
  },
]

export const capabilities = [
  {
    id: 'fullstack',
    name: 'Full-stack development',
    description: 'I build responsive web apps from the database to the browser. I design data models, write APIs, and turn complex records into dashboards people can explore.',
    technologies: ['Next.js', 'React', 'TypeScript', 'MongoDB', 'PostgreSQL'],
  },
  {
    id: 'backend',
    name: 'Backend and infrastructure',
    description: 'I design APIs and run slow tasks in background workers. I use queues to coordinate jobs and Redis to cache data.',
    technologies: ['Fastify', 'PostgreSQL', 'Redis', 'BullMQ', 'RabbitMQ'],
  },
  {
    id: 'ai',
    name: 'Applied AI',
    description: 'I build AI tools that search documents, read code, and call APIs. I connect each answer to the source material so people can check it.',
    technologies: ['Gemini', 'LangGraph', 'Pinecone', 'MongoDB'],
  },
  {
    id: 'frontend',
    name: 'Creative development',
    description: 'I build interactive 3D scenes and scroll-driven interfaces. I use motion to show how elements relate and give people control through scrolling and dragging.',
    technologies: ['React', 'TypeScript', 'GSAP', 'Motion', 'Vite'],
  },
] as const

export const creativeProjects = [
  {
    name: 'Fizzi',
    medium: '3D interaction',
    description: 'Scroll to spin a soda can and explore five flavors.',
    preview: '/lab/fizzi.jpg',
    url: 'https://fizziii.netlify.app/',
  },
  {
    name: 'Net-Craft Studio',
    medium: 'Kinetic typography',
    description: 'A studio site where oversized type sets the pace of the scroll.',
    preview: '/lab/net-craft.jpg',
    url: 'https://net-craftt.netlify.app/',
  },
] as const
