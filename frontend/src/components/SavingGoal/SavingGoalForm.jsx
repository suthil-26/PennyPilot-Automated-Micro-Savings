// import React, { useState, useEffect, useRef } from "react";
// import sgService from "../../services/savingGoalService";

// const SavingGoalForm = ({
//   goal,
//   editId,
//   onSaved,
//   onClose,
//   onCancel,
// }) => {
//   const [title, setTitle] = useState("");
//   const [targetAmount, setTargetAmount] = useState("");
//   const [currentAmount, setCurrentAmount] = useState("");

//   const titleInputRef = useRef(null);
//   const wrapperRef = useRef(null);

//   const effectiveEditId = editId || goal?.id || null;

//   useEffect(() => {
//     if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === "function") {
//       wrapperRef.current.scrollIntoView({ behavior: "smooth" });
//     }

//     if (titleInputRef.current) {
//       titleInputRef.current.focus();
//     }
//   }, [goal, effectiveEditId]);

//   useEffect(() => {
//     if (goal) {
//       setTitle(goal.title || "");
//       setTargetAmount(
//         goal.targetAmount !== undefined && goal.targetAmount !== null
//           ? String(goal.targetAmount)
//           : ""
//       );
//       setCurrentAmount(
//         goal.currentAmount !== undefined && goal.currentAmount !== null
//           ? String(goal.currentAmount)
//           : ""
//       );
//     } else {
//       setTitle("");
//       setTargetAmount("");
//       setCurrentAmount("");
//     }
//   }, [goal]);

//   const handleCurrentAmountChange = (e) => {
//     const value = e.target.value;
//     // Prevent negative numbers on current amount input
//     if (value !== "" && parseFloat(value) < 0) {
//       setCurrentAmount("0");
//     } else {
//       setCurrentAmount(value);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const payload = {
//       title: title,
//       targetAmount: parseFloat(targetAmount) || 0,
//       currentAmount: parseFloat(currentAmount) || 0,
//     };

//     try {
//       if (effectiveEditId) {
//         await sgService.update(effectiveEditId, payload);
//       } else {
//         await sgService.create(payload);
//       }

//       if (typeof onSaved === "function") onSaved();
//       if (typeof onClose === "function") onClose();
//       if (typeof onCancel === "function") onCancel();

//       setTitle("");
//       setTargetAmount("");
//       setCurrentAmount("");
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div
//       ref={wrapperRef}
//       data-testid="saving-goal-modal"
//       className="form-container"
//     >
//       <h2>{effectiveEditId ? "Edit Saving Goal" : "Create Saving Goal"}</h2>

//       <div data-testid="title-preview">{title}</div>

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="goal-title">Goal Title</label>
//         <input
//           id="goal-title"
//           ref={titleInputRef}
//           type="text"
//           placeholder="SavingGoal Title"
//           required
//           autoFocus={!!effectiveEditId}
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <label htmlFor="target-amount">Target Amount</label>
//         <input
//           id="target-amount"
//           type="number"
//           step="0.01"
//           min="0"
//           placeholder="Enter Target Amount"
//           required
//           value={targetAmount}
//           onChange={(e) => setTargetAmount(e.target.value)}
//         />

//         <label htmlFor="current-amount">Current Amount</label>
//         <input
//           id="current-amount"
//           type="number"
//           step="0.01"
//           min="0"
//           placeholder="Enter Current Amount"
//           value={currentAmount}
//           onChange={handleCurrentAmountChange}
//         />

//         <button type="submit">Save SavingGoal</button>
//       </form>
//     </div>
//   );
// };

// export default SavingGoalForm;
import React, { useState, useEffect, useRef } from "react";
import sgService from "../../services/savingGoalService";

