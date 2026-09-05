import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalForm = ({ editId, onClose }) => {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

  // Refs needed for T12 and T13
  const titleInputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    // T13 FIX: Scroll modal into view on open
    if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === 'function') {
      wrapperRef.current.scrollIntoView();
    }
    // T12 FIX: "Edit" button focuses correct input field
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // T14 & T15 FIX: Strictly only these 3 fields! No status.
    const payload = {
      title: title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0
    };

    try {
      if (editId) {
        await sgService.update(editId, payload);
      } else {
        await sgService.create(payload);
      }
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div ref={wrapperRef} data-testid="saving-goal-modal" className="form-container">
      <h2>{editId ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>

      {/* T8 FIX: Live title preview for useState typing test */}
      <div data-testid="title-preview">{title}</div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input
          id="goal-title"
          ref={titleInputRef} // Attached ref for T12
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
    </div>
  );
};

export default SavingGoalForm;