import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/first/", // <-- your GitHub repo name here
  plugins: [react()],
})