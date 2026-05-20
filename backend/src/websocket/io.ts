import { Server as SocketServer } from 'socket.io';

let io: SocketServer | null = null;

export const setSocketServer = (server: SocketServer) => {
  io = server;
};

export const notifyProject = (projectId: string, event: string, payload: unknown) => {
  io?.to(`project:${projectId}`).emit(event, payload);
};
