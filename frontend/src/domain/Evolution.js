export class Evolution {
  constructor({
    id = null,
    description,
    date,
    procedureIds = [],
    patientId,
    diagnosisId,
  }) {
    this.id = id
    this.description = description
    this.date = date
    this.procedureIds = procedureIds
    this.patientId = patientId
    this.diagnosisId = diagnosisId
  }

  static create(props) {
    if (!props.description?.trim()) {
      throw new Error('Description is required')
    }
    if (!props.patientId) {
      throw new Error('Patient is required')
    }
    if (!props.diagnosisId) {
      throw new Error('Diagnosis is required')
    }
    return new Evolution(props)
  }
}
