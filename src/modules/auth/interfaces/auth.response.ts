export interface AuthResponse {
  user: User
  token: string
  expiresIn: string
}

export interface User {
  id: string
  email: string
  fullName: string
  isActive: boolean
  roles: string[]
}
