import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface StepOneProps {
  register: UseFormRegister<any>;
  errors: FieldErrors<any>;
  onNext: () => void;
}

export function StepOnePersonalData({ register, errors, onNext }: StepOneProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <h3 className="text-xl font-bold text-gray-800 border-b pb-2">{t('admission.step1')}</h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.firstName')}</label>
          <input 
            {...register('firstName')} 
            type="text" 
            className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} 
          />
          {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message as string}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.lastName')}</label>
          <input 
            {...register('lastName')} 
            type="text" 
            className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 ${errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} 
          />
          {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message as string}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.age')}</label>
          <input 
            {...register('age')} 
            type="number" 
            min="0" 
            className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 ${errors.age ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} 
          />
          {errors.age && <p className="text-red-500 text-xs mt-1">{errors.age.message as string}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.gender')}</label>
          <select 
            {...register('gender')} 
            className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 bg-white ${errors.gender ? 'border-red-500 bg-red-50' : 'border-gray-300'}`}
          >
            <option value="">{t('admission.select')}</option>
            <option value="M">{t('admission.male')}</option>
            <option value="F">{t('admission.female')}</option>
            <option value="Otro">{t('admission.other')}</option>
          </select>
          {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender.message as string}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.contact')}</label>
        <input 
          {...register('contactNumber')} 
          type="tel" 
          className={`w-full rounded-lg p-3 border text-gray-900 focus:ring-blue-500 focus:border-blue-500 ${errors.contactNumber ? 'border-red-500 bg-red-50' : 'border-gray-300'}`} 
        />
        {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber.message as string}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4 border-t pt-4 mt-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.allergies')}</label>
          <input 
            {...register('allergies')} 
            type="text" 
            placeholder={t('admission.allergiesPlaceholder')}
            className="w-full rounded-lg p-3 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">{t('admission.medications')}</label>
          <input 
            {...register('medications')} 
            type="text" 
            placeholder={t('admission.medicationsPlaceholder')}
            className="w-full rounded-lg p-3 border border-gray-300 text-gray-900 focus:ring-blue-500 focus:border-blue-500" 
          />
        </div>
      </div>

      <button 
        type="button" 
        onClick={onNext} 
        className="w-full mt-6 flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition"
      >
        {t('admission.next')} <ArrowRight className="ml-2 w-4 h-4" />
      </button>
    </div>
  );
}
