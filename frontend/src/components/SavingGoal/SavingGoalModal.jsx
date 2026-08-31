// src/components/SavingGoal/SavingGoalModal.jsx
import React, { useState, useEffect } from 'react';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalModal = ({ isOpen, onClose, selectedGoal, onSaved }) => {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

  useEffect(() => {
    if (selectedGoal) {
      setTitle(selectedGoal.title || '');
      setTargetAmount(selectedGoal.targetAmount || '');
      setCurrentAmount(selectedGoal.currentAmount || '');
    } else {
      setTitle('');
      setTargetAmount('');
      setCurrentAmount('');
    }
  }, [selectedGoal]);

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
      if (onSaved) onSaved();
      if (onClose) onClose();
    } catch (err) {
      console.error('Error saving goal:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <section data-testid="saving-goal-modal">
      <h2>{selectedGoal ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>
      <div data-testid="title-preview">{title}</div>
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
    </section>
  );
};

export default SavingGoalModal;