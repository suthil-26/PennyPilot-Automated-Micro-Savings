import React, { useState, useEffect, useRef } from 'react';
import sgService from '../../services/savingGoalService';

const SavingGoalModal = ({ goal, isOpen = true, onClose, onSaved }) => {
const [title, setTitle] = useState(goal?.title || '');
const [targetAmount, setTargetAmount] = useState(goal?.targetAmount || '');
const [currentAmount, setCurrentAmount] = useState(
goal?.currentAmount ?? ''
);

const titleInputRef = useRef(null);
const modalRef = useRef(null);

useEffect(() => {
if (isOpen && titleInputRef.current) {
titleInputRef.current.focus();
}
}, [isOpen]);

useEffect(() => {
setTitle(goal?.title || '');
setTargetAmount(goal?.targetAmount || '');
setCurrentAmount(goal?.currentAmount ?? '');
}, [goal]);

const handleSubmit = async (e) => {
e.preventDefault();

```
// T14: Only these fields are sent for creation
const payload = {
  title,
  targetAmount: Number(targetAmount),
  currentAmount: Number(currentAmount) || 0
};

try {
  // T15: Detect update operation
  if (goal && goal.id !== undefined && goal.id !== null) {
    await sgService.update(goal.id, payload);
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
```

};

if (!isOpen) return null;

return ( <section ref={modalRef} data-testid="saving-goal-modal"> <h2>
{goal && goal.id !== undefined
? 'Edit Saving Goal'
: 'Create Saving Goal'} </h2>

```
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
      onChange={(e) => setTitle(e.target.value)}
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
      onChange={(e) => setTargetAmount(e.target.value)}
    />

    <label htmlFor="current-amount">
      Current Amount
    </label>

    <input
      id="current-amount"
      type="number"
      placeholder="Enter Current Amount"
      value={currentAmount}
      onChange={(e) => setCurrentAmount(e.target.value)}
    />

    <button type="submit">
      Save SavingGoal
    </button>
  </form>
</section>
```

);
};

export default SavingGoalModal;
