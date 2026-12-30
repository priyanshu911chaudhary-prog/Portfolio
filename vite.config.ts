import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import deployment from './vercel.json' with { type: 'json' }

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  preview: {
    headers: Object.fromEntries(
      deployment.headers.filter(rule => rule.source === '/(.*)')
        .flatMap(rule => rule.headers.map(({ key, value }) => [key, value])),
    ),
  },
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'gsap', test: /node_modules[/\\]gsap[/\\]/ },
            { name: 'motion', test: /node_modules[/\\](motion|framer-motion|motion-dom|motion-utils)[/\\]/ },
          ],
        },
      },
    },
  },
})
