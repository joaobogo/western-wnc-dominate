import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { execSync } from "node:child_process";
import { imagetools } from "vite-imagetools";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/supabase/vite";

function sitemapPlugin() {
  return {
    name: "highlander-sitemap",
    buildStart() {
      try {
        execSync("bun scripts/generate-sitemap.ts", { stdio: "inherit" });
      } catch (e) {
        console.warn("[sitemap] generation skipped:", (e as Error).message);
      }
    },
  };
}

function blogSummariesPlugin() {
  return {
    name: "highlander-blog-summaries",
    buildStart() {
      try {
        execSync("node scripts/generate-blog-summaries.mjs", { stdio: "inherit" });
      } catch (e) {
        console.warn("[blog-summaries] generation skipped:", (e as Error).message);
      }
    },
  };
}

function faviconVerifyPlugin() {
  return {
    name: "highlander-favicon-verify",
    buildStart() {
      try {
        execSync("node scripts/verify-favicons.mjs", { stdio: "inherit" });
      } catch (e) {
        // Fail the build — favicon drift is a real bug we want to surface
        throw new Error("Favicon verification failed. See logs above.");
      }
    },
  };
}

// Stamps public/build-info.json with the commit being built, so the deployed
// site can be compared against GitHub by the deploy-drift-check function.
function buildInfoPlugin() {
  return {
    name: "highlander-build-info",
    buildStart() {
      try {
        execSync("node scripts/generate-build-info.mjs", { stdio: "inherit" });
      } catch (e) {
        console.warn("[build-info] generation skipped:", (e as Error).message);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), imagetools(), sitemapPlugin(), blogSummariesPlugin(), faviconVerifyPlugin(), buildInfoPlugin(), mcpPlugin(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // lucide-react repeats its licence comment once per icon (138 copies, 24 KB
  // in the icon chunk). Drop inline legal comments from the bundles; the
  // notices ship once in public/THIRD-PARTY-LICENSES.txt.
  esbuild: { legalComments: "none" },
  build: {
    // P5.1 — the HTML entry (src/main.tsx, ~8 KB) must be the only script the
    // browser fetches before first paint. Vite otherwise emits a
    // <link rel="modulepreload"> for every chunk in the entry's static graph,
    // which after chunk merging meant ~1 MB of vendors, page chunks and data
    // downloading alongside the render-blocking CSS and the LCP image.
    // Dynamic imports still preload their own dependencies when they run.
    modulePreload: {
      resolveDependencies: (_filename, deps, { hostType }) => (hostType === "html" ? [] : deps),
    },
    // Split heavy vendors so the main app chunk stays small and cacheable
    // across deploys. Route chunks (already lazy) then only carry app code.
    rollupOptions: {
      output: {
        // Merge sub-12 KB chunks. Service pages were pulling 60+ JS files;
        // request overhead on throttled mobile cost more than the bytes.
        experimentalMinChunkSize: 12000,
        manualChunks(id) {
          const p = id.split("\\").join("/");
          if (p.includes("/node_modules/")) {
            if (/\/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(p)) return "react-vendor";
            if (p.includes("/node_modules/framer-motion/")) return "motion-vendor";
            if (p.includes("/node_modules/@tanstack/react-query")) return "query-vendor";
            if (/\/node_modules\/(react-hook-form|@hookform\/resolvers|zod)\//.test(p)) return "form-vendor";
            // One icon chunk instead of ~300 single-icon files. Hundreds of
            // tiny requests starve the connection on throttled mobile and push
            // first paint out by seconds (CRO Prompt 40).
            if (p.includes("/node_modules/lucide-react/")) return "icons-vendor";
            if (p.includes("/node_modules/@supabase/")) return "supabase-vendor";
            return undefined;
          }
          // P5.1 — keep the big content tables out of chunks the eager App
          // graph needs. App → RecoveryPrompt → lead-validation imports towns.ts;
          // Rollup was merging towns with the 300 KB service×town content into
          // one shared chunk, so every page downloaded it up front.
          if (/\/src\/data\/(service-town-content|service-town-generated|service-town-slugs|town-faqs-generated)\.ts$/.test(p)) return "service-town-data";
          if (/\/src\/data\/blogs(-[a-z-]+)?\.ts$/.test(p)) return "blogs-data";
          // The town/county/blog link helpers read the full blog library, so they
          // live with it. Left on their own they formed a ~12 KB chunk, and the
          // small-chunk merge folded helpers shared by the service pages into
          // it: /construction and 20 service pages then downloaded the whole
          // blog library (1.2 MB) without using it.
          if (/\/src\/(lib\/local-link-graph|data\/content-support)\.ts$/.test(p)) return "blogs-data";
          // A manual chunk also takes in every dependency that has no chunk of
          // its own. These three are dependencies of the link helpers above and
          // are used on every page, so they need their own home or every page
          // would import the blog library to reach them.
          // widget-excluded-posts (HL-02) is read by blogs.ts and by internal-links
          // alike. Without a home it went into blogs-data, and every page then
          // downloaded the blog library (~500 KB) to reach a 2 KB filter.
          if (/\/src\/(data\/projects|data\/blog-index\.generated|lib\/internal-links)\.ts$/.test(p)) return "site-data";
          if (/\/src\/data\/widget-excluded-posts\.ts$/.test(p)) return "site-data";
          // The 30 Nov 2026 merge list and the possessive helper import nothing and
          // are read by towns.ts, counties.ts and the service-town data alike.
          // Left without a chunk they were pulled into service-town-data, which
          // made towns-data and service-town-data import each other: the app
          // crashed on load ("Cannot access 'y' before initialization").
          if (/\/src\/(data\/(towns|counties|business|town-neighbors|seo-consolidation)|lib\/possessive)\.ts$/.test(p)) return "towns-data";
          return undefined;
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
}));
