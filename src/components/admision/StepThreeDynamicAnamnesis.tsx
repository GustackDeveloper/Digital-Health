import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface StepThreeProps {
  hasChestPain: boolean;
  hasHeadache: boolean;
  hasBleeding: boolean;
  isSubmitting: boolean;
  onDynamicChange: (key: string, value: string) => void;
  onPrev: () => void;
}

export function StepThreeDynamicAnamnesis({ 
  hasChestPain, 
  hasHeadache, 
  hasBleeding, 
  isSubmitting, 
  onDynamicChange, 
  onPrev 
}: StepThreeProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <h3 className="text-xl font-bold text-gray-800 border-b pb-2 flex items-center">
        <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
        {t('admission.step3')}
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        {t('admission.dynamicInfo')}
      </p>

      {(!hasChestPain && !hasHeadache && !hasBleeding) && (
        <div className="bg-blue-50 p-4 rounded-lg text-blue-800 text-sm">
          {t('admission.noAdditionalQuestions')}
        </div>
      )}

      {hasChestPain && (
        <div className="space-y-4 bg-red-50 p-4 rounded-lg border border-red-100">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">{t('admission.chestPain1')}</label>
            <div className="flex space-x-4">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="radiatesToLeftArm" value="yes" onChange={() => onDynamicChange('radiatesToLeftArm', 'yes')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.yes')}</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="radiatesToLeftArm" value="no" onChange={() => onDynamicChange('radiatesToLeftArm', 'no')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.no')}</span>
              </label>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">{t('admission.chestPain2')}</label>
            <div className="flex space-x-4">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="shortnessOfBreath" value="yes" onChange={() => onDynamicChange('shortnessOfBreath', 'yes')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.yes')}</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="shortnessOfBreath" value="no" onChange={() => onDynamicChange('shortnessOfBreath', 'no')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.no')}</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {hasHeadache && (
        <div className="space-y-4 bg-orange-50 p-4 rounded-lg border border-orange-100">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">{t('admission.headache')}</label>
            <div className="flex space-x-4">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="worstHeadache" value="yes" onChange={() => onDynamicChange('worstHeadache', 'yes')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.yes')}</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="worstHeadache" value="no" onChange={() => onDynamicChange('worstHeadache', 'no')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.no')}</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {hasBleeding && (
        <div className="space-y-4 bg-red-50 p-4 rounded-lg border border-red-100">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">{t('admission.bleeding')}</label>
            <div className="flex space-x-4">
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="severeBleeding" value="yes" onChange={() => onDynamicChange('severeBleeding', 'yes')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.yes')}</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input type="radio" name="severeBleeding" value="no" onChange={() => onDynamicChange('severeBleeding', 'no')} className="w-4 h-4 text-blue-600" />
                <span className="ml-2 text-sm text-gray-700">{t('admission.no')}</span>
              </label>
            </div>
          </div>
        </div>
      )}

      <div className="flex space-x-4 mt-8">
        <button 
          type="button" 
          onClick={onPrev} 
          className="w-1/3 py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition"
        >
          {t('admission.back')}
        </button>
        <button 
          type="submit" 
          disabled={isSubmitting} 
          className="w-2/3 flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 transition"
        >
          {isSubmitting ? t('admission.processing') : t('admission.finish')}
        </button>
      </div>
    </div>
  );
}
