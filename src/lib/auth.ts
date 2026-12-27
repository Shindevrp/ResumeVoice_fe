const TOKEN_KEY = 'alba_access_token'
const USER_KEY = 'alba_user'

export interface AuthUser {
  id: string
  name: string
  email: string
}

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const isAuthenticated = () => Boolean(getToken())

export function saveSession(token: string, user: AuthUser) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function getUser(): AuthUser | null {
  const value = localStorage.getItem(USER_KEY)
  if (!value) return null
  try { return JSON.parse(value) as AuthUser } catch { return null }
}

export function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(USER_KEY)
}
