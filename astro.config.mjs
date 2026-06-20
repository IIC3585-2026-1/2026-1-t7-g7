import { defineConfig } from "astro/config";
import vue from "@astrojs/vue";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";

// Astro = la base estática. Vue y Svelte son las dos "islas" interactivas.
export default defineConfig({
  integrations: [vue(), svelte()],
  vite: {
    plugins: [tailwindcss()],
  },
});
