
import React from 'react';
import Dashboard from './components/Dashboard';
import { useFirebaseData } from './hooks/useFirebaseData';
import type { TemperatureData, TurbidityData } from './types';

const App: React.FC = () => {
  const { data: temperatureData, loading: tempLoading, error: tempError } = useFirebaseData<TemperatureData>('historial_temperatura');
  const { data: turbidityData, loading: turbLoading, error: turbError } = useFirebaseData<TurbidityData>('historial_turbidez');

  return (
    <div className="min-h-screen bg-base-200 text-base-content font-sans">
      <Dashboard
        temperatureData={temperatureData}
        turbidityData={turbidityData}
        loading={tempLoading || turbLoading}
        error={tempError || turbError}
      />
    </div>
  );
};

export default App;
