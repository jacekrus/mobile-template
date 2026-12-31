import { useColorScheme } from 'react-native'
import { create } from 'zustand'
export const modes = ['system', 'light', 'dark'] as const
const useMode = create<{ index: number; cycle: () => void }>((set) => ({
  index: 0,
  cycle: () => set((s) => ({ index: (s.index + 1) % 3 })),
}))
const day = {
  bg: '#FAF9FF',
  ink: '#1A1939',
  muted: '#615F79',
  field: '#FFFFFF',
  border: '#D8D6E6',
  primary: '#5444E9',
  buttonText: '#FFFFFF',
  error: '#AF2442',
  sky: '#DFDFFF',
  horizon: '#FFCFBB',
  sun: '#FFF8DB',
  far: '#A496ED',
  mid: '#7369D6',
  near: '#46439C',
  star: '#FFFFFF',
}
const night = {
  bg: '#101023',
  ink: '#F8F7FF',
  muted: '#B4B2D0',
  field: '#1C1B33',
  border: '#393751',
  primary: '#B2A5FF',
  buttonText: '#171331',
  error: '#FF9BA8',
  sky: '#13132E',
  horizon: '#9469B5',
  sun: '#FFF2CF',
  far: '#554794',
  mid: '#363273',
  near: '#222052',
  star: '#FFEDD1',
}
export const layout = { radius: 16, gap: 20, padding: 26, maxWidth: 460 }
export function useTheme() {
  const { index, cycle } = useMode()
  const system = useColorScheme()
  const mode = modes[index] ?? 'system'
  const dark = (mode === 'system' ? system : mode) === 'dark'
  return { colors: dark ? night : day, dark, mode, next: modes[(index + 1) % 3]!, cycle }
}
