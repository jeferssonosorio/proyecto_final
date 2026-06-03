export class RestoreSession {
  constructor(authRepository) {
    this.authRepository = authRepository
  }

  execute() {
    return this.authRepository.getCurrentUser()
  }
}
