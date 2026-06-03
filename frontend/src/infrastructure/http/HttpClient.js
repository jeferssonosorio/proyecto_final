import { apiConfig } from '@/infrastructure/config/apiConfig'
import { ApiError } from '@/domain/errors/ApiError'
import { tokenStorage } from '@/infrastructure/auth/tokenStorage'

export class HttpClient {
  constructor(baseUrl = apiConfig.baseUrl) {
    this.baseUrl = baseUrl.replace(/\/$/, '')
  }

  buildUrl(path) {
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    return `${this.baseUrl}${normalizedPath}`
  }

  async request(path, options = {}) {
    const headers = {
      Accept: 'application/json',
      ...options.headers,
    }

    const token = tokenStorage.getToken()
    if (token && !options.skipAuth) {
      headers.Authorization = `Token ${token}`
    }

    if (options.body !== undefined && !(options.body instanceof FormData)) {
      headers['Content-Type'] = 'application/json'
    }

    const response = await fetch(this.buildUrl(path), {
      ...options,
      headers,
      body:
        options.body !== undefined && !(options.body instanceof FormData)
          ? JSON.stringify(options.body)
          : options.body,
    })

    if (!response.ok) {
      if (response.status === 401 && !options.skipAuth) {
        tokenStorage.clear()
      }
      let details = null
      try {
        details = await response.json()
      } catch {
        details = await response.text()
      }
      const message =
        typeof details === 'object' && details !== null
          ? Object.entries(details)
              .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
              .join(' | ')
          : `Request failed with status ${response.status}`
      throw new ApiError(message, { status: response.status, details })
    }

    if (response.status === 204) {
      return null
    }

    const contentType = response.headers.get('content-type')
    if (contentType?.includes('application/json')) {
      return response.json()
    }

    return response.text()
  }

  get(path, options = {}) {
    return this.request(path, { ...options, method: 'GET' })
  }

  post(path, body, options = {}) {
    return this.request(path, { ...options, method: 'POST', body })
  }

  put(path, body, options = {}) {
    return this.request(path, { ...options, method: 'PUT', body })
  }

  patch(path, body, options = {}) {
    return this.request(path, { ...options, method: 'PATCH', body })
  }

  delete(path, options = {}) {
    return this.request(path, { ...options, method: 'DELETE' })
  }
}
