# Quick Start: Full-Stack Deployment Guide

## Overview
- **Frontend**: Netlify (static) or Render (static)
- **Backend**: Render (Docker) or Railway/Fly
- **CI/CD**: GitHub Actions (auto-build & publish backend image)

---

## Option A: Render One-Click Deploy (Recommended - Fastest)

1. Ensure your repo is pushed to GitHub: `https://github.com/Lesedineo/Chat_App`
2. Go to: https://render.com/deploy?repo=https://github.com/Lesedineo/Chat_App&branch=main
3. Render will read the included `render.yaml` and create both services automatically:
   - `chat-server` (Docker backend on free plan)
   - `chat-frontend` (static frontend on free plan)
4. After services are created, update environment secrets in the Render dashboard:
   - Select `chat-server` service → Environment
   - Update `JWT_SECRET` to a strong random value (e.g. run: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`)
   - Update `CLIENT_URL` to your Netlify/Render frontend URL
   - Select `chat-frontend` service → Environment
   - Update `VITE_API_URL` to your backend service URL (e.g. `https://chat-server.render.com`)
5. Redeploy both services to apply new env vars
6. Your app is live!

---

## Option B: Manual Deployment (More Control)

### Backend (Render)
1. Go to [render.com](https://render.com) and create a new Web Service
2. Choose "Public Git repository" and paste: `https://github.com/Lesedineo/Chat_App`
3. Select the repo and keep `main` branch
4. Configure:
   - **Name**: `chat-server`
   - **Region**: Oregon (or your choice)
   - **Environment**: Docker
   - **Dockerfile path**: `server/Dockerfile`
   - **Build command**: (empty—Docker will build)
5. Add environment variables:
   - `JWT_SECRET`: strong random secret
   - `CLIENT_URL`: your frontend origin (e.g. `https://your-site.netlify.app`)
6. Click Deploy
7. Wait for the service to build and start (check logs)
8. Copy the service URL (e.g. `https://chat-server.render.com`)

### Frontend (Netlify)
1. Go to [netlify.com](https://netlify.com) and click "New site from Git"
2. Connect GitHub and select your repo
3. Configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
4. Add environment variable:
   - `VITE_API_URL`: your backend URL (from Render, e.g. `https://chat-server.render.com`)
5. Click Deploy
6. Netlify will auto-build your frontend and deploy
7. Your site is live at `https://your-site.netlify.app`

---

## Option C: GitHub Actions Auto-Deploy (CI/CD)

The repo includes `.github/workflows/ci-deploy.yml` which:
- Builds frontend on every push to `main`
- Pushes backend Docker image to GitHub Container Registry (GHCR)
- Optionally triggers Render redeploy (if secrets are set)

To enable:
1. In your GitHub repo, go to **Settings → Secrets and variables → Actions**
2. Add these secrets (optional, for auto-deploy triggers):
   - `NETLIFY_AUTH_TOKEN`: Get from Netlify → User settings → Applications
   - `NETLIFY_SITE_ID`: Get from your Netlify site settings
   - `RENDER_API_KEY`: Get from Render → Account → API Key
   - `RENDER_SERVICE_ID`: Get from your Render service → Settings
3. Push to `main` and CI will run automatically
4. Monitor workflow at **GitHub → Actions**

---

## Environment Variables Explained

### Backend (`server`)
- `JWT_SECRET` — Secret key for signing JWTs (required for production)
  - Generate: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
- `CLIENT_URL` — Frontend origin to allow CORS (e.g. `https://your-site.netlify.app`)
  - For local dev: `http://localhost:5173`
- `PORT` — Server port (optional, defaults to 3000)

### Frontend (`client`)
- `VITE_API_URL` — Backend URL for API/Socket.IO calls
  - For local dev: `http://localhost:3000`
  - For production: `https://chat-server.render.com` (or your backend URL)

---

## After Deployment

### Test Your App
1. Open your frontend URL in a browser (e.g. `https://your-site.netlify.app`)
2. Create an account or sign in
3. Create/join a chat room
4. Verify messages sync in real-time
5. Test calls and settings tabs

### Monitor Logs
- **Render**: Service → Logs tab
- **Netlify**: Deploys → Build logs
- **GitHub**: Actions → Workflow runs

### Troubleshooting
- **Frontend build fails**: Check `VITE_API_URL` is set correctly
- **Can't connect to backend**: Verify `CLIENT_URL` is set on backend and matches your frontend origin
- **CORS errors**: Update `CLIENT_URL` on Render to match your frontend domain
- **500 errors on login**: Check `JWT_SECRET` is set

---

## Next Steps

- Add database persistence (currently in-memory)
- Enable WebRTC for actual video/audio calls
- Add push notifications
- Scale to paid plans when needed
