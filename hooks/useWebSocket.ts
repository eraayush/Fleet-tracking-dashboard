import { Vehicle } from '@/types';
import { useEffect, useState, useRef } from 'react';

const WEBSOCKET_URL = 'wss://case-study-26cf.onrender.com';

export const useWebSocket = (onMessage: (data: { data: Vehicle[] }) => void) => {
  const [isConnected, setIsConnected] = useState(false);
  const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    const connect = () => {
      ws.current = new WebSocket(WEBSOCKET_URL);

      ws.current.onopen = () => {
        console.log('WebSocket connected');
        setIsConnected(true);
      };

      ws.current.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          onMessage(data);
        } catch (error) {
          console.error('Error parsing WebSocket message:', error);
        }
      };

      ws.current.onclose = () => {
        console.log('WebSocket disconnected. Reconnecting...');
        setIsConnected(false);
        setTimeout(connect, 3000); // Attempt to reconnect after 3 seconds
      };

      ws.current.onerror = (event) => {
        // The 'event' object itself is often a generic Event and not very informative.
        // The browser's developer console will usually have a more detailed
        // message about the actual cause of the WebSocket connection error.
        console.error('A WebSocket error occurred. Check the Network tab or console in your browser developer tools for more details.');
        ws.current?.close();
      };
    };

    connect();

    return () => {
      if (ws.current) {
        ws.current.close();
      }
    };
  }, [onMessage]);

  return { isConnected };
};