import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile,
} from '@react-native-firebase/auth'
import { auth } from '@/api/firebase'
export type Registration = { email: string; password: string; displayName: string }

// Firebase notifies observers as soon as the account exists, before profile setup.
export let registration: Promise<void> | undefined
export async function register(data: Registration) {
  registration = createAccount(data)
  try {
    await registration
  } finally {
    registration = undefined
  }
}
async function createAccount({ email, password, displayName }: Registration) {
  const { user } = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(user, { displayName })
  await sendEmailVerification(user)
}
export async function signIn({ email, password }: Pick<Registration, 'email' | 'password'>) {
  await signInWithEmailAndPassword(auth, email, password)
}
export async function resetPassword(email: string) {
  try {
    await sendPasswordResetEmail(auth, email)
  } catch (e) {
    if (!(e && typeof e === 'object' && 'code' in e && e.code === 'auth/user-not-found')) throw e
  }
}
export async function resend() {
  const user = auth.currentUser
  if (user && !user.emailVerified) await sendEmailVerification(user)
}
