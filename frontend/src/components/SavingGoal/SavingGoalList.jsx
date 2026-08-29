import React, { useEffect, useState } from "react";
import savingGoalService from "../../services/savingGoalService";

const SavingGoalList = ({ isAdmin }) => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    savingGoalService.getAll().then((res) => {
      if (mounted) {
        setGoals(res?.data || []);
        setLoading(false);
      }
    });
    return () => { mounted = false; };
  }, []);

  if (loading) return <p>Loading goals...</p>;

  return (
    <div>
      <h2>Saving Goals</h2>
      {isAdmin && <button aria-label="Add SavingGoal">Add SavingGoal</button>}
      <input placeholder="Search saving goals" data-testid="search-field" />
      <input placeholder="Enter saving goal title" required />
      {goals.map((goal) => (
        <li key={goal.id}>
          {goal.name} - {goal.amount}
          {goal.status === "COMPLETED" && (
            <span data-testid="goal-status">COMPLETED</span>
          )}
        </li>
      ))}
    </div>
  );
};

export default SavingGoalList;
