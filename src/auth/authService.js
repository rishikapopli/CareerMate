const STORAGE_KEY = 'careermate_users';
const CURRENT_USER_KEY = 'careermate_current_user';

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

export function signupUser(name, email, password) {
  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    return { success: false, error: 'An account with this email already exists.' };
  }
  const user = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2),
    name,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  const { password: _, ...safe } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe));
  return { success: true, user: safe };
}

export function loginUser(email, password) {
  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }
  const { password: _, ...safe } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safe));
  return { success: true, user: safe };
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(CURRENT_USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
