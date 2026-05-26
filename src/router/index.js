// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('../views/RegisterView.vue')
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: () => import('../views/DashboardView.vue'),
      meta: { requiresAuth: true } // Esta ruta está protegida
    },
    {
      // Redirigir la raíz al dashboard
      path: '/',
      redirect: '/dashboard'
    }
  ]
})

// Guard de navegación 
router.beforeEach((to) => { 
  const auth = useAuthStore() 
  
  // Si la ruta requiere autenticación y el usuario no está logueado... [cite: 101]
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' } 
  } 
}) 

export default router