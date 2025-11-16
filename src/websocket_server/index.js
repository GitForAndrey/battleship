import { WebSocketServer } from 'ws';
import { handleMessage, handleDisconnect } from './handlers.js';

export const startSocketServer = (port) => {
  const wss = new WebSocketServer({ port });
  
  wss.on('connection', (ws) => {
   console.log('Новий клієнт підключився');
    
    ws.on('message', (message) => {
      handleMessage(ws, message.toString());
    });
    
    ws.on('close', () => {
      handleDisconnect(ws);
    });
    
    ws.on('error', (error) => {
      console.error('WebSocket помилка:', error);
    });
  });
  
  console.log(`WebSocket сервер запущено на ws://localhost:${port}`);
  
  return wss;
};