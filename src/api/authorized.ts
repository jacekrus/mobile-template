import { create, isAxiosError, type InternalAxiosRequestConfig } from 'axios'
import { getIdToken } from '@react-native-firebase/auth'
import { auth } from './firebase'
import { baseURL, requireServer, userSchema } from './client'

type Request = InternalAxiosRequestConfig & { owner?: string; retried?: boolean }
export const api = create({ baseURL, timeout: 15000 })
api.interceptors.request.use(async (config: Request) => {
  requireServer()
  if (
    config.baseURL !== baseURL ||
    !config.url?.startsWith('/') ||
    config.url.startsWith('//') ||
    config.url.includes('\\')
  )
    throw Error('Use an API path')
  const user = auth.currentUser
  if (!user || !user.emailVerified || (config.owner && config.owner !== user.uid))
    throw Error('No verified session')
  config.owner = user.uid
  const token = await getIdToken(user, config.retried === true)
  if (auth.currentUser?.uid !== user.uid) throw Error('Session changed')
  config.headers.set('Authorization', 'Bearer ' + token)
  return config
})
api.interceptors.response.use(undefined, async (error: unknown) => {
  if (!isAxiosError(error) || error.response?.status !== 401 || !error.config) throw error
  const config = error.config as Request
  if (config.retried || !config.owner || auth.currentUser?.uid !== config.owner) throw error
  config.retried = true
  return api.request(config)
})
export async function syncProfile() {
  return userSchema.parse((await api.post('/users/me/sync')).data)
}
export async function me() {
  return userSchema.parse((await api.get('/users/me')).data)
}
