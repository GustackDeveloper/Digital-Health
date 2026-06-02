import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface StepTwoProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  painLevelValue: number;
  onNext: () => void;
  onPrev: () => void;
}

export function StepTwoSymptoms({ register, errors, painLevelValue, onNext, onPrev }: StepTwoProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t('admission.step2')}</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.symptomLabel')}</label>
        <textarea 
          {...register('mainSymptom')}
          placeholder={t('admission.symptomPlaceholder')}
          rows={3} 
          className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 ${errors.mainSymptom ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} 
        />
        {errors.mainSymptom ? (
          <p className="text-red-500 text-xs mt-1">{errors.mainSymptom.message as string}</p>
        ) : (
          <p className="text-xs text-gray-500 mt-1"></p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.durationLabel')}</label>
        <select 
          {...register('symptomDuration')} 
          className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 bg-white ${errors.symptomDuration ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
        >
          <option value="">{t('admission.select')}</option>
          <option value="minutos">{t('admission.durationMin')}</option>
          <option value="horas">{t('admission.durationHours')}</option>
          <option value="dia">{t('admission.durationDay')}</option>
          <option value="dias">{t('admission.durationDays')}</option>
          <option value="semanas">{t('admission.durationWeeks')}</option>
        </select>
        {errors.symptomDuration && <p className="text-red-500 text-xs mt-1">{errors.symptomDuration.message as string}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {t('admission.painLabel')}
        </label>
        <div className="flex items-center space-x-4">
          <span className="text-gray-500 font-bold">0</span>
          <input 
            type="range" 
            {...register('painLevel')}
            min="0" max="10" 
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <span className="text-red-500 font-bold">10</span>
        </div>
        <div className="text-center mt-2 font-bold text-lg text-blue-600">
          {painLevelValue}
        </div>
      </div>

      <div className="flex space-x-4 mt-6">
        <button 
          type="button" 
          onClick={onPrev} 
          className="w-1/3 py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
        >
          {t('admission.back')}
        </button>
        <button 
          type="button" 
          onClick={onNext} 
          className="w-2/3 flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition"
        >
          {t('admission.next')} <ArrowRight className="ml-2 w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
