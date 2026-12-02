# Users CRUD — Full-Stack App

A full-stack CRUD application for managing users.

- **Backend:** REST API on Express 5 + TypeScript + Prisma 7 + PostgreSQL
- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS + React Hook Form

## Features

- List of all users with clickable rows
- View a single user
- Inline editing on the user page
- Create a user with form validation
- Delete a user from the list or from the user page
- Swagger API documentation

## Project structure

```
crud/
├── backend/            # Express REST API
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── validators/
│   │   ├── middlewares/
│   │   ├── errors/
│   │   ├── generated/  # Prisma Client (generated, not in git)
│   │   ├── db.ts
│   │   └── index.ts
│   ├── prisma/
│   ├── Dockerfile      # PostgreSQL image
│   └── .env.example
├── frontend/           # Next.js app
│   ├── app/
│   │   └── users/
│   │       ├── page.tsx          # users list
│   │       ├── new/page.tsx      # create user
│   │       └── [id]/page.tsx     # user details + inline edit
│   ├── components/
│   ├── lib/api.ts      # fetch wrapper
│   ├── types/
│   └── .env.example
└── README.md
```

## Requirements

- [Node.js](https://nodejs.org/) 20 or newer
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (must be running)
- Git

## Installation and launch

The backend and the frontend run separately, each in its own terminal window.

### 1. Clone the repository

```bash
git clone <repository-url>
cd crud
```

### 2. Start the database

```bash
cd backend
docker build -t crud-db .
docker run -d --name crud-db -p 5433:5432 crud-db
```

PostgreSQL runs on port **5433**, so it does not conflict with a local PostgreSQL on port 5432.

### 3. Set up and start the backend

Still in the `backend` folder:

```bash
cp .env.example .env
npm install
npx prisma migrate deploy
npx prisma generate
npm run dev
```

`backend/.env`:

```
DATABASE_URL="postgresql://postgres:root@localhost:5433/crud_app?schema=public"
```

The API runs at http://localhost:3002
Swagger documentation: http://localhost:3002/api-docs

Keep this terminal open.

### 4. Set up and start the frontend

Open a **second terminal** in the project root:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

`frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3002
```

Open http://localhost:3000/users

## Ports

| Service | Port | URL |
|---|---|---|
| Frontend (Next.js) | 3000 | http://localhost:3000/users |
| Backend (Express) | 3002 | http://localhost:3002 |
| Swagger | 3002 | http://localhost:3002/api-docs |
| PostgreSQL (Docker) | 5433 | — |

## API endpoints

| Method | Path | Description |
|---|---|---|
| POST | /users | Create a user |
| GET | /users | Get all users |
| GET | /users/:id | Get a user by id |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

Successful responses return data in the `data` field: `{ "data": ... }`.
Errors return `{ "success": false, "error": "message" }`.
Passwords are hashed with bcrypt and are never returned by the API.

## Frontend pages

| Page | Description |
|---|---|
| `/users` | Users table: click a row to open the user, trash icon to delete |
| `/users/new` | Create a user: name, email, password (min 6 characters) |
| `/users/[id]` | User details: Edit switches to inline edit mode, trash icon deletes |

## Stopping and restarting

```bash
# stop
Ctrl + C              # in the backend and frontend terminals
docker stop crud-db   # database

# start again (data is kept)
docker start crud-db
cd backend && npm run dev
cd frontend && npm run dev
```

## Troubleshooting

| Problem | Solution |
|---|---|
| `P1001` / can't reach database | Docker Desktop is not running or the container is stopped: `docker start crud-db` |
| Port 5433 is already in use | Run the container with `-p 5434:5432` and change the port in `DATABASE_URL` |
| `Cannot find module './generated/client'` | Run `npx prisma generate` in `backend` |
| Frontend shows "Request failed" or nothing loads | Check that the backend is running on port 3002 and `NEXT_PUBLIC_API_URL` is set in `frontend/.env.local`; restart `npm run dev` after changing `.env.local` |
| CORS error in the browser console | The frontend must run on http://localhost:3000 — this origin is allowed in the backend |
| Hydration error mentioning unknown attributes on `<body>` | Caused by a browser extension; open the app in incognito mode |