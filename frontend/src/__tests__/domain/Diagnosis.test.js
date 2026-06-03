import { describe, it, expect } from 'vitest'
import { Diagnosis } from '@/domain/Diagnosis'

describe('Diagnosis', () => {
  describe('constructor', () => {
    it('stores fields with defaults', () => {
      const d = new Diagnosis({ patientId: 1, date: '2024-01-01' })
      expect(d.id).toBeNull()
      expect(d.patientId).toBe(1)
      expect(d.date).toBe('2024-01-01')
      expect(d.notes).toBeNull()
      expect(d.pathologyIds).toEqual([])
    })

    it('stores pathologyIds', () => {
      const d = new Diagnosis({ patientId: 2, date: '2024-01-01', pathologyIds: [1, 2, 3] })
      expect(d.pathologyIds).toEqual([1, 2, 3])
    })
  })

  describe('static create', () => {
    it('creates a Diagnosis instance when patientId provided', () => {
      const d = Diagnosis.create({ patientId: 5, date: '2024-06-01' })
      expect(d).toBeInstanceOf(Diagnosis)
    })

    it('throws when patientId is missing', () => {
      expect(() => Diagnosis.create({ patientId: null, date: '2024-06-01' })).toThrow()
    })
  })
})
