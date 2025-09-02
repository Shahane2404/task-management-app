import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

interface Notification {
    id: number
    message: string
    read: boolean
    timestamp: Date
}

export const useNotificationStore = defineStore('notificationStore', () => {
    const notifications = ref<Notification[]>([])
    let counter = 0

    /** Add a new notification */
    const addNotification = (message: string) => {
        counter++
        notifications.value.push({
            id: counter,
            message,
            read: false,
            timestamp: new Date()
        })
    }

    /** Mark a single notification as read */
    const markRead = (id: number) => {
        const n = notifications.value.find(n => n.id === id)
        if (n) n.read = true
    }

    /** Mark all notifications as read */
    const markAllRead = () => {
        notifications.value.forEach(n => (n.read = true))
    }

    /** Remove a notification */
    const removeNotification = (id: number) => {
        notifications.value = notifications.value.filter(n => n.id !== id)
    }

    /** Computed: number of unread notifications */
    const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

    /** Computed: latest notifications first */
    const latest = computed(() => [...notifications.value].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime()))

    return {
        notifications,
        addNotification,
        markRead,
        markAllRead,
        removeNotification,
        unreadCount,
        latest
    }
})
