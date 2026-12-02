// vitest.config.ts
import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
    resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
      '@components': path.resolve(import.meta.dirname, './src/components'),
      '@config': path.resolve(import.meta.dirname, './src/config'),
      '@helpers': path.resolve(import.meta.dirname, './src/helpers'),
      '@pages': path.resolve(import.meta.dirname, './src/pages'),
      '@utils': path.resolve(import.meta.dirname, './src/utils'),
      '@assets': path.resolve(import.meta.dirname, './src/assets'),
      '@test': path.resolve(import.meta.dirname, './src/test')
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    include: ['**/*.{test,spec}.{js,ts,jsx,tsx}', '**/test.{js,ts,jsx,tsx}'],
  },
})