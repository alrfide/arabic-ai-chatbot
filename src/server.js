"use strict";
/** Zero-dependency HTTP server: chat API + Arabic RTL widget page. */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { reply, getKB } = require("./engine");

const PORT = process.env.PORT || 3000;
const indexHtml = fs.readFileSync(path.join(__dirname, "..", "public", "index.html"));

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method === "GET" && (req.url === "/" || req.url === "/index.html")) {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(indexHtml);
  }
  if (req.method === "GET" && req.url === "/api/health") {
    return sendJson(res, 200, { ok: true, business: getKB().business.name });
  }
  if (req.method === "POST" && req.url === "/api/chat") {
    let raw = "";
    req.on("data", (chunk) => { raw += chunk; if (raw.length > 16384) req.destroy(); });
    req.on("end", async () => {
      try {
        const { message } = JSON.parse(raw || "{}");
        if (!message || typeof message !== "string") {
          return sendJson(res, 400, { error: "message is required" });
        }
        const result = await reply(message.slice(0, 1000));
        sendJson(res, 200, result);
      } catch (_) {
        sendJson(res, 400, { error: "invalid JSON" });
      }
    });
    return;
  }
  sendJson(res, 404, { error: "not found" });
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Arabic chatbot demo on http://localhost:${PORT}`));
}
module.exports = server;
