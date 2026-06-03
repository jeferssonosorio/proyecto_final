<script setup>
import AppAlert from '@/presentation/components/AppAlert.vue'

defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  loading: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: null,
  },
  successMessage: {
    type: String,
    default: null,
  },
})
</script>

<template>
  <section class="panel">
    <header class="panel__header">
      <h2>{{ title }}</h2>
      <p v-if="description">{{ description }}</p>
    </header>

    <AppAlert :message="errorMessage" variant="error" />
    <AppAlert :message="successMessage" variant="success" />
    <p v-if="loading" class="panel__loading">Cargando...</p>

    <slot />
  </section>
</template>

<style scoped>
.panel__header h2 {
  margin: 0 0 0.35rem;
  color: #134e4a;
}

.panel__header p {
  margin: 0 0 1.25rem;
  color: #64748b;
  font-size: 0.9rem;
}

.panel__loading {
  color: #64748b;
  font-style: italic;
}
</style>
