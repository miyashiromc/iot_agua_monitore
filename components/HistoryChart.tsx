
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface HistoryChartProps {
  title: string;
  data: any[];
  dataKey: string;
  color: string;
}

const HistoryChart: React.FC<HistoryChartProps> = ({ title, data, dataKey, color }) => {
  const formattedData = data.map((item, index) => ({
    ...item,
    name: `Rec ${index + 1}`,
  }));

  return (
    <div className="bg-base-300 p-4 sm:p-6 rounded-2xl shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      {data.length > 0 ? (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={formattedData}
              margin={{
                top: 5,
                right: 20,
                left: -10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} />
              <XAxis dataKey="name" stroke="#a6adbb" tick={{ fontSize: 12 }} />
              <YAxis stroke="#a6adbb" tick={{ fontSize: 12 }} domain={['auto', 'auto']} />
              <Tooltip
                contentStyle={{ 
                  backgroundColor: '#191e24', 
                  borderColor: '#374151',
                  borderRadius: '0.5rem'
                }} 
                labelStyle={{ color: '#a6adbb' }}
              />
              <Legend wrapperStyle={{ fontSize: '14px' }} />
              <Line type="monotone" dataKey={dataKey} stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-80 flex items-center justify-center">
            <p className="text-base-content/70">Waiting for data...</p>
        </div>
      )}
    </div>
  );
};

export default HistoryChart;
