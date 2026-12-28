import { defineConfig } from 'vite';

// library build: one ES module with createCalendar, no page code
export default defineConfig({
  publicDir: false,
  build: {
    lib: { entry: 'src/calendar.js', formats: ['es'], fileName: () => 'soft-calendar.js' },
    outDir: 'dist-lib',
    emptyOutDir: true,
  },
});
