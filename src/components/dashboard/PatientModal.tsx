import { IPatient } from '@/types';
import { X, User, Phone, Clock, Activity, FileText } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface PatientModalProps {
  patient: IPatient | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PatientModal({ patient, isOpen, onClose }: PatientModalProps) {
  const { t } = useLanguage();

  if (!isOpen || !patient) return null;

  const getTriageColor = (level: number) => {
    switch (level) {
      case 1: return 'bg-red-600 text-white';
      case 2: return 'bg-orange-500 text-white';
      case 3: return 'bg-yellow-400 text-gray-900';
      case 4: return 'bg-green-500 text-white';
      case 5: return 'bg-blue-500 text-white';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  const formatAnswers = (answers: Record<string, string>) => {
    if (!answers || Object.keys(answers).length === 0) return 'Ninguna';
    
    const keyMap: Record<string, string> = {
      radiatesToLeftArm: 'Irradiación al brazo/cuello',
      shortnessOfBreath: 'Dificultad respiratoria/Asfixia',
      worstHeadache: 'Peor dolor de cabeza de su vida',
      severeBleeding: 'Sangrado que no se detiene'
    };

    return Object.entries(answers).map(([key, val]) => (
      <div key={key} className="mb-2">
        <span className="font-medium text-gray-700">{keyMap[key] || key}: </span>
        <span className={val === 'yes' ? 'text-red-600 font-bold' : 'text-gray-600'}>
          {val === 'yes' ? 'Sí' : 'No'}
        </span>
      </div>
    ));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gray-50 px-6 py-4 border-b flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800 flex items-center">
            <FileText className="w-5 h-5 mr-2 text-blue-600" />
            {t('dashboard.modalTitle')}
          </h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition"
            title={t('dashboard.modalClose')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          
          {/* Personal Info */}
          <div className="flex items-start space-x-4 mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900">{patient.firstName} {patient.lastName}</h3>
              <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-1 text-gray-400" />
                  {patient.age} {t('dashboard.modalYears')} • {patient.gender}
                </div>
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-1 text-gray-400" />
                  {patient.contactNumber}
                </div>
                <div className="flex items-center col-span-2">
                  <Clock className="w-4 h-4 mr-1 text-gray-400" />
                  {t('dashboard.modalArrival')}: {new Date(patient.createdAt).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' })}
                </div>
              </div>
            </div>
            <div className={`px-4 py-2 rounded-xl text-center font-bold shadow-sm ${getTriageColor(patient.triageLevel)}`}>
              {t('dashboard.modalLevel')} {patient.triageLevel}
            </div>
          </div>

          {/* Medical Details */}
          <div className="space-y-6">
            
            {/* Main Symptom */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 flex items-center">
                <Activity className="w-4 h-4 mr-2" />
                {t('dashboard.modalReason')}
              </h4>
              <p className="text-lg text-gray-900 font-medium mb-2">{patient.mainSymptom}</p>
              <div className="flex space-x-4 text-sm">
                <span className="bg-white px-3 py-1 rounded-md border shadow-sm">
                  <span className="text-gray-500">{t('dashboard.modalDuration')}</span> <span className="font-semibold text-gray-800">{patient.symptomDuration}</span>
                </span>
                <span className="bg-white px-3 py-1 rounded-md border shadow-sm">
                  <span className="text-gray-500">{t('dashboard.modalPain')}</span> <span className="font-bold text-red-600">{patient.painLevel}</span>
                </span>
              </div>
            </div>

            {/* Dynamic Anamnesis */}
            <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
              <h4 className="text-sm font-semibold text-orange-800 uppercase tracking-wider mb-3">
                {t('dashboard.modalDynamic')}
              </h4>
              <div className="text-sm">
                {formatAnswers(patient.dynamicAnswers)}
              </div>
            </div>

            {/* AI Evaluation */}
            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
              <h4 className="text-sm font-semibold text-blue-800 uppercase tracking-wider mb-3">
                {t('dashboard.modalAI')}
              </h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {patient.triageReasoning}
              </p>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-800 font-medium rounded-lg hover:bg-gray-300 transition"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
}
