import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  // Removed tsconfigPaths plugin to avoid Windows/WSL CJS import issues; aliases aren’t used elsewhere.
  plugins: [react()],
  build: {
    outDir: 'www',
    emptyOutDir: true
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts'
  }
});
