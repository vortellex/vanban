import express, { Express } from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { AppDataSource } from './config/database';
import { setSocketServer } from './websocket/io';
import { setupWebSocket } from './websocket/setup';
import authRoutes from './routes/auth';
import projectRoutes from './routes/projects';
import taskRoutes from './routes/tasks';
import commentRoutes from './routes/comments';
import userRoutes from './routes/users';
import { authenticate } from './middleware/auth';

dotenv.config();

const app: Express = express();
const httpServer = createServer(app);
const io = new SocketServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true,
  },
});

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  })
);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date(), database: AppDataSource.isInitialized });
});

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('❌ Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;

async function start() {
  const dataDir = path.join(__dirname, '../data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  await AppDataSource.initialize();
  console.log('✅ Database connected');

  setSocketServer(io);
  setupWebSocket(io);

  app.use('/api/auth', authRoutes);
  app.use('/api/users', authenticate, userRoutes);
  app.use('/api/projects', authenticate, projectRoutes);
  app.use('/api/tasks', authenticate, taskRoutes);
  app.use('/api/comments', authenticate, commentRoutes);

  httpServer.listen(PORT, () => {
    console.log(`🚀 VanBan Backend running on http://localhost:${PORT}`);
    console.log(`🔌 WebSocket ready at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});

export { app, io };
