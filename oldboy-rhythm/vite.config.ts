import { defineConfig } from 'vite'

// Relative base so dist/ can sit at an itch.io HTML5 zip root.
export default defineConfig({
  base: './',
  server: {
    host: true,
    port: 5173,
  },
})
