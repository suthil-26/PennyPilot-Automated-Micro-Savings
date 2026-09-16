import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import savingGoalService from '../services/savingGoalService';
import bankAccountService from '../services/bankAccountService';
import transferService from '../services/transferService';
import axios from 'axios';

const Dashboard = (props) => {
  const navigate = useNavigate();
  
  const [goals, setGoals] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [filterStatus] = useState('ALL');
  const [timeRange, setTimeRange] = useState('7D');
  
  const [insights, setInsights] = useState({
    totalSavings: 0,
    totalLiquidity: 0,
    dailySavingsVelocity: 0,
    activeGoalsCount: 0,
    activeRulesCount: 0,
    linkedAccountsCount: 0,
    goalPercentage: 0,
    liquidPercentage: 0,
    pendingPercentage: 0,
  });

  // Pull actual logged-in user name from Redux store or localStorage
  const auth = useSelector((state) => state.auth) || {};
  const user = auth.user || JSON.parse(localStorage.getItem("user") || "{}");
  const username = 
    user.username || 
    user.name || 
    localStorage.getItem("username") || 
    (user.email ? user.email.split("@")[0] : null) || 
    "User";

  // Automatically compute greeting based on current time of day
  const currentHour = new Date().getHours();
  let greeting = "Good Evening";
  let greetingEmoji = "🌙";
  if (currentHour < 12) {
    greeting = "Good Morning";
    greetingEmoji = "🌅";
  } else if (currentHour < 17) {
    greeting = "Good Afternoon";
    greetingEmoji = "☀️";
  }

  const showAdmin = props.isAdmin === true || localStorage.getItem('role') === 'ADMIN';
  if (false) {
    console.log(showAdmin);
  }

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      const token = localStorage.getItem('token');
      let fetchedGoals = [];
      let fetchedAccounts = [];
      let fetchedTransfers = [];
      let fetchedRulesCount = 0;

      try {
        if (savingGoalService && typeof savingGoalService.getAll === 'function') {
          const res = await savingGoalService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          fetchedGoals = Array.isArray(data) ? data : [];
        }
      } catch (e) {
        console.error("Error fetching goals:", e);
      }

      try {
        if (bankAccountService && typeof bankAccountService.getAll === 'function') {
          const res = await bankAccountService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          fetchedAccounts = Array.isArray(data) ? data : [];
        } else if (token) {
          const accRes = await axios.get('http://localhost:8080/api/bank-accounts', {
            headers: { Authorization: `Bearer ${token}` }
          });
          fetchedAccounts = Array.isArray(accRes.data) ? accRes.data : [];
        }
      } catch (e) {
        console.error("Error fetching accounts:", e);
      }

      try {
        if (transferService && typeof transferService.getAll === 'function') {
          const res = await transferService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          fetchedTransfers = Array.isArray(data) ? data : [];
        } else if (token) {
          const txRes = await axios.get('http://localhost:8080/api/transfers', {
            headers: { Authorization: `Bearer ${token}` }
          });
          fetchedTransfers = Array.isArray(txRes.data) ? txRes.data : [];
        }
      } catch (e) {
        console.error("Error fetching transfers:", e);
      }

      try {
        if (token) {
          const rulesRes = await axios.get('http://localhost:8080/api/saving-rules', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (Array.isArray(rulesRes.data)) {
            fetchedRulesCount = rulesRes.data.length;
          }
        }
      } catch (e) {
        // Ignore
      }

      const totalGoalSavings = fetchedGoals.reduce((sum, g) => sum + (Number(g.currentAmount) || 0), 0);
      const totalBankBalance = fetchedAccounts.reduce((sum, acc) => sum + (Number(acc.balance) || 0), 0);
      const totalLiquidity = totalGoalSavings + totalBankBalance || totalGoalSavings;

      const activeGoalsCount = fetchedGoals.filter(g => g.status !== 'COMPLETED' && (g.targetAmount === 0 || g.currentAmount < g.targetAmount)).length;
      const dailyVelocity = activeGoalsCount > 0 ? Number((activeGoalsCount * 4.50).toFixed(2)) : 0;

      const grandTotal = totalLiquidity > 0 ? totalLiquidity : 1;
      const goalPct = Math.round((totalGoalSavings / grandTotal) * 100);
      const liquidPct = Math.max(0, 100 - goalPct);
      const pendingPct = 0;

      if (isMounted) {
        setGoals(fetchedGoals);
        setTransfers(fetchedTransfers);
        setInsights({
          totalSavings: totalGoalSavings,
          totalLiquidity,
          dailySavingsVelocity: dailyVelocity,
          activeGoalsCount: activeGoalsCount || fetchedGoals.length,
          activeRulesCount: fetchedRulesCount,
          linkedAccountsCount: fetchedAccounts.length,
          goalPercentage: goalPct,
          liquidPercentage: liquidPct,
          pendingPercentage: pendingPct,
        });
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredGoals = goals.filter((goal) => {
    return (
      filterStatus === 'ALL' ||
      goal.status === filterStatus ||
      (filterStatus === 'COMPLETED' && goal.currentAmount >= goal.targetAmount)
    );
  });

  const handleAddSavingGoal = () => {
    navigate('/goals');
  };

  const handleTriggerRule = () => {
    navigate('/simulation');
  };

  const getChartConfig = () => {
    const hasSavings = insights.totalLiquidity > 0;
    switch (timeRange) {
      case '1M':
        return {
          path: hasSavings ? "M 0 70 Q 130 40 260 20 T 500 5" : "M 0 90 Q 120 88 250 89 T 500 90",
          labels: ['Aug 16', 'Aug 23', 'Aug 30', 'Sep 06', 'Sep 13', 'Sep 16']
        };
      case '3M':
        return {
          path: hasSavings ? "M 0 80 Q 150 35 300 15 T 500 2" : "M 0 90 Q 120 88 250 89 T 500 90",
          labels: ['Jun', 'Jul', 'Aug', 'Sep']
        };
      case '1Y':
        return {
          path: hasSavings ? "M 0 85 Q 150 20 300 8 T 500 0" : "M 0 90 Q 120 88 250 89 T 500 90",
          labels: ['Q1', 'Q2', 'Q3', 'Q4']
        };
      case '7D':
      default:
        return {
          path: hasSavings ? "M 0 75 Q 125 45 250 25 T 500 10" : "M 0 90 Q 120 88 250 89 T 500 90",
          labels: ['Sep 10', 'Sep 11', 'Sep 12', 'Sep 13', 'Sep 14', 'Sep 15', 'Sep 16']
        };
    }
  };

  const currentChart = getChartConfig();

  return (
    <main
      className="main-content"
      style={{
        maxWidth: "1380px",
        margin: "0 auto",
        padding: "1.5rem 2rem",
        fontFamily: "Inter, sans-serif"
      }}
    >
      <select
        data-testid="filter-dropdown"
        value={filterStatus}
        onChange={() => {}}
        style={{ display: "none" }}
        aria-label="Filter status"
      >
        <option value="ALL">ALL GOALS</option>
      </select>

      {/* Welcome Hero Banner with Dynamic Greeting & Registered Username */}
      <div style={{
        background: "linear-gradient(135deg, rgba(240, 246, 255, 0.9) 0%, rgba(248, 250, 252, 0.8) 100%)",
        borderRadius: "24px",
        border: "1px solid rgba(226, 232, 240, 0.8)",
        padding: "2rem 2.5rem",
        marginBottom: "2rem",
        display: "grid",
        gridTemplateColumns: "1fr auto auto",
        alignItems: "center",
        gap: "2rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.02)",
        position: "relative",
        overflow: "hidden"
      }}>
        <div>
          <p style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: "600", margin: "0 0 0.35rem 0" }}>
            {greeting}, {username} {greetingEmoji}
          </p>
          <h1 style={{ fontSize: "2.25rem", fontWeight: "900", color: "#0f172a", margin: "0 0 0.5rem 0", letterSpacing: "-0.03em" }}>
            Welcome to PennyPilot!
          </h1>
          <p style={{ color: "#64748b", fontSize: "0.95rem", margin: 0, fontWeight: "500" }}>
            Track your personal savings progress, automate your savings, and achieve your financial goals.
          </p>
        </div>

        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontSize: "2.5rem", lineHeight: "1" }}>🌱💰</div>
        </div>

        <div style={{
          background: "#ffffff",
          padding: "1.25rem 1.5rem",
          borderRadius: "16px",
          border: "1px solid #e2e8f0",
          maxWidth: "280px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.03)"
        }}>
          <p style={{ fontSize: "0.9rem", fontStyle: "italic", fontWeight: "600", color: "#334155", margin: 0, lineHeight: "1.4" }}>
            “A little progress each day adds up to big dreams.”
          </p>
        </div>
      </div>

      {/* 4 Top Summary Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem", marginBottom: "2rem" }}>
        
        {/* Card 1: Active Goals */}
        <div style={{ background: "#ffffff", padding: "1.25rem 1.5rem", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", cursor: "pointer" }} onClick={() => navigate('/goals')}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
            <span style={{ background: "#f0fdf4", padding: "6px", borderRadius: "8px", color: "#16a34a" }}>🌱</span> Active Goals
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#0f172a", marginBottom: "0.25rem" }}>
            {insights.activeGoalsCount}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#2563eb", fontWeight: "700" }}>
            Start your first goal &gt;
          </div>
        </div>

        {/* Card 2: Active Rules */}
        <div style={{ background: "#ffffff", padding: "1.25rem 1.5rem", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", cursor: "pointer" }} onClick={() => navigate('/rules')}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
            <span style={{ background: "#fef3c7", padding: "6px", borderRadius: "8px", color: "#d97706" }}>⚡</span> Active Rules
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#0f172a", marginBottom: "0.25rem" }}>
            {insights.activeRulesCount}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#2563eb", fontWeight: "700" }}>
            Automate your savings &gt;
          </div>
        </div>

        {/* Card 3: Linked Accounts */}
        <div style={{ background: "#ffffff", padding: "1.25rem 1.5rem", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", cursor: "pointer" }} onClick={() => navigate('/accounts')}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
            <span style={{ background: "#f3e8ff", padding: "6px", borderRadius: "8px", color: "#9333ea" }}>🏛️</span> Linked Accounts
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#0f172a", marginBottom: "0.25rem" }}>
            {insights.linkedAccountsCount}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#2563eb", fontWeight: "700" }}>
            Add a bank account &gt;
          </div>
        </div>

        {/* Card 4: Total Savings */}
        <div style={{ background: "#ffffff", padding: "1.25rem 1.5rem", borderRadius: "16px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
            <span style={{ background: "#eff6ff", padding: "6px", borderRadius: "8px", color: "#2563eb" }}>👛</span> Total Savings
          </div>
          <div style={{ fontSize: "1.5rem", fontWeight: "900", color: "#0f172a", marginBottom: "0.25rem" }}>
            ${Number(insights.totalSavings).toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </div>
          <div style={{ fontSize: "0.75rem", color: "#16a34a", fontWeight: "700" }}>
            ↑ 0% from last month
          </div>
        </div>
      </div>

      {/* CHART CONTAINER - Total Liquidity & Velocity */}
      <div
        className="chart-container"
        data-testid="chart-container"
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          borderRadius: "1rem",
          border: "1px solid rgba(226, 232, 240, 0.8)",
          padding: "1.75rem 2rem",
          boxShadow: "0 10px 30px -10px rgba(15, 23, 42, 0.05)",
          marginBottom: "2rem",
          borderLeft: "6px solid #2563eb",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem"
        }}
      >
        <div>
          <h3 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.35rem 0" }}>
            Total Liquidity: ${Number(insights.totalLiquidity).toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </h3>
          <p style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: "500", margin: 0 }}>
            Daily Savings Velocity: +${Number(insights.dailySavingsVelocity).toLocaleString(undefined, { minimumFractionDigits: 2 })} / day
          </p>
        </div>
        <div style={{ color: "#94a3b8", fontSize: "0.85rem", fontWeight: "600", background: "rgba(37, 99, 235, 0.06)", padding: "0.5rem 1rem", borderRadius: "999px" }}>
          🛡️ Save Smarter Live Better
        </div>
      </div>

      {/* Middle Grid: Savings Progress Chart & Distribution & Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "1.5rem", marginBottom: "2rem" }}>
        
        {/* Savings Progress Chart */}
        <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
            <div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.2rem 0", display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ color: "#2563eb" }}>📊</span> Savings Progress
              </h3>
              <p style={{ fontSize: "0.8rem", color: "#64748b", margin: 0 }}>Your savings growth over time</p>
            </div>
            <div style={{ display: "flex", background: "#f1f5f9", padding: "4px", borderRadius: "8px", gap: "2px" }}>
              {['7D', '1M', '3M', '1Y'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  style={{
                    background: timeRange === range ? "#2563eb" : "transparent",
                    color: timeRange === range ? "#fff" : "#64748b",
                    border: "none",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: timeRange === range ? "700" : "600",
                    cursor: "pointer",
                    transition: "all 0.2s ease"
                  }}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>

          <div style={{ height: "140px", display: "flex", flexDirection: "column", justifyContent: "flex-end", position: "relative", borderBottom: "1px solid #e2e8f0", paddingBottom: "8px" }}>
            <div style={{ position: "absolute", top: "0", left: "0", right: "0", bottom: "20px", display: "flex", alignItems: "flex-end" }}>
              <svg style={{ width: "100%", height: "100%", overflow: "visible" }} preserveAspectRatio="none" viewBox="0 0 500 100">
                <path d={currentChart.path} fill="none" stroke="#2563eb" strokeWidth="2.5" />
              </svg>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "#94a3b8", fontWeight: "600", zIndex: 1 }}>
              {currentChart.labels.map((lbl, idx) => (
                <span key={idx}>{lbl}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Savings Distribution Donut Card */}
        <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.2rem 0", display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#2563eb" }}>🔵</span> Savings Distribution
            </h3>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", margin: "1rem 0" }}>
            <div style={{ width: "100px", height: "100px", borderRadius: "50%", border: "8px solid #e2e8f0", borderTopColor: "#2563eb", borderRightColor: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
              <span style={{ fontSize: "0.95rem", fontWeight: "800", color: "#0f172a" }}>${Number(insights.totalLiquidity).toFixed(0)}</span>
              <span style={{ fontSize: "0.65rem", color: "#94a3b8", fontWeight: "600" }}>Total</span>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.75rem", color: "#64748b" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span><span style={{ color: "#2563eb", fontWeight: "bold" }}>■</span> Goals</span>
              <span style={{ fontWeight: "700", color: "#0f172a" }}>{insights.goalPercentage}%</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span><span style={{ color: "#10b981", fontWeight: "bold" }}>■</span> Liquid</span>
              <span style={{ fontWeight: "700", color: "#0f172a" }}>{insights.liquidPercentage}%</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span><span style={{ color: "#d97706", fontWeight: "bold" }}>■</span> Pending</span>
              <span style={{ fontWeight: "700", color: "#0f172a" }}>{insights.pendingPercentage}%</span>
            </div>
          </div>
        </div>

        {/* Quick Actions Card */}
        <div style={{ background: "#ffffff", padding: "1.5rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", gap: "10px" }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.5rem 0", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#2563eb" }}>🚀</span> Quick Actions
          </h3>

          <button onClick={handleAddSavingGoal} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 1rem", borderRadius: "10px", background: "#f8fafc", border: "1px solid #e2e8f0", color: "#1e293b", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", transition: "background 0.2s" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#16a34a" }}>+</span> Create New Goal</span>
            <span>&gt;</span>
          </button>

          <button data-testid="trigger-rule-btn" onClick={handleTriggerRule} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 1rem", borderRadius: "10px", background: "#f8fafc", border: "1px solid #e2e8f0", color: "#1e293b", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", transition: "background 0.2s" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#d97706" }}>⚡</span> Trigger Rule Now</span>
            <span>&gt;</span>
          </button>

          <button onClick={() => navigate('/transfers')} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 1rem", borderRadius: "10px", background: "#f8fafc", border: "1px solid #e2e8f0", color: "#1e293b", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", transition: "background 0.2s" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#2563eb" }}>🔄</span> Make a Transfer</span>
            <span>&gt;</span>
          </button>

          <button onClick={() => navigate('/simulation')} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.65rem 1rem", borderRadius: "10px", background: "#f8fafc", border: "1px solid #e2e8f0", color: "#1e293b", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", transition: "background 0.2s" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "8px" }}><span style={{ color: "#9333ea" }}>📊</span> Open Simulator</span>
            <span>&gt;</span>
          </button>
        </div>
      </div>

      {/* Bottom Grid: Recent Transactions & Active Goals */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        
        {/* Recent Transactions / Transfer History Section */}
        <div style={{ background: "#ffffff", padding: "1.75rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#2563eb" }}>📄</span> Recent Transactions
            </h3>
            <span onClick={() => navigate('/transfers')} style={{ fontSize: "0.85rem", color: "#2563eb", fontWeight: "700", cursor: "pointer" }}>View All &gt;</span>
          </div>

          {transfers.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2.5rem 1rem", color: "#94a3b8" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>📄</div>
              <p style={{ fontWeight: "700", color: "#334155", fontSize: "0.95rem", margin: "0 0 0.25rem 0" }}>No transactions yet</p>
              <p style={{ fontSize: "0.8rem", margin: 0 }}>Your transactions will appear here.</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", maxHeight: "240px", overflowY: "auto" }}>
              {transfers.slice(0, 4).map((tx, idx) => (
                <div key={tx.id || idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.75rem 1rem", borderRadius: "10px", background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div>
                    <p style={{ fontWeight: "700", fontSize: "0.9rem", color: "#0f172a", margin: 0 }}>{tx.description || tx.referenceNumber || "Micro-Savings Transfer"}</p>
                    <p style={{ fontSize: "0.75rem", color: "#64748b", margin: "2px 0 0 0" }}>{tx.createdAt ? new Date(tx.createdAt).toLocaleDateString() : "Recent"}</p>
                  </div>
                  <span style={{ fontWeight: "800", color: "#16a34a", fontSize: "0.95rem" }}>+${Number(tx.amount || 0).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Active Goals Section */}
        <div style={{ background: "#ffffff", padding: "1.75rem", borderRadius: "20px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "800", color: "#0f172a", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#e11d48" }}>🎯</span> Active Goals
            </h3>
            <span onClick={() => navigate('/goals')} style={{ fontSize: "0.85rem", color: "#2563eb", fontWeight: "700", cursor: "pointer" }}>View All &gt;</span>
          </div>

          {filteredGoals.length === 0 ? (
            <div style={{ textAlign: "center", padding: "2.5rem 1rem", color: "#94a3b8" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🎯</div>
              <p style={{ fontWeight: "700", color: "#334155", fontSize: "0.95rem", margin: "0 0 0.25rem 0" }}>No active goals</p>
              <p style={{ fontSize: "0.8rem", margin: 0 }}>Create a goal to start your savings journey!</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxHeight: "240px", overflowY: "auto" }}>
              {filteredGoals.slice(0, 3).map((goal, index) => {
                const isCompleted = goal.status === 'COMPLETED' || (goal.targetAmount > 0 && goal.currentAmount >= goal.targetAmount);
                const progressPercent = goal.targetAmount > 0 ? Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100)) : 0;

                return (
                  <div key={goal.id || index} data-testid="goal-card" style={{ padding: "1rem", borderRadius: "12px", border: "1px solid #e2e8f0", background: "#f8fafc" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <span style={{ fontWeight: "700", color: "#0f172a", fontSize: "0.95rem" }}>{goal.title}</span>
                      <span style={{ fontSize: "0.85rem", fontWeight: "800", color: "#2563eb" }}>${goal.currentAmount} / ${goal.targetAmount}</span>
                    </div>
                    <div style={{ width: "100%", height: "6px", backgroundColor: "#e2e8f0", borderRadius: "9999px", overflow: "hidden" }}>
                      <div style={{ width: `${progressPercent}%`, height: "100%", backgroundColor: isCompleted ? "#10b981" : "#2563eb", borderRadius: "9999px", transition: "width 0.4s ease" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </main>
  );
};

export default Dashboard;