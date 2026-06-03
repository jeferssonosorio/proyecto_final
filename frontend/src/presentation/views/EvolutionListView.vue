<script setup>
import { computed, onMounted, ref } from 'vue'
import ResourcePanel from '@/presentation/components/ResourcePanel.vue'
import EvolutionForm from '@/presentation/components/EvolutionForm.vue'
import { useContainer } from '@/presentation/composables/useContainer'
import { useResourceCrud } from '@/presentation/composables/useResourceCrud'

const container = useContainer()
const crud = useResourceCrud(container.evolutions)
const patients = ref([])
const diagnoses = ref([])
const procedures = ref([])
const editing = ref(null)

const patientsById = computed(() =>
  Object.fromEntries(patients.value.map((patient) => [patient.id, patient])),
)

onMounted(async () => {
  await Promise.all([crud.loadList(), loadReferences()])
})

async function loadReferences() {
  try {
    const [patientList, diagnosisList, procedureList] = await Promise.all([
      container.patients.list.execute(),
      container.diagnoses.list.execute(),
      container.procedures.list.execute(),
    ])
    patients.value = patientList
    diagnoses.value = diagnosisList
    procedures.value = procedureList
  } catch {
    patients.value = []
    diagnoses.value = []
    procedures.value = []
  }
}

function startEdit(evolution) {
  editing.value = {
    ...evolution,
    procedureIds: [...evolution.procedureIds],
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
  if (window.confirm('¿Eliminar esta evolución?')) {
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

function procedureLabels(ids) {
  return ids
    .map((id) => procedures.value.find((item) => item.id === id)?.name)
    .filter(Boolean)
    .join(', ')
}
</script>

<template>
  <ResourcePanel
    title="Evoluciones"
    description="Seguimiento clínico de cada paciente según su diagnóstico."
    :loading="crud.loading.value"
    :error-message="crud.errorMessage.value"
    :success-message="crud.successMessage.value"
  >
    <EvolutionForm
      :initial="editing"
      :patients="patients"
      :diagnoses="diagnoses"
      :procedures="procedures"
      @submit="handleSubmit"
      @cancel="cancelEdit"
    />

    <div v-if="crud.items.value.length" class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>Fecha</th>
          <th>Paciente</th>
          <th>Diagnóstico</th>
          <th>Descripción</th>
          <th>Procedimientos</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="evolution in crud.items.value" :key="evolution.id">
          <td>{{ evolution.date }}</td>
          <td>{{ patientLabel(evolution.patientId) }}</td>
          <td>{{ evolution.diagnosisId }}</td>
          <td>{{ evolution.description }}</td>
          <td>{{ procedureLabels(evolution.procedureIds) || '—' }}</td>
          <td>
            <div class="table-actions">
              <button type="button" class="btn btn--ghost" @click="startEdit(evolution)">
                Editar
              </button>
              <button type="button" class="btn btn--danger" @click="handleDelete(evolution.id)">
                Eliminar
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
    <p v-else-if="!crud.loading.value" class="empty-state">No hay evoluciones registradas.</p>
  </ResourcePanel>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';
</style>
