# FRONTEND-LEETCODE

A full-stack frontend assessment engine for practicing and evaluating HTML, CSS, and JavaScript challenges — like LeetCode, but for UI development.

## 🚀 Live Demo

**[frontend-leetcode-frontend.vercel.app](https://frontend-leetcode-frontend.vercel.app)**

## ✨ Features

- **Practice Workspace** — Built-in code editor with live preview for HTML, CSS, and JS
- **Automated Evaluation** — Submissions are scored across DOM structure, CSS styling, JavaScript logic, and visual accuracy
- **Analytics Dashboard** — Track scores, streaks, and performance trends
- **Learning Roadmap** — Structured course progression with module tracking
- **AI Fix-It** — AI-powered code suggestions and accessibility improvements
- **Admin Panel** — Question management, whitelist domains, and evaluation replays

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express |
| Database | PostgreSQL (production) / SQLite (local dev) |
| Queue | Redis + BullMQ (production) / In-memory mock (local dev) |
| Evaluation | Puppeteer, Pixelmatch, HTMLHint, Stylelint, ESLint |

## 📦 Getting Started

### Local Development (no Docker needed)

```bash
# Clone the repo
git clone https://github.com/nijju-kr/FRONTEND-LEETCODE.git
cd FRONTEND-LEETCODE

# Install dependencies
npm install

# Start backend (uses SQLite automatically)
npm run start:backend

# Start frontend (in a separate terminal)
npm run start:frontend
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

### Docker (full stack with PostgreSQL + Redis)

```bash
docker-compose up --build
```

Open **[http://localhost:5173](http://localhost:5173)** in your browser.

## 📁 Project Structure

```
├── frontend/          # React + Vite frontend
│   ├── src/
│   │   ├── pages/     # Dashboard, Analytics, Submissions, etc.
│   │   ├── components/# Reusable UI components
│   │   └── utils/     # API utilities, user profile helpers
│   └── vite.config.js
├── backend/           # Express API server
│   ├── server.js      # Entry point + seed data
│   └── src/
│       ├── controllers/
│       ├── models/    # Sequelize models (SQLite/Postgres)
│       ├── routes/
│       ├── services/  # Queue, validation, baseline generation
│       └── config/    # Database configuration
├── worker/            # Evaluation worker (Docker)
└── docker-compose.yml
```

## 📄 License

ISC
