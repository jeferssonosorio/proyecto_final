import { describe, it, expect } from 'vitest'
import { Pathology } from '@/domain/Pathology'

describe('Pathology', () => {
  describe('constructor', () => {
    it('stores id and name', () => {
      const p = new Pathology({ id: 1, name: 'Lumbalgia' })
      expect(p.id).toBe(1)
      expect(p.name).toBe('Lumbalgia')
    })

    it('defaults id to null', () => {
      const p = new Pathology({ name: 'Artritis' })
      expect(p.id).toBeNull()
    })
  })

  describe('static create', () => {
    it('creates a Pathology when name is valid', () => {
      const p = Pathology.create({ name: 'Escoliosis' })
      expect(p).toBeInstanceOf(Pathology)
      expect(p.name).toBe('Escoliosis')
    })

    it('throws when name is empty', () => {
      expect(() => Pathology.create({ name: '' })).toThrow()
    })

    it('throws when name is only whitespace', () => {
      expect(() => Pathology.create({ name: '   ' })).toThrow()
    })
  })
})
