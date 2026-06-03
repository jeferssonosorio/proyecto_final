import { UserRepository } from '@/application/ports/UserRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import { userFromApi, userToApi } from '@/infrastructure/http/mappers/userMapper'

export class UserApiRepository extends UserRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.users, {
      fromApi: userFromApi,
      toApi: userToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(user) {
    return this.delegate.save(user)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
