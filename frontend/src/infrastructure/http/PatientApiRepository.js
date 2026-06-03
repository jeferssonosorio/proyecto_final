import { PatientRepository } from '@/application/ports/PatientRepository'
import { BaseApiRepository } from '@/infrastructure/http/BaseApiRepository'
import { API_ENDPOINTS } from '@/shared/constants/apiEndpoints'
import { patientFromApi, patientToApi } from '@/infrastructure/http/mappers/patientMapper'

export class PatientApiRepository extends PatientRepository {
  constructor(httpClient) {
    super()
    this.delegate = new BaseApiRepository(httpClient, API_ENDPOINTS.patients, {
      fromApi: patientFromApi,
      toApi: patientToApi,
    })
  }

  findAll() {
    return this.delegate.findAll()
  }

  findById(id) {
    return this.delegate.findById(id)
  }

  save(patient) {
    return this.delegate.save(patient)
  }

  delete(id) {
    return this.delegate.delete(id)
  }
}
