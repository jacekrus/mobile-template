import '@/i18n'
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { useSession } from './store'
import Login from './Login'
import Home from '../home/Home'
import { register, resetPassword, signIn, resend } from './firebase'
import { google } from './google'
jest.mock('./google', () => ({ googleAvailable: true, google: jest.fn() }))
jest.mock('./firebase', () => ({
  signIn: jest.fn(),
  register: jest.fn(),
  resetPassword: jest.fn(),
  resend: jest.fn(),
}))
jest.mock('@/api/firebase', () => ({ auth: { currentUser: null } }))
jest.mock('@react-native-firebase/auth', () => ({ signOut: jest.fn() }))
jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: { View: jest.requireActual('react-native').View },
  useReducedMotion: () => true,
}))
jest.mock('expo-secure-store', () => ({ setItemAsync: jest.fn(), deleteItemAsync: jest.fn() }))
jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(async () => {}),
  NotificationFeedbackType: { Success: 'success' },
}))
jest.setTimeout(90000)
function Flow() {
  return useSession((s) => s.session) ? <Home /> : <Login />
}
function mount() {
  render(
    <SafeAreaProvider
      initialMetrics={{
        frame: { x: 0, y: 0, width: 390, height: 840 },
        insets: { top: 0, bottom: 0, left: 0, right: 0 },
      }}
    >
      <QueryClientProvider client={new QueryClient()}>
        <Flow />
      </QueryClientProvider>
    </SafeAreaProvider>,
  )
}
test('rejects empty fields locally and reveals the password on demand', async () => {
  mount()
  fireEvent.press(screen.getByText('Sign in'))
  expect(await screen.findByText('Enter a valid email address.')).toBeTruthy()
  expect(screen.getByText('Enter your password.')).toBeTruthy()
  expect(signIn).not.toHaveBeenCalled()
  fireEvent.press(screen.getByTestId('theme'))
  expect(screen.getByText('Light')).toBeTruthy()
  fireEvent.press(screen.getByTestId('theme'))
  expect(screen.getByText('Dark')).toBeTruthy()
  fireEvent.press(screen.getByLabelText('Show password'))
  expect(screen.getByTestId('password').props.secureTextEntry).toBe(false)
})
test('shows an error and recovers when the Firebase observer supplies the profile', async () => {
  jest
    .mocked(signIn)
    .mockRejectedValueOnce(new Error())
    .mockImplementationOnce(async () => {
      useSession.setState({
        session: {
          googleLinked: false,
          user: {
            id: 'uid',
            displayName: 'Ada',
            email: 'ada@example.com',
            avatarUrl: null,
            emailVerified: true,
          },
        },
      })
    })
  mount()
  fireEvent.changeText(screen.getByTestId('email'), 'ada@example.com')
  fireEvent.changeText(screen.getByTestId('password'), 'example')
  fireEvent.press(screen.getByText('Sign in'))
  expect(await screen.findByText('Sign-in is unavailable. Try again later.')).toBeTruthy()
  fireEvent.press(screen.getByText('Sign in'))
  expect(await screen.findByText('Hello, Ada')).toBeTruthy()
  fireEvent.press(screen.getByText('Sign out'))
  expect(await screen.findByText('Welcome back')).toBeTruthy()
})
test('registration checks the password and sends the chosen name', async () => {
  mount()
  fireEvent.press(screen.getByText('New here? Create an account'))
  fireEvent.changeText(screen.getByTestId('displayName'), 'Ada')
  fireEvent.changeText(screen.getByTestId('email'), 'ada@example.com')
  fireEvent.changeText(screen.getByTestId('password'), 'short')
  fireEvent.press(screen.getByRole('button', { name: 'Create account' }))
  expect(await screen.findByText('Use 12 to 128 characters.')).toBeTruthy()
  fireEvent.changeText(screen.getByTestId('password'), 'example password')
  fireEvent.press(screen.getByRole('button', { name: 'Create account' }))
  await waitFor(() =>
    expect(register).toHaveBeenCalledWith({
      displayName: 'Ada',
      email: 'ada@example.com',
      password: 'example password',
    }),
  )
})
test('Google uses the sign-in flow', async () => {
  mount()
  fireEvent.press(screen.getByText('Continue with Google'))
  await waitFor(() => expect(google).toHaveBeenCalledWith())
})
test('requests a password reset without a password', async () => {
  mount()
  fireEvent.press(screen.getByText('Forgot password?'))
  expect(screen.queryByTestId('password')).toBeNull()
  fireEvent.changeText(screen.getByTestId('email'), 'ada@example.com')
  fireEvent.press(screen.getByText('Send reset link'))
  expect(await screen.findByText(/If an account exists/)).toBeTruthy()
  expect(resetPassword).toHaveBeenCalledWith('ada@example.com')
})
test('unverified account can request another message', async () => {
  useSession.setState({ pending: 'verify' })
  mount()
  expect(screen.queryByTestId('password')).toBeNull()
  fireEvent.press(screen.getByText('Resend email'))
  expect(await screen.findByText('Verification email sent.')).toBeTruthy()
  expect(resend).toHaveBeenCalled()
})
