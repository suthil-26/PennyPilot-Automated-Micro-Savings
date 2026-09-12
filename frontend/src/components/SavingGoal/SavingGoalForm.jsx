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
      console.error(err);
    }
  };

  // Small colored icon-badge used before each field label
  const FieldIcon = ({ bg, color, children }) => (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "1.75rem",
        height: "1.75rem",
        borderRadius: "0.5rem",
        background: bg,
        color: color,
        fontSize: "0.9rem",
        marginRight: "0.5rem",
        flexShrink: 0,
      }}
    >
      {children}
    </span>
  );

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
        marginBottom: "2rem",
        display: "grid",
        gridTemplateColumns: "1fr 320px",
        gap: "2rem",
        alignItems: "start"
      }}
    >
      <div>
        <h2 style={{ fontSize: "1.25rem", fontWeight: "700", color: "#0f172a", margin: "0 0 0.35rem 0" }}>
          {effectiveEditId ? "Edit Saving Goal" : "Create Saving Goal"}
        </h2>
        <p style={{ color: "#64748b", fontSize: "0.875rem", margin: "0 0 1.25rem 0" }}>
          Set your financial target and start building wealth.
        </p>

        <div data-testid="title-preview" style={{ display: "none" }}>{title}</div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div>
            <label
              htmlFor="goal-title"
              style={{ display: "flex", alignItems: "center", fontSize: "0.875rem", fontWeight: "600", color: "#1e293b", marginBottom: "0.5rem" }}
            >
              <FieldIcon bg="#dbeafe" color="#2563eb">🏠</FieldIcon>
              Goal Title
            </label>
            <input
              id="goal-title"
              ref={titleInputRef}
              type="text"
              className="form-control"
              placeholder="Enter goal title (e.g. Travel, Car, House)"
              required
              autoFocus={!!effectiveEditId}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                outline: "none",
                boxSizing: "border-box",
                fontSize: "0.9rem",
                transition: "border-color 0.15s ease, box-shadow 0.15s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#2563eb";
                e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.12)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd5e1";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div>
            <label
              htmlFor="target-amount"
              style={{ display: "flex", alignItems: "center", fontSize: "0.875rem", fontWeight: "600", color: "#1e293b", marginBottom: "0.5rem" }}
            >
              <FieldIcon bg="#dcfce7" color="#16a34a">📊</FieldIcon>
              Target Amount
            </label>
            <input
              id="target-amount"
              type="number"
              className="form-control"
              step="0.01"
              min="0"
              placeholder="Enter target amount"
              required
              value={targetAmount}
              onChange={(e) => setTargetAmount(e.target.value)}
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                outline: "none",
                boxSizing: "border-box",
                fontSize: "0.9rem",
                transition: "border-color 0.15s ease, box-shadow 0.15s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#2563eb";
                e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.12)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd5e1";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <div>
            <label
              htmlFor="current-amount"
              style={{ display: "flex", alignItems: "center", fontSize: "0.875rem", fontWeight: "600", color: "#1e293b", marginBottom: "0.5rem" }}
            >
              <FieldIcon bg="#ede9fe" color="#7c3aed">🛡️</FieldIcon>
              Current Amount
            </label>
            <input
              id="current-amount"
              type="number"
              className="form-control"
              step="0.01"
              min="0"
              placeholder="Enter current amount (optional)"
              value={currentAmount}
              onChange={handleCurrentAmountChange}
              style={{
                width: "100%",
                padding: "0.625rem 0.875rem",
                borderRadius: "0.5rem",
                border: "1px solid #cbd5e1",
                outline: "none",
                boxSizing: "border-box",
                fontSize: "0.9rem",
                transition: "border-color 0.15s ease, box-shadow 0.15s ease",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#2563eb";
                e.target.style.boxShadow = "0 0 0 3px rgba(37,99,235,0.12)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#cbd5e1";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{
              backgroundColor: "#2563eb",
              color: "#fff",
              padding: "0.7rem 1.25rem",
              border: "none",
              borderRadius: "0.5rem",
              fontWeight: "600",
              fontSize: "0.9rem",
              cursor: "pointer",
              boxShadow: "0 1px 2px rgba(37, 99, 235, 0.2)",
              marginTop: "0.5rem",
              width: "fit-content",
              transition: "background-color 0.15s ease",
            }}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#1d4ed8")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#2563eb")}
          >
            Save SavingGoal
          </button>
        </form>
      </div>

      {/* Side Banner Card Matching Reference Image */}
      <div
        style={{
          background: "linear-gradient(180deg, #eff6ff 0%, #f8fafc 100%)",
          borderRadius: "0.75rem",
          border: "1px solid #e2e8f0",
          padding: "1.5rem 1.25rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: "3.5rem",
            height: "3.5rem",
            margin: "0 auto 0.75rem",
            borderRadius: "50%",
            background: "#2563eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.5rem",
            boxShadow: "0 4px 10px rgba(37,99,235,0.25)",
          }}
        >
          🎯
        </div>
        <h4 style={{ fontSize: "1rem", fontWeight: "700", color: "#0f172a", margin: "0 0 0.25rem 0" }}>
          Small steps. Big dreams.
        </h4>
        <p style={{ fontSize: "0.8rem", color: "#64748b", margin: "0 0 1rem 0" }}>Let's make it happen!</p>
        <div style={{ textAlign: "left", fontSize: "0.8125rem", color: "#334155", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span>✅ Track your progress</span>
          <span>✅ Stay consistent</span>
          <span>✅ Achieve your goals</span>
        </div>
      </div>
    </div>
  );
};

export default SavingGoalForm;