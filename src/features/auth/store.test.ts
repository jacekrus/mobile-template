import { useSession, observeSession } from './store'
import { auth } from '@/api/firebase'
import { syncProfile } from '@/api/authorized'
import { getIdToken, onAuthStateChanged, reload, signOut } from '@react-native-firebase/auth'

jest.mock('@/api/firebase', () => ({ auth: { currentUser: null } }))
jest.mock('@/api/authorized', () => ({ syncProfile: jest.fn() }))
jest.mock('expo-secure-store', () => ({ deleteItemAsync: jest.fn(async () => {}) }))
jest.mock('@react-native-firebase/auth', () => ({
  getIdToken: jest.fn(),
  reload: jest.fn(),
  signOut: jest.fn(),
  onAuthStateChanged: jest.fn(),
}))
const profile = {
  id: '1',
  displayName: 'Ada',
  email: 'ada@example.test',
  emailVerified: true as const,
  avatarUrl: null,
}
const state = useSession.getState
beforeEach(() => {
  jest.clearAllMocks()
  Object.assign(auth, {
    currentUser: { uid: 'abc', providerData: [{ providerId: 'google.com' }], emailVerified: true },
  })
  jest.mocked(syncProfile).mockResolvedValue(profile)
})
test('restores a Firebase session and unsubscribes', async () => {
  const stop = jest.fn()
  jest.mocked(onAuthStateChanged).mockReturnValue(stop)
  const dispose = observeSession()
  const listener = jest.mocked(onAuthStateChanged).mock.calls[0]![1]
  if (typeof listener !== 'function') throw Error('Expected callback')
  listener(auth.currentUser)
  await Promise.resolve()
  expect(state().session).toEqual({ user: profile, googleLinked: true })
  dispose()
  expect(stop).toHaveBeenCalled()
})
test('requires email verification and refreshes claims', async () => {
  Object.assign(auth.currentUser!, { emailVerified: false })
  await state().check()
  expect(state().pending).toBe('verify')
  expect(syncProfile).not.toHaveBeenCalled()
  Object.assign(auth.currentUser!, { emailVerified: true })
  await state().check(true)
  expect(reload).toHaveBeenCalled()
  expect(getIdToken).toHaveBeenCalledWith(auth.currentUser, true)
  expect(state().session?.user).toEqual(profile)
})
test('can retry synchronization after a network error', async () => {
  jest.mocked(syncProfile).mockRejectedValueOnce({ code: 'auth/network-request-failed' })
  await state().check()
  expect(state().notice).toBe('offline')
  expect(state().pending).toBe('retry')
  await state().check()
  expect(state().session?.user).toEqual(profile)
})
test('a late response does not restore the logged-out profile', async () => {
  let finish!: (value: typeof profile) => void
  jest.mocked(syncProfile).mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    }),
  )
  const request = state().check()
  await state().logout()
  expect(signOut).toHaveBeenCalledWith(auth)
  finish(profile)
  await request
  expect(state().session).toBeNull()
})
