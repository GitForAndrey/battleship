import { randomUUID } from 'crypto';

const users = new Map();
const sessions = new Map();

// Логін або реєстрація (автоматично)
export const registerUser = (username, password) => {
  
  if (username && username.length < 5) {
    return { success: false, error: 'Ім\'я користувача має бути не менше 5 символів' };
  }
  
  if (password && password.length < 5) {
    return { success: false, error: 'Пароль має бути не менше 5 символів' };
  }
  
  if (users.has(username)) {
    return  { 
    success: true, 
    data:
        { 
          name: username,
          index: userId,
          error: false,
          errorText: '',
        }
  };
  }

  const userId = randomUUID();
  users.set(username, { 
    id: userId,
    username, 
    password 
  });
  
  const newUser = users.get(username)
  return { success: true, id: newUser.id, name: newUser.username , }  
  
};
// Створити сесію
// export const createSession = (ws, userId, username) => {
//   sessions.set(ws, { userId, username });
// };
// // Отримати сесію
// export const getSession = (ws) => {
//   return sessions.get(ws);
// };
// // Видалити сесію
// export const deleteSession = (ws) => {
//   sessions.delete(ws);
// };

// export const getUser = (username) => {
//   const user = users.get(username);
//   return user ? { username: user.username } : null;
// };