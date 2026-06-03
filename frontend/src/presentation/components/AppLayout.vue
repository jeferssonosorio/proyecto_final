<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuth } from '@/presentation/composables/useAuth'

const auth = useAuth()

onMounted(() => {
  auth.initializeAuth()
})

const navItems = [
  { to: { name: 'home' }, label: 'Inicio' },
  { to: { name: 'patients' }, label: 'Pacientes' },
  { to: { name: 'diagnoses' }, label: 'Diagnósticos' },
  { to: { name: 'evolutions' }, label: 'Evoluciones' },
  { to: { name: 'procedures' }, label: 'Procedimientos' },
  { to: { name: 'pathologies' }, label: 'Patologías' },
]
</script>

<template>
  <div class="layout">
    <header class="layout__header">
      <div class="layout__top">
        <div class="layout__brand">
          <h1>Physio Story</h1>
          <p>Historia clínica de fisioterapia</p>
        </div>
        <div class="layout__user">
          <span>{{ auth.displayName || 'Fisioterapeuta' }}</span>
          <button type="button" class="layout__logout" @click="auth.logout">Cerrar sesión</button>
        </div>
      </div>
      <nav class="layout__nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="layout__link"
          active-class="layout__link--active"
        >
          {{ item.label }}
        </RouterLink>
        <RouterLink
          v-if="auth.isStaff.value"
          :to="{ name: 'users' }"
          class="layout__link layout__link--admin"
          active-class="layout__link--active"
        >
          Usuarios
        </RouterLink>
      </nav>
    </header>
    <main class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout__header {
  background: linear-gradient(135deg, #0f766e, #115e59);
  color: #fff;
  padding: 1.25rem 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.12);
}

.layout__top {
  display: flex;
  flex-wrap: nowrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.layout__brand {
  min-width: 0;
  flex: 1 1 auto;
}

.layout__brand h1 {
  margin: 0;
  font-size: 1.5rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.layout__brand p {
  margin: 0.25rem 0 0;
  opacity: 0.9;
  font-size: 0.875rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.layout__user {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  flex: 0 0 auto;
}

.layout__user span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 180px;
}

.layout__logout {
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: transparent;
  color: #fff;
  padding: 0.35rem 0.75rem;
  border-radius: 8px;
  cursor: pointer;
  font: inherit;
  white-space: nowrap;
}

.layout__logout:hover {
  background: rgba(255, 255, 255, 0.15);
}

.layout__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-top: 1rem;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: 0.1rem;
}

.layout__link {
  color: #ccfbf1;
  text-decoration: none;
  padding: 0.4rem 0.85rem;
  border-radius: 999px;
  font-size: 0.875rem;
  transition: background 0.15s;
  white-space: nowrap;
}

.layout__link:hover,
.layout__link--active {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

.layout__link--admin {
  color: #fde68a;
  border: 1px solid rgba(253, 230, 138, 0.4);
}

.layout__link--admin:hover,
.layout__link--admin.layout__link--active {
  background: rgba(253, 230, 138, 0.2);
  color: #fef3c7;
}

.layout__main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  box-sizing: border-box;
}

/* ── Responsive ─────────────────────────────────────── */

@media (max-width: 640px) {
  .layout__header {
    padding: 0.9rem 1rem;
  }

  .layout__brand h1 {
    font-size: 1.2rem;
  }

  .layout__brand p {
    font-size: 0.8rem;
  }

  .layout__user {
    font-size: 0.8rem;
  }

  .layout__user span {
    max-width: 120px;
  }

  .layout__nav {
    margin-top: 0.75rem;
    gap: 0.3rem;
  }

  .layout__link {
    font-size: 0.8rem;
    padding: 0.35rem 0.65rem;
  }

  .layout__main {
    padding: 1rem;
  }
}

@media (max-width: 400px) {
  .layout__brand p {
    display: none;
  }

  .layout__user span {
    display: none;
  }
}
</style>
