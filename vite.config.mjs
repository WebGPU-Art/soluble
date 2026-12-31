import glsl from "vite-plugin-glsl";
import { defineConfig } from "vite";
import { respoCssPlugin } from "./.calcit/modules/respo.calcit/vite-plugin-respo-css.mjs";

export default defineConfig({
  base: process.env.VITE_BASE_URL || "./",
  plugins: [
    respoCssPlugin(),
    glsl({
      // include: /wgsl/i,
    }),
  ],
});
