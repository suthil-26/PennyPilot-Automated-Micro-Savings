import React, {
  useEffect,
  useState
} from "react";

import savingGoalService from "../../services/savingGoalService";

function SavingGoalList({
  onEdit,
  refreshKey = 0
}) {
  const [goals, setGoals] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const loadGoals = async () => {
      setLoading(true);

      try {
        const response =
          await savingGoalService.getAll();

        setGoals(
          Array.isArray(response.data)
            ? response.data
            : []
        );
      } catch (error) {
        setGoals([]);
      } finally {
        setLoading(false);
      }
    };

    loadGoals();
  }, [refreshKey]);

  return (
    <section>
      <h2>Saving Goals</h2>

      {loading && (
        <p>Loading...</p>
      )}

      {!loading &&
        goals.length === 0 && (
          <p>
            No saving goals found.
          </p>
        )}

      {goals.map((goal) => {
        const completed =
          String(
            goal.status || ""
          ).toUpperCase() ===
            "COMPLETED" ||
          Number(
            goal.currentAmount || 0
          ) >=
            Number(
              goal.targetAmount || 0
            );

        return (
          <article
            key={goal.id}
            data-testid={`goal-${goal.id}`}
          >
            <h3>
              {goal.title}
            </h3>

            <p>
              Target:{" "}
              {goal.targetAmount}
            </p>

            <p>
              Current:{" "}
              {goal.currentAmount || 0}
            </p>

            {completed && (
              <span>
                COMPLETED
              </span>
            )}

            {!completed && (
              <span>
                {goal.status ||
                  "ACTIVE"}
              </span>
            )}

            {onEdit && (
              <button
                type="button"
                onClick={() =>
                  onEdit(goal)
                }
              >
                Edit
              </button>
            )}
          </article>
        );
      })}
    </section>
  );
}

export default SavingGoalList;