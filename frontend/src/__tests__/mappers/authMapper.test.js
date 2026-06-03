import { describe, it, expect } from 'vitest'
import { authSessionFromApi, authUserFromApi } from '@/infrastructure/http/mappers/authMapper'
import { AuthSession } from '@/domain/AuthSession'

describe('authMapper', () => {
  const apiResponse = {
    token: 'abc123',
    user: {
      id: 1,
      username: 'drsmith',
      first_name: 'John',
      last_name: 'Smith',
      email: 'jsmith@test.com',
      documento: '99887766',
      tipo_documento_identificacion: 'CC',
      is_staff: true,
    },
  }

  describe('authSessionFromApi', () => {
    it('returns an AuthSession instance', () => {
      const result = authSessionFromApi(apiResponse)
      expect(result).toBeInstanceOf(AuthSession)
    })

    it('maps token correctly', () => {
      const result = authSessionFromApi(apiResponse)
      expect(result.token).toBe('abc123')
    })

    it('maps user fields including isStaff', () => {
      const result = authSessionFromApi(apiResponse)
      expect(result.user.username).toBe('drsmith')
      expect(result.user.firstName).toBe('John')
      expect(result.user.isStaff).toBe(true)
    })

    it('defaults isStaff to false when not in payload', () => {
      const data = { token: 'xyz', user: { id: 2, username: 'u', first_name: '', last_name: '', email: 'e@e.com', documento: '1', tipo_documento_identificacion: 'CC' } }
      const result = authSessionFromApi(data)
      expect(result.user.isStaff).toBe(false)
    })
  })

  describe('authUserFromApi', () => {
    it('maps user data directly', () => {
      const result = authUserFromApi(apiResponse.user)
      expect(result.id).toBe(1)
      expect(result.email).toBe('jsmith@test.com')
      expect(result.isStaff).toBe(true)
    })
  })
})
