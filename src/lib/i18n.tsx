import React, { createContext, useContext, useState } from 'react';

type Language = 'vi' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getSavedLanguage(): Language {
  try {
    const saved = localStorage.getItem('lex_language')
    if (saved === 'vi' || saved === 'en') return saved
  } catch {}
  return 'vi'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(getSavedLanguage)

  const toggleLanguage = () => {
    setLanguage(prev => {
      const next = prev === 'vi' ? 'en' : 'vi'
      try { localStorage.setItem('lex_language', next) } catch {}
      return next
    })
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
