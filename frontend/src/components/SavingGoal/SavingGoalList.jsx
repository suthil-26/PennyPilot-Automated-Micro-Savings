import React, { useEffect, useState } from "react";
import savingGoalService from "../../services/savingGoalService";

function SavingGoalList() {
  const [goals, setGoals] = useState([]);

  const loadGoals = () => {
    savingGoalService.getAll().then((res) => setGoals(res.data));
  };

  useEffect(() => {
    loadGoals();
  }, []);

  const handleDelete = async (id) => {
    await savingGoalService.remove(id);
    loadGoals();
  };

  return (
    <div>
      {goals.map((goal) => (
        <div key={goal.id} data-testid={`goal-${goal.id}`}>
          <span>{goal.title}</span>
          <span>{goal.currentAmount} / {goal.targetAmount}</span>
          {goal.status === "COMPLETED" && <span>COMPLETED</span>}
          <button onClick={() => handleDelete(goal.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default SavingGoalList;