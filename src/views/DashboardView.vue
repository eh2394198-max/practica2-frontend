<template>
  <div class="dashboard">
    <h1>Panel de Control</h1>
    <div v-if="auth.user" class="user-info">
      <p><strong>ID:</strong> {{ auth.user.id }}</p>
      <p><strong>Nombre:</strong> {{ auth.user.name }}</p>
      <p><strong>Email:</strong> {{ auth.user.email }}</p>
      <p><strong>Registrado:</strong> {{ new Date(auth.user.created_at).toLocaleDateString() }}</p>
    </div>
    <div v-else>
      <p>Cargando información del usuario...</p>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import axios from 'axios'
import { onMounted } from 'vue'

const auth = useAuthStore()

onMounted(async () => {
  if (!auth.user && auth.isAuthenticated) {
    try {
      const response = await axios.get('/me')
      auth.user = response.data
    } catch (error) {
      console.error("Error obteniendo perfil", error)
    }
  }
})
</script>

<style scoped>
.dashboard { padding: 2rem; max-width: 800px; margin: 0 auto; }
.user-info { background: #e9ecef; padding: 1.5rem; border-radius: 8px; margin-top: 1rem; }
</style>