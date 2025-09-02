<template>
  <v-app>
    <v-progress-linear
        v-if="loadingStore.loading"
        indeterminate
        color="primary"
        height="4"
        absolute
        top
    ></v-progress-linear>

    <router-view />
  </v-app>
</template>

<script lang="ts" setup>
import { useLoadingStore } from '@/stores/loading'

const loadingStore = useLoadingStore()
</script>
