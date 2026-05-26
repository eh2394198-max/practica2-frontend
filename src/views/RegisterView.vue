<template>
  <div class="auth-container">
    <h2>Registro</h2>
    <form @submit.prevent="submitRegister">
      <div>
        <label>Nombre:</label>
        <input type="text" v-model="form.name" required />
      </div>
      <div>
        <label>Email:</label>
        <input type="email" v-model="form.email" required />
      </div>
      <div>
        <label>Contraseña:</label>
        <input type="password" v-model="form.password" required />
      </div>
      <div>
        <label>Confirmar Contraseña:</label>
        <input type="password" v-model="form.password_confirmation" required />
      </div>
      <button type="submit" :disabled="isLoading">
        {{ isLoading ? 'Registrando...' : 'Registrar' }}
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

const form = ref({
  name: '',
  email: '',
  password: '',
  password_confirmation: ''
})
const isLoading = ref(false)

const submitRegister = async () => {
  isLoading.value = true
  try {
    await auth.register(form.value)
    router.push('/dashboard')
  } catch (error) {
    console.error(error)
    alert("Error al registrar usuario. Revisa los datos.")
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-container { max-width: 400px; margin: 2rem auto; padding: 2rem; border: 1px solid #ccc; border-radius: 8px; }
div { margin-bottom: 1rem; }
input { width: 100%; padding: 0.5rem; margin-top: 0.5rem; }
button { width: 100%; padding: 0.7rem; background-color: #28a745; color: white; border: none; cursor: pointer; }
</style>