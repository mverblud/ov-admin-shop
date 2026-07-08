import { ovApi } from '@/api/ovApi'
import type { AuthResponse, User } from '../interfaces/auth.response'
import { isAxiosError } from 'axios'

interface LoginError {
  success: false
  message: string
}

interface LoginSuccess {
  success: true
  user: User
  token: string
}

export const loginAction = async (
  username: string,
  password: string,
): Promise<LoginSuccess | LoginError> => {
  try {
    const { data } = await ovApi.post<AuthResponse>('/auth/login', { username, password })

    return {
      success: true,
      user: data.user,
      token: data.token,
    }
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return { success: false, message: 'Invalid credentials' }
    }
    console.log(error)
    throw new Error('An error occurred during login')
  }
}
