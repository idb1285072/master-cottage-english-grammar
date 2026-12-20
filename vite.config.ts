import { resolve } from 'node:path';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [tailwindcss(), svelte()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, 'src'),
      '@components': resolve(import.meta.dirname, 'src/components'),
      '@features': resolve(import.meta.dirname, 'src/features'),
      '@lib': resolve(import.meta.dirname, 'src/lib'),
      '@data': resolve(import.meta.dirname, 'src/data'),
    },
  },
  build: {
    target: 'es2022',
    rollupOptions: {
      output: {
        manualChunks(id: string): string | undefined {
          if (id.includes('node_modules/svelte')) {
            return 'svelte-runtime';
          }
          if (id.includes('node_modules/@lucide/svelte')) {
            return 'icons';
          }
          return undefined;
        },
      },
    },
  },
});
