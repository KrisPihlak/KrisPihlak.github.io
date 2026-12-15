import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  build: {
    manifest: true,
    rolldownOptions: {
      input: {
        portfolio: fileURLToPath(new URL("./index.html", import.meta.url)),
        slots: fileURLToPath(
          new URL("./projektid/slotid/index.html", import.meta.url),
        ),
      },
    },
  },
});
