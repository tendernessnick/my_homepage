import fs from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const SITE_DIR = path.resolve(__dirname, "../site");
const BUNDLE_DIR = path.resolve(SITE_DIR, "bundle");

/**
 * Clean only ../site/bundle before production build so ../site/assets/, CNAME,
 * .surgeignore, README.md, and favicon.svg remain 100% untouched byte-for-byte.
 * In dev mode, transparently serve ../site/assets/* and ../site/favicon.svg.
 */
function preserveSiteAssetsPlugin(): Plugin {
  const mimeTypes: Record<string, string> = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
    ".svg": "image/svg+xml",
    ".json": "application/json; charset=utf-8",
    ".woff2": "font/woff2",
    ".pdf": "application/pdf",
    ".pdfx": "application/pdf",
  };

  return {
    name: "preserve-site-assets",
    buildStart() {
      if (fs.existsSync(BUNDLE_DIR)) {
        fs.rmSync(BUNDLE_DIR, { recursive: true, force: true });
      }
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = (req.url || "").split("?")[0];
        if (rawUrl.startsWith("/assets/") || rawUrl === "/favicon.svg") {
          const target = path.resolve(SITE_DIR, rawUrl.slice(1));
          if (target.startsWith(SITE_DIR) && fs.existsSync(target) && fs.statSync(target).isFile()) {
            const ext = path.extname(target).toLowerCase();
            res.setHeader("Content-Type", mimeTypes[ext] || "application/octet-stream");
            fs.createReadStream(target).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  plugins: [react(), tailwindcss(), preserveSiteAssetsPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    outDir: "../site",
    assetsDir: "bundle",
    emptyOutDir: false,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react") || id.includes("node_modules/react-dom")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/motion") || id.includes("node_modules/framer-motion")) {
            return "vendor-motion";
          }
          if (
            id.includes("node_modules/vaul") ||
            id.includes("node_modules/cmdk") ||
            id.includes("node_modules/sonner") ||
            id.includes("node_modules/@radix-ui") ||
            id.includes("node_modules/lucide-react")
          ) {
            return "vendor-ui";
          }
        },
      },
      input: {
        index: path.resolve(__dirname, "index.html"),
        about: path.resolve(__dirname, "about.html"),
        experience: path.resolve(__dirname, "experience.html"),
        works: path.resolve(__dirname, "works.html"),
        cv: path.resolve(__dirname, "cv.html"),
        life: path.resolve(__dirname, "life.html"),
        contact: path.resolve(__dirname, "contact.html"),
        "data-case": path.resolve(__dirname, "data-case.html"),
        dehaze: path.resolve(__dirname, "dehaze.html"),
        en: path.resolve(__dirname, "en.html"),
        "404": path.resolve(__dirname, "404.html"),
      },
    },
  },
});
