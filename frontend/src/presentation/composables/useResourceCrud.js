import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ApiError } from '@/domain/errors/ApiError'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'

export function useResourceCrud(bundle) {
  const router = useRouter()
  const items = ref([])
  const loading = ref(false)
  const errorMessage = ref(null)
  const successMessage = ref(null)

  function handleUnauthorized(error) {
    if (error instanceof ApiError && error.status === 401) {
      tokenStorage.clear()
      router.push({ name: 'login' })
      return true
    }
    return false
  }

  function clearMessages() {
    errorMessage.value = null
    successMessage.value = null
  }

  function resolveError(error) {
    if (error instanceof ApiError) {
      return error.message
    }
    return error?.message ?? 'Unexpected error'
  }

  async function loadList() {
    loading.value = true
    clearMessages()
    try {
      items.value = await bundle.list.execute()
    } catch (error) {
      if (!handleUnauthorized(error)) {
        errorMessage.value = resolveError(error)
      }
    } finally {
      loading.value = false
    }
  }

  async function saveItem(props) {
    loading.value = true
    clearMessages()
    try {
      await bundle.save.execute(props)
      successMessage.value = 'Registro guardado correctamente'
      await loadList()
      return true
    } catch (error) {
      if (!handleUnauthorized(error)) {
        errorMessage.value = resolveError(error)
      }
      return false
    } finally {
      loading.value = false
    }
  }

  async function removeItem(id) {
    loading.value = true
    clearMessages()
    try {
      await bundle.remove.execute(id)
      successMessage.value = 'Registro eliminado'
      await loadList()
      return true
    } catch (error) {
      if (!handleUnauthorized(error)) {
        errorMessage.value = resolveError(error)
      }
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    items,
    loading,
    errorMessage,
    successMessage,
    loadList,
    saveItem,
    removeItem,
    clearMessages,
  }
}
