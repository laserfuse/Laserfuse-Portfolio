import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "projets.html",
        "informations.html",
        "licence.html",
        "markdown-editor.html",
        "gif-studio.html",
        "yomu.html",
        "easy-maintenance.html",
        "additional-recipe.html",
        "simple-caveblock.html",
        "no-player-name.html",
      ],
    },
  },
});
