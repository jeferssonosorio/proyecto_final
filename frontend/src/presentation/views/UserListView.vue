<script setup>
import { onMounted, ref } from 'vue'
import ResourcePanel from '@/presentation/components/ResourcePanel.vue'
import UserForm from '@/presentation/components/UserForm.vue'
import { useContainer } from '@/presentation/composables/useContainer'
import { useResourceCrud } from '@/presentation/composables/useResourceCrud'
import { useAuth } from '@/presentation/composables/useAuth'

const container = useContainer()
const crud = useResourceCrud(container.users)
const editing = ref(null)
const auth = useAuth()

onMounted(() => crud.loadList())

function startEdit(user) {
  editing.value = { ...user }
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
  if (id === auth.currentUser.value?.id) {
    alert('No puedes eliminar tu propio usuario.')
    return
  }
  if (window.confirm('¿Eliminar este usuario?')) {
    await crud.removeItem(id)
    if (editing.value?.id === id) {
      editing.value = null
    }
  }
}
</script>

<template>
  <ResourcePanel
    title="Usuarios"
    description="Gestión de usuarios del sistema. Solo accesible para administradores."
    :loading="crud.loading.value"
    :error-message="crud.errorMessage.value"
    :success-message="crud.successMessage.value"
  >
    <UserForm :initial="editing" @submit="handleSubmit" @cancel="cancelEdit" />

    <div v-if="crud.items.value.length" class="table-responsive">
      <table class="data-table">
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Documento</th>
            <th>Staff</th>
            <th>Activo</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in crud.items.value" :key="user.id">
            <td>{{ user.username }}</td>
            <td>{{ user.fullName }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.documentNumber }}</td>
            <td>
              <span :class="user.isStaff ? 'badge badge--yes' : 'badge badge--no'">
                {{ user.isStaff ? 'Sí' : 'No' }}
              </span>
            </td>
            <td>
              <span :class="user.isActive ? 'badge badge--yes' : 'badge badge--no'">
                {{ user.isActive ? 'Sí' : 'No' }}
              </span>
            </td>
            <td>
              <div class="table-actions">
                <button type="button" class="btn btn--ghost" @click="startEdit(user)">Editar</button>
                <button
                  type="button"
                  class="btn btn--danger"
                  :disabled="user.id === auth.currentUser.value?.id"
                  @click="handleDelete(user.id)"
                >
                  Eliminar
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-else-if="!crud.loading.value" class="empty-state">No hay usuarios registrados.</p>
  </ResourcePanel>
</template>

<style scoped>
@import '@/presentation/styles/forms.css';

.badge {
  display: inline-block;
  padding: 0.2rem 0.55rem;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge--yes {
  background: #dcfce7;
  color: #15803d;
}

.badge--no {
  background: #f1f5f9;
  color: #64748b;
}
</style>
