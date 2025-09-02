<template>
  <v-dialog v-model="dialog" max-width="600px">
    <v-card>
      <v-card-title>Create Task</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="submit">
          <v-text-field
              v-model="task.title"
              label="Title"
              required
              :loading="submitting"
          />
          <v-textarea
              v-model="task.description"
              label="Description"
              :loading="submitting"
          />
          <v-text-field
              v-model="task.due_date"
              label="Due Date"
              type="date"
              :loading="submitting"
          />

          <v-select
              v-model="task.assigned_user_id"
              :items="users"
              item-title="name"
              item-value="id"
              label="Assigned User"
              :loading="loadingUsers"
              :disabled="loadingUsers || submitting"
          />

          <v-select
              v-model="task.status_id"
              :items="statusesStore.statuses"
              item-title="name"
              item-value="id"
              label="Status"
              :loading="loadingStatuses"
              :disabled="loadingStatuses || submitting"
          />
        </v-form>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn text @click="close" :disabled="submitting">Cancel</v-btn>
        <v-btn color="primary" @click="submit" :loading="submitting">Save</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script lang="ts" setup>
import { ref, watch, computed } from 'vue'
import { useUserStore } from '@/stores/userStore'
import { useStatusesStore } from '@/stores/statusesStore'
import { useNotificationStore } from '@/stores/notificationStore'

// Stores
const userStore = useUserStore()
const statusesStore = useStatusesStore()
const notificationStore = useNotificationStore()

// Dialog prop from parent
const props = defineProps<{ dialog: boolean }>()
const emit = defineEmits(['update:dialog', 'create-task'])
const dialog = ref(props.dialog)

// Loading states
const loadingUsers = ref(false)
const loadingStatuses = ref(false)
const submitting = ref(false)

// Keep dialog reactive
watch(() => props.dialog, val => (dialog.value = val))
watch(dialog, async val => {
  if (val) {
    if (!userStore.users.length) {
      loadingUsers.value = true
      await userStore.fetchUsers()
      loadingUsers.value = false
    }
    if (!statusesStore.statuses.length) {
      loadingStatuses.value = true
      await statusesStore.fetchStatuses()
      loadingStatuses.value = false
    }
  }
})

// Computed lists from stores
const users = computed(() => userStore.users)
const statuses = computed(() => statusesStore.statuses.map(s => s.name))

// Form data
const task = ref({
  title: '',
  description: '',
  due_date: '',
  assigned_user_id: null,
  status_id: null,
})

// Methods
const close = () => emit('update:dialog', false)

const submit = async () => {
  submitting.value = true
  try {
    // Let parent actually call API and return the created task
    const createdTask = await emit('create-task', { ...task.value })

    // Reset form
    task.value = {
      title: '',
      description: '',
      due_date: '',
      assigned_user_id: null,
      status_id: null
    }
    close()

  } catch (err) {
    console.error('Failed to create task:', err)
  } finally {
    submitting.value = false
  }
}

</script>
