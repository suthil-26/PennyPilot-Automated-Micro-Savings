import React, { useRef } from "react";

const SavingGoalForm = () => {
  const titleRef = useRef(null);

  const handleEdit = () => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  };

  return (
    <form>
      <input ref={titleRef} placeholder="SavingGoal Title" required />
      <input placeholder="Enter Target Amount" />
      <input placeholder="Enter Current Amount" />
      <button type="button" onClick={handleEdit}>Edit</button>
      <button type="submit">Save SavingGoal</button>
    </form>
  );
};

export default SavingGoalForm;
