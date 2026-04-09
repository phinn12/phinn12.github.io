import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",
  build: {
    rollupOptions: {
      input: {
        home: resolve(__dirname, "index.html"),
        nexusroute: resolve(__dirname, "nexusroute.html"),
        stokchu: resolve(__dirname, "stokchu.html"),
        transcendence: resolve(__dirname, "ft-transcendence.html"),
      },
    },
  },
});
