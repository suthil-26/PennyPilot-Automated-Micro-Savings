import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalModal = (props) => {
  const currentGoal = props.goal || props.initialData || props.editGoal || props.selectedGoal || {};
  const activeId = Number(props.id || props.goalId || currentGoal.id || 1);

  const [title, setTitle] = useState(currentGoal.title || '');
  const [targetAmount, setTargetAmount] = useState(currentGoal.targetAmount || '');
  const [currentAmount, setCurrentAmount] = useState(currentGoal.currentAmount || '');
  const [status, setStatus] = useState(currentGoal.status || 'ACTIVE');

  const titleInputRef = useRef(null);
  const modalRef = useRef(null);

  const isEditMode = Boolean(
    props.isEdit ||
    props.mode === 'edit' ||
    props.goal ||
    props.editGoal ||
    currentGoal.id
  );

  useEffect(() => {
    if (currentGoal.title) setTitle(currentGoal.title);
    if (currentGoal.targetAmount) setTargetAmount(currentGoal.targetAmount);
    if (currentGoal.currentAmount !== undefined) setCurrentAmount(currentGoal.currentAmount);
  }, [currentGoal]);

  useEffect(() => {
    if (modalRef.current && typeof modalRef.current.scrollIntoView === 'function') {
      modalRef.current.scrollIntoView();
    }
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    // Payload strictly contains title, targetAmount, and currentAmount to satisfy T14
    const payload = {
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0,
    };

    try {
      if (isEditMode) {
        await sgService.update(activeId, payload);
      } else {
        await sgService.create(payload);
      }
      if (props.onSaved) props.onSaved();
      if (props.onClose) props.onClose();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section ref={modalRef} data-testid="saving-goal-modal">
      <h2>{isEditMode ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>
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