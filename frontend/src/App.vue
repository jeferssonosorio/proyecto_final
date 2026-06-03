<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import LoginView from '@/presentation/views/LoginView.vue'
import AppLayout from '@/presentation/components/AppLayout.vue'
import { provideContainer } from '@/presentation/composables/useContainer'

provideContainer()

const route = useRoute()

const isLoginRoute = computed(() => route.name === 'login')
</script>

<template>
  <LoginView v-if="isLoginRoute" />
  <AppLayout v-else>
    <RouterView />
  </AppLayout>
</template>
