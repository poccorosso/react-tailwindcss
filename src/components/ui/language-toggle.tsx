import { useTranslation } from 'react-i18next'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAppDispatch, useAppSelector } from '@/store'
import { setLanguage, selectCurrentLanguage, selectAvailableLanguages, type Language } from '@/store/slices/languageSlice'

const LanguageIcon = ({ language }: { language: Language }) => {
  switch (language) {
    case 'en':
      return '🇺🇸'
    case 'ja':
      return '🇯🇵'
    default:
      return '🌐'
  }
}

const getLanguageLabel = (language: Language) => {
  switch (language) {
    case 'en':
      return 'English'
    case 'ja':
      return '日本語'
    default:
      return language
  }
}

export function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const dispatch = useAppDispatch()
  const currentLanguage = useAppSelector(selectCurrentLanguage)
  const availableLanguages = useAppSelector(selectAvailableLanguages)

  const handleLanguageChange = (language: Language) => {
    dispatch(setLanguage(language))
    i18n.changeLanguage(language)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="w-9 px-0">
          <LanguageIcon language={currentLanguage} />
          <span className="sr-only">{t('language.language')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {availableLanguages.map((language) => (
          <DropdownMenuItem
            key={language}
            onClick={() => handleLanguageChange(language)}
            className={currentLanguage === language ? 'bg-accent' : ''}
          >
            <LanguageIcon language={language} />
            <span className="ml-2">{getLanguageLabel(language)}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
