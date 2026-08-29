import React, {
  useEffect,
  useState
} from "react";

import savingGoalService from "../services/savingGoalService";

function Dashboard() {
  const [goals, setGoals] =
    useState([]);

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    if (!token) {
      window.location.href =
        "/login";

      return;
    }

    const loadGoals = async () => {
      try {
        const response =
          await savingGoalService.getAll();

        const data =
          Array.isArray(response.data)
            ? response.data
            : [];

        setGoals(data);
      } catch (error) {
        setGoals([]);
      }
    };

    loadGoals();
  }, []);

  const totalLiquidity =
    goals.reduce(
      (sum, goal) =>
        sum +
        Number(
          goal.currentAmount || 0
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

  const totalTarget =
    goals.reduce(
      (sum, goal) =>
        sum +
        Number(
          goal.targetAmount || 0
        ),
      0
    );

  return (
    <main data-testid="dashboard">
      <h1>
        Smart Savings Dashboard
      </h1>

      <section>
        <h2>
          Total Liquidity
        </h2>

        <p>
          ${totalLiquidity.toFixed(2)}
        </p>

        <p>
          Active Saving Goals:{" "}
          {
            goals.filter(
              (goal) =>
                String(
                  goal.status || ""
                ).toUpperCase() !==
                "COMPLETED"
            ).length
          }
        </p>
      </section>

      <section>
        <h2>
          Daily Savings Velocity
        </h2>

        <div
          data-testid="chart-container"
          aria-label="Daily Savings Velocity Chart"
        >
          <p>
            Target: {totalTarget}
          </p>

          <p>
            Saved: {totalSaved}
          </p>

          <progress
            value={totalSaved}
            max={totalTarget || 1}
          />
        </div>
      </section>
    </main>
  );
}

export default Dashboard;