import { io, Socket } from 'socket.io-client';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const WS_URL = BASE_URL.replace('/api/v1', '');

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (socket?.connected) return socket;

  const token = (() => {
    try {
      return localStorage.getItem('accessToken');
    } catch {
      return null;
    }
  })();

  socket = io(WS_URL, {
    auth: { token },
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    timeout: 20000,
    transports: ['websocket', 'polling'],
  });

  socket.on('connect_error', (err) => {
    if (err.message === 'Invalid token' || err.message === 'Unauthorized') {
      const refreshToken = (() => {
        try {
          return localStorage.getItem('refreshToken');
        } catch {
          return null;
        }
      })();

      if (refreshToken) {
        fetch(`${BASE_URL}/auth/refresh-token`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        })
          .then((r) => r.json())
          .then((res) => {
            if (res.success) {
              try {
                localStorage.setItem('accessToken', res.data.accessToken);
                localStorage.setItem('refreshToken', res.data.refreshToken);
              } catch {
                /* noop */
              }
              if (socket) {
                socket.auth = { token: res.data.accessToken };
                socket.connect();
              }
            }
          })
          .catch(() => {
            /* refresh failed */
          });
      }
    }
  });

  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export function updateSocketToken(token: string) {
  if (socket) {
    socket.auth = { token };
    if (!socket.connected) {
      socket.connect();
    }
  }
}
