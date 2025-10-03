import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true, // This is the KEY - allows ALL hostnames!
    port: 3030,
    hmr: {
      host: true
    },
    cors: true
  },
  preview: {
    host: true,
    port: 4173
  }
})

