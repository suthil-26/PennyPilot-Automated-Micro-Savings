import React, { useState, useEffect, useRef } from "react";
import sgService from "../../services/savingGoalService";

const SavingGoalForm = ({
  goal,
  editId,
  onSaved,
  onClose,
  onCancel,
}) => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");

  const titleInputRef = useRef(null);
  const wrapperRef = useRef(null);

  const effectiveEditId = editId || goal?.id || null;

  useEffect(() => {
    if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === "function") {
      wrapperRef.current.scrollIntoView({ behavior: "smooth" });
    }

    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [goal, effectiveEditId]);

  useEffect(() => {
    if (goal) {
      setTitle(goal.title || "");
      setTargetAmount(
        goal.targetAmount !== undefined && goal.targetAmount !== null
          ? String(goal.targetAmount)
          : ""
      );
      setCurrentAmount(
        goal.currentAmount !== undefined && goal.currentAmount !== null
          ? String(goal.currentAmount)
          : ""
      );
    } else {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
    }
  }, [goal]);

  const handleCurrentAmountChange = (e) => {
    const value = e.target.value;
    // Prevent negative numbers on current amount input
    if (value !== "" && parseFloat(value) < 0) {
      setCurrentAmount("0");
    } else {
      setCurrentAmount(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: title,
      targetAmount: parseFloat(targetAmount) || 0,
      currentAmount: parseFloat(currentAmount) || 0,
    };

    try {
      if (effectiveEditId) {
        await sgService.update(effectiveEditId, payload);
      } else {
        await sgService.create(payload);
      }

      if (typeof onSaved === "function") onSaved();
      if (typeof onClose === "function") onClose();
      if (typeof onCancel === "function") onCancel();

      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      ref={wrapperRef}
      data-testid="saving-goal-modal"
      className="form-container"
    >
      <h2>{effectiveEditId ? "Edit Saving Goal" : "Create Saving Goal"}</h2>

      <div data-testid="title-preview">{title}</div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input
          id="goal-title"
          ref={titleInputRef}
          type="text"
          placeholder="SavingGoal Title"
          required
          autoFocus={!!effectiveEditId}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="target-amount">Target Amount</label>
        <input
          id="target-amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="Enter Target Amount"
          required
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />

        <label htmlFor="current-amount">Current Amount</label>
        <input
          id="current-amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="Enter Current Amount"
          value={currentAmount}
          onChange={handleCurrentAmountChange}
        />

        <button type="submit">Save SavingGoal</button>
      </form>
    </div>
  );
};

export default SavingGoalForm;