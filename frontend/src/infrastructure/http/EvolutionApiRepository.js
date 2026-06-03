import { EvolutionRepository } from '@/application/ports/EvolutionRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import {
  evolutionFromApi,
  evolutionToApi,
} from '@/infrastructure/http/mappers/evolutionMapper'

export class EvolutionApiRepository extends EvolutionRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.evolutions, {
      fromApi: evolutionFromApi,
      toApi: evolutionToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(evolution) {
    return this.delegate.save(evolution)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
