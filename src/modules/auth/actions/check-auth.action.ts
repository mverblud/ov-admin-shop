import { ovApi } from '@/api/ovApi'
import type { AuthResponse, User } from '../interfaces/auth.response'
import { isAxiosError } from 'axios'

interface CheckAuthError {
  success: false
}

interface CheckAuthSuccess {
  success: true
  user: User
  token: string
}

export const checkAuthAction = async (): Promise<CheckAuthSuccess | CheckAuthError> => {
  try {
    const localToken = localStorage.getItem('token')
    if (!localToken || localToken.length < 10) {
      return { success: false }
    }

    const response = await ovApi.get<AuthResponse>('/auth/check-status')
    return {
      success: true,
      user: response.data.user,
      token: response.data.token,
    }
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      return { success: false }
    }
    console.log(error)
    throw new Error('An error occurred during authentication check')
  }
}
