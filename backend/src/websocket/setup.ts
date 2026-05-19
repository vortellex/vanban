import { Server as SocketServer, Socket } from 'socket.io';

export const setupWebSocket = (io: SocketServer) => {
  io.on('connection', (socket: Socket) => {
    console.log(`✅ User connected: ${socket.id}`);

    socket.on('join-project', (projectId: string) => {
      socket.join(`project:${projectId}`);
      io.to(`project:${projectId}`).emit('user-joined', { userId: socket.id });
    });

    socket.on('task-updated', (data) => {
      io.to(`project:${data.projectId}`).emit('task-updated', data);
    });

    socket.on('task-created', (data) => {
      io.to(`project:${data.projectId}`).emit('task-created', data);
    });

    socket.on('comment-added', (data) => {
      io.to(`project:${data.projectId}`).emit('comment-added', data);
    });

    socket.on('user-presence', (data) => {
      io.to(`project:${data.projectId}`).emit('user-presence', {
        userId: socket.id,
        status: data.status
      });
    });

    socket.on('disconnect', () => {
      console.log(`❌ User disconnected: ${socket.id}`);
    });
  });
};