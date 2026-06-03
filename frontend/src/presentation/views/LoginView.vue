<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/presentation/composables/useAuth'
import AppAlert from '@/presentation/components/AppAlert.vue'

const router = useRouter()
const auth = useAuth()

const form = reactive({
  username: '',
  password: '',
})

const loading = ref(false)
const errorMessage = ref(null)

async function handleSubmit() {
  loading.value = true
  errorMessage.value = null
  try {
    await auth.login(form.username, form.password)
    const redirect = router.currentRoute.value.query.redirect
    await router.push(
      typeof redirect === 'string' && redirect.startsWith('/') ? redirect : { name: 'home' },
    )
  } catch (error) {
    errorMessage.value = auth.resolveLoginError(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <section class="login-card">
      <header class="login-card__header">
        <h1>Physio Story</h1>
        <p>Acceso para fisioterapeutas</p>
      </header>

      <AppAlert :message="errorMessage" variant="error" />

      <form class="login-form" @submit.prevent="handleSubmit">
        <label class="login-form__field">
          <span>Usuario</span>
          <input v-model="form.username" type="text" required autocomplete="username" />
        </label>
        <label class="login-form__field">
          <span>Contraseña</span>
          <input
            v-model="form.password"
            type="password"
            required
            autocomplete="current-password"
          />
        </label>
        <button type="submit" class="login-form__submit" :disabled="loading">
          {{ loading ? 'Ingresando...' : 'Iniciar sesión' }}
        </button>
      </form>
    </section>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 2rem;
  background: linear-gradient(160deg, #ecfdf5, #f1f5f9);
}

.login-card {
  width: 100%;
  max-width: 400px;
  background: #fff;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 12px 40px rgba(15, 118, 110, 0.12);
}

.login-card__header h1 {
  margin: 0;
  color: #134e4a;
  font-size: 1.75rem;
}

.login-card__header p {
  margin: 0.35rem 0 1.5rem;
  color: #64748b;
  font-size: 0.9rem;
}

.login-form {
  display: grid;
  gap: 1rem;
}

.login-form__field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.875rem;
  color: #334155;
}

.login-form__field input {
  padding: 0.6rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font: inherit;
}

.login-form__submit {
  margin-top: 0.5rem;
  padding: 0.65rem 1rem;
  border: none;
  border-radius: 8px;
  background: #0f766e;
  color: #fff;
  font: inherit;
  cursor: pointer;
}

.login-form__submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-form__submit:hover:not(:disabled) {
  background: #115e59;
}

@media (max-width: 480px) {
  .login-page {
    padding: 1rem;
  }

  .login-card {
    padding: 1.5rem 1.25rem;
    border-radius: 12px;
  }

  .login-card__header h1 {
    font-size: 1.5rem;
  }
}
</style>
