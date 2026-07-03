# Personal Portfolio — Full Stack (React + Node/Express)

A production-ready personal portfolio website with a dark, glassmorphism UI on the frontend and a lightweight Express API backed by JSON files (no database) on the backend.

**Live demo:** _add your deployed URL here_

---

## Tech stack

**Frontend:** React 18 (Vite), React Router, Axios, plain CSS (CSS variables, no UI framework)
**Backend:** Node.js, Express.js, Helmet, CORS, Morgan, dotenv
**Data storage:** JSON files (`backend/data/*.json`) — no database
**Containerization:** Docker + docker-compose

---

## Project structure

```
portfolio/
├── frontend/                 # React (Vite) app
│   ├── public/                # static assets (favicon, resume.pdf, images)
│   ├── src/
│   │   ├── api/axios.js       # configured Axios instance
│   │   ├── components/        # Navbar, Footer, ProjectCard, SkillBar, etc.
│   │   ├── hooks/              # useFetch, useReveal
│   │   ├── pages/              # Home, About, Skills, Projects, Certificates, Contact, NotFound
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css           # design tokens + global styles
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
│
├── backend/                   # Express API
│   ├── data/                  # profile.json, projects.json, skills.json, certificates.json, social.json
│   ├── routes/                 # one router per resource
│   ├── middleware/errorHandler.js
│   ├── utils/readJson.js
│   ├── server.js
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
├── README.md
├── .gitignore
└── .env.example
```

---

## API reference

| Method | Endpoint             | Description                              |
|--------|-----------------------|-------------------------------------------|
| GET    | `/api/profile`        | Returns profile/bio data                  |
| GET    | `/api/projects`       | Returns all projects                      |
| GET    | `/api/projects/:id`   | Returns a single project                  |
| GET    | `/api/skills`         | Returns skill categories & progress       |
| GET    | `/api/certificates`   | Returns certificate list                  |
| GET    | `/api/social`         | Returns social links                      |
| POST   | `/api/contact`        | Validates and stores a contact submission |
| GET    | `/api/health`         | Health check                              |

`POST /api/contact` expects:

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "subject": "Hello",
  "message": "Hi, I'd like to talk about a project."
}
```

Success response:

```json
{
  "success": true,
  "message": "Message received successfully"
}
```

---

## 1. Installation

Clone the repo and install dependencies for both apps.

```bash
git clone https://github.com/<your-username>/portfolio.git
cd portfolio

# backend
cd backend
npm install

# frontend
cd ../frontend
npm install
```

---

## 2. Local setup (without Docker)

### Backend

```bash
cd backend
cp .env.example .env
# edit .env if needed (PORT, CLIENT_URL)
npm run dev        # starts on http://localhost:5000 (nodemon)
# or: npm start
```

### Frontend

Open a second terminal:

```bash
cd frontend
cp .env.example .env
# make sure VITE_API_URL points to your backend, e.g. http://localhost:5000/api
npm run dev         # starts on http://localhost:5173
```

Visit `http://localhost:5173` in your browser. The frontend calls the backend using the `VITE_API_URL` value from `frontend/.env`.

---

## 3. Docker setup

Everything runs with a single command from the project root:

```bash
docker compose up --build
```

This will:
- Build the backend image and run it on `http://localhost:5000`
- Build the frontend image (static build served by Nginx) on `http://localhost:5173`

Stop the containers with:

```bash
docker compose down
```

To rebuild after changing dependencies:

```bash
docker compose up --build --force-recreate
```

> Note: `docker-compose.yml` mounts `./backend/data` as a volume so contact form submissions persist in `messages.json` even after the container restarts.

---

## 4. Deployment — Frontend (Vercel)

1. Push this repo to GitHub (see step 6).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your GitHub repo.
3. Set the **Root Directory** to `frontend`.
4. Framework preset: **Vite**.
5. Build command: `npm run build` — Output directory: `dist` (Vercel usually auto-detects these).
6. Add an environment variable:
   - `VITE_API_URL` = `https://<your-render-backend-url>/api`
7. Click **Deploy**.

Every push to your main branch will trigger a new deployment automatically.

---

## 5. Deployment — Backend (Render)

1. Go to [render.com](https://render.com) → **New** → **Web Service**.
2. Connect your GitHub repo and set the **Root Directory** to `backend`.
3. Environment: **Node**.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables (Render dashboard → Environment):
   - `PORT` = `5000` (Render also provides its own `PORT`; the app reads `process.env.PORT` automatically)
   - `NODE_ENV` = `production`
   - `CLIENT_URL` = `https://<your-vercel-frontend-url>`
7. Click **Create Web Service**.

Once deployed, update the frontend's `VITE_API_URL` on Vercel to point at your Render URL, then redeploy the frontend.

---

## 6. GitHub upload steps

```bash
cd portfolio
git init
git add .
git commit -m "Initial commit: full stack portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio.git
git push -u origin main
```

If you're updating an existing repo:

```bash
git add .
git commit -m "Update portfolio"
git push
```

---

## Customizing the content

All personal content lives in `backend/data/*.json` — no code changes required to update your bio, projects, skills, certificates, or social links:

- `profile.json` — name, title, bio, resume link, typing-effect roles
- `projects.json` — project cards (title, description, tags, links, featured flag)
- `skills.json` — skill categories and progress percentages
- `certificates.json` — certificate gallery entries
- `social.json` — GitHub / LinkedIn / email / etc. links

Replace `frontend/public/resume.pdf` with your real resume, and swap the placeholder SVGs in `frontend/public/` (`avatar.svg`, `projects/*.svg`, `certificates/*.svg`) with real photos/screenshots — just update the matching `image` path in the JSON files.

---

## License

MIT — free to use for your own portfolio.
