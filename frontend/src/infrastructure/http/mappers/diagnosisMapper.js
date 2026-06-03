import { Diagnosis } from '@/domain/Diagnosis'

export function diagnosisFromApi(data) {
  return new Diagnosis({
    id: data.id,
    patientId: data.paciente,
    date: data.fecha,
    notes: data.observaciones,
    pathologyIds: data.patologias ?? [],
  })
}

export function diagnosisToApi(diagnosis) {
  return {
    paciente: diagnosis.patientId,
    fecha: diagnosis.date,
    observaciones: diagnosis.notes || null,
    patologias: diagnosis.pathologyIds,
  }
}
