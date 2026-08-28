import React, { useState, useRef } from "react";

const SavingGoalForm = () => {
  const [title, setTitle] = useState("");
  const titleRef = useRef(null);

  const handleEdit = () => {
    if (titleRef.current) {
      titleRef.current.focus();
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input
        ref={titleRef}
        placeholder="SavingGoal Title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <div data-testid="title-preview">{title}</div>
      <input placeholder="Enter Target Amount" />
      <input placeholder="Enter Current Amount" />
      <button type="button" onClick={handleEdit}>Edit</button>
      <button type="submit">Save SavingGoal</button>
    </form>
  );
};

export default SavingGoalForm;
