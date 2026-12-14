const http = require("http");

const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || "Hello from Render";
const started = new Date();

const page = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>render-sample</title>
<style>
  body { font: 16px/1.5 system-ui, sans-serif; color: #222; background: #fafafa; max-width: 40rem; margin: 4rem auto; padding: 0 1rem; }
  code { background: #eee; padding: 0 .3rem; border-radius: 3px; }
  td { padding: .2rem 1rem .2rem 0; }
</style>
</head>
<body>
<h1>${GREETING}</h1>
<p>A tiny Node app for practising GitHub pushes and Render deploys.</p>
<table>
  <tr><td>Started</td><td>${started.toISOString()}</td></tr>
  <tr><td>Node</td><td>${process.version}</td></tr>
  <tr><td>Commit</td><td>${process.env.RENDER_GIT_COMMIT || "local"}</td></tr>
</table>
<p>Health check: <a href="/health"><code>/health</code></a></p>
</body>
</html>`;

http
  .createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
    }
    if (req.url === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return res.end(page());
    }
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  })
  .listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
