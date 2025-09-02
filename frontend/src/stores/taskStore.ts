import { defineStore } from 'pinia'
import api from '@/services/api'
import { useLoadingStore } from './loading'


interface User {
    id: number
    name: string
}

interface Task {
    id: number
    title: string
    description?: string
    dueDate?: string
    assignee?: User
    status: string
}

export const useTaskStore = defineStore('tasks', {
    state: () => ({
        tasks: [] as Task[],
    }),
    actions: {
        async searchTasks(query: string) {
            const loading = useLoadingStore()
            try {
                const res = await api.get('/tasks/search', { params: { query: query } })
                this.tasks = res.data
            } catch (err) {
                console.error('Search failed:', err)
            }
            finally {
                loading.stop()
            }
        },
        async fetchTasks() {
            const loading = useLoadingStore()

            try {
                loading.start()
                const { data } = await api.get('/tasks')
                this.tasks = data
            } catch (err) {
                console.error('Failed to fetch tasks', err)
            } finally {
                loading.stop()
            }
        },

        async addTask(task: Task) {
            const loading = useLoadingStore()

            try {
                loading.start()
                const { data } = await api.post('/tasks', task)
                this.tasks.push(data)
            } catch (err) {
                console.error('Failed to add task', err)
            } finally {
                loading.stop()
            }
        },

        async updateTask(task: Task) {
            const loading = useLoadingStore()

            try {
                loading.start()
                const { data } = await api.put(`/tasks/${task.id}`, task)
                const index = this.tasks.findIndex(t => t.id === task.id)
                if (index !== -1) this.tasks[index] = data
            } catch (err) {
                console.error('Failed to update task', err)
            } finally {
                loading.stop()
            }
        },

        async deleteTask(taskId: number) {
            const loading = useLoadingStore()

            try {
                loading.start()
                await api.delete(`/tasks/${taskId}`)
                this.tasks = this.tasks.filter(t => t.id !== taskId)
            } catch (err) {
                console.error('Failed to delete task', err)
            } finally {
                loading.stop()
            }
        }
    }
})
