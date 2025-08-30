
import React, { useState, useEffect } from 'react';
import type { TemperatureData, TurbidityData } from '../types';
import DataCard from './DataCard';
import HistoryChart from './HistoryChart';
import Header from './Header';

interface DashboardProps {
  temperatureData: TemperatureData[];
  turbidityData: TurbidityData[];
  loading: boolean;
  error: string | null;
}

const WaterDropletIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a7 7 0 01-.88-13.91A7 7 0 0117.9 8.1a7 7 0 01-10.9 7.9z" />
    </svg>
);

const ThermometerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V4a2 2 0 00-4 0v12a4 4 0 104 0zM13 16a4 4 0 11-4 0m4 0h-4" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 13h0" />
    </svg>
);


const Dashboard: React.FC<DashboardProps> = ({ temperatureData, turbidityData, loading, error }) => {
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    if (temperatureData.length > 0 || turbidityData.length > 0) {
      setLastUpdated(new Date());
    }
  }, [temperatureData, turbidityData]);

  const latestTemperature = temperatureData.length > 0 ? temperatureData[temperatureData.length - 1] : null;
  const latestTurbidity = turbidityData.length > 0 ? turbidityData[turbidityData.length - 1] : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center">
          <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg">Connecting to Realtime Database...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-8 bg-base-300 rounded-lg shadow-xl">
          <h2 className="text-2xl font-bold text-error mb-2">Connection Error</h2>
          <p>{error}</p>
          <p className="mt-4 text-sm text-base-content/70">Please check your Firebase configuration and network connection.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      <Header lastUpdated={lastUpdated} />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <DataCard
          title="Current Temperature"
          value={latestTemperature?.celsius?.toFixed(2) ?? 'N/A'}
          unit="°C"
          icon={<ThermometerIcon />}
          color="info"
        />
        <DataCard
          title="Current Turbidity"
          value={latestTurbidity?.ntu?.toFixed(2) ?? 'N/A'}
          unit="NTU"
          icon={<WaterDropletIcon />}
          color="success"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <HistoryChart title="Temperature History (°C)" data={temperatureData} dataKey="celsius" color="#3abff8" />
        <HistoryChart title="Turbidity History (NTU)" data={turbidityData} dataKey="ntu" color="#36d399" />
      </div>
    </main>
  );
};

export default Dashboard;
