// Server untuk komputer sendiri. Di Vercel file ini tidak dipakai.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { POST } from "./api/scan.js";

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || "127.0.0.1";
const MAX = 5_000_000;

createServer(async (req, res) => {
  const send = (status, type, body) => res.writeHead(status, { "content-type": type }).end(body);
  try {
    const path = new URL(req.url, "http://x").pathname;
    if (req.method === "GET" && (path === "/" || path === "/index.html"))
      return send(200, "text/html; charset=utf-8", await readFile(new URL("./public/index.html", import.meta.url)));
    if (req.method === "POST" && path === "/api/scan") {
      const chunks = [];
      let size = 0;
      for await (const c of req) {
        if ((size += c.length) > MAX) return send(413, "application/json", '{"code":"too_big"}');
        chunks.push(c);
      }
      const r = await POST(new Request("http://x/api/scan", {
        method: "POST",
        body: Buffer.concat(chunks),
      }));
      return send(r.status, "application/json", await r.text());
    }
    send(404, "text/plain", "Tidak ditemukan");
  } catch (e) {
    console.error(e);
    if (!res.headersSent) send(500, "application/json", '{"code":"upstream_error"}');
  }
}).listen(PORT, HOST, () => console.log(`Buka http://localhost:${PORT}`));
