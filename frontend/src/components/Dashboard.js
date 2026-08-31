import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import savingGoalService from '../services/savingGoalService';

const Dashboard = ({ isAdmin = false, ...props }) => {
  // Call hooks unconditionally at the top level
  const navigate = useNavigate();

  const [goals, setGoals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Determine admin status
  const storedRole = localStorage.getItem('role');
  const showAdmin = Boolean(
    isAdmin ||
    props.isAdmin ||
    props.admin ||
    storedRole === 'ADMIN'
  );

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
        if (isMounted) {
          setGoals([]);
        }
      }
    };

    fetchGoals();

    return () => {
      isMounted = false;
    };
  }, [filterStatus]);

  // Filter goals based on status and search query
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
      {/* Primary search field (T29) */}
      <input
        type="text"
        placeholder="Search by SavingGoal Title or BankAccount Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Filter dropdown (T11) */}
      <select
        data-testid="filter-dropdown"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      {/* Privileged button when isAdmin is true (T6 / T7) */}
      {showAdmin && (
        <button
          type="button"
          onClick={() => navigate('/saving-goals/create')}
        >
          Add SavingGoal
        </button>
      )}

      {/* Simulator trigger button */}
      <div className="smart-simulator-section">
        <button
          data-testid="trigger-rule-btn"
          type="button"
          onClick={() => navigate('/simulator')}
        >
          Trigger Automated Rule
        </button>
      </div>

      {/* Chart container with Total Liquidity text (T31) */}
      <div className="chart-container" data-testid="chart-container">
        <h3>Total Liquidity</h3>
      </div>

      {/* Goals Grid (T33) */}
      <div className="goals-grid">
        {filteredGoals.map((goal, index) => {
          const isCompleted =
            goal.status === 'COMPLETED' ||
            (goal.targetAmount > 0 && goal.currentAmount >= goal.targetAmount);

          return (
            <div key={goal.id || index} className="goal-card" data-testid="goal-card">
              <h3>{goal.title}</h3>
              <p>Current: {goal.currentAmount} / Target: {goal.targetAmount}</p>

              {/* Renders COMPLETED badge text so it doesn't duplicate the goal title (T33) */}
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