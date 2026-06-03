<script setup>
import { computed, reactive, watch } from 'vue'
import { toApiDate, fromApiDate } from '@/shared/utils/dateFormat'

const props = defineProps({
  initial: {
    type: Object,
    default: null,
  },
  patients: {
    type: Array,
    default: () => [],
  },
  pathologies: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['submit', 'cancel'])

const emptyForm = () => ({
  id: null,
  patientId: '',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
  pathologyIds: [],
})

const form = reactive(emptyForm())

watch(
  () => props.initial,
  (value) => {
    Object.assign(form, emptyForm(), {
      id: value?.id ?? null,
      patientId: value?.patientId ?? '',
      date: fromApiDate(value?.date) || new Date().toISOString().slice(0, 10),
      notes: value?.notes ?? '',
      pathologyIds: [...(value?.pathologyIds ?? [])],
    })
  },
  { immediate: true },
)

const patientOptions = computed(() => props.patients)

function togglePathology(id) {
  const index = form.pathologyIds.indexOf(id)
  if (index >= 0) {
    form.pathologyIds.splice(index, 1)
  } else {
    form.pathologyIds.push(id)
  }
}

function handleSubmit() {
  emit('submit', {
    id: form.id,
    patientId: Number(form.patientId),
    date: toApiDate(form.date),
    notes: form.notes || null,
    pathologyIds: [...form.pathologyIds],
  })
}

function handleCancel() {
  emit('cancel')
}
</script>

<template>
  <form class="form form--grid" @submit.prevent="handleSubmit">
    <label class="form__field">
      <span>Paciente</span>
      <select v-model="form.patientId" required>
        <option value="" disabled>Seleccionar paciente</option>
        <option v-for="patient in patientOptions" :key="patient.id" :value="patient.id">
          {{ patient.fullName }} — {{ patient.documentNumber }}
        </option>
      </select>
    </label>
    <label class="form__field">
      <span>Fecha del diagnóstico</span>
      <input v-model="form.date" type="date" required />
    </label>
    <label class="form__field form__field--full">
      <span>Observaciones</span>
      <textarea v-model="form.notes" />
    </label>
    <fieldset v-if="pathologies.length" class="form__field form__field--full">
      <span>Patologías</span>
      <div class="checkbox-group">
        <label v-for="pathology in pathologies" :key="pathology.id" class="checkbox-item">
          <input
            type="checkbox"
            :checked="form.pathologyIds.includes(pathology.id)"
            @change="togglePathology(pathology.id)"
          />
          {{ pathology.name }}
        </label>
      </div>
    </fieldset>
    <div class="form__actions">
      <button type="submit" class="btn btn--primary">
        {{ form.id ? 'Actualizar diagnóstico' : 'Registrar diagnóstico' }}
      </button>
      <button v-if="form.id" type="button" class="btn btn--ghost" @click="handleCancel">
        Cancelar edición
      </button>
    </div>
  </form>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';

.checkbox-group {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  margin-top: 0.35rem;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.875rem;
}
</style>
