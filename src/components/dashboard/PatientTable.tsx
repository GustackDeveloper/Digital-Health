import { IPatient } from '@/types';
import { User, CheckCircle, Eye } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface PatientTableProps {
  patients: IPatient[];
  title: string;
  emptyMessage: string;
  isConsultation?: boolean;
  onActionClick: (id: string, newStatus: 'in-consultation' | 'discharged') => void;
  onViewDetails: (patient: IPatient) => void;
}

export function PatientTable({ patients, title, emptyMessage, isConsultation = false, onActionClick, onViewDetails }: PatientTableProps) {
  const { t, language } = useLanguage();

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

  const getTriageLabel = (level: number) => {
    switch (level) {
      case 1: return t('dashboard.triage1');
      case 2: return t('dashboard.triage2');
      case 3: return t('dashboard.triage3');
      case 4: return t('dashboard.triage4');
      case 5: return t('dashboard.triage5');
      default: return t('dashboard.triageUnknown');
    }
  };

  return (
    <div className={`bg-white rounded-2xl shadow-sm overflow-hidden mb-8 ${isConsultation ? 'border border-blue-100' : ''}`}>
      <div className={`p-6 border-b border-gray-100 flex justify-between items-center ${isConsultation ? 'bg-blue-50' : ''}`}>
        <h2 className={`text-lg font-bold ${isConsultation ? 'text-blue-900' : 'text-gray-800'}`}>
          {title} ({patients.length})
        </h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">{t('dashboard.thPriority')}</th>
              <th className="px-6 py-4">{t('dashboard.thPatient')}</th>
              <th className="px-6 py-4">{t('dashboard.thSymptom')}</th>
              <th className="px-6 py-4">{t('dashboard.thAI')}</th>
              <th className="px-6 py-4">{t('dashboard.thAction')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {patients.map((patient) => (
              <tr key={patient._id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getTriageColor(patient.triageLevel)}`}>
                    {getTriageLabel(patient.triageLevel)}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center ${isConsultation ? 'bg-blue-100' : 'bg-gray-100'}`}>
                      <User className={`h-5 w-5 ${isConsultation ? 'text-blue-500' : 'text-gray-500'}`} />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{patient.firstName} {patient.lastName}</div>
                      <div className="text-sm text-gray-500">{patient.age} años • {patient.gender}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 font-medium">
                    {patient.clinicalSummary ? (patient.clinicalSummary as any)[language] || patient.mainSymptom : patient.mainSymptom}
                  </div>
                  <div className="text-xs text-gray-500">Dolor: {patient.painLevel}/10 • {patient.symptomDuration}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 max-w-xs break-words">
                    {patient.translatedReasoning ? (patient.translatedReasoning as any)[language] || patient.triageReasoning : patient.triageReasoning}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium flex space-x-2">
                  <button
                    onClick={() => onViewDetails(patient)}
                    className="text-gray-600 hover:text-gray-900 bg-gray-100 p-2 rounded-lg font-medium transition flex items-center"
                    title={t('dashboard.btnView')}
                  >
                    <Eye className="w-5 h-5" />
                  </button>

                  {isConsultation ? (
                    <button
                      onClick={() => onActionClick(patient._id, 'discharged')}
                      className="text-green-600 hover:text-green-900 bg-green-50 px-4 py-2 rounded-lg font-medium transition flex items-center"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      {t('dashboard.btnDischarge')}
                    </button>
                  ) : (
                    <button
                      onClick={() => onActionClick(patient._id, 'in-consultation')}
                      className="text-blue-600 hover:text-blue-900 bg-blue-50 px-4 py-2 rounded-lg font-medium transition"
                    >
                      {t('dashboard.btnCall')}
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {patients.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
