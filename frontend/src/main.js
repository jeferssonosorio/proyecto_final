import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { router } from '@/presentation/router'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'

if (tokenStorage.getToken() && !tokenStorage.getUser()) {
  tokenStorage.clear()
}

const app = createApp(App)
app.use(router)
app.mount('#app')
