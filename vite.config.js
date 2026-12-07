import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/KPI-workshop-app/',
  plugins: [react()],
});
