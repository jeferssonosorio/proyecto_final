export class BaseApiRepository {
  constructor(httpClient, endpoint, { fromApi, toApi }) {
    this.httpClient = httpClient
    this.endpoint = endpoint
    this.fromApi = fromApi
    this.toApi = toApi
  }

  resourcePath(id) {
    return `${this.endpoint}${id}/`
  }

  async findAll() {
    const data = await this.httpClient.get(this.endpoint)
    return Array.isArray(data) ? data.map(this.fromApi) : []
  }

  async findById(id) {
    const data = await this.httpClient.get(this.resourcePath(id))
    return this.fromApi(data)
  }

  async save(entity) {
    const payload = this.toApi(entity)
    if (entity.id) {
      const data = await this.httpClient.put(this.resourcePath(entity.id), payload)
      return this.fromApi(data)
    }
    const data = await this.httpClient.post(this.endpoint, payload)
    return this.fromApi(data)
  }

  async delete(id) {
    await this.httpClient.delete(this.resourcePath(id))
  }
}
