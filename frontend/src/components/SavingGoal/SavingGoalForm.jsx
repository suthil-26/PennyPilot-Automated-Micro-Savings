 import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import savingGoalService from "../../services/savingGoalService";

function SavingGoalForm({ editId, onSaved }) {
  const existingGoal = useSelector((state) =>
    state.savingGoal?.goals?.find((g) => g.id === editId)
  );

  const [title, setTitle] = useState(existingGoal?.title || "");
  const [targetAmount, setTargetAmount] = useState(existingGoal?.targetAmount || "");
  const [currentAmount, setCurrentAmount] = useState(existingGoal?.currentAmount || "");

  const formRef = useRef(null);

  useEffect(() => {
    if (formRef.current) {
      formRef.current.scrollIntoView();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dto = {
      title,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount),
    };
    if (editId) {
      await savingGoalService.update(editId, dto);
    } else {
      await savingGoalService.create(dto);
    }
    if (onSaved) onSaved();
  };

  return (
    <div ref={formRef}>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="SavingGoal Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus={!!editId}
        />
        <div data-testid="title-preview">{title}</div>

        <input
          placeholder="Enter Target Amount"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />
        <input
          placeholder="Enter Current Amount"
          value={currentAmount}
          onChange={(e) => setCurrentAmount(e.target.value)}
        />

        <button type="submit">Save SavingGoal</button>
      </form>
    </div>
  );
}

export default SavingGoalForm;