import Svg, { Path } from 'react-native-svg'
const paths = {
  displayName: 'M16 8a4 4 0 11-8 0a4 4 0 018 0M4 21a8 7 0 0116 0',
  email: 'M3 5H21V19H3Z M3 6L12 13L21 6',
  password: 'M5 10H19V21H5Z M8 10V7a4 4 0 018 0V10 M12 14V17',
  arrow: 'M4 12H20 M14 6L20 12L14 18',
  eye: 'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 11-6 0a3 3 0 016 0',
  hidden: 'M3 3L21 21M9 5Q17 4 22 12L19 16 M5 8L2 12Q8 21 16 18',
  dark: 'M20 15A9 9 0 019 3A9 9 0 1020 15Z',
  system: 'M3 4H21V17H3Z M12 17V21 M8 21H16',
  light:
    'M17 12a5 5 0 11-10 0a5 5 0 0110 0 M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4',
  mark: 'M2 15Q12 -4 22 15M2 16H22M6 20H18 M12 2V4 M3 5L5 7 M19 7L21 5',
}
export function Icon({
  name,
  color,
  size = 21,
}: {
  name: keyof typeof paths
  color: string
  size?: number
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={paths[name]}
        fill="none"
        stroke={color}
        strokeWidth={name === 'mark' ? 2.5 : 1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
}
