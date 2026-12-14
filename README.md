# render-sample

A tiny Node web app (no dependencies) for practising pushing to GitHub and deploying on Render.

- `GET /` – plain HTML page showing the greeting, start time, Node version and deployed commit
- `GET /health` – JSON `{ "status": "ok" }`, used by Render's health check

## Run locally

```powershell
npm start
```

Open http://localhost:3000. Set a different greeting with:

```powershell
$env:GREETING = "Hi there"; npm start
```

## Deploy on Render

### Option A – Blueprint (uses `render.yaml`)

1. Sign in at https://dashboard.render.com with GitHub.
2. **New → Blueprint**, pick this repository (grant Render access to it if asked).
3. Render reads `render.yaml` and proposes one free web service, `render-sample`. Click **Apply**.

### Option B – Manual web service

1. **New → Web Service → Build and deploy from a Git repository**, pick this repo.
2. Settings:
   - Language / Runtime: **Node**
   - Branch: `main`
   - Build command: `npm install`
   - Start command: `npm start`
   - Instance type: **Free**
3. **Environment** → add `GREETING` = `Hello from Render` (optional).
4. **Advanced → Health Check Path**: `/health`.
5. **Create Web Service**.

Render sets `PORT` itself; the app reads it, so don't set it by hand.

### After the first deploy

- Your URL is `https://render-sample-xxxx.onrender.com` (shown at the top of the service page).
- Every push to `main` triggers a new deploy (Auto-Deploy is on by default).
- Free services sleep after ~15 minutes idle; the first request after that takes up to a minute.
- Logs: the service's **Logs** tab. Change env vars under **Environment**; saving redeploys.
