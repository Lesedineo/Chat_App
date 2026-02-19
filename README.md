# Chat App — Real-Time Messaging Platform

A full-stack real-time chat application built with **React + Vite** (frontend) and **Node.js + Socket.IO** (backend) featuring instant messaging, call features, user management, and settings.

## Features

✨ **Core Messaging**
- Real-time message sync with Socket.IO
- Typing indicators & read receipts
- Message reactions (emoji)
- Conversation grouping

📱 **UI/UX**
- WhatsApp-like dark theme
- Fully responsive (mobile, tablet, desktop)
- Tab-based navigation (Messages → Calls → Contacts → Settings)
- Font Awesome icons throughout

🔐 **Authentication**
- JWT-based auth with SQLite backend
- Secure password hashing
- Room-based access control

📞 **Call Features**
- Phone & video call UI with modal
- Call history tracking
- WebRTC signaling infrastructure (ready for WebRTC implementation)

⚙️ **Settings**
- User profile management
- Privacy & notification toggles
- About section with version info

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

```bash
# Clone repo
git clone https://github.com/Lesedineo/Chat_App
cd Chat_App

# Backend setup
cd server
npm install
npm run dev    # Runs on http://localhost:3000

# (In another terminal) Frontend setup
cd client
npm install
npm run dev    # Runs on http://localhost:5173
```

Then open http://localhost:5173 in your browser.

---

## Deployment

### One-Click Deploy to Render (Recommended)

Click to deploy both frontend and backend in one go:

**[Deploy to Render](https://render.com/deploy?repo=https://github.com/Lesedineo/Chat_App&branch=main)**

For detailed deployment instructions including manual setup, env vars, and GitHub Actions CI/CD, see:
- [QUICK_START_DEPLOY.md](./QUICK_START_DEPLOY.md)
- [DEPLOY.md](./DEPLOY.md)

---

## Project Structure

```
Chat_App/
├── client/              # React + Vite frontend
│   ├── src/
│   │   ├── components/  # React components (Chat, Calls, Contacts, Settings)
│   │   ├── App.tsx      # Main app shell with tab navigation
│   │   ├── index.css    # Global styles (dark theme + responsive design)
│   │   └── main.tsx
│   ├── vite.config.ts
│   └── package.json
├── server/              # Node.js + Express + Socket.IO backend
│   ├── index.js         # Main server with Socket.IO logic
│   ├── auth.js          # JWT authentication & signup/login
│   ├── Dockerfile       # Docker image for backend
│   └── package.json
├── .github/workflows/   # GitHub Actions CI/CD
├── render.yaml          # Render one-click deploy config
├── QUICK_START_DEPLOY.md
└── DEPLOY.md
```

---

## Environment Variables

### Backend (`server`)
- `JWT_SECRET` — JWT signing secret (required for production)
- `CLIENT_URL` — Frontend origin for CORS (e.g. `https://your-site.netlify.app`)
- `PORT` — Server port (default: 3000)

### Frontend (`client`)
- `VITE_API_URL` — Backend URL (e.g. `http://localhost:3000` for local dev, `https://your-backend.render.com` for prod)

---

## Tech Stack

**Frontend**
- React 18
- Vite 5
- TypeScript
- Socket.IO Client
- Font Awesome 6

**Backend**
- Node.js
- Express
- Socket.IO 4
- JWT (jsonwebtoken)
- bcryptjs (password hashing)
- SQLite3
- CORS

---

## Roadmap

- [ ] Persist messages to database
- [ ] WebRTC integration for real video/audio calls
- [ ] User presence & status
- [ ] File sharing
- [ ] Push notifications
- [ ] Admin dashboard

---

## Contributing

Feel free to fork and submit PRs!

---

## License

MIT

