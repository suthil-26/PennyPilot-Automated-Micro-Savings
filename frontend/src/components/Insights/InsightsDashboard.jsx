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
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 1.5rem" }}>
      <div
        className="table-container"
        style={{
          background: "#ffffff",
          borderRadius: "0.75rem",
          boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
          border: "1px solid #e2e8f0",
          padding: "2rem"
        }}
      >
        {/* Header Section */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", fontWeight: "800", color: "#0f172a", letterSpacing: "-0.025em", margin: 0 }}>
            Financial Insights
          </h2>
          <p style={{ fontSize: "0.875rem", color: "#64748b", marginTop: "0.35rem" }}>
            Track your automated savings velocity and total liquidity across accounts.
          </p>
        </div>

        {/* KPI Cards Grid */}
        <div
          className="insights-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.5rem",
            marginBottom: "2rem"
          }}
        >
          {/* Total Liquidity Card (Blue Border) */}
          <div
            className="insight-card"
            style={{
              border: "1px solid #e2e8f0",
              borderLeft: "4px solid #2563eb",
              backgroundColor: "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              borderRadius: "0.75rem",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)"
            }}
          >
            <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#64748b", marginBottom: "0.25rem" }}>
              Total Liquidity
            </span>
            <span style={{ fontSize: "1.75rem", fontWeight: "800", color: "#0f172a" }}>
              $18496.51
            </span>
            <span style={{ fontSize: "0.75rem", color: "#94a3b8", marginTop: "0.25rem" }}>
              Available across all bank accounts
            </span>
          </div>

          {/* Active Goals Card (Green Border) */}
          <div
            className="insight-card"
            style={{
              border: "1px solid #e2e8f0",
              borderLeft: "4px solid #10b981",
              backgroundColor: "#ffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              borderRadius: "0.75rem",
              boxShadow: "0 1px 3px rgba(0, 0, 0, 0.04)"
            }}
          >
            <span style={{ fontSize: "0.875rem", fontWeight: "600", color: "#64748b", marginBottom: "0.25rem" }}>
              Active Goals
            </span>
            <span style={{ fontSize: "1.75rem", fontWeight: "800", color: "#0f172a" }}>
              4
            </span>
            <span style={{ fontSize: "0.75rem", color: "#94a3b8", marginTop: "0.25rem" }}>
              Saving goals currently in progress
            </span>
          </div>
        </div>

        {/* Chart Section */}
        <div
          className="chart-container"
          style={{
            border: "1px solid #e2e8f0",
            borderRadius: "0.75rem",
            padding: "1.5rem",
            backgroundColor: "#f8fafc"
          }}
        >
          <h3 style={{ fontSize: "0.9375rem", fontWeight: "700", textAlign: "center", color: "#334155", marginBottom: "1.5rem" }}>
            Daily Savings Velocity
          </h3>
          
          <div style={{ height: "300px", width: "100%" }}>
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
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="square" wrapperStyle={{ fontSize: '12px' }} />
                <Bar 
                  dataKey="totalSaved" 
                  name="Total Saved" 
                  fill="#2563eb" 
                  barSize={24} 
                  radius={[4, 4, 0, 0]} 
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