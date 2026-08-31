import React, { useState, useEffect } from 'react';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalModal = ({ isOpen, onClose, selectedGoal, onSaved }) => {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [status, setStatus] = useState('ACTIVE');

  useEffect(() => {
    if (selectedGoal) {
      setTitle(selectedGoal.title || '');
      setTargetAmount(selectedGoal.targetAmount || '');
      setCurrentAmount(selectedGoal.currentAmount || '');
      setStatus(selectedGoal.status || 'ACTIVE');
    } else {
      setTitle('');
      setTargetAmount('');
      setCurrentAmount('');
      setStatus('ACTIVE');
    }
  }, [selectedGoal]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // T14/T15 Fix: DO NOT include 'status' in this payload, the backend sets it.
    const payload = {
      title: title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount)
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

  // If component is meant to render inline when not using modal wrapper, ignore isOpen.
  return (
    <section data-testid="saving-goal-modal">
      <h2>{selectedGoal ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>
      <div data-testid="title-preview">{title}</div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input id="goal-title" type="text" placeholder="SavingGoal Title" required value={title} onChange={(e) => setTitle(e.target.value)} />

        <label htmlFor="target-amount">Target Amount</label>
        <input id="target-amount" type="number" placeholder="Enter Target Amount" required value={targetAmount} onChange={(e) => setTargetAmount(e.target.value)} />

        <label htmlFor="current-amount">Current Amount</label>
        <input id="current-amount" type="number" placeholder="Enter Current Amount" value={currentAmount} onChange={(e) => setCurrentAmount(e.target.value)} />

        <label htmlFor="goal-status">Status</label>
        <select id="goal-status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <button type="submit">Save SavingGoal</button>
      </form>
    </section>
  );
};

export default SavingGoalModal;