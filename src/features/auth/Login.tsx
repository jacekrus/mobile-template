import { useState } from 'react'
import { Text, View, Pressable } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useMutation } from '@tanstack/react-query'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import * as Haptics from 'expo-haptics'
import { useSession } from './store'
import { googleAvailable, google } from './google'
import { signIn, register, resetPassword, type Registration } from './firebase'
import { failure } from '@/api/client'
import { AccountActions } from './AccountActions'
import { Screen, Heading } from '@/components/ui/Screen'
import { Field } from '@/components/ui/Field'
import { Button } from '@/components/ui/Button'
import { layout, useTheme } from '@/theme'
import { Reveal } from '@/animations/Reveal'
export default function Login() {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { pending } = useSession()
  const [mode, setMode] = useState<'login' | 'register' | 'reset'>('login')
  const creating = mode === 'register'
  const resetting = mode === 'reset'
  const {
    control,
    handleSubmit,
    setFocus,
    reset,
    formState: { isSubmitting },
  } = useForm<Registration>({
    defaultValues: { email: '', password: '', displayName: '' },
    resolver: zodResolver(
      z.object({
        email: z.string().trim().email(t('auth.invalidEmail')).max(254, t('auth.invalidEmail')),
        displayName: creating
          ? z.string().trim().min(1, t('auth.invalidName')).max(120, t('auth.invalidName'))
          : z.string(),
        password: resetting
          ? z.string()
          : z
              .string()
              .refine((p) => !creating || p.length <= 128, t('auth.passwordSize'))
              .refine((p) => !!p.trim(), t('auth.required'))
              .refine((p) => !creating || p.length >= 12, t('auth.passwordSize')),
      }),
    ),
  })
  const mutation = useMutation({
    mutationFn: async (method: () => Promise<unknown>) => method(),
    onSuccess: (result) => {
      if (resetting || result === false) return
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {})
    },
    retry: false,
    gcTime: 0,
    networkMode: 'always',
  })
  const busy = isSubmitting || mutation.isPending
  const submit = handleSubmit((data) => {
    if (!busy)
      mutation.mutate(() =>
        resetting
          ? resetPassword(data.email)
          : creating
            ? register(data)
            : signIn({ email: data.email, password: data.password }),
      )
  })
  const message = mutation.error ? failure(mutation.error) : undefined
  const fields: (keyof Registration)[] = resetting
    ? ['email']
    : creating
      ? ['displayName', 'email', 'password']
      : ['email', 'password']
  if (pending) return <AccountActions />
  function switchTo(next: typeof mode) {
    reset()
    mutation.reset()
    setMode(next)
  }
  return (
    <Screen>
      <Reveal>
        <Heading
          title={t(resetting ? 'auth.reset' : creating ? 'auth.create' : 'auth.title')}
          subtitle={t(
            resetting ? 'auth.resetHint' : creating ? 'auth.registerHint' : 'auth.subtitle',
          )}
        />
      </Reveal>
      <Reveal delay={60}>
        <View style={{ gap: layout.gap }}>
          {fields.map((kind, index) => (
            <Controller
              key={kind}
              name={kind}
              control={control}
              render={({ field, fieldState }) => (
                <Field
                  kind={kind}
                  value={field.value}
                  inputRef={field.ref}
                  onBlur={field.onBlur}
                  onChangeText={(value) => {
                    if (mutation.error || mutation.isSuccess) mutation.reset()
                    field.onChange(value)
                  }}
                  error={fieldState.error?.message}
                  editable={!busy}
                  returnKeyType={index === fields.length - 1 ? 'go' : 'next'}
                  onSubmitEditing={() => {
                    const next = fields[index + 1]
                    if (next) setFocus(next)
                    else void submit()
                  }}
                  {...(kind === 'password' && creating
                    ? { autoComplete: 'new-password' as const }
                    : {})}
                />
              )}
            />
          ))}
          {message && !busy && (
            <Text accessibilityRole="alert" style={{ color: colors.error }}>
              {t(`auth.${message}`)}
            </Text>
          )}
          {resetting && mutation.isSuccess && (
            <Text accessibilityRole="alert" style={{ color: colors.ink }}>
              {t('auth.sent')}
            </Text>
          )}
          <Button
            label={t(
              busy
                ? 'auth.pending'
                : resetting
                  ? 'auth.sendReset'
                  : creating
                    ? 'auth.create'
                    : 'auth.submit',
            )}
            busy={busy}
            onPress={() => void submit()}
          />
          {mode === 'login' && (
            <Pressable
              disabled={busy}
              accessibilityRole="button"
              onPress={() => switchTo('reset')}
              style={{ alignItems: 'center', minHeight: 48, justifyContent: 'center' }}
            >
              <Text style={{ color: colors.primary, fontWeight: '600', fontSize: 16 }}>
                {t('auth.forgot')}
              </Text>
            </Pressable>
          )}
          {!resetting && googleAvailable && (
            <Pressable
              disabled={busy}
              accessibilityRole="button"
              onPress={() => mutation.mutate(() => google())}
              style={{
                minHeight: 54,
                borderWidth: 1,
                borderColor: colors.border,
                borderRadius: layout.radius,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: colors.field,
              }}
            >
              <Text style={{ fontWeight: '600', color: colors.ink, fontSize: 16 }}>
                {t('auth.google')}
              </Text>
            </Pressable>
          )}
          <Pressable
            disabled={busy}
            accessibilityRole="button"
            style={{ alignItems: 'center', minHeight: 48, justifyContent: 'center' }}
            onPress={() => switchTo(mode === 'login' ? 'register' : 'login')}
          >
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.primary }}>
              {t(resetting ? 'auth.return' : creating ? 'auth.back' : 'auth.switch')}
            </Text>
          </Pressable>
        </View>
      </Reveal>
    </Screen>
  )
}
