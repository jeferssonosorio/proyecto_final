import { PathologyRepository } from '@/application/ports/PathologyRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import {
  pathologyFromApi,
  pathologyToApi,
} from '@/infrastructure/http/mappers/pathologyMapper'

export class PathologyApiRepository extends PathologyRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.pathologies, {
      fromApi: pathologyFromApi,
      toApi: pathologyToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(pathology) {
    return this.delegate.save(pathology)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
