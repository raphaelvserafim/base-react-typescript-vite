import React, { useEffect, useRef } from 'react';
import Cookies from 'js-cookie';
import { io, Socket } from 'socket.io-client';
import { configs } from '@app/configs';
import { SocketContext } from '@app/context';

export function SocketApp({ children }: { children: React.ReactNode }) {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (socketRef.current?.connected) return;

    const sessionToken = Cookies.get(configs.LOCAL_STORAGE.SESSION);
    if (!sessionToken) {
      console.warn('[SocketApp] No session token found');
      return;
    }

    const socket = io(configs.API_URL, {
      auth: { session: sessionToken },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () =>
      console.info('[SocketApp] Connected with ID:', socket.id)
    );

    socket.on('disconnect', reason =>
      console.info('[SocketApp] Disconnected. Reason:', reason)
    );

    socket.on('connect_error', error =>
      console.error('[SocketApp] Connection error:', error)
    );

    socket.on('auth_success', () =>
      console.info('[SocketApp] Authentication success')
    );

    socket.on('auth_error', error =>
      console.error('[SocketApp] Authentication error:', error)
    );

    return () => {
      if (socketRef.current) {
        socketRef.current.removeAllListeners();
        socketRef.current.disconnect();
        socketRef.current = null;
        console.info('[SocketApp] Socket cleaned up');
      }
    };
  }, []);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current }}>
      {children}
    </SocketContext.Provider>
  );
}