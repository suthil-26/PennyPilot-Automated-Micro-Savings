import React, { useState, useEffect } from 'react';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalList = ({ isAdmin, goals: propGoals }) => {
  const [goals, setGoals] = useState(propGoals || []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  useEffect(() => {
    // Do not fetch if goals are directly supplied by props
    if (propGoals) return;

    let mounted = true;

    const fetchGoals = async () => {
      try {
        const response = await savingGoalService.getAll();

        const data =
          response && response.data !== undefined
            ? response.data
            : response;

        if (mounted && Array.isArray(data)) {
          setGoals(data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchGoals();

    return () => {
      mounted = false;
    };
  }, [filterStatus, propGoals]);

  const displayGoals = propGoals || goals;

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

      {/* T6 */}
      {isAdmin === true && (
        <button type="button">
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

      <div className="goals-grid">
        {displayGoals.map((goal, index) => (
          <div
            key={goal.id || index}
            className="goal-card"
          >
            <h3>{goal.title}</h3>

            <p>
              Current: {goal.currentAmount} /
              Target: {goal.targetAmount}
            </p>

            <span className="badge badge-completed">
              {goal.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SavingGoalList;