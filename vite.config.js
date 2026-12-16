import { fileURLToPath, URL } from 'node:url'
import del from "rollup-plugin-delete";

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// import { analyzer } from 'vite-bundle-analyzer';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // analyzer(),
  ],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  build: {
    outDir: 'vue-dist',
    emptyOutDir: true,
    rollupOptions: {
      plugins: [
        del({ targets: ['vue-dist/images', 'vue-dist/js', 'vue-dist/lib', 'vue-dist/multiworld', 'vue-dist/css', 'vue-dist/favicon.ico'], hook: 'generateBundle' })
      ]
    }
  },
  test: {
    include: ['tests/js/**/*.test.js']
  },
  publicDir: 'static',
})
