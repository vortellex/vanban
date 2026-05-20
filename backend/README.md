# VanBan Backend

Backend API for the VanBan collaborative project management app.

## Setup

```bash
cd backend
npm install
npm run dev
```

If `.env` is missing, the repo includes `backend/.env.example` and the install script will copy it automatically.

## Default configuration

- Default database: SQLite at `backend/data/vanban.sqlite`
- API port: `5000`
- JWT secret: set in `backend/.env`
- Optional Postgres: set `DATABASE_URL=postgresql://...`

## API Endpoints

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`

### Projects
- `POST /api/projects`
- `GET /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `POST /api/projects/:id/members`

### Tasks
- `POST /api/tasks`
- `GET /api/tasks/project/:projectId`
- `PUT /api/tasks/:id`
- `PATCH /api/tasks/:id/assign`

### Comments
- `POST /api/comments`
- `GET /api/comments/task/:taskId`
- `PUT /api/comments/:id`
- `DELETE /api/comments/:id`

## Real-time features

The backend uses Socket.IO to support real-time project updates, task changes, comments, and member events.

## Run with Docker Compose

```bash
docker-compose up
```

This brings up Postgres, Redis, backend, and frontend according to the repo config.
