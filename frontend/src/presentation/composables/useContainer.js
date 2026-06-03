import { inject, provide } from 'vue'
import { createContainer } from '@/infrastructure/di/createContainer'

const CONTAINER_KEY = Symbol('appContainer')

export function provideContainer() {
  const container = createContainer()
  provide(CONTAINER_KEY, container)
  return container
}

export function useContainer() {
  const container = inject(CONTAINER_KEY)
  if (!container) {
    throw new Error('Application container is not available')
  }
  return container
}
