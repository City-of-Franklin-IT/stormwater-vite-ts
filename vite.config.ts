import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  base: '/stormwater',
  css: {
    postcss: {
      plugins: [
        autoprefixer,
      ],
    },
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@helpers': path.resolve(import.meta.dirname, './src/helpers'),
      '@pages': path.resolve(import.meta.dirname, './src/pages'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@assets': path.resolve(import.meta.dirname, './src/assets'),
      '@test': path.resolve(import.meta.dirname, './src/test')
    },
  },
  optimizeDeps: {
    rolldownOptions: {
      transform: {
        // Node.js global to browser globalThis
        define: {
          global: 'globalThis'
        }
      }
    }
  },
  server: {
    host: true,
    allowedHosts: ['istest.franklintn.gov', 'dev.franklintn.gov', 'cofasv38.franklin-gov.com']
  }
})