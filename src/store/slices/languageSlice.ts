import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export type Language = 'en' | 'ja'

interface LanguageState {
  currentLanguage: Language
  availableLanguages: Language[]
}

const getStoredLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('language') as Language
    if (stored && ['en', 'ja'].includes(stored)) {
      return stored
    }
    
    // Try to detect browser language
    const browserLang = navigator.language.toLowerCase()
    if (browserLang.startsWith('ja')) {
      return 'ja'
    }
  }
  return 'en'
}

const initialState: LanguageState = {
  currentLanguage: getStoredLanguage(),
  availableLanguages: ['en', 'ja'],
}

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<Language>) => {
      state.currentLanguage = action.payload
      
      // Persist to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('language', action.payload)
      }
    },
  },
})

export const { setLanguage } = languageSlice.actions
export default languageSlice.reducer

// Selectors
export const selectCurrentLanguage = (state: { language: LanguageState }) => state.language.currentLanguage
export const selectAvailableLanguages = (state: { language: LanguageState }) => state.language.availableLanguages
