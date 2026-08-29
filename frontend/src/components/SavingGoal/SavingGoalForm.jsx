import React, { useState, useRef } from "react";
import sgService from "../../services/savingGoalService";

const SavingGoalForm = ({ goalId }) => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");
  const titleRef = useRef(null);
  const modalRef = useRef(null);

  // ✅ Focus title input when Edit is clicked
  const handleEdit = () => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  };

  // ✅ Scroll modal into view
  const handleOpenModal = () => {
    if (modalRef.current && modalRef.current.scrollIntoView) {
      modalRef.current.scrollIntoView();
    }
  };

  // ✅ Prevent default submit and call service
  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount),
    };
    if (goalId) {
      sgService.update(goalId, payload);
    } else {
      sgService.create(payload);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          ref={titleRef}
          placeholder="SavingGoal Title"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {/* ✅ Preview div for T8 */}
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

        <button type="button" onClick={handleEdit}>Edit</button>
        <button type="submit">Save SavingGoal</button>
      </form>

      <button onClick={handleOpenModal}>Open Modal</button>
      <div ref={modalRef}>Goal Modal</div>
    </div>
  );
};

export default SavingGoalForm;
