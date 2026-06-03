import { useState, useEffect } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { generateAIQuestions } from '@/services/api';

interface StepThreeProps {
  symptom: string;
  painLevel: number;
  isSubmitting: boolean;
  onDynamicChange: (key: string, value: string) => void;
  onPrev: () => void;
}

export function StepThreeDynamicAnamnesis({ 
  symptom, 
  painLevel,
  isSubmitting, 
  onDynamicChange, 
  onPrev 
}: StepThreeProps) {
  const { t, language } = useLanguage();
  const [questions, setQuestions] = useState<{id: string, question: string, type: string}[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      try {
        const response = await generateAIQuestions(symptom, painLevel, language);
        if (response && response.questions) {
          setQuestions(response.questions);
        }
      } catch (error) {
        console.error("Failed to fetch AI questions", error);
        // Fallback genérico en caso de error de red
        setQuestions([
          { id: 'duration', question: t('admission.durationMin'), type: 'text' }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    if (symptom) {
      fetchQuestions();
    }
  }, [symptom, painLevel, language, t]);

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
      <h3 className="text-xl font-bold text-gray-800 border-b pb-2 flex items-center">
        <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
        {t('admission.step3')}
      </h3>
      
      <p className="text-sm text-gray-600 mb-4">
        {t('admission.dynamicInfo')}
      </p>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-8 space-y-4">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-sm text-gray-500">
            {language === 'es' ? 'La Inteligencia Artificial está analizando tus síntomas...' : 
             language === 'en' ? 'AI is analyzing your symptoms...' : 
             language === 'de' ? 'Die KI analysiert Ihre Symptome...' : 
             'ИИ анализирует ваши симптомы...'}
          </p>
        </div>
      ) : questions.length === 0 ? (
        <div className="bg-blue-50 p-4 rounded-lg text-blue-800 text-sm">
          {t('admission.noAdditionalQuestions')}
        </div>
      ) : (
        <div className="space-y-6">
          {questions.map((q, index) => (
            <div key={q.id} className="bg-indigo-50 p-4 rounded-lg border border-indigo-100 shadow-sm">
              <label className="block text-sm font-semibold text-indigo-900 mb-3">
                {index + 1}. {q.question}
              </label>
              
              {/* Render condicional basado en el tipo de pregunta devuelto por la IA */}
              <div className="flex flex-col space-y-2">
                {q.type === 'boolean' ? (
                  <div className="flex space-x-4 mb-2">
                    <label className="flex items-center cursor-pointer bg-white px-3 py-2 rounded border hover:bg-gray-50">
                      <input 
                        type="radio" 
                        name={q.id} 
                        value="yes" 
                        onChange={() => onDynamicChange(q.question, t('admission.yes'))} 
                        className="w-4 h-4 text-indigo-600" 
                      />
                      <span className="ml-2 text-sm font-medium text-gray-700">{t('admission.yes')}</span>
                    </label>
                    <label className="flex items-center cursor-pointer bg-white px-3 py-2 rounded border hover:bg-gray-50">
                      <input 
                        type="radio" 
                        name={q.id} 
                        value="no" 
                        onChange={() => onDynamicChange(q.question, t('admission.no'))} 
                        className="w-4 h-4 text-indigo-600" 
                      />
                      <span className="ml-2 text-sm font-medium text-gray-700">{t('admission.no')}</span>
                    </label>
                  </div>
                ) : (
                  <input
                    type="text"
                    placeholder={
                      language === 'es' ? 'Tu respuesta aquí...' : 
                      language === 'en' ? 'Your answer here...' : 
                      language === 'de' ? 'Ihre Antwort hier...' : 
                      'Ваш ответ здесь...'
                    }
                    onChange={(e) => {
                      if (e.target.value.trim() !== '') {
                        onDynamicChange(q.question, e.target.value);
                      }
                    }}
                    className="w-full p-2 text-sm border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-gray-900"
                  />
                )}
              </div>
            </div>
          ))}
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
          disabled={isSubmitting || isLoading} 
          className="w-2/3 flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 disabled:bg-gray-400 transition"
        >
          {isSubmitting ? t('admission.processing') : t('admission.finish')}
        </button>
      </div>
    </div>
  );
}
