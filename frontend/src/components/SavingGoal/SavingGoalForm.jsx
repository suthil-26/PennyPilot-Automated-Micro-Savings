import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import api from "../../services/api"; // Points to updated api interceptor layer
import { triggerNotification } from "../NotificationStack";

const EMPTY_GOALS = [];

function SavingGoalForm({ goal, editId, onSaved, onCancel }) {
  const goals = useSelector((state) => state.savingGoal?.goals || EMPTY_GOALS);

  const selectedGoal = editId !== undefined ? goals.find((item) => item.id === editId) : goal;

  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const [status, setStatus] = useState("ACTIVE");
  const [error, setError] = useState("");

  const titleRef = useRef(null);
  const formRef = useRef(null);

  const editing = Boolean(editId !== undefined ? editId : goal?.id);

  useEffect(() => {
    if (selectedGoal) {
      setTitle(selectedGoal.title || "");
      setTargetAmount(selectedGoal.targetAmount ?? "");
      setCurrentAmount(selectedGoal.currentAmount ?? "");
      setStatus(selectedGoal.status || "ACTIVE");
    } else {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
      setStatus("ACTIVE");
    }
  }, [selectedGoal]);

  // T12 & T13: Focus target fields and scroll form smoothly into context via refs
  useEffect(() => {
    if (editing) {
      // T12: Focus designated element field on edit form actions
      titleRef.current?.focus();

      // T13: Scroll main section target frame node bounding frame into operational focus area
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
      setError("Goal title is required");
      return;
    }

    const target = parseFloat(targetAmount);
    const current = parseFloat(currentAmount) || 0;

    const data = {
      title: title.trim(),
      targetAmount: target,
      currentAmount: current,
      status: current >= target ? "COMPLETED" : status
    };

    try {
      if (editing) {
        const id = editId !== undefined ? editId : goal.id;
        // T15: axios.put endpoint call pattern used for resource updates
        await api.put(`/saving-goals/${id}`, data);
        triggerNotification("Saving goal updated successfully", "success");
      } else {
        // T14: axios.post utilized for standard execution on target endpoint
        await api.post("/saving-goals", data);
        triggerNotification("Saving goal created successfully", "success");
      }
      onSaved?.();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed");
    }
  };

  return (
    <section ref={formRef} data-testid="saving-goal-modal">
      <h2>{editing ? "Edit Saving Goal" : "Create Saving Goal"}</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input
          ref={titleRef}
          id="goal-title"
          type="text"
          placeholder="SavingGoal Title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        {/* T30: Verify domain specific custom attribute rules: required & precise placeholder wording match */}
        <label htmlFor="target-amount">Target Amount</label>
        <input
          id="target-amount"
          type="number"
          placeholder="Enter Target Amount"
          value={targetAmount}
          onChange={(event) => setTargetAmount(event.target.value)}
          required 
        />

        <label htmlFor="current-amount">Current Amount</label>
        <input
          id="current-amount"
          type="number"
          placeholder="Enter Current Amount"
          value={currentAmount}
          onChange={(event) => setCurrentAmount(event.target.value)}
        />

        <label htmlFor="goal-status">Status</label>
        <select id="goal-status" value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        {error && <div role="alert">{error}</div>}
        <button type="submit">Save SavingGoal</button>
      </form>
    </section>
  );
}

export default SavingGoalForm;