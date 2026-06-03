import { AuthRepository } from '@/application/ports/AuthRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import { authSessionFromApi, authUserFromApi } from '@/infrastructure/http/mappers/authMapper'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'

export class AuthApiRepository extends AuthRepository {
  constructor(httpClient) {
    super()
    this.httpClient = httpClient
  }

  async login(username, password) {
    const data = await this.httpClient.post(
      API_ENDPOINTS.login,
      { username, password },
      { skipAuth: true },
    )
    const session = authSessionFromApi(data)
    tokenStorage.setToken(session.token)
    tokenStorage.setUser(session.user)
    return session
  }

  async logout() {
    try {
      await this.httpClient.post(API_ENDPOINTS.logout, {})
    } finally {
      tokenStorage.clear()
    }
  }

  async getCurrentUser() {
    const stored = tokenStorage.getUser()
    const token = tokenStorage.getToken()
    if (!token) {
      return null
    }
    if (stored) {
      return stored
    }
    const data = await this.httpClient.get(API_ENDPOINTS.me)
    const user = authUserFromApi(data)
    tokenStorage.setUser(user)
    return user
  }
}
