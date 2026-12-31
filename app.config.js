const fs = require('node:fs')
const { parseEnv } = require('node:util')
// Expo can evaluate this file before loading .env (e.g. during export).
const local = fs.existsSync('./.env') ? parseEnv(fs.readFileSync('./.env', 'utf8')) : {}
const kotlinVersion = '2.3.20'
const dev = (process.env.APP_VARIANT || local.APP_VARIANT) === 'development'
const android = fs.existsSync('./google-services.json')
const ios = fs.existsSync('./GoogleService-Info.plist')
const firebase = android || ios
const packageName = process.env.ANDROID_PACKAGE || local.ANDROID_PACKAGE || 'com.example.luma'
const client = android
  ? JSON.parse(
      fs.readFileSync('./google-services.json', 'utf8').replace(/^\uFEFF/, ''),
    ).client?.find((entry) => entry.client_info?.android_client_info?.package_name === packageName)
  : undefined
if (android && !client) {
  throw Error(
    'No Firebase client for ' +
      packageName +
      '. Check package_name in google-services.json and set ANDROID_PACKAGE in the mobile .env before prebuild.',
  )
}
const googleWebClientId =
  process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
  local.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID ||
  client?.oauth_client?.find((entry) => entry.client_type === 3)?.client_id
module.exports = {
  name: 'Luma',
  extra: { googleWebClientId, googleAndroid: android, googleIos: ios },
  slug: 'luma-mobile',
  scheme: 'lumamobile',
  version: '1.0.0',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: 'com.example.luma',
    ...(ios ? { googleServicesFile: './GoogleService-Info.plist' } : {}),
    infoPlist: dev ? { NSAppTransportSecurity: { NSAllowsLocalNetworking: true } } : {},
  },
  android: {
    package: packageName,
    ...(android ? { googleServicesFile: './google-services.json' } : {}),
  },
  plugins: [
    'expo-router',
    ['./plugins/withKotlin', { version: kotlinVersion }],
    'expo-secure-store',
    'expo-localization',
    'expo-dev-client',
    ...(firebase
      ? [
          '@react-native-firebase/app',
          '@react-native-firebase/auth',
          ['@react-native-google-signin/google-signin', { iosDependencyManager: 'spm' }],
        ]
      : []),
    [
      'expo-build-properties',
      { android: { usesCleartextTraffic: dev, kotlinVersion }, ios: { useFrameworks: 'dynamic' } },
    ],
  ],
}
