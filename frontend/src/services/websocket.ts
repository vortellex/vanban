import { io, Socket } from 'socket.io-client';

const WS_URL = 'ws://localhost:5000';

let socket: Socket | null = null;

export const initWebSocket = (): Socket => {
  socket = io(WS_URL, {
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('✅ WebSocket connected');
  });

  socket.on('disconnect', () => {
    console.log('❌ WebSocket disconnected');
  });

  return socket;
};

export const getSocket = (): Socket => {
  if (!socket) {
    return initWebSocket();
  }
  return socket;
};

export const joinProject = (projectId: string) => {
  const s = getSocket();
  s.emit('join-project', projectId);
};

export const subscribeToTaskUpdates = (callback: (data: any) => void) => {
  const s = getSocket();
  s.on('task-updated', callback);
  s.on('task-created', callback);
};

export const subscribeToComments = (callback: (data: any) => void) => {
  const s = getSocket();
  s.on('comment-added', callback);
};