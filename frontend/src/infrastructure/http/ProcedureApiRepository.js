import { ProcedureRepository } from '@/application/ports/ProcedureRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import {
  procedureFromApi,
  procedureToApi,
} from '@/infrastructure/http/mappers/procedureMapper'

export class ProcedureApiRepository extends ProcedureRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.procedures, {
      fromApi: procedureFromApi,
      toApi: procedureToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(procedure) {
    return this.delegate.save(procedure)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
