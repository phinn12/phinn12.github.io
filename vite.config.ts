import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "app/index.html"),
        nexusroute: resolve(__dirname, "app/nexusroute.html"),
        stokchu: resolve(__dirname, "app/stokchu.html"),
        transcendence: resolve(__dirname, "app/ft-transcendence.html"),
      },
    },
  },
});
