import { defineStore } from 'pinia';
import api, { setAuthToken } from '../services/api';

export const useAuthStore = defineStore('auth', {
  state: () => ({ user: null, token: null }),
  actions: {
    async login(email, password) {
      const { data } = await api.post('/auth/login', { email, password });
      this.user = data.user;
      this.token = data.token;
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
      setAuthToken(data.token);
    },
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
      setAuthToken(null);
    },
  },
});
