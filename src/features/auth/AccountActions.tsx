import { Text, Pressable, View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import { Screen, Heading } from '@/components/ui/Screen'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/animations/Reveal'
import { layout, useTheme } from '@/theme'
import { failure } from '@/api/client'
import { useSession } from './store'
import { resend } from './firebase'

export function AccountActions() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { pending, check, logout, notice } = useSession()
  const verify = pending === 'verify'
  const mail = useMutation({ mutationFn: resend, gcTime: 0, retry: false, networkMode: 'always' })
  const message = mail.error ? failure(mail.error) : mail.isSuccess ? 'resent' : notice
  return (
    <Screen>
      <Reveal>
        <Heading
          title={t(verify ? 'auth.verify' : 'auth.sync')}
          subtitle={verify ? t('auth.verifyHint') : ''}
        />
      </Reveal>
      <Reveal delay={60}>
        <View style={{ gap: layout.gap }}>
          {message && (
            <Text
              accessibilityRole="alert"
              style={{ color: mail.isSuccess ? colors.ink : colors.error }}
            >
              {t(`auth.${message}`)}
            </Text>
          )}
          <Button
            label={t(verify ? 'auth.verified' : 'auth.retry')}
            busy={mail.isPending}
            onPress={() => void check(true)}
          />
          {verify && (
            <Pressable
              disabled={mail.isPending}
              accessibilityRole="button"
              style={{ alignItems: 'center', justifyContent: 'center', minHeight: 48 }}
              onPress={() => mail.mutate()}
            >
              <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '600' }}>
                {t('auth.resend')}
              </Text>
            </Pressable>
          )}
          <Pressable
            disabled={mail.isPending}
            accessibilityRole="button"
            style={{ alignItems: 'center', justifyContent: 'center', minHeight: 48 }}
            onPress={() => void logout()}
          >
            <Text style={{ color: colors.ink, fontSize: 16 }}>{t('home.logout')}</Text>
          </Pressable>
        </View>
      </Reveal>
    </Screen>
  )
}
