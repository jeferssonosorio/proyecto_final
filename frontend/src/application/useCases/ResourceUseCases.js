export class ListResources {
  constructor(repository) {
    this.repository = repository
  }

  execute() {
    return this.repository.findAll()
  }
}

export class GetResourceById {
  constructor(repository) {
    this.repository = repository
  }

  execute(id) {
    return this.repository.findById(id)
  }
}

export class SaveResource {
  constructor(repository, EntityClass) {
    this.repository = repository
    this.EntityClass = EntityClass
  }

  execute(props) {
    const entity = props.id
      ? new this.EntityClass(props)
      : this.EntityClass.create(props)
    return this.repository.save(entity)
  }
}

export class DeleteResource {
  constructor(repository) {
    this.repository = repository
  }

  execute(id) {
    return this.repository.delete(id)
  }
}
