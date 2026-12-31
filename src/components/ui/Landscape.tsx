import Svg, { Defs, LinearGradient, Stop, Rect, Circle, Path, G } from 'react-native-svg'
import { useTheme } from '@/theme'
import { StyleSheet } from 'react-native'
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated'
export function Landscape() {
  const { colors: c, dark } = useTheme()
  const reduced = useReducedMotion()
  return (
    <Animated.View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      entering={reduced ? undefined : FadeIn.duration(320)}
    >
      <Svg width="100%" height="100%" viewBox="0 0 400 290" preserveAspectRatio="xMidYMax slice">
        <Defs>
          <LinearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0" stopColor={c.sky} />
            <Stop offset="68%" stopColor={c.horizon} />
          </LinearGradient>
          <LinearGradient id="water" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0" stopColor={c.horizon} />
            <Stop offset="1" stopColor={c.mid} />
          </LinearGradient>
        </Defs>
        <Rect width={400} height={290} fill="url(#sky)" />
        {[85, 65, 46].map((r) => (
          <Circle key={r} cx={234} cy={162} r={r} fill={c.sun} opacity={0.13} />
        ))}
        <Circle cx={234} cy={162} r={34} fill={c.sun} />
        {[
          [62, 114],
          [145, 96],
          [308, 115],
          [195, 80],
          [335, 150],
          [99, 137],
        ].map(([x, y], i) => (
          <Path
            key={i}
            transform={'translate(' + x + ' ' + y + ')'}
            d="M0 -6Q0 0 4 0Q0 0 0 6Q0 0 -4 0Q0 0 0 -6"
            fill={c.star}
          />
        ))}
        <Path
          d="M0 148L42 158L94 141L126 158L143 155L200 181L258 177L323 151L340 155L400 128V210H0Z"
          fill={c.far}
        />
        <Path
          d="M0 159Q49 151 121 179L159 182L202 194L294 178L333 165L400 161V210H0Z"
          fill={c.mid}
        />
        <Rect y={194} width={400} height={96} fill="url(#water)" />
        <G stroke={c.sun} strokeWidth={2} strokeLinecap="round" opacity={0.7}>
          <Path d="M204 196h60M218 201h31M227 206h30M209 212h30M230 218h12M222 224h9M252 230h20M140 214h19M291 205h22" />
        </G>
        <Path
          d="M0 175Q65 184 95 200Q170 221 187 239L0 267Z M400 175Q383 183 362 199Q325 208 304 222L400 239Z"
          fill={c.near}
        />
        {Array.from({ length: 25 }, (_, i) => {
          const x = i < 13 ? i * 8 : 400 - (i - 13) * 7
          const y = 183 + Math.min(x, 400 - x) * 0.39
          const s = (0.55 + ((i * 17) % 11) / 12) * (1 - Math.min(x, 400 - x) / 175)
          return (
            <Path
              key={i}
              transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}
              d="M0 -37L-6 -19H-3L-9 -9H-5L-11 0H11L5 -9H9L3 -19H6Z"
              fill={c.near}
            />
          )
        })}
        <Path d="M0 222Q83 219 169 245Q258 266 400 214V290H0Z" fill={c.bg} />
        <Path
          d="M108 119q6 -1 10 5q2 -6 9 -7M134 130q5 0 8 4q2 -5 7 -5"
          fill="none"
          stroke={dark ? c.star : c.near}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
      </Svg>
    </Animated.View>
  )
}
