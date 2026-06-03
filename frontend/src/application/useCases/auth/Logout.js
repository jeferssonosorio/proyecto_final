export class Logout {
  constructor(authRepository) {
    this.authRepository = authRepository
  }

  execute() {
    return this.authRepository.logout()
  }
}
