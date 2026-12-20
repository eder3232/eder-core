import { defineConfig } from "tsdown"

/** marca.json va dentro del .js (sin pedir JSON al que importa) y además suelto en dist/, para lo que no es JS */
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  platform: "neutral",
  dts: true,
  outDir: "dist",
  clean: true,
})
