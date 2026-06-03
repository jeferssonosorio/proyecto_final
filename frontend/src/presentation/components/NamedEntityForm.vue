<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  initial: {
    type: Object,
    default: null,
  },
  submitLabel: {
    type: String,
    default: 'Guardar',
  },
})

const emit = defineEmits(['submit', 'cancel'])

const form = reactive({
  id: null,
  name: '',
})

watch(
  () => props.initial,
  (value) => {
    form.id = value?.id ?? null
    form.name = value?.name ?? ''
  },
  { immediate: true },
)

function handleSubmit() {
  emit('submit', { id: form.id, name: form.name })
}

function handleCancel() {
  emit('cancel')
}
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">
    <label class="form__field">
      <span>Nombre</span>
      <input v-model="form.name" type="text" required maxlength="50" />
    </label>
    <div class="form__actions">
      <button type="submit" class="btn btn--primary">{{ submitLabel }}</button>
      <button v-if="form.id" type="button" class="btn btn--ghost" @click="handleCancel">
        Cancelar edición
      </button>
    </div>
  </form>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';
</style>
