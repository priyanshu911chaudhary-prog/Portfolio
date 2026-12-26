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

export const featuredProjects = [
  { name: 'Archon', description: 'Code intelligence and dependency analysis.' },
  { name: 'PRism', description: 'Revision-aware AI code review.' },
  { name: 'fit-PRO', description: 'Fitness journaling and AI coaching.' },
] as const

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
