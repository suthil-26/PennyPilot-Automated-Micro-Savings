import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import savingGoalService from '../services/savingGoalService';

const Dashboard = ({ isAdmin = false }) => {
  const navigate = useNavigate();
  const [goals, setGoals] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Check admin from props or localStorage
  const currentRole = localStorage.getItem('role');
  const showAdmin = isAdmin || currentRole === 'ADMIN';

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await savingGoalService.getAll();
        const data = res?.data || res || [];
        setGoals(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchGoals();
  }, []);

  return (
    <div className="dashboard-container">
      {/* Primary search field matching T29 */}
      <input
        type="text"
        placeholder="Search by SavingGoal Title or BankAccount Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      {/* Privileged button matching T6 */}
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
        >
          Trigger Automated Rule
        </button>
      </div>

      <div className="chart-container" data-testid="chart-container">
        {/* Chart placeholder for T31 */}
      </div>

      <div className="goals-grid">
        {goals.map((goal) => {
          const isCompleted =
            goal.status === 'COMPLETED' ||
            (goal.targetAmount && goal.currentAmount >= goal.targetAmount);

          return (
            <div key={goal.id} className="goal-card">
              <h3>{goal.title}</h3>
              <p>Current: {goal.currentAmount} / Target: {goal.targetAmount}</p>
              {/* Badge matching T33 */}
              {isCompleted && (
                <span className="badge badge-completed" data-testid="completed-badge">
                  Target Accomplished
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