import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
  sendPasswordResetEmail,
  linkWithCredential,
  signInWithCredential,
} from '@react-native-firebase/auth'
import { GoogleSignin } from '@react-native-google-signin/google-signin'
import { auth } from '@/api/firebase'
import { register, resetPassword } from './firebase'
import { google } from './google'

jest.mock('@/api/firebase', () => ({
  auth: { currentUser: { email: 'ada@example.test', uid: 'abc', emailVerified: true } },
  usingEmulator: false,
}))
jest.mock('expo-constants', () => ({
  expoConfig: { extra: { googleIos: true, googleAndroid: true, googleWebClientId: 'fixture' } },
}))
jest.mock('@react-native-firebase/auth', () => ({
  createUserWithEmailAndPassword: jest.fn(),
  updateProfile: jest.fn(),
  sendEmailVerification: jest.fn(),
  sendPasswordResetEmail: jest.fn(),
  GoogleAuthProvider: { credential: jest.fn(() => ({ provider: 'google.com' })) },
  linkWithCredential: jest.fn(),
  signInWithCredential: jest.fn(),
}))
jest.mock('@react-native-google-signin/google-signin', () => ({
  GoogleSignin: {
    configure: jest.fn(),
    hasPlayServices: jest.fn(),
    signIn: jest.fn(),
    signOut: jest.fn(async () => {}),
  },
  isSuccessResponse: jest.fn(() => true),
}))
beforeEach(() => {
  jest.clearAllMocks()
})
test('registers, sets the name and sends verification in Firebase', async () => {
  const user = { uid: 'new' }
  jest
    .mocked(createUserWithEmailAndPassword)
    .mockResolvedValue({ user } as Awaited<ReturnType<typeof createUserWithEmailAndPassword>>)
  await register({ displayName: 'Ada', email: 'ada@example.test', password: 'example password' })
  expect(updateProfile).toHaveBeenCalledWith(user, { displayName: 'Ada' })
  expect(sendEmailVerification).toHaveBeenCalledWith(user)
})
test('password reset does not reveal a missing account', async () => {
  jest.mocked(sendPasswordResetEmail).mockRejectedValueOnce({ code: 'auth/user-not-found' })
  await expect(resetPassword('absent@example.test')).resolves.toBeUndefined()
})
function pick(email: string) {
  jest.mocked(GoogleSignin.signIn).mockResolvedValueOnce({
    type: 'success',
    data: { user: { email }, idToken: 'fixture' },
  } as Awaited<ReturnType<typeof GoogleSignin.signIn>>)
}
test('links the matching Google account without switching users', async () => {
  pick('ADA@example.test')
  await google(true)
  expect(linkWithCredential).toHaveBeenCalledWith(auth.currentUser, { provider: 'google.com' })
  expect(signInWithCredential).not.toHaveBeenCalled()
})
test('refuses another address when linking', async () => {
  pick('other@example.test')
  await expect(google(true)).rejects.toMatchObject({ code: 'auth/credential-already-in-use' })
  expect(linkWithCredential).not.toHaveBeenCalled()
})
test('signs into Firebase with the Google credential', async () => {
  pick('ada@example.test')
  await google()
  expect(signInWithCredential).toHaveBeenCalledWith(auth, { provider: 'google.com' })
})
