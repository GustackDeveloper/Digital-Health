import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  iconBgColor: string;
}

export function StatCard({ title, value, icon, iconBgColor }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center space-x-4">
      <div className={`${iconBgColor} p-4 rounded-full`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
