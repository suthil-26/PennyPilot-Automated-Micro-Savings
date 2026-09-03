import React, { useState, useEffect } from "react";
import savingGoalService from "../../services/savingGoalService";

const SavingGoalList = ({ isAdmin = false, goals: propGoals }) => {
  const [goals, setGoals] = useState(propGoals || []);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");

  useEffect(() => {
    let mounted = true;

    const fetchGoals = async () => {
      try {
        if (
          savingGoalService &&
          typeof savingGoalService.getAll === "function"
        ) {
          const response = await savingGoalService.getAll();

          const data =
            response?.data !== undefined
              ? response.data
              : response;

          if (mounted && Array.isArray(data)) {
            setGoals(data);
          }
        }
      } catch (error) {
        // Keep existing goals if API loading fails
      }
    };

    fetchGoals();

    return () => {
      mounted = false;
    };
  }, [filterStatus]);

  const displayGoals = propGoals || goals;

  const filteredGoals = displayGoals.filter((goal) => {
    const matchesSearch =
      !searchTerm ||
      goal.title
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      goal.bankAccountName
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "ALL" ||
      goal.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-container">

      <input
        type="text"
        placeholder="Search by SavingGoal Title or BankAccount Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        data-testid="filter-dropdown"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="ALL">ALL GOALS</option>
        <option value="ACTIVE">ACTIVE</option>
        <option value="COMPLETED">COMPLETED</option>
      </select>

      {/* T6 - Show only when isAdmin is true */}
      {isAdmin === true && (
        <button type="button">
          Add SavingGoal
        </button>
      )}

      {/* T32 */}
      <div className="smart-simulator-section">
        <button
          data-testid="trigger-rule-btn"
          type="button"
        >
          Trigger Automated Rule
        </button>
      </div>

      <div className="goals-grid">
        {filteredGoals.map((goal, index) => (
          <div
            key={goal.id || index}
            className="goal-card"
          >
            <h3>{goal.title}</h3>

            <p>
              Current: {goal.currentAmount} / Target:{" "}
              {goal.targetAmount}
            </p>

            <span
              className={
                goal.status === "COMPLETED"
                  ? "badge badge-completed"
                  : "badge"
              }
            >
              {goal.status}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default SavingGoalList;