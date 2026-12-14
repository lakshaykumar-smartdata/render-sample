# render-sample

A tiny FastAPI app for practising pushing to GitHub and deploying on Render.

- `GET /` – plain HTML page showing the greeting, start time, Python version and deployed commit
- `GET /health` – JSON `{ "status": "ok" }`, used by Render's health check
- `GET /docs` – FastAPI's automatic API docs

## Run locally

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --reload
```

Open http://localhost:8000. Set a different greeting with:

```powershell
$env:GREETING = "Hi there"; uvicorn main:app --reload
```

## Deploy on Render

`.python-version` pins Python 3.13 (Render otherwise picks its newest default).

### Option A – Blueprint (uses `render.yaml`)

1. Sign in at https://dashboard.render.com with GitHub.
2. **New → Blueprint**, pick this repository.
3. Render reads `render.yaml` and proposes one free web service. Click **Apply**.

### Option B – Web service settings (new or existing service)

Under the service's **Settings**:

- Language: **Python 3**
- Branch: `main`
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Health Check Path: `/health`
- Instance type: **Free**

Optional: **Environment** → add `GREETING` = `Hello from Render`.

Render sets `PORT` itself; don't set it by hand.

### After the deploy

- Your URL is `https://<service-name>.onrender.com` (shown at the top of the service page).
- Every push to `main` triggers a new deploy (Auto-Deploy is on by default).
- Free services sleep after ~15 minutes idle; the first request after that takes up to a minute.
- Logs: the service's **Logs** tab. Changing env vars under **Environment** redeploys.
