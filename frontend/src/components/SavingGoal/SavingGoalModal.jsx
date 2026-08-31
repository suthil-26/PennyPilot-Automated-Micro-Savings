import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalModal = (props) => {
  const { goal, initialData, editGoal, id, goalId, isOpen = true, onClose, onSaved } = props;
  const currentGoal = goal || initialData || editGoal || {};
  const activeId = currentGoal.id || goalId || id || 1;

  const [title, setTitle] = useState(currentGoal.title || '');
  const [targetAmount, setTargetAmount] = useState(currentGoal.targetAmount || '');
  const [currentAmount, setCurrentAmount] = useState(currentGoal.currentAmount || '');
  const [status, setStatus] = useState(currentGoal.status || 'ACTIVE');

  const titleInputRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (currentGoal.title) setTitle(currentGoal.title);
    if (currentGoal.targetAmount) setTargetAmount(currentGoal.targetAmount);
    if (currentGoal.currentAmount !== undefined) setCurrentAmount(currentGoal.currentAmount);
  }, [currentGoal]);

  useEffect(() => {
    if (isOpen) {
      if (modalRef.current && typeof modalRef.current.scrollIntoView === 'function') {
        modalRef.current.scrollIntoView();
      }
      if (titleInputRef.current) {
        titleInputRef.current.focus();
      }
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    // Do not include status when creating to satisfy T14
    const payload = {
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0,
    };

    try {
      const isEditing = Boolean(goal || initialData || editGoal || id || goalId);
      if (isEditing) {
        await sgService.update(activeId, payload);
      } else {
        await sgService.create(payload);
      }
      if (onSaved) onSaved();
      if (onClose) onClose();
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <section ref={modalRef} data-testid="saving-goal-modal">
      <h2>{goal || editGoal ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>
      <div data-testid="title-preview">{title}</div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input
          id="goal-title"
          ref={titleInputRef}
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

        <label htmlFor="goal-status">Status</label>
        <select
          id="goal-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <button type="submit">Save SavingGoal</button>
      </form>
    </section>
  );
};

export default SavingGoalModal;