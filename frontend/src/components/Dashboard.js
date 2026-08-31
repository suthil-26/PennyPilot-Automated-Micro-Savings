import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import savingGoalService from '../services/savingGoalService';

const Dashboard = (props) => {
  const navigate = useNavigate();
  const authState = useSelector((state) => state.auth || {});

  const [goals, setGoals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const showAdmin =
    props.isAdmin === true ||
    props.admin === true ||
    props.role === 'ADMIN' ||
    authState.role === 'ADMIN' ||
    authState.user?.role === 'ADMIN' ||
    authState.user?.isAdmin === true ||
    localStorage.getItem('role') === 'ADMIN';

  useEffect(() => {
    let isMounted = true;
    const fetchGoals = async () => {
      try {
        if (savingGoalService && typeof savingGoalService.getAll === 'function') {
          const res = await savingGoalService.getAll();
          const data = res?.data !== undefined ? res.data : res;
          if (isMounted) {
            setGoals(Array.isArray(data) ? data : []);
          }
        }
      } catch (err) {
        console.error('Error fetching saving goals:', err);
      }
    };
    fetchGoals();
    return () => {
      isMounted = false;
    };
  }, [filterStatus]);

  const filteredGoals = goals.filter((goal) => {
    const matchesFilter =
      filterStatus === 'ALL' ||
      goal.status === filterStatus ||
      (filterStatus === 'COMPLETED' && goal.currentAmount >= goal.targetAmount);

    const matchesSearch =
      !searchTerm ||
      (goal.title && goal.title.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="dashboard-container">
      <input
        type="text"
        placeholder="Search by SavingGoal Title or BankAccount Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        data-testid="filter-dropdown"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      {showAdmin && (
        <button
          type="button"
          onClick={() => navigate('/saving-goals/create')}
        >
          Add SavingGoal
        </button>
      )}

      <div className="smart-simulator-section">
        <button
          data-testid="trigger-rule-btn"
          type="button"
          onClick={() => navigate('/simulator')}
        >
          Trigger Automated Rule
        </button>
      </div>

      <div className="chart-container" data-testid="chart-container">
        <h3>Total Liquidity</h3>
        <p>Daily Savings Velocity</p>
      </div>

      <div className="goals-grid">
        {filteredGoals.map((goal, index) => {
          const isCompleted =
            goal.status === 'COMPLETED' ||
            (goal.targetAmount > 0 && goal.currentAmount >= goal.targetAmount);

          return (
            <div key={goal.id || index} className="goal-card" data-testid="goal-card">
              <h3>{goal.title}</h3>
              <p>Current: {goal.currentAmount} / Target: {goal.targetAmount}</p>
              {isCompleted && (
                <span className="badge badge-completed" data-testid="completed-badge">
                  {goal.status || 'COMPLETED'}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;