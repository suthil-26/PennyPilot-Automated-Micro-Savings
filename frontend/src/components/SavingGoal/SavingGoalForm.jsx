// src/components/SavingGoal/SavingGoalForm.jsx
import React, { useState } from 'react';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalForm = ({ selectedGoal, onSuccess }) => {
  const [title, setTitle] = useState(selectedGoal?.title || '');
  const [targetAmount, setTargetAmount] = useState(selectedGoal?.targetAmount || '');
  const [currentAmount, setCurrentAmount] = useState(selectedGoal?.currentAmount || '');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Correct payload structure for T14 & T15
    const payload = {
      title: title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount),
    };

    try {
      if (selectedGoal && selectedGoal.id) {
        await savingGoalService.update(selectedGoal.id, payload);
      } else {
        await savingGoalService.create(payload);
      }
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error('Error submitting form:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        id="goal-title"
        type="text"
        placeholder="SavingGoal Title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        id="target-amount"
        type="number"
        placeholder="Enter Target Amount"
        required
        value={targetAmount}
        onChange={(e) => setTargetAmount(e.target.value)}
      />
      <input
        id="current-amount"
        type="number"
        placeholder="Enter Current Amount"
        value={currentAmount}
        onChange={(e) => setCurrentAmount(e.target.value)}
      />
      <button type="submit">Save SavingGoal</button>
    </form>
  );
};

export default SavingGoalForm;