import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: '/' funciona si el repo se llama <usuario>.github.io
// Si usás un repo normal (ej. "portfolio"), cambiá a base: '/PortafolioProfesional/portfolio/'
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/PortafolioProfesional/',
})
