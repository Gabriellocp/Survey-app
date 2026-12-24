export interface ISignUpInput {
  name: string,
  email: string,
  password: string
}

export interface ISignInInput {
  email: string,
  password: string
}

export interface IAuthTokens {
  accessToken: string,
  refreshToken: string
}

export interface IAuthUser {
  name: string,
  email: string,
  id: string
}