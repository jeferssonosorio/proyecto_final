<script setup>
import { computed, onMounted, ref } from 'vue'
import ResourcePanel from '@/presentation/components/ResourcePanel.vue'
import DiagnosisForm from '@/presentation/components/DiagnosisForm.vue'
import { useContainer } from '@/presentation/composables/useContainer'
import { useResourceCrud } from '@/presentation/composables/useResourceCrud'

const container = useContainer()
const crud = useResourceCrud(container.diagnoses)
const patients = ref([])
const pathologies = ref([])
const editing = ref(null)

const patientsById = computed(() =>
  Object.fromEntries(patients.value.map((patient) => [patient.id, patient])),
)

onMounted(async () => {
  await Promise.all([crud.loadList(), loadReferences()])
})

async function loadReferences() {
  try {
    const [patientList, pathologyList] = await Promise.all([
      container.patients.list.execute(),
      container.pathologies.list.execute(),
    ])
    patients.value = patientList
    pathologies.value = pathologyList
  } catch {
    patients.value = []
    pathologies.value = []
  }
}

function startEdit(item) {
  editing.value = {
    ...item,
    pathologyIds: [...item.pathologyIds],
  }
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
  if (window.confirm('¿Eliminar este diagnóstico?')) {
    await crud.removeItem(id)
    if (editing.value?.id === id) {
      editing.value = null
    }
  }
}

function patientLabel(patientId) {
  const patient = patientsById.value[patientId]
  return patient ? patient.fullName : patientId
}

function pathologyLabels(ids) {
  return ids
    .map((id) => pathologies.value.find((item) => item.id === id)?.name)
    .filter(Boolean)
    .join(', ')
}
</script>

<template>
  <ResourcePanel
    title="Diagnósticos"
    description="Registro de diagnósticos asociados a cada paciente."
    :loading="crud.loading.value"
    :error-message="crud.errorMessage.value"
    :success-message="crud.successMessage.value"
  >
    <DiagnosisForm
      :initial="editing"
      :patients="patients"
      :pathologies="pathologies"
      @submit="handleSubmit"
      @cancel="cancelEdit"
    />

    <div v-if="crud.items.value.length" class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Paciente</th>
          <th>Patologías</th>
          <th>Observaciones</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in crud.items.value" :key="item.id">
          <td>{{ item.date }}</td>
          <td>{{ patientLabel(item.patientId) }}</td>
          <td>{{ pathologyLabels(item.pathologyIds) || '—' }}</td>
          <td>{{ item.notes || '—' }}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn btn--ghost" @click="startEdit(item)">Editar</button>
              <button type="button" class="btn btn--danger" @click="handleDelete(item.id)">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
    <p v-else-if="!crud.loading.value" class="empty-state">No hay diagnósticos registrados.</p>
  </ResourcePanel>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';
</style>
