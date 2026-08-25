import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    api.get("/insights/dashboard").then((res) => setData(res.data));
  }, [navigate]);

  return (
    <div>
      <h2>Dashboard</h2>
      <div>
        <span>Total Liquidity</span>
        <span data-testid="total-liquidity">{data?.totalBalance ?? 0}</span>
      </div>
      <div>
        <span>Daily Savings Velocity</span>
        <span data-testid="daily-savings-velocity">{data?.dailySavingsVelocity ?? 0}</span>
      </div>
      <div data-testid="chart-container">
        {/* Chart rendering placeholder — confirm against SRS 14.3 if it specifies a charting library */}
      </div>
    </div>
  );
}

export default Dashboard;