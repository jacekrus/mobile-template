import { useState, type Ref } from 'react'
import { View, Text, TextInput, Pressable, type TextInputProps } from 'react-native'
import { useTranslation } from 'react-i18next'
import { useTheme, layout } from '@/theme'
import { Icon } from './Icon'
export function Field({
  kind,
  error,
  inputRef,
  onBlur,
  ...props
}: TextInputProps & {
  kind: 'displayName' | 'email' | 'password'
  error?: string
  inputRef: Ref<TextInput>
}) {
  const { t } = useTranslation()
  const { colors: c } = useTheme()
  const [visible, setVisible] = useState(false)
  const [focused, setFocused] = useState(false)
  const secret = kind === 'password'
  const label = t(`auth.${kind}`)
  return (
    <View style={{ gap: 8 }}>
      <Text style={{ color: c.ink, fontWeight: '600', fontSize: 15 }}>{label}</Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderRadius: layout.radius,
          borderWidth: 1.5,
          borderColor: error ? c.error : focused ? c.primary : c.border,
          backgroundColor: c.field,
          paddingLeft: 16,
          paddingRight: 4,
        }}
      >
        <Icon name={kind} color={focused ? c.primary : c.muted} />
        <TextInput
          ref={inputRef}
          testID={kind}
          accessibilityLabel={label}
          placeholder={t(
            secret ? 'auth.passwordHint' : kind === 'email' ? 'auth.emailHint' : 'auth.nameHint',
          )}
          placeholderTextColor={c.muted}
          style={{ flex: 1, minHeight: 56, paddingHorizontal: 12, color: c.ink, fontSize: 16 }}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType={kind === 'email' ? 'email-address' : 'default'}
          autoComplete={secret ? 'current-password' : kind === 'email' ? 'email' : 'name'}
          secureTextEntry={secret && !visible}
          onFocus={() => setFocused(true)}
          onBlur={(e) => {
            setFocused(false)
            onBlur?.(e)
          }}
          {...props}
        />
        {secret && (
          <Pressable
            accessibilityLabel={t(visible ? 'auth.hide' : 'auth.show')}
            accessibilityRole="button"
            onPress={() => setVisible((v) => !v)}
            style={{ width: 48, height: 48, alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name={visible ? 'hidden' : 'eye'} color={c.muted} />
          </Pressable>
        )}
      </View>
      {error && (
        <Text accessibilityRole="alert" style={{ color: c.error }}>
          {error}
        </Text>
      )}
    </View>
  )
}
