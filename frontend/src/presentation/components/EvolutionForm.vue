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
  diagnoses: {
    type: Array,
    default: () => [],
  },
  procedures: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['submit', 'cancel'])

const emptyForm = () => ({
  id: null,
  description: '',
  date: new Date().toISOString().slice(0, 10),
  patientId: '',
  diagnosisId: '',
  procedureIds: [],
})

const form = reactive(emptyForm())

watch(
  () => props.initial,
  (value) => {
    Object.assign(form, emptyForm(), {
      id: value?.id ?? null,
      description: value?.description ?? '',
      date: fromApiDate(value?.date) || new Date().toISOString().slice(0, 10),
      patientId: value?.patientId ?? '',
      diagnosisId: value?.diagnosisId ?? '',
      procedureIds: [...(value?.procedureIds ?? [])],
    })
  },
  { immediate: true },
)

const diagnosesForPatient = computed(() => {
  if (!form.patientId) {
    return []
  }
  return props.diagnoses.filter(
    (diagnosis) => Number(diagnosis.patientId) === Number(form.patientId),
  )
})

watch(
  () => form.patientId,
  () => {
    const valid = diagnosesForPatient.value.some(
      (diagnosis) => Number(diagnosis.id) === Number(form.diagnosisId),
    )
    if (!valid) {
      form.diagnosisId = ''
    }
  },
)

function toggleProcedure(id) {
  const index = form.procedureIds.indexOf(id)
  if (index >= 0) {
    form.procedureIds.splice(index, 1)
  } else {
    form.procedureIds.push(id)
  }
}

function handleSubmit() {
  emit('submit', {
    id: form.id,
    description: form.description,
    date: toApiDate(form.date),
    patientId: Number(form.patientId),
    diagnosisId: Number(form.diagnosisId),
    procedureIds: [...form.procedureIds],
  })
}

function handleCancel() {
  emit('cancel')
}
</script>

<template>
  <form class="form form--grid" @submit.prevent="handleSubmit">
    <label class="form__field form__field--full">
      <span>Descripción de la evolución</span>
      <textarea v-model="form.description" required />
    </label>
    <label class="form__field">
      <span>Fecha</span>
      <input v-model="form.date" type="date" required />
    </label>
    <label class="form__field">
      <span>Paciente</span>
      <select v-model="form.patientId" required>
        <option value="" disabled>Seleccionar paciente</option>
        <option v-for="patient in patients" :key="patient.id" :value="patient.id">
          {{ patient.fullName }} — {{ patient.documentNumber }}
        </option>
      </select>
    </label>
    <label class="form__field">
      <span>Diagnóstico</span>
      <select v-model="form.diagnosisId" required :disabled="!form.patientId">
        <option value="" disabled>Seleccionar diagnóstico</option>
        <option
          v-for="diagnosis in diagnosesForPatient"
          :key="diagnosis.id"
          :value="diagnosis.id"
        >
          {{ diagnosis.date }} (ID {{ diagnosis.id }})
        </option>
      </select>
    </label>
    <fieldset v-if="procedures.length" class="form__field form__field--full">
      <span>Procedimientos realizados</span>
      <div class="checkbox-group">
        <label v-for="procedure in procedures" :key="procedure.id" class="checkbox-item">
          <input
            type="checkbox"
            :checked="form.procedureIds.includes(procedure.id)"
            @change="toggleProcedure(procedure.id)"
          />
          {{ procedure.name }}
        </label>
      </div>
    </fieldset>
    <div class="form__actions">
      <button type="submit" class="btn btn--primary">
        {{ form.id ? 'Actualizar evolución' : 'Registrar evolución' }}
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