const SavingGoalForm = ({
  goal,
  editId,
  onSaved,
  onClose,
  onCancel,
}) => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");

  const titleInputRef = useRef(null);
  const wrapperRef = useRef(null);

  const effectiveEditId = editId || goal?.id || null;

  useEffect(() => {
    if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === "function") {
      wrapperRef.current.scrollIntoView({ behavior: "smooth" });
    }

    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, [goal, effectiveEditId]);

  useEffect(() => {
    if (goal) {
      setTitle(goal.title || "");
      setTargetAmount(
        goal.targetAmount !== undefined && goal.targetAmount !== null
          ? String(goal.targetAmount)
          : ""
      );
      setCurrentAmount(
        goal.currentAmount !== undefined && goal.currentAmount !== null
          ? String(goal.currentAmount)
          : ""
      );
    } else {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
    }
  }, [goal]);

  const handleCurrentAmountChange = (e) => {
    const value = e.target.value;
    // Prevent negative numbers on current amount input
    if (value !== "" && parseFloat(value) < 0) {
      setCurrentAmount("0");
    } else {
      setCurrentAmount(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title: title,
      targetAmount: parseFloat(targetAmount) || 0,
      currentAmount: parseFloat(currentAmount) || 0,
    };

    try {
      if (effectiveEditId) {
        await sgService.update(effectiveEditId, payload);
      } else {
        await sgService.create(payload);
      }

      if (typeof onSaved === "function") onSaved();
      if (typeof onClose === "function") onClose();
      if (typeof onCancel === "function") onCancel();

      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
    } catch (err) {
      console.error("Failed to save saving goal:", err);
      const serverMessage = err.response?.data?.message || err.response?.data || err.message;
      alert(`Failed to save saving goal: ${typeof serverMessage === 'object' ? JSON.stringify(serverMessage) : serverMessage}`);
    }
  };

  return (
    <div
      ref={wrapperRef}
      data-testid="saving-goal-modal"
      className="form-container"
      style={{
        background: "#ffffff",
        borderRadius: "1rem",
        border: "1px solid #e2e8f0",
        padding: "2.5rem 2rem",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -2px rgba(0, 0, 0, 0.02)",
        marginBottom: "2rem",
        display: "grid",
        gridTemplateColumns: "1fr 340px",
        gap: "3rem",
        alignItems: "stretch"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <h2 style={{ fontSize: "1.35rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.25rem 0", letterSpacing: "-0.025em" }}>
            {effectiveEditId ? "Edit Saving Goal" : "Create Saving Goal"}
          </h2>
          <p style={{ color: "#64748b", fontSize: "0.875rem", margin: "0 0 1.75rem 0" }}>
            Set your financial target and start building wealth.
          </p>

          <div data-testid="title-preview" style={{ display: "none" }}>{title}</div>

          <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1.25rem" }}>
            <div>
              <label htmlFor="goal-title" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
                Goal Title
              </label>
              <input
                id="goal-title"
                ref={titleInputRef}
                type="text"
                className="form-control"
                placeholder="SavingGoal Title"
                required
                autoFocus={!!effectiveEditId}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff" }}
              />
            </div>

            <div>
              <label htmlFor="target-amount" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
                Target Amount
              </label>
              <input
                id="target-amount"
                type="number"
                className="form-control"
                step="0.01"
                min="0"
                placeholder="Enter Target Amount"
                required
                value={targetAmount}
                onChange={(e) => setTargetAmount(e.target.value)}
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff" }}
              />
            </div>

            <div>
              <label htmlFor="current-amount" style={{ display: "block", fontSize: "0.8125rem", fontWeight: "700", color: "#1e293b", marginBottom: "0.4rem" }}>
                Current Amount
              </label>
              <input
                id="current-amount"
                type="number"
                className="form-control"
                step="0.01"
                min="0"
                placeholder="Enter Current Amount"
                value={currentAmount}
                onChange={handleCurrentAmountChange}
                style={{ width: "100%", padding: "0.75rem 1rem", borderRadius: "0.625rem", border: "1px solid #cbd5e1", outline: "none", boxSizing: "border-box", fontSize: "0.875rem", background: "#ffffff" }}
              />
            </div>

            <div style={{ paddingTop: "0.5rem" }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{
                  backgroundColor: "#2563eb",
                  color: "#ffffff",
                  padding: "0.75rem 1.75rem",
                  border: "none",
                  borderRadius: "0.625rem",
                  fontWeight: "700",
                  cursor: "pointer",
                  boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
                  fontSize: "0.875rem",
                  width: "fit-content"
                }}
              >
                Save SavingGoal
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Side Banner Card Matching Reference Image */}
      <div style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%)", borderRadius: "1rem", border: "1px solid #e2e8f0", padding: "2.5rem 1.25rem", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: "2.75rem", marginBottom: "0.75rem" }}>🎯</div>
        <h4 style={{ fontSize: "1.15rem", fontWeight: "800", color: "#0f172a", margin: "0 0 0.35rem 0" }}>Small steps. Big dreams.</h4>
        <p style={{ fontSize: "0.8125rem", color: "#64748b", margin: "0 0 1.75rem 0" }}>Let's make it happen!</p>
        <div style={{ textAlign: "left", fontSize: "0.8125rem", color: "#334155", display: "flex", flexDirection: "column", gap: "0.85rem", paddingLeft: "1.25rem", fontWeight: "500" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ background: "#22c55e", color: "#fff", width: "18px", height: "18px", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "4px", fontSize: "10px", fontWeight: "bold" }}>✓</span>
            <span>Track your progress</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ background: "#22c55e", color: "#fff", width: "18px", height: "18px", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "4px", fontSize: "10px", fontWeight: "bold" }}>✓</span>
            <span>Stay consistent</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <span style={{ background: "#22c55e", color: "#fff", width: "18px", height: "18px", display: "inline-flex", alignItems: "center", justifyContent: "center", borderRadius: "4px", fontSize: "10px", fontWeight: "bold" }}>✓</span>
            <span>Achieve your goals</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavingGoalForm;