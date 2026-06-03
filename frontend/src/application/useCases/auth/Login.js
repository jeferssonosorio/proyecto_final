export class Login {
  constructor(authRepository) {
    this.authRepository = authRepository
  }

  execute(username, password) {
    return this.authRepository.login(username, password)
  }
}
