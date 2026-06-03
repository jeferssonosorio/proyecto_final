import { describe, it, expect } from 'vitest'
import { diagnosisFromApi, diagnosisToApi } from '@/infrastructure/http/mappers/diagnosisMapper'
import { Diagnosis } from '@/domain/Diagnosis'

describe('diagnosisMapper', () => {
  describe('diagnosisFromApi', () => {
    it('maps API fields to Diagnosis entity', () => {
      const data = {
        id: 10,
        paciente: 3,
        fecha: '15/06/2024',
        observaciones: 'Sin novedades',
        patologias: [1, 2],
      }
      const result = diagnosisFromApi(data)
      expect(result).toBeInstanceOf(Diagnosis)
      expect(result.id).toBe(10)
      expect(result.patientId).toBe(3)
      expect(result.date).toBe('15/06/2024')
      expect(result.notes).toBe('Sin novedades')
      expect(result.pathologyIds).toEqual([1, 2])
    })

    it('defaults pathologyIds to empty array when missing', () => {
      const result = diagnosisFromApi({ id: 1, paciente: 1, fecha: '01/01/2024' })
      expect(result.pathologyIds).toEqual([])
    })

    it('maps null observaciones to null', () => {
      const result = diagnosisFromApi({ id: 1, paciente: 1, fecha: '01/01/2024', observaciones: null, patologias: [] })
      expect(result.notes).toBeNull()
    })
  })

  describe('diagnosisToApi', () => {
    it('maps Diagnosis entity to API payload', () => {
      const diagnosis = new Diagnosis({
        id: 5,
        patientId: 2,
        date: '2024-06-15',
        notes: 'Observación',
        pathologyIds: [3, 4],
      })
      const result = diagnosisToApi(diagnosis)
      expect(result.paciente).toBe(2)
      expect(result.fecha).toBe('2024-06-15')
      expect(result.observaciones).toBe('Observación')
      expect(result.patologias).toEqual([3, 4])
    })

    it('maps empty notes to null', () => {
      const diagnosis = new Diagnosis({ patientId: 1, date: '2024-01-01', notes: '' })
      const result = diagnosisToApi(diagnosis)
      expect(result.observaciones).toBeNull()
    })
  })
})
