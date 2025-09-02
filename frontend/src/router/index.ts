import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import Tasks from '@/views/Tasks.vue'
import Users from '@/views/Users.vue'
import Login from '@/views/Login.vue'
import Error404 from '@/views/Error404.vue'
import { useAuthStore } from '@/stores/auth'

const routes = [
  { path: '/', name: 'Login', component: Login, meta: { public: true } },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true },
    children: [
      { path: 'tasks', name: 'Tasks', component: Tasks },
      { path: 'users', name: 'Users', component: Users },
      { path: '', redirect: 'tasks' }
    ]
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: Error404 }
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// 🔒 Global guard
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  // If we have token but no user yet → try fetch
  if (auth.token && !auth.user) {
    try {
      await auth.fetchUser()
    } catch {
      auth.logout()
    }
  }

  if (to.meta.requiresAuth && !auth.token) {
    // save return URL to store (optional)
    auth.returnUrl = to.fullPath
    return next({ name: 'Login' })
  }

  if (to.meta.public && auth.token && to.name === 'Login') {
    // Already logged in → redirect to dashboard
    return next({ name: 'Dashboard' })
  }

  next()
})
