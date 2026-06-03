'use client';

import { useState } from 'react';
import { Stethoscope, AlertTriangle, ArrowRight, CheckCircle2, Home } from 'lucide-react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { createPatient } from '@/services/api';
import { StepProgress } from '@/components/admision/StepProgress';
import { StepOnePersonalData } from '@/components/admision/StepOnePersonalData';
import { StepTwoSymptoms } from '@/components/admision/StepTwoSymptoms';
import { StepThreeDynamicAnamnesis } from '@/components/admision/StepThreeDynamicAnamnesis';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLanguage } from '@/contexts/LanguageContext';

const formSchema = z.object({
  firstName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  lastName: z.string().min(2, "Los apellidos deben tener al menos 2 caracteres"),
  age: z.any().transform(Number).refine(n => n >= 0 && n <= 120, "Edad no válida"),
  gender: z.enum(["M", "F", "Otro"], { message: "Seleccione una opción válida" }),
  contactNumber: z.string().min(6, "El número de contacto no es válido"),
  mainSymptom: z.string().min(5, "Describa su síntoma con más detalle (mínimo 5 caracteres)"),
  symptomDuration: z.string().min(1, "Seleccione la duración del síntoma"),
  painLevel: z.any().transform(Number).refine(n => n >= 0 && n <= 10),
  dynamicAnswers: z.record(z.string(), z.string()).optional()
});

type FormData = z.infer<typeof formSchema>;

export default function AdmisionPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '', lastName: '', gender: undefined, contactNumber: '',
      mainSymptom: '', symptomDuration: '', painLevel: 5, dynamicAnswers: {}
    },
    mode: 'onChange'
  });

  const mainSymptomValue = watch('mainSymptom') || '';
  const symptomLower = mainSymptomValue.toLowerCase();
  const hasChestPain = symptomLower.includes('pecho') || symptomLower.includes('chest') || symptomLower.includes('respirar') || symptomLower.includes('corazon');
  const hasHeadache = symptomLower.includes('cabeza');
  const hasBleeding = symptomLower.includes('sangrado') || symptomLower.includes('sangre') || symptomLower.includes('bleed') || symptomLower.includes('blut') || symptomLower.includes('кров');

  const painLevelValue = watch('painLevel');

  const { t, language } = useLanguage();

  const handleDynamicChange = (key: string, value: string) => {
    const currentAnswers = watch('dynamicAnswers') || {};
    setValue('dynamicAnswers', { ...currentAnswers, [key]: value });
  };

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['firstName', 'lastName', 'age', 'gender', 'contactNumber']);
    } else if (step === 2) {
      isValid = await trigger(['mainSymptom', 'symptomDuration', 'painLevel']);
    }
    
    if (isValid) {
      setStep(step + 1);
    } else {
      toast.error(t('Por favor, complete correctamente los campos requeridos.'));
    }
  };

  const prevStep = () => setStep(step - 1);

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    const loadingToast = toast.loading('Procesando admisión...');
    
    try {
      // Add the current language to the data payload so the backend can use it for AI translation
      const patientData = {
        ...data,
        language
      };
      await createPatient(patientData);

      toast.success('Registro completado con éxito', { id: loadingToast });
      setSuccess(true);
    } catch (error) {
      console.error(error);
      toast.error('Error de conexión con el servidor.', { id: loadingToast });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Registro Exitoso!</h2>
          <p className="text-gray-600 mb-8">
            Sus datos han sido procesados. Por favor, tome asiento y aguarde en la sala de espera. Un profesional médico lo llamará pronto basándose en la prioridad clínica de sus síntomas.
          </p>
          <button
            onClick={() => {
              setSuccess(false);
              setStep(1);
              reset();
            }}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Nuevo Registro
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-12 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute top-4 left-4 sm:left-8 z-10">
        <Link href="/" className="text-gray-500 hover:text-blue-600 transition flex items-center bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
          <Home className="w-4 h-4 mr-2" />
          <span className="text-sm font-medium">{t('admission.homeBtn') || 'Inicio'}</span>
        </Link>
      </div>
      <LanguageSwitcher />
      <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl mt-8">
        <div className="text-center">
          <Stethoscope className="mx-auto h-12 w-12 text-blue-600" />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            {t('nav.portal')}
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            {t('admission.subtitle')}
          </p>
        </div>

        <StepProgress currentStep={step} />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {step === 1 && (
            <StepOnePersonalData 
              register={register} 
              errors={errors} 
              onNext={nextStep} 
            />
          )}

          {step === 2 && (
            <StepTwoSymptoms 
              register={register} 
              errors={errors} 
              painLevelValue={painLevelValue}
              onNext={nextStep} 
              onPrev={prevStep}
            />
          )}

          {step === 3 && (
            <StepThreeDynamicAnamnesis 
              symptom={mainSymptomValue}
              painLevel={painLevelValue}
              isSubmitting={isSubmitting}
              onDynamicChange={handleDynamicChange}
              onPrev={prevStep}
            />
          )}
        </form>
      </div>
    </div>
  );
}
