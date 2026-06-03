export class Diagnosis {
  constructor({
    id = null,
    patientId,
    date,
    notes = null,
    pathologyIds = [],
  }) {
    this.id = id
    this.patientId = patientId
    this.date = date
    this.notes = notes
    this.pathologyIds = pathologyIds
  }

  static create(props) {
    if (!props.patientId) {
      throw new Error('Patient is required')
    }
    return new Diagnosis(props)
  }
}
