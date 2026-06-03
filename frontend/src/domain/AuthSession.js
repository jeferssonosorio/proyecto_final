export class AuthSession {
  constructor({ token, user }) {
    this.token = token
    this.user = user
  }

  get displayName() {
    const parts = [this.user.firstName, this.user.lastName].filter(Boolean)
    return parts.join(' ') || this.user.username
  }
}
