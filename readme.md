
---

```markdown
# 🛒 Orbyt — AI-based interviews (OpenAI+ Express + Prisma + AdminJS)

> A modular backend with admin panel, built with Express.js, Prisma ORM, PostgreSQL, and AdminJS. Docker-ready, TypeScript-powered, and easy to extend.

---

## ✅ Features

- 🔐 **Admin Panel**: Built with [AdminJS](https://adminjs.co/) — full CRUD for all models
- 🐘 **Database**: PostgreSQL via Docker
- 🧩 **Modular Design**: Controllers + Services per module (like NestJS, but lightweight)
- 🐳 **Dockerized**: One-command setup with `docker compose up`
- 🔄 **Auto-Migrations**: Schema updates on container start
- 🌱 **Seed Data**: Pre-populate DB with sample data
- 🚀 **Dev Mode**: Auto-restart with `npm run watch`

---

## 📦 Prerequisites

Make sure you have these installed:

- [Node.js v18+](https://nodejs.org/)
- [Docker + Docker Compose](https://docs.docker.com/get-docker/)
- Git

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/orbyt.git
cd orbyt

# 2. Install Node dependencies (for dev tools like tsc, prisma, etc.)
npm install

# 3. Start PostgreSQL + App in Docker
docker compose up --build

# 4. (Optional) Seed database with sample data
npx prisma db seed

# 5. Access your app:
#    👉 Admin Panel: http://localhost:3003/admin
```

---

## 🛠️ Development Workflow

### ▶️ Watch & Auto-Restart (Local Dev)

While Docker runs the “production” version, you can develop locally with auto-reload:

```bash
# Terminal 1: Compile TypeScript in watch mode
npm run watch

# Terminal 2: Run server with nodemon
npm run show
```

Now edit any `.ts` file → changes auto-compile → server auto-restarts.

> 💡 Your `dist/` folder must exist — created by `npm run watch` or `npx tsc`.

---

## 🧪 Available Scripts

| Command               | Description                                      |
|-----------------------|--------------------------------------------------|
| `npm run watch`       | Compile TypeScript in watch mode (`tsc -w`)      |
| `npm run dev`         | Run server with auto-restart (`nodemon dist/index.js`) |
| `npx prisma db seed`  | Seed database with initial data                  |
| `npm run show`        | Open AdminJS in browser automatically            |




---



---

## 🐳 Docker Notes

- PostgreSQL runs in container `postgres`, accessible at `postgres:5432` internally.
- App connects via `DATABASE_URL` defined in `docker-compose.yml`.
- Migrations run automatically on container start.

