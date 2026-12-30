export const phases = [
  'Global visual identity',
  'Navigation & header',
  'Hero',
  'Selected Work',
  'Engineering Expertise',
  'Technology Stack',
  'Creative Lab',
  'About & achievements',
  'Contact & footer',
  'Global polish',
]

export const studies = [
  {
    name: 'Redshift',
    type: 'Inter · IBM Plex Mono',
    spacing: '8 px grid · 5% margins',
    bits: 'Magnet + Animated Content',
    note: 'A Swiss poster built around a kinetic red sculpture. Direct and bold, with less room for long descriptions.',
    try: 'Move over the sculpture, then click to change its form. Select a project below.',
    light: ['#f6f5f0', '#181815', '#5d5d58', '#e13619'],
    dark: ['#151514', '#f8f7f2', '#bdbcb4', '#ff583b'],
  },
  {
    name: 'Fieldnotes',
    type: 'Fraunces · Inter',
    spacing: '12 px rhythm · 7% margins',
    bits: 'Blur Text',
    note: 'A quiet publication with an engraved landscape and a reading-first project index. More personal, less immediate for scanning a stack.',
    try: 'Change the time of day with the landscape control. Expand a project in the index.',
    light: ['#f6f0df', '#183b32', '#52614f', '#994325'],
    dark: ['#122922', '#f1ead4', '#bac8af', '#ffa077'],
  },
  {
    name: 'Circuit',
    type: 'Space Grotesk · IBM Plex Mono',
    spacing: '4 px grid · divided workspace',
    bits: 'Animated Content + Fade Content',
    note: 'A technical workspace where each project’s technology becomes the illustration. Detailed, but denser for casual readers.',
    try: 'Choose a project and inspect its technology nodes with the keyboard or pointer.',
    light: ['#ecf3f4', '#10252b', '#405e64', '#00695b'],
    dark: ['#0b1519', '#edf6f5', '#a1babe', '#65efc8'],
  },
  {
    name: 'Soft Press',
    type: 'Bricolage Grotesque · Inter',
    spacing: '16 px gaps · rounded shapes',
    bits: 'Magnet + Blur Text',
    note: 'An illustrated studio with tactile controls and big, friendly lettering. The playful voice can outweigh the infrastructure work.',
    try: 'Select a shape to explore a discipline, then shuffle the arrangement.',
    light: ['#eee8fd', '#281b44', '#5c5073', '#6330b0'],
    dark: ['#231a34', '#fff6e6', '#d6c9e9', '#c6abff'],
  },
  {
    name: 'Afterimage',
    type: 'Anton · Inter',
    spacing: 'Edge-to-edge imagery · 4% inset',
    bits: 'Fade Content',
    note: 'A cinematic contact sheet with condensed titles and real Creative Lab captures. Strong storytelling, with more dependence on image quality.',
    try: 'Switch frames with the thumbnails or arrows. The project title links to the live site.',
    light: ['#f8f5ef', '#191919', '#555451', '#a32c12'],
    dark: ['#161617', '#faf6f0', '#c4c1be', '#ffcb58'],
  },
]
export type Theme = 'light' | 'dark'
export const params = new URLSearchParams(location.search)
export function studyIndex(key: string, fallback = 0) {
  const index = Number(params.get(key)) - 1
  return studies[index] ? index : fallback
}
