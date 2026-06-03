<script setup>
import { reactive, watch } from 'vue'
import { DOCUMENT_TYPES } from '@/shared/constants/documentTypes'
import { BLOOD_TYPES } from '@/shared/constants/bloodTypes'

const props = defineProps({
  initial: {
    type: Object,
    default: null,
  },
  pathologies: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['submit', 'cancel'])

const emptyForm = () => ({
  id: null,
  firstName: '',
  lastName1: '',
  lastName2: '',
  documentType: 'CC',
  documentNumber: '',
  email: '',
  phone: '',
  address: '',
  bloodType: 'O+',
  height: '',
  weight: '',
  pathologyIds: [],
})

const form = reactive(emptyForm())

watch(
  () => props.initial,
  (value) => {
    Object.assign(form, emptyForm(), {
      id: value?.id ?? null,
      firstName: value?.firstName ?? '',
      lastName1: value?.lastName1 ?? '',
      lastName2: value?.lastName2 ?? '',
      documentType: value?.documentType ?? 'CC',
      documentNumber: value?.documentNumber ?? '',
      email: value?.email ?? '',
      phone: value?.phone ?? '',
      address: value?.address ?? '',
      bloodType: value?.bloodType ?? 'O+',
      height: value?.height ?? '',
      weight: value?.weight ?? '',
      pathologyIds: [...(value?.pathologyIds ?? [])],
    })
  },
  { immediate: true },
)

function togglePathology(id) {
  const index = form.pathologyIds.indexOf(id)
  if (index >= 0) {
    form.pathologyIds.splice(index, 1)
  } else {
    form.pathologyIds.push(id)
  }
}

function handleSubmit() {
  emit('submit', { ...form, pathologyIds: [...form.pathologyIds] })
}

function handleCancel() {
  emit('cancel')
}
</script>

<template>
  <form class="form form--grid" @submit.prevent="handleSubmit">
    <label class="form__field">
      <span>Nombre</span>
      <input v-model="form.firstName" type="text" required maxlength="30" />
    </label>
    <label class="form__field">
      <span>Primer apellido</span>
      <input v-model="form.lastName1" type="text" required maxlength="30" />
    </label>
    <label class="form__field">
      <span>Segundo apellido</span>
      <input v-model="form.lastName2" type="text" maxlength="30" />
    </label>
    <label class="form__field">
      <span>Tipo de documento</span>
      <select v-model="form.documentType" required>
        <option v-for="doc in DOCUMENT_TYPES" :key="doc.value" :value="doc.value">
          {{ doc.label }}
        </option>
      </select>
    </label>
    <label class="form__field">
      <span>Documento</span>
      <input v-model="form.documentNumber" type="text" required maxlength="20" />
    </label>
    <label class="form__field">
      <span>Teléfono</span>
      <input v-model="form.phone" type="tel" required maxlength="15" />
    </label>
    <label class="form__field">
      <span>Correo</span>
      <input v-model="form.email" type="email" />
    </label>
    <label class="form__field">
      <span>Dirección</span>
      <input v-model="form.address" type="text" maxlength="20" />
    </label>
    <label class="form__field">
      <span>Grupo sanguíneo</span>
      <select v-model="form.bloodType" required>
        <option v-for="type in BLOOD_TYPES" :key="type" :value="type">
          {{ type }}
        </option>
      </select>
    </label>
    <label class="form__field">
      <span>Estatura (m)</span>
      <input v-model="form.height" type="number" step="0.01" min="0" required />
    </label>
    <label class="form__field">
      <span>Peso (kg)</span>
      <input v-model="form.weight" type="number" step="0.01" min="0" required />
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
        {{ form.id ? 'Actualizar paciente' : 'Registrar paciente' }}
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
