import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useContainer } from '@/presentation/composables/useContainer'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'
import { ApiError } from '@/domain/errors/ApiError'

const currentUser = ref(tokenStorage.getUser())
const initialized = ref(false)

export function useAuth() {
  const container = useContainer()
  const router = useRouter()

  const isAuthenticated = computed(() => Boolean(tokenStorage.getToken()))
  const isStaff = computed(() => currentUser.value?.isStaff === true)

  const displayName = computed(() => {
    if (!currentUser.value) {
      return ''
    }
    const parts = [currentUser.value.firstName, currentUser.value.lastName].filter(Boolean)
    return parts.join(' ') || currentUser.value.username
  })

  async function initializeAuth() {
    if (initialized.value) {
      return
    }
    initialized.value = true

    if (!tokenStorage.getToken()) {
      currentUser.value = null
      return
    }

    currentUser.value = tokenStorage.getUser()

    try {
      currentUser.value = await container.auth.restoreSession.execute()
    } catch {
      tokenStorage.clear()
      currentUser.value = null
      if (router.currentRoute.value.meta.requiresAuth) {
        await router.replace({ name: 'login' })
      }
    }
  }

  async function login(username, password) {
    const session = await container.auth.login.execute(username, password)
    currentUser.value = session.user
    return session
  }

  async function logout() {
    try {
      await container.auth.logout.execute()
    } catch {
      tokenStorage.clear()
    }
    currentUser.value = null
    await router.push({ name: 'login' })
  }

  function resolveLoginError(error) {
    if (error instanceof ApiError && error.status === 401) {
      return 'Usuario o contraseña incorrectos.'
    }
    return error?.message ?? 'No fue posible iniciar sesión.'
  }

  return {
    currentUser,
    isAuthenticated,
    isStaff,
    displayName,
    initialized,
    initializeAuth,
    login,
    logout,
    resolveLoginError,
  }
}
