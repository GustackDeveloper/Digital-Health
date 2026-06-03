'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { dictionaries, Locale } from '@/i18n/dictionaries';

interface LanguageContextProps {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('es'); // Default to Spanish as requested originally

  // Simple nested key translator (e.g., 'admission.title')
  const t = (keyString: string) => {
    const keys = keyString.split('.');
    let current: any = dictionaries[locale];
    
    for (const key of keys) {
      if (current[key] === undefined) {
        console.warn(`Translation key not found: ${keyString}`);
        return keyString;
      }
      current = current[key];
    }
    
    return current;
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, language: locale, setLanguage: (lang: string) => setLocale(lang as Locale), t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
