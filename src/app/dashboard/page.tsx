'use client';

import useSWR from 'swr';
import { Activity, Clock, CheckCircle, AlertOctagon, HeartPulse, LogOut, Search, Home } from 'lucide-react';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { getPatients, updatePatientStatus } from '@/services/api';
import { StatCard } from '@/components/dashboard/StatCard';
import { PatientTable } from '@/components/dashboard/PatientTable';
import { PatientModal } from '@/components/dashboard/PatientModal';
import { IPatient } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<IPatient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const { t } = useLanguage();

  const { data: patients = [], mutate, isLoading } = useSWR('/api/patients', getPatients, {
    refreshInterval: 5000, 
  });

  const handleUpdateStatus = async (id: string, status: 'in-consultation' | 'discharged') => {
    try {
      await updatePatientStatus(id, status);
      mutate(); 
      toast.success(status === 'in-consultation' ? t('dashboard.toastInConsultation') : t('dashboard.toastDischarged'));
    } catch (error) {
      console.error(error);
      toast.error(t('dashboard.toastError'));
    }
  };

  const handleViewDetails = (patient: IPatient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600 font-medium">{t('dashboard.loading')}</span>
      </div>
    );
  }

  // Filtering by search term (First name, Last name, or Symptom)
  const filteredPatients = patients.filter(p => 
    `${p.firstName} ${p.lastName} ${p.mainSymptom}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const waitingPatients = filteredPatients.filter(p => p.status === 'waiting');
  const inConsultationPatients = filteredPatients.filter(p => p.status === 'in-consultation');
  const dischargedCount = patients.filter(p => p.status === 'discharged').length; // Count all (without filter)

  return (
    <div className="min-h-screen bg-gray-100 p-8 relative">
      <LanguageSwitcher />
      <div className="max-w-7xl mx-auto space-y-6 mt-8">
        
        {/* Header */}
        <header className="bg-white p-6 rounded-2xl shadow-sm flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-gray-400 hover:text-blue-600 transition p-2 bg-gray-50 rounded-lg">
              <Home className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 flex items-center">
                <Activity className="w-8 h-8 text-blue-600 mr-3" />
                {t('dashboard.headerTitle')}
              </h1>
              <p className="text-gray-500 mt-1 flex items-center">
                <Clock className="w-4 h-4 mr-1" /> {t('dashboard.realTime')}
              </p>
            </div>
          </div>
          <button 
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition font-medium"
          >
            <LogOut className="w-5 h-5 mr-2" />
            {t('dashboard.logout')}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard 
            title={t('dashboard.statCritical')} 
            value={waitingPatients.filter(p => p.triageLevel <= 2).length} 
            icon={<AlertOctagon className="w-6 h-6 text-red-600" />} 
            iconBgColor="bg-red-100" 
          />
          <StatCard 
            title={t('dashboard.statTotal')} 
            value={waitingPatients.length} 
            icon={<HeartPulse className="w-6 h-6 text-yellow-600" />} 
            iconBgColor="bg-yellow-100" 
          />
          <StatCard 
            title={t('dashboard.statDischarged')} 
            value={dischargedCount} 
            icon={<CheckCircle className="w-6 h-6 text-green-600" />} 
            iconBgColor="bg-green-100" 
          />
        </div>

        {/* Search Bar */}
        <div className="mb-6 bg-white p-4 rounded-xl shadow-sm flex items-center">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input 
            type="text" 
            placeholder={t('dashboard.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 outline-none text-gray-700 placeholder-gray-400 bg-transparent"
          />
        </div>

        <PatientTable 
          patients={inConsultationPatients} 
          title={t('dashboard.tableConsultationTitle')} 
          emptyMessage={t('dashboard.tableConsultationEmpty')} 
          isConsultation={true}
          onActionClick={handleUpdateStatus}
          onViewDetails={handleViewDetails}
        />

        <PatientTable 
          patients={waitingPatients} 
          title={t('dashboard.tableWaitingTitle')} 
          emptyMessage={t('dashboard.tableWaitingEmpty')} 
          onActionClick={handleUpdateStatus}
          onViewDetails={handleViewDetails}
        />

        <PatientModal 
          patient={selectedPatient} 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </div>
  );
}
