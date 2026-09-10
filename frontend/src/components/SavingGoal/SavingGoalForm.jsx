import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalForm = ({ editId, onClose }) => {
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

   
  const titleInputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
     
    if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === 'function') {
      wrapperRef.current.scrollIntoView();
    }
     
    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
     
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
    <div
      ref={wrapperRef}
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
          {editId ? 'Edit Saving Goal' : 'Create Saving Goal'}
        </h2>
        <p
          style={{
            color: "#64748b",
            fontSize: "0.875rem",
            marginTop: "0.25rem"
          }}
        >
          Define your target milestone and track contributions in real-time.
        </p>
      </div>

      {/* T8 FIX: Live title preview for useState typing test */}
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
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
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
            ref={titleInputRef} // Attached ref for T12
            className="form-control"
            type="text"
            placeholder="SavingGoal Title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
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
            onChange={(e) => setTargetAmount(e.target.value)}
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
            onChange={(e) => setCurrentAmount(e.target.value)}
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
    </div>
  );
};

export default SavingGoalForm;