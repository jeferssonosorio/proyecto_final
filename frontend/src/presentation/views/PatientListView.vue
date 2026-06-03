<script setup>
import { onMounted, ref } from 'vue'
import ResourcePanel from '@/presentation/components/ResourcePanel.vue'
import PatientForm from '@/presentation/components/PatientForm.vue'
import { useContainer } from '@/presentation/composables/useContainer'
import { useResourceCrud } from '@/presentation/composables/useResourceCrud'

const container = useContainer()
const crud = useResourceCrud(container.patients)
const pathologies = ref([])
const editing = ref(null)

onMounted(async () => {
  await Promise.all([crud.loadList(), loadPathologies()])
})

async function loadPathologies() {
  try {
    pathologies.value = await container.pathologies.list.execute()
  } catch {
    pathologies.value = []
  }
}

function startEdit(patient) {
  editing.value = { ...patient, pathologyIds: [...patient.pathologyIds] }
}

function cancelEdit() {
  editing.value = null
}

async function handleSubmit(props) {
  const saved = await crud.saveItem(props)
  if (saved) {
    editing.value = null
  }
}

async function handleDelete(id) {
  if (window.confirm('¿Eliminar este paciente?')) {
    await crud.removeItem(id)
    if (editing.value?.id === id) {
      editing.value = null
    }
  }
}

function pathologyNames(ids) {
  return ids
    .map((id) => pathologies.value.find((item) => item.id === id)?.name)
    .filter(Boolean)
    .join(', ')
}
</script>

<template>
  <ResourcePanel
    title="Pacientes"
    description="Administra la información personal y clínica de cada paciente."
    :loading="crud.loading.value"
    :error-message="crud.errorMessage.value"
    :success-message="crud.successMessage.value"
  >
    <PatientForm
      :initial="editing"
      :pathologies="pathologies"
      @submit="handleSubmit"
      @cancel="cancelEdit"
    />

    <div v-if="crud.items.value.length" class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Documento</th>
          <th>Nombre</th>
          <th>Teléfono</th>
          <th>Grupo sanguíneo</th>
          <th>Patologías</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="patient in crud.items.value" :key="patient.id">
          <td>{{ patient.documentNumber }}</td>
          <td>{{ patient.fullName }}</td>
          <td>{{ patient.phone }}</td>
          <td>{{ patient.bloodType }}</td>
          <td>{{ pathologyNames(patient.pathologyIds) || '—' }}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn btn--ghost" @click="startEdit(patient)">
                Editar
              </button>
              <button type="button" class="btn btn--danger" @click="handleDelete(patient.id)">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
    <p v-else-if="!crud.loading.value" class="empty-state">No hay pacientes registrados.</p>
  </ResourcePanel>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';
</style>
