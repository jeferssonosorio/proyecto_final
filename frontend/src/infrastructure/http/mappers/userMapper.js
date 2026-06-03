import { User } from '@/domain/User'

export function userFromApi(data) {
  return new User({
    id: data.id,
    username: data.username,
    firstName: data.first_name,
    lastName: data.last_name,
    email: data.email,
    documentNumber: data.documento,
    documentType: data.tipo_documento_identificacion,
    isStaff: data.is_staff ?? false,
    isActive: data.is_active ?? true,
  })
}

export function userToApi(user) {
  const payload = {
    username: user.username,
    first_name: user.firstName,
    last_name: user.lastName,
    email: user.email,
    documento: user.documentNumber,
    tipo_documento_identificacion: user.documentType,
    is_staff: user.isStaff,
    is_active: user.isActive,
  }
  if (user.password) {
    payload.password = user.password
  }
  return payload
}
