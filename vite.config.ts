import { cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const copySiteAssets = (): Plugin => ({
  name: "copy-siloti-assets",
  apply: "build",
  async closeBundle() {
    const source = fileURLToPath(new URL("./assets", import.meta.url));
    const destination = fileURLToPath(new URL("./dist/assets", import.meta.url));
    await cp(source, destination, { recursive: true });
  },
});

export default defineConfig({
  plugins: [react(), copySiteAssets()],
  publicDir: false,
  build: {
    rollupOptions: {
      input: fileURLToPath(new URL("./index.html", import.meta.url)),
    },
  },
});
