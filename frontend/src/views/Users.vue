<template>
  <v-container>
    <v-row>
      <v-col
          v-for="user in users"
          :key="user.id"
          cols="12"
          md="4"
      >
        <v-switch
            :model-value="Boolean(user.is_available)"
        inset
        :label="user.name"
        color="primary"
        @change="val => toggleAvailability(user, val)"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore'

const userStore = useUserStore()
const loading = ref(false)

onMounted(async () => {
  if (!userStore.users.length) {
    loading.value = true
    await userStore.fetchUsers()
    loading.value = false
  }
})

const users = computed(() => userStore.users)

const toggleAvailability = async (user: { id: number; is_available: number }, value: boolean) => {
  loading.value = true
  try {
    await userStore.toggleAvailability(user.id, value) // send boolean
  } finally {
    loading.value = false
  }
}
</script>
