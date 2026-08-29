import React, {
  useEffect,
  useRef,
  useState
} from "react";

import savingGoalService from "../../services/savingGoalService";
import {
  triggerNotification
} from "../NotificationStack";

function SavingGoalForm({
  goal,
  onSaved,
  onCancel
}) {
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

  const modalRef =
    useRef(null);

  const editing = Boolean(goal?.id);

  useEffect(() => {
    if (goal) {
      setTitle(goal.title || "");
      setTargetAmount(
        goal.targetAmount ?? ""
      );
      setCurrentAmount(
        goal.currentAmount ?? ""
      );
      setStatus(
        goal.status || "ACTIVE"
      );
    } else {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
      setStatus("ACTIVE");
    }
  }, [goal]);

  useEffect(() => {
    if (editing) {
      titleRef.current?.focus();

      modalRef.current?.scrollIntoView?.({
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

    if (
      !targetAmount ||
      Number(targetAmount) <= 0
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
      targetAmount: Number(
        targetAmount
      ),
      currentAmount:
        Number(currentAmount) || 0,
      status
    };

    try {
      if (editing) {
        await savingGoalService.update(
          goal.id,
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
      ref={modalRef}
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
          placeholder="Enter saving goal title"
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          required
        />

        <label htmlFor="target-amount">
          Target Amount
        </label>

        <input
          id="target-amount"
          type="number"
          placeholder="Enter target amount"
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
          placeholder="Enter current amount"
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
            setStatus(event.target.value)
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
          {editing
            ? "Update Saving Goal"
            : "Save Saving Goal"}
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