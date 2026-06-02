import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const src = fileURLToPath(new URL("./src", import.meta.url));
const shim = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      // `@/...` -> ./src/... (same alias the source assumes; keeps imports verbatim)
      { find: /^@\//, replacement: `${src}/` },
      // Some blocks import next/link and next/image. The demo is a plain Vite +
      // React app (no Next runtime), so alias those two to lightweight shims
      // that render <a> / <img>. The library source stays Next-faithful.
      { find: "next/link", replacement: shim("./src/demo/next-shims/link.tsx") },
      { find: "next/image", replacement: shim("./src/demo/next-shims/image.tsx") },
    ],
  },
});
