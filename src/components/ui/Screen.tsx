import { type PropsWithChildren } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'
import { layout, useTheme } from '@/theme'
import { Icon } from './Icon'
import { Landscape } from './Landscape'
export function Screen({ children }: PropsWithChildren) {
  const { colors: c, mode, next, cycle } = useTheme()
  const { t } = useTranslation()
  const safe = useSafeAreaInsets()
  const { height, width } = useWindowDimensions()
  const hero = Math.max(Math.min(width, 540) * 0.62, Math.min(height * 0.35, 340), safe.top + 190)
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={{ flex: 1, backgroundColor: c.bg }}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ alignItems: 'center', paddingBottom: safe.bottom + 32 }}
      >
        <View style={{ width: '100%', maxWidth: 540, height: hero, overflow: 'hidden' }}>
          <Landscape />
          <View
            style={{
              marginTop: safe.top + 12,
              marginHorizontal: layout.padding,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <Icon name="mark" color={c.ink} size={29} />
              <Text style={{ fontWeight: '800', color: c.ink, fontSize: 24, letterSpacing: -1 }}>
                {t('brand')}
              </Text>
            </View>
            <Pressable
              testID="theme"
              accessibilityRole="button"
              accessibilityLabel={t('theme.change', {
                current: t(`theme.${mode}`),
                next: t(`theme.${next}`),
              })}
              onPress={cycle}
              style={{
                minHeight: 44,
                backgroundColor: c.bg,
                paddingHorizontal: 14,
                borderRadius: 24,
                flexDirection: 'row',
                gap: 7,
                alignItems: 'center',
              }}
            >
              <Icon name={mode} color={c.ink} size={17} />
              <Text style={{ fontSize: 14, fontWeight: '600', color: c.ink }}>
                {t(`theme.${mode}`)}
              </Text>
            </Pressable>
          </View>
        </View>
        <View
          style={{
            width: '100%',
            maxWidth: layout.maxWidth,
            paddingHorizontal: layout.padding,
            gap: 28,
          }}
        >
          {children}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}
export function Heading({ title, subtitle }: { title: string; subtitle: string }) {
  const { colors: c } = useTheme()
  return (
    <View style={{ gap: 8 }}>
      <Text
        accessibilityRole="header"
        style={{ fontSize: 36, fontWeight: '800', letterSpacing: -1.3, color: c.ink }}
      >
        {title}
      </Text>
      <Text style={{ fontSize: 17, color: c.muted }}>{subtitle}</Text>
    </View>
  )
}
