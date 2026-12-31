import { api, syncProfile } from './authorized'
import { getIdToken } from '@react-native-firebase/auth'
import { auth } from './firebase'
import { failure } from './client'
jest.mock('./firebase', () => ({ auth: { currentUser: { uid: 'abc', emailVerified: true } } }))
jest.mock('@react-native-firebase/auth', () => ({ getIdToken: jest.fn() }))
const profile = {
  id: 'b0c1db36-61d0-41fb-ac57-9d341a924dca',
  displayName: 'Ada',
  email: 'ada@example.test',
  avatarUrl: null,
  emailVerified: true,
}
test('uses Firebase ID tokens and retries a 401 once with fresh claims', async () => {
  jest.mocked(getIdToken).mockResolvedValueOnce('old').mockResolvedValueOnce('fresh')
  const calls: string[] = []
  api.defaults.adapter = async (config) => {
    calls.push(String(config.headers.get('Authorization')))
    expect(config.url).toBe('/users/me/sync')
    expect(config.data).toBeUndefined()
    if (calls.length === 1) throw { isAxiosError: true, response: { status: 401 }, config }
    return { config, data: profile, status: 200, statusText: 'OK', headers: {} }
  }
  expect(await syncProfile()).toEqual(profile)
  expect(calls).toEqual(['Bearer old', 'Bearer fresh'])
  expect(getIdToken).toHaveBeenLastCalledWith(auth.currentUser, true)
})
test('rejects external URLs before attaching credentials', async () => {
  await expect(api.get('https://elsewhere.test/')).rejects.toThrow('Use an API path')
})
test('will not replay requests across accounts', async () => {
  const handler = jest.fn(async (config) => {
    Object.assign(auth, { currentUser: { uid: 'other', emailVerified: true } })
    throw { isAxiosError: true, response: { status: 401 }, config }
  })
  api.defaults.adapter = handler
  await expect(syncProfile()).rejects.toBeDefined()
  expect(handler).toHaveBeenCalledTimes(1)
})
test('distinguishes conflicts from invalid credentials', () => {
  expect(failure({ isAxiosError: true, response: { status: 409 } })).toBe('profileConflict')
  expect(failure({ code: 'auth/invalid-credential' })).toBe('invalid')
})
