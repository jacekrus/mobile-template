import { GoogleSignin, isSuccessResponse } from '@react-native-google-signin/google-signin'
import Constants from 'expo-constants'
import { Platform } from 'react-native'
import {
  GoogleAuthProvider,
  linkWithCredential,
  signInWithCredential,
} from '@react-native-firebase/auth'
import { auth, usingEmulator } from '@/api/firebase'

const config = Constants.expoConfig?.extra
const webClientId: string | undefined = config?.googleWebClientId
export const googleAvailable =
  !usingEmulator &&
  !!webClientId &&
  (Platform.OS === 'android'
    ? config?.googleAndroid === true
    : Platform.OS === 'ios' && config?.googleIos === true)

export async function google(link = false) {
  if (!googleAvailable) throw Error('Google is not configured')
  GoogleSignin.configure({ webClientId })
  const current = auth.currentUser
  if (Platform.OS === 'android')
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true })
  const result = await GoogleSignin.signIn()
  if (!isSuccessResponse(result)) return false
  try {
    if (!result.data.idToken) throw Error('Missing Google ID token')
    const credential = GoogleAuthProvider.credential(result.data.idToken)
    if (link) {
      if (
        !current?.emailVerified ||
        current.uid !== auth.currentUser?.uid ||
        current.email?.toLowerCase() !== result.data.user.email.toLowerCase()
      )
        throw Object.assign(Error('Account mismatch'), { code: 'auth/credential-already-in-use' })
      await linkWithCredential(current, credential)
    } else await signInWithCredential(auth, credential)
    return true
  } finally {
    await GoogleSignin.signOut().catch(() => {})
  }
}
