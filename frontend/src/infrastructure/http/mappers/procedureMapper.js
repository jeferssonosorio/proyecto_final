import { Procedure } from '@/domain/Procedure'

export function procedureFromApi(data) {
  return new Procedure({
    id: data.id,
    name: data.nombre,
  })
}

export function procedureToApi(procedure) {
  return { nombre: procedure.name }
}
