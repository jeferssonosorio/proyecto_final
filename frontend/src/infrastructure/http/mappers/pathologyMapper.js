import { Pathology } from '@/domain/Pathology'

export function pathologyFromApi(data) {
  return new Pathology({
    id: data.id,
    name: data.nombre,
  })
}

export function pathologyToApi(pathology) {
  return { nombre: pathology.name }
}
