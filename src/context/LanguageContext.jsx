import { createContext, useState, useEffect, useMemo, useCallback } from 'react'
import { translations } from '../i18n/translations'

const STORAGE_KEY = 'space-explorer-lang'

export const LanguageContext = createContext(null)

function getInitialLanguage() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'en' || saved === 'ka') return saved
  return 'en'
}

function getNested(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language)
    document.documentElement.setAttribute('lang', language)
  }, [language])

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ka' : 'en'))
  }

  const t = useCallback(
    (key) => {
      const result = getNested(translations[language], key)
      return result ?? key
    },
    [language],
  )

  const value = useMemo(() => ({ language, toggleLanguage, t }), [language, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
