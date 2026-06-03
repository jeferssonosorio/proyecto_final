import { Evolution } from '@/domain/Evolution'

export function evolutionFromApi(data) {
  return new Evolution({
    id: data.id,
    description: data.descripcion,
    date: data.fecha,
    procedureIds: data.procedimiento ?? [],
    patientId: data.paciente,
    diagnosisId: data.diagnostico,
  })
}

export function evolutionToApi(evolution) {
  return {
    descripcion: evolution.description,
    fecha: evolution.date,
    procedimiento: evolution.procedureIds,
    paciente: evolution.patientId,
    diagnostico: evolution.diagnosisId,
  }
}
