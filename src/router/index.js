import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/peta',
      name: 'peta',
      component: () => import('../views/PetaView.vue'),
    },
    {
      path: '/negara',
      name: 'negara',
      component: () => import('../views/NegaraView.vue'),
    },
    {
      path: '/negara/:id',
      name: 'negara-detail',
      component: () => import('../views/NegaraDetailView.vue'),
    },
    {
      path: '/kontak',
      name: 'kontak',
      component: () => import('../views/KontakView.vue'),
    },
  ],
})

export default router
