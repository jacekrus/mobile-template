import { ActivityIndicator, Pressable, Text } from 'react-native'
import Animated, { useReducedMotion } from 'react-native-reanimated'
import { useState } from 'react'
import { layout, useTheme } from '@/theme'
import { Icon } from './Icon'
export function Button({
  label,
  onPress,
  busy = false,
}: {
  label: string
  onPress: () => void
  busy?: boolean
}) {
  const { colors: c } = useTheme()
  const [down, setDown] = useState(false)
  const reduced = useReducedMotion()
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy, disabled: busy }}
      disabled={busy}
      onPress={onPress}
      onPressIn={() => setDown(true)}
      onPressOut={() => setDown(false)}
    >
      <Animated.View
        style={{
          transitionProperty: 'transform',
          transitionDuration: reduced ? 0 : 120,
          transform: [{ scale: down && !reduced ? 0.98 : 1 }],
          minHeight: 58,
          borderRadius: layout.radius,
          backgroundColor: c.primary,
          flexDirection: 'row',
          gap: 12,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: down ? 0.86 : 1,
        }}
      >
        {busy && <ActivityIndicator color={c.buttonText} />}
        <Text style={{ fontSize: 17, fontWeight: '700', color: c.buttonText }}>{label}</Text>
        {!busy && <Icon name="arrow" color={c.buttonText} />}
      </Animated.View>
    </Pressable>
  )
}
