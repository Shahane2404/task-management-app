<template>
  <v-container>
    <!-- Top Bar -->
    <v-row class="mb-4" align="center" justify="space-between">
      <!-- Tabs -->
      <v-col cols="auto">
        <v-tabs v-model="activeTab" background-color="primary" dark>
          <v-tab
              v-for="(tab, index) in tabs"
              :key="tab.name"
              :value="index"
          >
            {{ tab.label }}
          </v-tab>
        </v-tabs>
      </v-col>

      <!-- Icons (notification + profile) -->
      <v-col cols="auto" class="d-flex align-center">
        <!-- Notification Bell -->
        <v-btn icon @click="showNotif = !showNotif">
          <v-badge :content="notificationStore.unreadCount" color="red" overlap>
            <v-icon>mdi-bell</v-icon>
          </v-badge>
        </v-btn>

        <v-menu v-model="showNotif" offset-y>
          <v-list>
            <v-list-item
                v-for="notif in notificationStore.notifications"
                :key="notif.id"
                @click="notificationStore.markRead(notif.id)"
            >
              <v-list-item-title>{{ notif.message }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>

        <!-- Profile -->
        <v-menu offset-y>
          <template #activator="{ props }">
            <v-btn icon v-bind="props">
              <v-icon>mdi-account-circle</v-icon>
            </v-btn>
          </template>

          <v-list>
            <v-list-item>
              <v-list-item-title>{{ userName }}</v-list-item-title>
            </v-list-item>

            <v-divider />

            <v-list-item @click="logout">
              <v-list-item-title>Logout</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </v-col>
    </v-row>

    <!-- Tab Content -->
    <router-view />
  </v-container>
</template>

<script lang="ts" setup>
import { ref, watch, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotificationStore } from '@/stores/notificationStore'
import { echo } from '@/echo' // Your Laravel Echo setup

const notificationStore = useNotificationStore()
const showNotif = ref(false)
const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// Tabs definition
const tabs = [
  { name: 'tasks', label: 'Tasks', route: '/dashboard/tasks' },
  { name: 'users', label: 'Users', route: '/dashboard/users' },
]

const activeTab = ref(tabs.findIndex(t => route.path.startsWith(t.route)))

// Sync tab with route
watch(activeTab, (index) => {
  const tab = tabs[index]
  if (tab) router.push(tab.route)
})

// Update tab if route changes externally
watch(() => route.path, (newPath) => {
  const index = tabs.findIndex(t => newPath.startsWith(t.route))
  if (index !== -1) activeTab.value = index
})

// Fetch auth user
onMounted(async () => {
  if (!authStore.user) await authStore.fetchUser()

  // Subscribe to Laravel Echo private channel for current user
  if (authStore.user) {
    echo.private(`user.${authStore.user.id}`)
        .listen('TaskAssigned', (e: any) => {
          notificationStore.addNotification(`New task assigned: "${e.title}"`)
        })
  }
})

// Computed user name
const userName = computed(() => authStore.user?.name || 'Unknown')

// Logout
const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>
