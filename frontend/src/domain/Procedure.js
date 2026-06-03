export class Procedure {
  constructor({ id = null, name }) {
    this.id = id
    this.name = name
  }

  static create(props) {
    if (!props.name?.trim()) {
      throw new Error('Procedure name is required')
    }
    return new Procedure(props)
  }
}
