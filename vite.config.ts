import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// El sitio se publica en joanzuiga.github.io/PortafolioProfesional,
// así que la base tiene que coincidir con el nombre del repo.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/PortafolioProfesional/',
})
