import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url))
const reactPackageRoot = fileURLToPath(new URL('./node_modules', import.meta.url))

export default defineConfig({
  root: repositoryRoot,
  base: '/Learning-React/',
  plugins: [react()],
  resolve: {
    alias: {
      'react-dom': resolve(reactPackageRoot, 'react-dom'),
      react: resolve(reactPackageRoot, 'react')
    }
  },
  cacheDir: resolve(reactPackageRoot, '.vite'),
  build: {
    outDir: resolve(repositoryRoot, 'react/dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(repositoryRoot, 'index.html'),
        personalDashboard: resolve(repositoryRoot, '01-personal-dashboard/index.html'),
        hangman: resolve(repositoryRoot, '02-hangman/index.html')
      }
    }
  }
})
