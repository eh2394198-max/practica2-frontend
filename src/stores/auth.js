import { defineStore } from 'pinia'
import axios from 'axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async login(credentials) {
      const response = await axios.post('http://localhost/practica2-auth/public/api/login', credentials);
      this.token = response.data.token;
      this.user = response.data.user;
      localStorage.setItem('token', this.token);
    },
    
    async register(data) {
      const response = await axios.post('http://localhost/practica2-auth/public/api/register', data);
      this.token = response.data.token;
      this.user = response.data.user;
      localStorage.setItem('token', this.token);
    },
    
    async logout() {
      try {
        await axios.post('http://localhost/practica2-auth/public/api/logout');
      } catch (error) {
        console.error("Error al cerrar sesión en el servidor", error);
      } finally {
        this.token = null;
        this.user = null;
        localStorage.removeItem('token');
      }
    }
  }
})