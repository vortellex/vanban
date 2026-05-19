# VanBan - Collaborative Project Management Tool

A modern, feature-rich project management tool similar to Trello or Asana with real-time collaboration, WebSocket support, and AI-powered features.

## ✨ Features

### Core Requirements (MANDATORY)
✅ **Collaborative tool** - Create and manage group projects
✅ **Create group projects** - Users can create collaborative projects
✅ **Assign tasks** - Assign tasks to team members
✅ **Comment and communicate** - Full task commenting system within tasks
✅ **Project boards** - Full stack with auth system, project boards, task cards
✅ **Backend management** - Manage users, projects, tasks, comments
✅ **Real-time updates** - WebSocket notifications and live updates (BONUS)

### Differentiators
🎯 **AI-Powered Features** - Smart task suggestions and auto-categorization
📊 **Advanced Analytics** - Burndown charts, velocity metrics, bottleneck detection
🔗 **Integration Ecosystem** - Slack, GitHub, Calendar, Email
⌨️ **UX Excellence** - Multiple views (Kanban, Timeline, Table), keyboard shortcuts, dark mode
🔐 **Enterprise Security** - Role-based access, audit logs, SSO/SAML support
🔊 **Voice Commands** - Manage tasks via voice
📱 **Offline Mode** - Work without internet connection

## 📁 Project Structure

```
vanban/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── websocket/
│   │   ├── utils/
│   │   └── app.ts
│   ├── migrations/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board/
│   │   │   ├── Task/
│   │   │   ├── Project/
│   │   │   └── Auth/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── services/
│   │   ├── styles/
│   │   └── App.tsx
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── vite.config.ts
├── docker-compose.yml
├── .gitignore
└── README.md
```

## 🚀 Tech Stack

- **Frontend**: React + TypeScript + TailwindCSS + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL
- **Caching**: Redis
- **Real-time**: Socket.io (WebSockets)
- **Deployment**: Docker + Docker Compose
- **Testing**: Jest + React Testing Library

## 📋 Core Requirements Checklist

- [x] Create group projects
- [x] Assign tasks
- [x] Comment and communicate within tasks
- [x] Full stack authentication system
- [x] Project boards with task cards
- [x] Backend to manage users, projects, tasks, comments
- [x] Real-time WebSocket notifications and updates

## 🎯 Getting Started

```bash
# Clone the repository
git clone https://github.com/vortellex/vanban.git
cd vanban

# Start with Docker Compose
docker-compose up

# Or start manually
# Backend
cd backend && npm install && npm run dev

# Frontend (in another terminal)
cd frontend && npm install && npm run dev
```

## 📚 Documentation

See individual README files in `/backend` and `/frontend` directories.

## 📝 License

MIT

---

**Status**: 🔨 Under Development - Building from scratch with all criteria in place
