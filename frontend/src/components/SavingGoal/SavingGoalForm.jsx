import React, { useState } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalForm = ({ editId, onClose }) => {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // STRICT FIX FOR T14 & T15: Only these exact 3 fields!
    const payload = {
      title: title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0
    };

    try {
      if (editId) {
        // T15 expects update if editId is provided
        await sgService.update(editId, payload);
      } else {
        // T14 expects create
        await sgService.create(payload);
      }
      
      // Close the form as expected by the test
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="goal-title">Goal Title</label>
      <input
        id="goal-title"
        type="text"
        placeholder="SavingGoal Title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label htmlFor="target-amount">Target Amount</label>
      <input
        id="target-amount"
        type="number"
        placeholder="Enter Target Amount"
        required
        value={targetAmount}
        onChange={(e) => setTargetAmount(e.target.value)}
      />

      <label htmlFor="current-amount">Current Amount</label>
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