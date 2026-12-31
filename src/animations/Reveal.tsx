import type { PropsWithChildren } from 'react'
import Animated, { FadeInDown, Easing, useReducedMotion } from 'react-native-reanimated'
export function Reveal({ children, delay = 0 }: PropsWithChildren<{ delay?: number }>) {
  const reduced = useReducedMotion()
  return (
    <Animated.View
      entering={
        reduced
          ? undefined
          : FadeInDown.duration(280)
              .delay(delay)
              .easing(Easing.bezier(0.23, 1, 0.32, 1))
      }
    >
      {children}
    </Animated.View>
  )
}
