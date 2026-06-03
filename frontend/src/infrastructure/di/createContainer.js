import { Patient } from '@/domain/Patient'
import { Pathology } from '@/domain/Pathology'
import { Procedure } from '@/domain/Procedure'
import { Evolution } from '@/domain/Evolution'
import { Diagnosis } from '@/domain/Diagnosis'
import { User } from '@/domain/User'
import { HttpClient } from '@/infrastructure/http/HttpClient'
import { AuthApiRepository } from '@/infrastructure/http/AuthApiRepository'
import { PatientApiRepository } from '@/infrastructure/http/PatientApiRepository'
import { PathologyApiRepository } from '@/infrastructure/http/PathologyApiRepository'
import { ProcedureApiRepository } from '@/infrastructure/http/ProcedureApiRepository'
import { EvolutionApiRepository } from '@/infrastructure/http/EvolutionApiRepository'
import { DiagnosisApiRepository } from '@/infrastructure/http/DiagnosisApiRepository'
import { UserApiRepository } from '@/infrastructure/http/UserApiRepository'
import { Login } from '@/application/useCases/auth/Login'
import { Logout } from '@/application/useCases/auth/Logout'
import { RestoreSession } from '@/application/useCases/auth/RestoreSession'
import {
  ListResources,
  GetResourceById,
  SaveResource,
  DeleteResource,
} from '@/application/useCases/ResourceUseCases'

function buildResourceBundle(repository, EntityClass) {
  return {
    list: new ListResources(repository),
    getById: new GetResourceById(repository),
    save: new SaveResource(repository, EntityClass),
    remove: new DeleteResource(repository),
  }
}

export function createContainer() {
  const httpClient = new HttpClient()
  const authRepository = new AuthApiRepository(httpClient)

  const patientRepository = new PatientApiRepository(httpClient)
  const pathologyRepository = new PathologyApiRepository(httpClient)
  const procedureRepository = new ProcedureApiRepository(httpClient)
  const evolutionRepository = new EvolutionApiRepository(httpClient)
  const diagnosisRepository = new DiagnosisApiRepository(httpClient)
  const userRepository = new UserApiRepository(httpClient)

  return {
    auth: {
      login: new Login(authRepository),
      logout: new Logout(authRepository),
      restoreSession: new RestoreSession(authRepository),
    },
    patients: buildResourceBundle(patientRepository, Patient),
    pathologies: buildResourceBundle(pathologyRepository, Pathology),
    procedures: buildResourceBundle(procedureRepository, Procedure),
    evolutions: buildResourceBundle(evolutionRepository, Evolution),
    diagnoses: buildResourceBundle(diagnosisRepository, Diagnosis),
    users: buildResourceBundle(userRepository, User),
    repositories: {
      patients: patientRepository,
      pathologies: pathologyRepository,
      procedures: procedureRepository,
      evolutions: evolutionRepository,
      diagnoses: diagnosisRepository,
      users: userRepository,
    },
  }
}
