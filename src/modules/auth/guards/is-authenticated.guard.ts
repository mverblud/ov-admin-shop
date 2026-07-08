import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '../stores/auth.store'
import { AuthStatus } from '../interfaces/auth-status.enum'

const isAuthenticatedGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore()

  await authStore.checkAuthStatus()

  // oxlint-disable-next-line no-unused-expressions
  authStore.authStatus === AuthStatus.UNAUTHENTICATED ? next({ name: 'home' }) : next()
}

export default isAuthenticatedGuard
