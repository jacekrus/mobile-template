import { isAxiosError } from 'axios'
import { Platform } from 'react-native'
import { z } from 'zod'

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  displayName: z.string().min(1),
  avatarUrl: z.string().nullable(),
  emailVerified: z.literal(true),
})
export type User = z.infer<typeof userSchema>
const host = Platform.OS === 'android' ? '10.0.2.2' : '127.0.0.1'
export const baseURL =
  process.env.EXPO_PUBLIC_API_URL || (__DEV__ ? 'http://' + host + ':8080/api/v1' : '')
export function requireServer() {
  if (!baseURL || (!__DEV__ && !baseURL.startsWith('https://'))) throw Error('Configure HTTPS API')
}
export function failure(error: unknown) {
  if (isAxiosError(error)) {
    switch (error.response?.status) {
      case 401:
        return 'expired'
      case 403:
        return 'denied'
      case 409:
        return 'profileConflict'
      case 429:
        return 'limited'
      case undefined:
        return 'offline'
    }
  }
  if (error && typeof error === 'object' && 'code' in error) {
    switch (error.code) {
      case 'auth/invalid-email':
        return 'invalidEmail'
      case 'auth/user-disabled':
        return 'denied'
      case 'auth/user-token-expired':
      case 'auth/invalid-user-token':
        return 'expired'
      case 'auth/invalid-login-credentials':
      case 'auth/invalid-credential':
      case 'auth/user-not-found':
      case 'auth/wrong-password':
        return 'invalid'
      case 'auth/weak-password':
      case 'auth/password-does-not-meet-requirements':
        return 'weak'
      case 'auth/too-many-requests':
        return 'limited'
      case 'auth/network-request-failed':
        return 'offline'
      case 'auth/email-already-in-use':
      case 'auth/account-exists-with-different-credential':
      case 'auth/credential-already-in-use':
        return 'conflict'
    }
  }
  return 'unavailable'
}
