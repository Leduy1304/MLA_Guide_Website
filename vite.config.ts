import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/MLA_Guide_Website/',
  plugins: [react(), tailwindcss()],
});
