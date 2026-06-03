export class Patient {
  constructor({
    id = null,
    firstName,
    lastName1,
    lastName2 = null,
    documentType,
    documentNumber,
    email = null,
    phone,
    address = null,
    bloodType,
    height,
    weight,
    pathologyIds = [],
  }) {
    this.id = id
    this.firstName = firstName
    this.lastName1 = lastName1
    this.lastName2 = lastName2
    this.documentType = documentType
    this.documentNumber = documentNumber
    this.email = email
    this.phone = phone
    this.address = address
    this.bloodType = bloodType
    this.height = height
    this.weight = weight
    this.pathologyIds = pathologyIds
  }

  get fullName() {
    const parts = [this.firstName, this.lastName1, this.lastName2].filter(Boolean)
    return parts.join(' ')
  }

  static create(props) {
    if (!props.firstName?.trim()) {
      throw new Error('First name is required')
    }
    if (!props.documentNumber?.trim()) {
      throw new Error('Document number is required')
    }
    if (!props.phone?.trim()) {
      throw new Error('Phone is required')
    }
    return new Patient(props)
  }
}
