// src/hooks/useWebSocket.ts
import { useEffect, useState, useRef, useCallback } from 'react';
import { API_CONFIG } from '@/config';
import type { SensorReading } from '@/types';

interface WebSocketMessage {
  type: 'new_reading' | 'pong';
  data?: SensorReading;
  alarm_triggered?: boolean;
  message?: string;
}

export function useWebSocket(onMessage: (data: WebSocketMessage) => void) {
  const [isConnected, setIsConnected] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const connect = useCallback(() => {
    try {
      const ws = new WebSocket(`${API_CONFIG.WS_URL}${API_CONFIG.ENDPOINTS.WEBSOCKET}`);
      
ws.onopen = () => {
  console.log('✅ WebSocket connected');
  setIsConnected(true);
  
  // Send immediate ping to establish connection
  ws.send('ping');
  
  // Then send ping every 30 seconds to keep connection alive
  pingIntervalRef.current = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send('ping');
      console.log('📤 Sent ping');
    }
  }, 30000);
};

      ws.onmessage = (event) => {
        try {
          const message: WebSocketMessage = JSON.parse(event.data);
          if (message.type === 'new_reading') {
            onMessage(message);
          }
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error);
        }
      };

      ws.onerror = (error) => {
        console.error('❌ WebSocket error:', error);
      };

      ws.onclose = () => {
        console.log('🔌 WebSocket disconnected');
        setIsConnected(false);
        
        // Clear ping interval
        if (pingIntervalRef.current) {
          clearInterval(pingIntervalRef.current);
        }
        
        // Reconnect after 5 seconds (increased from 3)
        reconnectTimeoutRef.current = setTimeout(() => {
          console.log('🔄 Attempting to reconnect...');
          connect();
        }, 5000);
      };

      wsRef.current = ws;
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      // Retry connection after 5 seconds
      reconnectTimeoutRef.current = setTimeout(connect, 5000);
    }
  }, [onMessage]);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (pingIntervalRef.current) {
        clearInterval(pingIntervalRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  return { isConnected };
}