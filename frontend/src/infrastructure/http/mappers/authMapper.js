import { AuthSession } from '@/domain/AuthSession'

export function authSessionFromApi(data) {
  return new AuthSession({
    token: data.token,
    user: {
      id: data.user.id,
      username: data.user.username,
      firstName: data.user.first_name,
      lastName: data.user.last_name,
      email: data.user.email,
      documentNumber: data.user.documento,
      documentType: data.user.tipo_documento_identificacion,
      isStaff: data.user.is_staff ?? false,
    },
  })
}

export function authUserFromApi(data) {
  return {
    id: data.id,
    username: data.username,
    firstName: data.first_name,
    lastName: data.last_name,
    email: data.email,
    documentNumber: data.documento,
    documentType: data.tipo_documento_identificacion,
    isStaff: data.is_staff ?? false,
  }
}
