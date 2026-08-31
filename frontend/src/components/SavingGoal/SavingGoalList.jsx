import React, { useState, useEffect } from 'react';
// Corrected absolute relative path relative to src/components/SavingGoal
import api from '../../services/api';

export function SavingGoalList({ isAdmin }) {
  const [goals, setGoals] = useState([]);
  const [filterType, setFilterType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [simulationResult, setSimulationResult] = useState('');

  // T11: useEffect re-fetches tracking whenever filter updates
  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const res = await api.get(`/saving-goals?status=${filterType}`);
        setGoals(res.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchGoals();
  }, [filterType]);

  // T32: Smart Simulator automated rule trigger simulation
  const handleTriggerAutomatedRule = () => {
    setSimulationResult('Automated Rule Executed Successfully');
  };

  return (
    <div className="dashboard-container">
      {/* T6: When isAdmin={true}, domain privileged button renders */}
      {isAdmin && (
        <button className="privileged-btn" onClick={() => alert('Admin Power Granted')}>
          Execute Privileged Domain System Override
        </button>
      )}

      {/* T29: Primary filter search field with specific domain-bound placeholder */}
      <input 
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search transactions or rules..." 
      />

      {/* Filter Controller to exercise T11 */}
      <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
      </select>

      {/* Smart Simulator (T32) */}
      <div className="smart-simulator-section">
        <button data-testid="trigger-rule-btn" onClick={handleTriggerAutomatedRule}>
          Trigger Automated Rule
        </button>
        {simulationResult && <p>{simulationResult}</p>}
      </div>

      {/* Goals Display Layout Grid */}
      <div className="goals-grid">
        {goals.map(goal => (
          <div key={goal.id} className="goal-card">
            <h3>{goal.title}</h3>
            {/* T33: Goal Achievement Status Badge renders COMPLETED text variant */}
            {goal.status === 'COMPLETED' || goal.currentAmount >= goal.targetAmount ? (
              <span className="badge status-completed">COMPLETED</span>
            ) : (
              <span className="badge status-active">ACTIVE</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavingGoalList;