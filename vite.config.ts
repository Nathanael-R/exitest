import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import tailwindcss from "@tailwindcss/vite";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Simple dev-only media proxy to avoid CORS when decoding audio for WaveSurfer
const mediaProxy = () => ({
  name: "media-proxy",
  configureServer(server: any) {
    server.middlewares.use("/media-proxy", async (req: any, res: any) => {
      try {
        const urlObj = new URL(req.url, "http://localhost");
        const target = urlObj.searchParams.get("url");
        if (!target) {
          res.statusCode = 400;
          res.end("Missing url param");
          return;
        }
        const upstream = await fetch(target);
        res.statusCode = upstream.status;
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Cache-Control", "no-store");
        const ct = upstream.headers.get("content-type");
        if (ct) res.setHeader("Content-Type", ct);
        const buf = Buffer.from(await upstream.arrayBuffer());
        res.end(buf);
      } catch (err) {
        console.error("/media-proxy error:", err);
        res.statusCode = 500;
        res.end("Proxy error");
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
