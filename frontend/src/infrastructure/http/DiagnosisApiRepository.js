import { DiagnosisRepository } from '@/application/ports/DiagnosisRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import {
  diagnosisFromApi,
  diagnosisToApi,
} from '@/infrastructure/http/mappers/diagnosisMapper'

export class DiagnosisApiRepository extends DiagnosisRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.diagnoses, {
      fromApi: diagnosisFromApi,
      toApi: diagnosisToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(diagnosis) {
    return this.delegate.save(diagnosis)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
