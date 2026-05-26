<template>
  <nav class="navbar">
    <div class="logo">Práctica 2 - Auth</div>
    <div v-if="auth.isAuthenticated" class="user-menu">
      <span>Hola, {{ auth.user?.name || 'Usuario' }}</span>
      <button @click="handleLogout" :disabled="isLoading">
        {{ isLoading ? 'Saliendo...' : 'Cerrar Sesión' }}
      </button>
    </div>
    <div v-else class="auth-links">
      <router-link to="/login">Login</router-link>
      <router-link to="/register">Registro</router-link>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()
const isLoading = ref(false)

const handleLogout = async () => {
  isLoading.value = true
  await auth.logout()
  isLoading.value = false
  router.push('/login')
}
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #ddd;
}
.user-menu span { margin-right: 15px; font-weight: bold; }
.auth-links a { margin-left: 15px; text-decoration: none; color: #333; }
</style>