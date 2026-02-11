import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'www',

  publicDir: 'www/public',

  assetsInclude: ['**/*.wasm'],

  server: {
    fs: {
      allow: ['..'] 
    }
  },

  build: {
    outDir: '../dist',
    emptyOutDir: true,
    target: 'esnext',
    rollupOptions: { 
      input : { 
        main: resolve(__dirname, 'www/index.html'),
        login: resolve(__dirname, 'www/login.html'),
        logout: resolve(__dirname, 'www/logout.html'),
        settings: resolve(__dirname, 'www/settings.html'),
        vote_form: resolve(__dirname, 'www/vote_form.html'),
        results: resolve(__dirname, 'www/results.html'),
        register: resolve(__dirname, 'www/register.html'),
        dashboard: resolve(__dirname, 'www/dashboard.html'),
        category: resolve(__dirname, 'www/category.html'),
        category_list: resolve(__dirname, 'www/category_list.html'),
        candidate_lists: resolve(__dirname, 'www/candidate_lists.html'),
        }
     }
  },
});
