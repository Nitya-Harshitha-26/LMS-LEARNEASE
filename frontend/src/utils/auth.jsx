// utils/auth.js
export function getUser() {
  try {
    const stored = localStorage.getItem('user');
    if (!stored || stored === 'undefined') return null;
    return JSON.parse(stored);
  } catch (err) {
    console.warn('Invalid user JSON:', err);
    return null;
  }
}
