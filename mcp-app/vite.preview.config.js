import { defineConfig } from "vite";
import { resolve } from "node:path";
import { buildEoxCspMeta, eoxMcpAppVitePlugin } from "./src/helpers/csp.js";
import { buildPreviewHtml } from "../mcp-server/preview.js";

const cspMeta = buildEoxCspMeta();
const connectSrc = [
  "'self'",
  "ws:",
  "wss:",
  ...cspMeta.ui.csp.connectDomains,
].join(" ");
const resourceSrc = ["'self'", ...cspMeta.ui.csp.resourceDomains].join(" ");

/**
 * Real HTTP Content-Security-Policy header enforced on sandboxed view routes.
 * Note: NO 'unsafe-eval', NO external font CDNs (https://eox.at), NO jsdelivr!
 */
export const STRICT_VIEW_CSP = [
  "default-src 'none'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  `img-src ${resourceSrc}`,
  `connect-src ${connectSrc}`,
  "worker-src 'self' blob:",
].join("; ");

export default defineConfig({
  root: resolve(import.meta.dirname, "preview"),
  server: {
    port: 5173,
    strictPort: false,
    allowedHosts: true,
    fs: {
      allow: [resolve(import.meta.dirname, "..")],
    },
  },
  plugins: [
    eoxMcpAppVitePlugin(),
    {
      name: "eox-mcp-apps-strict-csp-preview",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const url = req.url?.split("?")[0] || "";

          if (url === "/api/csp-policy") {
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                cspHeader: STRICT_VIEW_CSP,
                meta: cspMeta,
              }),
            );
            return;
          }

          if (url === "/server-preview.html") {
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.setHeader("Content-Security-Policy", STRICT_VIEW_CSP);
            const html = buildPreviewHtml().replace(
              "</head>",
              `<script>
                window.addEventListener("securitypolicyviolation", function (e) {
                  window.parent.postMessage({
                    type: "eox-csp-violation",
                    violatedDirective: e.violatedDirective,
                    blockedURI: e.blockedURI,
                    sourceFile: e.sourceFile,
                    lineNumber: e.lineNumber
                  }, "*");
                });
              </script></head>`,
            );
            res.end(html);
            return;
          }

          if (url === "/view.html") {
            res.setHeader("Content-Security-Policy", STRICT_VIEW_CSP);
          }

          next();
        });
      },
    },
  ],
});
