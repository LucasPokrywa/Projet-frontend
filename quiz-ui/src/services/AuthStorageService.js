export default {
  saveToken(token) {
    window.localStorage.setItem('token', token);
  },
  getToken() {
    return window.localStorage.getItem('token');
  },
  clear() {
    window.localStorage.removeItem('token');
  },
};