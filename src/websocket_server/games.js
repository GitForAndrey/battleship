import { randomUUID } from 'crypto';

// База ігор: gameId -> { id, players: [ws1, ws2], status }
const games = new Map();

// Знайти гру що очікує або створити нову
export const findOrCreateGame = (ws) => {
  // Шукаємо гру що очікує
  for (const [gameId, game] of games.entries()) {
    
  }
  
  // Не знайшли - створюємо нову
  const gameId = randomUUID();
  
  games.set(gameId, {
    id: gameId,
    players: [ws],
    status: 'waiting'
  });
  
  return {
    type: 'created',
    gameId,
    game: games.get(gameId)
  };
};

// Знайти гру гравця
export const findPlayerGame = (ws) => {
  for (const [gameId, game] of games.entries()) {
    if (game.players.includes(ws)) {
      return { gameId, game };
    }
  }
  return null;
};

// Видалити гравця з гри
export const removePlayerFromGame = (ws) => {
  for (const [gameId, game] of games.entries()) {
    if (game.players.includes(ws)) {
      // Повертаємо іншого гравця (якщо є)
      const otherPlayer = game.players.find(p => p !== ws);
      games.delete(gameId);
      return otherPlayer;
    }
  }
  return null;
};

// Отримати противника
export const getOpponent = (ws, game) => {
  return game.players.find(p => p !== ws);
};