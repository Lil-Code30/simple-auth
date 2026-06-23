class User {
  private _email: string
  private _password: string

  constructor(email: string, password: string) {
    this._email = email
    this._password = password
  }

  public get getEmail() {
    return this._email
  }

  public set setEmail(email: string) {
    if (email != this._email) {
      this._email = email
    }
  }

  public setNewPassword(newPassword: string) {
    this._password = newPassword
  }

  public login() {
    //
  }
}
