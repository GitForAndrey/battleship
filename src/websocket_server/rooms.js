import { randomUUID } from 'crypto';

const rooms = new Map();

export const createRoom = (data) => {
  const roomId = randomUUID();
  rooms.set(roomId, {roomUsers:
     [{
      name: data.username,
      index: data.userId,
    }],
  });
  return rooms.get(roomId);
};

export const updateRoom = () => {
   const allRooms = [];
  for (const [roomId, room] of rooms.entries()) {
    allRooms.push({
      roomId,
      roomUsers: room.roomUsers
    });
  }
  return allRooms;
};