import { describe, it, expect } from 'vitest'
import { userFromApi, userToApi } from '@/infrastructure/http/mappers/userMapper'
import { User } from '@/domain/User'

describe('userMapper', () => {
  describe('userFromApi', () => {
    it('maps all API fields to User entity', () => {
      const data = {
        id: 7,
        username: 'jdoe',
        first_name: 'John',
        last_name: 'Doe',
        email: 'jdoe@test.com',
        documento: '12345678',
        tipo_documento_identificacion: 'CC',
        is_staff: true,
        is_active: true,
      }
      const result = userFromApi(data)
      expect(result).toBeInstanceOf(User)
      expect(result.id).toBe(7)
      expect(result.username).toBe('jdoe')
      expect(result.firstName).toBe('John')
      expect(result.isStaff).toBe(true)
      expect(result.isActive).toBe(true)
    })

    it('defaults isStaff to false when not provided', () => {
      const result = userFromApi({ id: 1, username: 'u', email: 'e@e.com', documento: '1' })
      expect(result.isStaff).toBe(false)
    })
  })

  describe('userToApi', () => {
    it('maps User entity to API payload', () => {
      const user = new User({
        username: 'jdoe',
        firstName: 'John',
        lastName: 'Doe',
        email: 'jdoe@test.com',
        documentNumber: '12345678',
        documentType: 'CC',
        isStaff: false,
        isActive: true,
      })
      const result = userToApi(user)
      expect(result.username).toBe('jdoe')
      expect(result.first_name).toBe('John')
      expect(result.email).toBe('jdoe@test.com')
      expect(result.documento).toBe('12345678')
      expect(result.is_staff).toBe(false)
    })

    it('includes password in payload when set', () => {
      const user = new User({ username: 'u', email: 'e@e.com', documentNumber: '1', password: 'secret' })
      const result = userToApi(user)
      expect(result.password).toBe('secret')
    })

    it('excludes password from payload when not set', () => {
      const user = new User({ username: 'u', email: 'e@e.com', documentNumber: '1' })
      const result = userToApi(user)
      expect(result).not.toHaveProperty('password')
    })
  })
})
