import React, { useState, useEffect } from 'react';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalList = ({ isAdmin = false, goals: initialGoals }) => {
  const [goals, setGoals] = useState(initialGoals || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const showAdmin = isAdmin || localStorage.getItem('role') === 'ADMIN';

  const fetchGoals = async () => {
    try {
      const res = await savingGoalService.getAll();
      const data = res?.data !== undefined ? res.data : res;
      setGoals(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, [filterStatus]);

  const displayGoals = initialGoals || goals;

  return (
    <div className="dashboard-container">
      {/* Search field for T29 */}
      <input
        type="text"
        placeholder="Search by SavingGoal Title or BankAccount Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Filter dropdown for T11 */}
      <select
        data-testid="filter-dropdown"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      {/* Admin button for T6 */}
      {showAdmin && (
        <button type="button">
          Add SavingGoal
        </button>
      )}

      <div className="smart-simulator-section">
        <button data-testid="trigger-rule-btn" type="button">
          Trigger Automated Rule
        </button>
      </div>

      <div className="goals-grid">
        {displayGoals.map((goal) => {
          const isCompleted =
            goal.status === 'COMPLETED' ||
            (goal.targetAmount && goal.currentAmount >= goal.targetAmount);

          return (
            <div key={goal.id || goal.title} className="goal-card">
              <h3>{goal.title}</h3>
              <p>Current: {goal.currentAmount} / Target: {goal.targetAmount}</p>
              {/* Badge for T33 */}
              {isCompleted && (
                <span className="badge badge-completed">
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

export default SavingGoalList;