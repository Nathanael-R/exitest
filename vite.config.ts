import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import tailwindcss from "@tailwindcss/vite";
import { Readable } from "node:stream";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Dev-only media proxy to avoid CORS and support Range/streaming on localhost
const mediaProxy = () => ({
  name: "media-proxy",
  configureServer(server: any) {
    server.middlewares.use("/api/media-proxy", async (req: any, res: any) => {
      try {
        // Handle CORS preflight
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "GET,HEAD,OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "*");
        if (req.method === "OPTIONS") {
          res.statusCode = 204;
          res.end();
          return;
        }

        const urlObj = new URL(req.url, "http://localhost");
        const target = urlObj.searchParams.get("url");
        if (!target) {
          res.statusCode = 400;
          res.end("Missing url param");
          return;
        }

        // Forward Range and a few safe headers; follow redirects
        const headers: Record<string, string> = {};
        if (req.headers["range"]) headers["range"] = String(req.headers["range"]);
        headers["accept"] = (req.headers["accept"] as string) || "*/*";
        headers["user-agent"] = (req.headers["user-agent"] as string) || "exideus-dev-proxy";

        const upstream = await fetch(target, { headers, redirect: "follow" });

        // Mirror upstream status and key headers
        res.statusCode = upstream.status;
        // Pass through common headers from upstream
        const copyHeaders = [
          "content-type",
          "content-length",
          "accept-ranges",
          "content-range",
          "etag",
          "last-modified",
          "cache-control",
        ];
        for (const h of copyHeaders) {
          const v = upstream.headers.get(h);
          if (v) res.setHeader(h, v);
        }
        // Ensure CORS always allowed
        res.setHeader("Access-Control-Allow-Origin", "*");
        if (!upstream.headers.get("cache-control")) {
          res.setHeader("Cache-Control", "no-store");
        }

        // Stream the body to the client to support large files and Range
        if (upstream.body) {
          const nodeStream = Readable.fromWeb(upstream.body as any);
          nodeStream.on("error", (e) => {
            console.error("Proxy stream error:", e);
            try { res.destroy(e as any); } catch {}
          });
          nodeStream.pipe(res);
        } else {
          res.end();
        }
      } catch (err) {
        console.error("/api/media-proxy error:", err);
        if (!res.headersSent) res.statusCode = 500;
        try { res.end("Proxy error"); } catch {}
      }
    });
  },
});

export default defineConfig({
  plugins: [react(), tailwindcss(), mediaProxy()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  }
});
