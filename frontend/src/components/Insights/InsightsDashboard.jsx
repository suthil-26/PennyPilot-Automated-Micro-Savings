import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

const InsightsDashboard = () => {
  // Mock data for the chart based on the image
  const chartData = [
    { date: '2024-04-10', totalSaved: 0 },
    { date: '2024-04-11', totalSaved: 0 },
    { date: '2024-04-12', totalSaved: 5.50 },
    { date: '2024-04-13', totalSaved: 0 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-md shadow-sm border border-gray-200 p-8">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-gray-800">Financial Insights</h2>
          <p className="text-xs text-gray-500 mt-1">
            Track your automated savings velocity and total liquidity across accounts.
          </p>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* Total Liquidity Card (Blue Border) */}
          <div className="border border-gray-200 bg-gray-50 flex flex-col items-center justify-center p-6 border-l-4 border-l-blue-600 rounded-r-md shadow-sm">
            <span className="text-sm font-medium text-gray-600 mb-1">Total Liquidity</span>
            <span className="text-2xl font-bold text-gray-800">$18496.51</span>
            <span className="text-xs text-gray-400 mt-1">Available across all bank accounts</span>
          </div>

          {/* Active Goals Card (Green Border) */}
          <div className="border border-gray-200 bg-gray-50 flex flex-col items-center justify-center p-6 border-l-4 border-l-green-500 rounded-r-md shadow-sm">
            <span className="text-sm font-medium text-gray-600 mb-1">Active Goals</span>
            <span className="text-2xl font-bold text-gray-800">4</span>
            <span className="text-xs text-gray-400 mt-1">Saving goals currently in progress</span>
          </div>

        </div>

        {/* Chart Section */}
        <div className="border border-gray-200 rounded-md p-6 bg-gray-50">
          <h3 className="text-sm font-bold text-center text-gray-700 mb-6">Daily Savings Velocity</h3>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12, fill: '#6b7280' }} 
                  axisLine={false} 
                  tickLine={false} 
                />
                <YAxis 
                  tick={{ fontSize: 12, fill: '#6b7280' }} 
                  axisLine={false} 
                  tickLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  cursor={{ fill: '#f3f4f6' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="square" wrapperStyle={{ fontSize: '12px' }} />
                <Bar 
                  dataKey="totalSaved" 
                  name="Total Saved" 
                  fill="#2563eb" 
                  barSize={20} 
                  radius={[2, 2, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InsightsDashboard;