'use client';

import Link from 'next/link';
import { Activity, Users, Stethoscope } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4 relative">
      <LanguageSwitcher />
      <div className="max-w-4xl w-full text-center mt-8">
        <Activity className="w-24 h-24 text-blue-600 mx-auto mb-8" />
        <h1 className="text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
          {t('home.title1')}<span className="text-blue-600">{t('home.title2')}</span>
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          {t('home.subtitle')}
        </p>

        <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <Link href="/admision" className="group block p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-blue-100">
            <Users className="w-12 h-12 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('home.patientPortal')}</h2>
            <p className="text-gray-500">{t('home.patientDesc')}</p>
          </Link>

          <Link href="/dashboard" className="group block p-8 bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-green-100">
            <Stethoscope className="w-12 h-12 text-green-500 mb-4 group-hover:scale-110 transition-transform" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">{t('home.doctorPortal')}</h2>
            <p className="text-gray-500">{t('home.doctorDesc')}</p>
          </Link>
        </div>
      </div>
    </div>
  );
}
