import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  resolve: {
    alias: {
      'lz-string': fileURLToPath(new URL('./node_modules/lz-string/libs/lz-string.js', import.meta.url)),
      '@slidev/types': fileURLToPath(new URL('./node_modules/@slidev/types/dist/index.mjs', import.meta.url)),
    },
  },
})
