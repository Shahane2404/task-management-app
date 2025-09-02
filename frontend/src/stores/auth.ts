import { defineStore } from 'pinia'
import api from '@/services/api'
import { useLoadingStore } from './loading'

interface User {
  id: number
  name: string
  email: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null as User | null,
    returnUrl: null as string | null,
  }),
  actions: {
    async login(email: string, password: string) {
      const loading = useLoadingStore()

      try {
        loading.start()
        const { data } = await api.post('/login', { email, password })
        this.user = data.user
        this.setToken(data.token) // save & apply token
      } catch (err) {
        console.error('Login failed', err)
        throw err
      } finally {
        loading.stop()
      }
    },

    setToken(token: string) {
      this.token = token
      localStorage.setItem('token', token)
      api.defaults.headers.common['Authorization'] = `Bearer ${token}` // ✅ set header
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      delete api.defaults.headers.common['Authorization'] // ✅ remove header
    },

    async fetchUser() {
      const loading = useLoadingStore()

      try {
        loading.start()
        const { data } = await api.get('/user')
        this.user = data
      } catch {
        this.user = null
      } finally {
        loading.stop()
      }
    },

    // ✅ call this on app start (e.g. in main.ts)
    init() {
      if (this.token) {
        api.defaults.headers.common['Authorization'] = `Bearer ${this.token}`
      }
    }
  }
})
