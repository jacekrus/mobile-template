import { useTranslation } from 'react-i18next'
import { Text } from 'react-native'
import { useMutation } from '@tanstack/react-query'
import { useSession } from '@/features/auth/store'
import { googleAvailable, google } from '@/features/auth/google'
import { failure } from '@/api/client'
import { Screen, Heading } from '@/components/ui/Screen'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/animations/Reveal'
import { useTheme } from '@/theme'
export default function Home() {
  const { t } = useTranslation()
  const { session, logout, check } = useSession()
  const { colors } = useTheme()
  const link = useMutation({
    mutationFn: async () => {
      if (await google(true)) await check(true)
    },
    retry: false,
    gcTime: 0,
  })
  if (!session) return null
  return (
    <Screen>
      <Reveal delay={70}>
        <Heading
          title={t('home.hello', { name: session.user.displayName })}
          subtitle={session.user.email}
        />
      </Reveal>
      {link.error && (
        <Text accessibilityRole="alert" style={{ color: colors.error }}>
          {t(failure(link.error) === 'conflict' ? 'home.conflict' : 'auth.unavailable')}
        </Text>
      )}
      {googleAvailable && !session.googleLinked && (
        <Button label={t('home.link')} busy={link.isPending} onPress={() => link.mutate()} />
      )}
      {session.googleLinked && <Text style={{ color: colors.muted }}>{t('home.linked')}</Text>}
      <Reveal delay={140}>
        <Button busy={link.isPending} label={t('home.logout')} onPress={() => void logout()} />
      </Reveal>
    </Screen>
  )
}
