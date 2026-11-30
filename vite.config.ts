/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveBasePath(): string {
  if (process.env.VITE_BASE_PATH) {
    return process.env.VITE_BASE_PATH;
  }
  return process.env.GITHUB_ACTIONS ? '/se-tsis-autobiography/' : '/';
}

export default defineConfig({
  plugins: [react()],
  base: resolveBasePath(),
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    globals: true,
    css: false,
  },
});
