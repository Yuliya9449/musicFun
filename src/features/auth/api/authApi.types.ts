export type MeResponse = {
  userId: string
  login: string
}

export type LoginResponse = {
  refreshToken: string
  accessToken: string
}

// Arguments
export type LoginArgs = {
  code: string
  redirectUri: string
  rememberMe: boolean
  accessTokenTTL?: string // e.g. "3m", "60s", "2h", or "1d"
}
