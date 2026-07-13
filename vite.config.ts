import { defineConfig } from 'vitest/config'
import minifyPlugin from './vite-plugin-minify.js'

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    copyPublicDir: false,
    sourcemap: false,
    minify: false,
    lib: {
      entry: './src/index.ts',
      name: 'z-kit',
      fileName: 'index',
      formats: ['es']
    },
    rollupOptions: {
      plugins: [minifyPlugin()],
      output: {
        preserveModules: true,
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
        exports: 'named'
      }
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/**',
        'dist/**',
        'docs/**',
      ]
    }
  }
})