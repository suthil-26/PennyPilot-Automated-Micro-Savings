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
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "0.75rem",
        border: "1px solid #e2e8f0",
        padding: "1.75rem",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
        marginBottom: "2rem"
      }}
    >
      <div style={{ marginBottom: "0.5rem" }}>
        <h2
          style={{
            fontSize: "1.35rem",
            fontWeight: "700",
            color: "#0f172a",
            margin: 0
          }}
        >
          {selectedGoal && selectedGoal.id != null
            ? 'Edit Saving Goal'
            : 'Create Saving Goal'}
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem"
          }}
        >
          Configure and update your goal target, current progress, and active status.
        </p>
      </div>

      <div
        data-testid="title-preview"
        style={{
          color: "#2563eb",
          fontWeight: "600",
          fontSize: "0.875rem",
          minHeight: "1.25rem",
          marginBottom: "1rem"
        }}
      >
        {title}
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1.25rem",
          alignItems: "flex-end"
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="goal-title"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Goal Title
          </label>

          <input
            id="goal-title"
            ref={titleInputRef}
            className="form-control"
            type="text"
            placeholder="SavingGoal Title"
            required
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="target-amount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Target Amount
          </label>

          <input
            id="target-amount"
            className="form-control"
            type="number"
            placeholder="Enter Target Amount"
            required
            value={targetAmount}
            onChange={(e) =>
              setTargetAmount(e.target.value)
            }
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="current-amount"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Current Amount
          </label>

          <input
            id="current-amount"
            className="form-control"
            type="number"
            placeholder="Enter Current Amount"
            value={currentAmount}
            onChange={(e) =>
              setCurrentAmount(e.target.value)
            }
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <label
            htmlFor="goal-status"
            style={{
              fontSize: "0.8125rem",
              fontWeight: "600",
              color: "#475569"
            }}
          >
            Status
          </label>

          <select
            id="goal-status"
            className="form-control"
            value={status}
            onChange={(e) =>
              setStatus(e.target.value)
            }
            style={{
              width: "100%",
              padding: "0.625rem 0.875rem",
              borderRadius: "0.5rem",
              border: "1px solid #cbd5e1",
              fontSize: "0.875rem",
              outline: "none",
              backgroundColor: "#ffffff",
              boxSizing: "border-box"
            }}
          >
            <option value="ACTIVE">
              ACTIVE
            </option>

            <option value="COMPLETED">
              COMPLETED
            </option>
          </select>
        </div>

        <div>
          <button
            type="submit"
            className="btn btn-primary"
            style={{
              width: "100%",
              height: "42px",
              padding: "0.625rem 1.25rem",
              borderRadius: "0.5rem",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              fontWeight: "600",
              fontSize: "0.875rem",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
              transition: "background-color 0.15s ease"
            }}
          >
            Save SavingGoal
          </button>
        </div>
      </form>
    </section>
  );
};

export default SavingGoalModal;