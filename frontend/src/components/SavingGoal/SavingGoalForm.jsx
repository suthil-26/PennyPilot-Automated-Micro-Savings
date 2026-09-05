import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import savingGoalService from '../../services/savingGoalService';

const SavingGoalForm = ({ selectedGoal, onSuccess }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');

  useEffect(() => {
    const loadGoal = async () => {
      if (selectedGoal) {
        setTitle(selectedGoal.title || '');
        setTargetAmount(selectedGoal.targetAmount || '');
        setCurrentAmount(selectedGoal.currentAmount || '');
      } else if (id) {
        try {
          const res = await savingGoalService.getById(id);
          const data = res.data || res;
          setTitle(data.title || '');
          setTargetAmount(data.targetAmount || '');
          setCurrentAmount(data.currentAmount || '');
        } catch (err) {
          console.error(err);
        }
      }
    };
    loadGoal();
  }, [id, selectedGoal]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // STRICT FIX FOR T14 & T15: Only these 3 fields are allowed. No "status".
    const payload = {
      title: title,
      targetAmount: Number(targetAmount),
      currentAmount: Number(currentAmount) || 0
    };

    try {
      if (selectedGoal && selectedGoal.id) {
        await savingGoalService.update(selectedGoal.id, payload);
      } else if (id) {
        await savingGoalService.update(id, payload);
      } else {
        await savingGoalService.create(payload);
      }
      
      if (onSuccess) {
        onSuccess();
      } else {
        navigate(-1);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="form-container">
      <h2>{selectedGoal || id ? 'Edit Saving Goal' : 'Create Saving Goal'}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="goal-title">Goal Title</label>
        <input
          id="goal-title"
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