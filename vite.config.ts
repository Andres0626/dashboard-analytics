import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
  css: {
    // shadcn/ui calendar.tsx uses Tailwind v4 custom-property syntax ([--cell-size:--spacing(7)])
    // that Lightning CSS (Vite's default minifier) cannot parse — force PostCSS instead
    transformer: 'postcss',
  },
  build: {
    cssMinify: false,
  },
})
