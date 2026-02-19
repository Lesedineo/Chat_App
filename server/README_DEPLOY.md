# Deploying the backend

This service is a Node.js + Socket.IO server. You can deploy it to Render, Railway, Fly, Heroku, or any Docker-capable host.

Environment variables to set:

- `PORT` (optional) — defaults to 3000
- `JWT_SECRET` — required for production
- `CLIENT_URL` — the frontend origin (recommended, e.g. https://your-site.netlify.app)

If using Render with Docker, select the `server/Dockerfile` provided. Otherwise, set the start command to `npm start` and build command to `npm install`.

Considerations for Socket.IO:

- If using a platform with sticky sessions disabled, use Redis adapter for Socket.IO or a WebSocket-friendly host.
