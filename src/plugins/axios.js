// src/plugins/axios.js
import axios from 'axios'
import router from '../router' // Importamos el router para poder redirigir

// Configurar la URL base de tu API de Laravel
axios.defaults.baseURL = 'http://localhost/practica2-auth/public/api'

// Interceptor de petición para agregar el token 
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token') 
  if (token) config.headers.Authorization = `Bearer ${token}` 
  return config 
}) 

// Interceptor de respuesta para manejar el error 401 (No autorizado) [cite: 87-88]
axios.interceptors.response.use(
  res => res, 
  err => { 
    if (err.response?.status === 401) { 
      // Si el token es inválido o no hay sesión, mandamos al login
      router.push('/login') 
    } 
    return Promise.reject(err) 
  } 
) 

export default axios