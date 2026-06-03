<script setup>
import { onMounted, ref } from 'vue'
import ResourcePanel from '@/presentation/components/ResourcePanel.vue'
import NamedEntityForm from '@/presentation/components/NamedEntityForm.vue'
import { useContainer } from '@/presentation/composables/useContainer'
import { useResourceCrud } from '@/presentation/composables/useResourceCrud'

const container = useContainer()
const crud = useResourceCrud(container.procedures)
const editing = ref(null)

onMounted(() => crud.loadList())

function startEdit(item) {
  editing.value = { id: item.id, name: item.name }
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
  if (window.confirm('¿Eliminar este procedimiento?')) {
    await crud.removeItem(id)
    if (editing.value?.id === id) {
      editing.value = null
    }
  }
}
</script>

<template>
  <ResourcePanel
    title="Procedimientos"
    description="Procedimientos de fisioterapia disponibles para las evoluciones."
    :loading="crud.loading.value"
    :error-message="crud.errorMessage.value"
    :success-message="crud.successMessage.value"
  >
    <NamedEntityForm :initial="editing" @submit="handleSubmit" @cancel="cancelEdit" />

    <div v-if="crud.items.value.length" class="table-responsive">
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in crud.items.value" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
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
    <p v-else-if="!crud.loading.value" class="empty-state">No hay procedimientos registrados.</p>
  </ResourcePanel>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';
</style>
