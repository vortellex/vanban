# VanBan - Collaborative Project Management Tool

VanBan is a full-stack project management app modeled after Trello and Asana. It supports authenticated team collaboration, project boards, task assignments, comments, and real-time updates.

## What this app implements

- Group project creation and management
- Member management and project invitations by email lookup
- Task creation, assignment, status updates, and Kanban board drag/drop
- Task comments and discussion within individual cards
- Authentication with registration and login
- Backend storage for users, projects, tasks, comments, and memberships
- Real-time updates via WebSockets and in-app notifications
- Search palette, keyboard shortcuts, dark mode, responsive layout

## Run locally

### 1. Install dependencies

```bash
npm run setup
```

This installs root, backend, and frontend dependencies.

### 2. Start the app

```bash
npm run dev
```

Open the browser at:

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000/api`

### 3. Use the app

**Demo Account:**
- Email: `demovanban@gmail.com`
- Password: `Demo@123456`

The demo account comes pre-loaded with:
- 3 active projects (Website Redesign, Mobile App Development, Marketing Campaign Q4)
- 14 tasks across different statuses and priorities
- 4 team members with assigned tasks
- Comments and collaboration examples

**Or create your own:**
- Register a new account
- Create a project
- Add tasks to the board
- Drag tasks between columns
- Open a task to add comments and assign team members
- Invite teammates by email from the project members panel
- Use `Cmd/Ctrl+K` for global search and `?` for shortcuts

### 4. Seed demo data (optional)

To reset the demo data:

```bash
cd backend
npm run seed
```

## Backend only

```bash
cd backend
npm install
npm run dev
```

## Frontend only

```bash
cd frontend
npm install
npm run dev
```

## Docker setup

```bash
docker-compose up
```

The provided `docker-compose.yml` starts Postgres, Redis, backend, and frontend.

## Default backend configuration

- SQLite file: `backend/data/vanban.sqlite`
- Default backend port: `5000`
- Use `DATABASE_URL` in `backend/.env` to switch to PostgreSQL

## How the app matches the assignment

- Collaborative Trello/Asana-style tool: ✅
- Create group projects: ✅
- Assign tasks: ✅
- Comment and communicate in tasks: ✅
- Full-stack auth system: ✅
- Project boards and task cards: ✅
- Backend manages users/projects/tasks/comments: ✅
- Bonus realtime notifications via WebSockets: ✅

## Tech stack

- Frontend: React, TypeScript, Vite, TailwindCSS, Zustand, framer-motion
- Backend: Node.js, Express, TypeScript, TypeORM, SQLite/PostgreSQL, Socket.IO
