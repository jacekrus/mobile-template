import { connectAuthEmulator, getAuth } from '@react-native-firebase/auth'
import { Platform } from 'react-native'

export const usingEmulator = __DEV__ && process.env.EXPO_PUBLIC_USE_AUTH_EMULATOR === 'true'
export const auth = getAuth()
if (usingEmulator)
  connectAuthEmulator(
    auth,
    Platform.OS === 'android' ? 'http://10.0.2.2:9099' : 'http://127.0.0.1:9099',
  )
