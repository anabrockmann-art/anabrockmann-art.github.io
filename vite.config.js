import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  root: 'src',
  base: '/public/',
  publicDir: command === 'serve' ? '../public' : false,
  build: {
    outDir: '../public',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'assets/portfolio.js',
        assetFileNames: 'assets/[name][extname]'
      }
    }
  },
  preview: { open: false }
}))
