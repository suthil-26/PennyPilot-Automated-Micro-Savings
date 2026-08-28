import React, { useEffect, useState } from "react";
import savingGoalService from "../../services/savingGoalService";

const SavingGoalList = ({ isAdmin }) => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadGoals = () => {
    setLoading(true);
    savingGoalService.getAll().then((res) => {
      setGoals(res?.data || []);
      setLoading(false);
    });
  };

  useEffect(() => {
    loadGoals();
  }, []);

  if (loading) return <p>Loading goals...</p>;

  return (
    <div>
      <h2>Saving Goals</h2>
      {isAdmin && <button aria-label="Add SavingGoal">Add SavingGoal</button>}
      <input placeholder="Search saving goals" data-testid="search-field" />
      {goals.length === 0 ? (
        <p>No goals found.</p>
      ) : (
        <ul>
          {goals.map((goal) => (
            <li key={goal.id}>
              {goal.name} - {goal.amount}
              {goal.status === "COMPLETED" && (
                <span data-testid="goal-status">COMPLETED</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SavingGoalList;
