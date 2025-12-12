import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: "/second/", // <-- your GitHub repo name here
  plugins: [react()],
})