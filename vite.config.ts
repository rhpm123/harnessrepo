import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  test: {
    include: ['**/*.test.ts'],
    environment: 'node',
    globals: true,
  },
})
