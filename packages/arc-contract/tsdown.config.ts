import { defineConfig } from 'tsdown';

/** Solo tipos: el .js queda vacío; lo que importa es el .d.ts. */
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  platform: 'neutral',
  dts: true,
  outDir: 'dist',
  clean: true,
});
