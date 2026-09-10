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
import React, { useState } from 'react';

const SavingGoalForm = ({ onSave, onCancel }) => {
  const [formData, setFormData] = useState({ title: '', targetAmount: '', currentAmount: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dispatch save action here
    console.log("Saving goal:", formData);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-800">Create Saving Goal</h2>
        {/* Optional: Add a close button if using as a modal */}
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Goal Title</label>
          <input 
            type="text" 
            placeholder="e.g. Summer Vacation"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-blue-500" 
            required
          />
        </div>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Target Amount ($)</label>
          <input 
            type="number" 
            placeholder="0.00"
            value={formData.targetAmount}
            onChange={(e) => setFormData({...formData, targetAmount: e.target.value})}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-blue-500" 
            required
          />
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Current Amount ($)</label>
          <input 
            type="number" 
            placeholder="0.00"
            value={formData.currentAmount}
            onChange={(e) => setFormData({...formData, currentAmount: e.target.value})}
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-blue-500" 
            required
          />
        </div>

        <button 
          type="submit" 
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded text-sm font-medium transition-colors"
        >
          Save Goal
        </button>
      </form>
    </div>
  );
};

export default SavingGoalForm;