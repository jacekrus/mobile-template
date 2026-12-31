import { create } from 'zustand'
import { getIdToken, onAuthStateChanged, reload, signOut } from '@react-native-firebase/auth'
import { deleteItemAsync } from 'expo-secure-store'
import { auth } from '@/api/firebase'
import { registration } from './firebase'
import { syncProfile } from '@/api/authorized'
import { failure, type User } from '@/api/client'

type State = {
  ready: boolean
  session: { user: User; googleLinked: boolean } | null
  pending: 'verify' | 'retry' | null
  notice?: ReturnType<typeof failure> | 'logoutFailed' | 'unverified'
  check: (refresh?: boolean) => Promise<void>
  logout: () => Promise<void>
}

let revision = 0
export const useSession = create<State>((set) => ({
  ready: false,
  session: null,
  pending: null,
  async check(refresh = false) {
    const version = ++revision
    const user = auth.currentUser
    const active = () => version === revision && auth.currentUser?.uid === user?.uid
    set({ session: null, notice: undefined, pending: null, ready: false })
    try {
      if (!user) return
      if (registration) {
        try {
          await registration
        } catch (error) {
          if (active()) set({ pending: 'verify', notice: failure(error) })
          return
        }
        if (!active()) return
      }
      if (refresh || !user.emailVerified) {
        await reload(user)
        if (!active()) return
        if (auth.currentUser?.emailVerified) await getIdToken(auth.currentUser, true)
      }
      if (!active()) return
      if (!auth.currentUser?.emailVerified) {
        set({ pending: 'verify', notice: refresh ? 'unverified' : undefined })
        return
      }
      const profile = await syncProfile()
      if (active())
        set({
          session: {
            user: profile,
            googleLinked:
              auth.currentUser?.providerData.some((p) => p.providerId === 'google.com') ?? false,
          },
        })
    } catch (error) {
      if (active()) set({ pending: 'retry', notice: failure(error) })
    } finally {
      if (active()) set({ ready: true })
    }
  },
  async logout() {
    ++revision
    try {
      await signOut(auth)
      set({ ready: true, session: null, pending: null, notice: undefined })
    } catch {
      set({ ready: true, session: null, pending: 'retry', notice: 'logoutFailed' })
    }
  },
}))
export function observeSession() {
  // Retire the obsolete Spring refresh token from pre-Firebase installations.
  void deleteItemAsync('luma.refresh.v2').catch(() => {})
  const unsubscribe = onAuthStateChanged(auth, () => {
    void useSession.getState().check()
  })
  return () => {
    ++revision
    unsubscribe()
  }
}
