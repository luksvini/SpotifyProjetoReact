import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build:{
    target: "esnext",
  },
  server: {
    // Em desenvolvimento, repassa /api para o back-end local (npm start em back-end/)
    proxy: { "/api": "http://localhost:3000" },
  },
})
