'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Locale } from '@/i18n/dictionaries';

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="absolute top-4 right-4 z-50 flex space-x-2">
      <select
        value={locale}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className="bg-white border border-gray-300 text-gray-700 py-1 px-3 rounded-lg text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="es">🇪🇸 Español</option>
        <option value="en">🇬🇧 English</option>
        <option value="de">🇩🇪 Deutsch</option>
        <option value="ru">🇷🇺 Русский</option>
      </select>
    </div>
  );
}
