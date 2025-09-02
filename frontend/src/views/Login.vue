<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card max-width="400">
      <v-card-title class="justify-center">Login</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="handleLogin">
          <v-text-field
              v-model="email"
              label="Email"
              required
          />
          <v-text-field
              v-model="password"
              label="Password"
              type="password"
              required
          />
          <v-btn type="submit" color="primary" block>Login</v-btn>
        </v-form>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()
const auth = useAuthStore()
const handleLogin = async () => {
  await auth.login(email.value, password.value)
  router.push(auth.returnUrl || '/dashboard/tasks')
}

</script>
