<template>
  <div class="auth-container">
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="submitLogin">
      <div>
        <label>Email:</label>
        <input type="email" v-model="form.email" required />
      </div>
      <div>
        <label>Contraseña:</label>
        <input type="password" v-model="form.password" required />
      </div>
      <p v-if="errorMessage" class="error">{{ errorMessage }}</p>
      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Cargando...' : 'Entrar' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const form = ref({ email: '', password: '' })
const isLoading = ref(false)
const errorMessage = ref('')

const submitLogin = async () => {
  isLoading.value = true
  errorMessage.value = ''
  try {
    await auth.login(form.value)
    router.push('/dashboard')
  } catch (error) {
    if (error.response?.status === 401) {
      errorMessage.value = error.response.data.message || 'Credenciales incorrectas'
    } else {
      errorMessage.value = 'Ocurrió un error en el servidor.'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-container { max-width: 400px; margin: 2rem auto; padding: 2rem; border: 1px solid #ccc; border-radius: 8px; }
div { margin-bottom: 1rem; }
input { width: 100%; padding: 0.5rem; margin-top: 0.5rem; }
.error { color: red; font-size: 0.9rem; }
button { width: 100%; padding: 0.7rem; background-color: #007bff; color: white; border: none; cursor: pointer; }
button:disabled { background-color: #a0c4ff; }
</style>