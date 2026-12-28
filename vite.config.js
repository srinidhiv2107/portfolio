import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    // Small images stay separate files. Inlined, they would be repeated in every prerendered page.
    assetsInlineLimit: 0,
  },
  server: {
    open: true,
    port: 3000,
  },
});
