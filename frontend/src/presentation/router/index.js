import { createRouter, createWebHistory } from 'vue-router'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'
import LoginView from '@/presentation/views/LoginView.vue'
import HomeView from '@/presentation/views/HomeView.vue'
import PatientListView from '@/presentation/views/PatientListView.vue'
import PathologyListView from '@/presentation/views/PathologyListView.vue'
import ProcedureListView from '@/presentation/views/ProcedureListView.vue'
import EvolutionListView from '@/presentation/views/EvolutionListView.vue'
import DiagnosisListView from '@/presentation/views/DiagnosisListView.vue'
import UserListView from '@/presentation/views/UserListView.vue'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guest: true },
  },
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true },
  },
  {
    path: '/patients',
    name: 'patients',
    component: PatientListView,
    meta: { requiresAuth: true },
  },
  {
    path: '/pathologies',
    name: 'pathologies',
    component: PathologyListView,
    meta: { requiresAuth: true },
  },
  {
    path: '/procedures',
    name: 'procedures',
    component: ProcedureListView,
    meta: { requiresAuth: true },
  },
  {
    path: '/evolutions',
    name: 'evolutions',
    component: EvolutionListView,
    meta: { requiresAuth: true },
  },
  {
    path: '/diagnoses',
    name: 'diagnoses',
    component: DiagnosisListView,
    meta: { requiresAuth: true },
  },
  {
    path: '/users',
    name: 'users',
    component: UserListView,
    meta: { requiresAuth: true, requiresStaff: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'login' },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

function routeRequiresAuth(to) {
  return to.matched.some((record) => record.meta.requiresAuth)
}

function routeRequiresStaff(to) {
  return to.matched.some((record) => record.meta.requiresStaff)
}

function routeIsGuest(to) {
  return to.matched.some((record) => record.meta.guest)
}

function hasValidSession() {
  return Boolean(tokenStorage.getToken() && tokenStorage.getUser())
}

function currentUserIsStaff() {
  const user = tokenStorage.getUser()
  return user?.isStaff === true
}

router.beforeEach((to) => {
  const token = tokenStorage.getToken()

  if (routeRequiresAuth(to)) {
    if (!token) {
      return { name: 'login', query: { redirect: to.fullPath } }
    }
    if (!tokenStorage.getUser()) {
      tokenStorage.clear()
      return { name: 'login', query: { redirect: to.fullPath } }
    }
    if (routeRequiresStaff(to) && !currentUserIsStaff()) {
      return { name: 'home' }
    }
    return true
  }

  if (routeIsGuest(to)) {
    if (hasValidSession()) {
      return { name: 'home' }
    }
    if (token) {
      tokenStorage.clear()
    }
    return true
  }

  return true
})
