
import React from 'react';

interface HeaderProps {
  lastUpdated: Date | null;
}

const Header: React.FC<HeaderProps> = ({ lastUpdated }) => {
  return (
    <div className="mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white">IoT Water Quality Dashboard</h1>
            <p className="mt-1 text-base-content/70">Real-time sensor data from ESP32</p>
        </div>
        <div className="mt-4 sm:mt-0 text-right">
            <span className="text-sm font-medium text-success">● Live</span>
            {lastUpdated && (
                 <p className="text-xs text-base-content/60">
                    Last update: {lastUpdated.toLocaleTimeString()}
                </p>
            )}
        </div>
      </div>
      <div className="mt-4 border-b border-base-content/10"></div>
    </div>
  );
};

export default Header;
