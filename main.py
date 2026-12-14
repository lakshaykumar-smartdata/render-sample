import os
import platform
import time
from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.responses import HTMLResponse

app = FastAPI(title="render-sample")
STARTED = datetime.now(timezone.utc)
START_TIME = time.monotonic()


@app.get("/health")
def health():
    return {"status": "ok", "uptime": round(time.monotonic() - START_TIME, 1)}


@app.get("/", response_class=HTMLResponse)
def home():
    greeting = os.environ.get("GREETING", "Hello from Render")
    commit = os.environ.get("RENDER_GIT_COMMIT", "local")
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>render-sample</title>
<style>
  body {{ font: 16px/1.5 system-ui, sans-serif; color: #222; background: #fafafa; max-width: 40rem; margin: 4rem auto; padding: 0 1rem; }}
  code {{ background: #eee; padding: 0 .3rem; border-radius: 3px; }}
  td {{ padding: .2rem 1rem .2rem 0; }}
</style>
</head>
<body>
<h1>{greeting}</h1>
<p>A tiny FastAPI app for practising GitHub pushes and Render deploys.</p>
<table>
  <tr><td>Started</td><td>{STARTED.isoformat(timespec="seconds")}</td></tr>
  <tr><td>Python</td><td>{platform.python_version()}</td></tr>
  <tr><td>Commit</td><td>{commit}</td></tr>
</table>
<p>Health check: <a href="/health"><code>/health</code></a> &middot; API docs: <a href="/docs"><code>/docs</code></a></p>
</body>
</html>"""
