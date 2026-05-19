# VanBan Backend

Backend for VanBan - Collaborative Project Management Tool

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

## API Routes

### Auth
- POST /api/auth/register
- POST /api/auth/login

### Projects
- POST /api/projects
- GET /api/projects
- GET /api/projects/:id
- PUT /api/projects/:id
- POST /api/projects/:id/members

### Tasks
- POST /api/tasks
- GET /api/tasks/project/:projectId
- PUT /api/tasks/:id
- PATCH /api/tasks/:id/assign

### Comments
- POST /api/comments
- GET /api/comments/task/:taskId
- PUT /api/comments/:id
- DELETE /api/comments/:id