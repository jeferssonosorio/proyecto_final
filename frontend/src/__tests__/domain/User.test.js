import { describe, it, expect } from 'vitest'
import { User } from '@/domain/User'

describe('User', () => {
  describe('constructor', () => {
    it('stores all provided fields', () => {
      const user = new User({
        id: 1,
        username: 'jdoe',
        firstName: 'John',
        lastName: 'Doe',
        email: 'jdoe@test.com',
        documentNumber: '12345678',
        documentType: 'CC',
        isStaff: true,
        isActive: true,
        password: 'secret',
      })
      expect(user.id).toBe(1)
      expect(user.username).toBe('jdoe')
      expect(user.isStaff).toBe(true)
      expect(user.password).toBe('secret')
    })

    it('applies default values', () => {
      const user = new User({ username: 'test', email: 'test@test.com', documentNumber: '00000000' })
      expect(user.id).toBeNull()
      expect(user.isStaff).toBe(false)
      expect(user.isActive).toBe(true)
      expect(user.password).toBeNull()
    })
  })

  describe('fullName', () => {
    it('joins firstName and lastName', () => {
      const user = new User({ username: 'jd', email: 'e@e.com', documentNumber: '1', firstName: 'John', lastName: 'Doe' })
      expect(user.fullName).toBe('John Doe')
    })

    it('falls back to username when no name provided', () => {
      const user = new User({ username: 'jd', email: 'e@e.com', documentNumber: '1' })
      expect(user.fullName).toBe('jd')
    })

    it('uses only firstName when lastName is empty', () => {
      const user = new User({ username: 'jd', email: 'e@e.com', documentNumber: '1', firstName: 'John' })
      expect(user.fullName).toBe('John')
    })
  })

  describe('static create', () => {
    it('creates a User instance', () => {
      const user = User.create({ username: 'valid', email: 'valid@test.com', documentNumber: '111' })
      expect(user).toBeInstanceOf(User)
    })

    it('throws when username is missing', () => {
      expect(() => User.create({ username: '', email: 'e@e.com', documentNumber: '1' })).toThrow()
    })

    it('throws when email is missing', () => {
      expect(() => User.create({ username: 'u', email: '', documentNumber: '1' })).toThrow()
    })
  })
})
