<template>
  <v-container fluid class="task-board">
    <!-- Filters -->
    <v-row class="mb-6 filters" align="center">
      <v-col cols="12" md="3">
        <v-select
            v-model="selectedStatus"
            :items="statuses"
            label="Filter by Status"
            clearable
            density="comfortable"
            variant="outlined"
        />
      </v-col>

      <v-col cols="12" md="3">
        <v-select
            v-model="selectedUser"
            :items="userStore.users"
            item-title="name"
            item-value="id"
            label="Filter by Assignee"
            clearable
            density="comfortable"
            variant="outlined"
        />
      </v-col>

      <v-col cols="12" md="6">
        <v-text-field
            v-model="search"
            label="Search by title/description"
            clearable
            density="comfortable"
            variant="outlined"
            prepend-inner-icon="mdi-magnify"
            @update:model-value="handleSearchInput"
        />
      </v-col>
    </v-row>

    <!-- Task Board -->
    <v-row class="task-columns">
      <v-col
          v-for="status in statuses"
          :key="status"
          cols="12"
          md="4"
          class="task-column"
      >
        <v-card class="task-card">
          <v-card-title class="task-header">
            {{ status }}
          </v-card-title>
          <v-divider></v-divider>
          <v-list class="task-list">
            <v-list-item
                v-for="task in filteredTasks(status)"
                :key="task.id"
                class="task-item"
            >
              <v-list-item-content>
                <v-list-item-title class="task-title">
                  {{ task.title }}
                </v-list-item-title>
                <v-list-item-subtitle class="task-subtitle">
                  👤 {{ task.user?.name || 'Unassigned' }}
                </v-list-item-subtitle>
                <v-list-item-subtitle class="task-subtitle">
                  📅 Due: {{ task.due_date || 'N/A' }}
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>

    <!-- Create Task Button -->
    <div class="create-btn">
      <v-btn color="primary" @click="showForm = true" rounded="lg" size="large">
        + Create Task
      </v-btn>
    </div>

    <!-- Task Form Modal -->
    <TaskForm
        v-model:dialog="showForm"
        :users="taskStore.users"
        :statuses="statuses"
        @create-task="taskStore.addTask"
    />
  </v-container>
</template>
<style scoped>
.task-board {
  background: #f9fafb;
  min-height: 100vh;
  padding: 24px;
}

.filters {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.task-columns {
  gap: 16px;
}

.task-column {
  display: flex;
}

.task-card {
  flex: 1;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  transition: transform 0.2s;
}

.task-card:hover {
  transform: translateY(-4px);
}

.task-header {
  font-weight: 600;
  font-size: 18px;
  color: #333;
  background: #f1f5f9;
  border-radius: 16px 16px 0 0;
}

.task-list {
  max-height: 70vh;
  overflow-y: auto;
}

.task-item {
  background: #fff;
  margin: 8px;
  padding: 12px;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  transition: all 0.2s;
}

.task-item:hover {
  background: #f8fafc;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
}

.task-title {
  font-weight: 600;
  font-size: 16px;
  margin-bottom: 4px;
}

.task-subtitle {
  font-size: 13px;
  color: #666;
}

.create-btn {
  display: flex;
  justify-content: center;
  margin-top: 32px;
}
</style>


<script lang="ts" setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useTaskStore } from '@/stores/taskStore'
import { useUserStore } from '@/stores/userStore'
import { useDebounceFn } from '@vueuse/core'
import TaskForm from '@/components/TaskForm.vue'


const taskStore = useTaskStore()
const userStore = useUserStore()

onMounted(() => {
  taskStore.fetchTasks()
  userStore.fetchUsers()
})

const showForm = ref(false)
const search = ref('')
const selectedStatus = ref<string | null>(null)
const selectedUser = ref<number | null>(null)

const statuses = ['Pending', 'In Progress', 'Completed']

const fetchTasks = async (query?: string) => {
  if (query && query.trim() !== '') {
    await taskStore.searchTasks(query) // call search API
  } else {
    await taskStore.fetchTasks() // fetch all tasks
  }
}





// Unified input handler
const handleSearchInput = useDebounceFn(async () => {
  await fetchTasks(search.value)
}, 300)
// Filtering logic
const filteredTasks = (status: string) => {
  return taskStore.tasks.filter(t => {
    const matchesStatus = t.status.name === status
    const matchesFilterStatus = !selectedStatus.value || t.status.name === selectedStatus.value
    const matchesUser = !selectedUser.value || t.user?.id === selectedUser.value

    return matchesStatus && matchesFilterStatus && matchesUser
  })
}
</script>
