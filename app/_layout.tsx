import '@/i18n'
import { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useSession, observeSession } from '@/features/auth/store'
import { useTheme } from '@/theme'
const client = new QueryClient()
export default function Layout() {
  const { ready, session } = useSession()
  const { colors, dark } = useTheme()
  useEffect(observeSession, [])
  useEffect(() => {
    if (!session) client.clear()
  }, [session])
  return (
    <QueryClientProvider client={client}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      {ready ? (
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'none',
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Protected guard={!session}>
            <Stack.Screen name="index" />
          </Stack.Protected>
          <Stack.Protected guard={!!session}>
            <Stack.Screen name="home" />
          </Stack.Protected>
        </Stack>
      ) : (
        <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.bg }}>
          <ActivityIndicator color={colors.primary} />
        </View>
      )}
    </QueryClientProvider>
  )
}
