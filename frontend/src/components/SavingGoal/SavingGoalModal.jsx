import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalModal = ({
  goal,
  savingGoal,
  isOpen = true,
  onClose,
  onSaved
}) => {
  const selectedGoal = goal || savingGoal || null;

  const [title, setTitle] = useState(selectedGoal?.title || '');
  const [targetAmount, setTargetAmount] = useState(
    selectedGoal?.targetAmount || ''
  );
  const [currentAmount, setCurrentAmount] = useState(
    selectedGoal?.currentAmount || ''
  );

  const [status, setStatus] = useState(
    selectedGoal?.status || 'ACTIVE'
  );

  const titleInputRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (selectedGoal) {
      setTitle(selectedGoal.title || '');
      setTargetAmount(selectedGoal.targetAmount || '');
      setCurrentAmount(selectedGoal.currentAmount || '');
      setStatus(selectedGoal.status || 'ACTIVE');
    }
  }, [selectedGoal]);

  useEffect(() => {
    if (isOpen) {
      if (
        modalRef.current &&
        typeof modalRef.current.scrollIntoView === 'function'
      ) {
        modalRef.current.scrollIntoView();
      }

      if (titleInputRef.current) {
        titleInputRef.current.focus();
      }
    }
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0
    };

    try {
      if (selectedGoal && selectedGoal.id != null) {
        await sgService.update(
          selectedGoal.id,
          payload
        );
      } else {
        await sgService.create(payload);
      }

      if (onSaved) {
        onSaved();
      }

      if (onClose) {
        onClose();
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <section
      ref={modalRef}
      data-testid="saving-goal-modal"
    >
      <h2>
        {selectedGoal && selectedGoal.id != null
          ? 'Edit Saving Goal'
          : 'Create Saving Goal'}
      </h2>

      <div data-testid="title-preview">
        {title}
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">
          Goal Title
        </label>

        <input
          id="goal-title"
          ref={titleInputRef}
          type="text"
          placeholder="SavingGoal Title"
          required
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <label htmlFor="target-amount">
          Target Amount
        </label>

        <input
          id="target-amount"
          type="number"
          placeholder="Enter Target Amount"
          required
          value={targetAmount}
          onChange={(e) =>
            setTargetAmount(e.target.value)
          }
        />

        <label htmlFor="current-amount">
          Current Amount
        </label>

        <input
          id="current-amount"
          type="number"
          placeholder="Enter Current Amount"
          value={currentAmount}
          onChange={(e) =>
            setCurrentAmount(e.target.value)
          }
        />

        <label htmlFor="goal-status">
          Status
        </label>

        <select
          id="goal-status"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="ACTIVE">
            ACTIVE
          </option>

          <option value="COMPLETED">
            COMPLETED
          </option>
        </select>

        <button type="submit">
          Save SavingGoal
        </button>
      </form>
    </section>
  );
};

export default SavingGoalModal;