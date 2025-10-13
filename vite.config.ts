import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import { copyFileSync, mkdirSync } from 'fs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'copy-manifest',
      writeBundle() {
        // Ensure dist directory exists
        mkdirSync('dist', { recursive: true })
        // Copy manifest.json
        copyFileSync('manifest.json', 'dist/manifest.json')
        // Copy background.js
        copyFileSync('background.js', 'dist/background.js')
      }
    }
  ],
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        onboarding: resolve(__dirname, 'onboarding.html'),
        popup: resolve(__dirname, 'popup.html'),
      },
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name].[ext]'
      }
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
})
