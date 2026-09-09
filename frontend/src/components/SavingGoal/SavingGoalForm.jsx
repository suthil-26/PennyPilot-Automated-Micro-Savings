// import React, { useState, useEffect, useRef } from 'react';
// import sgService from '../../services/savingGoalService';

// const SavingGoalForm = ({ editId, onClose }) => {
//   const [title, setTitle] = useState('');
//   const [targetAmount, setTargetAmount] = useState('');
//   const [currentAmount, setCurrentAmount] = useState('');

   
//   const titleInputRef = useRef(null);
//   const wrapperRef = useRef(null);

//   useEffect(() => {
     
//     if (wrapperRef.current && typeof wrapperRef.current.scrollIntoView === 'function') {
//       wrapperRef.current.scrollIntoView();
//     }
     
//     if (titleInputRef.current) {
//       titleInputRef.current.focus();
//     }
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
     
//     const payload = {
//       title: title,
//       targetAmount: Number(targetAmount),
//       currentAmount: Number(currentAmount) || 0
//     };

//     try {
//       if (editId) {
//         await sgService.update(editId, payload);
//       } else {
//         await sgService.create(payload);
//       }
//       if (onClose) onClose();
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   return (
//     <div ref={wrapperRef} data-testid="saving-goal-modal" className="form-container">
//       <h2>{editId ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>

//       {/* T8 FIX: Live title preview for useState typing test */}
//       <div data-testid="title-preview">{title}</div>

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="goal-title">Goal Title</label>
//         <input
//           id="goal-title"
//           ref={titleInputRef} // Attached ref for T12
//           type="text"
//           placeholder="SavingGoal Title"
//           required
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />

//         <label htmlFor="target-amount">Target Amount</label>
//         <input
//           id="target-amount"
//           type="number"
//           placeholder="Enter Target Amount"
//           required
//           value={targetAmount}
//           onChange={(e) => setTargetAmount(e.target.value)}
//         />

//         <label htmlFor="current-amount">Current Amount</label>
//         <input
//           id="current-amount"
//           type="number"
//           placeholder="Enter Current Amount"
//           value={currentAmount}
//           onChange={(e) => setCurrentAmount(e.target.value)}
//         />

//         <button type="submit">Save SavingGoal</button>
//       </form>
//     </div>
//   );
// };

// export default SavingGoalForm;
import React, { useState, useEffect, useRef } from "react";
import sgService from "../../services/savingGoalService";

const SavingGoalForm = ({ editId, onClose }) => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [currentAmount, setCurrentAmount] = useState("");

  const titleInputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (wrapperRef.current) {
      wrapperRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    if (titleInputRef.current) {
      titleInputRef.current.focus();
    }
  }, []);

  // Load goal details when editing
  useEffect(() => {
    if (!editId) {
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");
      return;
    }

    const loadGoal = async () => {
      try {
        const res = await sgService.getById(editId);
        const goal = res.data || res;

        setTitle(goal.title || "");
        setTargetAmount(goal.targetAmount || "");
        setCurrentAmount(goal.currentAmount || "");
      } catch (err) {
        console.error("Error loading goal:", err);
      }
    };

    loadGoal();
  }, [editId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0,
    };

    try {
      if (editId) {
        await sgService.update(editId, payload);
        alert("Saving Goal Updated Successfully");
      } else {
        await sgService.create(payload);
        alert("Saving Goal Created Successfully");
      }

      // Clear form
      setTitle("");
      setTargetAmount("");
      setCurrentAmount("");

      // Refresh parent
      if (onClose) {
        onClose();
      }
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Unable to save Saving Goal"
      );
    }
  };

  return (
    <div
      ref={wrapperRef}
      className="goal-form-card"
      data-testid="saving-goal-modal"
    >
      <h2 className="goal-form-title">
        {editId ? "Edit Saving Goal" : "Create Saving Goal"}
      </h2>

      <div
        data-testid="title-preview"
        style={{
          color: "#0d6efd",
          marginBottom: "15px",
          fontWeight: "600",
        }}
      >
        {title}
      </div>

      <form className="goal-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Goal Title</label>

          <input
            ref={titleInputRef}
            type="text"
            placeholder="Enter Goal Title"
            value={title}
            required
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Target Amount</label>

          <input
            type="number"
            placeholder="Enter Target Amount"
            value={targetAmount}
            required
            onChange={(e) => setTargetAmount(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Current Amount</label>

          <input
            type="number"
            placeholder="Enter Current Amount"
            value={currentAmount}
            onChange={(e) => setCurrentAmount(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{
            width: "100%",
            marginTop: "20px",
            height: "48px",
            fontSize: "16px",
          }}
        >
          {editId ? "Update Saving Goal" : "Save Saving Goal"}
        </button>
      </form>
    </div>
  );
};

export default SavingGoalForm;