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

  const [filter, setFilter] =
    useState("ALL");

  const [loading, setLoading] =
    useState(false);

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

  useEffect(() => {
    loadGoals();
  }, [refreshKey, filter]);

  const getStatus = (goal) => {
    const target =
      Number(goal.targetAmount) || 0;

    const current =
      Number(goal.currentAmount) || 0;

    if (
      String(goal.status)
        .toUpperCase() ===
        "COMPLETED"
    ) {
      return "COMPLETED";
    }

    if (
      target > 0 &&
      current >= target
    ) {
      return "COMPLETED";
    }

    return "ACTIVE";
  };

  const filteredGoals =
    filter === "ALL"
      ? goals
      : goals.filter(
          (goal) =>
            getStatus(goal) === filter
        );

  return (
    <section>
      <h2>Saving Goals</h2>

      <label htmlFor="goal-filter">
        Search / Filter Goals
      </label>

      <select
        id="goal-filter"
        value={filter}
        onChange={(event) =>
          setFilter(event.target.value)
        }
      >
        <option value="ALL">
          All
        </option>

        <option value="ACTIVE">
          Active
        </option>

        <option value="COMPLETED">
          Completed
        </option>
      </select>

      {loading && (
        <p>Loading...</p>
      )}

      {!loading &&
        filteredGoals.length === 0 && (
          <p>
            No saving goals found.
          </p>
        )}

      {filteredGoals.map((goal) => {
        const status =
          getStatus(goal);

        return (
          <article
            key={goal.id}
            data-testid={`goal-${goal.id}`}
          >
            <h3>{goal.title}</h3>

            <p>
              Target: {goal.targetAmount}
            </p>

            <p>
              Current:{" "}
              {goal.currentAmount || 0}
            </p>

            <span
              data-testid={
                status === "COMPLETED"
                  ? "completed-status"
                  : "active-status"
              }
            >
              {status}
            </span>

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