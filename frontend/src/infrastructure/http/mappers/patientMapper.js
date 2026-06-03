import { Patient } from '@/domain/Patient'

export function patientFromApi(data) {
  return new Patient({
    id: data.id,
    firstName: data.nombre,
    lastName1: data.apellido_1,
    lastName2: data.apellido_2,
    documentType: data.tipo_documento_identificacion,
    documentNumber: data.documento,
    email: data.email,
    phone: data.telefono,
    address: data.direccion,
    bloodType: data.grupo_sanguineo,
    height: data.estatura,
    weight: data.peso,
    pathologyIds: data.patologia ?? [],
  })
}

export function patientToApi(patient) {
  return {
    nombre: patient.firstName,
    apellido_1: patient.lastName1,
    apellido_2: patient.lastName2 || null,
    tipo_documento_identificacion: patient.documentType,
    documento: patient.documentNumber,
    email: patient.email || null,
    telefono: patient.phone,
    direccion: patient.address || null,
    grupo_sanguineo: patient.bloodType,
    estatura: patient.height,
    peso: patient.weight,
    patologia: patient.pathologyIds,
  }
}
