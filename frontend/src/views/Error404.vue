<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-row>
      <v-col cols="12" class="text-center">
        <h1>404</h1>
        <p>Page Not Found</p>
        <v-btn color="primary" @click="$router.push('/')">Go Home</v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>
