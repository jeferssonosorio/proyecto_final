<script setup>
defineProps({
  message: {
    type: String,
    default: null,
  },
  variant: {
    type: String,
    default: 'info',
    validator: (value) => ['info', 'success', 'error'].includes(value),
  },
})
</script>

<template>
  <p v-if="message" class="alert" :class="`alert--${variant}`">
    {{ message }}
  </p>
</template>

<style scoped>
.alert {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  margin: 0 0 1rem;
  font-size: 0.9rem;
}

.alert--info {
  background: #e8f4fd;
  color: #0c4a6e;
}

.alert--success {
  background: #dcfce7;
  color: #14532d;
}

.alert--error {
  background: #fee2e2;
  color: #7f1d1d;
}
</style>
