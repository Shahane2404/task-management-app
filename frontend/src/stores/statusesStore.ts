// src/stores/statusesStore.ts
import { defineStore } from 'pinia'
import api from '@/services/api'
import { useLoadingStore } from './loading'


export const useStatusesStore = defineStore('statuses', {
    state: () => ({
        statuses: [] as { id: number; name: string }[], // store full objects
    }),
    getters: {
        statusNames: (state) => state.statuses.map(s => s.name), // easy for selects
    },
    actions: {
        async fetchStatuses() {
            const loading = useLoadingStore()

            try {
                loading.start()
                const res = await api.get('/statuses')
                this.statuses = res.data
            } catch (err) {
                console.error('Failed to fetch statuses:', err)
            }
            finally {
                loading.stop()
            }
        }
    }
})
