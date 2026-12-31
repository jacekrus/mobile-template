import { createInstance } from 'i18next'
import { initReactI18next } from 'react-i18next'
import { getLocales } from 'expo-localization'
import en from './locales/en.json'
declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: typeof en }
  }
}
const i18n = createInstance()
const resources = { en: { translation: en } }
void i18n.use(initReactI18next).init({
  resources,
  lng:
    getLocales().find((l) => l.languageCode && l.languageCode in resources)?.languageCode ?? 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  initAsync: false,
  showSupportNotice: false,
})
export default i18n
