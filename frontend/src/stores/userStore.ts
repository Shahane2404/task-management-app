import { defineStore } from 'pinia'
import api from '@/services/api'
import { useLoadingStore } from './loading'


export interface User {
    id: number
    name: string
    is_available: boolean
}

export const useUserStore = defineStore('users', {
    state: () => ({
        users: [] as User[],
    }),
    actions: {
        async fetchUsers() {
            const loading = useLoadingStore()

            try {
                loading.start()
                const { data } = await api.get('/users')
                this.users = data
            } catch (err) {
                console.error('Failed to fetch users', err)
            } finally {
                loading.stop()
            }
        },

        async toggleAvailability(userId: number, is_available: boolean) {
            const loading = useLoadingStore()

            try {
                loading.start()
                await api.patch(`/users/${userId}/toggle`, { is_available: is_available })
                // Update local state
                const user = this.users.find(u => u.id === userId)
                if (user) user.is_available = is_available
            } catch (err) {
                console.error('Failed to toggle availability:', err)
            }finally {
                loading.stop()
            }
        }
    }
})
