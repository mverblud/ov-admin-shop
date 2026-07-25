import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '../interfaces/auth.response'
import { AuthStatus } from '../interfaces/auth-status.enum'
import { loginAction } from '../actions/login.action'
import { useLocalStorage } from '@vueuse/core'
import { checkAuthAction } from '../actions/check-auth.action'

export const useAuthStore = defineStore('auth', () => {
  const authStatus = ref(AuthStatus.CHECKING)
  const user = ref<User | undefined>(undefined)
  const token = useLocalStorage<string>('token', '')

  const login = async (email: string, password: string) => {
    try {
      const response = await loginAction(email, password)
      if (response.success) {
        user.value = response.user
        token.value = response.token
        authStatus.value = AuthStatus.AUTHENTICATED
        return true
      } else {
        logout()
        return false
      }
    } catch (error) {
      console.error(error)
      return logout()
    }
  }

  const logout = () => {
    localStorage.removeItem('token')

    user.value = undefined
    token.value = ''
    authStatus.value = AuthStatus.UNAUTHENTICATED
    return false
  }

  const checkAuthStatus = async (): Promise<boolean> => {
    try {
      const statusResp = await checkAuthAction()
      if (!statusResp.success) {
        logout()
        return false
      }
      user.value = statusResp.user
      token.value = statusResp.token
      authStatus.value = AuthStatus.AUTHENTICATED
      return true
    } catch (error) {
      console.error(error)
      logout()
      return false
    }
  }

  return {
    user,
    token,
    authStatus,
    // Getters
    isChecking: computed(() => authStatus.value === AuthStatus.CHECKING),
    isAuthenticated: computed(() => authStatus.value === AuthStatus.AUTHENTICATED),

    isAdmin: computed(() => user.value?.roles.includes('admin') ?? false),
    username: computed(() => user.value?.fullName),
    login,
    logout,
    checkAuthStatus,
  }
})
