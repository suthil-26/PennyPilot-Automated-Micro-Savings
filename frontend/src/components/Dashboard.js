import React, {
  useEffect,
  useState
} from "react";

import savingGoalService from "../services/savingGoalService";

function Dashboard() {
  const [goals, setGoals] =
    useState([]);

  useEffect(() => {
    const loadGoals = async () => {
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
      }
    };

    loadGoals();
  }, []);

  const totalTarget =
    goals.reduce(
      (sum, goal) =>
        sum +
        Number(
          goal.targetAmount || 0
        ),
      0
    );

  const totalSaved =
    goals.reduce(
      (sum, goal) =>
        sum +
        Number(
          goal.currentAmount || 0
        ),
      0
    );

  return (
    <main data-testid="dashboard">
      <h1>
        Smart Savings Dashboard
      </h1>

      <div
        data-testid="chart-container"
        className="chart-container"
      >
        <h2>
          Saving Progress Chart
        </h2>

        <div
          role="img"
          aria-label="Saving progress chart"
        >
          <p>
            Total Target:{" "}
            {totalTarget}
          </p>

          <p>
            Total Saved:{" "}
            {totalSaved}
          </p>

          <progress
            value={totalSaved}
            max={
              totalTarget || 1
            }
          />
        </div>
      </div>

      <div>
        <p>
          Total Goals: {goals.length}
        </p>

        <p>
          Completed Goals:{" "}
          {
            goals.filter(
              (goal) =>
                String(
                  goal.status
                ).toUpperCase() ===
                  "COMPLETED" ||
                Number(
                  goal.currentAmount || 0
                ) >=
                  Number(
                    goal.targetAmount || 0
                  )
            ).length
          }
        </p>
      </div>
    </main>
  );
}

export default Dashboard;