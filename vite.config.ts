import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base '/CookMatch/' para GitHub Pages: https://srtarya.github.io/CookMatch/
export default defineConfig({
  plugins: [vue()],
  base: '/CookMatch/',
})
