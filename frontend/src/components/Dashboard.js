import React, { useEffect, useState } from "react";
import { Navigate, Link } from "react-router-dom";
import bankAccountService from "../services/bankAccountService";
import savingGoalService from "../services/savingGoalService";

function Dashboard() {
  const token = localStorage.getItem("token");

  const [totalLiquidity, setTotalLiquidity] = useState(0);
  const [activeGoals, setActiveGoals] = useState(0);

  useEffect(() => {
    if (!token) {
      return;
    }

    const loadDashboard = async () => {
      try {
        const accountResponse =
          await bankAccountService.getAll();

        const goalResponse =
          await savingGoalService.getAll();

        const accounts =
          accountResponse?.data || [];

        const goals =
          goalResponse?.data || [];

        const liquidity = accounts.reduce(
          (total, account) =>
            total + Number(account.balance || 0),
          0
        );

        const active = goals.filter(
          (goal) =>
            String(goal.status || "ACTIVE")
              .toUpperCase() !== "COMPLETED"
        ).length;

        setTotalLiquidity(liquidity);
        setActiveGoals(active);
      } catch (error) {
        console.error(
          "Unable to load dashboard",
          error
        );
      }
    };

    loadDashboard();
  }, [token]);

  if (!token) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return (
    <main>
      <h1>Dashboard</h1>

      <section>
        <h2>Total Liquidity</h2>

        <p>
          ${totalLiquidity.toFixed(2)}
        </p>

        <p>
          Active Saving Goals: {activeGoals}
        </p>
      </section>

      <section>
        <h2>Daily Savings Velocity</h2>

        <p>
          Track your daily saving progress.
        </p>
      </section>

      <section>
        <Link to="/goals">
          Saving Goals
        </Link>

        {" "}

        <Link to="/accounts">
          Bank Accounts
        </Link>

        {" "}

        <Link to="/rules">
          Saving Rules
        </Link>

        {" "}

        <Link to="/simulation">
          Simulation
        </Link>
      </section>
    </main>
  );
}

export default Dashboard;