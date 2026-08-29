import React from "react";

function SavingGoalList({
  goals = [],
  onEdit,
  onDelete
}) {
  return (
    <div>
      <h2>Saving Goals</h2>

      {goals.length === 0 ? (
        <p>No saving goals found.</p>
      ) : (
        goals.map((goal) => {
          const isCompleted =
            String(goal.status || "").toUpperCase() ===
              "COMPLETED" ||
            Number(goal.currentAmount || 0) >=
              Number(goal.targetAmount || 0);

          return (
            <div key={goal.id}>
              <h3>{goal.title}</h3>

              <p>
                Target Amount: {goal.targetAmount}
              </p>

              <p>
                Current Amount: {goal.currentAmount}
              </p>

              {isCompleted && (
                <span>COMPLETED</span>
              )}

              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(goal.id)}
                >
                  Edit
                </button>
              )}

              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(goal.id)}
                >
                  Delete
                </button>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default SavingGoalList;