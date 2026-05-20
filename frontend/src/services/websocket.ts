import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export const initWebSocket = (): Socket => {
  socket = io({
    path: '/socket.io',
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 5,
  });

  socket.on('connect', () => {
    console.log('✅ WebSocket connected');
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
  getSocket().emit('join-project', projectId);
};

export const subscribeToProject = (handlers: {
  onTaskChange?: (data: any) => void;
  onComment?: (data: any) => void;
  onMemberAdded?: (data: any) => void;
}) => {
  const s = getSocket();
  if (handlers.onTaskChange) {
    s.off('task-updated').on('task-updated', handlers.onTaskChange);
    s.off('task-created').on('task-created', handlers.onTaskChange);
  }
  if (handlers.onComment) {
    s.off('comment-added').on('comment-added', handlers.onComment);
  }
  if (handlers.onMemberAdded) {
    s.off('member-added').on('member-added', handlers.onMemberAdded);
  }
};
