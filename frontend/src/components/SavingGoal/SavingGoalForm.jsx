import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import savingGoalService from "../../services/savingGoalService";

function SavingGoalForm({ editId, onSaved, onCancel }) {
  const goal = useSelector((state) =>
    state.savingGoal.goals?.find(
      (item) => String(item.id) === String(editId)
    )
  );

  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editId && goal) {
      setTitle(goal.title || "");
      setTargetAmount(goal.targetAmount ?? "");
      setCurrentAmount(goal.currentAmount ?? "");
    }

    if (!editId) {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
    }
  }, [editId, goal]);

  useEffect(() => {
    if (editId) {
      const formContainer = document.querySelector(
        "[data-testid='saving-goal-form']"
      );

      if (
        formContainer &&
        typeof formContainer.scrollIntoView === "function"
      ) {
        formContainer.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  }, [editId]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const data = {
      title: title,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount)
    };

    try {
      if (editId) {
        await savingGoalService.update(editId, data);
      } else {
        await savingGoalService.create(data);
      }

      if (onSaved) {
        onSaved();
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save saving goal"
      );
    }
  };

  return (
    <div data-testid="saving-goal-form">
      <h2>
        {editId ? "Edit Saving Goal" : "Add Saving Goal"}
      </h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="goal-title">
            Title
          </label>

          <input
            id="goal-title"
            type="text"
            placeholder="SavingGoal Title"
            value={title}
            autoFocus={Boolean(editId)}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div data-testid="title-preview">
          {title}
        </div>

        <div>
          <label htmlFor="target-amount">
            Target Amount
          </label>

          <input
            id="target-amount"
            type="number"
            step="any"
            placeholder="Enter Target Amount"
            value={targetAmount}
            onChange={(event) =>
              setTargetAmount(event.target.value)
            }
            required
          />
        </div>

        <div>
          <label htmlFor="current-amount">
            Current Amount
          </label>

          <input
            id="current-amount"
            type="number"
            step="any"
            placeholder="Enter Current Amount"
            value={currentAmount}
            onChange={(event) =>
              setCurrentAmount(event.target.value)
            }
            required
          />
        </div>

        {error && (
          <p role="alert">
            {error}
          </p>
        )}

        <button type="submit">
          Save SavingGoal
        </button>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default SavingGoalForm;