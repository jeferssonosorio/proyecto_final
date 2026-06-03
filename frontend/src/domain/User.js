export class User {
  constructor({
    id = null,
    username,
    firstName = '',
    lastName = '',
    email,
    documentNumber,
    documentType = 'CC',
    isStaff = false,
    isActive = true,
    password = null,
  }) {
    this.id = id
    this.username = username
    this.firstName = firstName
    this.lastName = lastName
    this.email = email
    this.documentNumber = documentNumber
    this.documentType = documentType
    this.isStaff = isStaff
    this.isActive = isActive
    this.password = password
  }

  get fullName() {
    const parts = [this.firstName, this.lastName].filter(Boolean)
    return parts.join(' ') || this.username
  }

  static create(props) {
    if (!props.username?.trim()) {
      throw new Error('Username is required')
    }
    if (!props.email?.trim()) {
      throw new Error('Email is required')
    }
    return new User(props)
  }
}
