import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "projets/index.html",
        "informations/index.html",
        "licence/index.html",
        "projets/markdown-editor/index.html",
        "projets/gif-studio/index.html",
        "projets/yomu/index.html",
        "projets/easy-maintenance/index.html",
        "projets/additional-recipe/index.html",
        "projets/simple-caveblock/index.html",
        "projets/no-player-name/index.html",
      ],
    },
  },
});
