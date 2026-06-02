interface StepProgressProps {
  currentStep: number;
}

export function StepProgress({ currentStep }: StepProgressProps) {
  return (
    <div className="flex justify-center mb-8">
      <div className="flex items-center space-x-4">
        <div className={`h-3 w-3 rounded-full ${currentStep >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
        <div className={`h-1 w-12 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
        <div className={`h-3 w-3 rounded-full ${currentStep >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
        <div className={`h-1 w-12 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
        <div className={`h-3 w-3 rounded-full ${currentStep >= 3 ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
      </div>
    </div>
  );
}
