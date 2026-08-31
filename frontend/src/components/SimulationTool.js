import React, { useState } from 'react';

const SmartSimulator = () => {
  const [amount, setAmount] = useState('');
  const [ruleType, setRuleType] = useState('ROUND_UP');
  const [result, setResult] = useState(null);

  const handleSimulate = () => {
    const purchase = parseFloat(amount) || 0;
    let savings = 0;
    if (ruleType === 'ROUND_UP') {
      savings = Math.ceil(purchase) - purchase;
      if (savings === 0) savings = 1.0;
    } else {
      savings = purchase * 0.1;
    }
    setResult({ purchase, savings });
  };

  return (
    <main data-testid="simulation-tool">
      <h1>Smart Simulator</h1>
      <label htmlFor="purchase-amount">Purchase Amount</label>
      <input
        id="purchase-amount"
        type="number"
        placeholder="Enter purchase amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <label htmlFor="simulation-rule">Rule Type</label>
      <select
        id="simulation-rule"
        value={ruleType}
        onChange={(e) => setRuleType(e.target.value)}
      >
        <option value="ROUND_UP">ROUND_UP</option>
        <option value="PERCENTAGE">PERCENTAGE</option>
      </select>

      <button type="button" onClick={handleSimulate}>
        Simulate Purchase
      </button>

      {/* Render matching T32 */}
      {result && (
        <div data-testid="simulation-result">
          <h3>Simulation Result</h3>
          <p>Calculated Savings: {result.savings}</p>
        </div>
      )}
    </main>
  );
};

export default SmartSimulator;