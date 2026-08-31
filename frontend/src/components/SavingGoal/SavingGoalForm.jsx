import React, {
  useEffect,
  useRef,
  useState
} from "react";

import {
  useSelector
} from "react-redux";

import savingGoalService from "../../services/savingGoalService";

import {
  triggerNotification
} from "../NotificationStack";

// Static reference prevents new array reference allocations on every render cycle
const EMPTY_GOALS = [];

function SavingGoalForm({
  goal,
  editId,
  onSaved,
  onCancel
}) {
  // Selector safely accesses state and defaults to the static reference object
  const goals = useSelector(
    (state) => state.savingGoal?.goals || EMPTY_GOALS
  );

  const selectedGoal =
    editId !== undefined
      ? goals.find(
          (item) =>
            item.id === editId
        )
      : goal;

  const [title, setTitle] =
    useState("");

  const [targetAmount, setTargetAmount] =
    useState("");

  const [currentAmount, setCurrentAmount] =
    useState("");

  const [status, setStatus] =
    useState("ACTIVE");

  const [error, setError] =
    useState("");

  const titleRef =
    useRef(null);

  const formRef =
    useRef(null);

  const editing =
    Boolean(
      editId !== undefined
        ? editId
        : goal?.id
    );

  useEffect(() => {
    if (selectedGoal) {
      setTitle(
        selectedGoal.title || ""
      );

      setTargetAmount(
        selectedGoal.targetAmount ?? ""
      );

      setCurrentAmount(
        selectedGoal.currentAmount ?? ""
      );

      setStatus(
        selectedGoal.status ||
        "ACTIVE"
      );
    } else {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
      setStatus("ACTIVE");
    }
  }, [selectedGoal]);

  useEffect(() => {
    if (editing) {
      titleRef.current?.focus();

      formRef.current?.scrollIntoView?.({
        behavior: "smooth",
        block: "center"
      });
    }
  }, [editing]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!title.trim()) {
      const message =
        "Goal title is required";

      setError(message);

      triggerNotification(
        message,
        "warning"
      );

      return;
    }

    const target =
      parseFloat(targetAmount);

    const current =
      parseFloat(currentAmount) || 0;

    if (
      Number.isNaN(target) ||
      target <= 0
    ) {
      const message =
        "Target amount must be greater than zero";

      setError(message);

      triggerNotification(
        message,
        "warning"
      );

      return;
    }

    const data = {
      title: title.trim(),
      targetAmount: target,
      currentAmount: current,
      status:
        current >= target
          ? "COMPLETED"
          : status
    };

  try {
      if (editing) {
        const id =
          editId !== undefined
            ? editId
            : goal.id;

        await savingGoalService.update(
          id,
          data
        );

        triggerNotification(
          "Saving goal updated successfully",
          "success"
        );
      } else {
        await savingGoalService.create(
          data
        );

        triggerNotification(
          "Saving goal created successfully",
          "success"
        );
      }

      onSaved?.();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Saving goal operation failed";

      setError(message);

      triggerNotification(
        message,
        "warning"
      );
    }
  };

  return (
    <section
      ref={formRef}
      data-testid="saving-goal-modal"
    >
      <h2>
        {editing
          ? "Edit Saving Goal"
          : "Create Saving Goal"}
      </h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">
          Goal Title
        </label>

        <input
          ref={titleRef}
          id="goal-title"
          type="text"
          placeholder="SavingGoal Title"
          value={title}
          autoFocus={editing}
          onChange={(event) =>
            setTitle(
              event.target.value
            )
          }
          required
        />

        <div data-testid="title-preview">
          {title}
        </div>

        <label htmlFor="target-amount">
          Target Amount
        </label>

        <input
          id="target-amount"
          type="number"
          placeholder="Enter Target Amount"
          value={targetAmount}
          onChange={(event) =>
            setTargetAmount(
              event.target.value
            )
          }
          required
        />

        <label htmlFor="current-amount">
          Current Amount
        </label>

        <input
          id="current-amount"
          type="number"
          placeholder="Enter Current Amount"
          value={currentAmount}
          onChange={(event) =>
            setCurrentAmount(
              event.target.value
            )
          }
        />

        <label htmlFor="goal-status">
          Status
        </label>

        <select
          id="goal-status"
          value={status}
          onChange={(event) =>
            setStatus(
              event.target.value
            )
          }
        >
          <option value="ACTIVE">
            ACTIVE
          </option>

          <option value="COMPLETED">
            COMPLETED
          </option>
        </select>

        {error && (
          <div role="alert">
            {error}
          </div>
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
    </section>
  );
}

export default SavingGoalForm;