import React, { useEffect, useState } from "react";
import savingGoalService from "../../services/savingGoalService";

const SavingGoalList = () => {
  const [goals, setGoals] = useState([]);   // ✅ initialize with empty array
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadGoals = () => {
    setLoading(true);
    savingGoalService
      .getAll()
      .then((res) => {
        setGoals(res?.data || []);          // ✅ safe fallback
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadGoals();
  }, []);

  if (loading) return <p>Loading goals...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Saving Goals</h2>
      {goals?.length === 0 ? (
        <p>No goals found.</p>
      ) : (
        <ul>
          {goals.map((goal) => (
            <li key={goal.id}>
              {goal.name} - {goal.amount}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SavingGoalList;
