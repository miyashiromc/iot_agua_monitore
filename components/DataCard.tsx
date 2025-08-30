
import React from 'react';

interface DataCardProps {
  title: string;
  value: string;
  unit: string;
  icon: React.ReactNode;
  color: 'info' | 'success' | 'warning' | 'error';
}

const colorClasses = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
};

const DataCard: React.FC<DataCardProps> = ({ title, value, unit, icon, color }) => {
  return (
    <div className="bg-base-300 p-6 rounded-2xl shadow-lg flex items-center space-x-6 hover:bg-base-100 transition-colors duration-300">
      <div className={`p-4 rounded-full bg-base-100 ${colorClasses[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-base-content/70 text-sm font-medium">{title}</p>
        <p className="text-4xl font-bold text-white">
          {value} <span className="text-2xl text-base-content/80">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default DataCard;
