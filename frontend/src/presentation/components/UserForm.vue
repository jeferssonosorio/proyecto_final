<script setup>
import { reactive, watch } from 'vue'
import { DOCUMENT_TYPES } from '@/shared/constants/documentTypes'

const props = defineProps({
  initial: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['submit', 'cancel'])

const emptyForm = () => ({
  id: null,
  username: '',
  firstName: '',
  lastName: '',
  email: '',
  documentNumber: '',
  documentType: 'CC',
  isStaff: false,
  isActive: true,
  password: '',
  confirmPassword: '',
})

const form = reactive(emptyForm())
const passwordError = reactive({ message: '' })

watch(
  () => props.initial,
  (value) => {
    Object.assign(form, emptyForm(), {
      id: value?.id ?? null,
      username: value?.username ?? '',
      firstName: value?.firstName ?? '',
      lastName: value?.lastName ?? '',
      email: value?.email ?? '',
      documentNumber: value?.documentNumber ?? '',
      documentType: value?.documentType ?? 'CC',
      isStaff: value?.isStaff ?? false,
      isActive: value?.isActive ?? true,
      password: '',
      confirmPassword: '',
    })
    passwordError.message = ''
  },
  { immediate: true },
)

function handleSubmit() {
  passwordError.message = ''

  if (!form.id && !form.password) {
    passwordError.message = 'La contraseña es obligatoria al crear un usuario.'
    return
  }

  if (form.password && form.password !== form.confirmPassword) {
    passwordError.message = 'Las contraseñas no coinciden.'
    return
  }

  const payload = {
    id: form.id,
    username: form.username,
    firstName: form.firstName,
    lastName: form.lastName,
    email: form.email,
    documentNumber: form.documentNumber,
    documentType: form.documentType,
    isStaff: form.isStaff,
    isActive: form.isActive,
  }
  if (form.password) {
    payload.password = form.password
  }

  emit('submit', payload)
}

function handleCancel() {
  emit('cancel')
}
</script>

<template>
  <form class="form form--grid" @submit.prevent="handleSubmit">
    <label class="form__field">
      <span>Usuario</span>
      <input v-model="form.username" type="text" required maxlength="150" />
    </label>
    <label class="form__field">
      <span>Nombre</span>
      <input v-model="form.firstName" type="text" maxlength="150" />
    </label>
    <label class="form__field">
      <span>Apellido</span>
      <input v-model="form.lastName" type="text" maxlength="150" />
    </label>
    <label class="form__field">
      <span>Correo electrónico</span>
      <input v-model="form.email" type="email" required />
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
      <span>{{ form.id ? 'Nueva contraseña (dejar vacío para no cambiar)' : 'Contraseña' }}</span>
      <input v-model="form.password" type="password" :required="!form.id" autocomplete="new-password" />
    </label>
    <label class="form__field">
      <span>Confirmar contraseña</span>
      <input v-model="form.confirmPassword" type="password" :required="!form.id" autocomplete="new-password" />
    </label>
    <p v-if="passwordError.message" class="form__error">{{ passwordError.message }}</p>
    <div class="form__field form__field--full form__switches">
      <label class="switch-item">
        <input v-model="form.isStaff" type="checkbox" />
        <span>Administrador (staff)</span>
      </label>
      <label class="switch-item">
        <input v-model="form.isActive" type="checkbox" />
        <span>Usuario activo</span>
      </label>
    </div>
    <div class="form__actions">
      <button type="submit" class="btn btn--primary">
        {{ form.id ? 'Actualizar usuario' : 'Crear usuario' }}
      </button>
      <button v-if="form.id" type="button" class="btn btn--ghost" @click="handleCancel">
        Cancelar edición
      </button>
    </div>
  </form>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';

.form__error {
  grid-column: 1 / -1;
  color: #b91c1c;
  font-size: 0.85rem;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
  margin: 0;
}

.form__switches {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.switch-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #334155;
  cursor: pointer;
  user-select: none;
}

.switch-item input[type='checkbox'] {
  width: 1rem;
  height: 1rem;
  cursor: pointer;
}
</style>
