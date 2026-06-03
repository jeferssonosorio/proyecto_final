export class Pathology {
  constructor({ id = null, name }) {
    this.id = id
    this.name = name
  }

  static create(props) {
    if (!props.name?.trim()) {
      throw new Error('Pathology name is required')
    }
    return new Pathology(props)
  }
}
