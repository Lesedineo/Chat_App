## Full-stack deployment guide

This repository contains a React + Vite frontend in `client/` and a Node.js + Socket.IO backend in `server/`.

Recommended approach (simple, reliable):

- Host frontend on Netlify (static): `client` build artifacts (`dist`).
- Host backend on Render / Railway / Fly / Heroku (long-running Node process) or as a Docker service.

Quick steps — Frontend (Netlify):

1. In Netlify UI, connect your Git repo.
2. Set **Base directory** to `client`.
3. Set **Build command** to `npm run build`.
4. Set **Publish directory** to `dist`.
5. Add an environment variable `VITE_API_URL` pointing to your backend URL (e.g. `https://chat.example.com`).
6. Add `_redirects` (already present at `client/_redirects`) so SPA routes work on Netlify.

Quick steps — Backend (Render):

1. In Render dashboard, create a new Web Service and connect the same repo.
2. Choose to deploy the `server/` folder (you can set the root to `server`).
3. Set the build command: `npm install` and start command: `npm start`.
4. Alternatively, enable Docker and deploy using `server/Dockerfile`.
5. Set environment variables on Render:
   - `JWT_SECRET` — a strong secret
   - `CLIENT_URL` — the frontend origin (e.g. `https://your-site.netlify.app`) so CORS is limited
   - Any other secrets (DB path, etc.)

Notes:
- Netlify is for static hosting / serverless functions. It cannot run a long-lived Socket.IO server. Use Render/Railway for the backend.
- The frontend reads `VITE_API_URL` at build time — make sure it points to the deployed backend URL when building on Netlify.
- If you need a single-host solution, consider deploying both frontend & backend to a VPS or a Docker platform.
