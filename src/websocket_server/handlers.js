import { registerUser, createSession, getSession, deleteSession } from './users.js';
import { findPlayerGame, removePlayerFromGame, getOpponent } from './games.js';
import { updateRoom, createRoom } from './rooms.js';
// Обробка повідомлення
export const handleMessage = (ws, message) => {
  try {
    const data = JSON.parse(message);
    
    if (data.type === 'reg') {
      handleLogin(ws, data);
    } else if (data.type === 'create_room') {
      handleNewGame(ws);
    } else if (data.type === 'game-action') {
      handleGameAction(ws, data);
    } else {
      sendError(ws, 'Невідомий тип повідомлення');
    }
  } catch (error) {
    console.error('Помилка:', error);
    sendError(ws, 'Помилка сервера');
  }
};

const handleLogin = (ws, data) => {
 const userData = JSON.parse(data.data);
  const { name, password } = userData;  
  const result = registerUser(name, password);
  if (result.success) {
    createSession(ws, result.id, result.name);
    ws.send(JSON.stringify({
    type: "reg",
    data: JSON.stringify({              
        name: result.name,
        index: result.id,
        error: false,
        errorText: '',
    }),
    id: 0,
  }));
  
  const updateData = updateRoom();
  ws.send(JSON.stringify({
    type: "update_room",
    data: JSON.stringify(updateData),
    id: 0,
  }));
  } else {
    ws.send(JSON.stringify({
    type: "reg",
    data:JSON.stringify({
        
            name: '',
            index: '',
            error: true,
            errorText: 'Error with user LOGIN',
        }),
    id: 0,
  }));
  }
};

const handleNewGame = (ws) => {
  const session = getSession(ws);
  if (!session) {
    sendError(ws, 'Спочатку увійдіть');
    return;
  }
  const roomData = createRoom(session);

  ws.send(JSON.stringify({
    type: "add_user_to_room",
    data: JSON.stringify({indexRoom:roomData.roomId}),
    id: 0,
  }));
  
  const updateData = updateRoom();
  ws.send(JSON.stringify({
    type: "update_room",
    data: JSON.stringify(updateData),
    id: 0,
  }));
    
  
  // const result = findOrCreateGame(ws);
  
  // if (result.type === 'created') {
  //   // Гру створено - очікуємо
  //   ws.send(JSON.stringify({
  //     type: 'game-created',
  //     gameId: result.gameId,
  //     message: 'Очікуємо другого гравця...'
  //   }));
  // } else if (result.type === 'joined') {
  //   // Приєдналися до гри - починаємо
  //   const player1 = getSession(result.game.players[0]);
  //   const player2 = getSession(result.game.players[1]);
    
  //   result.game.players.forEach((playerWs) => {
  //     playerWs.send(JSON.stringify({
  //       type: 'game-start',
  //       gameId: result.gameId,
  //       players: [player1.username, player2.username],
  //       message: 'Гра починається!'
  //     }));
  //   });
  // }
};

// // 3. ІГРОВА ДІЯ
// const handleGameAction = (ws, data) => {
//   const session = getSession(ws);
  
//   if (!session) {
//     sendError(ws, 'Спочатку увійдіть');
//     return;
//   }
  
//   const playerGame = findPlayerGame(ws);
  
//   if (!playerGame || playerGame.game.status !== 'playing') {
//     sendError(ws, 'Ви не в грі');
//     return;
//   }
  
//   // Знаходимо противника
//   const opponent = getOpponent(ws, playerGame.game);
  
//   if (opponent) {
//     // Відправляємо хід противнику
//     opponent.send(JSON.stringify({
//       type: 'opponent-action',
//       player: session.username,
//       action: data.action
//     }));
//   }
  
//   // Підтвердження відправнику
//   ws.send(JSON.stringify({
//     type: 'action-success',
//     message: 'Хід відправлено'
//   }));
// };

// // Обробка відключення
// export const handleDisconnect = (ws) => {
//   const session = getSession(ws);
  
//   if (session) {
//     console.log(`${session.username} відключився`);
    
//     // Видаляємо з гри та повідомляємо противника
//     const opponent = removePlayerFromGame(ws);
    
//     if (opponent) {
//       opponent.send(JSON.stringify({
//         type: 'opponent-left',
//         message: 'Противник покинув гру'
//       }));
//     }
    
//     deleteSession(ws);
//   }
// };

// // Допоміжні функції
// const sendError = (ws, message) => {
//   ws.send(JSON.stringify({
//     type: 'error',
//     message
//   }));
// };
